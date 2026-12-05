// Lokaler Entwicklungs-Server: zeigt das Spiel aus dist und bildet die Konto-Schnittstelle
// (dist/api/account.php) nach, damit Registrieren und Einloggen auch ohne PHP funktionieren.
// Aufruf: npm run dev  →  http://localhost:5173
// Die lokalen Konten liegen in .lokal/konten.json (nicht im Repository, nicht auf dem Webspace).
// Sysadmin wird lokal das Konto „DennisSunshineTV“ (änderbar über die Umgebungsvariable AEVORIN_ADMIN).
import http from 'node:http';
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.env.AEVORIN_DIST || join(root, 'dist'));
const store = process.env.AEVORIN_DATA || join(root, '.lokal', 'konten.json');
const port = Number(process.env.PORT) || 5173;
const SESSION_DAYS = 30;
const ADMIN = process.env.AEVORIN_ADMIN || 'DennisSunshineTV';

// Betriebssystem grob aus dem User-Agent (wie in account.php)
function detectOs(ua = '') {
	if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
	if (ua.includes('Android')) return 'Android';
	if (ua.includes('Windows')) return 'Windows';
	if (ua.includes('CrOS')) return 'ChromeOS';
	if (ua.includes('Macintosh') || ua.includes('Mac OS X')) return 'macOS';
	if (ua.includes('Linux')) return 'Linux';
	return 'Unbekannt';
}
function touch(u, req, chapter, section) {
	u.last_seen = Math.floor(Date.now() / 1000);
	u.ip = String(req.socket.remoteAddress ?? '').replace(/^::ffff:/, '').slice(0, 45);
	u.os = detectOs(req.headers['user-agent']);
	if (chapter !== undefined) {
		u.chapter = Math.max(0, Math.min(99, Number(chapter) || 0));
		u.section = String(section ?? '').slice(0, 120);
	}
}

const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.json': 'application/json',
	'.mp3': 'audio/mpeg',
	'.ogg': 'audio/ogg',
};

// ---------------------------------------------------------------- Speicher
function load() {
	if (!existsSync(store)) return { users: [], sessions: [], nextId: 1 };
	return JSON.parse(readFileSync(store, 'utf8'));
}
function save(db) {
	mkdirSync(dirname(store), { recursive: true });
	writeFileSync(store, JSON.stringify(db, null, '\t'));
}
const sha = (s) => createHash('sha256').update(s).digest('hex');
function hashPassword(pw) {
	const salt = randomBytes(16).toString('hex');
	return `${salt}:${scryptSync(pw, salt, 32).toString('hex')}`;
}
function checkPassword(pw, stored) {
	const [salt, hash] = stored.split(':');
	return timingSafeEqual(Buffer.from(hash, 'hex'), scryptSync(pw, salt, 32));
}
const publicUser = (u) => ({ id: u.id, username: u.username, email: u.email, role: u.role });

class Fail extends Error {
	constructor(code, message) {
		super(message);
		this.code = code;
	}
}

function startSession(db, u, req) {
	touch(u, req);
	const token = randomBytes(32).toString('hex');
	const now = Date.now() / 1000;
	db.sessions = db.sessions.filter((s) => s.expires > now);
	db.sessions.push({ token: sha(token), user: u.id, expires: now + SESSION_DAYS * 86400 });
	return { ok: true, token, user: publicUser(u) };
}
function requireUser(db, input) {
	const token = String(input.token ?? '');
	if (!/^[a-f0-9]{64}$/.test(token)) throw new Fail(401, 'Bitte melde dich an.');
	const s = db.sessions.find((s) => s.token === sha(token) && s.expires > Date.now() / 1000);
	const u = s && db.users.find((u) => u.id === s.user);
	if (!u) throw new Fail(401, 'Deine Anmeldung ist abgelaufen. Bitte melde dich neu an.');
	if (u.banned) throw new Fail(403, 'Dieses Konto ist gesperrt.');
	return u;
}
function requireAdmin(db, input) {
	const u = requireUser(db, input);
	if (u.role !== 'sysadmin') throw new Fail(403, 'Dafür brauchst du Admin-Rechte.');
	return u;
}
function targetUser(db, input, admin) {
	const u = db.users.find((u) => u.id === Number(input.id));
	if (!u) throw new Fail(404, 'Dieses Konto gibt es nicht.');
	if (u.id === admin.id || u.role === 'sysadmin') throw new Fail(400, 'Das Sysadmin-Konto kann nicht gesperrt oder gelöscht werden.');
	return u;
}

// Gleiche Regeln wie dist/api/account.php
function account(input, req) {
	const db = load();
	let result;
	switch (String(input.action ?? '')) {
		case 'register': {
			const username = String(input.username ?? '').trim();
			const email = String(input.email ?? '').trim();
			const password = String(input.password ?? '');
			if (!/^(?=.*[A-Za-z])[A-Za-z0-9]{8,16}$/.test(username)) throw new Fail(400, 'Der Benutzername muss 8–16 Zeichen lang sein, mindestens einen Buchstaben enthalten und darf nur Buchstaben und Zahlen haben.');
			if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Fail(400, 'Bitte gib eine gültige E-Mail-Adresse ein.');
			if (password.length < 8 || password.length > 72) throw new Fail(400, 'Das Passwort muss 8–72 Zeichen lang sein.');
			const taken = db.users.find((u) => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === email.toLowerCase());
			if (taken) throw new Fail(409, taken.username.toLowerCase() === username.toLowerCase() ? 'Dieser Benutzername ist bereits vergeben.' : 'Diese E-Mail-Adresse ist bereits registriert.');
			const role = username.toLowerCase() === ADMIN.toLowerCase() ? 'sysadmin' : 'player';
			const u = { id: db.nextId++, username, email, pass: hashPassword(password), role, banned: false, created_at: Math.floor(Date.now() / 1000) };
			db.users.push(u);
			result = startSession(db, u, req);
			break;
		}
		case 'login': {
			const name = String(input.login ?? '').trim().toLowerCase();
			const u = db.users.find((u) => u.username.toLowerCase() === name || u.email.toLowerCase() === name);
			if (!u || !checkPassword(String(input.password ?? ''), u.pass)) throw new Fail(401, 'Benutzername/E-Mail oder Passwort ist falsch.');
			if (u.banned) throw new Fail(403, 'Dieses Konto ist gesperrt.');
			result = startSession(db, u, req);
			break;
		}
		case 'me':
			result = { ok: true, user: publicUser(requireUser(db, input)) };
			break;
		case 'ping': {
			const u = requireUser(db, input);
			touch(u, req, input.chapter ?? 0, input.section ?? '');
			result = { ok: true };
			// Vom Admin angeordnetes Porten genau einmal ausliefern
			const m = /^(\d+):(\d+)$/.exec(u.teleport ?? '');
			if (m) result.teleport = { chapter: Number(m[1]), section: Number(m[2]) };
			u.teleport = '';
			break;
		}
		case 'logout': {
			const s = db.sessions.find((s) => s.token === sha(String(input.token ?? '')));
			const u = s && db.users.find((u) => u.id === s.user);
			if (u) u.last_seen = 0;
			db.sessions = db.sessions.filter((s) => s.token !== sha(String(input.token ?? '')));
			result = { ok: true };
			break;
		}
		case 'admin_users':
			requireAdmin(db, input);
			result = { ok: true, users: [...db.users].sort((a, b) => b.created_at - a.created_at).map((u) => ({ id: u.id, username: u.username, email: u.email, role: u.role, banned: u.banned, created_at: u.created_at, chapter: u.chapter ?? 0, section: u.section ?? '', ip: u.ip ?? '', os: u.os ?? '', last_seen: u.last_seen ?? 0, online: (u.last_seen ?? 0) > Date.now() / 1000 - 90 })) };
			break;
		case 'admin_ban': {
			const u = targetUser(db, input, requireAdmin(db, input));
			u.banned = !!input.banned;
			if (u.banned) db.sessions = db.sessions.filter((s) => s.user !== u.id);
			result = { ok: true };
			break;
		}
		case 'admin_teleport': {
			requireAdmin(db, input);
			const u = db.users.find((u) => u.id === Number(input.id));
			if (!u) throw new Fail(404, 'Dieses Konto gibt es nicht.');
			const chapter = Math.max(1, Math.min(20, Math.floor(Number(input.chapter)) || 1));
			const section = Math.max(0, Math.min(10, Math.floor(Number(input.section)) || 0));
			u.teleport = `${chapter}:${section}`;
			result = { ok: true };
			break;
		}
		case 'admin_delete': {
			const u = targetUser(db, input, requireAdmin(db, input));
			db.sessions = db.sessions.filter((s) => s.user !== u.id);
			db.users = db.users.filter((x) => x.id !== u.id);
			result = { ok: true };
			break;
		}
		default:
			throw new Fail(400, 'Unbekannte Aktion.');
	}
	save(db);
	return result;
}

function send(res, code, data) {
	res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
	res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
	const path = decodeURIComponent(req.url.split('?')[0]);
	if (path === '/api/account.php') {
		if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'Nur POST-Anfragen sind erlaubt.' });
		let body = '';
		req.on('data', (c) => {
			body += c;
			if (body.length > 1e5) req.destroy();
		});
		req.on('end', () => {
			let input;
			try {
				input = JSON.parse(body);
			} catch {
				return send(res, 400, { ok: false, error: 'Ungültige Anfrage.' });
			}
			try {
				send(res, 200, account(input ?? {}, req));
			} catch (e) {
				if (e instanceof Fail) return send(res, e.code, { ok: false, error: e.message });
				console.error(e);
				send(res, 500, { ok: false, error: 'Serverfehler. Bitte versuche es später noch einmal.' });
			}
		});
		return;
	}
	// Statische Dateien aus dist; api/ und versteckte Dateien werden nicht ausgeliefert
	const rel = normalize(path === '/' ? '/index.html' : path).replace(/^[/\\]+/, '');
	const file = join(dist, rel);
	if (!file.startsWith(dist + sep) || rel.split(/[/\\]/).some((p) => p.startsWith('.')) || rel.startsWith('api')) {
		res.writeHead(404);
		return res.end();
	}
	if (!existsSync(file) || !statSync(file).isFile()) {
		res.writeHead(404);
		return res.end('Nicht gefunden');
	}
	res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
	res.end(readFileSync(file));
});

server.listen(port, '127.0.0.1', () => {
	console.log(`Aevorin läuft auf http://localhost:${port}  (Konten lokal in .lokal/konten.json)`);
});

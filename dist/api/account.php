<?php
// Konten-Schnittstelle: Registrieren, Einloggen, Abmelden und Benutzerverwaltung für den Sysadmin.
// Aufruf: POST api/account.php mit JSON { "action": "...", "token": "...", ... }
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

require __DIR__ . '/config.php';

function respond(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(int $code, string $message): void
{
    respond($code, ['ok' => false, 'error' => $message]);
}

// ---------------------------------------------------------------- Datenbank
function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }
    if (DB_DRIVER === 'mysql') {
        $pdo = new PDO('mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS);
    } else {
        $dir = dirname(SQLITE_FILE);
        if (!is_dir($dir)) {
            mkdir($dir, 0700, true);
        }
        $pdo = new PDO('sqlite:' . SQLITE_FILE);
    }
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    migrate($pdo);
    return $pdo;
}

function migrate(PDO $pdo): void
{
    $mysql = DB_DRIVER === 'mysql';
    $id = $mysql ? 'INT AUTO_INCREMENT PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';
    $suffix = $mysql ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4' : '';
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id $id,
        username VARCHAR(20) NOT NULL,
        username_lc VARCHAR(20) NOT NULL UNIQUE,
        email VARCHAR(254) NOT NULL,
        email_lc VARCHAR(254) NOT NULL UNIQUE,
        pass_hash VARCHAR(255) NOT NULL,
        role VARCHAR(16) NOT NULL DEFAULT 'player',
        banned INT NOT NULL DEFAULT 0,
        created_at INT NOT NULL
    )$suffix");
    $pdo->exec("CREATE TABLE IF NOT EXISTS sessions (
        token_hash CHAR(64) NOT NULL PRIMARY KEY,
        user_id INT NOT NULL,
        expires_at INT NOT NULL
    )$suffix");
    $pdo->exec("CREATE TABLE IF NOT EXISTS attempts (
        ip_hash CHAR(64) NOT NULL,
        at INT NOT NULL
    )$suffix");
    // Spalten für die Admin-Übersicht (Fortschritt, IP, Betriebssystem, online)
    $columns = [
        'last_seen' => 'INT NOT NULL DEFAULT 0',
        'chapter' => 'INT NOT NULL DEFAULT 0',
        'section' => "VARCHAR(120) NOT NULL DEFAULT ''",
        'ip' => "VARCHAR(45) NOT NULL DEFAULT ''",
        'os' => "VARCHAR(40) NOT NULL DEFAULT ''",
        'teleport' => "VARCHAR(16) NOT NULL DEFAULT ''",
    ];
    $have = [];
    if ($mysql) {
        foreach ($pdo->query('SHOW COLUMNS FROM users')->fetchAll() as $c) {
            $have[] = $c['Field'];
        }
    } else {
        foreach ($pdo->query('PRAGMA table_info(users)')->fetchAll() as $c) {
            $have[] = $c['name'];
        }
    }
    foreach ($columns as $name => $type) {
        if (!in_array($name, $have, true)) {
            $pdo->exec("ALTER TABLE users ADD COLUMN $name $type");
        }
    }
}

/** Betriebssystem grob aus dem User-Agent */
function detectOs(): string
{
    $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
    if (preg_match('/iPhone|iPad|iPod/', $ua)) {
        return 'iOS';
    }
    if (strpos($ua, 'Android') !== false) {
        return 'Android';
    }
    if (strpos($ua, 'Windows') !== false) {
        return 'Windows';
    }
    if (strpos($ua, 'CrOS') !== false) {
        return 'ChromeOS';
    }
    if (strpos($ua, 'Macintosh') !== false || strpos($ua, 'Mac OS X') !== false) {
        return 'macOS';
    }
    if (strpos($ua, 'Linux') !== false) {
        return 'Linux';
    }
    return 'Unbekannt';
}

/** Merkt sich, wann und von wo das Konto zuletzt aktiv war */
function touchUser(int $id, ?int $chapter = null, ?string $section = null): void
{
    $sql = 'UPDATE users SET last_seen = ?, ip = ?, os = ?';
    $args = [time(), substr((string) ($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45), detectOs()];
    if ($chapter !== null) {
        $sql .= ', chapter = ?, section = ?';
        $args[] = $chapter;
        $args[] = function_exists('mb_substr') ? mb_substr((string) $section, 0, 120) : substr((string) $section, 0, 120);
    }
    $args[] = $id;
    db()->prepare($sql . ' WHERE id = ?')->execute($args);
}

// ---------------------------------------------------------------- Hilfen
function clientKey(): string
{
    return hash('sha256', 'aevorin|' . ($_SERVER['REMOTE_ADDR'] ?? 'unbekannt'));
}

function tooManyAttempts(): bool
{
    $pdo = db();
    $pdo->prepare('DELETE FROM attempts WHERE at < ?')->execute([time() - 900]);
    $st = $pdo->prepare('SELECT COUNT(*) AS n FROM attempts WHERE ip_hash = ?');
    $st->execute([clientKey()]);
    return (int) $st->fetch()['n'] >= MAX_ATTEMPTS;
}

function recordAttempt(): void
{
    db()->prepare('INSERT INTO attempts (ip_hash, at) VALUES (?, ?)')->execute([clientKey(), time()]);
}

function publicUser(array $u): array
{
    return ['id' => (int) $u['id'], 'username' => $u['username'], 'email' => $u['email'], 'role' => $u['role']];
}

function startSession(array $u): array
{
    touchUser((int) $u['id']);
    $token = bin2hex(random_bytes(32));
    $pdo = db();
    $pdo->prepare('DELETE FROM sessions WHERE expires_at < ?')->execute([time()]);
    $pdo->prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
        ->execute([hash('sha256', $token), $u['id'], time() + SESSION_DAYS * 86400]);
    return ['ok' => true, 'token' => $token, 'user' => publicUser($u)];
}

/** Angemeldeter Benutzer zum mitgeschickten Token – oder Abbruch mit 401 */
function requireUser(array $in): array
{
    $token = (string) ($in['token'] ?? '');
    if (!preg_match('/^[a-f0-9]{64}$/', $token)) {
        fail(401, 'Bitte melde dich an.');
    }
    $st = db()->prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?');
    $st->execute([hash('sha256', $token), time()]);
    $u = $st->fetch();
    if (!$u) {
        fail(401, 'Deine Anmeldung ist abgelaufen. Bitte melde dich neu an.');
    }
    if ((int) $u['banned'] === 1) {
        fail(403, 'Dieses Konto ist gesperrt.');
    }
    return $u;
}

/** Nur der Sysadmin – geprüft auf dem Server */
function requireAdmin(array $in): array
{
    $u = requireUser($in);
    if ($u['role'] !== 'sysadmin') {
        fail(403, 'Dafür brauchst du Admin-Rechte.');
    }
    return $u;
}

function targetUser(array $in, array $admin): array
{
    $id = (int) ($in['id'] ?? 0);
    $st = db()->prepare('SELECT * FROM users WHERE id = ?');
    $st->execute([$id]);
    $u = $st->fetch();
    if (!$u) {
        fail(404, 'Dieses Konto gibt es nicht.');
    }
    if ((int) $u['id'] === (int) $admin['id'] || $u['role'] === 'sysadmin') {
        fail(400, 'Das Sysadmin-Konto kann nicht gesperrt oder gelöscht werden.');
    }
    return $u;
}

// ---------------------------------------------------------------- Aktionen
function register(array $in): void
{
    if (tooManyAttempts()) {
        fail(429, 'Zu viele Versuche. Bitte warte ein paar Minuten.');
    }
    $username = trim((string) ($in['username'] ?? ''));
    $email = trim((string) ($in['email'] ?? ''));
    $password = (string) ($in['password'] ?? '');
    // 8–16 Zeichen, nur Buchstaben und Zahlen, mindestens ein Buchstabe (nur Zahlen geht nicht)
    if (!preg_match('/^(?=.*[A-Za-z])[A-Za-z0-9]{8,16}$/', $username)) {
        fail(400, 'Der Benutzername muss 8–16 Zeichen lang sein, mindestens einen Buchstaben enthalten und darf nur Buchstaben und Zahlen haben.');
    }
    if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        fail(400, 'Bitte gib eine gültige E-Mail-Adresse ein.');
    }
    if (strlen($password) < 8 || strlen($password) > 72) {
        fail(400, 'Das Passwort muss 8–72 Zeichen lang sein.');
    }
    $role = 'player';
    if (strtolower($username) === strtolower(ADMIN_USERNAME)) {
        if (ADMIN_EMAIL !== '' && strtolower($email) !== strtolower(ADMIN_EMAIL)) {
            recordAttempt();
            fail(409, 'Dieser Benutzername ist reserviert.');
        }
        $role = 'sysadmin';
    }
    $pdo = db();
    $st = $pdo->prepare('SELECT username_lc, email_lc FROM users WHERE username_lc = ? OR email_lc = ?');
    $st->execute([strtolower($username), strtolower($email)]);
    $taken = $st->fetch();
    if ($taken) {
        recordAttempt();
        fail(409, $taken['username_lc'] === strtolower($username) ? 'Dieser Benutzername ist bereits vergeben.' : 'Diese E-Mail-Adresse ist bereits registriert.');
    }
    $pdo->prepare('INSERT INTO users (username, username_lc, email, email_lc, pass_hash, role, banned, created_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?)')
        ->execute([$username, strtolower($username), $email, strtolower($email), password_hash($password, PASSWORD_DEFAULT), $role, time()]);
    $st = $pdo->prepare('SELECT * FROM users WHERE id = ?');
    $st->execute([(int) $pdo->lastInsertId()]);
    respond(200, startSession($st->fetch()));
}

function login(array $in): void
{
    if (tooManyAttempts()) {
        fail(429, 'Zu viele Versuche. Bitte warte ein paar Minuten.');
    }
    $name = strtolower(trim((string) ($in['login'] ?? '')));
    $password = (string) ($in['password'] ?? '');
    $st = db()->prepare('SELECT * FROM users WHERE username_lc = ? OR email_lc = ?');
    $st->execute([$name, $name]);
    $u = $st->fetch();
    if (!$u || !password_verify($password, $u['pass_hash'])) {
        recordAttempt();
        fail(401, 'Benutzername/E-Mail oder Passwort ist falsch.');
    }
    if ((int) $u['banned'] === 1) {
        fail(403, 'Dieses Konto ist gesperrt.');
    }
    if (password_needs_rehash($u['pass_hash'], PASSWORD_DEFAULT)) {
        db()->prepare('UPDATE users SET pass_hash = ? WHERE id = ?')->execute([password_hash($password, PASSWORD_DEFAULT), $u['id']]);
    }
    respond(200, startSession($u));
}

// ---------------------------------------------------------------- Ablauf
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'Nur POST-Anfragen sind erlaubt.');
}
$in = json_decode((string) file_get_contents('php://input'), true);
if (!is_array($in)) {
    fail(400, 'Ungültige Anfrage.');
}

try {
    switch ((string) ($in['action'] ?? '')) {
        case 'register':
            register($in);
            break;
        case 'login':
            login($in);
            break;
        case 'me':
            respond(200, ['ok' => true, 'user' => publicUser(requireUser($in))]);
            break;
        case 'ping':
            $u = requireUser($in);
            touchUser((int) $u['id'], max(0, min(99, (int) ($in['chapter'] ?? 0))), (string) ($in['section'] ?? ''));
            $out = ['ok' => true];
            // Vom Admin angeordnetes Porten genau einmal ausliefern
            $st = db()->prepare('SELECT teleport FROM users WHERE id = ?');
            $st->execute([$u['id']]);
            if (preg_match('/^(\d+):(\d+)$/', (string) $st->fetchColumn(), $m)) {
                $out['teleport'] = ['chapter' => (int) $m[1], 'section' => (int) $m[2]];
                db()->prepare("UPDATE users SET teleport = '' WHERE id = ?")->execute([$u['id']]);
            }
            respond(200, $out);
            break;
        case 'logout':
            $token = (string) ($in['token'] ?? '');
            $st = db()->prepare('SELECT user_id FROM sessions WHERE token_hash = ?');
            $st->execute([hash('sha256', $token)]);
            $s = $st->fetch();
            if ($s) {
                db()->prepare('UPDATE users SET last_seen = 0 WHERE id = ?')->execute([$s['user_id']]);
            }
            db()->prepare('DELETE FROM sessions WHERE token_hash = ?')->execute([hash('sha256', $token)]);
            respond(200, ['ok' => true]);
            break;
        case 'admin_users':
            requireAdmin($in);
            $rows = db()->query('SELECT id, username, email, role, banned, created_at, last_seen, chapter, section, ip, os FROM users ORDER BY created_at DESC')->fetchAll();
            foreach ($rows as &$r) {
                $r['id'] = (int) $r['id'];
                $r['banned'] = (int) $r['banned'] === 1;
                $r['created_at'] = (int) $r['created_at'];
                $r['chapter'] = (int) $r['chapter'];
                $r['online'] = (int) $r['last_seen'] > time() - 90;
                $r['last_seen'] = (int) $r['last_seen'];
            }
            respond(200, ['ok' => true, 'users' => $rows]);
            break;
        case 'admin_ban':
            $admin = requireAdmin($in);
            $u = targetUser($in, $admin);
            $banned = !empty($in['banned']) ? 1 : 0;
            db()->prepare('UPDATE users SET banned = ? WHERE id = ?')->execute([$banned, $u['id']]);
            if ($banned) {
                db()->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$u['id']]);
            }
            respond(200, ['ok' => true]);
            break;
        case 'admin_teleport':
            requireAdmin($in);
            $st = db()->prepare('SELECT id FROM users WHERE id = ?');
            $st->execute([(int) ($in['id'] ?? 0)]);
            $id = $st->fetchColumn();
            if ($id === false) {
                fail(404, 'Dieses Konto gibt es nicht.');
            }
            $chapter = max(1, min(20, (int) ($in['chapter'] ?? 1)));
            $section = max(0, min(10, (int) ($in['section'] ?? 0)));
            db()->prepare('UPDATE users SET teleport = ? WHERE id = ?')->execute([$chapter . ':' . $section, (int) $id]);
            respond(200, ['ok' => true]);
            break;
        case 'admin_delete':
            $admin = requireAdmin($in);
            $u = targetUser($in, $admin);
            db()->prepare('DELETE FROM sessions WHERE user_id = ?')->execute([$u['id']]);
            db()->prepare('DELETE FROM users WHERE id = ?')->execute([$u['id']]);
            respond(200, ['ok' => true]);
            break;
        default:
            fail(400, 'Unbekannte Aktion.');
    }
} catch (Throwable $e) {
    error_log('aevorin api: ' . $e->getMessage());
    fail(500, 'Serverfehler. Bitte versuche es später noch einmal.');
}

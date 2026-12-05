var e = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);
(function() {
	let e = document.createElement(`link`).relList;
	if (e && e.supports && e.supports(`modulepreload`)) return;
	for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
	new MutationObserver((e) => {
		for (let t of e) if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
	}).observe(document, {
		childList: !0,
		subtree: !0
	});
	function t(e) {
		let t = {};
		return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, t;
	}
	function n(e) {
		if (e.ep) return;
		e.ep = !0;
		let n = t(e);
		fetch(e.href, n);
	}
})();
var t = e(((e) => {
	var t = Symbol.for(`react.transitional.element`), n = Symbol.for(`react.portal`), r = Symbol.for(`react.fragment`), i = Symbol.for(`react.strict_mode`), a = Symbol.for(`react.profiler`), o = Symbol.for(`react.consumer`), s = Symbol.for(`react.context`), c = Symbol.for(`react.forward_ref`), l = Symbol.for(`react.suspense`), u = Symbol.for(`react.memo`), d = Symbol.for(`react.lazy`), f = Symbol.for(`react.activity`), p = Symbol.for(`react.view_transition`), m = Symbol.iterator;
	function h(e) {
		return typeof e != `object` || !e ? null : (e = m && e[m] || e[`@@iterator`], typeof e == `function` ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != `object` && typeof e != `function` && e != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
		this.updater.enqueueSetState(this, e, t, `setState`);
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
	};
	function b() {}
	b.prototype = y.prototype;
	function ee(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var te = ee.prototype = new b();
	te.constructor = ee, _(te, y.prototype), te.isPureReactComponent = !0;
	var ne = Array.isArray;
	function re() {}
	var x = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ie = Object.prototype.hasOwnProperty;
	function S(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ae(e, t) {
		return S(e.type, t, e.props);
	}
	function oe(e) {
		return typeof e == `object` && !!e && e.$$typeof === t;
	}
	function se(e) {
		var t = {
			"=": `=0`,
			":": `=2`
		};
		return `$` + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var C = /\/+/g;
	function ce(e, t) {
		return typeof e == `object` && e && e.key != null ? se(`` + e.key) : t.toString(36);
	}
	function le(e) {
		switch (e.status) {
			case `fulfilled`: return e.value;
			case `rejected`: throw e.reason;
			default: switch (typeof e.status == `string` ? e.then(re, re) : (e.status = `pending`, e.then(function(t) {
				e.status === `pending` && (e.status = `fulfilled`, e.value = t);
			}, function(t) {
				e.status === `pending` && (e.status = `rejected`, e.reason = t);
			})), e.status) {
				case `fulfilled`: return e.value;
				case `rejected`: throw e.reason;
			}
		}
		throw e;
	}
	function ue(e, r, i, a, o) {
		var s = typeof e;
		(s === `undefined` || s === `boolean`) && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case `bigint`:
			case `string`:
			case `number`:
				c = !0;
				break;
			case `object`: switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, ue(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === `` ? `.` + ce(e, 0) : a, ne(o) ? (i = ``, c != null && (i = c.replace(C, `$&/`) + `/`), ue(o, r, i, ``, function(e) {
			return e;
		})) : o != null && (oe(o) && (o = ae(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(C, `$&/`) + `/`) + c)), r.push(o)), 1;
		c = 0;
		var l = a === `` ? `.` : a + `:`;
		if (ne(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ce(a, u), c += ue(a, r, i, s, o);
		else if (u = h(e), typeof u == `function`) for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ce(a, u++), c += ue(a, r, i, s, o);
		else if (s === `object`) {
			if (typeof e.then == `function`) return ue(le(e), r, i, a, o);
			throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`);
		}
		return c;
	}
	function de(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return ue(e, r, ``, ``, function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function fe(e) {
		if (e._status === -1) {
			var t = (0, e._result)();
			t.then(function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = n, t.status === void 0 && (t.status = `fulfilled`, t.value = n));
			}, function(n) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = n, t.status === void 0 && (t.status = `rejected`, t.reason = n));
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var pe = typeof reportError == `function` ? reportError : function(e) {
		if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
			var t = new window.ErrorEvent(`error`, {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == `object` && typeof process.emit == `function`) {
			process.emit(`uncaughtException`, e);
			return;
		}
		console.error(e);
	};
	function me(e) {
		var t = x.T, n = {};
		n.types = t === null ? null : t.types, x.T = n;
		try {
			var r = e(), i = x.S;
			i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(re, pe);
		} catch (e) {
			pe(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), x.T = t;
		}
	}
	function w(e) {
		var t = x.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else me(w.bind(null, e));
	}
	var he = {
		map: de,
		forEach: function(e, t, n) {
			de(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return de(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return de(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!oe(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
			return e;
		}
	};
	e.Activity = f, e.Children = he, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = ee, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = x, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return x.H.useMemoCache(e);
		}
	}, e.addTransitionType = w, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error(`The argument must be a React element, but you passed ` + e + `.`);
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = `` + t.key), t) !ie.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return S(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = `` + t.key), t) ie.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return S(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = oe, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: fe
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = me, e.unstable_useCacheRefresh = function() {
		return x.H.useCacheRefresh();
	}, e.use = function(e) {
		return x.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return x.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return x.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return x.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return x.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return x.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return x.H.useEffectEvent(e);
	}, e.useId = function() {
		return x.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return x.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return x.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return x.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return x.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return x.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return x.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return x.H.useRef(e);
	}, e.useState = function(e) {
		return x.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return x.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return x.H.useTransition();
	}, e.version = `19.3.1`;
}));
var n = e(((e, n) => {
	n.exports = t();
}));
var r = e(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function ee(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, te || (te = !0, ae());
			else {
				var t = n(l);
				t !== null && C(ee, t.startTime - e);
			}
		}
	}
	var te = !1, ne = -1, re = 5, x = -1;
	function ie() {
		return g ? !0 : !(e.unstable_now() - x < re);
	}
	function S() {
		if (g = !1, te) {
			var t = e.unstable_now();
			x = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(ne), ne = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ie());) {
								var o = d.callback;
								if (typeof o == `function`) {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == `function`) {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && C(ee, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ae() : te = !1;
			}
		}
	}
	var ae;
	if (typeof y == `function`) ae = function() {
		y(S);
	};
	else if (typeof MessageChannel < `u`) {
		var oe = new MessageChannel(), se = oe.port2;
		oe.port1.onmessage = S, ae = function() {
			se.postMessage(null);
		};
	} else ae = function() {
		_(S, 0);
	};
	function C(t, n) {
		ne = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : re = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ne), ne = -1) : h = !0, C(ee, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, te || (te = !0, ae()))), r;
	}, e.unstable_shouldYield = ie, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
}));
var i = e(((e, t) => {
	t.exports = r();
}));
var a = e(((e) => {
	var t = n();
	function r(e) {
		var t = `https://react.dev/errors/` + e;
		if (1 < arguments.length) {
			t += `?args[]=` + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
		}
		return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
	}
	function i() {}
	var a = {
		d: {
			f: i,
			r: function() {
				throw Error(r(522));
			},
			D: i,
			C: i,
			L: i,
			m: i,
			X: i,
			S: i,
			M: i
		},
		p: 0,
		findDOMNode: null
	}, o = Symbol.for(`react.portal`), s = Symbol.for(`react.recoverable`), c = Symbol.for(`react.optimistic_key`);
	function l(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: o,
			key: r == null ? null : r === c ? c : `` + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var u = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === `font`) return ``;
		if (typeof t == `string`) return t === `use-credentials` ? t : ``;
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.browser = function(e) {
		return {
			$$typeof: s,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
		return l(e, t, null, n);
	}, e.flushSync = function(e) {
		var t = u.T, n = a.p;
		try {
			if (u.T = null, a.p = 2, e) return e();
		} finally {
			u.T = t, a.p = n, a.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, a.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == `string` && a.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == `string` && t && typeof t.as == `string`) {
			var n = t.as, r = d(n, t.crossOrigin), i = typeof t.integrity == `string` ? t.integrity : void 0, o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
			n === `style` ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o
			}) : n === `script` && a.d.X(e, {
				crossOrigin: r,
				integrity: i,
				fetchPriority: o,
				nonce: typeof t.nonce == `string` ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == `string`) {
			if (typeof t == `object` && t) {
				if (t.as == null || t.as === `script`) {
					var n = d(t.as, t.crossOrigin);
					a.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == `string` ? t.integrity : void 0,
						nonce: typeof t.nonce == `string` ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0
					});
				}
			} else t ?? a.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
			var n = t.as, r = d(n, t.crossOrigin);
			a.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == `string` ? t.integrity : void 0,
				nonce: typeof t.nonce == `string` ? t.nonce : void 0,
				type: typeof t.type == `string` ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
				media: typeof t.media == `string` ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == `string`) {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				a.d.m(e, {
					as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == `string` ? t.integrity : void 0,
					nonce: typeof t.nonce == `string` ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0
				});
			} else a.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		a.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return u.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return u.H.useHostTransitionStatus();
	}, e.version = `19.3.1`;
}));
var o = e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = a();
}));
var s = e(((e) => {
	var t = i(), r = n(), a = o();
	function s(e) {
		var t = `https://react.dev/errors/` + e;
		if (1 < arguments.length) {
			t += `?args[]=` + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n]);
		}
		return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
	}
	function c(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function l(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function u(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function d(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function f(e) {
		if (l(e) !== e) throw Error(s(188));
	}
	function p(e) {
		var t = e.alternate;
		if (!t) {
			if (t = l(e), t === null) throw Error(s(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var a = i.alternate;
			if (a === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === a.child) {
				for (a = i.child; a;) {
					if (a === n) return f(i), e;
					if (a === r) return f(i), t;
					a = a.sibling;
				}
				throw Error(s(188));
			}
			if (n.return !== r.return) n = i, r = a;
			else {
				for (var o = !1, c = i.child; c;) {
					if (c === n) {
						o = !0, n = i, r = a;
						break;
					}
					if (c === r) {
						o = !0, r = i, n = a;
						break;
					}
					c = c.sibling;
				}
				if (!o) {
					for (c = a.child; c;) {
						if (c === n) {
							o = !0, n = a, r = i;
							break;
						}
						if (c === r) {
							o = !0, r = a, n = i;
							break;
						}
						c = c.sibling;
					}
					if (!o) throw Error(s(189));
				}
			}
			if (n.alternate !== r) throw Error(s(190));
		}
		if (n.tag !== 3) throw Error(s(188));
		return n.stateNode.current === n ? e : t;
	}
	function m(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = m(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(s(559));
		}
	}
	var ee = null, te = null;
	function ne(e, t, n) {
		return e === n || e === t && (ee = e, !0);
	}
	function re(e, t, n) {
		return e === n ? (te = e, !1) : e === t && (te !== null && (ee = e), !0);
	}
	function x(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function ie(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var S = Object.assign, ae = Symbol.for(`react.element`), oe = Symbol.for(`react.transitional.element`), se = Symbol.for(`react.portal`), C = Symbol.for(`react.fragment`), ce = Symbol.for(`react.strict_mode`), le = Symbol.for(`react.profiler`), ue = Symbol.for(`react.consumer`), de = Symbol.for(`react.context`), fe = Symbol.for(`react.forward_ref`), pe = Symbol.for(`react.suspense`), me = Symbol.for(`react.suspense_list`), w = Symbol.for(`react.memo`), he = Symbol.for(`react.lazy`), ge = Symbol.for(`react.activity`), _e = Symbol.for(`react.legacy_hidden`), ve = Symbol.for(`react.memo_cache_sentinel`), ye = Symbol.for(`react.view_transition`), be = Symbol.for(`react.recoverable`), xe = Symbol.iterator;
	function Se(e) {
		return typeof e != `object` || !e ? null : (e = xe && e[xe] || e[`@@iterator`], typeof e == `function` ? e : null);
	}
	var Ce = Symbol.for(`react.client.reference`);
	function we(e) {
		if (e == null) return null;
		if (typeof e == `function`) return e.$$typeof === Ce ? null : e.displayName || e.name || null;
		if (typeof e == `string`) return e;
		switch (e) {
			case C: return `Fragment`;
			case le: return `Profiler`;
			case ce: return `StrictMode`;
			case pe: return `Suspense`;
			case me: return `SuspenseList`;
			case ge: return `Activity`;
			case ye: return `ViewTransition`;
		}
		if (typeof e == `object`) switch (e.$$typeof) {
			case se: return `Portal`;
			case de: return e.displayName || `Context`;
			case ue: return (e._context.displayName || `Context`) + `.Consumer`;
			case fe:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
			case w: return t = e.displayName || null, t === null ? we(e.type) || `Memo` : t;
			case he:
				t = e._payload, e = e._init;
				try {
					return we(e(t));
				} catch {}
		}
		return null;
	}
	var T = Array.isArray, E = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ee = [], De = -1;
	function O(e) {
		return { current: e };
	}
	function Oe(e) {
		0 > De || (e.current = Ee[De], Ee[De] = null, De--);
	}
	function k(e, t) {
		De++, Ee[De] = e.current, e.current = t;
	}
	var ke = O(null), Ae = O(null), je = O(null), Me = O(null);
	function Ne(e, t) {
		switch (k(je, t), k(Ae, e), k(ke, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = up(t), e = dp(t, e);
			else switch (e) {
				case `svg`:
					e = 1;
					break;
				case `math`:
					e = 2;
					break;
				default: e = 0;
			}
		}
		Oe(ke), k(ke, e);
	}
	function Pe() {
		Oe(ke), Oe(Ae), Oe(je);
	}
	function Fe(e) {
		var t = e.memoizedState;
		t !== null && (sh._currentValue = t.memoizedState, k(Me, e)), t = ke.current;
		var n = dp(t, e.type);
		t !== n && (k(Ae, e), k(ke, n));
	}
	function Ie(e) {
		Ae.current === e && (Oe(ke), Oe(Ae)), Me.current === e && (Oe(Me), sh._currentValue = Te);
	}
	var Le, Re;
	function ze(e) {
		if (Le === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Le = t && t[1] || ``, Re = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
		}
		return `
` + Le + e + Re;
	}
	var Be = !1;
	function Ve(e, t) {
		if (!e || Be) return ``;
		Be = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == `object` && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, `props`);
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == `function` && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == `string`) return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split(`
`), l = s.split(`
`);
				for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);) r++;
				for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = `
` + c[r].replace(` at new `, ` at `);
							return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Be = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : ``) ? ze(n) : ``;
	}
	function He(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return ze(e.type);
			case 16: return ze(`Lazy`);
			case 13: return e.child !== t && t !== null ? ze(`Suspense Fallback`) : ze(`Suspense`);
			case 19: return ze(`SuspenseList`);
			case 0:
			case 15: return Ve(e.type, !1);
			case 11: return Ve(e.type.render, !1);
			case 1: return Ve(e.type, !0);
			case 31: return ze(`Activity`);
			case 30: return ze(`ViewTransition`);
			default: return ``;
		}
	}
	function Ue(e) {
		try {
			var t = ``, n = null;
			do
				t += He(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return `
Error generating stack: ` + e.message + `
` + e.stack;
		}
	}
	var We = Object.prototype.hasOwnProperty, Ge = t.unstable_scheduleCallback, Ke = t.unstable_cancelCallback, qe = t.unstable_shouldYield, Je = t.unstable_requestPaint, Ye = t.unstable_now, Xe = t.unstable_getCurrentPriorityLevel, Ze = t.unstable_ImmediatePriority, Qe = t.unstable_UserBlockingPriority, $e = t.unstable_NormalPriority, et = t.unstable_LowPriority, tt = t.unstable_IdlePriority, nt = t.log, rt = t.unstable_setDisableYieldValue, it = null, at = null;
	function ot(e) {
		if (typeof nt == `function` && rt(e), at && typeof at.setStrictMode == `function`) try {
			at.setStrictMode(it, e);
		} catch {}
	}
	var st = Math.clz32 ? Math.clz32 : ut, ct = Math.log, lt = Math.LN2;
	function ut(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (ct(e) / lt | 0) | 0;
	}
	var dt = 256, ft = 262144, pt = 4194304;
	function mt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function ht(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = mt(n))) : i = mt(o) : i = mt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = mt(n))) : i = mt(o)) : i = mt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function gt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function _t(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - st(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function vt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function yt() {
		var e = pt;
		return pt <<= 1, !(pt & 62914560) && (pt = 4194304), e;
	}
	function bt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function xt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function St(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - st(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ct(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ct(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - st(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function wt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - st(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Tt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Et(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Et(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function Dt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function Ot() {
		var e = D.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Ch(e.type)) : e;
	}
	function kt(e, t) {
		var n = D.p;
		try {
			return D.p = e, t();
		} finally {
			D.p = n;
		}
	}
	var At = Math.random().toString(36).slice(2), jt = `__reactFiber$` + At, Mt = `__reactProps$` + At, Nt = `__reactContainer$` + At, Pt = `__reactEvents$` + At, Ft = `__reactListeners$` + At, It = `__reactHandles$` + At, Lt = `__reactResources$` + At, Rt = `__reactMarker$` + At, zt = `__reactLoad$` + At;
	function Bt(e) {
		delete e[jt], delete e[Mt], delete e[Ft], delete e[It];
	}
	function Vt(e) {
		var t;
		if (t = e[jt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Nt] || n[jt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fm(e); e !== null;) {
					if (n = e[jt]) return n;
					e = fm(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ht(e) {
		if (e = e[jt] || e[Nt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Ut(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(s(33));
	}
	function Wt(e) {
		var t = e[Lt];
		return t ||= e[Lt] = {
			hoistableStyles: new Map(),
			hoistableScripts: new Map()
		}, t;
	}
	function Gt(e) {
		e[Rt] = !0;
	}
	function Kt(e) {
		e[zt] = void 0;
	}
	var qt = new Set(), Jt = {};
	function Yt(e, t) {
		Xt(e, t), Xt(e + `Capture`, t);
	}
	function Xt(e, t) {
		for (Jt[e] = t, e = 0; e < t.length; e++) qt.add(t[e]);
	}
	var Zt = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Qt = {}, $t = {};
	function en(e) {
		return We.call($t, e) ? !0 : We.call(Qt, e) ? !1 : Zt.test(e) ? $t[e] = !0 : (Qt[e] = !0, !1);
	}
	var A = !1;
	function tn() {
		var e = A;
		return A = !1, e;
	}
	function nn(e, t, n) {
		if (en(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case `undefined`:
					case `function`:
					case `symbol`:
						e.removeAttribute(t);
						return;
					case `boolean`:
						var r = t.toLowerCase().slice(0, 5);
						if (r !== `data-` && r !== `aria-`) {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function rn(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case `undefined`:
				case `function`:
				case `symbol`:
				case `boolean`:
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function an(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case `undefined`:
				case `function`:
				case `symbol`:
				case `boolean`:
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function on(e) {
		switch (typeof e) {
			case `bigint`:
			case `boolean`:
			case `number`:
			case `string`:
			case `undefined`:
			case `object`: return e;
			default: return ``;
		}
	}
	function sn(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
	}
	function cn(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = `` + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = `` + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function ln(e) {
		if (!e._valueTracker) {
			var t = sn(e) ? `checked` : `value`;
			e._valueTracker = cn(e, t, `` + e[t]);
		}
	}
	function un(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = ``;
		return e && (r = sn(e) ? e.checked ? `true` : `false` : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var dn = /[\n"\\]/g;
	function fn(e) {
		return e.replace(dn, function(e) {
			return `\\` + e.charCodeAt(0).toString(16) + ` `;
		});
	}
	function pn(e, t, n, r, i, a, o, s) {
		e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + on(t)) : e.value !== `` + on(t) && (e.value = `` + on(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : hn(e, on(n)) : o === `number` && e.value == t ? hn(e, on(e.value)) : hn(e, on(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + on(s) : e.removeAttribute(`name`);
	}
	function mn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
			if (!(a !== `submit` && a !== `reset` || t != null)) {
				ln(e);
				return;
			}
			n = n == null ? `` : `` + on(n), t = t == null ? n : `` + on(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), ln(e);
	}
	function hn(e, t) {
		e.defaultValue !== `` + t && (e.defaultValue = `` + t);
	}
	function gn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = `` + on(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function _n(e, t, n) {
		t != null && (t = `` + on(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? `` : `` + on(n);
	}
	function vn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(s(92));
				if (T(r)) {
					if (1 < r.length) throw Error(s(93));
					r = r[0];
				}
				n = r;
			}
			n ??= ``, t = n;
		}
		n = on(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), ln(e);
	}
	function yn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var bn = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
	function xn(e, t, n) {
		var r = t.indexOf(`--`) === 0;
		n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || bn.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`;
	}
	function Sn(e, t, n) {
		if (t != null && typeof t != `object`) throw Error(s(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``, A = !0);
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && (xn(e, i, r), A = !0);
		} else for (var a in t) t.hasOwnProperty(a) && xn(e, a, t[a]);
	}
	function Cn(e) {
		if (e.indexOf(`-`) === -1) return !1;
		switch (e) {
			case `annotation-xml`:
			case `color-profile`:
			case `font-face`:
			case `font-face-src`:
			case `font-face-uri`:
			case `font-face-format`:
			case `font-face-name`:
			case `missing-glyph`: return !1;
			default: return !0;
		}
	}
	var wn = new Map([
		[`acceptCharset`, `accept-charset`],
		[`htmlFor`, `for`],
		[`httpEquiv`, `http-equiv`],
		[`crossOrigin`, `crossorigin`],
		[`accentHeight`, `accent-height`],
		[`alignmentBaseline`, `alignment-baseline`],
		[`arabicForm`, `arabic-form`],
		[`baselineShift`, `baseline-shift`],
		[`capHeight`, `cap-height`],
		[`clipPath`, `clip-path`],
		[`clipRule`, `clip-rule`],
		[`colorInterpolation`, `color-interpolation`],
		[`colorInterpolationFilters`, `color-interpolation-filters`],
		[`colorProfile`, `color-profile`],
		[`colorRendering`, `color-rendering`],
		[`dominantBaseline`, `dominant-baseline`],
		[`enableBackground`, `enable-background`],
		[`fillOpacity`, `fill-opacity`],
		[`fillRule`, `fill-rule`],
		[`floodColor`, `flood-color`],
		[`floodOpacity`, `flood-opacity`],
		[`fontFamily`, `font-family`],
		[`fontSize`, `font-size`],
		[`fontSizeAdjust`, `font-size-adjust`],
		[`fontStretch`, `font-stretch`],
		[`fontStyle`, `font-style`],
		[`fontVariant`, `font-variant`],
		[`fontWeight`, `font-weight`],
		[`glyphName`, `glyph-name`],
		[`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
		[`glyphOrientationVertical`, `glyph-orientation-vertical`],
		[`horizAdvX`, `horiz-adv-x`],
		[`horizOriginX`, `horiz-origin-x`],
		[`imageRendering`, `image-rendering`],
		[`letterSpacing`, `letter-spacing`],
		[`lightingColor`, `lighting-color`],
		[`markerEnd`, `marker-end`],
		[`markerMid`, `marker-mid`],
		[`markerStart`, `marker-start`],
		[`maskType`, `mask-type`],
		[`overlinePosition`, `overline-position`],
		[`overlineThickness`, `overline-thickness`],
		[`paintOrder`, `paint-order`],
		[`panose-1`, `panose-1`],
		[`pointerEvents`, `pointer-events`],
		[`renderingIntent`, `rendering-intent`],
		[`shapeRendering`, `shape-rendering`],
		[`stopColor`, `stop-color`],
		[`stopOpacity`, `stop-opacity`],
		[`strikethroughPosition`, `strikethrough-position`],
		[`strikethroughThickness`, `strikethrough-thickness`],
		[`strokeDasharray`, `stroke-dasharray`],
		[`strokeDashoffset`, `stroke-dashoffset`],
		[`strokeLinecap`, `stroke-linecap`],
		[`strokeLinejoin`, `stroke-linejoin`],
		[`strokeMiterlimit`, `stroke-miterlimit`],
		[`strokeOpacity`, `stroke-opacity`],
		[`strokeWidth`, `stroke-width`],
		[`textAnchor`, `text-anchor`],
		[`textDecoration`, `text-decoration`],
		[`textRendering`, `text-rendering`],
		[`transformOrigin`, `transform-origin`],
		[`underlinePosition`, `underline-position`],
		[`underlineThickness`, `underline-thickness`],
		[`unicodeBidi`, `unicode-bidi`],
		[`unicodeRange`, `unicode-range`],
		[`unitsPerEm`, `units-per-em`],
		[`vAlphabetic`, `v-alphabetic`],
		[`vHanging`, `v-hanging`],
		[`vIdeographic`, `v-ideographic`],
		[`vMathematical`, `v-mathematical`],
		[`vectorEffect`, `vector-effect`],
		[`vertAdvY`, `vert-adv-y`],
		[`vertOriginX`, `vert-origin-x`],
		[`vertOriginY`, `vert-origin-y`],
		[`wordSpacing`, `word-spacing`],
		[`writingMode`, `writing-mode`],
		[`xmlnsXlink`, `xmlns:xlink`],
		[`xHeight`, `x-height`]
	]), Tn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function En(e) {
		return Tn.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e;
	}
	function Dn() {}
	var On = null;
	function kn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var An = null, jn = null;
	function Mn(e) {
		var t = Ht(e);
		if (t && (e = t.stateNode)) {
			var n = e[Mt] || null;
			switch (e = t.stateNode, t.type) {
				case `input`:
					if (pn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll(`input[name="` + fn(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[Mt] || null;
								if (!i) throw Error(s(90));
								pn(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && un(r);
					}
					break;
				case `textarea`:
					_n(e, n.value, n.defaultValue);
					break;
				case `select`: t = n.value, t != null && gn(e, !!n.multiple, t, !1);
			}
		}
	}
	var Nn = !1;
	function Pn(e, t, n) {
		if (Nn) return e(t, n);
		Nn = !0;
		try {
			return e(t);
		} finally {
			if (Nn = !1, (An !== null || jn !== null) && (zd(), An && (t = An, e = jn, jn = An = null, Mn(t), e))) for (t = 0; t < e.length; t++) Mn(e[t]);
		}
	}
	function Fn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Mt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case `onClick`:
			case `onClickCapture`:
			case `onDoubleClick`:
			case `onDoubleClickCapture`:
			case `onMouseDown`:
			case `onMouseDownCapture`:
			case `onMouseMove`:
			case `onMouseMoveCapture`:
			case `onMouseUp`:
			case `onMouseUpCapture`:
			case `onMouseEnter`:
				(r = !r.disabled) || (e = e.type, r = e !== `button` && e !== `input` && e !== `select` && e !== `textarea`), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != `function`) throw Error(s(231, t, typeof n));
		return n;
	}
	var In = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, Ln = !1;
	if (In) try {
		var Rn = {};
		Object.defineProperty(Rn, "passive", { get: function() {
			Ln = !0;
		} }), window.addEventListener(`test`, Rn, Rn), window.removeEventListener(`test`, Rn, Rn);
	} catch {
		Ln = !1;
	}
	var zn = null, Bn = null, Vn = null;
	function Hn() {
		if (Vn) return Vn;
		var e, t = Bn, n = t.length, r, i = `value` in zn ? zn.value : zn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Vn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Un(e) {
		var t = e.keyCode;
		return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Wn() {
		return !0;
	}
	function Gn() {
		return !1;
	}
	function Kn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Wn : Gn, this.isPropagationStopped = Gn, this;
		}
		return S(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = Wn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = Wn);
			},
			persist: function() {},
			isPersistent: Wn
		}), t;
	}
	var qn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Jn = Kn(qn), Yn = S({}, qn, {
		view: 0,
		detail: 0
	}), Xn = Kn(Yn), Zn, Qn, $n, er = S({}, Yn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: dr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return `movementX` in e ? e.movementX : (e !== $n && ($n && e.type === `mousemove` ? (Zn = e.screenX - $n.screenX, Qn = e.screenY - $n.screenY) : Qn = Zn = 0, $n = e), Zn);
		},
		movementY: function(e) {
			return `movementY` in e ? e.movementY : Qn;
		}
	}), tr = Kn(er), nr = Kn(S({}, er, { dataTransfer: 0 })), rr = Kn(S({}, Yn, { relatedTarget: 0 })), ir = Kn(S({}, qn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ar = Kn(S({}, qn, { clipboardData: function(e) {
		return `clipboardData` in e ? e.clipboardData : window.clipboardData;
	} })), or = Kn(S({}, qn, { data: 0 })), sr = {
		Esc: `Escape`,
		Spacebar: ` `,
		Left: `ArrowLeft`,
		Up: `ArrowUp`,
		Right: `ArrowRight`,
		Down: `ArrowDown`,
		Del: `Delete`,
		Win: `OS`,
		Menu: `ContextMenu`,
		Apps: `ContextMenu`,
		Scroll: `ScrollLock`,
		MozPrintableKey: `Unidentified`
	}, cr = {
		8: `Backspace`,
		9: `Tab`,
		12: `Clear`,
		13: `Enter`,
		16: `Shift`,
		17: `Control`,
		18: `Alt`,
		19: `Pause`,
		20: `CapsLock`,
		27: `Escape`,
		32: ` `,
		33: `PageUp`,
		34: `PageDown`,
		35: `End`,
		36: `Home`,
		37: `ArrowLeft`,
		38: `ArrowUp`,
		39: `ArrowRight`,
		40: `ArrowDown`,
		45: `Insert`,
		46: `Delete`,
		112: `F1`,
		113: `F2`,
		114: `F3`,
		115: `F4`,
		116: `F5`,
		117: `F6`,
		118: `F7`,
		119: `F8`,
		120: `F9`,
		121: `F10`,
		122: `F11`,
		123: `F12`,
		144: `NumLock`,
		145: `ScrollLock`,
		224: `Meta`
	}, lr = {
		Alt: `altKey`,
		Control: `ctrlKey`,
		Meta: `metaKey`,
		Shift: `shiftKey`
	};
	function ur(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = lr[e]) ? !!t[e] : !1;
	}
	function dr() {
		return ur;
	}
	var fr = Kn(S({}, Yn, {
		key: function(e) {
			if (e.key) {
				var t = sr[e.key] || e.key;
				if (t !== `Unidentified`) return t;
			}
			return e.type === `keypress` ? (e = Un(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? cr[e.keyCode] || `Unidentified` : ``;
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: dr,
		charCode: function(e) {
			return e.type === `keypress` ? Un(e) : 0;
		},
		keyCode: function(e) {
			return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === `keypress` ? Un(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
		}
	})), pr = Kn(S({}, er, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), mr = Kn(S({}, qn, { submitter: 0 })), hr = Kn(S({}, Yn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: dr
	})), gr = Kn(S({}, qn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), _r = Kn(S({}, er, {
		deltaX: function(e) {
			return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), vr = Kn(S({}, qn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), yr = [
		9,
		13,
		27,
		32
	], br = In && `CompositionEvent` in window, xr = null;
	In && `documentMode` in document && (xr = document.documentMode);
	var Sr = In && `TextEvent` in window && !xr, Cr = In && (!br || xr && 8 < xr && 11 >= xr), wr = ` `, Tr = !1;
	function Er(e, t) {
		switch (e) {
			case `keyup`: return yr.indexOf(t.keyCode) !== -1;
			case `keydown`: return t.keyCode !== 229;
			case `keypress`:
			case `mousedown`:
			case `focusout`: return !0;
			default: return !1;
		}
	}
	function Dr(e) {
		return e = e.detail, typeof e == `object` && `data` in e ? e.data : null;
	}
	var Or = !1;
	function kr(e, t) {
		switch (e) {
			case `compositionend`: return Dr(t);
			case `keypress`: return t.which === 32 ? (Tr = !0, wr) : null;
			case `textInput`: return e = t.data, e === wr && Tr ? null : e;
			default: return null;
		}
	}
	function Ar(e, t) {
		if (Or) return e === `compositionend` || !br && Er(e, t) ? (e = Hn(), Vn = Bn = zn = null, Or = !1, e) : null;
		switch (e) {
			case `paste`: return null;
			case `keypress`:
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case `compositionend`: return Cr && t.locale !== `ko` ? null : t.data;
			default: return null;
		}
	}
	var jr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Mr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === `input` ? !!jr[e.type] : t === `textarea`;
	}
	function Nr(e, t, n, r) {
		An ? jn ? jn.push(r) : jn = [r] : An = r, t = Jf(t, `onChange`), 0 < t.length && (n = new Jn(`onChange`, `change`, null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Pr = null, Fr = null;
	function Ir(e) {
		Vf(e, 0);
	}
	function Lr(e) {
		if (un(Ut(e))) return e;
	}
	function Rr(e, t) {
		if (e === `change`) return t;
	}
	var zr = !1;
	if (In) {
		var Br;
		if (In) {
			var Vr = `oninput` in document;
			if (!Vr) {
				var Hr = document.createElement(`div`);
				Hr.setAttribute(`oninput`, `return;`), Vr = typeof Hr.oninput == `function`;
			}
			Br = Vr;
		} else Br = !1;
		zr = Br && (!document.documentMode || 9 < document.documentMode);
	}
	function Ur() {
		Pr && (Pr.detachEvent(`onpropertychange`, Wr), Fr = Pr = null);
	}
	function Wr(e) {
		if (e.propertyName === `value` && Lr(Fr)) {
			var t = [];
			Nr(t, Fr, e, kn(e)), Pn(Ir, t);
		}
	}
	function Gr(e, t, n) {
		e === `focusin` ? (Ur(), Pr = t, Fr = n, Pr.attachEvent(`onpropertychange`, Wr)) : e === `focusout` && Ur();
	}
	function Kr(e) {
		if (e === `selectionchange` || e === `keyup` || e === `keydown`) return Lr(Fr);
	}
	function qr(e, t) {
		if (e === `click`) return Lr(t);
	}
	function Jr(e, t) {
		if (e === `input` || e === `change`) return Lr(t);
	}
	function Yr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Xr = typeof Object.is == `function` ? Object.is : Yr;
	function Zr(e, t) {
		if (Xr(e, t)) return !0;
		if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!We.call(t, i) || !Xr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Qr(e) {
		if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function $r(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ei(e, t) {
		var n = $r(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = $r(n);
		}
	}
	function ti(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ti(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ni(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Qr(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == `string`;
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Qr(e.document);
		}
		return t;
	}
	function ri(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`);
	}
	var ii = In && `documentMode` in document && 11 >= document.documentMode, ai = null, oi = null, si = null, ci = !1;
	function li(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ci || ai == null || ai !== Qr(r) || (r = ai, `selectionStart` in r && ri(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), si && Zr(si, r) || (si = r, r = Jf(oi, `onSelect`), 0 < r.length && (t = new Jn(`onSelect`, `select`, null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = ai)));
	}
	function ui(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n;
	}
	var di = {
		animationend: ui(`Animation`, `AnimationEnd`),
		animationiteration: ui(`Animation`, `AnimationIteration`),
		animationstart: ui(`Animation`, `AnimationStart`),
		transitionrun: ui(`Transition`, `TransitionRun`),
		transitionstart: ui(`Transition`, `TransitionStart`),
		transitioncancel: ui(`Transition`, `TransitionCancel`),
		transitionend: ui(`Transition`, `TransitionEnd`)
	}, fi = {}, pi = {};
	In && (pi = document.createElement(`div`).style, `AnimationEvent` in window || (delete di.animationend.animation, delete di.animationiteration.animation, delete di.animationstart.animation), `TransitionEvent` in window || delete di.transitionend.transition);
	function mi(e) {
		if (fi[e]) return fi[e];
		if (!di[e]) return e;
		var t = di[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in pi) return fi[e] = t[n];
		return e;
	}
	var hi = mi(`animationend`), gi = mi(`animationiteration`), _i = mi(`animationstart`), vi = mi(`transitionrun`), yi = mi(`transitionstart`), bi = mi(`transitioncancel`), xi = mi(`transitionend`), Si = new Map(), Ci = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
	Ci.push(`scrollEnd`);
	function wi(e, t) {
		Si.set(e, t), Yt(t, [e]);
	}
	var Ti = 0;
	function Ei(e, t) {
		if (e.name != null && e.name !== `auto`) return e.name;
		if (t.autoName !== null) return t.autoName;
		e = bd.identifierPrefix;
		var n = Ti++;
		return e = `_` + e + `t_` + n.toString(32) + `_`, t.autoName = e;
	}
	function Di(e) {
		if (e == null || typeof e == `string`) return e;
		var t = null, n = Od;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === `none`) return `none`;
				t = t == null ? i : t + (` ` + i);
			}
		}
		return t ?? e.default;
	}
	function Oi(e, t) {
		return e = Di(e), t = Di(t), t == null ? e === `auto` ? null : e : t === `auto` ? null : t;
	}
	var ki = typeof reportError == `function` ? reportError : function(e) {
		if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
			var t = new window.ErrorEvent(`error`, {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == `object` && typeof process.emit == `function`) {
			process.emit(`uncaughtException`, e);
			return;
		}
		console.error(e);
	}, Ai = [], ji = 0, Mi = 0;
	function Ni() {
		for (var e = ji, t = Mi = ji = 0; t < e;) {
			var n = Ai[t];
			Ai[t++] = null;
			var r = Ai[t];
			Ai[t++] = null;
			var i = Ai[t];
			Ai[t++] = null;
			var a = Ai[t];
			if (Ai[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Li(n, i, a);
		}
	}
	function Pi(e, t, n, r) {
		Ai[ji++] = e, Ai[ji++] = t, Ai[ji++] = n, Ai[ji++] = r, Mi |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Fi(e, t, n, r) {
		return Pi(e, t, n, r), Ri(e);
	}
	function Ii(e, t) {
		return Pi(e, null, null, t), Ri(e);
	}
	function Li(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - st(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function Ri(e) {
		if (50 < kd) throw kd = 0, Ad = null, Error(s(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var zi = {};
	function Bi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Vi(e, t, n, r) {
		return new Bi(e, t, n, r);
	}
	function Hi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Ui(e, t) {
		var n = e.alternate;
		return n === null ? (n = Vi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Wi(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Gi(e, t, n, r, i, a) {
		var o = 0;
		if (r = e, typeof r == `function`) Hi(r) && (o = 1);
		else if (typeof r == `string`) o = qm(e, n, ke.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
		else e: switch (r) {
			case ge: return e = Vi(31, n, t, i), e.elementType = ge, e.lanes = a, e;
			case C: return Ki(n.children, i, a, t);
			case ce:
				o = 8, i |= 24;
				break;
			case le: return e = Vi(12, n, t, i | 2), e.elementType = le, e.lanes = a, e;
			case pe: return e = Vi(13, n, t, i), e.elementType = pe, e.lanes = a, e;
			case me: return e = Vi(19, n, t, i), e.elementType = me, e.lanes = a, e;
			case _e:
			case ye: return e = i | 32, e = Vi(30, n, t, e), e.elementType = ye, e.lanes = a, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == `object` && r) switch (r.$$typeof) {
					case de:
						o = 10;
						break e;
					case ue:
						o = 9;
						break e;
					case fe:
						o = 11;
						break e;
					case w:
						o = 14;
						break e;
					case he:
						o = 16, r = null;
						break e;
				}
				o = 29, n = Error(s(130, e === null ? `null` : typeof e, ``)), r = null;
		}
		return t = Vi(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t;
	}
	function Ki(e, t, n, r) {
		return e = Vi(7, e, r, t), e.lanes = n, e;
	}
	function qi(e, t, n) {
		return e = Vi(6, e, null, t), e.lanes = n, e;
	}
	function Ji(e) {
		var t = Vi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Yi(e, t, n) {
		return t = Vi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Xi = new WeakMap();
	function Zi(e, t) {
		if (typeof e == `object` && e) {
			var n = Xi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Ue(t)
			}, Xi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Ue(t)
		};
	}
	var Qi = [], $i = 0, ea = null, ta = 0, na = [], ra = 0, ia = null, aa = 1, j = ``;
	function M(e, t) {
		Qi[$i++] = ta, Qi[$i++] = ea, ea = e, ta = t;
	}
	function oa(e, t, n) {
		na[ra++] = aa, na[ra++] = j, na[ra++] = ia, ia = e;
		var r = aa;
		e = j;
		var i = 32 - st(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - st(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, aa = 1 << 32 - st(t) + i | n << i | r, j = a + e;
		} else aa = 1 << a | n << i | r, j = e;
	}
	function sa(e) {
		e.return !== null && (M(e, 1), oa(e, 1, 0));
	}
	function ca(e) {
		for (; e === ea;) ea = Qi[--$i], Qi[$i] = null, ta = Qi[--$i], Qi[$i] = null;
		for (; e === ia;) ia = na[--ra], na[ra] = null, j = na[--ra], na[ra] = null, aa = na[--ra], na[ra] = null;
	}
	function N(e, t) {
		na[ra++] = aa, na[ra++] = j, na[ra++] = ia, aa = t.id, j = t.overflow, ia = e;
	}
	var la = null, P = null, F = !1, ua = null, I = !1, L = Error(s(519));
	function da(e) {
		throw _a(Zi(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), L;
	}
	function fa(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[jt] = e, t[Mt] = r, n) {
			case `dialog`:
				Q(`cancel`, t), Q(`close`, t);
				break;
			case `iframe`:
			case `object`:
			case `embed`:
				Q(`load`, t);
				break;
			case `video`:
			case `audio`:
				for (n = 0; n < zf.length; n++) Q(zf[n], t);
				break;
			case `source`:
				Q(`error`, t);
				break;
			case `img`:
			case `image`:
			case `link`:
				Q(`error`, t), Q(`load`, t);
				break;
			case `details`:
				Q(`toggle`, t);
				break;
			case `input`:
				Q(`invalid`, t), mn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case `select`:
				Q(`invalid`, t);
				break;
			case `textarea`: Q(`invalid`, t), vn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || ep(t.textContent, n) ? (r.popover != null && (Q(`beforetoggle`, t), Q(`toggle`, t)), r.onScroll != null && Q(`scroll`, t), r.onScrollEnd != null && Q(`scrollend`, t), r.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || da(e, !0);
	}
	function pa(e) {
		for (la = e.return; la;) switch (la.tag) {
			case 5:
			case 31:
			case 13:
				I = !1;
				return;
			case 27:
			case 3:
				I = !0;
				return;
			default: la = la.return;
		}
	}
	function ma(e) {
		if (e !== la) return !1;
		if (!F) return pa(e), F = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === `form` || n === `button` || pp(e.type, e.memoizedProps)), n = !n), n && P && da(e), pa(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			P = dm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
			P = dm(e);
		} else t === 27 ? (t = P, Sp(e.type) ? (e = um, um = null, P = e) : P = t) : P = la ? lm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ha() {
		P = la = null, F = !1;
	}
	function ga() {
		var e = ua;
		return e !== null && (fd === null ? fd = e : fd.push.apply(fd, e), ua = null), e;
	}
	function _a(e) {
		ua === null ? ua = [e] : ua.push(e);
	}
	var va = O(null), ya = null, ba = null;
	function xa(e, t, n) {
		k(va, t._currentValue), t._currentValue = n;
	}
	function Sa(e) {
		e._currentValue = va.current, Oe(va);
	}
	function Ca(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function wa(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var a = i.dependencies;
			if (a !== null) {
				var o = i.child;
				a = a.firstContext;
				e: for (; a !== null;) {
					var c = a;
					a = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), Ca(a.return, n, e), r || (o = null);
						break e;
					}
					a = c.next;
				}
			} else if (i.tag === 18) {
				if (o = i.return, o === null) throw Error(s(341));
				o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Ca(o, n, e), o = null;
			} else i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, o = i.alternate, o !== null && (o.lanes |= n), Ca(i.return, n, e), o = i.child, o = o === null ? null : o.sibling) : o = i.child;
			if (o !== null) o.return = i;
			else for (o = i; o !== null;) {
				if (o === e) {
					o = null;
					break;
				}
				if (i = o.sibling, i !== null) {
					i.return = o.return, o = i;
					break;
				}
				o = o.return;
			}
			i = o;
		}
	}
	function R(e, t, n, r) {
		e = null;
		for (var i = t, a = !1; i !== null;) {
			if (!a) {
				if (i.flags & 524288) a = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var o = i.alternate;
				if (o === null) throw Error(s(387));
				if (o = o.memoizedProps, o !== null) {
					var c = i.type;
					Xr(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === Me.current) {
				if (o = i.alternate, o === null) throw Error(s(387));
				o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [sh] : e.push(sh));
			}
			i = i.return;
		}
		return e !== null && wa(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function z(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Xr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Ta(e) {
		ya = e, ba = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function B(e) {
		return Ea(ya, e);
	}
	function V(e, t) {
		return ya === null && Ta(e), Ea(e, t);
	}
	function Ea(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ba === null) {
			if (e === null) throw Error(s(308));
			ba = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ba = ba.next = t;
		return n;
	}
	var Da = typeof AbortController < `u` ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, Oa = t.unstable_scheduleCallback, ka = t.unstable_NormalPriority, Aa = {
		$$typeof: de,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ja() {
		return {
			controller: new Da(),
			data: new Map(),
			refCount: 0
		};
	}
	function Ma(e) {
		e.refCount--, e.refCount === 0 && Oa(ka, function() {
			e.controller.abort();
		});
	}
	function Na(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Pa = null;
	function Fa(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var Ia = null, La = 0, Ra = 0, za = null;
	function Ba(e, t) {
		if (Ia === null) {
			var n = Ia = [];
			La = 0, Ra = Pf(), za = {
				status: `pending`,
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return La++, t.then(Va, Va), t;
	}
	function Va() {
		if (--La === 0 && (Pa = null, Ia !== null)) {
			za !== null && (za.status = `fulfilled`);
			var e = Ia;
			Ia = null, Ra = 0, za = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ha(e, t) {
		var n = [], r = {
			status: `pending`,
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = `fulfilled`, r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Ua = E.S;
	E.S = function(e, t) {
		if (hd = Ye(), typeof t == `object` && t && typeof t.then == `function` && Ba(e, t), Pa !== null) for (var n = bf; n !== null;) Na(n, Pa), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = bf; r !== null;) Na(r, n), r = r.next;
			if (Ra !== 0) {
				r = Pa, r === null && (r = Pa = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		Ua !== null && Ua(e, t);
	};
	var Wa = O(null);
	function Ga() {
		var e = Wa.current;
		return e === null ? q.pooledCache : e;
	}
	function Ka(e, t) {
		t === null ? k(Wa, Wa.current) : k(Wa, t.pool);
	}
	function qa() {
		var e = Ga();
		return e === null ? null : {
			parent: Aa._currentValue,
			pool: e
		};
	}
	var Ja = Error(s(460)), Ya = Error(s(474)), Xa = Error(s(542)), Za = { then: function() {} };
	function Qa(e) {
		return e = e.status, e === `fulfilled` || e === `rejected`;
	}
	function $a(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Dn, Dn), t = n), t.status) {
			case `fulfilled`: return t.value;
			case `rejected`: throw e = t.reason, ro(e), e === void 0 && !(`reason` in t) ? Error(s(600)) : e;
			default:
				if (typeof t.status == `string`) t.then(Dn, Dn);
				else {
					if (e = q, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
					e = t, e.status = `pending`, e.then(function(e) {
						if (t.status === `pending`) {
							var n = t;
							n.status = `fulfilled`, n.value = e;
						}
					}, function(e) {
						if (t.status === `pending`) {
							var n = t;
							n.status = `rejected`, n.reason = e;
						}
					});
				}
				switch (t.status) {
					case `fulfilled`: return t.value;
					case `rejected`: throw e = t.reason, ro(e), e;
				}
				throw to = t, Ja;
		}
	}
	function eo(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == `object` && e && typeof e.then == `function` ? (to = e, Ja) : e;
		}
	}
	var to = null;
	function no() {
		if (to === null) throw Error(s(459));
		var e = to;
		return to = null, e;
	}
	function ro(e) {
		if (e === Ja || e === Xa) throw Error(s(483));
	}
	var io = null, ao = 0;
	function oo(e) {
		var t = ao;
		return ao += 1, io === null && (io = []), $a(io, e, t);
	}
	function so(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function co(e, t) {
		throw t.$$typeof === ae ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)));
	}
	function lo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = Ui(e, t), e.index = 0, e.sibling = null, e;
		}
		function a(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 0x8000002, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function o(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = qi(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === C ? (e = d(e, t, n.props.children, r, n.key), so(e, n), e) : t !== null && (t.elementType === a || typeof a == `object` && a && a.$$typeof === he && eo(a) === t.type) ? (t = i(t, n.props), so(t, n), t.return = e, t) : (t = Gi(n.type, n.key, n.props, null, e.mode, r), so(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Yi(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = Ki(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`) return t = qi(`` + t, e.mode, n), t.return = e, t;
			if (typeof t == `object` && t) {
				switch (t.$$typeof) {
					case oe: return n = Gi(t.type, t.key, t.props, null, e.mode, n), so(n, t), n.return = e, n;
					case se: return t = Yi(t, e.mode, n), t.return = e, t;
					case he: return t = eo(t), f(e, t, n);
				}
				if (T(t) || Se(t)) return t = Ki(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == `function`) return f(e, oo(t), n);
				if (t.$$typeof === de) return f(e, V(e, t), n);
				co(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`) return i === null ? c(e, t, `` + n, r) : null;
			if (typeof n == `object` && n) {
				switch (n.$$typeof) {
					case oe: return n.key === i ? l(e, t, n, r) : null;
					case se: return n.key === i ? u(e, t, n, r) : null;
					case he: return n = eo(n), p(e, t, n, r);
				}
				if (T(n) || Se(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == `function`) return p(e, t, oo(n), r);
				if (n.$$typeof === de) return p(e, t, V(e, n), r);
				co(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`) return e = e.get(n) || null, c(t, e, `` + r, i);
			if (typeof r == `object` && r) {
				switch (r.$$typeof) {
					case oe: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case se: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case he: return r = eo(r), m(e, t, n, r, i);
				}
				if (T(r) || Se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == `function`) return m(e, t, n, oo(r), i);
				if (r.$$typeof === de) return m(e, t, n, V(t, r), i);
				co(t, r);
			}
			return null;
		}
		function h(i, o, s, c) {
			for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), F && M(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
				return F && M(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), F && M(i, h), l;
		}
		function g(i, o, c, l) {
			if (c == null) throw Error(s(151));
			for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), F && M(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
				return F && M(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), F && M(i, g), u;
		}
		function _(e, r, a, c) {
			if (typeof a == `object` && a && a.type === C && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == `object` && a) {
				switch (a.$$typeof) {
					case oe:
						e: {
							for (var l = a.key; r !== null;) {
								if (r.key === l) {
									if (l = a.type, l === C) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, a.props.children), so(c, a), c.return = e, e = c;
											break e;
										}
									} else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === he && eo(l) === r.type) {
										n(e, r.sibling), c = i(r, a.props), so(c, a), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							a.type === C ? (c = Ki(a.props.children, e.mode, c, a.key), so(c, a), c.return = e, e = c) : (c = Gi(a.type, a.key, a.props, null, e.mode, c), so(c, a), c.return = e, e = c);
						}
						return o(e);
					case se:
						e: {
							for (l = a.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
										n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Yi(a, e.mode, c), c.return = e, e = c;
						}
						return o(e);
					case he: return a = eo(a), _(e, r, a, c);
				}
				if (T(a)) return h(e, r, a, c);
				if (Se(a)) {
					if (l = Se(a), typeof l != `function`) throw Error(s(150));
					return a = l.call(a), g(e, r, a, c);
				}
				if (typeof a.then == `function`) return _(e, r, oo(a), c);
				if (a.$$typeof === de) return _(e, r, V(e, a), c);
				co(e, a);
			}
			return typeof a == `string` && a !== `` || typeof a == `number` || typeof a == `bigint` ? (a = `` + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = qi(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				ao = 0;
				var i = _(e, t, n, r);
				return io = null, i;
			} catch (t) {
				if (t === Ja || t === Xa) throw t;
				var a = Vi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var uo = lo(!0), fo = lo(!1), po = !1;
	function mo(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function ho(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function go(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function _o(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Ri(e), Li(e, null, n), t;
		}
		return Pi(e, r, t, n), Ri(e);
	}
	function vo(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wt(e, n);
		}
	}
	function yo(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var bo = !1;
	function xo() {
		if (bo) {
			var e = za;
			if (e !== null) throw e;
		}
	}
	function So(e, t, n, r) {
		bo = !1;
		var i = e.updateQueue;
		po = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (Y & f) === f : (r & f) === f) {
					f !== 0 && f === Ra && (bo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == `function`) {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == `function` ? m.call(g, d, f) : m, f == null) break e;
								d = S({}, d, f);
								break e;
							case 2: po = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), od |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Co(e, t) {
		if (typeof e != `function`) throw Error(s(191, e));
		e.call(t);
	}
	function wo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Co(n[e], t);
	}
	var To = O(null), Eo = O(0);
	function Do(e, t) {
		e = id, k(Eo, e), k(To, t), id = e | t.baseLanes;
	}
	function Oo() {
		k(Eo, id), k(To, To.current);
	}
	function ko() {
		id = Eo.current, Oe(To), Oe(Eo);
	}
	var Ao = O(null), jo = null;
	function Mo(e) {
		var t = e.alternate;
		k(Lo, Lo.current & 1), k(Ao, e), jo === null && (t === null || To.current !== null || t.memoizedState !== null) && (jo = e);
	}
	function No(e) {
		k(Lo, Lo.current), k(Ao, e), jo === null && (jo = e);
	}
	function Po(e) {
		e.tag === 22 ? (k(Lo, Lo.current), k(Ao, e), jo === null && (jo = e)) : Fo();
	}
	function Fo() {
		k(Lo, Lo.current), k(Ao, Ao.current);
	}
	function Io(e) {
		Oe(Ao), jo === e && (jo = null), Oe(Lo);
	}
	var Lo = O(0);
	function Ro(e, t) {
		k(Ao, Ao.current), k(Lo, t);
	}
	function zo(e) {
		Oe(Lo), Oe(Ao), jo === e && (jo = null);
	}
	function Bo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || om(n) || sm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== `independent`) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Vo = 0, H = null, U = null, Ho = null, Uo = !1, Wo = !1, Go = !1, Ko = 0, qo = 0, Jo = null, Yo = 0;
	function Xo() {
		throw Error(s(321));
	}
	function Zo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Xr(e[n], t[n])) return !1;
		return !0;
	}
	function Qo(e, t, n, r, i, a) {
		return Vo = a, H = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, E.H = e === null || e.memoizedState === null ? hc : gc, Go = !1, a = n(r, i), Go = !1, Wo && (a = es(t, n, r, i)), $o(e), a;
	}
	function $o(e) {
		E.H = mc;
		var t = U !== null && U.next !== null;
		if (Vo = 0, Ho = U = H = null, Uo = !1, qo = 0, Jo = null, t) throw Error(s(300));
		e === null || Nc || (e = e.dependencies, e !== null && z(e) && (Nc = !0));
	}
	function es(e, t, n, r) {
		H = e;
		var i = 0;
		do {
			if (Wo && (Jo = null), qo = 0, Wo = !1, 25 <= i) throw Error(s(301));
			if (i += 1, Ho = U = null, e.updateQueue != null) {
				var a = e.updateQueue;
				a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0);
			}
			E.H = _c, a = t(n, r);
		} while (Wo);
		return a;
	}
	function ts() {
		var e = E.H, t = e.useState()[0];
		return t = typeof t.then == `function` ? cs(t) : t, e = e.useState()[0], (U === null ? null : U.memoizedState) !== e && (H.flags |= 1024), t;
	}
	function ns() {
		var e = Ko !== 0;
		return Ko = 0, e;
	}
	function rs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function is(e) {
		if (Uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			Uo = !1;
		}
		Vo = 0, Ho = U = H = null, Wo = !1, qo = Ko = 0, Jo = null;
	}
	function as() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e, Ho;
	}
	function os() {
		if (U === null) {
			var e = H.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = U.next;
		var t = Ho === null ? H.memoizedState : Ho.next;
		if (t !== null) Ho = t, U = e;
		else {
			if (e === null) throw H.alternate === null ? Error(s(467)) : Error(s(310));
			U = e, e = {
				memoizedState: U.memoizedState,
				baseState: U.baseState,
				baseQueue: U.baseQueue,
				queue: U.queue,
				next: null
			}, Ho === null ? H.memoizedState = Ho = e : Ho = Ho.next = e;
		}
		return Ho;
	}
	function ss() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function cs(e) {
		var t = qo;
		return qo += 1, Jo === null && (Jo = []), e = $a(Jo, e, t), t = H, (Ho === null ? t.memoizedState : Ho.next) === null && (t = t.alternate, E.H = t === null || t.memoizedState === null ? hc : gc), e;
	}
	function ls(e) {
		if (typeof e == `object` && e) {
			if (typeof e.then == `function`) return cs(e);
			if (e.$$typeof === be) return;
			if (e.$$typeof === de) return B(e);
		}
		throw Error(s(438, String(e)));
	}
	function us(e) {
		var t = null, n = H.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = H.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ss(), H.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ve;
		return t.index++, n;
	}
	function ds(e, t) {
		return typeof t == `function` ? t(e) : t;
	}
	function fs(e) {
		return ps(os(), U, e);
	}
	function ps(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(s(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, a = r.pending;
		if (a !== null) {
			if (i !== null) {
				var o = i.next;
				i.next = a.next, a.next = o;
			}
			t.baseQueue = i = a, r.pending = null;
		}
		if (a = e.baseState, i === null) e.memoizedState = a;
		else {
			t = i.next;
			var c = o = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Vo & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ra && (d = !0);
					else if ((Vo & p) === p) {
						u = u.next, p === Ra && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, o = a) : l = l.next = f, H.lanes |= p, od |= p;
					f = u.action, Go && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, o = a) : l = l.next = p, H.lanes |= f, od |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? o = a : l.next = c, !Xr(a, e.memoizedState) && (Nc = !0, d && (n = za, n !== null))) throw n;
			e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function ms(e) {
		var t = os(), n = t.queue;
		if (n === null) throw Error(s(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, a = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var o = i = i.next;
			do
				a = e(a, o.action), o = o.next;
			while (o !== i);
			Xr(a, t.memoizedState) || (Nc = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a;
		}
		return [a, r];
	}
	function hs(e, t, n) {
		var r = H, i = os(), a = F;
		if (a) {
			if (n === void 0) throw Error(s(407));
			n = n();
		} else n = t();
		var o = !Xr((U || i).memoizedState, n);
		if (o && (i.memoizedState = n, Nc = !0), i = i.queue, Bs(vs.bind(null, r, i, e), [e]), e = i.getSnapshot !== t || o || Ho !== null && !!(Ho.memoizedState.tag & 1), Fs(e ? 9 : 8, { destroy: void 0 }, _s.bind(null, r, i, n, t), null), e) {
			if (r.flags |= 2048, q === null) throw Error(s(349));
			a || Vo & 127 || gs(r, t, n);
		}
		return n;
	}
	function gs(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = H.updateQueue, t === null ? (t = ss(), H.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function _s(e, t, n, r) {
		t.value = n, t.getSnapshot = r, ys(t) && bs(e);
	}
	function vs(e, t, n) {
		return n(function() {
			ys(t) && bs(e);
		});
	}
	function ys(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Xr(e, n);
		} catch {
			return !0;
		}
	}
	function bs(e) {
		var t = Ii(e, 2);
		t !== null && Pd(t, e, 2);
	}
	function xs(e) {
		var t = as();
		if (typeof e == `function`) {
			var n = e;
			if (e = n(), Go) {
				ot(!0);
				try {
					n();
				} finally {
					ot(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ds,
			lastRenderedState: e
		}, t;
	}
	function Ss(e, t, n, r) {
		return e.baseState = n, ps(e, U, typeof r == `function` ? r : ds);
	}
	function Cs(e, t, n, r, i) {
		if (dc(e)) throw Error(s(485));
		if (e = t.action, e !== null) {
			var a = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: `pending`,
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					a.listeners.push(e);
				}
			};
			E.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, ws(t, a)) : (a.next = n.next, t.pending = n.next = a);
		}
	}
	function ws(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = E.T, o = {};
			o.types = a === null ? null : a.types, E.T = o;
			try {
				var s = n(i, r), c = E.S;
				c !== null && c(o, s), Ts(e, t, s);
			} catch (n) {
				Ds(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), E.T = a;
			}
		} else try {
			a = n(i, r), Ts(e, t, a);
		} catch (n) {
			Ds(e, t, n);
		}
	}
	function Ts(e, t, n) {
		typeof n == `object` && n && typeof n.then == `function` ? n.then(function(n) {
			Es(e, t, n);
		}, function(n) {
			return Ds(e, t, n);
		}) : Es(e, t, n);
	}
	function Es(e, t, n) {
		t.status = `fulfilled`, t.value = n, Os(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, ws(e, n)));
	}
	function Ds(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = `rejected`, t.reason = n, Os(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Os(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function ks(e, t) {
		return t;
	}
	function As(e, t) {
		if (F) {
			var n = q.formState;
			if (n !== null) {
				e: {
					var r = H;
					if (F) {
						if (P) {
							t: {
								for (var i = P, a = I; i.nodeType !== 8;) if (!a || (i = lm(i.nextSibling), i === null)) {
									i = null;
									break t;
								}
								a = i.data, i = a === `F!` || a === `F` ? i : null;
							}
							if (i) {
								P = lm(i.nextSibling), r = i.data === `F!`;
								break e;
							}
						}
						da(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = as(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: ks,
			lastRenderedState: t
		}, n.queue = r, n = cc.bind(null, H, r), r.dispatch = n, r = xs(!1), a = uc.bind(null, H, !1, r.queue), r = as(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Cs.bind(null, H, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function js(e) {
		return Ms(os(), U, e);
	}
	function Ms(e, t, n) {
		if (t = ps(e, t, ks)[0], e = fs(ds)[0], typeof t == `object` && t && typeof t.then == `function`) try {
			var r = cs(t);
		} catch (e) {
			throw e === Ja ? Xa : e;
		}
		else r = t;
		t = os();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (H.flags |= 2048, Fs(9, { destroy: void 0 }, Ns.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Ns(e, t) {
		e.action = t;
	}
	function Ps(e) {
		var t = os(), n = U;
		if (n !== null) return Ms(t, n, e);
		os(), t = t.memoizedState, n = os();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function Fs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = H.updateQueue, t === null && (t = ss(), H.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Is() {
		return os().memoizedState;
	}
	function Ls(e, t, n, r) {
		var i = as();
		H.flags |= e, i.memoizedState = Fs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Rs(e, t, n, r) {
		var i = os();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		U !== null && r !== null && Zo(r, U.memoizedState.deps) ? i.memoizedState = Fs(t, a, n, r) : (H.flags |= e, i.memoizedState = Fs(1 | t, a, n, r));
	}
	function zs(e, t) {
		Ls(8390656, 8, e, t);
	}
	function Bs(e, t) {
		Rs(2048, 8, e, t);
	}
	function Vs(e) {
		H.flags |= 4;
		var t = H.updateQueue;
		if (t === null) t = ss(), H.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function Hs(e) {
		var t = os().memoizedState;
		return Vs({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(s(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function Us(e, t) {
		return Rs(4, 2, e, t);
	}
	function Ws(e, t) {
		return Rs(4, 4, e, t);
	}
	function Gs(e, t) {
		if (typeof t == `function`) {
			e = e();
			var n = t(e);
			return function() {
				typeof n == `function` ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Ks(e, t, n) {
		n = n == null ? null : n.concat([e]), Rs(4, 4, Gs.bind(null, t, e), n);
	}
	function qs() {}
	function Js(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Zo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ys(e, t) {
		var n = os();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Zo(t, r[1])) return r[0];
		if (r = e(), Go) {
			ot(!0);
			try {
				e();
			} finally {
				ot(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Xs(e, t, n) {
		return n === void 0 || Vo & 0x40000000 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Md(), H.lanes |= e, od |= e, n);
	}
	function Zs(e, t, n, r) {
		return Xr(n, t) ? n : To.current === null ? !(Vo & 106) || Vo & 0x40000000 && !(Y & 261930) ? (Nc = !0, e.memoizedState = n) : (e = Md(), H.lanes |= e, od |= e, t) : (e = Xs(e, n, r), Xr(e, t) || (Nc = !0), e);
	}
	function Qs(e, t, n, r, i) {
		var a = D.p;
		D.p = a !== 0 && 8 > a ? a : 8;
		var o = E.T, s = {};
		s.types = o === null ? null : o.types, E.T = s, uc(e, !1, t, n);
		try {
			var c = i(), l = E.S;
			l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? lc(e, t, Ha(c, r), jd(e)) : lc(e, t, r, jd(e));
		} catch (n) {
			lc(e, t, {
				then: function() {},
				status: `rejected`,
				reason: n
			}, jd());
		} finally {
			D.p = a, o !== null && s.types !== null && (o.types = s.types), E.T = o;
		}
	}
	function $s() {}
	function ec(e, t, n, r) {
		if (e.tag !== 5) throw Error(s(476));
		Qs(e, tc(e).queue, t, Te, n === null ? $s : function() {
			return nc(e), n(r);
		});
	}
	function tc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Te,
			baseState: Te,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: Te
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: ds,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function nc(e) {
		var t = tc(e);
		t.next === null && (t = e.alternate.memoizedState), lc(e, t.next.queue, {}, jd());
	}
	function rc() {
		return B(sh);
	}
	function ic() {
		return os().memoizedState;
	}
	function ac() {
		return os().memoizedState;
	}
	function oc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = jd();
					e = go(n);
					var r = _o(t, e, n);
					r !== null && (Pd(r, t, n), vo(r, t, n)), t = { cache: ja() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function sc(e, t, n) {
		var r = jd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e) ? fc(t, n) : (n = Fi(e, t, n, r), n !== null && (Pd(n, e, r), pc(n, t, r)));
	}
	function cc(e, t, n) {
		lc(e, t, n, jd());
	}
	function lc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (dc(e)) fc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Xr(s, o)) return Pi(e, t, i, 0), q === null && Ni(), !1;
			} catch {}
			if (n = Fi(e, t, i, r), n !== null) return Pd(n, e, r), pc(n, t, r), !0;
		}
		return !1;
	}
	function uc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Pf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, dc(e)) {
			if (t) throw Error(s(479));
		} else t = Fi(e, n, r, 2), t !== null && Pd(t, e, 2);
	}
	function dc(e) {
		var t = e.alternate;
		return e === H || t !== null && t === H;
	}
	function fc(e, t) {
		Wo = Uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function pc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wt(e, n);
		}
	}
	var mc = {
		readContext: B,
		use: ls,
		useCallback: Xo,
		useContext: Xo,
		useEffect: Xo,
		useImperativeHandle: Xo,
		useLayoutEffect: Xo,
		useInsertionEffect: Xo,
		useMemo: Xo,
		useReducer: Xo,
		useRef: Xo,
		useState: Xo,
		useDebugValue: Xo,
		useDeferredValue: Xo,
		useTransition: Xo,
		useSyncExternalStore: Xo,
		useId: Xo,
		useHostTransitionStatus: Xo,
		useFormState: Xo,
		useActionState: Xo,
		useOptimistic: Xo,
		useMemoCache: Xo,
		useCacheRefresh: Xo,
		useEffectEvent: Xo
	}, hc = {
		readContext: B,
		use: ls,
		useCallback: function(e, t) {
			return as().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: B,
		useEffect: zs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ls(4194308, 4, Gs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ls(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ls(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = as();
			t = t === void 0 ? null : t;
			var r = e();
			if (Go) {
				ot(!0);
				try {
					e();
				} finally {
					ot(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = as();
			if (n !== void 0) {
				var i = n(t);
				if (Go) {
					ot(!0);
					try {
						n(t);
					} finally {
						ot(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = sc.bind(null, H, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = as();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = xs(e);
			var t = e.queue, n = cc.bind(null, H, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Xs(as(), e, t);
		},
		useTransition: function() {
			var e = xs(!1);
			return e = Qs.bind(null, H, e.queue, !0, !1), as().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = H, i = as();
			if (F) {
				if (n === void 0) throw Error(s(407));
				n = n();
			} else {
				if (n = t(), q === null) throw Error(s(349));
				Y & 127 || gs(r, t, n);
			}
			i.memoizedState = n;
			var a = {
				value: n,
				getSnapshot: t
			};
			return i.queue = a, zs(vs.bind(null, r, a, e), [e]), r.flags |= 2048, Fs(9, { destroy: void 0 }, _s.bind(null, r, a, n, t), null), n;
		},
		useId: function() {
			var e = as(), t = q.identifierPrefix;
			if (F) {
				var n = j, r = aa;
				n = (r & ~(1 << 32 - st(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = Ko++, 0 < n && (t += `H` + n.toString(32)), t += `_`;
			} else n = Yo++, t = `_` + t + `r_` + n.toString(32) + `_`;
			return e.memoizedState = t;
		},
		useHostTransitionStatus: rc,
		useFormState: As,
		useActionState: As,
		useOptimistic: function(e) {
			var t = as();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = uc.bind(null, H, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: us,
		useCacheRefresh: function() {
			return as().memoizedState = oc.bind(null, H);
		},
		useEffectEvent: function(e) {
			var t = as(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(s(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, gc = {
		readContext: B,
		use: ls,
		useCallback: Js,
		useContext: B,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: fs,
		useRef: Is,
		useState: function() {
			return fs(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			return Zs(os(), U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = fs(ds)[0], t = os().memoizedState;
			return [typeof e == `boolean` ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: js,
		useActionState: js,
		useOptimistic: function(e, t) {
			return Ss(os(), U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	}, _c = {
		readContext: B,
		use: ls,
		useCallback: Js,
		useContext: B,
		useEffect: Bs,
		useImperativeHandle: Ks,
		useInsertionEffect: Us,
		useLayoutEffect: Ws,
		useMemo: Ys,
		useReducer: ms,
		useRef: Is,
		useState: function() {
			return ms(ds);
		},
		useDebugValue: qs,
		useDeferredValue: function(e, t) {
			var n = os();
			return U === null ? Xs(n, e, t) : Zs(n, U.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ms(ds)[0], t = os().memoizedState;
			return [typeof e == `boolean` ? e : cs(e), t];
		},
		useSyncExternalStore: hs,
		useId: ic,
		useHostTransitionStatus: rc,
		useFormState: Ps,
		useActionState: Ps,
		useOptimistic: function(e, t) {
			var n = os();
			return U === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ss(n, U, e, t);
		},
		useMemoCache: us,
		useCacheRefresh: ac,
		useEffectEvent: Hs
	};
	function vc(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var yc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = jd(), i = go(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = _o(e, i, r), t !== null && (Pd(t, e, r), vo(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = jd(), r = go(n);
			r.tag = 2, t != null && (r.callback = t), t = _o(e, r, n), t !== null && (Pd(t, e, n), vo(t, e, n));
		}
	};
	function bc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Zr(n, r) || !Zr(i, a) : !0;
	}
	function xc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yc.enqueueReplaceState(t, t.state, null);
	}
	function Sc(e, t) {
		var n = t;
		if (`ref` in t) for (var r in n = {}, t) r !== `ref` && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = S({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Cc(e) {
		ki(e);
	}
	function wc(e) {
		console.error(e);
	}
	function Tc(e) {
		ki(e);
	}
	function Ec(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Dc(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Oc(e, t, n) {
		return n = go(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Ec(e, t);
		}, n;
	}
	function kc(e) {
		return e = go(e), e.tag = 3, e;
	}
	function Ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == `function`) {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Dc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == `function` && (e.callback = function() {
			Dc(t, n, r), typeof i != `function` && (vd === null ? vd = new Set([this]) : vd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? `` : e });
		});
	}
	function jc(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
			if (t = n.alternate, t !== null && R(t, n, i, !0), n = Ao.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return jo === null ? Kd() : n.alternate === null && ad === 0 && (ad = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), mf(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === Za ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), mf(e, r, i)), !1;
				}
				throw Error(s(435, n.tag));
			}
			return mf(e, r, i), Kd(), !1;
		}
		if (F) return t = Ao.current, t === null ? (r !== L && (t = Error(s(423), { cause: r }), _a(Zi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = Zi(r, n), i = Oc(e.stateNode, r, i), yo(e, i), ad !== 4 && (ad = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== L && (e = Error(s(422), { cause: r }), _a(Zi(e, n)))), !1;
		var a = Error(s(520), { cause: r });
		if (a = Zi(a, n), dd === null ? dd = [a] : dd.push(a), ad !== 4 && (ad = 2), t === null) return !0;
		r = Zi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Oc(n.stateNode, r, e), yo(n, e), !1;
				case 1:
					if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || a !== null && typeof a.componentDidCatch == `function` && (vd === null || !vd.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = kc(i), Ac(i, e, n, r), yo(n, i), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Mc = Error(s(461)), Nc = !1;
	function Pc(e, t, n, r) {
		t.child = e === null ? fo(t, null, n, r) : uo(t, e.child, n, r);
	}
	function Fc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if (`ref` in r) {
			var o = {};
			for (var s in r) s !== `ref` && (o[s] = r[s]);
		} else o = r;
		return Ta(t), r = Qo(e, t, n, o, a, i), s = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (F && s && sa(t), t.flags |= 1, Pc(e, t, r, i), t.child);
	}
	function Ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == `function` && !Hi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Lc(e, t, a, r, i)) : (e = Gi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ul(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Zr : n, n(o, r) && e.ref === t.ref) return ll(e, t, i);
		}
		return t.flags |= 1, e = Ui(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Lc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Zr(a, r) && e.ref === t.ref) {
				if (Nc = !1, t.pendingProps = r = a, ul(e, i)) e.flags & 131072 && (Nc = !0);
				else return t.lanes = e.lanes, ll(e, t, i);
			}
		}
		return Gc(e, t, n, r, i);
	}
	function Rc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === `hidden`) {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Bc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ka(t, a === null ? null : a.cachePool), a === null ? Oo() : Do(t, a), Po(t);
			else return r = t.lanes = 536870912, Bc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ka(t, null), Oo(), Fo()) : (Ka(t, a.cachePool), Do(t, a), Fo(), t.memoizedState = null);
		return Pc(e, t, i, n), t.child;
	}
	function zc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Bc(e, t, n, r, i) {
		var a = Ga();
		return a = a === null ? null : {
			parent: Aa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ka(t, null), Oo(), Po(t), e !== null && R(e, t, r, !0), t.childLanes = i, null;
	}
	function Vc(e, t) {
		return t = el({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Hc(e, t, n) {
		return uo(t, e.child, null, n), e = Vc(t, t.pendingProps), e.flags |= 2, Io(t), t.memoizedState = null, e;
	}
	function Uc(e, t, n) {
		var r = t.pendingProps, i = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (F) {
				if (r.mode === `hidden`) return e = Vc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, zc(null, e);
				if (No(t), (e = P) ? (e = am(e, I), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ia === null ? null : {
						id: aa,
						overflow: j
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ji(e), n.return = t, t.child = n, la = t, P = null)) : e = null, e === null) throw da(t);
				return t.lanes = 536870912, null;
			}
			return Vc(t, r);
		}
		var a = e.memoizedState;
		if (a !== null) {
			var o = a.dehydrated;
			if (No(t), i) {
				if (t.flags & 256) t.flags &= -257, t = Hc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(s(558));
			} else if (Nc || R(e, t, n, !1), i = (n & e.childLanes) !== 0, Nc || i) {
				if (To.current === null) {
					if (r = q, r !== null && (o = Tt(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Ii(e, o), Pd(r, e, o), Mc;
					Kd();
				}
				t = Hc(e, t, n);
			} else e = a.treeContext, P = lm(o.nextSibling), la = t, F = !0, ua = null, I = !1, e !== null && N(t, e), t = Vc(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = Ui(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function Wc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != `function` && typeof n != `object`) throw Error(s(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Gc(e, t, n, r, i) {
		return Ta(t), n = Qo(e, t, n, r, void 0, i), r = ns(), e !== null && !Nc ? (rs(e, t, i), ll(e, t, i)) : (F && r && sa(t), t.flags |= 1, Pc(e, t, n, i), t.child);
	}
	function Kc(e, t, n, r, i, a) {
		return Ta(t), t.updateQueue = null, n = es(t, r, n, i), $o(e), r = ns(), e !== null && !Nc ? (rs(e, t, a), ll(e, t, a)) : (F && r && sa(t), t.flags |= 1, Pc(e, t, n, a), t.child);
	}
	function qc(e, t, n, r, i) {
		if (Ta(t), t.stateNode === null) {
			var a = zi, o = n.contextType;
			typeof o == `object` && o && (a = B(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, mo(t), o = n.contextType, a.context = typeof o == `object` && o ? B(o) : zi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (vc(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && yc.enqueueReplaceState(a, a.state, null), So(t, r, a, i), xo(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Sc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = zi, typeof u == `object` && u && (o = B(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && xc(t, a, r, o), po = !1;
			var f = t.memoizedState;
			a.state = f, So(t, r, a, i), xo(), l = t.memoizedState, s || f !== l || po ? (typeof d == `function` && (vc(t, n, d, r), l = t.memoizedState), (c = po || bc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, ho(e, t), o = t.memoizedProps, u = Sc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = zi, typeof l == `object` && l && (c = B(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && xc(t, a, r, c), po = !1, f = t.memoizedState, a.state = f, So(t, r, a, i), xo();
			var p = t.memoizedState;
			o !== d || f !== p || po || e !== null && e.dependencies !== null && z(e.dependencies) ? (typeof s == `function` && (vc(t, n, s, r), p = t.memoizedState), (u = po || bc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && z(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, Wc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = uo(t, e.child, null, i), t.child = uo(t, null, n, i)) : Pc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = ll(e, t, i), e;
	}
	function Jc(e, t, n, r) {
		return ha(), t.flags |= 256, Pc(e, t, n, r), t.child;
	}
	var Yc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Xc(e) {
		return {
			baseLanes: e,
			cachePool: qa()
		};
	}
	function Zc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= ld), e;
	}
	function Qc(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Lo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (F) {
				if (i ? Mo(t) : Fo(), (e = P) ? (e = am(e, I), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ia === null ? null : {
						id: aa,
						overflow: j
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Ji(e), n.return = t, t.child = n, la = t, P = null)) : e = null, e === null) throw da(t);
				return t.lanes = sm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Fo(), i = t.mode, a = el({
				mode: `hidden`,
				children: a
			}, i), r = Ki(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Xc(n), r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(null, r)) : (Mo(t), $c(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return nl(e, t, a, o, r, c, s, n);
		}
		return i ? (Fo(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Ui(s, {
			mode: `hidden`,
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 0x47f00000, c === null ? (i = Ki(i, a, n, null), i.flags |= 2) : i = Ui(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, zc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Xc(n) : (a = i.cachePool, a === null ? a = qa() : (s = Aa._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = Zc(e, o, n), t.memoizedState = Yc, zc(e.child, r)) : (Mo(t), n = e.child, e = n.sibling, n = Ui(n, {
			mode: `visible`,
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function $c(e, t) {
		return t = el({
			mode: `visible`,
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function el(e, t) {
		return e = Vi(22, e, null, t), e.lanes = 0, e;
	}
	function tl(e, t, n) {
		return uo(t, e.child, null, n), e = $c(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function nl(e, t, n, r, i, a, o, c) {
		if (n) return t.flags & 256 ? (Mo(t), t.flags &= -257, tl(e, t, c)) : t.memoizedState === null ? (Fo(), a = i.fallback, o = t.mode, i = el({
			mode: `visible`,
			children: i.children
		}, o), a = Ki(a, o, c, null), a.flags |= 2, i.return = t, a.return = t, i.sibling = a, t.child = i, uo(t, e.child, null, c), i = t.child, i.memoizedState = Xc(c), i.childLanes = Zc(e, r, c), t.memoizedState = Yc, zc(null, i)) : (Fo(), t.child = e.child, t.flags |= 128, null);
		if (Mo(t), sm(a)) {
			if (r = a.nextSibling && a.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== `` && (i = Error(s(419)), i.stack = ``, i.digest = r, _a({
				value: i,
				source: null,
				stack: null
			})), tl(e, t, c);
		}
		if (Nc || R(e, t, c, !1), r = (c & e.childLanes) !== 0, Nc || r) {
			if (To.current !== null) return tl(e, t, c);
			if (r = q, r !== null && (i = Tt(r, c), i !== 0 && i !== o.retryLane)) throw o.retryLane = i, Ii(e, i), Pd(r, e, i), Mc;
			return om(a) || Kd(), tl(e, t, c);
		}
		return om(a) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, P = lm(a.nextSibling), la = t, F = !0, ua = null, I = !1, e !== null && N(t, e), t = $c(t, i.children), t.flags |= 0x8001000, t);
	}
	function rl(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Ca(e.return, t, n);
	}
	function il(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Bo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function al(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function ol(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function sl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Lo.current;
		if (t.flags & 128) return Ro(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ro(t, o), i === `backwards` && e !== null ? (ol(e), Pc(e, t, r, n), ol(e)) : Pc(e, t, r, n), r = F ? ta : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && rl(e, n, t);
			else if (e.tag === 19) rl(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case `backwards`:
				n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, ol(t)), al(t, !0, i, null, a, r);
				break;
			case `unstable_legacy-backwards`:
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Bo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				al(t, !0, n, null, a, r);
				break;
			case `together`:
				al(t, !1, null, null, void 0, r);
				break;
			case `independent`:
				t.memoizedState = null;
				break;
			default: n = il(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), al(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function cl(e, t, n) {
		var r = t.pendingProps;
		return xa(t, t.type, r.value), Pc(e, t, r.children, n), t.child;
	}
	function ll(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), od |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (R(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(s(153));
		if (t.child !== null) {
			for (e = t.child, n = Ui(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Ui(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ul(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && z(e)));
	}
	function dl(e, t, n) {
		switch (t.tag) {
			case 3:
				Ne(t, t.stateNode.containerInfo), xa(t, Aa, e.memoizedState.cache), ha();
				break;
			case 27:
			case 5:
				Fe(t);
				break;
			case 4:
				Ne(t, t.stateNode.containerInfo);
				break;
			case 10:
				xa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, No(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Mo(t), t.flags |= 128, null;
					r = R(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? Qc(e, t, n) : (Mo(t), e = ll(e, t, n), e === null ? null : e.sibling);
				}
				Mo(t);
				break;
			case 19:
				if (t.flags & 128) return sl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (R(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return sl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ro(t, Lo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Rc(e, t, n, t.pendingProps);
			case 24: xa(t, Aa, e.memoizedState.cache);
		}
		return ll(e, t, n);
	}
	function fl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Nc = !0;
			else {
				if (!ul(e, n) && !(t.flags & 128)) return Nc = !1, dl(e, t, n);
				Nc = !!(e.flags & 131072);
			}
		} else Nc = !1, F && t.flags & 1048576 && oa(t, ta, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = eo(t.elementType), t.type = e, typeof e == `function`) Hi(e) ? (r = Sc(e, r), t.tag = 1, t = qc(null, t, e, r, n)) : (t.tag = 0, t = Gc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === fe) {
								t.tag = 11, t = Fc(null, t, e, r, n);
								break e;
							}
							if (i === w) {
								t.tag = 14, t = Ic(null, t, e, r, n);
								break e;
							}
							if (i === de) {
								t.tag = 10, t.type = e, t = cl(null, t, n);
								break e;
							}
						}
						throw t = we(e) || e, Error(s(306, t, ``));
					}
				}
				return t;
			case 0: return Gc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Sc(r, t.pendingProps), qc(e, t, r, i, n);
			case 3:
				e: {
					if (Ne(t, t.stateNode.containerInfo), e === null) throw Error(s(387));
					r = t.pendingProps;
					var a = t.memoizedState;
					i = a.element, ho(e, t), So(t, r, null, n);
					var o = t.memoizedState;
					if (r = o.cache, xa(t, Aa, r), r !== a.cache && wa(t, [Aa], n, !0), xo(), r = o.element, a.isDehydrated) {
						if (a = {
							element: r,
							isDehydrated: !1,
							cache: o.cache
						}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
							t = Jc(e, t, r, n);
							break e;
						}
						if (r !== i) {
							i = Zi(Error(s(424)), t), _a(i), t = Jc(e, t, r, n);
							break e;
						}
						for (e = t.stateNode.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, P = lm(e.firstChild), la = t, F = !0, ua = null, I = !0, n = fo(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ha(), r === i) {
							t = ll(e, t, n);
							break e;
						}
						Pc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return Wc(e, t), e === null ? (n = Nm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : F || (t.stateNode = fp(t.type, t.pendingProps, je.current, t)) : t.memoizedState = Nm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Fe(t), e === null && F && (r = t.stateNode = hm(t.type, t.pendingProps, je.current), la = t, I = !0, i = P, Sp(t.type) ? (um = i, P = lm(r.firstChild)) : P = i), Pc(e, t, t.pendingProps.children, n), Wc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && F && ((i = r = P) && (r = rm(r, t.type, t.pendingProps, I), r === null ? i = !1 : (t.stateNode = r, la = t, P = lm(r.firstChild), I = !1, i = !0)), i || da(t)), Fe(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, pp(i, a) ? r = null : o !== null && pp(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = Qo(e, t, ts, null, null, n), sh._currentValue = i), Wc(e, t), Pc(e, t, r, n), t.child;
			case 6: return e === null && F && ((e = n = P) && (n = im(n, t.pendingProps, I), n === null ? e = !1 : (t.stateNode = n, la = t, P = null, e = !0)), e || da(t)), null;
			case 13: return Qc(e, t, n);
			case 4: return Ne(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = uo(t, null, r, n) : Pc(e, t, r, n), t.child;
			case 11: return Fc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, Wc(e, t), Pc(e, t, r, n), t.child;
			case 8:
			case 12: return Pc(e, t, t.pendingProps.children, n), t.child;
			case 10: return cl(e, t, n);
			case 9: return i = t.type._context, r = t.pendingProps.children, Ta(t), i = B(i), r = r(i), t.flags |= 1, Pc(e, t, r, n), t.child;
			case 14: return Ic(e, t, t.type, t.pendingProps, n);
			case 15: return Lc(e, t, t.type, t.pendingProps, n);
			case 19: return sl(e, t, n);
			case 31: return Uc(e, t, n);
			case 22: return Rc(e, t, n, t.pendingProps);
			case 24: return Ta(t), r = B(Aa), e === null ? (i = Ga(), i === null && (i = q, a = ja(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
				parent: r,
				cache: i
			}, mo(t), xa(t, Aa, i)) : ((e.lanes & n) !== 0 && (ho(e, t), So(t, null, null, n), xo()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, xa(t, Aa, r), r !== i.cache && wa(t, [Aa], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), xa(t, Aa, r))), Pc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== `auto` ? t.flags |= e === null ? 18882560 : 18874368 : F && sa(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : Wc(e, t), Pc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(s(156, t.tag));
	}
	function pl(e) {
		e.flags |= 4;
	}
	function ml(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Jm(t, r) : Jm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Ud()) e.flags |= 8192;
				else throw to = Za, Ya;
			}
		} else e.flags &= -16777217;
	}
	function hl(e, t) {
		if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Ym(t)) {
			if (Ud()) e.flags |= 8192;
			else throw to = Za, Ya;
		}
	}
	function gl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : yt(), e.lanes |= t, ud |= t);
	}
	function _l(e, t) {
		if (!F) switch (e.tailMode) {
			case `visible`: break;
			case `collapsed`:
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function W(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vl(e, t, n) {
		var r = t.pendingProps;
		switch (ca(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return W(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Sa(Aa), Pe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (ma(t) ? pl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, ga())), W(t), null;
			case 26:
				var i = t.type, a = t.memoizedState;
				return e === null ? (pl(t), a === null ? (W(t), ml(t, i, null, r, n)) : (W(t), hl(t, a))) : a ? a === e.memoizedState ? (W(t), t.flags &= -16777217) : (pl(t), W(t), hl(t, a)) : (e = e.memoizedProps, e !== r && pl(t), W(t), ml(t, i, e, r, n)), null;
			case 27:
				if (Ie(t), n = je.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					e = ke.current, ma(t) ? fa(t, e) : (e = hm(i, r, n), t.stateNode = e, pl(t));
				}
				return W(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Ie(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(s(166));
						return W(t), t.subtreeFlags &= -33554433, null;
					}
					if (a = ke.current, ma(t)) fa(t, a);
					else {
						var o = lp(je.current);
						switch (a) {
							case 1:
								a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
								break;
							case 2:
								a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
								break;
							default: switch (i) {
								case `svg`:
									a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
									break;
								case `math`:
									a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
									break;
								case `script`:
									a = o.createElement(`div`), a.innerHTML = `<script><\/script>`, a = a.removeChild(a.firstChild);
									break;
								case `select`:
									a = typeof r.is == `string` ? o.createElement(`select`, { is: r.is }) : o.createElement(`select`), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
									break;
								default: a = typeof r.is == `string` ? o.createElement(i, { is: r.is }) : o.createElement(i);
							}
						}
						a[jt] = t, a[Mt] = r;
						e: for (o = t.child; o !== null;) {
							if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
							else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
								o.child.return = o, o = o.child;
								continue;
							}
							if (o === t) break;
							for (; o.sibling === null;) {
								if (o.return === null || o.return === t) break e;
								o = o.return;
							}
							o.sibling.return = o.return, o = o.sibling;
						}
						switch (t.stateNode = a, np(a, i, r), i) {
							case `button`:
							case `input`:
							case `select`:
							case `textarea`:
								r = !!r.autoFocus;
								break;
							case `img`:
								r = !0;
								break;
							default: r = !1;
						}
						r && pl(t);
					}
				}
				return W(t), t.subtreeFlags &= -33554433, ml(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && pl(t);
				else {
					if (typeof r != `string` && t.stateNode === null) throw Error(s(166));
					if (e = je.current, ma(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = la, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[jt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || ep(e.nodeValue, n)), e || da(t, !0);
					} else e = lp(e).createTextNode(r), e[jt] = t, t.stateNode = e;
				}
				return W(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = ma(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(s(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
							e[jt] = t;
						} else ha(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), e = !1;
					} else n = ga(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
					if (t.flags & 128) throw Error(s(558));
				}
				return W(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = ma(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(s(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
							i[jt] = t;
						} else ha(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						W(t), i = !1;
					} else i = ga(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (Io(t), t) : (Io(t), null);
				}
				return Io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), gl(t, t.updateQueue), W(t), null);
			case 4: return Pe(), e === null && Wf(t.stateNode.containerInfo), t.flags |= 67108864, W(t), null;
			case 10: return Sa(t.type), W(t), null;
			case 19:
				if (zo(t), r = t.memoizedState, r === null) return W(t), null;
				if (i = !!(t.flags & 128), a = r.rendering, a === null) {
					if (i) _l(r, !1);
					else {
						if (ad !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (a = Bo(e), a !== null) {
								for (t.flags |= 128, _l(r, !1), e = a.updateQueue, t.updateQueue = e, gl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Wi(n, e), n = n.sibling;
								return Ro(t, Lo.current & 1 | 2), F && M(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ye() > gd && (t.flags |= 128, i = !0, _l(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = Bo(a), e !== null) {
							if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, gl(t, e), _l(r, !0), r.tail === null && r.tailMode !== `collapsed` && r.tailMode !== `visible` && !a.alternate && !F) return W(t), null;
						} else 2 * Ye() - r.renderingStartTime > gd && n !== 536870912 && (t.flags |= 128, i = !0, _l(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a);
				}
				if (r.tail !== null) {
					e = r.tail;
					e: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break e;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ye(), e.sibling = null, a = Lo.current, a = i ? a & 1 | 2 : a & 1, r.tailMode === `visible` || r.tailMode === `collapsed` || !n || F ? Ro(t, a) : (n = a, k(Ao, t), k(Lo, n), jo === null && (jo = t)), F && M(t, r.treeForkCount), e;
				}
				return W(t), null;
			case 22:
			case 23: return Io(t), ko(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (W(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : W(t), n = t.updateQueue, n !== null && gl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Oe(Wa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Sa(Aa), W(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, W(t), null;
		}
		throw Error(s(156, t.tag));
	}
	function yl(e, t) {
		switch (ca(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Sa(Aa), Pe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ie(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (Io(t), t.alternate === null) throw Error(s(340));
					ha();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (Io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(s(340));
					ha();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return zo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Pe(), null;
			case 10: return Sa(t.type), null;
			case 22:
			case 23: return Io(t), ko(), e !== null && Oe(Wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Sa(Aa), null;
			default: return null;
		}
	}
	function bl(e, t) {
		switch (ca(t), t.tag) {
			case 3:
				Sa(Aa), Pe();
				break;
			case 26:
			case 27:
			case 5:
				Ie(t);
				break;
			case 4:
				Pe();
				break;
			case 31:
				t.memoizedState !== null && Io(t);
				break;
			case 13:
				Io(t);
				break;
			case 19:
				zo(t);
				break;
			case 10:
				Sa(t.type);
				break;
			case 22:
			case 23:
				Io(t), ko(), e !== null && Oe(Wa);
				break;
			case 24: Sa(Aa);
		}
	}
	function xl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Sl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Cl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				wo(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function wl(e, t, n) {
		n.props = Sc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Tl(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Ei(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Pp(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Fp(e);
							h(e.child, !1, Qp, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == `function` ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function El(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == `function`) try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == `function`) try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Dl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) em(e.stateNode, t[n]);
	}
	function Ol(e) {
		for (var t = e.return; t !== null && (jl(t) && em(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function kl(e) {
		for (var t = e.return; t !== null && (jl(t) && tm(e.stateNode, t.stateNode), !Al(t));) t = t.return;
	}
	function Al(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function jl(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Ml(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case `button`:
				case `input`:
				case `select`:
				case `textarea`:
					n.autoFocus && r.focus();
					break;
				case `img`: n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Nl(e, t, n) {
		try {
			var r = e.stateNode;
			ip(r, e.type, n, t), r[Mt] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Pl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Sp(e.type) || e.tag === 4;
	}
	function Fl(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Pl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Sp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Il(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Dn)), Dl(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Il(e, t, n, r), e = e.sibling; e !== null;) Il(e, t, n, r), e = e.sibling;
	}
	function Ll(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), Dl(e, r), A = !0;
		else if (i !== 4 && (i === 27 && (Dl(e, r), r = null, Sp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Ll(e, t, n, r), e = e.sibling; e !== null;) Ll(e, t, n, r), e = e.sibling;
	}
	function Rl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			np(t, r, n), t[jt] = e, t[Mt] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var zl = !1, Bl = null;
	function Vl(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (zl = !0);
	}
	var Hl = null;
	function Ul() {
		var e = Hl;
		return Hl = null, e;
	}
	var Wl = 0;
	function Gl(e, t, n, r, i) {
		return Wl = 0, Kl(e.child, t, n, r, i);
	}
	function Kl(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = Op(o);
					r.push(s), s.view && (a = !0);
				} else a || Op(o).view && (a = !0);
				zl = !0, Tp(o, Wl === 0 ? t : t + `_` + Wl, n), Wl++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Kl(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function ql(e, t) {
		for (; e !== null;) e.tag === 5 ? Ep(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || ql(e.child, t), e = e.sibling;
	}
	function Jl(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (Jl(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === `auto`) throw Error(s(544));
				var n = t.name;
				t = Oi(t.default, t.share), t !== `none` && (Gl(e, n, t, null, !1) || ql(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function Yl(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Ei(r, n), a = Oi(r.default, n.paired ? r.share : r.enter);
			a === `none` ? Jl(e) : Gl(e, i, a, null, !1) ? (Jl(e), n.paired || t || Nd(e, r.onEnter)) : ql(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Yl(e, t), e = e.sibling;
		else Jl(e);
	}
	function Xl(e) {
		if (Bl !== null && Bl.size !== 0) {
			var t = Bl;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== `auto`) {
							var i = t.get(r);
							if (i !== void 0) {
								var a = Oi(n.default, n.share);
								if (a !== `none` && (Gl(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Nd(e, n.onShare)) : ql(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					Xl(e);
				}
				e = e.sibling;
			}
		}
	}
	function Zl(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Ei(t, e.stateNode), r = Bl === null ? void 0 : Bl.get(n), i = Oi(t.default, r === void 0 ? t.exit : t.share);
			i !== `none` && (Gl(e, n, i, null, !1) ? r === void 0 ? Nd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Bl.delete(n), Nd(e, t.onShare)) : ql(e.child, !1)), Bl !== null && Xl(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Zl(e), e = e.sibling;
		else Bl !== null && Xl(e);
	}
	function Ql(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Ei(t, e.stateNode);
				t = Oi(t.default, t.update), e.flags &= -5, t !== `none` && Gl(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && Ql(e);
			e = e.sibling;
		}
	}
	function $l(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, ql(e.child, !1));
				}
				$l(e);
			}
			e = e.sibling;
		}
	}
	function eu(e) {
		if (e.tag === 30) e.stateNode.paired = null, ql(e.child, !1), $l(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) eu(e), e = e.sibling;
		else $l(e);
	}
	function tu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? ql(e.child, !1) : e.subtreeFlags & 33554432 && tu(e), e = e.sibling;
	}
	function nu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && Wl < a.length) {
					var l = a[Wl], u = Op(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Tp(c, Wl === 0 ? n : n + `_` + Wl, i), s && e.flags & 4 || (Hl === null && (Hl = []), Hl.push(c, Wl === 0 ? r : r + `_` + Wl, t.memoizedProps)), Wl++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : nu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function ru(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Ei(n, r), a = Oi(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(kp);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				Wl = 0, i = nu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Nd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && ru(e, t);
			e = e.sibling;
		}
	}
	var iu = !1, G = !1, au = !1, ou = !1, su = typeof WeakSet == `function` ? WeakSet : Set, cu = null, lu = !1, uu = !1, du = !1, fu = !1;
	function pu(e, t, n) {
		if (e = e.containerInfo, sp = gh, e = ni(e), ri(e)) {
			if (`selectionStart` in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (cp = {
			focusedElem: e,
			selectionRange: r
		}, gh = !1, n = (n & 335544064) === n, cu = t, t = n ? 9270 : 1024; cu !== null;) {
			if (e = cu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && Zl(r[a]);
			if (e.alternate === null && e.flags & 2) n && Vl(e), mu(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && Zl(r), mu(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && Vl(e), mu(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, cu = r) : (n && Ql(e), mu(n));
			}
		}
		Bl = null;
	}
	function mu(e) {
		for (; cu !== null;) {
			var t = cu, n = e, r = t.alternate, i = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (i & 1024 && r !== null) {
						n = void 0, i = r.memoizedProps, r = r.memoizedState;
						var a = t.stateNode;
						try {
							var o = Sc(t.type, i);
							n = a.getSnapshotBeforeUpdate(o, r), a.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (i & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) nm(r);
						else if (n === 1) switch (r.nodeName) {
							case `HEAD`:
							case `HTML`:
							case `BODY`:
								nm(r);
								break;
							default: r.textContent = ``;
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Ei(r.memoizedProps, r.stateNode), i = t.memoizedProps, i = Oi(i.default, i.update), i !== `none` && Gl(r, n, i, r.memoizedState = [], !0));
					break;
				default: if (i & 1024) throw Error(s(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, cu = r;
				break;
			}
			cu = t.return;
		}
	}
	function hu(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Fu(e, n), r & 4 && xl(5, n);
				break;
			case 1:
				if (Fu(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Sc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Cl(n), r & 512 && Tl(n, n.return);
				break;
			case 3:
				if (Fu(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						wo(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Rl(n);
			case 26:
			case 5:
				Fu(e, n), t === null && r & 4 && Ml(n), r & 512 && Tl(n, n.return);
				break;
			case 12:
				Fu(e, n);
				break;
			case 31:
				Fu(e, n), r & 4 && wu(e, n);
				break;
			case 13:
				Fu(e, n), r & 4 && Tu(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = _f.bind(null, n), cm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || iu, !r) {
					var a = t !== null && t.memoizedState !== null || G;
					t = iu, i = G, iu = r, (G = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Lu(e, n, r)) : Fu(e, n), iu = t, G = i;
				}
				break;
			case 30:
				Fu(e, n), r & 512 && Tl(n, n.return);
				break;
			case 7: r & 512 && Tl(n, n.return);
			default: Fu(e, n);
		}
	}
	function gu(e, t) {
		for (e = e.child; e !== null;) _u(e, t), e = e.sibling;
	}
	function _u(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == `function` ? r.setProperty(`display`, `none`, `important`) : r.display = `none`;
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty(`display`) ? a.display : null;
						i.style.display = o == null || typeof o == `boolean` ? `` : (`` + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				vu(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? `` : e.memoizedProps, A = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? wp(s, !0) : wp(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && gu(e, t);
				break;
			default: gu(e, t);
		}
	}
	function vu(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						_u(n, r);
						break e;
					case 22:
						n.memoizedState === null && vu(n, r);
						break e;
					default: vu(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function yu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, yu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Bt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var bu = null, xu = !1;
	function Su(e, t, n) {
		for (n = n.child; n !== null;) Cu(e, t, n), n = n.sibling;
	}
	function Cu(e, t, n) {
		if (at && typeof at.onCommitFiberUnmount == `function`) try {
			at.onCommitFiberUnmount(it, n);
		} catch {}
		switch (n.tag) {
			case 26:
				G || El(n, t), Su(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !G && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				G || El(n, t), kl(n);
				var r = bu, i = xu;
				Sp(n.type) && (bu = n.stateNode, xu = !1), Su(e, t, n), gm(n.stateNode, n.type, n.memoizedProps), bu = r, xu = i;
				break;
			case 5: G || El(n, t), kl(n);
			case 6:
				if (n.tag === 6 && kl(n), r = bu, i = xu, bu = null, Su(e, t, n), bu = r, xu = i, bu !== null) {
					if (xu) try {
						(bu.nodeType === 9 ? bu.body : bu.nodeName === `HTML` ? bu.ownerDocument.body : bu).removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						bu.removeChild(n.stateNode), A = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				bu !== null && (xu ? (e = bu, Cp(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Hh(e)) : Cp(bu, n.stateNode));
				break;
			case 4:
				r = bu, i = xu, bu = n.stateNode.containerInfo, xu = !0, Su(e, t, n), bu = r, xu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(2, n, t), G || Sl(4, n, t), Su(e, t, n);
				break;
			case 1:
				G || (El(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && wl(n, t, r)), Su(e, t, n);
				break;
			case 21:
				Su(e, t, n);
				break;
			case 22:
				G = (r = G) || n.memoizedState !== null, Su(e, t, n), G = r;
				break;
			case 30:
				El(n, t), Su(e, t, n);
				break;
			case 7:
				G || El(n, t), Su(e, t, n);
				break;
			default: Su(e, t, n);
		}
	}
	function wu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Hh(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function Tu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Hh(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Eu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new su()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new su()), t;
			default: throw Error(s(435, e.tag));
		}
	}
	function Du(e, t) {
		var n = Eu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = vf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Ou(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var i = 0; i < r.length; i++) {
			var a = r[i], o = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Sp(l.type)) {
							bu = l.stateNode, xu = !1;
							break e;
						}
						break;
					case 5:
						bu = l.stateNode, xu = !1;
						break e;
					case 3:
					case 4:
						bu = l.stateNode.containerInfo, xu = !0;
						break e;
				}
				l = l.return;
			}
			if (bu === null) throw Error(s(160));
			Cu(o, c, a), bu = null, xu = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Au(t, e, n), t = t.sibling;
	}
	var ku = null;
	function Au(e, t, n) {
		var r = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (i & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var a = 0; a < r.length; a++) {
					var o = r[a];
					o.ref.impl = o.nextImpl;
				}
				Ou(t, e, n), ju(e), i & 4 && (Sl(3, e, e.return), xl(3, e), Sl(5, e, e.return));
				break;
			case 1:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 64 && iu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (a = ku, Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), i & 4) {
					if (i = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (iu) e.stateNode = fp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, i = a.ownerDocument || a;
										t: switch (t) {
											case `title`:
												r = i.getElementsByTagName(`title`)[0], (!r || r[Rt] || r[jt] || r.namespaceURI === `http://www.w3.org/2000/svg` || r.hasAttribute(`itemprop`)) && (r = i.createElement(t), i.head.insertBefore(r, i.querySelector(`head > title`))), np(r, t, n), r[jt] = e, Gt(r), t = r;
												break e;
											case `link`:
												if (a = Gm(`link`, `href`, i).get(t + (n.href || ``))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && r.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && r.getAttribute(`title`) === (n.title == null ? null : n.title) && r.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											case `meta`:
												if (a = Gm(`meta`, `content`, i).get(t + (n.content || ``))) {
													for (o = 0; o < a.length; o++) if (r = a[o], r.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && r.getAttribute(`name`) === (n.name == null ? null : n.name) && r.getAttribute(`property`) === (n.property == null ? null : n.property) && r.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
														a.splice(o, 1);
														break t;
													}
												}
												r = i.createElement(t), np(r, t, n), i.head.appendChild(r);
												break;
											default: throw Error(s(468, t));
										}
										r[jt] = e, Gt(r), t = r;
									}
									e.stateNode = t;
								}
							} else iu || Km(a, e.type, e.stateNode);
						} else e.stateNode = Bm(a, n, e.memoizedProps);
					} else i === n ? n === null && e.stateNode !== null && Nl(e, e.memoizedProps, r.memoizedProps) : (i === null ? (t = r.stateNode, t === null || G || t.parentNode.removeChild(t)) : i.count--, n === null ? iu || Km(a, e.type, e.stateNode) : Bm(a, n, e.memoizedProps));
				}
				break;
			case 27:
				Ou(t, e, n), ju(e), i & 512 && (G || r === null || El(r, r.return)), r !== null && i & 4 && Nl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (a = au, au = !1, Ou(t, e, n), au = a, ju(e), i & 512 && (G || r === null || El(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						yn(t, ``), A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				i & 4 && e.stateNode != null && (t = e.memoizedProps, Nl(e, t, r === null ? t : r.memoizedProps)), i & 1024 && (ou = !0);
				break;
			case 6:
				if (Ou(t, e, n), ju(e), i & 4) {
					if (e.stateNode === null) throw Error(s(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, A = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (A = !1, Wm = null, a = ku, ku = bm(t.containerInfo), Ou(t, e, n), ku = a, ju(e), i & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Hh(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				ou && (ou = !1, Mu(e)), A = !1;
				break;
			case 4:
				i = au, au = iu, r = tn(), a = ku, ku = bm(e.stateNode.containerInfo), Ou(t, e, n), ju(e), ku = a, A && uu && (du = !0), A = r, au = i;
				break;
			case 12:
				Ou(t, e, n), ju(e);
				break;
			case 31:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 13:
				Ou(t, e, n), ju(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (md = Ye()), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 22:
				a = e.memoizedState !== null, o = r !== null && r.memoizedState !== null;
				var c = iu, l = G, u = au;
				iu = c || a, au = u || a, G = l || o, Ou(t, e, n), G = l, au = u, iu = c, ju(e), i & 8192 && (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, !a || r === null || o || iu || G || (t = o || G, n = iu, r = G, iu = a || iu, G = t, Iu(e, 2), iu = n, G = r), !a && au || gu(e, a)), i & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Du(e, n))));
				break;
			case 19:
				Ou(t, e, n), ju(e), i & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Du(e, t)));
				break;
			case 30:
				i & 512 && (G || r === null || El(r, r.return)), i = tn(), a = uu, o = (n & 335544064) === n, c = e.memoizedProps, uu = o && Oi(c.default, c.update) !== `none`, Ou(t, e, n), ju(e), o && r !== null && A && (e.flags |= 4), uu = a, A = i;
				break;
			case 21: break;
			case 7: i & 512 && (G || r === null || El(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Ou(t, e, n), ju(e);
		}
	}
	function ju(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Pl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var i = e.return; i !== null;) {
					if (jl(i)) {
						var a = i.stateNode;
						r === null ? r = [a] : r.push(a);
					}
					if (Al(i)) break;
					i = i.return;
				}
				var o = r;
				if (n == null) throw Error(s(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Ll(e, Fl(e), c, o);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (yn(l, ``), n.flags &= -33), Ll(e, Fl(e), l, o);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Il(e, Fl(e), u, o);
						break;
					default: throw Error(s(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Mu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Mu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, gh = !0, t.reset(), gh = !1), e = e.sibling;
		}
	}
	function Nu(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) Pu(t, e), t = t.sibling;
		else ru(t, !1);
	}
	function Pu(e, t) {
		var n = e.alternate;
		if (n === null) Yl(e, !1);
		else switch (e.tag) {
			case 3:
				if (fu = lu = !1, Ul(), Nu(t, e), !lu && !du) {
					if (e = Hl, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Ep(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: [`none`, `none`]
						}, {
							duration: 0,
							fill: `forwards`,
							pseudoElement: `::view-transition-group(` + i + `)`
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === `` && (e.style.viewTransitionName = `none`, e.animate({
						opacity: [0, 0],
						pointerEvents: [`none`, `none`]
					}, {
						duration: 0,
						fill: `forwards`,
						pseudoElement: `::view-transition-group(root)`
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: `forwards`,
						pseudoElement: `::view-transition`
					})), fu = !0;
				}
				Hl = null;
				break;
			case 5:
				Nu(t, e);
				break;
			case 4:
				r = lu, lu = !1, Nu(t, e), lu && (du = !0), lu = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Nu(t, e) : Yl(e, !1));
				break;
			case 30:
				r = lu, i = Ul(), lu = !1, Nu(t, e), lu && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Ei(a, o), o = Ei(n.memoizedProps, o);
				var s = Oi(a.default, a.update);
				s === `none` ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Wl = 0, t = nu(e, n, t, o, s, a, !0), Wl !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Nd(e, e.memoizedProps.onUpdate), Hl = i) : i !== null && (i.push.apply(i, Hl), Hl = i), lu = e.flags & 32 ? !0 : r;
				break;
			default: Nu(t, e);
		}
	}
	function Fu(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) hu(e, t.alternate, t), t = t.sibling;
	}
	function Iu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sl(4, n, n.return), Iu(n, r);
					break;
				case 1:
					El(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == `function` && wl(n, n.return, i), Iu(n, r);
					break;
				case 27: r & 2 && gm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					El(n, n.return), n.tag !== 5 && n.tag !== 27 || kl(n), Iu(n, r);
					break;
				case 6:
					kl(n);
					break;
				case 26:
					El(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || G || i.parentNode.removeChild(i), Iu(n, r);
					break;
				case 22:
					n.memoizedState === null && Iu(n, r);
					break;
				case 30:
					El(n, n.return), Iu(n, r);
					break;
				case 7: El(n, n.return);
				default: Iu(n, r);
			}
			e = e.sibling;
		}
	}
	function Lu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Lu(i, a, n), xl(4, a);
					break;
				case 1:
					if (Lu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`) try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Co(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && Cl(a), Tl(a, a.return);
					break;
				case 27: n & 2 && Rl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Ol(a), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 6:
					Ol(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || iu || Km(bm(c.ownerDocument), a.type, c), Lu(i, a, n), s && r === null && o & 4 && Ml(a), Tl(a, a.return);
					break;
				case 12:
					Lu(i, a, n);
					break;
				case 31:
					Lu(i, a, n), s && o & 4 && wu(i, a);
					break;
				case 13:
					Lu(i, a, n), s && o & 4 && Tu(i, a);
					break;
				case 22:
					a.memoizedState === null && Lu(i, a, n), Tl(a, a.return);
					break;
				case 30:
					Lu(i, a, n), Tl(a, a.return);
					break;
				case 7: Tl(a, a.return);
				default: Lu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Ru(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ma(n));
	}
	function zu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ma(e));
	}
	function Bu(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) Vu(e, t, n, r), t = t.sibling;
		else i && tu(t);
	}
	function Vu(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && eu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Bu(e, t, n, r), a & 2048 && xl(9, t);
				break;
			case 1:
				Bu(e, t, n, r);
				break;
			case 3:
				Bu(e, t, n, r), i && fu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, e.style.viewTransitionName === `root` && (e.style.viewTransitionName = ``), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === `none` && (e.style.viewTransitionName = ``)), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ma(a)));
				break;
			case 12:
				if (a & 2048) {
					Bu(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == `function` && c(s, t.alternate === null ? `mount` : `update`, a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else Bu(e, t, n, r);
				break;
			case 31:
			case 13:
				Bu(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && eu(t), o._visibility & 2 ? Bu(e, t, n, r) : (o._visibility |= 2, Hu(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && eu(s), o._visibility & 2 ? Bu(e, t, n, r) : Uu(e, t)), a & 2048 && Ru(s, t);
				break;
			case 24:
				Bu(e, t, n, r), a & 2048 && zu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (ql(a.child, !0), ql(t.child, !0))), Bu(e, t, n, r);
				break;
			default: Bu(e, t, n, r);
		}
	}
	function Hu(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Hu(a, o, s, c, i), xl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Hu(a, o, s, c, i)) : u._visibility & 2 ? Hu(a, o, s, c, i) : Uu(a, o), i && l & 2048 && Ru(o.alternate, o);
					break;
				case 24:
					Hu(a, o, s, c, i), i && l & 2048 && zu(o.alternate, o);
					break;
				default: Hu(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Uu(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Uu(n, r), i & 2048 && Ru(r.alternate, r);
					break;
				case 24:
					Uu(n, r), i & 2048 && zu(r.alternate, r);
					break;
				default: Uu(n, r);
			}
			t = t.sibling;
		}
	}
	var Wu = 8192;
	function Gu(e, t, n) {
		if (e.subtreeFlags & Wu) for (e = e.child; e !== null;) Ku(e, t, n), e = e.sibling;
	}
	function Ku(e, t, n) {
		switch (e.tag) {
			case 26:
				Gu(e, t, n), e.flags & Wu && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && Zm(n, e)) : Qm(n, ku, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				Gu(e, t, n), e.flags & Wu && (e = e.stateNode, (t & 335544128) === t && Zm(n, e));
				break;
			case 3:
			case 4:
				var r = ku;
				ku = bm(e.stateNode.containerInfo), Gu(e, t, n), ku = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Wu, Wu = 16777216, Gu(e, t, n), Wu = r) : Gu(e, t, n));
				break;
			case 30:
				if ((e.flags & Wu) !== 0 && (r = e.memoizedProps.name, r != null && r !== `auto`)) {
					var i = e.stateNode;
					i.paired = null, Bl === null && (Bl = new Map()), Bl.set(r, i);
				}
				Gu(e, t, n);
				break;
			default: Gu(e, t, n);
		}
	}
	function qu(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ju(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Yu(e), e = e.sibling;
	}
	function Yu(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e), e.flags & 2048 && Sl(9, e, e.return);
				break;
			case 3:
			case 12:
				Ju(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Xu(e)) : Ju(e);
				break;
			default: Ju(e);
		}
	}
	function Xu(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				cu = r, Zu(r, e);
			}
			qu(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, t, t.return), Xu(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Xu(t));
					break;
				default: Xu(t);
			}
			e = e.sibling;
		}
	}
	function Zu(e, t) {
		for (; cu !== null;) {
			var n = cu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, cu = r;
			else for (n = e; cu !== null;) {
				r = cu;
				var i = r.sibling, a = r.return;
				if (yu(r), r === n) {
					cu = null;
					break;
				}
				if (i !== null) {
					i.return = a, cu = i;
					break;
				}
				cu = a;
			}
		}
	}
	var Qu = {
		getCacheForType: function(e) {
			var t = B(Aa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return B(Aa).controller.signal;
		}
	}, $u = typeof WeakMap == `function` ? WeakMap : Map, K = 0, q = null, J = null, Y = 0, X = 0, ed = null, td = !1, nd = !1, rd = !1, id = 0, ad = 0, od = 0, sd = 0, cd = 0, ld = 0, ud = 0, dd = null, fd = null, pd = !1, md = 0, hd = 0, gd = 1 / 0, _d = null, vd = null, yd = 0, bd = null, xd = null, Sd = 0, Cd = 0, wd = null, Td = null, Ed = null, Dd = null, Od = null, kd = 0, Ad = null;
	function jd() {
		return K & 2 && Y !== 0 ? Y & -Y : E.T === null ? Ot() : Pf();
	}
	function Md() {
		if (ld === 0) {
			if (!(Y & 536870912) || F) {
				var e = ft;
				ft <<= 1, !(ft & 3932160) && (ft = 262144), ld = e;
			} else ld = 536870912;
		}
		return e = Ao.current, e !== null && (e.flags |= 32), ld;
	}
	function Nd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Pp(Ei(e.memoizedProps, n))), Dd === null && (Dd = []), Dd.push(t.bind(null, r));
		}
	}
	function Pd(e, t, n) {
		(e === q && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Vd(e, 0), Rd(e, Y, ld, !1)), xt(e, n), K & 2 && e === q || (e === q && (!(K & 2) && (sd |= n), ad === 4 && Rd(e, Y, ld, !1)), Ef(e));
	}
	function Fd(e, t, n) {
		if (K & 6) throw Error(s(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || gt(e, t), i = r ? Yd(e, t) : qd(e, t, !0), a = r;
		do {
			if (i === 0) {
				nd && !r && Rd(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, a && !Ld(n)) i = qd(e, t, !1), a = !1;
			else {
				if (i === 2) {
					if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
					else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
					if (o !== 0) {
						t = o;
						e: {
							var c = e;
							i = dd;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Vd(c, o).flags |= 256), o = qd(c, o, !1), o !== 2 && o !== 6) {
								if (rd && !l) {
									c.errorRecoveryDisabledLanes |= a, sd |= a, i = 4;
									break e;
								}
								a = fd, fd = i, a !== null && (fd === null ? fd = a : fd.push.apply(fd, a));
							}
							i = o;
						}
						if (a = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Vd(e, 0), Rd(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, a = i, a) {
						case 0:
						case 1: throw Error(s(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							Rd(r, t, ld, !td);
							break e;
						case 2:
							fd = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(s(329));
					}
					if ((t & 62914560) === t && (i = md + 300 - Ye(), 10 < i)) {
						if (Rd(r, t, ld, !td), ht(r, 0, !0) !== 0) break e;
						Sd = t, r.timeoutHandle = gp(Id.bind(null, r, n, fd, _d, pd, t, ld, sd, ud, td, a, `Throttled`, -0, 0), i);
						break e;
					}
					Id(r, n, fd, _d, pd, t, ld, sd, ud, td, a, null, -0, 0);
				}
				break;
			}
		} while (1);
		Ef(e);
	}
	function Id(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: Dn
		}, Bl = null, Ku(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = nh.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? md - Ye() : (a & 4194048) === a ? hd - Ye() : 0, m = eh(d, m), m !== null) ? (Sd = a, e.cancelPendingCommit = m(nf.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), Rd(e, a, o, !l)) : nf(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function Ld(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Xr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Rd(e, t, n, r) {
		t = _t(e, t), t &= ~cd, t &= ~sd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - st(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ct(e, n, t);
	}
	function zd() {
		return K & 6 ? !0 : (Df(0, !1), !1);
	}
	function Bd() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, ba = ya = null, is(e), io = null, ao = 0, e = J;
			for (; e !== null;) bl(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Vd(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, _p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Sd = 0, Bd(), q = e, J = n = Ui(e.current, null), Y = t, X = 0, ed = null, td = !1, nd = gt(e, t), rd = !1, ud = ld = cd = sd = od = ad = 0, fd = dd = null, pd = !1, id = _t(e, t), Ni(), n;
	}
	function Hd(e, t) {
		H = null, E.H = mc, t === Ja || t === Xa ? (t = no(), X = 3) : t === Ya ? (t = no(), X = 4) : X = t === Mc ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, ed = t, J === null && (ad = 1, Ec(e, Zi(t, e.current)));
	}
	function Ud() {
		var e = Ao.current;
		return e === null ? !0 : (Y & 4194048) === Y ? jo === null : (Y & 62914560) === Y || Y & 536870912 ? e === jo : !1;
	}
	function Wd() {
		var e = E.H;
		return E.H = mc, e === null ? mc : e;
	}
	function Gd() {
		var e = E.A;
		return E.A = Qu, e;
	}
	function Kd() {
		ad = 4, td || (Y & 4194048) !== Y && Ao.current !== null || (nd = !0), !(od & 0x7ffffff) && !(sd & 0x7ffffff) || q === null || Rd(q, Y, ld, !1);
	}
	function qd(e, t, n) {
		var r = K;
		K |= 2;
		var i = Wd(), a = Gd();
		(q !== e || Y !== t) && (_d = null, Vd(e, t)), t = !1;
		var o = ad;
		e: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = ed;
					switch (X) {
						case 8:
							Bd(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Ao.current === null && (t = !0);
							var l = X;
							if (X = 0, ed = null, $d(e, s, c, l), n && nd) {
								o = 0;
								break e;
							}
							break;
						default: l = X, X = 0, ed = null, $d(e, s, c, l);
					}
				}
				Jd(), o = ad;
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ba = ya = null, K = r, E.H = i, E.A = a, J === null && (q = null, Y = 0, Ni()), o;
	}
	function Jd() {
		for (; J !== null;) Zd(J);
	}
	function Yd(e, t) {
		var n = K;
		K |= 2;
		var r = Wd(), i = Gd();
		q !== e || Y !== t ? (_d = null, gd = Ye() + 500, Vd(e, t)) : nd = gt(e, t);
		e: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var a = ed;
					t: switch (X) {
						case 1:
							X = 0, ed = null, $d(e, t, a, 1);
							break;
						case 2:
						case 9:
							if (Qa(a)) {
								X = 0, ed = null, Qd(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || q !== e || (X = 7), Ef(e);
							}, a.then(t, t);
							break e;
						case 3:
							X = 7;
							break e;
						case 4:
							X = 5;
							break e;
						case 7:
							Qa(a) ? (X = 0, ed = null, Qd(t)) : (X = 0, ed = null, $d(e, t, a, 7));
							break;
						case 5:
							var o = null;
							switch (J.tag) {
								case 26: o = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (o ? Ym(o) : c.stateNode.complete) {
										X = 0, ed = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, ef(u));
										}
										break t;
									}
							}
							X = 0, ed = null, $d(e, t, a, 5);
							break;
						case 6:
							X = 0, ed = null, $d(e, t, a, 6);
							break;
						case 8:
							Bd(), ad = 6;
							break e;
						default: throw Error(s(462));
					}
				}
				Xd();
				break;
			} catch (t) {
				Hd(e, t);
			}
		while (1);
		return ba = ya = null, E.H = r, E.A = i, K = n, J === null ? (q = null, Y = 0, Ni(), ad) : 0;
	}
	function Xd() {
		for (; J !== null && !qe();) Zd(J);
	}
	function Zd(e) {
		var t = fl(e.alternate, e, id);
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function Qd(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Kc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = Kc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5:
				is(t);
				var r = t;
				r === la && (F ? (pa(r), r.tag === 5 && r.stateNode != null && (P = r.stateNode)) : (pa(r), F = !0));
			default: bl(n, t), t = J = Wi(t, id), t = fl(n, t, id);
		}
		e.memoizedProps = e.pendingProps, t === null ? ef(e) : J = t;
	}
	function $d(e, t, n, r) {
		ba = ya = null, is(t), io = null, ao = 0;
		var i = t.return;
		try {
			if (jc(e, i, t, n, Y)) {
				ad = 1, Ec(e, Zi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			ad = 1, Ec(e, Zi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (F || r === 1 ? e = !0 : nd || Y & 536870912 ? e = !1 : (td = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Ao.current, r !== null && r.tag === 13 && (r.flags |= 16384))), tf(t, e)) : ef(t);
	}
	function ef(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				tf(t, td);
				return;
			}
			e = t.return;
			var n = vl(t.alternate, t, id);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		ad === 0 && (ad = 5);
	}
	function tf(e, t) {
		do {
			var n = yl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		ad = 6, J = null;
	}
	function nf(e, t, n, r, i, a, o, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			df();
		while (yd !== 0);
		if (K & 6) throw Error(s(327));
		if (t !== null) {
			if (t === e.current) throw Error(s(177));
			e === q && (J = q = null, Y = 0), xd = t, bd = e, Sd = n, wd = i, Td = r, rf(e, t, n, o, c, l, f);
		}
	}
	function rf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (Cd = s, s |= Mi, St(e, n, s, r, i, a), Dd = null, (n & 335544064) === n ? (Od = Fa(e), r = 10262) : (Od = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, yf($e, function() {
			return ff(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = E.T, E.T = null, i = D.p, D.p = 2, a = K, K |= 4;
			try {
				pu(e, t, n);
			} finally {
				K = a, D.p = i, E.T = r;
			}
		}
		yd = 1, zl ? Ed = Mp(o, e.containerInfo, Od, sf, cf, of, lf, ff, af, null, null) : (sf(), cf(), lf());
	}
	function af(e) {
		yd !== 0 && (0, bd.onRecoverableError)(e, { componentStack: null });
	}
	function of() {
		yd === 3 && (yd = 0, Pu(xd, bd), yd = 4);
	}
	function sf() {
		if (yd === 1) {
			yd = 0;
			var e = bd, t = xd, n = Sd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = E.T, E.T = null;
				var i = D.p;
				D.p = 2;
				var a = K;
				K |= 4;
				try {
					uu = du = !1, Au(t, e, n), n = cp;
					var o = ni(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ti(s.ownerDocument.documentElement, s)) {
						if (c !== null && ri(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), `selectionStart` in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ei(s, h), v = ei(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					gh = !!sp, cp = sp = null;
				} finally {
					K = a, D.p = i, E.T = r;
				}
			}
			e.current = t, yd = 2;
		}
	}
	function cf() {
		if (yd === 2) {
			yd = 0;
			var e = bd, t = xd, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = E.T, E.T = null;
				var r = D.p;
				D.p = 2;
				var i = K;
				K |= 4;
				try {
					hu(e, t.alternate, t);
				} finally {
					K = i, D.p = r, E.T = n;
				}
			}
			yd = 3;
		}
	}
	function lf() {
		if (yd === 4 || yd === 3) {
			yd = 0;
			var e = Ed;
			Ed = null, Je();
			var t = bd, n = xd, r = Sd, i = Td, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? yd = 5 : (yd = 0, xd = bd = null, uf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (vd = null), Dt(r), n = n.stateNode, at && typeof at.onCommitFiberRoot == `function`) try {
				at.onCommitFiberRoot(it, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = E.T, a = D.p, D.p = 2, E.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					E.T = n, D.p = a;
				}
			}
			if (i = Dd, o = Od, Od = null, i !== null && (Dd = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Sd & 3 && df(), Ef(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ad ? kd++ : (kd = 0, Ad = t) : (kd = 0, Ad = null), Df(0, !1);
		}
	}
	function uf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ma(t)));
	}
	function df() {
		return Ed !== null && (Ed.skipTransition(), Ed = null), sf(), cf(), lf(), ff();
	}
	function ff() {
		if (yd !== 5) return !1;
		var e = bd, t = Cd;
		Cd = 0;
		var n = Dt(Sd), r = E.T, i = D.p;
		try {
			D.p = 32 > n ? 32 : n, E.T = null, n = wd, wd = null;
			var a = bd, o = Sd;
			if (yd = 0, xd = bd = null, Sd = 0, K & 6) throw Error(s(331));
			var c = K;
			if (K |= 4, Yu(a.current), Vu(a, a.current, o, n), K = c, Df(0, !1), at && typeof at.onPostCommitFiberRoot == `function`) try {
				at.onPostCommitFiberRoot(it, a);
			} catch {}
			return !0;
		} finally {
			D.p = i, E.T = r, uf(e, t);
		}
	}
	function pf(e, t, n) {
		t = Zi(n, t), t = Oc(e.stateNode, t, 2), e = _o(e, t, 2), e !== null && (xt(e, 2), Ef(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) pf(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				pf(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (vd === null || !vd.has(r))) {
					e = Zi(n, e), n = kc(2), r = _o(t, n, 2), r !== null && (Ac(n, r, t, e), xt(r, 2), Ef(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function mf(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new $u();
			var i = new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = new Set(), r.set(t, i));
		i.has(n) || (rd = !0, i.add(n), e = hf.bind(null, e, t, n), t.then(e, e));
	}
	function hf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, q === e && (Y & n) === n && (ad === 4 || ad === 3 && (Y & 62914560) === Y && 300 > Ye() - md ? K & 2 ? cd |= n : Vd(e, 0) : cd |= n, ud === Y && (ud = 0)), Ef(e);
	}
	function gf(e, t) {
		t === 0 && (t = yt()), e = Ii(e, t), e !== null && (xt(e, t), Ef(e));
	}
	function _f(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), gf(e, n);
	}
	function vf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(s(314));
		}
		r !== null && r.delete(t), gf(e, n);
	}
	function yf(e, t) {
		return Ge(e, t);
	}
	var bf = null, xf = null, Sf = !1, Cf = !1, wf = !1, Tf = 0;
	function Ef(e) {
		e !== xf && e.next === null && (xf === null ? bf = xf = e : xf = xf.next = e), Cf = !0, Sf || (Sf = !0, Nf());
	}
	function Df(e, t) {
		if (!wf && Cf) {
			wf = !0;
			do
				for (var n = !1, r = bf; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - st(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Mf(r, a));
						} else a = Y, a = ht(r, r === q ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || gt(r, a) || (n = !0, Mf(r, a));
					}
					r = r.next;
				}
			while (n);
			wf = !1;
		}
	}
	function Of() {
		kf();
	}
	function kf() {
		Cf = Sf = !1;
		var e = 0;
		Tf !== 0 && hp() && (e = Tf);
		for (var t = Ye(), n = null, r = bf; r !== null;) {
			var i = r.next, a = Af(r, t);
			a === 0 ? (r.next = null, n === null ? bf = i : n.next = i, i === null && (xf = n)) : (n = r, (e !== 0 || a & 3) && (Cf = !0)), r = i;
		}
		yd !== 0 && yd !== 5 || Df(e, !1), Tf !== 0 && (Tf = 0);
	}
	function Af(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - st(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = vt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = q, n = Y, n = ht(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ke(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || gt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && Ke(r), Dt(n)) {
				case 2:
				case 8:
					n = Qe;
					break;
				case 32:
					n = $e;
					break;
				case 268435456:
					n = tt;
					break;
				default: n = $e;
			}
			return r = jf.bind(null, e), n = Ge(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && Ke(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function jf(e, t) {
		if (yd !== 0 && yd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (df() && e.callbackNode !== n) return null;
		var r = Y;
		return r = ht(e, e === q ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Fd(e, r, t), Af(e, Ye()), e.callbackNode != null && e.callbackNode === n ? jf.bind(null, e) : null);
	}
	function Mf(e, t) {
		if (df()) return null;
		Fd(e, t, !0);
	}
	function Nf() {
		bp(function() {
			K & 6 ? Ge(Ze, Of) : kf();
		});
	}
	function Pf() {
		if (Tf === 0) {
			var e = Ra;
			e === 0 && (e = dt, dt <<= 1, !(dt & 261888) && (dt = 256)), Tf = e;
		}
		return Tf;
	}
	function Ff(e) {
		return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : En(e);
	}
	function If(e, t, n, r, i) {
		if (t === `submit` && n && n.stateNode === i) {
			var a = Ff((i[Mt] || null).action), o = r.submitter;
			o && (t = (t = o[Mt] || null) ? Ff(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
			var s = new Jn(`action`, `action`, null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Tf !== 0) {
								var e = new FormData(i, o);
								ec(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == `function` && (s.preventDefault(), e = new FormData(i, o), ec(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Lf = 0; Lf < Ci.length; Lf++) {
		var Rf = Ci[Lf];
		wi(Rf.toLowerCase(), `on` + (Rf[0].toUpperCase() + Rf.slice(1)));
	}
	wi(hi, `onAnimationEnd`), wi(gi, `onAnimationIteration`), wi(_i, `onAnimationStart`), wi(`dblclick`, `onDoubleClick`), wi(`focusin`, `onFocus`), wi(`focusout`, `onBlur`), wi(vi, `onTransitionRun`), wi(yi, `onTransitionStart`), wi(bi, `onTransitionCancel`), wi(xi, `onTransitionEnd`), Xt(`onMouseEnter`, [`mouseout`, `mouseover`]), Xt(`onMouseLeave`, [`mouseout`, `mouseover`]), Xt(`onPointerEnter`, [`pointerout`, `pointerover`]), Xt(`onPointerLeave`, [`pointerout`, `pointerover`]), Yt(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Yt(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Yt(`onBeforeInput`, [
		`compositionend`,
		`keypress`,
		`textInput`,
		`paste`
	]), Yt(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Yt(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Yt(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
	var zf = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), Bf = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));
	function Vf(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ki(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ki(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[Pt];
		n === void 0 && (n = t[Pt] = new Set());
		var r = e + `__bubble`;
		n.has(r) || (Gf(t, e, 2, !1), n.add(r));
	}
	function Hf(e, t, n) {
		var r = 0;
		t && (r |= 4), Gf(n, e, r, t);
	}
	var Uf = `_reactListening` + Math.random().toString(36).slice(2);
	function Wf(e) {
		if (!e[Uf]) {
			e[Uf] = !0, qt.forEach(function(t) {
				t !== `selectionchange` && (Bf.has(t) || Hf(t, !1, e), Hf(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Uf] || (t[Uf] = !0, Hf(`selectionchange`, !1, t));
		}
	}
	function Gf(e, t, n, r) {
		switch (Ch(t)) {
			case 2:
				var i = _h;
				break;
			case 8:
				i = vh;
				break;
			default: i = yh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ln || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Kf(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Vt(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		Pn(function() {
			var r = a, i = kn(n), o = [];
			e: {
				var s = Si.get(e);
				if (s !== void 0) {
					var c = Jn, u = e;
					switch (e) {
						case `keypress`: if (Un(n) === 0) break e;
						case `keydown`:
						case `keyup`:
							c = fr;
							break;
						case `focusin`:
							u = `focus`, c = rr;
							break;
						case `focusout`:
							u = `blur`, c = rr;
							break;
						case `beforeblur`:
						case `afterblur`:
							c = rr;
							break;
						case `click`: if (n.button === 2) break e;
						case `auxclick`:
						case `dblclick`:
						case `mousedown`:
						case `mousemove`:
						case `mouseup`:
						case `mouseout`:
						case `mouseover`:
						case `contextmenu`:
							c = tr;
							break;
						case `drag`:
						case `dragend`:
						case `dragenter`:
						case `dragexit`:
						case `dragleave`:
						case `dragover`:
						case `dragstart`:
						case `drop`:
							c = nr;
							break;
						case `touchcancel`:
						case `touchend`:
						case `touchmove`:
						case `touchstart`:
							c = hr;
							break;
						case hi:
						case gi:
						case _i:
							c = ir;
							break;
						case xi:
							c = gr;
							break;
						case `scroll`:
						case `scrollend`:
							c = Xn;
							break;
						case `wheel`:
							c = _r;
							break;
						case `copy`:
						case `cut`:
						case `paste`:
							c = ar;
							break;
						case `gotpointercapture`:
						case `lostpointercapture`:
						case `pointercancel`:
						case `pointerdown`:
						case `pointermove`:
						case `pointerout`:
						case `pointerover`:
						case `pointerup`:
							c = pr;
							break;
						case `submit`:
							c = mr;
							break;
						case `toggle`:
						case `beforetoggle`: c = vr;
					}
					var d = !!(t & 4), f = !d && (e === `scroll` || e === `scrollend`), p = d ? s === null ? null : s + `Capture` : s;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = Fn(m, p), g != null && d.push(qf(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (s = new c(s, u, null, n, i), o.push({
						event: s,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === `mouseover` || e === `pointerover`, s = e === `mouseout` || e === `pointerout`, c && n !== On && (u = n.relatedTarget || n.fromElement) && (Vt(u) || u[Nt])) break e;
					(s || c) && (u = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, s ? (c = n.relatedTarget || n.toElement, s = r, c = c ? Vt(c) : null, c !== null && (f = l(c), d = c.tag, c !== f || d !== 5 && d !== 27 && d !== 6) && (c = null)) : (s = null, c = r), s !== c && (d = tr, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = pr, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = s == null ? u : Ut(s), h = c == null ? u : Ut(c), u = new d(g, m + `leave`, s, n, i), u.target = f, u.relatedTarget = h, g = null, Vt(i) === r && (d = new d(p, m + `enter`, c, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = s && c ? ie(s, c, Yf) : null, s !== null && Xf(o, u, s, d, !1), c !== null && f !== null && Xf(o, f, c, d, !0)));
				}
				e: {
					if (s = r ? Ut(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === `select` || c === `input` && s.type === `file`) var _ = Rr;
					else if (Mr(s)) {
						if (zr) _ = Jr;
						else {
							_ = Kr;
							var v = Gr;
						}
					} else c = s.nodeName, !c || c.toLowerCase() !== `input` || s.type !== `checkbox` && s.type !== `radio` ? r && Cn(r.elementType) && (_ = Rr) : _ = qr;
					if (_ &&= _(e, r)) {
						Nr(o, _, n, i);
						break e;
					}
					v && v(e, s, r);
				}
				switch (v = r ? Ut(r) : window, e) {
					case `focusin`:
						(Mr(v) || v.contentEditable === `true`) && (ai = v, oi = r, si = null);
						break;
					case `focusout`:
						si = oi = ai = null;
						break;
					case `mousedown`:
						ci = !0;
						break;
					case `contextmenu`:
					case `mouseup`:
					case `dragend`:
						ci = !1, li(o, n, i);
						break;
					case `selectionchange`: if (ii) break;
					case `keydown`:
					case `keyup`: li(o, n, i);
				}
				var y;
				if (br) e: {
					switch (e) {
						case `compositionstart`:
							var b = `onCompositionStart`;
							break e;
						case `compositionend`:
							b = `onCompositionEnd`;
							break e;
						case `compositionupdate`:
							b = `onCompositionUpdate`;
							break e;
					}
					b = void 0;
				}
				else Or ? Er(e, n) && (b = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (b = `onCompositionStart`);
				b && (Cr && n.locale !== `ko` && (Or || b !== `onCompositionStart` ? b === `onCompositionEnd` && Or && (y = Hn()) : (zn = i, Bn = `value` in zn ? zn.value : zn.textContent, Or = !0)), v = Jf(r, b), 0 < v.length && (b = new or(b, e, null, n, i), o.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = Dr(n), y !== null && (b.data = y)))), (y = Sr ? kr(e, n) : Ar(e, n)) && (b = Jf(r, `onBeforeInput`), 0 < b.length && (v = new or(`onBeforeInput`, `beforeinput`, null, n, i), o.push({
					event: v,
					listeners: b
				}), v.data = y)), If(o, e, r, n, i);
			}
			Vf(o, t);
		});
	}
	function qf(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Jf(e, t) {
		for (var n = t + `Capture`, r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = Fn(e, n), i != null && r.unshift(qf(e, i, a)), i = Fn(e, t), i != null && r.push(qf(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Yf(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Xf(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = Fn(n, a), l != null && o.unshift(qf(n, l, c))) : i || (l = Fn(n, a), l != null && o.push(qf(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Zf = /\r\n?/g, Qf = /\u0000|\uFFFD/g;
	function $f(e) {
		return (typeof e == `string` ? e : `` + e).replace(Zf, `
`).replace(Qf, ``);
	}
	function ep(e, t) {
		return t = $f(t), $f(e) === t;
	}
	function $(e, t, n, r, i, a) {
		switch (n) {
			case `children`:
				if (typeof r == `string`) t === `body` || t === `textarea` && r === `` || yn(e, r);
				else if (typeof r == `number` || typeof r == `bigint`) t !== `body` && yn(e, `` + r);
				else return;
				break;
			case `className`:
				rn(e, `class`, r);
				break;
			case `tabIndex`:
				rn(e, `tabindex`, r);
				break;
			case `dir`:
			case `role`:
			case `viewBox`:
			case `width`:
			case `height`:
				rn(e, n, r);
				break;
			case `style`:
				Sn(e, r, a);
				return;
			case `data`: if (t !== `object`) {
				rn(e, `data`, r);
				break;
			}
			case `src`:
			case `href`:
				if (r === `` && (t !== `a` || n !== `href`) || r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
					e.removeAttribute(n);
					break;
				}
				r = En(r), e.setAttribute(n, r);
				break;
			case `action`:
			case `formAction`:
				if (typeof r == `function`) {
					e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
					break;
				}
				if (typeof a == `function` && (n === `formAction` ? (t !== `input` && $(e, t, `name`, i.name, i, null), $(e, t, `formEncType`, i.formEncType, i, null), $(e, t, `formMethod`, i.formMethod, i, null), $(e, t, `formTarget`, i.formTarget, i, null)) : ($(e, t, `encType`, i.encType, i, null), $(e, t, `method`, i.method, i, null), $(e, t, `target`, i.target, i, null))), r == null || typeof r == `symbol` || typeof r == `boolean`) {
					e.removeAttribute(n);
					break;
				}
				r = En(r), e.setAttribute(n, r);
				break;
			case `onClick`:
				r != null && (e.onclick = Dn);
				return;
			case `onScroll`:
				r != null && Q(`scroll`, e);
				return;
			case `onScrollEnd`:
				r != null && Q(`scrollend`, e);
				return;
			case `dangerouslySetInnerHTML`:
				if (r != null) {
					if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case `multiple`:
				e.multiple = r && typeof r != `function` && typeof r != `symbol`;
				break;
			case `muted`:
				e.muted = r && typeof r != `function` && typeof r != `symbol`;
				break;
			case `suppressContentEditableWarning`:
			case `suppressHydrationWarning`:
			case `defaultValue`:
			case `defaultChecked`:
			case `innerHTML`:
			case `ref`:
			case `autoFocus`: break;
			case `xlinkHref`:
				if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
					e.removeAttribute(`xlink:href`);
					break;
				}
				n = En(r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
				break;
			case `contentEditable`:
			case `spellCheck`:
			case `draggable`:
			case `value`:
			case `autoReverse`:
			case `externalResourcesRequired`:
			case `focusable`:
			case `preserveAlpha`:
				r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `inert`:
			case `allowFullScreen`:
			case `async`:
			case `autoPlay`:
			case `controls`:
			case `credentialless`:
			case `default`:
			case `defer`:
			case `disabled`:
			case `disablePictureInPicture`:
			case `disableRemotePlayback`:
			case `formNoValidate`:
			case `hidden`:
			case `loop`:
			case `noModule`:
			case `noValidate`:
			case `open`:
			case `playsInline`:
			case `readOnly`:
			case `required`:
			case `reversed`:
			case `scoped`:
			case `seamless`:
			case `itemScope`:
				r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
				break;
			case `capture`:
			case `download`:
				!0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `cols`:
			case `rows`:
			case `size`:
			case `span`:
				r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case `rowSpan`:
			case `start`:
				r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case `popover`:
				Q(`beforetoggle`, e), Q(`toggle`, e), nn(e, `popover`, r);
				break;
			case `xlinkActuate`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
				break;
			case `xlinkArcrole`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
				break;
			case `xlinkRole`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
				break;
			case `xlinkShow`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
				break;
			case `xlinkTitle`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
				break;
			case `xlinkType`:
				an(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
				break;
			case `xmlBase`:
				an(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
				break;
			case `xmlLang`:
				an(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
				break;
			case `xmlSpace`:
				an(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
				break;
			case `is`:
				nn(e, `is`, r);
				break;
			case `innerText`:
			case `textContent`: return;
			default: if (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) n = wn.get(n) || n, nn(e, n, r);
			else return;
		}
		A = !0;
	}
	function tp(e, t, n, r, i, a) {
		switch (n) {
			case `style`:
				Sn(e, r, a);
				return;
			case `dangerouslySetInnerHTML`:
				if (r != null) {
					if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(s(60));
						a?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case `children`:
				if (typeof r == `string`) yn(e, r);
				else if (typeof r == `number` || typeof r == `bigint`) yn(e, `` + r);
				else return;
				break;
			case `onScroll`:
				r != null && Q(`scroll`, e);
				return;
			case `onScrollEnd`:
				r != null && Q(`scrollend`, e);
				return;
			case `onClick`:
				r != null && (e.onclick = Dn);
				return;
			case `suppressContentEditableWarning`:
			case `suppressHydrationWarning`:
			case `innerHTML`:
			case `ref`:
			case `innerText`:
			case `textContent`: return;
			default:
				if (!Jt.hasOwnProperty(n)) e: {
					if (n[0] === `o` && n[1] === `n` && (i = n.endsWith(`Capture`), a = n.slice(2, i ? n.length - 7 : void 0), t = e[Mt] || null, t = t == null ? null : t[n], typeof t == `function` && e.removeEventListener(a, t, i), typeof r == `function`)) {
						typeof t != `function` && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(a, r, i);
						break e;
					}
					A = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : nn(e, n, r);
				}
				return;
		}
		A = !0;
	}
	function np(e, t, n) {
		switch (t) {
			case `div`:
			case `span`:
			case `svg`:
			case `path`:
			case `a`:
			case `g`:
			case `p`:
			case `li`: break;
			case `img`:
				Q(`error`, e), Q(`load`, e);
				var r = !1, i = !1, a;
				for (a in n) if (n.hasOwnProperty(a)) {
					var o = n[a];
					if (o != null) switch (a) {
						case `src`:
							r = !0;
							break;
						case `srcSet`:
							i = !0;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`: throw Error(s(137, t));
						default: $(e, t, a, o, n, null);
					}
				}
				i && $(e, t, `srcSet`, n.srcSet, n, null), r && $(e, t, `src`, n.src, n, null);
				return;
			case `input`:
				Q(`invalid`, e);
				var c = a = o = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case `name`:
							i = d;
							break;
						case `type`:
							o = d;
							break;
						case `checked`:
							l = d;
							break;
						case `defaultChecked`:
							u = d;
							break;
						case `value`:
							a = d;
							break;
						case `defaultValue`:
							c = d;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`:
							if (d != null) throw Error(s(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				mn(e, a, c, l, u, o, i, !1);
				return;
			case `select`:
				for (i in Q(`invalid`, e), r = o = a = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case `value`:
						a = c;
						break;
					case `defaultValue`:
						o = c;
						break;
					case `multiple`: r = c;
					default: $(e, t, i, c, n, null);
				}
				t = a, n = o, e.multiple = !!r, t == null ? n != null && gn(e, !!r, n, !0) : gn(e, !!r, t, !1);
				return;
			case `textarea`:
				for (o in Q(`invalid`, e), a = i = r = null, n) if (n.hasOwnProperty(o) && (c = n[o], c != null)) switch (o) {
					case `value`:
						r = c;
						break;
					case `defaultValue`:
						i = c;
						break;
					case `children`:
						a = c;
						break;
					case `dangerouslySetInnerHTML`:
						if (c != null) throw Error(s(91));
						break;
					default: $(e, t, o, c, n, null);
				}
				vn(e, r, i, a);
				return;
			case `option`:
				for (l in n) n.hasOwnProperty(l) && (r = n[l], r != null) && (l === `selected` ? e.selected = r && typeof r != `function` && typeof r != `symbol` : $(e, t, l, r, n, null));
				return;
			case `dialog`:
				Q(`beforetoggle`, e), Q(`toggle`, e), Q(`cancel`, e), Q(`close`, e);
				break;
			case `iframe`:
			case `object`:
				Q(`load`, e);
				break;
			case `video`:
			case `audio`:
				for (r = 0; r < zf.length; r++) Q(zf[r], e);
				break;
			case `image`:
				Q(`error`, e), Q(`load`, e);
				break;
			case `details`:
				Q(`toggle`, e);
				break;
			case `embed`:
			case `source`:
			case `link`: Q(`error`, e), Q(`load`, e);
			case `area`:
			case `base`:
			case `br`:
			case `col`:
			case `hr`:
			case `keygen`:
			case `meta`:
			case `param`:
			case `track`:
			case `wbr`:
			case `menuitem`:
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case `children`:
					case `dangerouslySetInnerHTML`: throw Error(s(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (Cn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && tp(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	var rp = {};
	function ip(e, t, n, r) {
		switch (t) {
			case `div`:
			case `span`:
			case `svg`:
			case `path`:
			case `a`:
			case `g`:
			case `p`:
			case `li`: break;
			case `input`:
				var i = null, a = null, o = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case `checked`:
						case `value`: break;
						case `defaultValue`: l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case `type`:
							m !== f && (A = !0), a = m;
							break;
						case `name`:
							m !== f && (A = !0), i = m;
							break;
						case `checked`:
							m !== f && (A = !0), u = m;
							break;
						case `defaultChecked`:
							m !== f && (A = !0), d = m;
							break;
						case `value`:
							m !== f && (A = !0), o = m;
							break;
						case `defaultValue`:
							m !== f && (A = !0), c = m;
							break;
						case `children`:
						case `dangerouslySetInnerHTML`:
							if (m != null) throw Error(s(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				pn(e, o, c, l, u, d, a, i);
				return;
			case `select`:
				for (a in m = o = c = p = null, n) if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
					case `value`: break;
					case `multiple`: m = l;
					default: r.hasOwnProperty(a) || $(e, t, a, null, r, l);
				}
				for (i in r) if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
					case `value`:
						a !== l && (A = !0), p = a;
						break;
					case `defaultValue`:
						a !== l && (A = !0), c = a;
						break;
					case `multiple`: a !== l && (A = !0), o = a;
					default: a !== l && $(e, t, i, a, r, l);
				}
				t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? gn(e, !!n, n ? [] : ``, !1) : gn(e, !!n, t, !0)) : gn(e, !!n, p, !1);
				return;
			case `textarea`:
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case `value`:
					case `children`: break;
					default: $(e, t, c, null, r, i);
				}
				for (o in r) if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
					case `value`:
						i !== a && (A = !0), p = i;
						break;
					case `defaultValue`:
						i !== a && (A = !0), m = i;
						break;
					case `children`: break;
					case `dangerouslySetInnerHTML`:
						if (i != null) throw Error(s(91));
						break;
					default: i !== a && $(e, t, o, i, r, a);
				}
				_n(e, p, m);
				return;
			case `option`:
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === `selected` ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === `selected` ? (p !== m && (A = !0), e.selected = p && typeof p != `function` && typeof p != `symbol`) : $(e, t, l, p, r, m));
				return;
			case `img`:
			case `link`:
			case `area`:
			case `base`:
			case `br`:
			case `col`:
			case `embed`:
			case `hr`:
			case `keygen`:
			case `meta`:
			case `param`:
			case `source`:
			case `track`:
			case `wbr`:
			case `menuitem`:
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case `children`:
					case `dangerouslySetInnerHTML`:
						if (p != null) throw Error(s(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (Cn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && tp(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || tp(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function ap(e) {
		switch (e) {
			case `css`:
			case `script`:
			case `font`:
			case `img`:
			case `image`:
			case `input`:
			case `link`: return !0;
			default: return !1;
		}
	}
	function op() {
		if (typeof performance.getEntriesByType == `function`) {
			for (var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && ap(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && ap(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5;
	}
	var sp = null, cp = null;
	function lp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function up(e) {
		switch (e) {
			case `http://www.w3.org/2000/svg`: return 1;
			case `http://www.w3.org/1998/Math/MathML`: return 2;
			default: return 0;
		}
	}
	function dp(e, t) {
		if (e === 0) switch (t) {
			case `svg`: return 1;
			case `math`: return 2;
			default: return 0;
		}
		return e === 1 && t === `foreignObject` ? 0 : e;
	}
	function fp(e, t, n, r) {
		return n = lp(n).createElement(e), n[jt] = r, n[Mt] = t, np(n, e, t), Gt(n), n;
	}
	function pp(e, t) {
		return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var mp = null;
	function hp() {
		var e = window.event;
		return e && e.type === `popstate` ? e !== mp && (mp = e, !0) : (mp = null, !1);
	}
	var gp = typeof setTimeout == `function` ? setTimeout : void 0, _p = typeof clearTimeout == `function` ? clearTimeout : void 0, vp = typeof Promise == `function` ? Promise : void 0, yp = typeof requestAnimationFrame == `function` ? requestAnimationFrame : gp, bp = typeof queueMicrotask == `function` ? queueMicrotask : vp === void 0 ? gp : function(e) {
		return vp.resolve(null).then(e).catch(xp);
	};
	function xp(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Sp(e) {
		return e === `head`;
	}
	function Cp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === `/$` || n === `/&`) {
					if (r === 0) {
						e.removeChild(i), Hh(t);
						return;
					}
					r--;
				} else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;
				else if (n === `html`) _m(e.ownerDocument.documentElement);
				else if (n === `head`) {
					n = e.ownerDocument.head, _m(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Rt] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o;
					}
				} else n === `body` && _m(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Hh(t);
	}
	function wp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8) {
				if (n = r.data, n === `/$`) {
					if (e === 0) break;
					e--;
				} else n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
			}
			n = r;
		} while (n);
	}
	function Tp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : `r-` + btoa(t).replace(/=/g, ``), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === `inline`) {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? `inline-block` : `block`, e.marginTop = `-` + n.paddingTop, e.marginBottom = `-` + n.paddingBottom);
		}
	}
	function Ep(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty(`viewTransitionName`) ? t.viewTransitionName : t.hasOwnProperty(`view-transition-name`) ? t[`view-transition-name`] : null;
		e.viewTransitionName = n == null || typeof n == `boolean` ? `` : (`` + n).trim(), n = t == null ? null : t.hasOwnProperty(`viewTransitionClass`) ? t.viewTransitionClass : t.hasOwnProperty(`view-transition-class`) ? t[`view-transition-class`] : null, e.viewTransitionClass = n == null || typeof n == `boolean` ? `` : (`` + n).trim(), e.display === `inline-block` && (t == null ? e.display = e.margin = `` : (n = t.display, e.display = n == null || typeof n == `boolean` ? `` : n, n = t.margin, n == null ? (n = t.hasOwnProperty(`marginTop`) ? t.marginTop : t[`margin-top`], e.marginTop = n == null || typeof n == `boolean` ? `` : n, t = t.hasOwnProperty(`marginBottom`) ? t.marginBottom : t[`margin-bottom`], e.marginBottom = t == null || typeof t == `boolean` ? `` : t) : e.margin = n));
	}
	function Dp(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === `absolute` || t.position === `fixed`,
			clip: t.clipPath !== `none` || t.overflow !== `visible` || t.filter !== `none` || t.mask !== `none` || t.mask !== `none` || t.borderRadius !== `0px`,
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function Op(e) {
		return Dp(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function kp(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return Dp(t, n, e);
	}
	function Ap(e) {
		return e.documentElement.clientHeight;
	}
	function jp(e) {
		this.addEventListener(`load`, e), this.addEventListener(`error`, e);
	}
	function Mp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === `loaded` && (Ap(l), l.fonts.status === `loading` && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += Xm(f), u > $m) {
									s.length = o;
									break;
								}
								f = new Promise(jp.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith(`::view-transition`)) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === `none` && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == `object` && e) switch (e.name) {
						case `InvalidStateError`: (e.message === `View transition was skipped because document visibility state is hidden.` || e.message === `Skipping view transition because document visibility state has become hidden.` || e.message === `Skipping view transition because viewport size changed.` || e.message === `Transition was aborted because of invalid state`) && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function Np(e, t) {
		this._scope = document.documentElement, this._selector = `::view-transition-` + e + `(` + t + `)`;
	}
	Np.prototype.animate = function(e, t) {
		return t = typeof t == `number` ? { duration: t } : S({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, Np.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, Np.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Pp(e) {
		return {
			name: e,
			group: new Np(`group`, e),
			imagePair: new Np(`image-pair`, e),
			old: new Np(`old`, e),
			new: new Np(`new`, e)
		};
	}
	function Fp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Fp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != `boolean` && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (Bp(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != `boolean` && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == `function` ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener(`abort`, i, { once: !0 }), i = r.removeEventListener.bind(r, `abort`, i)), r = Rp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, Ip, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function Ip(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Fp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = Bp(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Rp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Lp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Lp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Rp(e) {
		return e != null && typeof e != `boolean` && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function zp(e) {
		return e == null ? `c=0` : typeof e == `boolean` ? `c=` + (e ? `1` : `0`) : `c=` + (e.capture ? `1` : `0`);
	}
	function Bp(e, t, n, r) {
		if (e.length === 0) return -1;
		r = zp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && zp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Fp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment(``) : document.createTextNode(``);
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Rp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Fp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Vp, e, void 0, void 0);
	};
	function Vp(e, t) {
		return e.tag !== 6 && (e = b(e), pm(e, t));
	}
	Fp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, Hp, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Vp(t[n], e); n--);
	};
	function Hp(e, t) {
		return t.push(e), !1;
	}
	Fp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = lp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Up, e, void 0, void 0));
	};
	function Up(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Fp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Wp, e, void 0, void 0);
	};
	function Wp(e, t) {
		return e.tag === 6 || (e = b(e), t.observe(e)), !1;
	}
	Fp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Gp, e, void 0, void 0);
			for (var n = t = 0; n < Kp.length; n++) {
				var r = Kp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Kp[t++] = r;
			}
			Kp.length = t;
		}
	};
	function Gp(e, t) {
		return e.tag === 6 || (e = b(e), t.unobserve(e)), !1;
	}
	var Kp = [], qp = !1;
	function Jp(e, t, n) {
		Kp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), qp || (qp = !0, mm(function() {
			qp = !1;
			var e = Kp;
			Kp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Fp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0), e;
	};
	function Yp(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Fp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Fp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, Hp, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				e: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break e;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xp(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function Xp(e, t, n, r, i) {
		var a = Vt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) e: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break e;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			e: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break e;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = ie(n, a, x), t === null ? t = !1 : (h(t, !0, ne, a, n), a = ee, ee = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = ie(r, a, x), t === null ? t = !1 : (h(t, !0, re, a, r), a = ee, te = ee = null, t = a !== null)), t) : !1;
	}
	function Zp(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Fp.prototype.scrollIntoView = function(e) {
		if (typeof e == `object`) throw Error(s(566));
		var t = [];
		h(this._fragmentFiber.child, !1, Hp, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), Zp(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = `host` in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var i = t[r];
			i.tag === 6 ? (i = b(i), Zp(i, n)) : b(i).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function Qp(e, t) {
		return e = b(e), $p(e, t), !1;
	}
	function $p(e, t) {
		e.reactFragments ??= new Set(), e.reactFragments.add(t);
	}
	function em(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Kp.length; i++) {
				var a = Kp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Kp[r++] = a);
			}
			Kp.length = r, n.observe(e);
		}), $p(e, t));
	}
	function tm(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Rp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == `string` ? Jp(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function nm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case `HTML`:
				case `HEAD`:
				case `BODY`:
					nm(n), Bt(n);
					continue;
				case `SCRIPT`:
				case `STYLE`: continue;
				case `LINK`: if (n.rel.toLowerCase() === `stylesheet`) continue;
			}
			e.removeChild(n);
		}
	}
	function rm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break;
			} else if (!r) {
				if (t === `input` && e.type === `hidden`) {
					var a = i.name == null ? null : `` + i.name;
					if (i.type === `hidden` && e.getAttribute(`name`) === a) return e;
				} else return e;
			} else if (!e[Rt]) switch (t) {
				case `meta`:
					if (!e.hasAttribute(`itemprop`)) break;
					return e;
				case `link`:
					if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title)) break;
					return e;
				case `style`:
					if (e.hasAttribute(`data-precedence`)) break;
					return e;
				case `script`:
					if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`)) break;
					return e;
				default: return e;
			}
			if (e = lm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function im(e, t, n) {
		if (t === ``) return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function am(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = lm(e.nextSibling), e === null)) return null;
		return e;
	}
	function om(e) {
		return e.data === `$?` || e.data === `$~`;
	}
	function sm(e) {
		return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`;
	}
	function cm(e, t) {
		var n = e.ownerDocument;
		if (e.data === `$~`) e._reactRetry = t;
		else if (e.data !== `$?` || n.readyState !== `loading`) t();
		else {
			var r = function() {
				t(), n.removeEventListener(`DOMContentLoaded`, r);
			};
			n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r;
		}
	}
	function lm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`) break;
				if (t === `/$` || t === `/&`) return null;
			}
		}
		return e;
	}
	var um = null;
	function dm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === `/$` || n === `/&`) {
					if (t === 0) return lm(e.nextSibling);
					t--;
				} else n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function fm(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
					if (t === 0) return e;
					t--;
				} else n !== `/$` && n !== `/&` || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener(`focus`, n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener(`focus`, n, !0);
		}
		return r;
	}
	function mm(e) {
		yp(function() {
			yp(function(t) {
				return e(t);
			});
		});
	}
	function hm(e, t, n) {
		switch (t = lp(n), e) {
			case `html`:
				if (e = t.documentElement, !e) throw Error(s(452));
				return e;
			case `head`:
				if (e = t.head, !e) throw Error(s(453));
				return e;
			case `body`:
				if (e = t.body, !e) throw Error(s(454));
				return e;
			default: throw Error(s(451));
		}
	}
	function gm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, rp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ``), e.onclick === Dn && (e.onclick = null), Bt(e);
	}
	function _m(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Bt(e);
	}
	var vm = new Map(), ym = new Set();
	function bm(e) {
		if (typeof e.getRootNode == `function`) {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var xm = D.d;
	D.d = {
		f: Sm,
		r: Cm,
		D: Em,
		C: Dm,
		L: Om,
		m: km,
		X: jm,
		S: Am,
		M: Mm
	};
	function Sm() {
		var e = xm.f(), t = zd();
		return e || t;
	}
	function Cm(e) {
		var t = Ht(e);
		t !== null && t.tag === 5 && t.type === `form` ? nc(t) : xm.r(e);
	}
	var wm = typeof document > `u` ? null : document;
	function Tm(e, t, n) {
		var r = wm;
		if (r && typeof t == `string` && t) {
			var i = fn(t);
			i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), ym.has(i) || (ym.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement(`link`), np(t, `link`, e), Gt(t), r.head.appendChild(t)));
		}
	}
	function Em(e) {
		xm.D(e), Tm(`dns-prefetch`, e, null);
	}
	function Dm(e, t) {
		xm.C(e, t), Tm(`preconnect`, e, t);
	}
	function Om(e, t, n) {
		xm.L(e, t, n);
		var r = wm;
		if (r && e && t) {
			var i = `link[rel="preload"][as="` + fn(t) + `"]`;
			t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + fn(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + fn(n.imageSizes) + `"]`)) : i += `[href="` + fn(e) + `"]`;
			var a = i;
			switch (t) {
				case `style`:
					a = Pm(e);
					break;
				case `script`: a = Rm(e);
			}
			if (!(vm.has(a) || (e = S({
				rel: `preload`,
				href: t === `image` && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), vm.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(Fm(a)) || t === `script` && r.querySelector(zm(a))))) {
				var o = r.createElement(`link`);
				np(o, `link`, e), t === `style` && (o[zt] = !0, o.onload = o.onerror = function() {
					Kt(o);
				}), Gt(o), r.head.appendChild(o);
			}
		}
	}
	function km(e, t) {
		xm.m(e, t);
		var n = wm;
		if (n && e) {
			var r = t && typeof t.as == `string` ? t.as : `script`, i = `link[rel="modulepreload"][as="` + fn(r) + `"][href="` + fn(e) + `"]`, a = i;
			switch (r) {
				case `audioworklet`:
				case `paintworklet`:
				case `serviceworker`:
				case `sharedworker`:
				case `worker`:
				case `script`: a = Rm(e);
			}
			if (!vm.has(a) && (e = S({
				rel: `modulepreload`,
				href: e
			}, t), vm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case `audioworklet`:
					case `paintworklet`:
					case `serviceworker`:
					case `sharedworker`:
					case `worker`:
					case `script`: if (n.querySelector(zm(a))) return;
				}
				r = n.createElement(`link`), np(r, `link`, e), Gt(r), n.head.appendChild(r);
			}
		}
	}
	function Am(e, t, n) {
		xm.S(e, t, n);
		var r = wm;
		if (r && e) {
			var i = Wt(r).hoistableStyles, a = Pm(e);
			t ||= `default`;
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(Fm(a))) s.loading = 5;
				else {
					e = S({
						rel: `stylesheet`,
						href: e,
						"data-precedence": t
					}, n), (n = vm.get(a)) && Hm(e, n);
					var c = o = r.createElement(`link`);
					Gt(c), np(c, `link`, e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener(`load`, function() {
						s.loading |= 1;
					}), c.addEventListener(`error`, function() {
						s.loading |= 2;
					}), s.loading |= 4, Vm(o, t, r);
				}
				o = {
					type: `stylesheet`,
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function jm(e, t) {
		xm.X(e, t);
		var n = wm;
		if (n && e) {
			var r = Wt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = S({
				src: e,
				async: !0
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement(`script`), Gt(a), np(a, `link`, e), n.head.appendChild(a)), a = {
				type: `script`,
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Mm(e, t) {
		xm.M(e, t);
		var n = wm;
		if (n && e) {
			var r = Wt(n).hoistableScripts, i = Rm(e), a = r.get(i);
			a || (a = n.querySelector(zm(i)), a || (e = S({
				src: e,
				async: !0,
				type: `module`
			}, t), (t = vm.get(i)) && Um(e, t), a = n.createElement(`script`), Gt(a), np(a, `link`, e), n.head.appendChild(a)), a = {
				type: `script`,
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Nm(e, t, n, r) {
		var i = (i = je.current) ? bm(i) : null;
		if (!i) throw Error(s(446));
		switch (e) {
			case `meta`:
			case `title`: return null;
			case `style`: return typeof n.precedence == `string` && typeof n.href == `string` ? (n = Pm(n.href), t = Wt(i).hoistableStyles, r = t.get(n), r || (r = {
				type: `style`,
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: `void`,
				instance: null,
				count: 0,
				state: null
			};
			case `link`:
				if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
					e = Pm(n.href);
					var a = Wt(i).hoistableStyles, o = a.get(e);
					if (o || (i = i.ownerDocument || i, o = {
						type: `stylesheet`,
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, a.set(e, o), (a = i.querySelector(Fm(e))) ? a._p || (o.instance = a, o.state.loading = 5) : (a = vm.get(e), a || (a = {
						rel: `preload`,
						as: `style`,
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, vm.set(e, a)), Lm(i, e, a, o.state))), t && r === null) throw Error(s(528, ``));
					return o;
				}
				if (t && r !== null) throw Error(s(529, ``));
				return null;
			case `script`: return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (n = Rm(n), t = Wt(i).hoistableScripts, r = t.get(n), r || (r = {
				type: `script`,
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: `void`,
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(s(444, e));
		}
	}
	function Pm(e) {
		return `href="` + fn(e) + `"`;
	}
	function Fm(e) {
		return `link[rel="stylesheet"][` + e + `]`;
	}
	function Im(e) {
		return S({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Lm(e, t, n, r) {
		if (t = e.querySelector(`link[rel="preload"][as="style"][` + t + `]`)) {
			if (!0 !== t[zt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement(`link`), t[zt] = !0, t.onload = t.onerror = Kt.bind(null, t), np(t, `link`, n), Gt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener(`load`, function() {
			return r.loading |= 1;
		}), t.addEventListener(`error`, function() {
			return r.loading |= 2;
		});
	}
	function Rm(e) {
		return `[src="` + fn(e) + `"]`;
	}
	function zm(e) {
		return `script[async]` + e;
	}
	function Bm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case `style`:
				var r = e.querySelector(`style[data-href~="` + fn(n.href) + `"]`);
				if (r) return t.instance = r, Gt(r), r;
				var i = S({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement(`style`), Gt(r), np(r, `style`, i), Vm(r, n.precedence, e), t.instance = r;
			case `stylesheet`:
				i = Pm(n.href);
				var a = e.querySelector(Fm(i));
				if (a) return t.state.loading |= 4, t.instance = a, Gt(a), a;
				r = Im(n), (i = vm.get(i)) && Hm(r, i), a = (e.ownerDocument || e).createElement(`link`), Gt(a);
				var o = a;
				return o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, `link`, r), t.state.loading |= 4, Vm(a, n.precedence, e), t.instance = a;
			case `script`: return a = Rm(n.src), (i = e.querySelector(zm(a))) ? (t.instance = i, Gt(i), i) : (r = n, (i = vm.get(a)) && (r = S({}, n), Um(r, i)), e = e.ownerDocument || e, i = e.createElement(`script`), Gt(i), np(i, `link`, r), e.head.appendChild(i), t.instance = i);
			case `void`: return null;
			default: throw Error(s(443, t.type));
		}
		else t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Vm(r, n.precedence, e));
		return t.instance;
	}
	function Vm(e, t, n) {
		for (var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Hm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function Um(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Wm = null;
	function Gm(e, t, n) {
		if (Wm === null) {
			var r = new Map(), i = Wm = new Map();
			i.set(n, r);
		} else i = Wm, r = i.get(n), r || (r = new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Rt] || a[jt] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
				var o = a.getAttribute(t) || ``;
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Km(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null);
	}
	function qm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case `meta`:
			case `title`: return !0;
			case `style`:
				if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
				return !0;
			case `link`:
				if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError) break;
				return t.rel !== `stylesheet` || (e = t.disabled, typeof t.precedence == `string` && e == null);
			case `script`: if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`) return !0;
		}
		return !1;
	}
	function Jm(e, t) {
		return e === `img` && t.src != null && t.src !== `` && t.onLoad == null && t.loading !== `lazy`;
	}
	function Ym(e) {
		return !(e.type === `stylesheet` && !(e.state.loading & 3));
	}
	function Xm(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * .25;
	}
	function Zm(e, t) {
		typeof t.decode == `function` && (e.imgCount++, t.complete || (e.imgBytes += Xm(t), e.suspenseyImages.push(t)), e = rh.bind(e), t.decode().then(e, e));
	}
	function Qm(e, t, n, r) {
		if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Pm(r.href), a = t.querySelector(Fm(i));
				if (a) {
					t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = nh.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Gt(a);
					return;
				}
				a = t.ownerDocument || t, r = Im(r), (i = vm.get(i)) && Hm(r, i), a = a.createElement(`link`), Gt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), np(a, `link`, r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = nh.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n));
		}
	}
	var $m = 0;
	function eh(e, t) {
		return e.stylesheets && e.count === 0 && ah(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ah(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && $m === 0 && ($m = 62500 * op());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ah(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > $m ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function th(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ah(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function nh() {
		this.count--, th(this);
	}
	function rh() {
		this.imgCount--, th(this);
	}
	var ih = null;
	function ah(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, ih = new Map(), t.forEach(oh, e), ih = null, nh.call(e));
	}
	function oh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = ih.get(e);
			if (n) var r = n.get(null);
			else {
				n = new Map(), ih.set(e, n);
				for (var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = nh.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var sh = {
		$$typeof: de,
		Provider: null,
		Consumer: null,
		_currentValue: Te,
		_currentValue2: Te,
		_threadCount: 0
	};
	function ch(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bt(0), this.hiddenUpdates = bt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = new Map();
	}
	function lh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new ch(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Vi(3, null, null, t), e.current = a, a.stateNode = e, t = ja(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, mo(a), e;
	}
	function uh(e) {
		return e ? (e = zi, e) : zi;
	}
	function dh(e, t, n, r, i, a) {
		i = uh(i), r.context === null ? r.context = i : r.pendingContext = i, r = go(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = _o(e, r, t), n !== null && (Pd(n, e, t), vo(n, e, t));
	}
	function fh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ph(e, t) {
		fh(e, t), (e = e.alternate) && fh(e, t);
	}
	function mh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Ii(e, 67108864);
			t !== null && Pd(t, e, 67108864), ph(e, 67108864);
		}
	}
	function hh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = jd();
			t = Et(t);
			var n = Ii(e, t);
			n !== null && Pd(n, e, t), ph(e, t);
		}
	}
	var gh = !0;
	function _h(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 2, yh(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function vh(e, t, n, r) {
		var i = E.T;
		E.T = null;
		var a = D.p;
		try {
			D.p = 8, yh(e, t, n, r);
		} finally {
			D.p = a, E.T = i;
		}
	}
	function yh(e, t, n, r) {
		if (gh) {
			var i = bh(r);
			if (i === null) Kf(e, t, r, xh, n), Mh(e, r);
			else if (Ph(i, e, t, n, r)) r.stopPropagation();
			else if (Mh(e, r), t & 4 && -1 < jh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ht(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = mt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - st(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Ef(a), !(K & 6) && (gd = Ye() + 500, Df(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Ii(a, 2), s !== null && Pd(s, a, 2), zd(), ph(a, 2);
					}
					if (a = bh(r), a === null && Kf(e, t, r, xh, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Kf(e, t, r, null, n);
		}
	}
	function bh(e) {
		return e = kn(e), Sh(e);
	}
	var xh = null;
	function Sh(e) {
		if (xh = null, e = Vt(e), e !== null) {
			var t = l(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = u(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = d(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return xh = e, null;
	}
	function Ch(e) {
		switch (e) {
			case `beforetoggle`:
			case `cancel`:
			case `click`:
			case `close`:
			case `contextmenu`:
			case `copy`:
			case `cut`:
			case `auxclick`:
			case `dblclick`:
			case `dragend`:
			case `dragstart`:
			case `drop`:
			case `focusin`:
			case `focusout`:
			case `input`:
			case `invalid`:
			case `keydown`:
			case `keypress`:
			case `keyup`:
			case `mousedown`:
			case `mouseup`:
			case `paste`:
			case `pause`:
			case `play`:
			case `pointercancel`:
			case `pointerdown`:
			case `pointerup`:
			case `ratechange`:
			case `reset`:
			case `seeked`:
			case `submit`:
			case `toggle`:
			case `touchcancel`:
			case `touchend`:
			case `touchstart`:
			case `volumechange`:
			case `change`:
			case `selectionchange`:
			case `textInput`:
			case `compositionstart`:
			case `compositionend`:
			case `compositionupdate`:
			case `beforeblur`:
			case `afterblur`:
			case `beforeinput`:
			case `blur`:
			case `fullscreenchange`:
			case `fullscreenerror`:
			case `focus`:
			case `hashchange`:
			case `popstate`:
			case `select`:
			case `selectstart`: return 2;
			case `drag`:
			case `dragenter`:
			case `dragexit`:
			case `dragleave`:
			case `dragover`:
			case `mousemove`:
			case `mouseout`:
			case `mouseover`:
			case `pointermove`:
			case `pointerout`:
			case `pointerover`:
			case `resize`:
			case `scroll`:
			case `touchmove`:
			case `wheel`:
			case `mouseenter`:
			case `mouseleave`:
			case `pointerenter`:
			case `pointerleave`: return 8;
			case `message`: switch (Xe()) {
				case Ze: return 2;
				case Qe: return 8;
				case $e:
				case et: return 32;
				case tt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var wh = !1, Th = null, Eh = null, Dh = null, Oh = new Map(), kh = new Map(), Ah = [], jh = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
	function Mh(e, t) {
		switch (e) {
			case `focusin`:
			case `focusout`:
				Th = null;
				break;
			case `dragenter`:
			case `dragleave`:
				Eh = null;
				break;
			case `mouseover`:
			case `mouseout`:
				Dh = null;
				break;
			case `pointerover`:
			case `pointerout`:
				Oh.delete(t.pointerId);
				break;
			case `gotpointercapture`:
			case `lostpointercapture`: kh.delete(t.pointerId);
		}
	}
	function Nh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ht(t), t !== null && mh(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ph(e, t, n, r, i) {
		switch (t) {
			case `focusin`: return Th = Nh(Th, e, t, n, r, i), !0;
			case `dragenter`: return Eh = Nh(Eh, e, t, n, r, i), !0;
			case `mouseover`: return Dh = Nh(Dh, e, t, n, r, i), !0;
			case `pointerover`:
				var a = i.pointerId;
				return Oh.set(a, Nh(Oh.get(a) || null, e, t, n, r, i)), !0;
			case `gotpointercapture`: return a = i.pointerId, kh.set(a, Nh(kh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Fh(e) {
		var t = Vt(e.target);
		if (t !== null) {
			var n = l(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = u(n), t !== null) {
						e.blockedOn = t, kt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = d(n), t !== null) {
						e.blockedOn = t, kt(e.priority, function() {
							hh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Ih(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = bh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				On = r, n.target.dispatchEvent(r), On = null;
			} else return t = Ht(n), t !== null && mh(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Lh(e, t, n) {
		Ih(e) && n.delete(t);
	}
	function Rh() {
		wh = !1, Th !== null && Ih(Th) && (Th = null), Eh !== null && Ih(Eh) && (Eh = null), Dh !== null && Ih(Dh) && (Dh = null), Oh.forEach(Lh), kh.forEach(Lh);
	}
	function zh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, wh || (wh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Rh)));
	}
	var Bh = null;
	function Vh(e) {
		Bh !== e && (Bh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Bh === e && (Bh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != `function`) {
					if (Sh(r || n) === null) continue;
					break;
				}
				var a = Ht(n);
				a !== null && (e.splice(t, 3), t -= 3, ec(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Hh(e) {
		function t(t) {
			return zh(t, e);
		}
		Th !== null && zh(Th, e), Eh !== null && zh(Eh, e), Dh !== null && zh(Dh, e), Oh.forEach(t), kh.forEach(t);
		for (var n = 0; n < Ah.length; n++) {
			var r = Ah[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Ah.length && (n = Ah[0], n.blockedOn === null);) Fh(n), n.blockedOn === null && Ah.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Mt] || null;
			if (typeof a == `function`) o || Vh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute(`formAction`)) {
					if (i = a, o = a[Mt] || null) s = o.formAction;
					else if (Sh(i) !== null) continue;
				} else s = o.action;
				typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Vh(n);
			}
		}
	}
	function Uh() {
		function e(e) {
			e.canIntercept && e.info === `react-transition` && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: `manual`,
				scroll: `manual`
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: `react-transition`,
					history: `replace`
				});
			}
		}
		if (typeof navigation == `object`) {
			var r = !1, i = null;
			return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null);
			};
		}
	}
	function Wh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.render = Wh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(s(409));
		dh(t.current, jd(), e, t, null, null);
	}, Gh.prototype.unmount = Wh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			dh(e.current, 2, null, e, null, null), zd(), t[Nt] = null;
		}
	};
	function Gh(e) {
		this._internalRoot = e;
	}
	Gh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Ot();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Ah.length && t !== 0 && t < Ah[n].priority; n++);
			Ah.splice(n, 0, e), n === 0 && Fh(e);
		}
	};
	var Kh = r.version;
	if (Kh !== `19.3.1`) throw Error(s(527, Kh, `19.3.1`));
	D.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == `function` ? Error(s(188)) : (e = Object.keys(e).join(`,`), Error(s(268, e)));
		return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e;
	};
	var qh = {
		bundleType: 0,
		version: `19.3.1`,
		rendererPackageName: `react-dom`,
		currentDispatcherRef: E,
		reconcilerVersion: `19.3.1`
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
		var Jh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Jh.isDisabled && Jh.supportsFiber) try {
			it = Jh.inject(qh), at = Jh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!c(e)) throw Error(s(299));
		var n = !1, r = ``, i = Cc, a = wc, o = Tc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = lh(e, 1, !1, null, null, n, r, null, i, a, o, Uh), e[Nt] = t.current, Wf(e), new Wh(t);
	};
}));
var c = e(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = s();
}));
var l = n();
var u = c();
var d = `./api/account.php`;
var f = `aevorin-token`;
var p = null;
var m = new Set();
function h() {
	try {
		return localStorage.getItem(f) ?? ``;
	} catch {
		return ``;
	}
}
function g(e) {
	try {
		e ? localStorage.setItem(f, e) : localStorage.removeItem(f);
	} catch {}
}
function _(e) {
	p = e, m.forEach((t) => t(e));
}
// Benutzername: 8–16 Zeichen, nur Buchstaben und Zahlen, mindestens ein Buchstabe (nur Zahlen geht nicht)
var v = /^(?=.*[A-Za-z])[A-Za-z0-9]{8,16}$/;
async function y(e, t = {}) {
	let n;
	try {
		n = await fetch(d, {
			method: `POST`,
			headers: { "Content-Type": `application/json` },
			body: JSON.stringify({
				action: e,
				token: h(),
				...t
			})
		});
	} catch {
		throw Error(`Der Server ist gerade nicht erreichbar.`);
	}
	let r;
	try {
		r = await n.json();
	} catch {
		throw Error(`Der Server antwortet nicht richtig. Ist PHP auf dem Webspace aktiv?`);
	}
	if (!n.ok || !r.ok) throw (n.status === 401 || n.status === 403) && e === `me` && g(null), Error(r.error ?? `Unbekannter Fehler.`);
	return r;
}
function b() {
	return p;
}
var kCurrentUser = () => p;
function ee() {
	return p?.role === `sysadmin`;
}
function te(e) {
	return m.add(e), () => m.delete(e);
}
async function ne() {
	if (h()) try {
		_((await y(`me`)).user);
	} catch {
		_(null);
	}
}
async function re(e, t, n) {
	let r = await y(`register`, {
		username: e,
		email: t,
		password: n
	});
	return g(r.token), _(r.user), r.user;
}
async function x(e, t) {
	let n = await y(`login`, {
		login: e,
		password: t
	});
	return g(n.token), _(n.user), n.user;
}
async function ie() {
	try {
		await y(`logout`);
	} catch {}
	g(null), _(null);
}
async function S() {
	return (await y(`admin_users`)).users;
}
// Meldet dem Server Kapitel und Abschnitt (für die Admin-Übersicht und den Online-Status)
async function kPing(e) {
	return y(`ping`, e);
}
async function kAdminTeleport(e, t, n) {
	await y(`admin_teleport`, {
		id: e,
		chapter: t,
		section: n
	});
}
async function ae(e, t) {
	await y(`admin_ban`, {
		id: e,
		banned: t
	});
}
async function oe(e) {
	await y(`admin_delete`, { id: e });
}
var se = e(((e) => {
	var t = Symbol.for(`react.transitional.element`), n = Symbol.for(`react.fragment`);
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n) for (var a in r = {}, n) a !== `key` && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
}));
var C = e(((e, t) => {
	t.exports = se();
}))();
function ce({ game: e }) {
	let [t, n] = (0, l.useState)(b()), [r, i] = (0, l.useState)(null), [a, o] = (0, l.useState)(!1);
	(0, l.useEffect)(() => te(n), []), (0, l.useEffect)(() => {
		ne();
	}, []), (0, l.useEffect)(() => {
		let t = window.setInterval(() => o(e?.mode === `title`), 250);
		return () => window.clearInterval(t);
	}, [e]), (0, l.useEffect)(() => {
		if (e) return e.setUsersHandler(() => i(`users`)), () => e.setUsersHandler(null);
	}, [e]), (0, l.useEffect)(() => {
		if (e) return e.setAccountHandler(() => i(`register`)), () => e.setAccountHandler(null);
	}, [e]), (0, l.useEffect)(() => {
		if (!t || !e) return;
		let n = ``, r = 0, i = window.setInterval(() => {
			let t = e.progressInfo(), i = JSON.stringify(t);
			(i !== n || Date.now() - r > 3e4) && (n = i, r = Date.now(), kPing(t).then((t) => t?.teleport && e.adminTeleport(t.teleport.chapter, t.teleport.section, !0), () => {}));
		}, 2e3);
		return kPing(e.progressInfo()).then((t) => t?.teleport && e.adminTeleport(t.teleport.chapter, t.teleport.section, !0), () => {}), r = Date.now(), () => window.clearInterval(i);
	}, [t, e]), (0, l.useEffect)(() => {
		e?.setInputBlocked(r !== null);
	}, [e, r]);
	let s = () => i(null);
	return (0, C.jsxs)(C.Fragment, { children: [
		a && (0, C.jsx)(`div`, {
			className: `account-bar`,
			children: t ? (0, C.jsxs)(C.Fragment, { children: [
				(0, C.jsxs)(`span`, {
					className: `account-name`,
					style: { display: `inline-flex`, alignItems: `center`, boxSizing: `border-box`, padding: `6px 12px`, border: `2px solid rgba(127, 232, 255, 0.45)`, borderRadius: `4px`, background: `#0e0e20d9`, fontSize: `15px`, lineHeight: `normal` },
					children: [t.username, t.role === `sysadmin` && (0, C.jsx)(`span`, {
						className: `badge`,
						children: `Sysadmin`
					})]
				}),
				t.role === `sysadmin` && (0, C.jsx)(`button`, {
					onClick: () => i(`users`),
					children: `Benutzer`
				}),
				(0, C.jsx)(`button`, {
					onClick: () => void ie(),
					children: `Abmelden`
				})
			] }) : (0, C.jsxs)(C.Fragment, { children: [(0, C.jsx)(`button`, {
				onClick: () => i(`register`),
				children: `Registrieren`
			}), (0, C.jsx)(`button`, {
				onClick: () => i(`login`),
				children: `Einloggen`
			})] })
		}),
		r === `register` && (0, C.jsx)(ue, {
			notice: !t,
			onClose: s,
			onSwitch: () => i(`login`)
		}),
		r === `login` && (0, C.jsx)(de, {
			onClose: s,
			onSwitch: () => i(`register`)
		}),
		r === `users` && (0, C.jsx)(fe, {
			onClose: s,
			game: e,
			me: t
		})
	] });
}
function le({ title: e, onClose: t, children: n, wide: r = !1 }) {
	return (0, l.useEffect)(() => {
		let e = (e) => {
			e.key === `Escape` && t();
		};
		return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e);
	}, [t]), (0, C.jsx)(`div`, {
		className: `modal-back`,
		onPointerDown: (e) => e.target === e.currentTarget && t(),
		children: (0, C.jsxs)(`div`, {
			className: `modal${r ? ` wide` : ``}`,
			style: r ? { width: `min(1040px, 100%)` } : void 0,
			role: `dialog`,
			"aria-modal": `true`,
			"aria-label": e,
			children: [
				(0, C.jsx)(`button`, {
					className: `modal-x`,
					onClick: t,
					"aria-label": `Schließen`,
					children: `✕`
				}),
				(0, C.jsx)(`h2`, { children: e }),
				n
			]
		})
	});
}
function ue({ onClose: e, onSwitch: t, notice: kNotice = !1 }) {
	let [n, r] = (0, l.useState)(``), [i, a] = (0, l.useState)(``), [o, s] = (0, l.useState)(``), [c, u] = (0, l.useState)(``), [d, f] = (0, l.useState)(``), [p, m] = (0, l.useState)(!1), [h, g] = (0, l.useState)(null), _ = v.test(n), y = async (e) => {
		if (e.preventDefault(), f(``), !_) return f(`Der Benutzername muss 8–16 Zeichen lang sein, mindestens einen Buchstaben enthalten und darf nur Buchstaben und Zahlen haben.`);
		if (o.length < 8) return f(`Das Passwort muss mindestens 8 Zeichen lang sein.`);
		if (o !== c) return f(`Die beiden Passwörter stimmen nicht überein.`);
		m(!0);
		try {
			g(await re(n, i, o));
		} catch (e) {
			f(e.message);
		} finally {
			m(!1);
		}
	};
	return h ? (0, C.jsxs)(le, {
		title: `Willkommen!`,
		onClose: e,
		children: [
			(0, C.jsxs)(`p`, { children: [
				`Dein Konto `,
				(0, C.jsx)(`b`, { children: h.username }),
				` ist erstellt und du bist angemeldet.`
			] }),
			h.role === `sysadmin` && (0, C.jsx)(`p`, {
				className: `ok`,
				children: `Du bist als Sysadmin angemeldet. Das Admin-Menü findest du im Spiel unter Esc → Admin.`
			}),
			(0, C.jsx)(`button`, {
				className: `primary`,
				onClick: e,
				autoFocus: !0,
				children: `Los geht’s`
			})
		]
	}) : (0, C.jsx)(le, {
		title: `Registrieren`,
		onClose: e,
		children: (0, C.jsxs)(`form`, {
			onSubmit: (e) => void y(e),
			noValidate: !0,
			children: [
				kNotice && (0, C.jsx)(`p`, {
					className: `muted`,
					style: { margin: 0 },
					children: `Zum Spielen brauchst du ein Konto. Registriere dich oder logge dich ein.`
				}),
				(0, C.jsxs)(`label`, { children: [
					`Benutzername`,
					(0, C.jsx)(`input`, {
						value: n,
						onChange: (e) => r(e.target.value),
						autoComplete: `username`,
						maxLength: 16,
						autoFocus: !0
					}),
					(0, C.jsx)(`small`, {
						className: n && !_ ? `bad` : ``,
						children: `8–16 Zeichen: Buchstaben oder Buchstaben mit Zahlen, keine Sonderzeichen`
					})
				] }),
				(0, C.jsxs)(`label`, { children: [`E-Mail-Adresse`, (0, C.jsx)(`input`, {
					type: `email`,
					value: i,
					onChange: (e) => a(e.target.value),
					autoComplete: `email`,
					maxLength: 254
				})] }),
				(0, C.jsxs)(`label`, { children: [
					`Passwort`,
					(0, C.jsx)(`input`, {
						type: `password`,
						value: o,
						onChange: (e) => s(e.target.value),
						autoComplete: `new-password`,
						maxLength: 72
					}),
					(0, C.jsx)(`small`, { children: `mindestens 8 Zeichen` })
				] }),
				(0, C.jsxs)(`label`, { children: [`Passwort wiederholen`, (0, C.jsx)(`input`, {
					type: `password`,
					value: c,
					onChange: (e) => u(e.target.value),
					autoComplete: `new-password`,
					maxLength: 72
				})] }),
				d && (0, C.jsx)(`p`, {
					className: `error`,
					children: d
				}),
				(0, C.jsx)(`button`, {
					className: `primary`,
					type: `submit`,
					disabled: p,
					children: p ? `Einen Moment …` : `Konto erstellen`
				}),
				(0, C.jsxs)(`p`, {
					className: `switch`,
					children: [
						`Schon ein Konto?`,
						` `,
						(0, C.jsx)(`button`, {
							type: `button`,
							className: `link`,
							onClick: t,
							children: `Einloggen`
						})
					]
				})
			]
		})
	});
}
function de({ onClose: e, onSwitch: t }) {
	let [n, r] = (0, l.useState)(``), [i, a] = (0, l.useState)(``), [o, s] = (0, l.useState)(``), [c, u] = (0, l.useState)(!1), d = async (t) => {
		t.preventDefault(), s(``), u(!0);
		try {
			await x(n, i), e();
		} catch (e) {
			s(e.message);
		} finally {
			u(!1);
		}
	};
	return (0, C.jsx)(le, {
		title: `Einloggen`,
		onClose: e,
		children: (0, C.jsxs)(`form`, {
			onSubmit: (e) => void d(e),
			children: [
				(0, C.jsxs)(`label`, { children: [`Benutzername oder E-Mail`, (0, C.jsx)(`input`, {
					value: n,
					onChange: (e) => r(e.target.value),
					autoComplete: `username`,
					autoFocus: !0
				})] }),
				(0, C.jsxs)(`label`, { children: [`Passwort`, (0, C.jsx)(`input`, {
					type: `password`,
					value: i,
					onChange: (e) => a(e.target.value),
					autoComplete: `current-password`
				})] }),
				o && (0, C.jsx)(`p`, {
					className: `error`,
					children: o
				}),
				(0, C.jsx)(`button`, {
					className: `primary`,
					type: `submit`,
					disabled: c || !n || !i,
					children: c ? `Einen Moment …` : `Einloggen`
				}),
				(0, C.jsxs)(`p`, {
					className: `switch`,
					children: [
						`Noch kein Konto?`,
						` `,
						(0, C.jsx)(`button`, {
							type: `button`,
							className: `link`,
							onClick: t,
							children: `Registrieren`
						})
					]
				})
			]
		})
	});
}
function kPortPanel({ user: e, ch: t, setCh: n, sec: r, setSec: i, busy: a, onPort: o, onCancel: s }) {
	let c = {
		background: `#1b1a2e`,
		color: `#fff`,
		border: `2px solid #4a4466`,
		borderRadius: `4px`,
		padding: `6px 8px`,
		font: `15px "Pixelify Sans", monospace`,
		maxWidth: `100%`
	};
	return (0, C.jsxs)(`div`, {
		style: { display: `flex`, flexWrap: `wrap`, gap: `8px`, alignItems: `center`, margin: `0 0 12px`, padding: `10px`, border: `2px solid #ff9ad8`, borderRadius: `6px` },
		children: [
			(0, C.jsxs)(`b`, {
				style: { color: `#ff9ad8` },
				children: [e.username, ` porten nach:`]
			}),
			(0, C.jsx)(`select`, {
				style: c,
				value: t,
				onChange: (e) => (n(Number(e.target.value)), i(0)),
				children: bi.map((e, t) => (0, C.jsx)(`option`, {
					value: t + 1,
					children: e.title
				}, t))
			}),
			(0, C.jsx)(`select`, {
				style: c,
				value: r,
				onChange: (e) => i(Number(e.target.value)),
				children: [(0, C.jsx)(`option`, {
					value: 0,
					children: `Kapitelanfang`
				}, 0), ...bi[t - 1].sections.map((e, t) => (0, C.jsx)(`option`, {
					value: t + 1,
					children: `Abschnitt ${t + 1}: ${e}`
				}, t + 1))]
			}),
			(0, C.jsx)(`button`, {
				disabled: a,
				onClick: o,
				children: `Porten`
			}),
			(0, C.jsx)(`button`, {
				onClick: s,
				children: `Abbrechen`
			})
		]
	});
}
function fe({ onClose: e, game: kGame, me: kMe }) {
	let [kSel, kSetSel] = (0, l.useState)(null), [kCh, kSetCh] = (0, l.useState)(1), [kSec, kSetSec] = (0, l.useState)(0), [kMsg, kSetMsg] = (0, l.useState)(``);
	let [t, n] = (0, l.useState)(null), [r, i] = (0, l.useState)(``), [a, o] = (0, l.useState)(!1), s = async () => {
		try {
			let e = await S();
			n(e), i(``);
		} catch (e) {
			i(e.message);
		}
	};
	(0, l.useEffect)(() => {
		S().then(n, (e) => i(e.message));
		let e = window.setInterval(() => void S().then(n, () => {}), 15e3);
		return () => window.clearInterval(e);
	}, []);
	let c = async (e) => {
		o(!0);
		try {
			await e(), await s();
		} catch (e) {
			i(e.message);
		} finally {
			o(!1);
		}
	};
	return (0, C.jsxs)(le, {
		title: `Benutzer verwalten`,
		onClose: e,
		wide: !0,
		children: [
			r && (0, C.jsx)(`p`, {
				className: `error`,
				children: r
			}),
			!t && !r && (0, C.jsx)(`p`, { children: `Lade Benutzer …` }),
			kMsg && (0, C.jsx)(`p`, {
				className: `ok`,
				style: { marginTop: 0 },
				children: kMsg
			}),
			t && (0, C.jsxs)(C.Fragment, { children: [(0, C.jsxs)(`p`, {
				className: `muted`,
				children: [t.length, ` registrierte Konten · Klicke auf ein Konto, um es in ein Kapitel zu porten.`]
			}), kSel && (0, C.jsx)(kPortPanel, {
				user: kSel,
				ch: kCh,
				setCh: kSetCh,
				sec: kSec,
				setSec: kSetSec,
				busy: a,
				onCancel: () => kSetSel(null),
				onPort: () => kSel.id === kMe?.id ? (kGame?.adminTeleport(kCh, kSec), e()) : void c(async () => {
					await kAdminTeleport(kSel.id, kCh, kSec), kSetMsg(`${kSel.username} wird ${kSel.online ? `innerhalb von 30 Sekunden` : `beim nächsten Einloggen`} nach Kapitel ${kCh}${kSec ? `, Abschnitt ${kSec}` : ``} geportet.`), kSetSel(null);
				})
			}), (0, C.jsx)(`div`, {
				className: `user-list`,
				children: (0, C.jsxs)(`table`, { children: [(0, C.jsx)(`thead`, { children: (0, C.jsxs)(`tr`, { children: [
					(0, C.jsx)(`th`, { children: `Status` }),
					(0, C.jsx)(`th`, { children: `Benutzer` }),
					(0, C.jsx)(`th`, { children: `E-Mail` }),
					(0, C.jsx)(`th`, { children: `Kapitel / Abschnitt` }),
					(0, C.jsx)(`th`, { style: { whiteSpace: `nowrap` }, children: `IP-Adresse` }),
					(0, C.jsx)(`th`, { children: `System` }),
					(0, C.jsx)(`th`, { children: `Seit` }),
					(0, C.jsx)(`th`, {})
				] }) }), (0, C.jsx)(`tbody`, { children: t.map((e) => (0, C.jsxs)(`tr`, {
					className: e.banned ? `banned` : ``,
					style: { cursor: `pointer`, background: kSel?.id === e.id ? `rgba(255, 154, 216, 0.14)` : void 0 },
					onClick: (t) => t.target.closest(`button`) || (kSetSel(e), kSetCh(Math.max(1, Math.min(bi.length, e.chapter || 1))), kSetSec(0), kSetMsg(``)),
					children: [
						(0, C.jsxs)(`td`, {
							title: e.online ? `online` : e.last_seen ? `zuletzt online: ${new Date(e.last_seen * 1e3).toLocaleString(`de-DE`)}` : `offline`,
							style: { whiteSpace: `nowrap`, color: e.online ? `#9be36a` : `#ff6a7a` },
							children: [(0, C.jsx)(`span`, { style: { display: `inline-block`, width: `10px`, height: `10px`, borderRadius: `50%`, marginRight: `6px`, background: e.online ? `#4cd964` : `#e0303a`, boxShadow: e.online ? `0 0 6px #4cd964` : `none` } }), e.online ? `online` : `offline`]
						}),
						(0, C.jsxs)(`td`, { children: [
							e.username,
							e.role === `sysadmin` && (0, C.jsx)(`span`, {
								className: `badge`,
								children: `Sysadmin`
							}),
							e.banned && (0, C.jsx)(`span`, {
								className: `badge red`,
								children: `gesperrt`
							})
						] }),
						(0, C.jsx)(`td`, { style: { whiteSpace: `nowrap`, wordBreak: `normal` }, children: e.email }),
						(0, C.jsx)(`td`, { children: e.chapter ? `Kapitel ${e.chapter} · ${e.section}` : e.section || `–` }),
						(0, C.jsx)(`td`, { style: { whiteSpace: `nowrap`, wordBreak: `normal` }, children: e.ip || `–` }),
						(0, C.jsx)(`td`, { style: { whiteSpace: `nowrap`, wordBreak: `normal` }, children: e.os || `–` }),
						(0, C.jsx)(`td`, { style: { whiteSpace: `nowrap`, wordBreak: `normal` }, children: new Date(e.created_at * 1e3).toLocaleDateString(`de-DE`) }),
						(0, C.jsx)(`td`, {
							className: `actions`,
							children: e.role !== `sysadmin` && (0, C.jsxs)(C.Fragment, { children: [(0, C.jsx)(`button`, {
								disabled: a,
								onClick: () => void c(() => ae(e.id, !e.banned)),
								children: e.banned ? `Entsperren` : `Sperren`
							}), (0, C.jsx)(`button`, {
								disabled: a,
								className: `danger`,
								onClick: () => {
									window.confirm(`Konto „${e.username}“ endgültig löschen?`) && c(() => oe(e.id));
								},
								children: `Löschen`
							})] })
						})
					]
				}, e.id)) })] })
			})] })
		]
	});
}
var pe = () => typeof document < `u` && !!document.fullscreenEnabled;
// Zwei Vollbild-Arten: [4:3] behält die Bildform (Ränder bleiben frei), [16:9] füllt den ganzen Bildschirm
var kFsMode = `fit`;
function me({ compact: e = !1 }) {
	let [t, n] = (0, l.useState)(() => typeof document < `u` && !!document.fullscreenElement), [r, i] = (0, l.useState)(kFsMode);
	if ((0, l.useEffect)(() => {
		let e = () => n(!!document.fullscreenElement);
		return document.addEventListener(`fullscreenchange`, e), () => document.removeEventListener(`fullscreenchange`, e);
	}, []), !pe()) return null;
	let a = async (e) => {
		try {
			if (document.fullscreenElement && kFsMode === e) await document.exitFullscreen();
			else if (kFsMode = e, i(e), document.fullscreenElement) window.dispatchEvent(new Event(`resize`));
			else await document.documentElement.requestFullscreen({ navigationUI: `hide` });
		} catch {}
	}, o = (n, i) => (0, C.jsx)(`button`, {
		className: e ? `fullscreen compact` : `fullscreen`,
		style: { position: `static` },
		onClick: (e) => {
			a(n), e.currentTarget.blur();
		},
		onPointerDown: (e) => e.stopPropagation(),
		children: t && r === n ? `Vollbild beenden` : i
	}, n);
	return (0, C.jsxs)(`div`, {
		style: e ? { display: `flex`, gap: `6px` } : { position: `absolute`, right: `max(12px, env(safe-area-inset-right))`, bottom: `max(12px, env(safe-area-inset-bottom))`, zIndex: 5, display: `flex`, gap: `8px` },
		children: t && r === `fit` ? [o(`fill`, `Vollbild [16:9]`), o(`fit`, `Vollbild [4:3]`)] : [o(`fit`, `Vollbild [4:3]`), o(`fill`, `Vollbild [16:9]`)]
	});
}
var w = `Aevorin`;
var he = `Mirendal`;
var ge = `aevorin-save-v2`;
function _e() {
	return {
		v: 2,
		map: `heldenhaus`,
		x: 32,
		y: 40,
		dir: `down`,
		step: 0,
		hp: 6,
		maxHp: 6,
		shells: 0,
		fragments: 0,
		items: {
			sword: !1,
			pendant: !1,
			key: !1,
			planks: !1,
			woodkey: !1,
			seed: !1,
			light: !1
		},
		talked: [],
		inspected: [],
		clues: [],
		flags: {},
		vars: {}
	};
}
function ve() {
	try {
		return localStorage.getItem(ge) !== null;
	} catch {
		return !1;
	}
}
function ye() {
	try {
		let e = localStorage.getItem(ge);
		if (!e) return null;
		let t = JSON.parse(e);
		return t.v === 2 ? {
			..._e(),
			...t
		} : null;
	} catch {
		return null;
	}
}
var be = `aevorin-achievements`;
function xe() {
	try {
		return JSON.parse(localStorage.getItem(be) ?? `{}`);
	} catch {
		return {};
	}
}
function Se(e) {
	try {
		e ? localStorage.setItem(be, JSON.stringify(Object.fromEntries([
			`fragments`,
			`light`,
			`truth`,
			`endingA`,
			`endingB`,
			`complete`
		].map((e) => [e, !0])))) : localStorage.removeItem(be);
	} catch {}
}
function Ce(e) {
	try {
		let t = xe();
		if (t[e]) return;
		t[e] = !0, localStorage.setItem(be, JSON.stringify(t));
	} catch {}
}
// Admin: Gegenstände und Achievements einzeln verwalten
var kItemNames = [
	[`sword`, `Altes Schwert`],
	[`pendant`, `Anhänger`],
	[`key`, `Alter Schlüssel`],
	[`planks`, `Bretter`],
	[`woodkey`, `Kleiner Holzschlüssel`],
	[`seed`, `Erinnerungs-Samen`],
	[`light`, `Licht der Wahrheit`],
	[`hstone`, `Hüterstein`]
];
var kAchKeys = [
	[`fragments`],
	[`light`],
	[`truth`],
	[`endingA`, `endingB`],
	[`complete`]
];
var kAdminSubBack = {
	adminItems: 2,
	adminAch: 3,
	adminAchReset: 4
};
// Setzt ein Achievement (i) oder alle (i < 0). Danach zählen nur noch gespeicherte Achievements.
function kAchSet(e, t, n) {
	let r = xe();
	r._reset || e.achievements().forEach((e, t) => {
		for (let n of kAchKeys[t]) r[n] = !!r[n] || e.done;
	}), r._reset = !0;
	for (let e of t < 0 ? kAchKeys.flat() : kAchKeys[t]) r[e] = n;
	try {
		localStorage.setItem(be, JSON.stringify(r));
	} catch {}
}
function we(e) {
	try {
		localStorage.setItem(ge, JSON.stringify(e));
	} catch {}
}
var T = (...e) => Object.fromEntries(e.map((e) => [e, !0]));
var E = T(`pendantLit`, `lumaJoined`, `chapter1Done`, `gateOpen`, `doorOpen`, `trialOpen`, `orderSolved`, `blocksSolved`, `cleared_boss`, `frag1`, `cliffsVisited`);
var D = {
	...E,
	...T(`chapter2Done`, `seed`, `guardianPassed`, `signs3`, `cleared_maze`, `voicesDone`, `hatchOpen`, `klangSolved`)
};
var Te = {
	...D,
	...T(`chapter3Done`, `mtGate`, `archiveOpen`, `chamberOpen`)
};
var Ee = {
	...Te,
	...T(`chapter4Done`, `fogClear`, `towerGate`, `towerVisited`, `towerDoor`, `sealsDone`, `stairs`, `mirrorsDone`, `machineSeal`, `summitOpen`, `frag4`, `bridgeHint`)
};
var De = [
	`sword`,
	`pendant`,
	`key`
];
var O = [
	...De,
	`woodkey`,
	`seed`
];
var Oe = [
	[
		{
			map: `heldenhaus`,
			x: 2,
			y: 3,
			dir: `down`,
			step: 0,
			fragments: 0,
			items: [],
			flags: {}
		},
		{
			map: `dorf`,
			x: 21,
			y: 9,
			step: 5,
			fragments: 0,
			items: De,
			flags: {}
		},
		{
			map: `kammer`,
			x: 7,
			y: 9,
			step: 10,
			fragments: 0,
			items: De,
			flags: T(`pendantLit`, `doorOpen`, `gateOpen`, `cliffsVisited`)
		},
		{
			map: `pruefung`,
			x: 7,
			y: 19,
			step: 12,
			fragments: 0,
			items: De,
			flags: T(`pendantLit`, `doorOpen`, `gateOpen`, `cliffsVisited`, `lumaJoined`, `trialOpen`)
		},
		{
			map: `kammer`,
			x: 7,
			y: 9,
			dir: `down`,
			step: 16,
			fragments: 1,
			items: De,
			flags: T(`pendantLit`, `doorOpen`, `gateOpen`, `cliffsVisited`, `lumaJoined`, `trialOpen`, `orderSolved`, `blocksSolved`, `cleared_boss`, `frag1`)
		}
	],
	[
		{
			map: `dorf`,
			x: 1,
			y: 18,
			dir: `left`,
			step: 19,
			fragments: 1,
			items: De,
			flags: E
		},
		{
			map: `fluesterwald`,
			x: 17,
			y: 32,
			step: 25,
			fragments: 1,
			items: De,
			flags: {
				...E,
				...T(`guardianPassed`)
			}
		},
		{
			map: `namenlos`,
			x: 15,
			y: 22,
			step: 28,
			fragments: 1,
			items: De,
			flags: {
				...E,
				...T(`guardianPassed`, `signs3`, `cleared_maze`, `voicesDone`)
			}
		},
		{
			map: `tempel`,
			x: 11,
			y: 27,
			step: 30,
			fragments: 1,
			items: [...De, `woodkey`],
			flags: {
				...E,
				...T(`guardianPassed`, `signs3`, `cleared_maze`, `voicesDone`, `hatchOpen`)
			}
		},
		{
			map: `tempel`,
			x: 11,
			y: 10,
			step: 35,
			fragments: 1,
			items: [...De, `woodkey`],
			flags: {
				...E,
				...T(`guardianPassed`, `signs3`, `cleared_maze`, `voicesDone`, `hatchOpen`, `klangSolved`)
			}
		}
	],
	[
		{
			map: `bergpfad`,
			x: 16,
			y: 38,
			step: 36,
			fragments: 2,
			items: O,
			flags: D
		},
		{
			map: `hoehlen`,
			x: 18,
			y: 27,
			step: 41,
			fragments: 2,
			items: O,
			flags: {
				...D,
				...T(`mtGate`)
			}
		},
		{
			map: `archiv`,
			x: 11,
			y: 22,
			step: 45,
			fragments: 2,
			items: O,
			flags: {
				...D,
				...T(`mtGate`, `archiveOpen`)
			}
		},
		{
			map: `pruefkammer3`,
			x: 11,
			y: 30,
			step: 48,
			fragments: 2,
			items: O,
			flags: {
				...D,
				...T(`mtGate`, `archiveOpen`, `chamberOpen`)
			}
		},
		{
			map: `pruefkammer3`,
			x: 11,
			y: 11,
			step: 53,
			fragments: 2,
			items: O,
			flags: {
				...D,
				...T(`mtGate`, `archiveOpen`, `chamberOpen`)
			}
		}
	],
	[
		{
			map: `schattenland`,
			x: 16,
			y: 32,
			step: 54,
			fragments: 3,
			items: O,
			flags: Te
		},
		{
			map: `erinnerungspfad`,
			x: 15,
			y: 38,
			step: 57,
			fragments: 3,
			items: O,
			flags: {
				...Te,
				...T(`fogClear`)
			}
		},
		{
			map: `turm`,
			x: 13,
			y: 37,
			step: 63,
			fragments: 3,
			items: O,
			flags: {
				...Te,
				...T(`fogClear`, `towerGate`)
			}
		},
		{
			map: `turmspitze`,
			x: 11,
			y: 17,
			step: 68,
			fragments: 3,
			items: O,
			flags: {
				...Te,
				...T(`fogClear`, `towerGate`, `towerVisited`, `towerDoor`, `sealsDone`, `stairs`, `mirrorsDone`)
			}
		},
		{
			map: `turmgipfel`,
			x: 11,
			y: 10,
			step: 72,
			fragments: 3,
			items: O,
			flags: {
				...Te,
				...T(`fogClear`, `towerGate`, `towerVisited`, `towerDoor`, `sealsDone`, `stairs`, `mirrorsDone`, `machineSeal`, `summitOpen`)
			}
		}
	],
	[
		{
			map: `schlucht`,
			x: 12,
			y: 30,
			step: 74,
			fragments: 4,
			items: O,
			flags: Ee
		},
		{
			map: `erinnerungsmeer`,
			x: 16,
			y: 33,
			step: 77,
			fragments: 4,
			items: O,
			flags: {
				...Ee,
				...T(`originGate`)
			}
		},
		{
			map: `herz`,
			x: 11,
			y: 11,
			step: 79,
			fragments: 4,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`)
			}
		},
		{
			map: `herz`,
			x: 11,
			y: 11,
			step: 83,
			fragments: 4,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`)
			}
		},
		{
			map: `entscheidung`,
			x: 11,
			y: 12,
			step: 85,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`)
			}
		}
	],
	[
		{
			map: `dorf`,
			x: 20,
			y: 27,
			dir: `down`,
			step: 87,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`)
			}
		},
		{
			map: `zwischenwelt`,
			x: 16,
			y: 27,
			step: 90,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`)
			}
		},
		{
			map: `zeitfluss`,
			x: 11,
			y: 27,
			step: 93,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`)
			}
		},
		{
			map: `seelenhalle`,
			x: 11,
			y: 10,
			step: 96,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`)
			}
		},
		{
			map: `zeichenkammer`,
			x: 11,
			y: 12,
			step: 98,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`)
			}
		}
	],
	[
		{
			map: `zeichenkammer`,
			x: 11,
			y: 12,
			step: 101,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`)
			}
		},
		{
			map: `elarion`,
			x: 20,
			y: 13,
			step: 104,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`)
			}
		},
		{
			map: `elarion`,
			x: 30,
			y: 26,
			step: 106,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`)
			}
		},
		{
			map: `elarion`,
			x: 20,
			y: 11,
			dir: `down`,
			step: 108,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`)
			}
		},
		{
			map: `turmkrone`,
			x: 11,
			y: 10,
			step: 112,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`)
			}
		}
	],
	[
		{
			map: `elarion`,
			x: 20,
			y: 11,
			dir: `down`,
			step: 113,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`)
			}
		},
		{
			map: `elarion`,
			x: 20,
			y: 14,
			step: 115,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`)
			}
		},
		{
			map: `elarion`,
			x: 8,
			y: 7,
			step: 116,
			fragments: 5,
			items: [...O, `light`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`)
			}
		},
		{
			map: `hueterhalle`,
			x: 11,
			y: 16,
			step: 118,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`)
			}
		},
		{
			map: `elarion`,
			x: 8,
			y: 6,
			dir: `down`,
			step: 121,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`)
			}
		}
	],
	[
		{
			map: `elarion`,
			x: 20,
			y: 13,
			dir: `up`,
			step: 123,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`, `k8MorvathSeen`, `cleared_k8final`, `k8Portal`, `chapter8Done`)
			}
		},
		{
			map: `vergangenheitshallen`,
			x: 11,
			y: 17,
			step: 126,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`, `k8MorvathSeen`, `cleared_k8final`, `k8Portal`, `chapter8Done`, `k9lost1`, `k9lost2`, `k9lost3`, `k9LostDone`)
			}
		},
		{
			map: `vergangenheitshallen`,
			x: 11,
			y: 4,
			step: 127,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`, `k8MorvathSeen`, `cleared_k8final`, `k8Portal`, `chapter8Done`, `k9lost1`, `k9lost2`, `k9lost3`, `k9LostDone`, `k9mirror1`, `k9mirror2`, `k9mirror3`)
			}
		},
		{
			map: `festung1`,
			x: 11,
			y: 18,
			step: 129,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`, `k8MorvathSeen`, `cleared_k8final`, `k8Portal`, `chapter8Done`, `k9lost1`, `k9lost2`, `k9lost3`, `k9LostDone`, `k9mirror1`, `k9mirror2`, `k9mirror3`, `k9VerratWave`, `cleared_k9verrat`, `k9FortOpen`)
			}
		},
		{
			map: `thronsaal`,
			x: 11,
			y: 9,
			step: 132,
			fragments: 5,
			items: [...O, `light`, `hstone`],
			flags: {
				...Ee,
				...T(`originGate`, `trialJoy`, `trialLoss`, `trialCourage`, `stairsUp`, `fragChamber`, `sym_2_8`, `sym_20_3`, `sym_6_3`, `darkOrb`, `frag5`, `fullLight`, `decisionOpen`, `chapter5Done`, `gameComplete`, `k6Shatter`, `k6Portal`, `k6obj1`, `k6obj2`, `k6obj3`, `k6free1`, `k6free2`, `k6free3`, `k6RiverOpen`, `k6TimeSolved`, `k6WardenDone`, `k6sym_3_4`, `k6sym_19_4`, `k6sym_5_10`, `k6sym_17_10`, `k6sym_11_7`, `k6DoorOpen`, `chapter6Done`, `k7talk_mirela`, `k7talk_kinder`, `k7talk_oswin`, `k7Met`, `k7statue1`, `k7statue2`, `k7statue3`, `k7statue4`, `k7HouseOpen`, `k7note1`, `k7note2`, `k7note3`, `k7NotesDone`, `k7TowerOpen`, `k7Trial1`, `k7T2Seen`, `cleared_k7w1`, `cleared_k7w2`, `cleared_k7w3`, `k7Trial2`, `k7T3Seen`, `k7KroneSeen`, `chapter7Done`, `k8mem1`, `k8mem2`, `k8mem3`, `cleared_k8r1`, `cleared_k8r2`, `cleared_k8r3`, `k8seal1`, `k8seal2`, `k8seal3`, `k8HallOpen`, `k8rec_4_10`, `k8rec_18_10`, `k8rec_4_15`, `k8DoorOpen`, `k8Bridge`, `k8MorvathSeen`, `cleared_k8final`, `k8Portal`, `chapter8Done`, `k9lost1`, `k9lost2`, `k9lost3`, `k9LostDone`, `k9mirror1`, `k9mirror2`, `k9mirror3`, `k9VerratWave`, `cleared_k9verrat`, `k9FortOpen`, `k9Trial1`, `k9T2Seen`, `cleared_k9l1`, `cleared_k9l2`, `k9LumaWaves`, `k9spark1`, `k9spark2`, `k9spark3`, `k9Trial2`, `k9T3Seen`, `k9plate1`, `k9plate2`, `k9plate3`, `k9Trial3`)
			}
		}
	]
];
function k(e, t) {
	let n = Oe[e - 1][t - 1], r = _e();
	r.map = n.map, r.x = n.x * 16, r.y = n.y * 16 - 8, r.dir = n.dir ?? `up`, r.step = n.step, r.fragments = n.fragments;
	for (let e of n.items) r.items[e] = !0;
	return r.flags = { ...n.flags }, r;
}
var ke = (e, t) => Array(t).fill(e);
var Ae = {
	title: {
		bpm: 72,
		voices: [
			{
				wave: `triangle`,
				vol: .24,
				bars: [
					`E5 - - - D5 C5 B4 -`,
					`A4 - - - - - E4 -`,
					`F4 - A4 - C5 - B4 A4`,
					`G#4 - - - - - - .`,
					`E5 - - - D5 C5 B4 -`,
					`A4 - - - C5 - E5 -`,
					`F5 - E5 - D5 - C5 B4`,
					`A4 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .05,
				bars: [
					...ke(`A3 C4 E4 C4 A3 C4 E4 C4`, 2),
					`F3 A3 C4 A3 F3 A3 C4 A3`,
					`E3 G#3 B3 G#3 E3 G#3 B3 G#3`,
					...ke(`A3 C4 E4 C4 A3 C4 E4 C4`, 2),
					`D3 F3 A3 F3 D3 F3 A3 F3`,
					`E3 G#3 B3 G#3 E3 G#3 B3 G#3`
				]
			},
			{
				wave: `triangle`,
				vol: .2,
				bars: [
					`A2 - - - - - - -`,
					`A2 - - - - - - -`,
					`F2 - - - - - - -`,
					`E2 - - - - - - -`,
					`A2 - - - - - - -`,
					`A2 - - - - - - -`,
					`D2 - - - - - - -`,
					`E2 - - - - - - -`
				]
			}
		]
	},
	village: {
		bpm: 108,
		voices: [{
			wave: `pulse`,
			vol: .09,
			bars: [
				`D5 - A4 - F#4 - A4 B4`,
				`A4 - - - F#4 - E4 -`,
				`G4 - B4 - D5 - C#5 B4`,
				`A4 - - - - - - .`,
				`D5 - A4 - F#4 - A4 B4`,
				`A4 - - - D5 - E5 -`,
				`F#5 - E5 - D5 - C#5 E5`,
				`D5 - - - - - - .`,
				`B4 - - C#5 D5 - B4 -`,
				`A4 - F#4 - D4 - - .`,
				`G4 - - A4 B4 - G4 -`,
				`F#4 - A4 - E4 - - .`,
				`B4 - - C#5 D5 - E5 -`,
				`F#5 - D5 - A4 - B4 -`,
				`G4 - E4 - C#5 - - -`,
				`D5 - - - - - - .`
			]
		}, {
			wave: `triangle`,
			vol: .18,
			bars: [
				`D3 - A2 - D3 - A2 -`,
				`D3 - A2 - D3 - A2 -`,
				`G2 - D3 - G2 - D3 -`,
				`A2 - E3 - A2 - C#3 -`,
				`D3 - A2 - D3 - A2 -`,
				`B2 - F#3 - B2 - F#3 -`,
				`G2 - D3 - A2 - E3 -`,
				`D3 - A2 - D3 - - .`,
				`B2 - F#3 - B2 - F#3 -`,
				`F#2 - C#3 - F#2 - C#3 -`,
				`G2 - D3 - G2 - D3 -`,
				`D3 - A2 - A2 - C#3 -`,
				`G2 - D3 - G2 - D3 -`,
				`D3 - A2 - B2 - F#3 -`,
				`E3 - B2 - A2 - E3 -`,
				`D3 - A2 - D3 - - .`
			]
		}]
	},
	house: {
		bpm: 84,
		voices: [{
			wave: `triangle`,
			vol: .18,
			bars: [
				`C5 - A4 - F4 - G4 A4`,
				`G4 - - - - - - .`,
				`A4 - F4 - D4 - E4 F4`,
				`C4 - - - - - - .`,
				`C5 - A4 - F4 - G4 A4`,
				`Bb4 - - - A4 - G4 -`,
				`A4 - G4 - E4 - G4 -`,
				`F4 - - - - - - .`
			]
		}, {
			wave: `sine`,
			vol: .14,
			bars: [
				`F2 - - - C3 - - -`,
				`C3 - - - G2 - - -`,
				`D3 - - - A2 - - -`,
				`C3 - - - - - - -`,
				`F2 - - - C3 - - -`,
				`Bb2 - - - F2 - - -`,
				`C3 - - - C3 - - -`,
				`F2 - - - - - - -`
			]
		}]
	},
	cliffs: {
		bpm: 96,
		voices: [
			{
				wave: `pulse`,
				vol: .08,
				bars: [
					`E5 - - D5 B4 - A4 -`,
					`B4 - - - G4 - - .`,
					`A4 - - B4 C#5 - E5 -`,
					`D5 - - - B4 - - .`,
					`E5 - - D5 B4 - A4 -`,
					`G4 - A4 - B4 - D5 -`,
					`C#5 - B4 - A4 - F#4 -`,
					`E4 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .03,
				bars: [
					...ke(`E4 G4 B4 G4 E4 G4 B4 G4`, 2),
					`A3 C#4 E4 C#4 A3 C#4 E4 C#4`,
					`B3 D4 F#4 D4 B3 D4 F#4 D4`,
					`E4 G4 B4 G4 E4 G4 B4 G4`,
					`G3 B3 D4 B3 G3 B3 D4 B3`,
					`A3 C#4 E4 C#4 A3 C#4 E4 C#4`,
					`E4 G4 B4 G4 E4 G4 B4 G4`
				]
			},
			{
				wave: `triangle`,
				vol: .18,
				bars: [
					`E2 - B2 - E3 - B2 -`,
					`E2 - B2 - E3 - B2 -`,
					`A2 - E3 - A2 - E3 -`,
					`B2 - F#3 - B2 - F#3 -`,
					`E2 - B2 - E3 - B2 -`,
					`G2 - D3 - G2 - D3 -`,
					`A2 - E3 - A2 - C#3 -`,
					`E2 - B2 - E2 - - .`
				]
			}
		]
	},
	chamber: {
		bpm: 60,
		voices: [
			{
				wave: `triangle`,
				vol: .13,
				bars: [
					`B5 - - - F#5 - - -`,
					`G5 - - - - - - .`,
					`E5 - - - B4 - - -`,
					`D5 - - - - - - .`,
					`B5 - - - A5 - G5 -`,
					`F#5 - - - - - - .`,
					`E5 - G5 - B5 - - -`,
					`A5 - - - - - - .`
				]
			},
			{
				wave: `sine`,
				vol: .1,
				bars: [
					`E3 - - - - - - -`,
					`C3 - - - - - - -`,
					`A2 - - - - - - -`,
					`B2 - - - - - - -`,
					`E3 - - - - - - -`,
					`D3 - - - - - - -`,
					`C3 - - - - - - -`,
					`B2 - - - - - - -`
				]
			},
			{
				wave: `sine`,
				vol: .07,
				bars: [
					`B3 - - - - - - -`,
					`G3 - - - - - - -`,
					`E3 - - - - - - -`,
					`F#3 - - - - - - -`,
					`B3 - - - - - - -`,
					`A3 - - - - - - -`,
					`G3 - - - - - - -`,
					`F#3 - - - - - - -`
				]
			}
		]
	},
	trial: {
		bpm: 112,
		voices: [{
			wave: `pulse`,
			vol: .07,
			bars: [
				`D5 - . D5 F5 - E5 -`,
				`D5 - . A4 C5 - A4 -`,
				`Bb4 - . Bb4 D5 - C5 -`,
				`A4 - - - G#4 - A4 -`,
				`D5 - . D5 F5 - G5 -`,
				`A5 - . G5 F5 - E5 -`,
				`F5 - E5 - D5 - C#5 -`,
				`D5 - - - - - - .`
			]
		}, {
			wave: `triangle`,
			vol: .18,
			bars: [
				`D2 D3 D2 D3 D2 D3 D2 D3`,
				`D2 D3 D2 D3 F2 F3 F2 F3`,
				`Bb1 Bb2 Bb1 Bb2 Bb1 Bb2 Bb1 Bb2`,
				`A1 A2 A1 A2 A1 A2 A1 A2`,
				`D2 D3 D2 D3 D2 D3 D2 D3`,
				`F2 F3 F2 F3 C2 C3 C2 C3`,
				`Bb1 Bb2 Bb1 Bb2 A1 A2 A1 A2`,
				`D2 D3 D2 D3 D2 - - .`
			]
		}]
	},
	forest: {
		bpm: 90,
		voices: [
			{
				wave: `pulse`,
				vol: .07,
				bars: [
					`A4 - C5 - E5 - D5 C5`,
					`B4 - - - G4 - - .`,
					`A4 - C5 - E5 - G5 E5`,
					`D5 - - - - - - .`,
					`F5 - E5 - D5 - C5 -`,
					`B4 - C5 - D5 - E5 -`,
					`C5 - B4 - A4 - G#4 -`,
					`A4 - - - - - - .`
				]
			},
			{
				wave: `triangle`,
				vol: .05,
				bars: [
					`A3 C4 E4 C4 A3 C4 E4 C4`,
					`G3 B3 D4 B3 G3 B3 D4 B3`,
					`A3 C4 E4 C4 A3 C4 E4 C4`,
					`D3 F3 A3 F3 D3 F3 A3 F3`,
					`F3 A3 C4 A3 F3 A3 C4 A3`,
					`G3 B3 D4 B3 G3 B3 D4 B3`,
					`E3 G#3 B3 G#3 E3 G#3 B3 G#3`,
					`A3 C4 E4 C4 A3 - - .`
				]
			},
			{
				wave: `triangle`,
				vol: .16,
				bars: [
					`A2 - - - E2 - - -`,
					`G2 - - - D2 - - -`,
					`A2 - - - E2 - - -`,
					`D2 - - - A2 - - -`,
					`F2 - - - C3 - - -`,
					`G2 - - - D3 - - -`,
					`E2 - - - B2 - - -`,
					`A2 - - - - - - .`
				]
			}
		]
	},
	nameless: {
		bpm: 66,
		voices: [{
			wave: `triangle`,
			vol: .13,
			bars: [
				`E5 - . G5 - . A5 -`,
				`G5 - - - E5 - - .`,
				`D5 - . F5 - . G5 -`,
				`E5 - - - - - - .`,
				`C5 - . E5 - . A5 -`,
				`B5 - - - G5 - - .`,
				`A5 - G5 - E5 - D5 -`,
				`E5 - - - - - - .`
			]
		}, {
			wave: `sine`,
			vol: .1,
			bars: [
				`A2 - - - - - - -`,
				`E2 - - - - - - -`,
				`D2 - - - - - - -`,
				`A2 - - - - - - -`,
				`F2 - - - - - - -`,
				`G2 - - - - - - -`,
				`D2 - - - E2 - - -`,
				`A2 - - - - - - -`
			]
		}]
	},
	temple: {
		bpm: 70,
		voices: [{
			wave: `triangle`,
			vol: .12,
			bars: [
				`D5 - - A5 - - F5 -`,
				`E5 - - - - - - .`,
				`C5 - - G5 - - E5 -`,
				`D5 - - - - - - .`,
				`Bb4 - - F5 - - D5 -`,
				`C5 - - - A4 - - .`,
				`D5 - E5 - F5 - A5 -`,
				`D5 - - - - - - .`
			]
		}, {
			wave: `sine`,
			vol: .12,
			bars: [
				`D2 - - - - - - -`,
				`A1 - - - - - - -`,
				`C2 - - - - - - -`,
				`G1 - - - - - - -`,
				`Bb1 - - - - - - -`,
				`F1 - - - - - - -`,
				`G1 - - - A1 - - -`,
				`D2 - - - - - - -`
			]
		}]
	},
	boss: {
		bpm: 148,
		voices: [
			{
				wave: `pulse`,
				vol: .07,
				bars: [
					`E5 - E5 D5 E5 - G5 -`,
					`F#5 - E5 - D5 - B4 -`,
					`C5 - C5 B4 C5 - E5 -`,
					`D5 - C5 - B4 - - -`,
					`E5 - E5 D5 E5 - A5 -`,
					`G5 - F#5 - E5 - D5 -`,
					`C5 - D5 - E5 - F#5 -`,
					`E5 - - - B4 - - -`
				]
			},
			{
				wave: `square`,
				vol: .035,
				bars: [
					`E2 E3 E2 E3 E2 E3 E2 E3`,
					`D2 D3 D2 D3 D2 D3 D2 D3`,
					`C2 C3 C2 C3 C2 C3 C2 C3`,
					`B1 B2 B1 B2 B1 B2 B1 B2`,
					`E2 E3 E2 E3 E2 E3 E2 E3`,
					`D2 D3 D2 D3 D2 D3 D2 D3`,
					`C2 C3 C2 C3 D2 D3 D2 D3`,
					`E2 E3 E2 E3 B1 B2 B1 B2`
				]
			},
			{
				wave: `triangle`,
				vol: .16,
				bars: ke(`E2 . E2 . E2 . E2 .`, 8)
			}
		]
	},
	mountain: {
		bpm: 76,
		voices: [
			{
				wave: `triangle`,
				vol: .14,
				bars: [
					`G4 - - A4 B4 - D5 -`,
					`C5 - - - B4 - - .`,
					`A4 - - B4 C5 - E5 -`,
					`D5 - - - - - - .`,
					`G4 - - A4 B4 - D5 -`,
					`E5 - - D5 C5 - B4 -`,
					`A4 - G4 - F#4 - A4 -`,
					`G4 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .03,
				bars: [
					...ke(`G3 B3 D4 B3 G3 B3 D4 B3`, 2),
					...ke(`A3 C4 E4 C4 A3 C4 E4 C4`, 2),
					`G3 B3 D4 B3 G3 B3 D4 B3`,
					`C4 E4 G4 E4 C4 E4 G4 E4`,
					`D4 F#4 A4 F#4 D4 F#4 A4 F#4`,
					`G3 B3 D4 B3 G3 - - .`
				]
			},
			{
				wave: `sine`,
				vol: .14,
				bars: [
					`G2 - - - - - - -`,
					`C3 - - - - - - -`,
					`A2 - - - - - - -`,
					`D3 - - - - - - -`,
					`G2 - - - - - - -`,
					`C3 - - - - - - -`,
					`D3 - - - - - - -`,
					`G2 - - - - - - -`
				]
			}
		]
	},
	caves: {
		bpm: 62,
		voices: [
			{
				wave: `sine`,
				vol: .13,
				bars: [
					`B4 - - - . . F#5 -`,
					`. . E5 - - - . .`,
					`D5 - - - . . A4 -`,
					`. . B4 - - - . .`
				]
			},
			{
				wave: `triangle`,
				vol: .05,
				bars: [
					`. . . . B5 - . .`,
					`. . . . . . G5 -`,
					`. . . . F#5 - . .`,
					`. . . . . . D5 -`
				]
			},
			{
				wave: `sine`,
				vol: .12,
				bars: [
					`B1 - - - - - - -`,
					`G1 - - - - - - -`,
					`D2 - - - - - - -`,
					`F#1 - - - - - - -`
				]
			}
		]
	},
	archive: {
		bpm: 72,
		voices: [
			{
				wave: `triangle`,
				vol: .12,
				bars: [
					`E5 - G5 - B5 - A5 G5`,
					`F#5 - - - D5 - - .`,
					`C5 - E5 - G5 - F#5 E5`,
					`D#5 - - - B4 - - .`,
					`E5 - G5 - B5 - C6 B5`,
					`A5 - - - F#5 - - .`,
					`G5 - F#5 - E5 - D#5 -`,
					`E5 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .025,
				bars: [
					...ke(`E3 B3 E4 B3 E3 B3 E4 B3`, 2),
					...ke(`C3 G3 C4 G3 C3 G3 C4 G3`, 2),
					`E3 B3 E4 B3 E3 B3 E4 B3`,
					`D3 A3 D4 A3 D3 A3 D4 A3`,
					`C3 G3 C4 G3 B2 F#3 B3 F#3`,
					`E3 B3 E4 B3 E3 - - .`
				]
			},
			{
				wave: `sine`,
				vol: .12,
				bars: [
					`E2 - - - - - - -`,
					`B1 - - - - - - -`,
					`C2 - - - - - - -`,
					`B1 - - - - - - -`,
					`E2 - - - - - - -`,
					`D2 - - - - - - -`,
					`C2 - - - B1 - - -`,
					`E2 - - - - - - -`
				]
			}
		]
	},
	shadow: {
		bpm: 60,
		voices: [
			{
				wave: `triangle`,
				vol: .11,
				bars: [
					`C5 - - - Eb5 - D5 -`,
					`C5 - - - - - G4 .`,
					`Ab4 - - - C5 - Bb4 -`,
					`G4 - - - - - - .`
				]
			},
			{
				wave: `sine`,
				vol: .15,
				bars: [
					`C2 - - - - - - -`,
					`G1 - - - - - - -`,
					`Ab1 - - - - - - -`,
					`G1 - - - - - - -`
				]
			},
			{
				wave: `pulse`,
				vol: .02,
				bars: [
					`. C4 . Eb4 . G4 . Eb4`,
					`. B3 . D4 . G4 . D4`,
					`. C4 . Eb4 . Ab4 . Eb4`,
					`. B3 . D4 . G4 . .`
				]
			}
		]
	},
	memory: {
		bpm: 66,
		voices: [{
			wave: `triangle`,
			vol: .14,
			bars: [
				`A5 - E5 - C#5 - E5 -`,
				`F#5 - - - E5 - - .`,
				`D5 - C#5 - B4 - C#5 -`,
				`A4 - - - - - - .`,
				`A5 - E5 - C#5 - E5 -`,
				`F#5 - G#5 - A5 - - .`,
				`B5 - A5 - G#5 - E5 -`,
				`A5 - - - - - - .`
			]
		}, {
			wave: `sine`,
			vol: .12,
			bars: [
				`A2 - - - - - - -`,
				`D3 - - - - - - -`,
				`B2 - - - - - - -`,
				`E2 - - - - - - -`,
				`A2 - - - - - - -`,
				`D3 - - - - - - -`,
				`E3 - - - - - - -`,
				`A2 - - - - - - -`
			]
		}]
	},
	tower: {
		bpm: 84,
		voices: [{
			wave: `pulse`,
			vol: .06,
			bars: [
				`D5 - F5 - A5 - G#5 -`,
				`A5 - - - F5 - - .`,
				`E5 - G5 - Bb5 - A5 -`,
				`A5 - - - E5 - - .`,
				`D5 - F5 - A5 - D6 -`,
				`C#6 - - - A5 - - .`,
				`Bb5 - A5 - G5 - E5 -`,
				`D5 - - - - - - .`
			]
		}, {
			wave: `triangle`,
			vol: .16,
			bars: [
				...ke(`D2 . D3 . D2 . D3 .`, 2),
				...ke(`C#2 . C#3 . C#2 . C#3 .`, 2),
				`D2 . D3 . D2 . D3 .`,
				`A1 . A2 . A1 . A2 .`,
				`Bb1 . Bb2 . A1 . A2 .`,
				`D2 . D3 . D2 - - .`
			]
		}]
	},
	fog: {
		bpm: 64,
		voices: [
			{
				wave: `triangle`,
				vol: .12,
				bars: [
					`E5 - - - F5 - - -`,
					`E5 - - - - - - .`,
					`C5 - - - B4 - - -`,
					`Bb4 - - - - - - .`
				]
			},
			{
				wave: `sine`,
				vol: .16,
				bars: [
					`E2 - - - - - - -`,
					`F2 - - - - - - -`,
					`E2 - - - - - - -`,
					`Bb1 - - - - - - -`
				]
			},
			{
				wave: `pulse`,
				vol: .025,
				bars: [
					`. . E3 . . . F3 .`,
					`. . E3 . . . . .`,
					`. . C3 . . . B2 .`,
					`. . Bb2 . . . . .`
				]
			}
		]
	},
	dream: {
		bpm: 58,
		voices: [
			{
				wave: `triangle`,
				vol: .12,
				bars: [
					`F#5 - - - A5 - - -`,
					`G#5 - E5 - - - - .`,
					`D5 - - - F#5 - - -`,
					`E5 - - - - - - .`,
					`F#5 - - - A5 - C#6 -`,
					`B5 - - - G#5 - - .`,
					`A5 - G#5 - F#5 - E5 -`,
					`F#5 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .018,
				bars: [
					`D4 A4 F#5 A4 D4 A4 F#5 A4`,
					`E4 B4 G#5 B4 E4 B4 G#5 B4`,
					`B3 F#4 D5 F#4 B3 F#4 D5 F#4`,
					`A3 E4 C#5 E4 A3 E4 C#5 E4`,
					`D4 A4 F#5 A4 D4 A4 F#5 A4`,
					`E4 B4 G#5 B4 E4 B4 G#5 B4`,
					`C#4 G#4 E5 G#4 C#4 G#4 E5 G#4`,
					`D4 A4 F#5 A4 D4 - - .`
				]
			},
			{
				wave: `sine`,
				vol: .12,
				bars: [
					`D2 - - - - - - -`,
					`E2 - - - - - - -`,
					`B1 - - - - - - -`,
					`A1 - - - - - - -`,
					`D2 - - - - - - -`,
					`E2 - - - - - - -`,
					`C#2 - - - - - - -`,
					`D2 - - - - - - -`
				]
			}
		]
	},
	finale: {
		bpm: 66,
		voices: [
			{
				wave: `triangle`,
				vol: .13,
				bars: [
					`E5 - - - D5 - C5 -`,
					`G5 - - - - - E5 .`,
					`F5 - - - E5 - D5 -`,
					`D5 - - - - - - .`,
					`E5 - - - D5 - C5 -`,
					`A5 - - - G5 - E5 -`,
					`F5 - E5 - D5 - B4 -`,
					`C5 - - - - - - .`
				]
			},
			{
				wave: `pulse`,
				vol: .022,
				bars: [
					`A3 C4 E4 C4 A3 C4 E4 C4`,
					`C4 E4 G4 E4 C4 E4 G4 E4`,
					`F3 A3 C4 A3 F3 A3 C4 A3`,
					`G3 B3 D4 B3 G3 B3 D4 B3`,
					`A3 C4 E4 C4 A3 C4 E4 C4`,
					`F3 A3 C4 A3 F3 A3 C4 A3`,
					`D3 F3 A3 F3 G3 B3 D4 B3`,
					`C4 E4 G4 E4 C4 - - .`
				]
			},
			{
				wave: `sine`,
				vol: .13,
				bars: [
					`A1 - - - - - - -`,
					`C2 - - - - - - -`,
					`F1 - - - - - - -`,
					`G1 - - - - - - -`,
					`A1 - - - - - - -`,
					`F1 - - - - - - -`,
					`D2 - - - G1 - - -`,
					`C2 - - - - - - -`
				]
			}
		]
	},
	lastboss: {
		bpm: 132,
		voices: [
			{
				wave: `pulse`,
				vol: .055,
				bars: [
					`D5 - D5 F5 E5 - D5 C5`,
					`D5 - - - A4 - - .`,
					`Bb4 - Bb4 D5 C5 - Bb4 A4`,
					`A4 - - - E5 - - .`,
					`D5 - D5 F5 G5 - F5 E5`,
					`F5 - - - D5 - - .`,
					`Bb4 - C5 - D5 - E5 -`,
					`D5 - - - - - - .`
				]
			},
			{
				wave: `triangle`,
				vol: .16,
				bars: [
					...ke(`D2 D2 D3 D2 D2 D2 D3 D2`, 2),
					`Bb1 Bb1 Bb2 Bb1 Bb1 Bb1 Bb2 Bb1`,
					`A1 A1 A2 A1 A1 A1 A2 A1`,
					`D2 D2 D3 D2 D2 D2 D3 D2`,
					`F1 F1 F2 F1 F1 F1 F2 F1`,
					`G1 G1 G2 G1 A1 A1 A2 A1`,
					`D2 D2 D3 D2 D2 - - .`
				]
			},
			{
				wave: `sine`,
				vol: .05,
				bars: [
					`. . A5 . . . A5 .`,
					`. . F5 . . . F5 .`,
					`. . F5 . . . F5 .`,
					`. . E5 . . . C#5 .`,
					`. . A5 . . . A5 .`,
					`. . A5 . . . A5 .`,
					`. . G5 . . . E5 .`,
					`. . F5 . . . . .`
				]
			}
		]
	}
};
var je = {
	C: 0,
	D: 2,
	E: 4,
	F: 5,
	G: 7,
	A: 9,
	B: 11
};
function Me(e) {
	let t = /^([A-G])([#b]?)(\d)$/.exec(e);
	return t ? 440 * 2 ** ((je[t[1]] + (t[2] === `#` ? 1 : t[2] === `b` ? -1 : 0) + (Number(t[3]) + 1) * 12 - 69) / 12) : 0;
}
function Ne(e) {
	let t = e.voices.map((e) => {
		let t = e.bars.join(` `).split(/\s+/).filter(Boolean);
		return {
			def: e,
			events: t.map((e, n) => {
				if (e === `-` || e === `.`) return null;
				let r = 1;
				for (; t[n + r] === `-`;) r++;
				return {
					f: Me(e),
					len: r
				};
			})
		};
	});
	return {
		stepDur: 60 / e.bpm / 2,
		len: Math.max(...t.map((e) => e.events.length)),
		voices: t
	};
}
var Pe = `aevorin-sound`;
var Fe = {
	master: 8,
	sfx: 9,
	ambience: 6,
	music: 7
};
var Ie = {
	master: 1,
	sfx: .9,
	ambience: 1,
	music: .7
};
var Le = {
	dorf: `sea`,
	klippen: `sea`,
	heldenhaus: `fire`,
	huette_a: `fire`,
	huette_b: `fire`,
	huette_c: `fire`,
	kammer: `cave`,
	pruefung: `cave`,
	waldweg: `forest`,
	fluesterwald: `forest`,
	namenlos: `forest`,
	tempel: `cave`,
	bergpfad: `wind`,
	hoehlen: `cave`,
	archiv: `cave`,
	pruefkammer3: `cave`,
	schattenland: `wind`,
	erinnerungspfad: `dream`,
	turm: `wind`,
	turmspitze: `wind`,
	turmgipfel: `wind`,
	schlucht: `wind`,
	erinnerungsmeer: `dream`,
	herz: `dream`,
	entscheidung: `dream`,
	heiligtum: `dream`,
	zwischenwelt: `dream`,
	zeitfluss: `cave`,
	seelenhalle: `wind`,
	zeichenkammer: `dream`,
	elarion: `dream`,
	forscherhaus: `fire`,
	erinnerungsturm1: `cave`,
	erinnerungsturm2: `cave`,
	erinnerungsturm3: `cave`,
	turmkrone: `wind`,
	hueterhalle: `cave`,
	schattenreich: `wind`,
	vergangenheitshallen: `cave`,
	festung1: `cave`,
	festung2: `cave`,
	festung3: `cave`,
	thronsaal: `cave`
};
function Re(e) {
	return Le[e] ?? `none`;
}
var ze = class {
	ctx = null;
	master;
	musicBus;
	sfxBus;
	ambBus;
	ambNoise;
	ambKind = `none`;
	ambNodes = [];
	ambGain = null;
	vol = { ...Fe };
	pulse;
	noise;
	track = null;
	trackName = ``;
	step = 0;
	next = 0;
	timer = 0;
	muted = !1;
	constructor() {
		try {
			this.muted = localStorage.getItem(`aevorin-muted`) === `1`;
			let e = JSON.parse(localStorage.getItem(Pe) ?? `{}`);
			for (let t of Object.keys(Fe)) {
				let n = e[t];
				typeof n == `number` && (this.vol[t] = Math.max(0, Math.min(10, Math.round(n))));
			}
		} catch {}
	}
	unlock() {
		if (this.ctx) {
			this.ctx.state === `suspended` && this.ctx.resume();
			return;
		}
		let e = window.AudioContext ?? window.webkitAudioContext;
		if (!e) return;
		let t = new e();
		this.ctx = t, this.master = t.createGain(), this.master.connect(t.destination), this.musicBus = t.createGain(), this.musicBus.connect(this.master), this.sfxBus = t.createGain(), this.sfxBus.connect(this.master), this.ambBus = t.createGain(), this.ambBus.connect(this.master), this.applyVolumes(!0);
		let n = new Float32Array(32), r = new Float32Array(32);
		for (let e = 1; e < 32; e++) r[e] = 2 / (e * Math.PI) * Math.sin(e * Math.PI * .25);
		this.pulse = t.createPeriodicWave(n, r), this.noise = t.createBuffer(1, t.sampleRate * .5, t.sampleRate);
		let i = this.noise.getChannelData(0);
		for (let e = 0; e < i.length; e++) i[e] = Math.random() * 2 - 1;
		this.ambNoise = t.createBuffer(1, t.sampleRate * 4, t.sampleRate);
		let a = this.ambNoise.getChannelData(0), o = 0;
		for (let e = 0; e < a.length; e++) o = (o + .04 * (Math.random() * 2 - 1)) / 1.04, a[e] = o * 3.5;
		this.timer = window.setInterval(() => this.tick(), 25);
		let s = this.trackName;
		this.trackName = ``, s && this.music(s);
		let c = this.ambKind;
		this.ambKind = `none`, this.ambience(c);
	}
	volume(e) {
		return this.vol[e];
	}
	setVolume(e, t) {
		this.vol[e] = Math.max(0, Math.min(10, Math.round(t)));
		try {
			localStorage.setItem(Pe, JSON.stringify(this.vol));
		} catch {}
		this.applyVolumes();
	}
	applyVolumes(e = !1) {
		let t = this.ctx;
		if (!t) return;
		let n = (n, r) => {
			e ? n.gain.value = r : n.gain.setTargetAtTime(r, t.currentTime, .03);
		};
		n(this.master, this.muted ? 0 : .8 * (this.vol.master / 10) * Ie.master), n(this.musicBus, this.vol.music / 10 * Ie.music), n(this.sfxBus, this.vol.sfx / 10 * Ie.sfx), n(this.ambBus, this.vol.ambience / 10 * Ie.ambience);
	}
	ambience(e) {
		if (e === this.ambKind) return;
		this.ambKind = e;
		let t = this.ctx;
		if (!t) return;
		let n = t.currentTime;
		if (this.ambGain) {
			this.ambGain.gain.setTargetAtTime(0, n, .4);
			for (let e of this.ambNodes) e.stop(n + 2.5);
		}
		if (this.ambNodes = [], this.ambGain = null, e === `none`) return;
		let r = t.createGain();
		r.gain.setValueAtTime(0, n), r.gain.setTargetAtTime(1, n, .6), r.connect(this.ambBus), this.ambGain = r;
		let i = (e, i, a, o = .7) => {
			let s = t.createBufferSource();
			s.buffer = this.ambNoise, s.loop = !0;
			let c = t.createBiquadFilter();
			c.type = e, c.frequency.value = i, c.Q.value = o;
			let l = t.createGain();
			return l.gain.value = a, s.connect(c).connect(l).connect(r), s.start(n, Math.random() * 3), this.ambNodes.push(s), {
				filter: c,
				gain: l
			};
		}, a = (e, r, i) => {
			let a = t.createOscillator();
			a.frequency.value = r;
			let o = t.createGain();
			o.gain.value = i, a.connect(o).connect(e), a.start(n), this.ambNodes.push(a);
		};
		switch (e) {
			case `sea`: {
				let e = i(`lowpass`, 520, .16);
				a(e.gain.gain, .11, .1), a(e.filter.frequency, .11, 220), i(`highpass`, 3200, .012);
				break;
			}
			case `wind`: {
				let e = i(`bandpass`, 600, .22, .9);
				a(e.filter.frequency, .07, 320), a(e.gain.gain, .13, .12);
				break;
			}
			case `forest`:
				a(i(`bandpass`, 1800, .05, .5).gain.gain, .09, .03);
				break;
			case `cave`:
				i(`lowpass`, 180, .18);
				break;
			case `fire`:
				i(`lowpass`, 300, .06);
				break;
			case `dream`:
				for (let [e, i] of [
					[130.81, .018],
					[196, .014],
					[261.63, .01]
				]) {
					let o = t.createOscillator();
					o.type = `sine`, o.frequency.value = e;
					let s = t.createGain();
					s.gain.value = i, o.connect(s).connect(r), o.start(n), this.ambNodes.push(o), a(s.gain, .05 + Math.random() * .05, i * .8);
				}
				i(`highpass`, 5e3, .006);
		}
	}
	ambientEvents() {
		let e = this.ctx, t = this.ambGain;
		if (!t) return;
		let n = e.currentTime + .01, r = Math.random();
		if (this.ambKind === `forest` && r < .006) {
			let e = 2200 + Math.random() * 1600, r = 2 + Math.floor(Math.random() * 3);
			for (let i = 0; i < r; i++) this.tone(t, `sine`, e, n + i * .11, .07, .025, e * 1.35);
		} else if (this.ambKind === `sea` && r < .002) this.tone(t, `sine`, 1800, n, .18, .012, 1300), this.tone(t, `sine`, 1700, n + .22, .22, .01, 1200);
		else if (this.ambKind === `cave` && r < .004) this.tone(t, `sine`, 1400 + Math.random() * 600, n, .12, .03, 600);
		else if (this.ambKind === `fire` && r < .05) {
			let r = e.createBufferSource();
			r.buffer = this.noise;
			let i = e.createBiquadFilter();
			i.type = `highpass`, i.frequency.value = 2500;
			let a = e.createGain();
			a.gain.setValueAtTime(.05 + Math.random() * .05, n), a.gain.exponentialRampToValueAtTime(1e-4, n + .03), r.connect(i).connect(a).connect(t), r.start(n, Math.random() * .4), r.stop(n + .04);
		} else this.ambKind === `dream` && r < .003 && this.tone(t, `sine`, [
			1046.5,
			1318.5,
			1568
		][Math.floor(Math.random() * 3)], n, .6, .012);
	}
	destroy() {
		window.clearInterval(this.timer), this.ctx?.close(), this.ctx = null;
	}
	toggleMute() {
		this.muted = !this.muted;
		try {
			localStorage.setItem(`aevorin-muted`, this.muted ? `1` : `0`);
		} catch {}
		this.applyVolumes();
	}
	music(e) {
		if (e === this.trackName || (this.trackName = e, !this.ctx)) return;
		let t = Ae[e];
		this.track = t ? Ne(t) : null, this.step = 0, this.next = this.ctx.currentTime + .08;
	}
	tick() {
		let e = this.ctx, t = this.track;
		if (e && (this.ambientEvents(), t)) for (; this.next < e.currentTime + .15;) {
			for (let e of t.voices) {
				let n = e.events[this.step % e.events.length];
				n && n.f > 0 && this.tone(this.musicBus, e.def.wave, n.f, this.next, n.len * t.stepDur * .95, e.def.vol);
			}
			this.next += t.stepDur, this.step = (this.step + 1) % t.len;
		}
	}
	osc(e) {
		let t = this.ctx.createOscillator();
		return e === `pulse` ? t.setPeriodicWave(this.pulse) : t.type = e, t;
	}
	tone(e, t, n, r, i, a, o) {
		let s = this.ctx, c = this.osc(t), l = s.createGain();
		c.frequency.setValueAtTime(n, r), o && c.frequency.exponentialRampToValueAtTime(o, r + i), l.gain.setValueAtTime(1e-4, r), l.gain.linearRampToValueAtTime(a, r + .01), l.gain.setValueAtTime(a * .75, r + Math.min(.08, i * .5)), l.gain.exponentialRampToValueAtTime(1e-4, r + i + .04), c.connect(l).connect(e), c.start(r), c.stop(r + i + .06);
	}
	hiss(e, t, n, r, i, a = `bandpass`) {
		let o = this.ctx, s = o.createBufferSource();
		s.buffer = this.noise, s.loop = !0;
		let c = o.createBiquadFilter();
		c.type = a, c.Q.value = 1.2, c.frequency.setValueAtTime(r, e), c.frequency.exponentialRampToValueAtTime(i, e + t);
		let l = o.createGain();
		l.gain.setValueAtTime(n, e), l.gain.exponentialRampToValueAtTime(1e-4, e + t), s.connect(c).connect(l).connect(this.sfxBus), s.start(e), s.stop(e + t + .02);
	}
	shimmer(e, t, n) {
		let r = this.ctx, i = r.currentTime + .005;
		for (let [a, o] of e) {
			let e = this.osc(`sine`), s = r.createGain(), c = r.createOscillator(), l = r.createGain();
			c.frequency.value = 6, l.gain.value = 6, c.connect(l).connect(e.frequency), e.frequency.value = Me(a), s.gain.setValueAtTime(1e-4, i + o), s.gain.linearRampToValueAtTime(t, i + o + .2), s.gain.exponentialRampToValueAtTime(1e-4, i + o + n), e.connect(s).connect(this.sfxBus), e.start(i + o), c.start(i + o), e.stop(i + o + n + .1), c.stop(i + o + n + .1);
		}
	}
	sfx(e) {
		let t = this.ctx;
		if (!t) return;
		let n = t.currentTime + .005, r = this.sfxBus, i = (e, t, i, a, o = t) => e.forEach((e, s) => this.tone(r, i, Me(e), n + s * t, o, a));
		switch (e) {
			case `sword`:
				this.hiss(n, .16, .35, 3e3, 700), this.tone(r, `square`, 900, n, .08, .04, 300);
				break;
			case `cut`:
				this.hiss(n, .18, .4, 1500, 300);
				break;
			case `hit`:
				this.tone(r, `square`, 320, n, .12, .12, 90);
				break;
			case `hurt`:
				this.tone(r, `square`, 500, n, .18, .12, 120), this.tone(r, `square`, 380, n + .06, .18, .08, 90);
				break;
			case `defeat`:
				this.hiss(n, .3, .3, 2e3, 200), i([
					`G5`,
					`D5`,
					`A4`
				], .05, `square`, .06);
				break;
			case `shell`:
				i([`E6`, `B6`], .06, `pulse`, .1, .09);
				break;
			case `heart`:
				i([
					`C6`,
					`E6`,
					`G6`
				], .05, `pulse`, .09, .08);
				break;
			case `blip`:
				this.tone(r, `square`, 660 + Math.random() * 40, n, .025, .025);
				break;
			case `select`:
				this.tone(r, `pulse`, 880, n, .05, .08);
				break;
			case `confirm`:
				i([`A5`, `E6`], .05, `pulse`, .08);
				break;
			case `wrong`:
				this.tone(r, `square`, 180, n, .12, .1), this.tone(r, `square`, 140, n + .14, .2, .1);
				break;
			case `door`:
				this.tone(r, `triangle`, 140, n, .15, .3, 70), this.hiss(n, .12, .15, 600, 200);
				break;
			case `item`:
				i([
					`D5`,
					`F#5`,
					`A5`,
					`D6`
				], .1, `pulse`, .1, .12), this.tone(r, `triangle`, Me(`D6`), n + .4, .6, .18);
				break;
			case `voice`:
				this.shimmer([
					[`A4`, 0],
					[`E5`, .15],
					[`C6`, .3],
					[`B5`, .6]
				], .08, 1.5);
				break;
			case `darkvoice`:
				this.shimmer([
					[`E3`, 0],
					[`F3`, .1],
					[`Bb2`, .3]
				], .14, 2.2), this.hiss(n, 2, .15, 300, 80, `lowpass`);
				break;
			case `luma`:
				this.shimmer([
					[`E6`, 0],
					[`G#6`, .08],
					[`B6`, .16],
					[`E7`, .24]
				], .05, .9);
				break;
			case `vision`:
				this.shimmer([
					[`C5`, 0],
					[`G5`, .2],
					[`E6`, .4]
				], .07, 2), this.hiss(n, 1.2, .08, 5e3, 2e3);
				break;
			case `progress`:
				i([
					`C5`,
					`G5`,
					`E5`,
					`C6`,
					`A5`,
					`F6`
				], .08, `pulse`, .08, .12);
				break;
			case `chapter`:
				i([
					`A4`,
					`C5`,
					`E5`,
					`A5`
				], .22, `triangle`, .2, .5), i([`E3`, `A3`], .44, `triangle`, .18, .9);
				break;
			case `switch`:
				this.tone(r, `square`, 220, n, .05, .12, 110), this.tone(r, `square`, 440, n + .07, .05, .08, 330);
				break;
			case `push`:
				this.hiss(n, .22, .2, 400, 150, `lowpass`);
				break;
			case `rumble`:
				this.hiss(n, 1.8, .9, 180, 120, `lowpass`), this.tone(r, `triangle`, 55, n, 1.6, .25, 45);
				break;
			case `secret`:
				i([
					`G4`,
					`C5`,
					`E5`,
					`G5`,
					`C6`
				], .07, `triangle`, .16, .12);
				break;
			case `awaken`:
				i([
					`E5`,
					`G#5`,
					`B5`,
					`E6`,
					`G#6`,
					`B6`
				], .09, `triangle`, .14, .9), i([`E4`, `B4`], .3, `sine`, .16, 2.2), this.hiss(n, 1.4, .12, 6e3, 2500);
				break;
			case `fragment`:
				i([
					`B4`,
					`E5`,
					`G#5`,
					`B5`,
					`E6`,
					`G#6`
				], .11, `pulse`, .08, .3), this.shimmer([[`E6`, .6], [`B6`, .7]], .06, 1.8);
				break;
			case `note0`:
			case `note1`:
			case `note2`: {
				let t = Me([
					`C5`,
					`E5`,
					`G5`
				][Number(e[4])]);
				this.tone(r, `triangle`, t, n, .9, .22), this.tone(r, `sine`, t * 2, n, .6, .06);
				break;
			}
			case `root`:
				this.hiss(n, .35, .35, 900, 150, `lowpass`), this.tone(r, `triangle`, 90, n, .3, .2, 50);
				break;
			case `thorn`:
				this.hiss(n, .15, .25, 3e3, 1200);
				break;
			case `wave`:
				this.hiss(n, .6, .3, 200, 900, `lowpass`), this.tone(r, `sine`, 70, n, .6, .2, 140);
				break;
			case `fall`:
				this.tone(r, `triangle`, 600, n, .7, .15, 80);
				break;
			case `mirror`:
				this.shimmer([
					[`F5`, 0],
					[`B5`, .05],
					[`F6`, .1]
				], .06, .8);
				break;
			case `cleanse`:
				i([
					`C5`,
					`E5`,
					`G5`,
					`C6`,
					`E6`
				], .07, `triangle`, .14, .3), this.hiss(n, .8, .1, 5e3, 1500);
				break;
			case `shard`:
				this.hiss(n, .2, .25, 2500, 600), this.tone(r, `square`, 300, n, .1, .05, 120);
				break;
			case `beam`:
				this.tone(r, `sawtooth`, 220, n, .5, .05, 440), this.shimmer([[`A5`, 0], [`E6`, .05]], .05, .6);
				break;
			case `shield`:
				this.tone(r, `triangle`, 660, n, .3, .12, 220);
				break;
			case `bosshit`:
				this.tone(r, `square`, 220, n, .25, .12, 70), this.shimmer([[`B5`, 0], [`F6`, .05]], .06, .6);
				break;
			case `boss`: this.tone(r, `sawtooth`, 110, n, .8, .08, 55), this.hiss(n, .9, .3, 800, 100, `lowpass`);
		}
	}
};
var Be = {
	ArrowUp: `up`,
	KeyW: `up`,
	ArrowDown: `down`,
	KeyS: `down`,
	ArrowLeft: `left`,
	KeyA: `left`,
	ArrowRight: `right`,
	KeyD: `right`,
	Space: `action`,
	Enter: `action`,
	NumpadEnter: `action`,
	KeyE: `action`,
	KeyJ: `action`,
	KeyX: `action`,
	KeyY: `action`,
	KeyZ: `action`,
	Escape: `menu`,
	Backspace: `menu`,
	KeyP: `menu`,
	KeyM: `mute`
};
var Ve = class {
	held = new Map();
	pressed = new Set();
	order = 0;
	onGesture;
	constructor(e) {
		this.onGesture = e, window.addEventListener(`keydown`, this.kd), window.addEventListener(`keyup`, this.ku), window.addEventListener(`blur`, this.clear), window.addEventListener(`pointerdown`, this.gesture);
	}
	destroy() {
		window.removeEventListener(`keydown`, this.kd), window.removeEventListener(`keyup`, this.ku), window.removeEventListener(`blur`, this.clear), window.removeEventListener(`pointerdown`, this.gesture);
	}
	blocked = !1;
	gesture = () => this.onGesture();
	kd = (e) => {
		let t = Be[e.code];
		if (this.onGesture(), !t) return;
		let n = e.target;
		this.blocked || n && (n.tagName === `INPUT` || n.tagName === `TEXTAREA` || n.tagName === `SELECT` || n.isContentEditable) ? this.held.clear() : (e.preventDefault(), e.repeat || this.press(t));
	};
	ku = (e) => {
		let t = Be[e.code];
		t && this.release(t);
	};
	clear = () => this.held.clear();
	press(e) {
		this.held.has(e) || this.pressed.add(e), this.held.set(e, ++this.order);
	}
	release(e) {
		this.held.delete(e);
	}
	isDown(e) {
		return this.held.has(e);
	}
	heldAt(e) {
		return this.held.get(e) ?? 0;
	}
	wasPressed(e) {
		return this.pressed.has(e);
	}
	endFrame() {
		this.pressed.clear();
	}
};
function He(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(n)), i = (n, i, a) => {
		n >= 0 && i >= 0 && n < e && i < t && (r[i][n] = a);
	};
	return {
		g: r,
		set: i,
		rect: (e, t, n, r, a) => {
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) i(e + r, t + o, a);
		},
		each: (e, t) => e.forEach(([e, n]) => i(e, n, t)),
		rows: () => r.map((e) => e.join(``))
	};
}
var Ue = {
	decor: [],
	hidden: {},
	blocks: [],
	enemies: []
};
function We() {
	let { set: e, rect: t, each: n, rows: r } = He(34, 22, `.`);
	return t(0, 0, 34, 3, `T`), t(0, 19, 34, 3, `T`), t(0, 3, 3, 16, `T`), t(32, 3, 2, 16, `T`), t(0, 10, 3, 3, `:`), n([[0, 10], [0, 12]], `T`), n([[3, 9], [3, 13]], `L`), t(32, 10, 2, 3, `:`), n([[33, 10], [33, 12]], `T`), t(15, 3, 3, 16, `~`), t(18, 11, 14, 1, `:`), t(3, 11, 12, 1, `:`), t(15, 11, 3, 1, `/`), t(24, 6, 7, 4, `:`), e(26, 6, `0`), e(28, 8, `9`), e(30, 6, `@`), n([[24, 8], [24, 9]], `X`), t(25, 10, 1, 1, `:`), e(21, 7, `b`), n([
		[20, 8],
		[22, 9],
		[21, 5],
		[19, 6]
	], `b`), n([
		[6, 5],
		[9, 4],
		[11, 7],
		[5, 15],
		[8, 17],
		[12, 14],
		[20, 15],
		[24, 16],
		[28, 14],
		[22, 4],
		[29, 4],
		[19, 3],
		[7, 8],
		[10, 16],
		[27, 17]
	], `T`), n([
		[13, 5],
		[13, 16],
		[19, 13],
		[19, 9],
		[4, 7]
	], `r`), n([
		[5, 13],
		[6, 13],
		[9, 9],
		[26, 13],
		[27, 13],
		[23, 13],
		[30, 15],
		[7, 4],
		[12, 9]
	], `b`), n([
		[8, 13],
		[9, 13],
		[10, 13],
		[25, 15],
		[26, 15],
		[21, 17],
		[22, 17],
		[6, 9],
		[28, 12],
		[29, 12]
	], `f`), {
		...Ue,
		id: `waldweg`,
		name: `Der vergessene Weg`,
		w: 34,
		h: 22,
		tiles: r(),
		warps: [{
			x: 33,
			y: 11,
			to: `dorf`,
			tx: 1,
			ty: 18,
			dir: `right`
		}, {
			x: 0,
			y: 11,
			to: `fluesterwald`,
			tx: 17,
			ty: 32,
			dir: `up`,
			flag: `guardianPassed`
		}],
		music: `forest`,
		indoor: !1,
		enemies: [{
			kind: `moos`,
			x: 8,
			y: 6
		}, {
			kind: `moos`,
			x: 26,
			y: 16
		}],
		hidden: { "21,7": `[` },
		cutTo: `.`
	};
}
function Ge(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(`T`)), i = n, a = () => (i = Math.imul(i, 1664525) + 0x3c6ef35f >>> 0, i / 4294967296), o = [[1, t - 2]];
	for (r[t - 2][1] = `ü`; o.length;) {
		let [n, i] = o[o.length - 1], s = [
			[2, 0],
			[-2, 0],
			[0, 2],
			[0, -2]
		].filter(([a, o]) => {
			let s = n + a, c = i + o;
			return s > 0 && c > 0 && s < e - 1 && c < t - 1 && r[c][s] === `T`;
		});
		if (!s.length) {
			o.pop();
			continue;
		}
		let [c, l] = s[Math.floor(a() * s.length)];
		r[i + l / 2][n + c / 2] = `ü`, r[i + l][n + c] = `ü`, o.push([n + c, i + l]);
	}
	return r;
}
function Ke() {
	let { g: e, set: t, rect: n, each: r, rows: i } = He(36, 34, `ü`);
	n(0, 0, 36, 1, `T`), n(0, 33, 36, 1, `T`), n(0, 0, 2, 34, `T`), n(34, 0, 2, 34, `T`), t(17, 33, `ü`);
	let a = Ge(25, 13, 20261128);
	return a[12][13] = `ü`, a[0][11] = `ü`, a.forEach((t, n) => t.forEach((t, r) => e[6 + n][5 + r] = t)), n(2, 6, 3, 13, `T`), n(30, 6, 4, 13, `T`), n(2, 19, 32, 1, `T`), t(18, 19, `>`), t(16, 6, `;`), r([
		[8, 2],
		[14, 1],
		[22, 2],
		[27, 4],
		[31, 2],
		[6, 4],
		[19, 3]
	], `T`), r([
		[11, 2],
		[25, 3],
		[29, 1]
	], `b`), t(6, 23, `<`), r([
		[5, 22],
		[6, 22],
		[7, 22],
		[5, 23],
		[7, 23],
		[5, 24],
		[6, 24],
		[7, 24]
	], `b`), t(31, 21, `<`), r([
		[30, 20],
		[32, 20],
		[32, 21],
		[32, 22],
		[30, 22],
		[29, 21]
	], `T`), t(29, 22, `ü`), t(16, 27, `<`), n(14, 24, 5, 3, `~`), r([
		[15, 27],
		[17, 27],
		[15, 28],
		[17, 28],
		[16, 28]
	], `T`), t(16, 28, `ü`), r([
		[3, 26],
		[4, 30],
		[9, 28],
		[10, 21],
		[12, 31],
		[21, 22],
		[22, 29],
		[24, 25],
		[26, 31],
		[28, 26],
		[31, 28],
		[8, 25],
		[20, 31],
		[26, 21]
	], `T`), r([
		[9, 23],
		[11, 27],
		[21, 26],
		[27, 29],
		[23, 21],
		[4, 21]
	], `b`), r([
		[12, 22],
		[24, 28],
		[6, 30],
		[30, 31]
	], `r`), {
		...Ue,
		id: `fluesterwald`,
		name: `Die flüsternden Bäume`,
		w: 36,
		h: 34,
		tiles: i(),
		warps: [{
			x: 17,
			y: 33,
			to: `waldweg`,
			tx: 1,
			ty: 11,
			dir: `left`
		}, {
			x: 3,
			y: 0,
			to: `namenlos`,
			tx: 15,
			ty: 22,
			dir: `up`,
			flag: `voicesDone`
		}],
		music: `forest`,
		indoor: !1,
		enemies: [
			{
				kind: `shade`,
				x: 10,
				y: 9,
				group: `maze`
			},
			{
				kind: `shade`,
				x: 22,
				y: 11,
				group: `maze`
			},
			{
				kind: `shade`,
				x: 14,
				y: 15,
				group: `maze`
			},
			{
				kind: `wisp`,
				x: 25,
				y: 24,
				steps: [25, 27]
			},
			{
				kind: `wisp`,
				x: 8,
				y: 29,
				steps: [25, 27]
			}
		],
		cutTo: `ü`
	};
}
function qe() {
	let { set: e, rect: t, each: n, rows: r } = He(30, 24, `ü`);
	t(0, 0, 30, 2, `T`), t(0, 22, 30, 2, `T`), t(0, 0, 2, 24, `T`), t(28, 0, 2, 24, `T`), n([[15, 22], [15, 23]], `:`);
	let i = (n, r, i) => {
		t(n, r, 5, 2, `ä`), t(n, r + 2, 5, 1, `ö`), e(n + 1, r + 2, `õ`), e(n + 3, r + 2, `õ`), e(n + 2, r + 2, i ? `ð` : `ö`);
	};
	return i(5, 6, !0), i(20, 6, !0), i(5, 14, !0), i(20, 14, !1), t(15, 5, 1, 17, `:`), t(7, 9, 9, 1, `:`), t(15, 9, 8, 1, `:`), t(7, 17, 9, 1, `:`), e(15, 4, `$`), e(16, 3, `T`), e(14, 3, `T`), n([
		[14, 10],
		[16, 18],
		[11, 12]
	], `l`), n([
		[3, 4],
		[11, 3],
		[24, 3],
		[26, 11],
		[3, 12],
		[11, 20],
		[25, 20],
		[3, 19],
		[19, 11]
	], `T`), n([
		[12, 6],
		[12, 7],
		[18, 12],
		[26, 18],
		[9, 20],
		[4, 10]
	], `b`), n([
		[18, 3],
		[10, 12],
		[20, 19]
	], `r`), {
		...Ue,
		id: `namenlos`,
		name: `Das Dorf ohne Namen`,
		w: 30,
		h: 24,
		tiles: r(),
		warps: [
			{
				x: 15,
				y: 23,
				to: `fluesterwald`,
				tx: 3,
				ty: 1,
				dir: `down`
			},
			{
				x: 7,
				y: 8,
				to: `huette_a`,
				tx: 4.5,
				ty: 6,
				dir: `up`
			},
			{
				x: 22,
				y: 8,
				to: `huette_b`,
				tx: 4.5,
				ty: 6,
				dir: `up`
			},
			{
				x: 7,
				y: 16,
				to: `huette_c`,
				tx: 4.5,
				ty: 6,
				dir: `up`
			},
			{
				x: 15,
				y: 4,
				to: `tempel`,
				tx: 11,
				ty: 27,
				dir: `up`,
				flag: `hatchOpen`
			},
			{
				x: 15,
				y: 0,
				to: `bergpfad`,
				tx: 16,
				ty: 38,
				dir: `up`,
				flag: `chapter2Done`
			}
		],
		music: `nameless`,
		indoor: !1,
		cutTo: `ü`
	};
}
function Je(e, t, n, r) {
	return {
		...Ue,
		id: e,
		name: t,
		w: 10,
		h: 8,
		tiles: n,
		warps: [{
			x: 4,
			y: 7,
			to: `namenlos`,
			tx: r[0],
			ty: r[1],
			dir: `down`
		}, {
			x: 5,
			y: 7,
			to: `namenlos`,
			tx: r[0],
			ty: r[1],
			dir: `down`
		}],
		music: `nameless`,
		indoor: !0,
		cutTo: `_`
	};
}
function Ye() {
	let { set: e, rect: t, each: n, rows: r } = He(23, 29, `w`);
	return t(1, 2, 21, 8, `u`), n([
		[1, 2],
		[21, 2],
		[1, 9],
		[21, 9]
	], `c`), n([
		[4, 4],
		[18, 4],
		[4, 7],
		[18, 7]
	], `v`), e(11, 5, `8`), e(11, 1, `?`), e(11, 10, `u`), t(9, 11, 5, 5, `u`), t(9, 12, 5, 1, `%`), t(9, 14, 5, 1, `%`), e(11, 16, `7`), t(5, 17, 13, 10, `u`), n([
		[7, 20],
		[11, 20],
		[15, 20]
	], `+`), e(11, 23, `^`), n([[5, 26], [17, 26]], `c`), t(1, 18, 3, 4, `u`), e(4, 20, `&`), e(2, 19, `*`), t(19, 18, 3, 4, `u`), e(18, 20, `&`), e(20, 19, `*`), t(1, 24, 3, 3, `u`), e(4, 25, `&`), e(2, 25, `*`), e(11, 27, `u`), e(11, 28, `o`), {
		...Ue,
		id: `tempel`,
		name: `Der Tempel der Stimmen`,
		w: 23,
		h: 29,
		tiles: r(),
		warps: [{
			x: 11,
			y: 28,
			to: `namenlos`,
			tx: 15,
			ty: 5,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `namenlos`,
			tx: 15,
			ty: 5,
			dir: `down`,
			flag: `seed`
		}],
		music: `temple`,
		indoor: !0,
		cutTo: `u`
	};
}
function Xe() {
	return [
		We(),
		Ke(),
		qe(),
		Je(`huette_a`, `Haus am Weg`, [
			`==========`,
			`=S==Ä==K==`,
			`=y______A=`,
			`=Y__mm___=`,
			`=___mm_t_=`,
			`=________=`,
			`=X______X=`,
			`====dd====`
		], [7, 9]),
		Je(`huette_b`, `Haus mit der Truhe`, [
			`==========`,
			`==S==K====`,
			`=___{____=`,
			`=y_______=`,
			`=Y__t____=`,
			`=________=`,
			`=j______X=`,
			`====dd====`
		], [22, 9]),
		Je(`huette_c`, `Haus am Bach`, [
			`==========`,
			`=SS===K===`,
			`=_______A=`,
			`=_____}__=`,
			`=_mm_____=`,
			`=_mm____y=`,
			`=X______Y=`,
			`====dd====`
		], [7, 17]),
		Ye()
	];
}
function Ze(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(n)), i = (n, i, a) => {
		n >= 0 && i >= 0 && n < e && i < t && (r[i][n] = a);
	};
	return {
		set: i,
		rect: (e, t, n, r, a) => {
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) i(e + r, t + o, a);
		},
		each: (e, t) => e.forEach(([e, n]) => i(e, n, t)),
		rows: () => r.map((e) => e.join(``))
	};
}
var Qe = {
	decor: [],
	hidden: {},
	blocks: [],
	enemies: []
};
function $e() {
	let { set: e, rect: t, each: n, rows: r } = Ze(33, 40, `ñ`);
	t(0, 0, 2, 40, `#`), t(31, 0, 2, 40, `#`), t(0, 0, 33, 2, `#`), e(16, 1, `Ω`), n([
		[4, 3],
		[6, 6],
		[9, 4],
		[24, 3],
		[27, 6],
		[22, 8],
		[5, 9],
		[28, 9],
		[12, 7]
	], `þ`), n([
		[14, 4],
		[19, 6],
		[8, 8],
		[26, 4]
	], `r`), t(2, 11, 29, 6, `ø`), t(16, 11, 1, 6, `ŗ`), t(2, 18, 29, 8, `#`), t(15, 18, 3, 8, `ñ`), e(14, 23, `ñ`), e(14, 26, `!`);
	let i = (n, r) => {
		t(n, r, 5, 2, `â`), t(n, r + 2, 5, 1, `ö`), e(n + 1, r + 2, `õ`), e(n + 3, r + 2, `õ`);
	};
	return i(4, 27), i(23, 27), i(4, 33), i(23, 34), e(17, 31, `9`), t(16, 32, 1, 8, `:`), n([
		[12, 29],
		[20, 30],
		[11, 36],
		[28, 31],
		[3, 31],
		[20, 37],
		[27, 38],
		[3, 38]
	], `þ`), n([
		[14, 34],
		[19, 34],
		[10, 31]
	], `X`), n([
		[13, 28],
		[25, 32],
		[8, 37]
	], `r`), {
		...Qe,
		id: `bergpfad`,
		name: `Der Weg zum alten Gebirge`,
		w: 33,
		h: 40,
		tiles: r(),
		warps: [{
			x: 16,
			y: 39,
			to: `namenlos`,
			tx: 15,
			ty: 2,
			dir: `down`
		}, {
			x: 16,
			y: 1,
			to: `hoehlen`,
			tx: 18,
			ty: 27,
			dir: `up`,
			flag: `mtGate`
		}],
		music: `mountain`,
		indoor: !1,
		enemies: [{
			kind: `wisp`,
			x: 8,
			y: 5,
			steps: [37, 40]
		}, {
			kind: `wisp`,
			x: 25,
			y: 7,
			steps: [37, 40]
		}],
		blocks: [
			[15, 23],
			[16, 23],
			[17, 23]
		],
		cutTo: `ñ`
	};
}
function et() {
	let { set: e, rect: t, each: n, rows: r } = Ze(36, 30, `ŵ`);
	return t(12, 15, 13, 13, `ů`), t(18, 28, 1, 2, `ů`), e(13, 17, `ś`), e(11, 21, `ħ`), t(2, 17, 9, 10, `ů`), n([[4, 19], [8, 25]], `ł`), n([
		[2, 17],
		[10, 17],
		[2, 26],
		[6, 22],
		[10, 26]
	], `c`), t(25, 20, 1, 1, `ů`), t(26, 17, 8, 8, `ů`), e(31, 19, `ł`), n([
		[33, 17],
		[26, 24],
		[33, 24]
	], `c`), t(1, 12, 34, 3, `~`), t(10, 3, 17, 9, `ů`), e(18, 2, `Ð`), n([
		[10, 3],
		[26, 3],
		[10, 11],
		[26, 11],
		[14, 6],
		[22, 6]
	], `c`), n([
		[12, 25],
		[24, 25],
		[12, 15],
		[24, 15]
	], `c`), {
		...Qe,
		id: `hoehlen`,
		name: `Die Höhlen der Echos`,
		w: 36,
		h: 30,
		tiles: r(),
		warps: [{
			x: 18,
			y: 29,
			to: `bergpfad`,
			tx: 16,
			ty: 2,
			dir: `down`
		}, {
			x: 18,
			y: 2,
			to: `archiv`,
			tx: 11,
			ty: 22,
			dir: `up`,
			flag: `archiveOpen`
		}],
		music: `caves`,
		indoor: !0,
		enemies: [
			{
				kind: `shade`,
				x: 30,
				y: 22,
				steps: [41, 44]
			},
			{
				kind: `wisp`,
				x: 6,
				y: 24,
				steps: [41, 44]
			},
			{
				kind: `shade`,
				x: 15,
				y: 7,
				steps: [41, 44]
			}
		],
		cutTo: `ů`
	};
}
function tt() {
	let { set: e, rect: t, each: n, rows: r } = Ze(30, 24, `w`);
	t(1, 2, 22, 21, `ŕ`);
	for (let e of [
		5,
		9,
		13,
		17
	]) t(3, e, 8, 1, `ŝ`), t(13, e, 8, 1, `ŝ`);
	return n([
		[4, 7],
		[19, 11],
		[6, 19]
	], `¶`), n([
		[8, 15],
		[16, 7],
		[18, 19],
		[2, 12],
		[9, 3]
	], `ý`), n([
		[1, 2],
		[22, 2],
		[1, 22],
		[22, 22]
	], `l`), t(24, 8, 5, 7, `ŕ`), e(23, 11, `ğ`), e(26, 11, `©`), n([
		[24, 8],
		[28, 8],
		[24, 14],
		[28, 14]
	], `l`), e(11, 1, `Þ`), e(11, 23, `o`), {
		...Qe,
		id: `archiv`,
		name: `Das vergessene Archiv`,
		w: 30,
		h: 24,
		tiles: r(),
		warps: [{
			x: 11,
			y: 23,
			to: `hoehlen`,
			tx: 18,
			ty: 3,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `pruefkammer3`,
			tx: 11,
			ty: 30,
			dir: `up`,
			flag: `chamberOpen`
		}],
		music: `archive`,
		indoor: !0,
		cutTo: `ŕ`
	};
}
function nt() {
	let { set: e, rect: t, each: n, rows: r } = Ze(23, 32, `w`);
	return t(1, 2, 21, 8, `u`), n([
		[1, 2],
		[21, 2],
		[1, 9],
		[21, 9]
	], `c`), n([
		[4, 4],
		[18, 4],
		[4, 7],
		[18, 7]
	], `v`), e(11, 7, `©`), e(11, 10, `Ħ`), t(3, 11, 17, 5, `u`), n([
		[6, 16],
		[9, 16],
		[12, 16]
	], `π`), e(4, 16, `i`), e(16, 16, `Ĥ`), t(3, 17, 17, 5, `u`), e(18, 19, `ś`), e(11, 22, `Ħ`), t(3, 23, 17, 7, `u`), e(6, 24, `Α`), e(11, 24, `Β`), e(16, 24, `Γ`), e(4, 28, `α`), e(18, 28, `β`), e(8, 27, `γ`), n([[3, 23], [19, 23]], `c`), e(11, 30, `u`), e(11, 31, `o`), {
		...Qe,
		id: `pruefkammer3`,
		name: `Die Prüfung der Wahrheit`,
		w: 23,
		h: 32,
		tiles: r(),
		warps: [{
			x: 11,
			y: 31,
			to: `archiv`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `schattenland`,
			tx: 16,
			ty: 32,
			dir: `up`,
			flag: `chapter3Done`
		}],
		music: `archive`,
		indoor: !0,
		enemies: [{
			kind: `shadow`,
			x: 11,
			y: 13,
			group: `shadow3`
		}],
		cutTo: `u`
	};
}
function rt() {
	return [
		$e(),
		et(),
		tt(),
		nt()
	];
}
function it(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(n)), i = (n, i, a) => {
		n >= 0 && i >= 0 && n < e && i < t && (r[i][n] = a);
	};
	return {
		set: i,
		rect: (e, t, n, r, a) => {
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) i(e + r, t + o, a);
		},
		each: (e, t) => e.forEach(([e, n]) => i(e, n, t)),
		rows: () => r.map((e) => e.join(``))
	};
}
var at = {
	decor: [],
	hidden: {},
	blocks: [],
	enemies: []
};
function ot() {
	let { set: e, rect: t, each: n, rows: r } = it(34, 34, `ď`);
	t(0, 0, 34, 3, `ť`), t(0, 32, 34, 2, `ť`), t(0, 0, 2, 34, `ť`), t(32, 0, 2, 34, `ť`), t(15, 0, 3, 3, `ď`), n([[15, 0], [17, 0]], `ť`), t(15, 3, 3, 1, `ŀ`), n([[16, 32], [16, 33]], `ď`);
	let i = (n, r, i) => {
		t(n, r, 5, 2, `ř`), t(n, r + 2, 5, 1, `ö`), e(n + 1, r + 2, i ? `õ` : `ö`), e(n + 3, r + 2, i ? `õ` : `ö`);
	};
	return i(4, 6, !0), i(24, 6, !1), i(5, 21, !1), i(23, 22, !0), i(13, 12, !1), n([
		[6, 16],
		[28, 15],
		[16, 27]
	], `ŏ`), n([
		[10, 4],
		[21, 4],
		[3, 12],
		[30, 11],
		[11, 18],
		[20, 17],
		[8, 27],
		[26, 28],
		[12, 30],
		[29, 20],
		[3, 26],
		[20, 24]
	], `ť`), n([
		[14, 8],
		[19, 20],
		[9, 13],
		[25, 18],
		[27, 4]
	], `r`), {
		...at,
		id: `schattenland`,
		name: `Das Land im Schatten`,
		w: 34,
		h: 34,
		tiles: r(),
		warps: [{
			x: 16,
			y: 33,
			to: `pruefkammer3`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 16,
			y: 0,
			to: `erinnerungspfad`,
			tx: 15,
			ty: 38,
			dir: `up`,
			flag: `fogClear`
		}],
		music: `shadow`,
		indoor: !1,
		enemies: [
			{
				kind: `wisp`,
				x: 8,
				y: 20,
				steps: [55, 57]
			},
			{
				kind: `wisp`,
				x: 26,
				y: 13,
				steps: [55, 57]
			},
			{
				kind: `shade`,
				x: 17,
				y: 22,
				steps: [55, 57]
			}
		],
		cutTo: `ď`
	};
}
function st() {
	let { set: e, rect: t, each: n, rows: r } = it(30, 40, `ø`);
	return t(2, 22, 26, 17, `ň`), e(15, 39, `ň`), n([
		[5, 35],
		[24, 33],
		[10, 31],
		[20, 26],
		[6, 24]
	], `ǒ`), e(15, 25, `ǎ`), e(18, 22, `ś`), t(2, 14, 26, 8, `ŋ`), n([
		[15, 21],
		[15, 20],
		[14, 20],
		[13, 20],
		[13, 19],
		[13, 18],
		[14, 18],
		[15, 18],
		[16, 18],
		[17, 18],
		[17, 17],
		[17, 16],
		[16, 16],
		[15, 16],
		[15, 15],
		[15, 14]
	], `ţ`), t(2, 6, 26, 8, `ň`), t(13, 2, 5, 4, `ň`), e(15, 1, `Ω`), {
		...at,
		id: `erinnerungspfad`,
		name: `Der Pfad der verlorenen Erinnerungen`,
		w: 30,
		h: 40,
		tiles: r(),
		warps: [{
			x: 15,
			y: 39,
			to: `schattenland`,
			tx: 16,
			ty: 1,
			dir: `down`
		}, {
			x: 15,
			y: 1,
			to: `turm`,
			tx: 13,
			ty: 37,
			dir: `up`,
			flag: `towerGate`
		}],
		music: `memory`,
		indoor: !1,
		enemies: [
			{
				kind: `shade`,
				x: 8,
				y: 9,
				group: `shades4`
			},
			{
				kind: `shade`,
				x: 22,
				y: 8,
				group: `shades4`
			},
			{
				kind: `shade`,
				x: 15,
				y: 11,
				group: `shades4`
			}
		],
		decor: [
			{
				kind: `ghosthouse`,
				x: 4,
				y: 29
			},
			{
				kind: `ghostgarden`,
				x: 21,
				y: 36
			},
			{
				kind: `ghostwoman`,
				x: 15,
				y: 30
			}
		],
		cutTo: `ň`
	};
}
function ct() {
	let { set: e, rect: t, each: n, rows: r } = it(27, 40, `w`);
	return t(2, 34, 23, 5, `ũ`), e(13, 39, `o`), e(13, 33, `Þ`), n([[2, 34], [24, 34]], `l`), t(2, 24, 21, 9, `ũ`), n([
		[3, 25],
		[21, 25],
		[12, 31]
	], `ş`), e(23, 28, `Ħ`), t(24, 26, 2, 5, `ũ`), e(24, 27, `}`), e(25, 30, `ĺ`), e(13, 23, `ũ`), t(2, 16, 21, 7, `ũ`), t(2, 18, 21, 3, `ŋ`), e(13, 15, `ũ`), t(2, 9, 21, 6, `ũ`), n([
		[3, 8],
		[8, 8],
		[13, 8],
		[18, 8],
		[22, 8]
	], `ɱ`), t(2, 2, 21, 6, `ũ`), e(13, 2, `ĕ`), n([[2, 2], [22, 2]], `l`), {
		...at,
		id: `turm`,
		name: `Der schwarze Turm`,
		w: 27,
		h: 40,
		tiles: r(),
		warps: [{
			x: 13,
			y: 39,
			to: `erinnerungspfad`,
			tx: 15,
			ty: 2,
			dir: `down`
		}, {
			x: 13,
			y: 2,
			to: `turmspitze`,
			tx: 11,
			ty: 17,
			dir: `up`,
			flag: `mirrorsDone`
		}],
		music: `tower`,
		indoor: !0,
		enemies: [{
			kind: `wisp`,
			x: 6,
			y: 28,
			steps: [63, 68]
		}, {
			kind: `shade`,
			x: 18,
			y: 5,
			steps: [63, 68]
		}],
		cutTo: `ũ`
	};
}
function lt() {
	let { set: e, rect: t, each: n, rows: r } = it(23, 20, `w`);
	return t(1, 2, 21, 16, `ũ`), e(11, 18, `ũ`), e(11, 19, `ĕ`), t(10, 7, 3, 3, `ɯ`), n([
		[4, 5],
		[18, 5],
		[4, 13],
		[18, 13]
	], `ł`), e(11, 13, `ś`), e(11, 1, `Þ`), n([
		[1, 2],
		[21, 2],
		[1, 17],
		[21, 17]
	], `c`), {
		...at,
		id: `turmspitze`,
		name: `Die obere Turmebene`,
		w: 23,
		h: 20,
		tiles: r(),
		warps: [{
			x: 11,
			y: 19,
			to: `turm`,
			tx: 13,
			ty: 3,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `turmgipfel`,
			tx: 11,
			ty: 10,
			dir: `up`,
			flag: `summitOpen`
		}],
		music: `tower`,
		indoor: !0,
		decor: [{
			kind: `machine`,
			x: 11,
			y: 8
		}],
		cutTo: `ũ`
	};
}
function ut() {
	let { set: e, rect: t, each: n, rows: r } = it(23, 13, `ø`);
	return t(1, 2, 21, 8, `ũ`), n([[3, 6], [19, 6]], `ș`), e(11, 10, `ũ`), e(11, 11, `o`), {
		...at,
		id: `turmgipfel`,
		name: `Die Spitze des Turms`,
		w: 23,
		h: 13,
		tiles: r(),
		warps: [{
			x: 11,
			y: 11,
			to: `turmspitze`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `schlucht`,
			tx: 12,
			ty: 30,
			dir: `up`,
			flag: `chapter4Done`
		}],
		music: `tower`,
		indoor: !1,
		cutTo: `ũ`
	};
}
function dt() {
	return [
		ot(),
		st(),
		ct(),
		lt(),
		ut()
	];
}
function ft(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(n)), i = (n, i, a) => {
		n >= 0 && i >= 0 && n < e && i < t && (r[i][n] = a);
	};
	return {
		set: i,
		rect: (e, t, n, r, a) => {
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) i(e + r, t + o, a);
		},
		each: (e, t) => e.forEach(([e, n]) => i(e, n, t)),
		rows: () => r.map((e) => e.join(``))
	};
}
var pt = {
	decor: [],
	hidden: {},
	blocks: [],
	enemies: []
};
function mt() {
	let { set: e, rect: t, each: n, rows: r } = ft(25, 32, `#`);
	return t(9, 26, 7, 5, `q`), e(12, 31, `ɫ`), t(2, 21, 21, 5, `ø`), t(12, 21, 1, 5, `ŗ`), t(5, 15, 15, 6, `q`), t(2, 10, 21, 5, `ø`), t(7, 10, 1, 5, `ŗ`), t(3, 4, 19, 6, `q`), e(12, 3, `Ω`), n([
		[6, 4],
		[18, 4],
		[4, 8],
		[20, 8]
	], `L`), n([
		[10, 17],
		[14, 18],
		[8, 5],
		[16, 6],
		[11, 28],
		[13, 27]
	], `x`), n([
		[6, 17],
		[17, 16],
		[5, 7],
		[19, 6]
	], `r`), {
		...pt,
		id: `schlucht`,
		name: `Die Schlucht ohne Namen`,
		w: 25,
		h: 32,
		tiles: r(),
		warps: [{
			x: 12,
			y: 31,
			to: `turmgipfel`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 12,
			y: 3,
			to: `erinnerungsmeer`,
			tx: 16,
			ty: 33,
			dir: `up`,
			flag: `originGate`
		}],
		music: `mountain`,
		indoor: !1,
		enemies: [{
			kind: `wisp`,
			x: 15,
			y: 17,
			steps: [75, 77]
		}, {
			kind: `wisp`,
			x: 9,
			y: 6,
			steps: [75, 77]
		}],
		decor: [{
			kind: `origingate`,
			x: 12,
			y: 3
		}],
		cutTo: `q`
	};
}
function ht() {
	let { set: e, rect: t, each: n, rows: r } = ft(34, 36, `ø`);
	return t(13, 30, 8, 5, `ň`), e(16, 35, `ň`), t(16, 25, 1, 5, `ɫ`), t(11, 17, 12, 8, `ň`), t(2, 14, 7, 7, `ň`), t(9, 20, 2, 1, `ɫ`), t(25, 14, 7, 7, `ň`), t(23, 20, 2, 1, `ɫ`), t(12, 6, 10, 7, `ň`), t(16, 13, 1, 4, `ɫ`), t(3, 26, 4, 4, `ň`), t(4, 21, 1, 5, `ɫ`), t(27, 26, 4, 4, `ň`), t(28, 21, 1, 5, `ɫ`), t(4, 4, 4, 4, `ň`), t(8, 6, 4, 1, `ɫ`), n([
		[4, 27],
		[29, 28],
		[5, 5]
	], `ǒ`), e(5, 16, `ǎ`), e(28, 16, `ŏ`), e(17, 8, `ǎ`), {
		...pt,
		id: `erinnerungsmeer`,
		name: `Das Meer der verlorenen Erinnerungen`,
		w: 34,
		h: 36,
		tiles: r(),
		warps: [{
			x: 16,
			y: 35,
			to: `schlucht`,
			tx: 12,
			ty: 4,
			dir: `down`
		}, {
			x: 16,
			y: 0,
			to: `herz`,
			tx: 11,
			ty: 11,
			dir: `up`,
			flag: `stairsUp`
		}],
		music: `dream`,
		indoor: !1,
		enemies: [
			{
				kind: `wisp`,
				x: 14,
				y: 19,
				steps: [77, 79]
			},
			{
				kind: `shade`,
				x: 20,
				y: 22,
				steps: [77, 79]
			},
			{
				kind: `wisp`,
				x: 18,
				y: 9,
				steps: [77, 79]
			}
		],
		decor: [{
			kind: `orbs`,
			x: 17,
			y: 18
		}],
		cutTo: `ň`
	};
}
function gt() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 14, `w`);
	return t(1, 2, 21, 8, `ũ`), t(10, 3, 3, 3, `ɯ`), n([
		[2, 8],
		[20, 3],
		[6, 3]
	], `ʘ`), n([
		[1, 2],
		[21, 2],
		[1, 9],
		[21, 9]
	], `c`), e(11, 10, `ũ`), e(11, 11, `ũ`), e(11, 12, `o`), e(11, 1, `Þ`), {
		...pt,
		id: `herz`,
		name: `Das Herz des Archivs`,
		w: 23,
		h: 14,
		tiles: r(),
		warps: [{
			x: 11,
			y: 12,
			to: `erinnerungsmeer`,
			tx: 16,
			ty: 1,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `entscheidung`,
			tx: 11,
			ty: 12,
			dir: `up`,
			flag: `decisionOpen`
		}],
		music: `chamber`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 6
		}, {
			kind: `bigcrystal`,
			x: 11,
			y: 4
		}],
		cutTo: `ũ`
	};
}
function _t() {
	let { set: e, rect: t, rows: n } = ft(23, 15, `w`);
	return t(1, 2, 21, 11, `ũ`), t(10, 3, 3, 3, `ɯ`), t(5, 9, 6, 1, `ɫ`), t(12, 9, 6, 1, `ɫ`), t(11, 9, 1, 4, `ɫ`), e(4, 9, `ǰ`), e(18, 9, `ǵ`), e(11, 13, `ũ`), e(11, 14, `o`), {
		...pt,
		id: `entscheidung`,
		name: `Die Entscheidungskammer`,
		w: 23,
		h: 15,
		tiles: n(),
		warps: [{
			x: 11,
			y: 14,
			to: `herz`,
			tx: 11,
			ty: 2,
			dir: `down`
		}],
		music: `finale`,
		indoor: !0,
		decor: [{
			kind: `bigcrystal`,
			x: 11,
			y: 4
		}, {
			kind: `orbs`,
			x: 11,
			y: 7
		}],
		cutTo: `ũ`
	};
}
function vt() {
	return [
		mt(),
		ht(),
		gt(),
		_t()
	];
}
function yt(e, t, n) {
	let r = Array.from({ length: t }, () => Array(e).fill(n)), i = (n, i, a) => {
		n >= 0 && i >= 0 && n < e && i < t && (r[i][n] = a);
	};
	return {
		set: i,
		rect: (e, t, n, r, a) => {
			for (let o = 0; o < r; o++) for (let r = 0; r < n; r++) i(e + r, t + o, a);
		},
		each: (e, t) => e.forEach(([e, n]) => i(e, n, t)),
		rows: () => r.map((e) => e.join(``))
	};
}
var bt = {
	decor: [],
	hidden: {},
	blocks: [],
	enemies: []
};
function xt() {
	let { set: e, rect: t, each: n, rows: r } = yt(44, 32, `.`), i = (n, r, i) => {
		t(n, r, 5, 2, i), t(n, r + 2, 5, 1, `H`), e(n + 1, r + 2, `W`), e(n + 3, r + 2, `W`), e(n + 2, r + 2, `D`);
	};
	return t(0, 0, 44, 6, `q`), t(0, 6, 44, 2, `#`), t(21, 1, 1, 6, `:`), t(22, 1, 11, 1, `:`), e(21, 7, `g`), t(34, 1, 5, 4, `x`), n([
		[34, 1],
		[38, 1],
		[33, 3],
		[39, 3],
		[35, 4],
		[37, 4],
		[36, 0]
	], `L`), n([
		[0, 0],
		[1, 0],
		[2, 0],
		[3, 0],
		[0, 1],
		[1, 1],
		[2, 1],
		[0, 2],
		[1, 2],
		[0, 3],
		[0, 4],
		[1, 4],
		[0, 5],
		[6, 2],
		[12, 3],
		[28, 4],
		[16, 0]
	], `T`), n([
		[9, 2],
		[17, 4],
		[27, 1],
		[42, 4],
		[31, 4]
	], `r`), n([
		[8, 4],
		[14, 2],
		[25, 3],
		[26, 3]
	], `b`), t(37, 8, 2, 24, `s`), t(39, 8, 5, 24, `~`), t(0, 26, 39, 2, `s`), t(0, 28, 44, 4, `~`), t(0, 8, 3, 18, `T`), n([
		[3, 8],
		[3, 9],
		[3, 12],
		[3, 13],
		[3, 21],
		[3, 22],
		[3, 25],
		[9, 8],
		[15, 8],
		[33, 8],
		[35, 8],
		[16, 10]
	], `T`), t(1, 18, 3, 1, `:`), e(3, 17, `I`), i(5, 9, `R`), i(26, 8, `V`), i(11, 13, `U`), i(30, 13, `R`), i(6, 20, `V`), t(7, 12, 10, 1, `:`), t(21, 8, 1, 4, `:`), t(26, 12, 3, 1, `:`), e(28, 11, `:`), e(13, 16, `:`), t(13, 17, 4, 1, `:`), t(26, 16, 11, 1, `:`), t(21, 20, 1, 6, `:`), t(8, 23, 13, 1, `:`), t(17, 12, 9, 8, `p`), t(21, 16, 2, 2, `O`), e(21, 13, `G`), e(18, 13, `N`), e(23, 15, `M`), e(24, 15, `M`), n([
		[17, 12],
		[25, 12],
		[17, 19],
		[25, 19]
	], `l`), n([
		[19, 19],
		[23, 19],
		[25, 11]
	], `e`), t(4, 14, 6, 1, `F`), t(4, 18, 6, 1, `F`), t(4, 15, 1, 3, `F`), t(9, 15, 1, 3, `F`), t(5, 15, 4, 3, `f`), t(33, 28, 2, 3, `P`), n([[31, 29], [35, 30]], `k`), n([[32, 29], [36, 30]], `n`), n([
		[35, 27],
		[36, 27],
		[30, 26]
	], `X`), n([
		[12, 10],
		[13, 10],
		[14, 10],
		[4, 24],
		[5, 24],
		[11, 25],
		[12, 25],
		[26, 24],
		[27, 24],
		[16, 24],
		[35, 11],
		[36, 11],
		[28, 21],
		[24, 23],
		[29, 18],
		[15, 21]
	], `b`), n([
		[12, 20],
		[14, 21],
		[27, 18],
		[35, 19],
		[31, 21],
		[34, 23],
		[23, 9]
	], `T`), n([
		[29, 20],
		[17, 22],
		[10, 18],
		[36, 14]
	], `r`), n([
		[18, 10],
		[19, 10],
		[24, 10],
		[33, 20],
		[34, 21],
		[32, 20],
		[15, 18],
		[16, 18],
		[11, 21],
		[25, 22],
		[26, 22],
		[19, 24],
		[5, 12],
		[4, 11],
		[30, 11],
		[31, 11]
	], `f`), {
		...bt,
		id: `dorf`,
		name: `Marnhollow`,
		w: 44,
		h: 32,
		tiles: r(),
		warps: [
			{
				x: 7,
				y: 11,
				to: `heldenhaus`,
				tx: 5.5,
				ty: 7,
				dir: `up`
			},
			{
				x: 21,
				y: 7,
				to: `klippen`,
				tx: 13,
				ty: 34,
				dir: `up`,
				flag: `gateOpen`
			},
			{
				x: 0,
				y: 18,
				to: `waldweg`,
				tx: 32,
				ty: 11,
				dir: `left`,
				flag: `chapter1Done`
			}
		],
		music: `village`,
		indoor: !1,
		enemies: [
			{
				kind: `crab`,
				x: 10,
				y: 26
			},
			{
				kind: `crab`,
				x: 18,
				y: 27
			},
			{
				kind: `crab`,
				x: 37,
				y: 20
			},
			{
				kind: `crab`,
				x: 38,
				y: 12
			},
			{
				kind: `crab`,
				x: 27,
				y: 26
			}
		],
		decor: [
			{
				kind: `fountain`,
				x: 21,
				y: 16
			},
			{
				kind: `ring`,
				x: 41,
				y: 19
			},
			{
				kind: `smoke`,
				x: 6,
				y: 9
			},
			{
				kind: `smoke`,
				x: 29,
				y: 8
			},
			{
				kind: `smoke`,
				x: 33,
				y: 13
			}
		],
		cutTo: `.`
	};
}
function St() {
	let { set: e, rect: t, each: n, rows: r } = yt(28, 36, `q`);
	return t(24, 0, 4, 36, `~`), t(0, 0, 3, 36, `T`), n([
		[3, 2],
		[3, 3],
		[3, 9],
		[3, 10],
		[3, 24],
		[3, 31],
		[3, 32],
		[4, 32],
		[3, 33],
		[4, 13]
	], `T`), t(13, 30, 1, 6, `:`), t(13, 30, 6, 1, `:`), t(3, 27, 21, 1, `#`), t(18, 22, 1, 9, `:`), t(10, 23, 9, 1, `:`), t(3, 16, 6, 6, `T`), t(12, 16, 12, 6, `#`), t(10, 10, 1, 13, `:`), t(10, 10, 5, 1, `:`), t(14, 6, 1, 4, `:`), t(10, 1, 9, 3, `C`), t(10, 4, 9, 2, `B`), e(14, 5, `Z`), n([
		[8, 2],
		[20, 2],
		[7, 6],
		[19, 8]
	], `L`), n([
		[8, 4],
		[9, 6],
		[19, 4],
		[20, 5],
		[6, 1],
		[11, 7],
		[17, 7]
	], `x`), t(4, 0, 20, 1, `x`), e(22, 3, `T`), e(22, 4, `b`), n([
		[8, 13],
		[16, 8],
		[21, 10]
	], `J`), n([
		[5, 9],
		[17, 12],
		[7, 4],
		[12, 13]
	], `T`), n([
		[5, 10],
		[6, 10],
		[17, 13],
		[20, 13],
		[21, 13],
		[6, 24],
		[7, 24],
		[15, 25],
		[21, 29],
		[22, 29],
		[9, 32],
		[10, 32],
		[6, 6],
		[13, 8]
	], `b`), n([
		[5, 25],
		[20, 24],
		[7, 29],
		[16, 33],
		[19, 32],
		[4, 5],
		[22, 8],
		[15, 12],
		[23, 23]
	], `r`), {
		...bt,
		id: `klippen`,
		name: `Klippenpfad`,
		w: 28,
		h: 36,
		tiles: r(),
		warps: [{
			x: 13,
			y: 35,
			to: `dorf`,
			tx: 21,
			ty: 8,
			dir: `down`
		}, {
			x: 14,
			y: 5,
			to: `kammer`,
			tx: 7,
			ty: 9,
			dir: `up`,
			flag: `doorOpen`
		}],
		music: `cliffs`,
		indoor: !1,
		enemies: [
			{
				kind: `moos`,
				x: 9,
				y: 17,
				group: `pass`
			},
			{
				kind: `moos`,
				x: 11,
				y: 18,
				group: `pass`
			},
			{
				kind: `moos`,
				x: 10,
				y: 20,
				group: `pass`
			},
			{
				kind: `moos`,
				x: 9,
				y: 19,
				group: `pass`
			},
			{
				kind: `moos`,
				x: 7,
				y: 25,
				steps: [0, 16]
			},
			{
				kind: `moos`,
				x: 18,
				y: 11,
				steps: [0, 16]
			},
			{
				kind: `moos`,
				x: 6,
				y: 8,
				steps: [0, 16]
			},
			{
				kind: `wisp`,
				x: 6,
				y: 12,
				steps: [17, 17]
			},
			{
				kind: `wisp`,
				x: 10,
				y: 14,
				steps: [17, 17]
			},
			{
				kind: `wisp`,
				x: 15,
				y: 23,
				steps: [17, 17]
			},
			{
				kind: `wisp`,
				x: 16,
				y: 30,
				steps: [17, 17]
			}
		],
		hidden: { "22,4": `z` },
		cutTo: `q`
	};
}
var Ct = {
	...bt,
	id: `heldenhaus`,
	name: `Zuhause`,
	w: 12,
	h: 9,
	tiles: [
		`============`,
		`=SS==Q===K==`,
		`=y________A=`,
		`=Y___mm___j=`,
		`=____mm_t__=`,
		`=____mm_t__=`,
		`=__________=`,
		`=X________X=`,
		`=====dd=====`
	],
	warps: [{
		x: 5,
		y: 8,
		to: `dorf`,
		tx: 7,
		ty: 12,
		dir: `down`
	}, {
		x: 6,
		y: 8,
		to: `dorf`,
		tx: 7,
		ty: 12,
		dir: `down`
	}],
	music: `house`,
	indoor: !0,
	cutTo: `_`
};
var wt = {
	...bt,
	id: `kammer`,
	name: `Die vergessene Kammer`,
	w: 15,
	h: 11,
	tiles: [
		`wwwwwwwwwwwwwww`,
		`wwwwwwwEwwwwhww`,
		`wcuuuuuuuuuuucw`,
		`wuuuvuuuuuvuuuw`,
		`wuauuuvvvuuuauw`,
		`wuuuuvuuuvuuuuw`,
		`wuuuuuvvvuuuuuw`,
		`wuuuvuuauuuvuuw`,
		`wcuuuuuuuuuuucw`,
		`wuuuuuuuuuuuuuw`,
		`wwwwwwwowwwwwww`
	],
	warps: [{
		x: 7,
		y: 10,
		to: `klippen`,
		tx: 14,
		ty: 7,
		dir: `down`
	}, {
		x: 12,
		y: 1,
		to: `pruefung`,
		tx: 7,
		ty: 19,
		dir: `up`,
		flag: `trialOpen`
	}],
	music: `chamber`,
	indoor: !0,
	cutTo: `u`
};
var Tt = {
	...bt,
	id: `pruefung`,
	name: `Die erste Prüfung`,
	w: 15,
	h: 21,
	tiles: [
		`wwwwwwwwwwwwwww`,
		`wwwwwwwwwwwwwww`,
		`wuuvuuu8uuuvuuw`,
		`wuuuuuuuuuuuuuw`,
		`wcuuuvuuuvuuucw`,
		`wuuuuuuuuuuuuuw`,
		`wwiwwww6wwwwwww`,
		`wuuuuuuuuuuuuuw`,
		`wuu4uuuuuuuuuuw`,
		`wuuuuuuuuuuuuuw`,
		`wwwwwuuuuuwwwww`,
		`wuuuuuuuuuuu!uw`,
		`wuuuuuuuuuuuuuw`,
		`wwwwiww5wwwwwww`,
		`wuuuuuuuuuuuuuw`,
		`wuu2uuuuuuu3uuw`,
		`wuuuuuuuuuuuuuw`,
		`wuuuuuu1uuuuuuw`,
		`wcuuuuuuuuuuucw`,
		`wuuuuuuuuuuuuuw`,
		`wwwwwwwowwwwwww`
	],
	warps: [{
		x: 7,
		y: 20,
		to: `kammer`,
		tx: 12,
		ty: 2,
		dir: `down`
	}],
	music: `trial`,
	indoor: !0,
	enemies: [{
		kind: `shadow`,
		x: 7,
		y: 4,
		group: `boss`
	}],
	blocks: [
		[5, 10],
		[6, 10],
		[7, 10],
		[8, 10],
		[9, 10]
	],
	cutTo: `u`
};
function Et() {
	let e = [
		xt(),
		St(),
		Ct,
		wt,
		Tt,
		...Xe(),
		...rt(),
		...dt(),
		...vt(),
		...k6Maps(),
		...k7Maps(),
		...k8Maps(),
		...k9Maps()
	];
	return Object.fromEntries(e.map((e) => [e.id, e]));
}
var Dt = `#1b1a2e`;
function Ot(e) {
	return e.map((e) => e + [...e].reverse().join(``));
}
function kt(e) {
	return e.map((e) => [...e].reverse().join(``));
}
function At(e, t, n) {
	let r = e.slice();
	return n.forEach((e, n) => r[t + n] = e), r;
}
var jt = {
	K: Dt,
	t: `#2a8088`,
	T: `#1c5761`,
	c: `#55b8b3`,
	y: `#e3a53c`,
	h: `#d94a5c`,
	H: `#8f2a48`,
	s: `#f4c7a1`,
	S: `#d99b78`,
	e: `#5d3b8f`,
	o: `#ff8a2a`,
	r: `#b8344a`,
	p: `#4a3566`,
	b: `#7a4a26`,
	B: `#4e2e18`
};
var Mt = [
	`...KKppKKbbBK...`,
	`...KbbBK.KKKK...`,
	`...KKKK.........`
];
var Nt = Ot([
	`.....KKK`,
	`....Kttt`,
	`...Ktctt`,
	`..Ktyhhh`,
	`..Kthhss`,
	`..KthseS`,
	`..Kthsss`,
	`...KHhss`,
	`..KTtyyo`,
	`.KTttTyy`,
	`.KsTtttr`,
	`..KTtytt`,
	`..KTtttt`,
	`...KKppK`,
	`...KbbBK`,
	`...KKKK.`
]);
var Pt = Ot([
	`.....KKK`,
	`....Kttt`,
	`...Ktctt`,
	`..Ktcttt`,
	`..KtTttt`,
	`..KTtttt`,
	`..KhTttt`,
	`...KhTtt`,
	`..KTttty`,
	`.KTtttty`,
	`.KsTttty`,
	`..KTttty`,
	`..KTyyyy`,
	`...KKppK`,
	`...KbbBK`,
	`...KKKK.`
]);
var Ft = [
	`......KKKKK.....`,
	`.....KttttttK...`,
	`....KtcttttttK..`,
	`...KttthhhhyyK..`,
	`...KtThhhssssK..`,
	`...KtThhsseSsK..`,
	`...KTthhsssssK..`,
	`....KThhHssSK...`,
	`...KTttyyoytK...`,
	`..KTtttTyyytK...`,
	`.KTtttttTtsK....`,
	`.KTttttttyyK....`,
	`KTtTtttttttK....`,
	`..KKKKKppKppK...`,
	`......KbbKbbBK..`,
	`......KKKKKKKK..`
];
var It = At(Ft, 14, [`.....KbbK.KbbK..`, `.....KKKK.KKKK..`]);
var Lt = {
	down: [
		Nt,
		At(Nt, 13, Mt),
		Nt,
		At(Nt, 13, kt(Mt))
	],
	up: [
		Pt,
		At(Pt, 13, Mt),
		Pt,
		At(Pt, 13, kt(Mt))
	],
	right: [
		Ft,
		It,
		Ft,
		It
	],
	left: [
		kt(Ft),
		kt(It),
		kt(Ft),
		kt(It)
	]
};
var Rt = Ot([
	`........`,
	`.....KKK`,
	`....Khhh`,
	`...Khhhh`,
	`...Khhss`,
	`...Khses`,
	`...Kssss`,
	`....KsSs`,
	`...KCccc`,
	`..KCcccc`,
	`..KsCccc`,
	`...KCccc`,
	`...KCcCc`,
	`....KppK`,
	`....KBBK`,
	`....KKKK`
]);
var zt = Ot([
	`........`,
	`........`,
	`........`,
	`........`,
	`.....KKK`,
	`...KKhhh`,
	`..Khhhhh`,
	`..KhKses`,
	`...Kssss`,
	`....KsSs`,
	`....KCcc`,
	`...KsCcc`,
	`....KCcc`,
	`....KCcC`,
	`....KppK`,
	`....KKKK`
]);
var Bt = Ot([
	`......KK`,
	`.....Khh`,
	`....KKhh`,
	`...Khhhh`,
	`...Khhss`,
	`...Khses`,
	`...Khsss`,
	`....KsSs`,
	`..KCcccc`,
	`.KCccccc`,
	`.KsCcccc`,
	`..KCdddd`,
	`..Kddddd`,
	`..KdDddd`,
	`...KKBBK`,
	`...KKKKK`
]);
var Vt = Ot([
	`........`,
	`.....KKK`,
	`....Kaaa`,
	`...Kaaaa`,
	`..KAAAAA`,
	`...Khses`,
	`...Kwsss`,
	`...Kwwww`,
	`...KCwww`,
	`..KCcccc`,
	`..KsCccc`,
	`...KCccc`,
	`...KCccc`,
	`....KppK`,
	`....KBBK`,
	`....KKKK`
]);
var Ht = {
	s: `#f2c49c`,
	S: `#d6986f`,
	e: `#2e2440`
};
var Ut = {
	k9mutter: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#e8c878`,
			c: `#f0ece0`,
			C: `#d0c8b8`,
			d: `#e8e4d8`,
			D: `#c8c0b0`,
			B: `#5a4a3a`
		}
	},
	k9grau: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#9a9a9a`,
			c: `#b0b0b0`,
			C: `#8a8a8a`,
			d: `#a0a0a0`,
			D: `#7a7a7a`,
			B: `#4a4a4a`
		}
	},
	k9grau2: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#8a8a8a`,
			c: `#9a9a9a`,
			C: `#7a7a7a`,
			p: `#6a6a6a`,
			B: `#404040`
		}
	},
	k9morvath: {
		rows: Vt,
		pal: {
			K: Dt,
			...Ht,
			a: `#4a2a6a`,
			A: `#341c4a`,
			h: `#4a4250`,
			w: `#5a5260`,
			c: `#22122e`,
			C: `#160a20`,
			p: `#140a1e`,
			B: `#0a0610`
		}
	},
	k7eryndor: {
		rows: Vt,
		pal: {
			K: Dt,
			...Ht,
			a: `#3a4a7a`,
			A: `#2a3560`,
			h: `#e8e8f0`,
			w: `#e8e8f0`,
			c: `#4a5a9a`,
			C: `#34407a`,
			p: `#2a2a3a`,
			B: `#1e1a22`
		}
	},
	k7mirela: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#c86a3a`,
			c: `#d8a040`,
			C: `#a87a2a`,
			d: `#6a8a5a`,
			D: `#4a6a40`,
			B: `#3b2a1e`
		}
	},
	k7oswin: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#6a5a4a`,
			c: `#3a5a8a`,
			C: `#2a4068`,
			p: `#3a3440`,
			B: `#2a1c12`
		}
	},
	k7tavi: {
		rows: zt,
		pal: {
			K: Dt,
			...Ht,
			h: `#e8d070`,
			c: `#9a6ad0`,
			C: `#7448a8`,
			p: `#5a4a6a`,
			B: `#3b2a1e`
		}
	},
	k7nell: {
		rows: zt,
		pal: {
			K: Dt,
			...Ht,
			h: `#4a2a1a`,
			c: `#4ab0a0`,
			C: `#2f8a7a`,
			p: `#3a5a6a`,
			B: `#3b2a1e`
		}
	},
	k7ana: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#d8c8a0`,
			c: `#e8e0f0`,
			C: `#b8a8d0`,
			d: `#8a7ab8`,
			D: `#6a5a98`,
			B: `#3b2a1e`
		}
	},
	sela: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#8a4f2a`,
			c: `#5c9a4a`,
			C: `#3e7334`,
			p: `#6b4a32`,
			B: `#3b2a1e`
		}
	},
	pim: {
		rows: zt,
		pal: {
			K: Dt,
			...Ht,
			h: `#e8c552`,
			c: `#3f78c8`,
			C: `#2b5596`,
			p: `#6b4a32`,
			B: `#3b2a1e`
		}
	},
	lio: {
		rows: zt,
		pal: {
			K: Dt,
			...Ht,
			h: `#a8552e`,
			c: `#e07a9a`,
			C: `#b4506f`,
			p: `#e07a9a`,
			B: `#3b2a1e`
		}
	},
	garrik: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#8e96a6`,
			c: `#a8423b`,
			C: `#7a2c27`,
			p: `#4b4452`,
			B: `#2e2a33`
		}
	},
	wenna: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#d6d3da`,
			c: `#7a4f9a`,
			C: `#563570`,
			d: `#4e5b78`,
			D: `#3a4560`,
			B: `#3b2a1e`
		}
	},
	odric: {
		rows: Vt,
		pal: {
			K: Dt,
			...Ht,
			a: `#6a5040`,
			A: `#4a3428`,
			h: `#d8d8e0`,
			w: `#d8d8e0`,
			c: `#7a5a3a`,
			C: `#5a4028`,
			p: `#3d3a4a`,
			B: `#2a1c12`
		}
	},
	hilde: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#c8a060`,
			c: `#8a3a3a`,
			C: `#6a2a2a`,
			p: `#4a3a3a`,
			B: `#2a1c12`
		}
	},
	joran: {
		rows: Rt,
		pal: {
			K: Dt,
			...Ht,
			h: `#3a2a20`,
			c: `#4a6a5a`,
			C: `#2f4a3e`,
			p: `#3a3440`,
			B: `#2a1c12`
		}
	},
	greis: {
		rows: Vt,
		pal: {
			K: Dt,
			...Ht,
			a: `#4a4450`,
			A: `#3a3540`,
			h: `#b8b4c0`,
			w: `#b8b4c0`,
			c: `#4a4058`,
			C: `#3a3046`,
			p: `#2e2a36`,
			B: `#1e1a22`
		}
	},
	ilka: {
		rows: Bt,
		pal: {
			K: Dt,
			...Ht,
			h: `#8a8494`,
			c: `#3e3a52`,
			C: `#2e2a40`,
			d: `#4a4458`,
			D: `#3a3446`,
			B: `#1e1a22`
		}
	},
	mara: {
		rows: zt,
		pal: {
			K: Dt,
			...Ht,
			h: `#5a4030`,
			c: `#6a5a7a`,
			C: `#4a3e5a`,
			p: `#4a3e5a`,
			B: `#1e1a22`
		}
	},
	waechter: {
		rows: Ot([
			`.....KKK`,
			`....Kggg`,
			`...KgGgg`,
			`...Kggmg`,
			`...KgeKg`,
			`...KgggG`,
			`..KKKggg`,
			`.KgggKgg`,
			`.KgGgggm`,
			`KggKgggg`,
			`KgmKgGgg`,
			`KggKgggg`,
			`.KKKgggg`,
			`...KgGgg`,
			`..KggggK`,
			`..KKKKKK`
		]),
		pal: {
			K: `#2a2c34`,
			g: `#8a8f98`,
			G: `#a8adb6`,
			m: `#5f9a4a`,
			e: `#7fe8ff`
		}
	},
	bren: {
		rows: Vt,
		pal: {
			K: Dt,
			...Ht,
			a: `#d6b04a`,
			A: `#a8862e`,
			h: `#e9e6ee`,
			w: `#e9e6ee`,
			c: `#3a5f8a`,
			C: `#284566`,
			p: `#3d3a4a`,
			B: `#3b2a1e`
		}
	}
};
var Wt = Ot([
	`........`,
	`........`,
	`........`,
	`........`,
	`........`,
	`........`,
	`.KK....K`,
	`KrrK..Kw`,
	`KrrK.KKr`,
	`.KKKKrrr`,
	`..KrrrRr`,
	`..KRrrrr`,
	`...KKKKK`,
	`...K.K.K`,
	`........`,
	`........`
]);
var Gt = {
	frames: [Wt, At(Wt, 13, [`..K.K.K..K.K.K..`])],
	pal: {
		K: Dt,
		r: `#e0603e`,
		R: `#b5402a`,
		w: `#ffffff`
	}
};
var Kt = Ot([
	`........`,
	`........`,
	`......Kl`,
	`.....Kll`,
	`......KK`,
	`....KKKK`,
	`...KmmMm`,
	`..KmmmmM`,
	`..KmwKmm`,
	`.KmmwKmm`,
	`.KmmmmmM`,
	`.KMmmmmm`,
	`..KMMmmm`,
	`...KKMMM`,
	`....KKKK`,
	`........`
]);
var qt = {
	frames: [Kt, At(Kt, 9, [
		`.KmmmmmmmmmmmmK.`,
		`KmmmmmmmmmmmmmmK`,
		`KMmmmmmmmmmmmmMK`,
		`.KMMmmmmmmmmMMK.`,
		`..KKKKKKKKKKKK..`,
		`................`
	])],
	pal: {
		K: Dt,
		m: `#6fbf4a`,
		M: `#4e9a3a`,
		l: `#9be36a`,
		w: `#ffffff`
	}
};
var Jt = {
	heart: {
		rows: [
			`.KK.KK.`,
			`KrrKrrK`,
			`KrwrrrK`,
			`KrrrrrK`,
			`.KrrrK.`,
			`..KrK..`,
			`...K...`
		],
		pal: {
			K: Dt,
			r: `#e2364a`,
			w: `#ffb3bd`
		}
	},
	heartEmpty: {
		rows: [
			`.KK.KK.`,
			`KddKddK`,
			`KdddddK`,
			`KdddddK`,
			`.KdddK.`,
			`..KdK..`,
			`...K...`
		],
		pal: {
			K: Dt,
			d: `#4a3a4e`
		}
	},
	shell: {
		rows: [
			`..KKKK..`,
			`.KwpwpK.`,
			`KwpwpwpK`,
			`KpwpwpwK`,
			`KwpwpwpK`,
			`.KKwpKK.`,
			`..KKKK..`
		],
		pal: {
			K: Dt,
			w: `#fff1e2`,
			p: `#f2a7a0`
		}
	},
	sword: {
		rows: [
			`.......Kw`,
			`......Kwg`,
			`.....Kwg.`,
			`....Kwg..`,
			`.y.Kwg...`,
			`..yKg....`,
			`..by.....`,
			`.b..y....`,
			`b........`
		],
		pal: {
			K: `#5d6577`,
			w: `#f1f4fa`,
			g: `#aeb7c8`,
			y: `#e3a53c`,
			b: `#7a4a26`
		}
	},
	pendant: {
		rows: [
			`..KKKK..`,
			`.KyyyyK.`,
			`KyKttKyK`,
			`KyKtcK..`,
			`KyKttK..`,
			`.KyyK.K.`,
			`..KK....`
		],
		pal: {
			K: Dt,
			y: `#e3a53c`,
			t: `#3fb9c6`,
			c: `#c8fbff`
		}
	},
	key: {
		rows: [
			`.KKK.....`,
			`KyyyK....`,
			`KyKyKKKKK`,
			`KyyyyyyyK`,
			`.KKK.KyKK`,
			`.....KK..`
		],
		pal: {
			K: Dt,
			y: `#d9a73a`
		}
	},
	fragment: {
		rows: [
			`...K...`,
			`..KcK..`,
			`.KcwcK.`,
			`KcwwwcK`,
			`.KcccK.`,
			`..KcK..`,
			`...K...`
		],
		pal: {
			K: `#2b5d8a`,
			c: `#7fe8ff`,
			w: `#ffffff`
		}
	},
	planks: {
		rows: [
			`KKKKKKKKK.`,
			`KbbbbbbbK.`,
			`KKKKKKKKK.`,
			`.KbbbbbbbK`,
			`.KKKKKKKKK`,
			`KbbbbbbbK.`,
			`KKKKKKKKK.`
		],
		pal: {
			K: `#4a2e17`,
			b: `#c8995a`
		}
	},
	woodkey: {
		rows: [
			`.KKK....`,
			`KwlwK...`,
			`KlKlKKKK`,
			`KwwwwwwK`,
			`.KKK.KwK`,
			`.....KK.`
		],
		pal: {
			K: `#2a1c12`,
			w: `#a8743e`,
			l: `#6fbf4a`
		}
	},
	seed: {
		rows: [
			`...l.l...`,
			`....l....`,
			`...KyK...`,
			`..KcycK..`,
			`.KccyccK.`,
			`KcyoyocyK`,
			`KccyocccK`,
			`.KcyccyK.`,
			`..KcccK..`,
			`...KKK...`
		],
		pal: {
			K: `#1b2a3a`,
			l: `#7fe86a`,
			y: `#f2c23c`,
			c: `#3fd0c0`,
			o: `#ffd27a`
		}
	},
	hstone: {
		rows: [
			`...KKK...`,
			`..KsssK..`,
			`.KssyssK.`,
			`KssyyyssK`,
			`KsyyoyysK`,
			`KssyyyssK`,
			`.KssyssK.`,
			`..KsssK..`,
			`...KKK...`
		],
		pal: {
			K: `#1b1a2e`,
			s: `#6a7a9a`,
			y: `#bff6ff`,
			o: `#ffffff`
		}
	},
	light: {
		rows: [
			`....y....`,
			`.y..w..y.`,
			`..ywwwy..`,
			`..wwcww..`,
			`ywwcccwwy`,
			`..wwcww..`,
			`..ywwwy..`,
			`.y..w..y.`,
			`....y....`
		],
		pal: {
			y: `#f2c23c`,
			w: `#fff2d0`,
			c: `#ffffff`
		}
	},
	page: {
		rows: [
			`KKKKKK.`,
			`KwwwwKK`,
			`KwggwwK`,
			`KwwwwwK`,
			`KwgggwK`,
			`KwwwwwK`,
			`KKKKKKK`
		],
		pal: {
			K: `#8a8070`,
			w: `#efe3c0`,
			g: `#8a8070`
		}
	},
	fragmentEmpty: {
		rows: [
			`...K...`,
			`..K.K..`,
			`.K...K.`,
			`K.....K`,
			`.K...K.`,
			`..K.K..`,
			`...K...`
		],
		pal: { K: `#4a5a7a` }
	}
};
function Yt(e, t) {
	let n = document.createElement(`canvas`);
	n.width = Math.max(...e.map((e) => e.length)), n.height = e.length;
	let r = n.getContext(`2d`);
	return e.forEach((e, n) => {
		for (let i = 0; i < e.length; i++) {
			let a = t[e[i]];
			a && (r.fillStyle = a, r.fillRect(i, n, 1, 1));
		}
	}), n;
}
function Xt(e) {
	let t = document.createElement(`canvas`);
	t.width = e.width, t.height = e.height;
	let n = t.getContext(`2d`);
	return n.drawImage(e, 0, 0), n.globalCompositeOperation = `source-in`, n.fillStyle = `#ffffff`, n.fillRect(0, 0, t.width, t.height), t;
}
function Zt(e) {
	let t = document.createElement(`canvas`);
	t.width = e.width, t.height = e.height;
	let n = t.getContext(`2d`);
	return n.drawImage(e, 0, 0), n.globalCompositeOperation = `source-atop`, n.fillStyle = `rgba(20, 8, 34, 0.82)`, n.fillRect(0, 0, t.width, t.height), t;
}
function Qt() {
	let e = {};
	for (let t of [
		`up`,
		`down`,
		`left`,
		`right`
	]) e[t] = Lt[t].map((e) => Yt(e, jt));
	let t = {};
	for (let [e, n] of Object.entries(Ut)) t[e] = Yt(n.rows, n.pal);
	let n = {};
	for (let [e, t] of Object.entries(Jt)) n[e] = Yt(t.rows, t.pal);
	let r = Gt.frames.map((e) => Yt(e, Gt.pal)), i = qt.frames.map((e) => Yt(e, qt.pal));
	return {
		heroShadow: e.down.map(Zt),
		hero: e,
		npc: t,
		crab: r,
		crabFlash: r.map(Xt),
		moos: i,
		moosFlash: i.map(Xt),
		moosDark: i.map(Zt),
		icon: n
	};
}
var $t = [
	`6,23`,
	`31,21`,
	`16,27`
];
var en = [
	`2,19`,
	`20,19`,
	`2,25`
];
var A = [
	[13, 4],
	[8, 3],
	[4, 2]
];
var tn = [
	2,
	0,
	1
];
var nn = [
	7,
	11,
	15
];
var rn = (e, t, n) => n.filter((n) => e.flags[`${t}_${n.replace(`,`, `_`)}`]).length;
var an = (e) => rn(e, `sign`, $t);
var on = (e) => rn(e, `klang`, en);
var sn = (e) => [
	`hutA`,
	`hutB`,
	`hutC`
].filter((t) => e.inspected.includes(t)).length;
var cn = (e) => [
	`w1`,
	`w2`,
	`w3`
].filter((t) => e.inspected.includes(t)).length;
function ln(e) {
	return e < 25 ? 1 : e < 29 ? 2 : e < 31 ? 3 : e < 35 ? 4 : 5;
}
function un(e) {
	switch (e.step) {
		case 20: return `Untersuche den verlassenen Rastplatz.`;
		case 21: return `Finde das alte Tagebuch.`;
		case 22: return e.items.planks ? `Repariere den kaputten Holzsteg.` : `Hol Bretter vom Holzstapel und repariere den Steg.`;
		case 23: return `Überquere den Fluss.`;
		case 24: return `Überzeuge den steinernen Wächter am Waldeingang.`;
		case 25: return `Finde die drei versteckten Waldzeichen (${an(e)}/3).`;
		case 26: return `Durchquere das Labyrinth und besiege die Schattenwesen.`;
		case 27: return `Folge den geheimnisvollen Stimmen.`;
		case 28: return `Folge dem Pfad tiefer in den Wald.`;
		case 29: return sn(e) < 3 ? `Durchsuche die drei verlassenen Häuser (${sn(e)}/3).` : e.items.woodkey ? `Lies die geheimnisvolle Nachricht.` : `Öffne die verschlossene Truhe.`;
		case 30: return `Öffne den geheimen Zugang unter dem Dorf.`;
		case 31: return `Finde die drei Klangsteine (${on(e)}/3).`;
		case 32: return `Löse das Klangrätsel am Altar.`;
		case 33: return `Überwinde die beweglichen Wurzeln.`;
		case 34: return `Finde das zweite Erinnerungsfragment.`;
		case 35: return `Besiege den verwurzelten Wächter!`;
		default: return `Nächstes Ziel: Das vergessene Archiv finden.`;
	}
}
function dn(e, t) {
	let n = [], r = e.flags;
	if (t === `dorf` && r.chapter1Done && n.push([
		0,
		18,
		`:`
	]), t === `waldweg` && (r.bridgeFixed && n.push([
		15,
		11,
		`P`
	], [
		16,
		11,
		`P`
	], [
		17,
		11,
		`P`
	]), r.diary && n.push([
		21,
		7,
		`.`
	])), t === `fluesterwald`) {
		for (let e of $t) r[`sign_${e.replace(`,`, `_`)}`] && n.push([...e.split(`,`).map(Number), `|`]);
		r.voicesDone && n.push([
			3,
			0,
			`ü`
		]);
	}
	if (t === `huette_b` && r.chestOpen && n.push([
		4,
		2,
		"`"
	]), t === `tempel`) {
		for (let e of en) r[`klang_${e.replace(`,`, `_`)}`] && n.push([...e.split(`,`).map(Number), `u`]);
		for (let e of [
			`4,20`,
			`18,20`,
			`4,25`
		]) r[`crack_${e.replace(`,`, `_`)}`] && n.push([...e.split(`,`).map(Number), `u`]);
	}
	return n;
}
function fn(e, t) {
	return t !== `fluesterwald` || e.step !== 27 ? null : A[cn(e)] ?? null;
}
var pn = {
	waldweg: `09@/[L`,
	fluesterwald: `<|>;`,
	namenlos: `$õ`,
	huette_a: `ÄSyYKAtX`,
	huette_b: "{`SKyYtjX",
	huette_c: `}SAKyYX`,
	tempel: `*^8c?`
};
var mn = [{
	id: `waechter`,
	name: `Steinerner Wächter`,
	map: `waldweg`,
	sprite: `waechter`,
	pos: (e) => e.flags.guardianPassed ? [2, 10] : [2, 11],
	news: (e) => e.step === 24,
	talk: async (e) => {
		let t = e.save;
		t.flags.guardianPassed ? await e.say(`Steinerner Wächter`, `Geh nur. Die Bäume warten auf dich.`) : t.step < 24 ? await e.say(``, `Eine moosbewachsene Steinstatue. Ihre Augen glimmen schwach, als würde sie dich beobachten.`) : (await e.say(`Steinerner Wächter`, `Halt, Wanderer. Seit hundert Jahren hat kein Mensch diesen Wald betreten.`), await e.ask(`Steinerner Wächter`, `Was hast du verloren?`, [
			`Meine Erinnerungen.`,
			`Ich suche die Wahrheit.`,
			`Nichts.`
		]) === 1 ? (await e.say(w, `Ich suche die Wahrheit.`), await e.say(`Steinerner Wächter`, `…`), await e.say(`Steinerner Wächter`, `Dann geh. Doch hüte dich: Der Wald erinnert sich an alles – auch an das, was du vergessen hast.`), e.sfx(`rumble`), e.shake(.6), await e.moveNpc(`waechter`, [[2, 10]]), t.flags.guardianPassed = !0, e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Der vergessene Weg`, 2.6), e.setStep(25)) : (await e.say(`Steinerner Wächter`, `Das ist nicht die Antwort, die dein Herz kennt. Denk nach, Wanderer.`), await e.luma(`Erinnerst du dich an die Frau vor dem Tor? »Jemand, der sich nicht vor der Wahrheit fürchtet …«`)));
	}
}];
async function hn(e) {
	let t = e.save, n = e.map.id;
	n === `waldweg` && t.step === 19 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Kapitel 2`, `Der Wald der verlorenen Stimmen`, 3.4), await e.banner(`Abschnitt 1`, `Der vergessene Weg`, 2.6), await e.think(`Marnhollow liegt hinter mir. Vor mir: der alte Weg zum Wald.`), await e.luma(`Sieh mal, dort drüben – ein Lagerplatz. Jemand war vor uns hier.`), e.setStep(20)), n === `fluesterwald` && t.step === 25 && !t.flags.forestVisited && (t.flags.forestVisited = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Die flüsternden Bäume`, 2.6), await e.voice(`… ${w} …`), await e.voice(`… hier … wir sind hier …`), await e.think(`Stimmen … aus den Bäumen. Einige rufen meinen Namen.`), await e.luma(`Siehst du die Ranken im Norden? Drei Waldzeichen öffnen sie. Sie sind irgendwo in den Bäumen versteckt.`)), n === `namenlos` && t.step === 28 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Das Dorf ohne Namen`, 2.6), await e.think(`Ein Dorf … mitten im Wald. Kein Schild, kein Name. Als hätte es nie existiert.`), await e.luma(`Hier hat einmal eine ganze Gemeinschaft gelebt. Sieh dich in den Häusern um.`), e.setStep(29)), n === `tempel` && t.step === 30 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Der Tempel der Stimmen`, 2.6), await e.luma(`Hörst du das? Die Steine hier unten … sie summen leise.`), await e.luma(`Drei Klangsteine fehlen auf den Säulen. Und manche Wände hier sind brüchig – vielleicht verbergen sie etwas.`), e.setStep(31));
}
async function gn(e) {
	let t = e.save;
	t.step === 29 && sn(t) >= 3 && t.items.woodkey && t.flags.message && (await e.think(`Der Holzschlüssel … und die Nachricht sprach von einer Luke beim alten Baum in der Mitte des Dorfes.`), e.setStep(30));
}
function _n(e, t) {
	e.save.inspected.includes(t) || (e.save.inspected.push(t), e.sfx(`confirm`), e.refreshObjective());
}
async function vn(e, t, n, r) {
	let i = e.save, a = i.flags, o = e.map.id, s = `${n}_${r}`;
	if (o === `waldweg`) {
		switch (t) {
			case `0`:
				await e.say(``, `Ein verlassenes Zelt. Die Decken sind feucht, ein Rucksack liegt umgekippt im Gras – leer.`), i.inspected.includes(`zelt`) || i.inspected.push(`zelt`);
				break;
			case `9`:
				await e.say(``, `Eine Feuerstelle. Die Asche ist kalt. Wer hier gelagert hat, ist überstürzt aufgebrochen.`), i.inspected.includes(`feuer`) || i.inspected.push(`feuer`);
				break;
			case `@`:
				i.step >= 22 && !i.items.planks && !a.bridgeFixed ? (await e.giveItem(`planks`, `Bretter`, `Kräftige, trockene Bretter. Damit lässt sich ein Steg flicken.`), e.refreshObjective()) : await e.say(``, `Ein ordentlich aufgeschichteter Holzstapel.`);
				return;
			case `/`:
				if (!i.items.planks) {
					await e.say(``, `Der Holzsteg ist zerbrochen. Mehrere Bretter fehlen, der Rest ist morsch.`);
					return;
				}
				await e.system(`Du legst die Bretter über die Lücken und befestigst sie gut.`);
				for (let t = 0; t < 3; t++) e.sfx(`push`), await e.wait(.3);
				a.bridgeFixed = !0, i.items.planks = !1;
				for (let t of [
					15,
					16,
					17
				]) e.setTile(t, 11, `P`);
				await e.think(`So sollte er halten.`), i.step < 23 && e.setStep(23);
				return;
			case `[`:
				a.diary = !0, e.setTile(n, r, `.`), e.sfx(`item`), await e.say(``, `Du findest ein altes Tagebuch. Die Seiten sind feucht, aber lesbar:`), await e.say(``, `»Tag 12 – Der Steg über den Fluss ist morsch. Ich habe Bretter am Holzstapel beim Lager aufgeschichtet, um ihn morgen zu flicken.«`), await e.say(``, `»Tag 13 – Die Stimmen aus dem Wald sind lauter geworden. Sie rufen Namen. Meinen Namen. Und einen, den ich nicht kenne: ${w}.«`), await e.say(``, `»Tag 14 – Der steinerne Wächter am Waldrand hat zu mir gesprochen. Er fragte, was ich verloren habe. Ich wusste keine Antwort.«`), await e.say(``, `Die restlichen Seiten sind leer.`), await e.think(`Mein Name … in einem fremden Tagebuch?`), await e.luma(`Wer das geschrieben hat, wollte über den Fluss. Die Bretter beim Holzstapel – vielleicht liegen sie noch dort.`), i.step < 22 && e.setStep(22);
				return;
			case `L`:
				await e.say(``, `Eine alte Steinsäule mit verwitterten Zeichen. Hier beginnt der Wald.`);
				return;
		}
		i.step === 20 && i.inspected.includes(`zelt`) && i.inspected.includes(`feuer`) && (await e.think(`Jemand hat hier alles stehen und liegen lassen … Vielleicht hat er noch etwas versteckt? Im Gebüsch vielleicht.`), e.setStep(21));
	} else if (o === `fluesterwald`) {
		if (t === `<`) {
			a[`sign_${s}`] = !0, e.setTile(n, r, `|`), e.sfx(`secret`), e.pendantFlicker();
			let t = an(i);
			await e.system(`Ein Waldzeichen leuchtet auf! (${t}/3)`), e.refreshObjective(), t >= 3 && !a.signs3 && (a.signs3 = !0, e.sfx(`rumble`), e.shake(1), await e.system(`Ein Rauschen geht durch den Wald. Die Runen-Ranke im Norden weicht zurück!`), await e.luma(`Dahinter liegt ein Labyrinth aus Bäumen. Und ich spüre Schatten darin … sei vorsichtig.`), i.step < 26 && e.setStep(26));
			return;
		}
		t === `|` ? await e.say(``, `Das Waldzeichen glüht warm in der Rinde.`) : t === `>` ? await e.say(``, `Eine Wand aus dichten Ranken. Drei leere Runen sind in sie eingeflochten.`) : t === `;` && await e.say(``, `Schatten winden sich wie Dornen über den Weg. Solange die Schattenwesen hier lauern, kommst du nicht durch.`);
	} else if (o === `namenlos`) {
		if (t === `õ`) {
			await e.say(``, `Hinter dem Fenster flackert ein Licht. Doch drinnen ist niemand.`);
			return;
		}
		if (t === `$`) {
			if (!i.items.woodkey) {
				await e.say(``, `Eine schwere Holzluke im Boden, gleich neben dem alten Baum. Ein kleines Schloss hält sie zu.`);
				return;
			}
			await e.say(``, `Der kleine Holzschlüssel passt. Knarrend öffnet sich die Luke – darunter führt eine Leiter in die Tiefe.`), e.sfx(`door`), a.hatchOpen = !0, e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Das Dorf ohne Namen`, 2.6), i.step < 30 && e.setStep(30);
		}
	} else {
		if (o.startsWith(`huette_`)) switch (t) {
			case `Ä`:
				_n(e, `hutA`), await e.say(``, `Ein altes Familienbild: ein Mann, eine Frau und ein kleines Kind vor genau diesem Haus.`), a.picture = !0, await e.luma(`Diese Frau … ich kenne sie. Ich weiß, dass ich sie kenne!`), await e.say(w, `Luma? Wer ist sie?`), await e.luma(`Ich … es ist weg. Als hätte jemand die Erinnerung ausgelöscht, genau in dem Moment, als ich nach ihr greifen wollte.`), await e.say(``, `Auf der Rückseite steht in sauberer Schrift: »Für unsere Truhe: Blatt – Mond – Welle.«`), await gn(e);
				return;
			case `{`: {
				_n(e, `hutB`), await e.say(``, `Eine schwere, verschlossene Truhe. Ihr Schloss besteht aus drei Scheiben mit Symbolen.`), a.picture || await e.think(`Drei Symbole … Vielleicht steht der Code irgendwo in den anderen Häusern.`);
				let t = [
					`Blatt`,
					`Mond`,
					`Welle`,
					`Stern`
				], i = await e.ask(``, `Erste Scheibe:`, t), o = await e.ask(``, `Zweite Scheibe:`, t), s = await e.ask(``, `Dritte Scheibe:`, t);
				i === 0 && o === 1 && s === 2 ? (e.sfx(`secret`), a.chestOpen = !0, e.setTile(n, r, "`"), await e.system(`Klick! Die Truhe springt auf.`), await e.giveItem(`woodkey`, `Kleiner Holzschlüssel`, `Ein schlichter Schlüssel aus dunklem Holz. In den Griff ist ein Blatt geschnitzt.`)) : (e.sfx(`wrong`), await e.system(`Klack. Die Scheiben drehen sich zurück. Das war nicht der richtige Code.`)), await gn(e);
				return;
			}
			case "`":
				await e.say(``, `Die Truhe ist leer.`);
				return;
			case `}`:
				_n(e, `hutC`), a.message = !0, await e.say(``, `Auf dem Tisch liegt eine Nachricht. Die Tinte ist verblasst:`), await e.say(``, `»Wenn das Vergessen kommt, nehmt nur mit, was ihr tragen könnt. Der Weg in den Tempel liegt unter der Luke beim alten Baum.«`), await e.say(``, `»Der Holzschlüssel öffnet sie. Und vergesst einander nicht.«`), await e.think(`Keine Unterschrift. Der Name wurde ausgekratzt – wie überall in diesem Dorf.`), await gn(e);
				return;
			case `S`:
				await e.say(``, `Bücher ohne Titel. Jemand hat die Namen von allen Buchrücken gekratzt.`);
				return;
			case `y`:
			case `Y`:
				await e.say(``, `Ein Bett, sorgfältig gemacht – als wollte jemand bald zurückkehren.`);
				return;
			case `t`:
				await e.say(``, `Ein Tisch mit drei Tellern. Staub liegt darauf.`);
				return;
			case `K`:
				await e.say(``, `Ein kalter Ofen.`);
				return;
			default:
				await e.say(``, `Nichts als Staub und Stille.`);
				return;
		}
		if (o === `tempel`) switch (t) {
			case `*`: {
				a[`klang_${s}`] = !0, e.setTile(n, r, `u`), e.sfx(`note${en.indexOf(`${n},${r}`)}`);
				let t = on(i);
				await e.system(`Du findest einen Klangstein! Er summt leise in deiner Hand. (${t}/3)`), e.refreshObjective(), t >= 3 && i.step <= 31 && (await e.think(`Die drei Säulen in der Halle … die Steine gehören dort hinauf.`), e.sfx(`secret`), await e.system(`Die Klangsteine schweben zurück auf ihre Säulen.`), e.setStep(32));
				return;
			}
			case `^`:
				if (on(i) < 3) {
					await e.say(``, `Ein Altar mit drei Mulden. Etwas fehlt hier noch.`);
					return;
				}
				if (a.klangSolved) {
					await e.say(``, `Der Altar schweigt. Sein Lied ist gesungen.`);
					return;
				}
				await e.system(`Der Altar beginnt zu summen. Drei Säulen antworten …`), await e.playMelody(tn.map((e) => [nn[e], 20])), a.melodyHeard = !0, yn = [], await e.think(`Drei Töne. Ich muss die Klangsäulen in derselben Reihenfolge mit dem Schwert anschlagen.`);
				return;
			case `8`: return xn(e);
			case `c`:
				await e.say(``, `Kristalle, durch die ein warmes, grünes Licht pulsiert.`);
				return;
			case `?`:
				await e.say(``, `Ein Symbol in Form eines Samens – vorher war es nicht zu sehen.`);
				return;
		}
	}
}
var yn = [];
function bn(e, t) {
	let n = e.save, r = nn.indexOf(t);
	return r < 0 || on(n) < 3 || (e.sfx(`note${r}`), n.flags.klangSolved || !n.flags.melodyHeard) ? null : (yn.push(r), tn.slice(0, yn.length).every((e, t) => e === yn[t]) ? yn.length < tn.length ? null : (yn = [], async () => {
		n.flags.klangSolved = !0, await e.wait(.6), e.sfx(`secret`), e.sfx(`rumble`), e.shake(1), await e.system(`Die drei Töne verschmelzen zu einem Klang. Das Klangtor im Norden öffnet sich!`), await e.luma(`Die Steine singen wieder … Dahinter bewegt sich etwas. Wurzeln?`), e.setStep(33);
	}) : (yn = [], async () => {
		await e.wait(.4), e.sfx(`wrong`), await e.system(`Die Säulen verstummen. Hör dir die Melodie am Altar noch einmal an.`);
	}));
}
async function xn(e) {
	let t = e.save;
	t.flags.frag2 ? await e.say(``, `Der Sockel ist leer.`) : t.step === 35 ? (await e.system(`Die Wurzeln regen sich erneut …`), e.startBoss()) : t.step === 34 && (await e.system(`Auf dem Sockel liegt ein Splitter aus Licht. Als ${w} das Fragment berührt, sieht er eine Erinnerung …`), await e.vision(`assembly`, [], async () => {
		await e.say(`Unbekannte Frau`, `Wir dürfen niemals vergessen, wer wir waren.`), await e.say(`Unbekannte Frau`, `Denn ohne unsere Vergangenheit verlieren wir auch unsere Zukunft.`), await e.system(`Hinter ihr steht eine dunkle Gestalt.`);
	}), await e.luma(`Diese Frau … das ist dieselbe wie auf dem Familienbild!`), await e.system(`Als ${w} das Fragment aufnehmen will, bebt plötzlich der ganze Tempel.`), e.shake(1.2), e.sfx(`boss`), await e.wait(.8), await e.system(`Wurzeln schießen aus dem Boden und reißen das Fragment fort!`), e.startBoss(), await e.banner(`Bosskampf`, `Der verwurzelte Wächter`, 2.4), await e.luma(`Der Wächter des Waldes! Ein dunkler Kristall in seiner Brust beherrscht ihn – dort ist er verwundbar!`), await e.luma(`Weich seinen Wurzeln und Dornen aus. Wenn er sich duckt, schlag zu!`), e.setStep(35));
}
async function Sn(e) {
	let t = e.save;
	e.music(`temple`), await e.wait(1), await e.system(`Der dunkle Kristall in der Brust des Wächters zerspringt!`), t.fragments = Math.max(t.fragments, 2), t.flags.frag2 = !0, await e.giveFragment(`Zweites Erinnerungsfragment`, `Es fügt sich zu dem ersten in deinen Anhänger. Zwei Lichter leuchten jetzt darin.`), await e.say(`Wächter des Waldes`, `Du hast mich befreit. Der dunkle Kristall hat mich gefangen gehalten – länger, als dieser Wald alt ist.`), await e.say(`Wächter des Waldes`, `Nimm dies als Dank. Ein Samen aus der Zeit, als dieser Wald noch sang.`), await e.giveItem(`seed`, `Erinnerungs-Samen`, `Damit kannst du verborgene Symbole und geheime Wege sichtbar machen.`), await e.say(`Wächter des Waldes`, `Du warst schon einmal hier, ${w}.`), await e.say(`Wächter des Waldes`, `Doch jemand hat deine Erinnerung daran ausgelöscht.`), await e.say(w, `Ich … war schon einmal hier?`), await e.system(`Der Erinnerungs-Samen in deiner Hand beginnt zu leuchten …`), t.flags.seed = !0, e.sfx(`secret`), e.pendantFlicker(), await e.think(`An der Wand … ein Symbol, das vorher nicht da war. Ein verborgener Weg nach draußen!`), await e.darkVoice(`Zwei Erinnerungen hast du gefunden.`), await e.darkVoice(`Doch je mehr du erfährst, desto mehr wirst du verlieren.`), await e.luma(`Es weiß genau, wo wir sind …`), e.setStep(36), t.flags.chapter2Done = !0, await e.endChapter(1);
}
function Cn(e, t, n) {
	let r = e.save, i = e.map.id;
	if (i === `waldweg` && r.step === 23 && t <= 14) return async () => {
		await e.think(`Geschafft! Und dort vorne, zwischen den Steinsäulen … eine Statue?`), e.setStep(24);
	};
	if (i === `fluesterwald`) {
		let a = fn(r, i);
		if (a && a[0] === t && a[1] === n) {
			let t = cn(r);
			return r.inspected.push(`w${t + 1}`), async () => {
				e.sfx(`voice`), t === 0 ? await e.voice(`… hier entlang …`) : t === 1 ? await e.voice(`… komm näher, ${w} …`) : (await e.voice(`${w} … warum hast du mich damals allein gelassen?`), await e.say(w, `Wer … wer bist du? Ich kenne diese Stimme!`), await e.luma(`Hör nicht hin, ${w}! Dieser Wald kann deine Ängste und Erinnerungen gegen dich einsetzen.`), await e.luma(`Nicht alles, was du hier hörst, ist wahr. Komm – dort hinten öffnet sich ein Pfad.`), r.flags.voicesDone = !0, e.setTile(3, 0, `ü`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Die flüsternden Bäume`, 2.6), e.setStep(28));
			};
		}
	}
	if (i === `tempel`) {
		if (r.step === 33 && n <= 10) return async () => {
			await e.think(`Durch die Wurzeln geschafft! Dort oben auf dem Sockel – das Fragment!`), e.setStep(34);
		};
		if (r.step === 35 && n <= 8 && !e.bossActive()) return async () => {
			await e.system(`Die Wurzeln regen sich erneut …`), e.startBoss();
		};
	}
	return null;
}
function wn(e, t) {
	return t === `maze` ? async () => {
		await e.wait(.6), e.sfx(`secret`), await e.system(`Die Schattenbarriere am Ausgang des Labyrinths löst sich auf.`), await e.voice(`… folge uns …`), await e.think(`Die Stimmen … sie wollen, dass ich ihnen folge.`), e.setStep(27);
	} : null;
}
var Tn = [
	`Nachdem ${w} den Wächter des Waldes besiegt hat, besitzt er nun zwei Erinnerungsfragmente und den geheimnisvollen Erinnerungs-Samen.`,
	`Luma erklärt ihm, dass es einen Ort gibt, an dem die Geschichte der alten Welt aufbewahrt wurde: das vergessene Archiv.`,
	`Es liegt tief unter einem gewaltigen Gebirge und wurde vor langer Zeit verschlossen.`,
	`„Dort findest du Antworten, ${w}. Vielleicht erfährst du endlich, warum dein Zeichen überall auftaucht.“`,
	`${w} macht sich auf den Weg zum Gebirge. Doch je näher er dem Archiv kommt, desto mehr Erinnerungen aus seiner Kindheit kehren zurück.`
];
var En = [
	`odric`,
	`hilde`,
	`joran`
];
var Dn = [
	`4,19`,
	`8,25`,
	`31,19`
];
var On = [
	`4,7`,
	`19,11`,
	`6,19`
];
var kn = {
	α: {
		name: `Blauer Stein`,
		socket: `Α`,
		text: `Ein blauer Erinnerungsstein. Er riecht nach Salz, und in ihm rauscht leise das Meer.`
	},
	β: {
		name: `Grüner Stein`,
		socket: `Β`,
		text: `Ein grüner Erinnerungsstein. In ihm flüstern Blätter wie in einem alten Wald.`
	},
	γ: {
		name: `Grauer Stein`,
		socket: `Γ`,
		text: `Ein grauer Erinnerungsstein, kalt wie ein Berggipfel im Winter.`
	}
};
var An = {
	Α: `einer Welle`,
	Β: `eines Baumes`,
	Γ: `eines Berges`
};
var jn = {
	6: {
		goal: 0,
		start: 2
	},
	9: {
		goal: 1,
		start: 0
	},
	12: {
		goal: 2,
		start: 1
	}
};
var Mn = (e) => e.replace(`,`, `_`);
var Nn = (e) => En.filter((t) => e.inspected.includes(`npc_${t}`)).length;
var Pn = (e) => Dn.filter((t) => e.flags[`light_${Mn(t)}`]).length;
var Fn = (e) => On.filter((t) => e.flags[`page_${Mn(t)}`]).length;
var In = (e) => Object.values(kn).filter((t) => e.flags[`placed_${t.socket}`]).length;
function Ln(e) {
	let t = {};
	for (let [n, r] of Object.entries(jn)) t[Number(n)] = e.vars?.[`panel_${n}`] ?? r.start;
	return t;
}
function Rn(e) {
	return e < 41 ? 1 : e < 45 ? 2 : e < 48 ? 3 : e < 53 ? 4 : 5;
}
function zn(e) {
	switch (e.step) {
		case 37: return `Erkunde die Bergsiedlung und sprich mit den Bewohnern (${Nn(e)}/3).`;
		case 38: return `Lege den verschütteten Bergpfad frei.`;
		case 39: return `Überquere die alte Steinbrücke.`;
		case 40: return `Finde das geheimnisvolle Tor im Felsen.`;
		case 41: return `Finde den Eingang zur Kristallhöhle.`;
		case 42: return `Aktiviere die drei Lichtschalter (${Pn(e)}/3).`;
		case 43: return `Überquere den unterirdischen Fluss.`;
		case 44: return `Öffne das verschlossene Archivtor.`;
		case 45: return `Untersuche das Archiv und finde drei Archivseiten (${Fn(e)}/3).`;
		case 46: return `Finde den geheimen Raum hinter einem Bücherregal.`;
		case 47: return `Aktiviere das alte Erinnerungsgerät.`;
		case 48: return `Setze die Erinnerungssteine in die richtigen Sockel (${In(e)}/3).`;
		case 49: return `Setze die Bilder aus der Vergangenheit richtig zusammen.`;
		case 50: return `Öffne die verborgene Tür.`;
		case 51: return `Besiege das Schattenwesen.`;
		case 52: return `Aktiviere die letzte Aufzeichnung.`;
		case 53: return `Besiege den Hüter des Archivs!`;
		default: return `Nächstes Ziel: Der Macht hinter dem Vergessen begegnen.`;
	}
}
function Bn(e, t) {
	let n = e.flags, r = [], i = (e) => e.split(`,`).map(Number);
	if (t === `namenlos` && n.chapter2Done && r.push([
		15,
		0,
		`:`
	], [
		15,
		1,
		`:`
	]), t === `hoehlen`) {
		n.seedCave && r.push([
			11,
			21,
			`ů`
		]);
		for (let e of Dn) n[`light_${Mn(e)}`] && r.push([...i(e), `Ł`]);
		n.lightsAll && r.push([
			18,
			12,
			`ŧ`
		], [
			18,
			13,
			`ŧ`
		], [
			18,
			14,
			`ŧ`
		]);
	}
	if (t === `archiv`) {
		for (let e of On) n[`page_${Mn(e)}`] && r.push([...i(e), `ŕ`]);
		n.secretShelf && r.push([
			23,
			11,
			`ŕ`
		]);
	}
	if (t === `pruefkammer3`) {
		let e = {
			α: [4, 28],
			β: [18, 28],
			γ: [8, 27]
		}, t = {
			Α: [6, 24],
			Β: [11, 24],
			Γ: [16, 24]
		};
		for (let t of Object.keys(kn)) n[`has_${t}`] && r.push([...e[t], `u`]);
		for (let e of Object.keys(t)) n[`placed_${e}`] && r.push([...t[e], `δ`]);
		n.stonesDone3 && r.push([
			11,
			22,
			`u`
		]), n.hiddenDoor3 && r.push([
			16,
			16,
			`u`
		]), n.arenaOpen3 && r.push([
			11,
			10,
			`u`
		]);
	}
	return r;
}
var Vn = {
	bergpfad: `Ω9Xõ`,
	hoehlen: `śÐc`,
	archiv: `¶ğŝ©ý`,
	pruefkammer3: `αβγΑΒΓδπiś©c`
};
async function Hn(e, t) {
	let n = e.save;
	n.inspected.includes(`npc_${t}`) || (n.inspected.push(`npc_${t}`), e.refreshObjective()), n.step === 37 && Nn(n) >= 3 && (await e.think(`Ein Tor tief im Felsen … und ein Junge mit meinem Zeichen. Ich muss dieses Tor finden.`), await e.luma(`Der Pfad nach Norden ist verschüttet. Vielleicht lassen sich die Felsblöcke verschieben.`), e.setStep(38));
}
var Un = [
	{
		id: `odric`,
		name: `Alter Bergbewohner`,
		map: `bergpfad`,
		sprite: `odric`,
		pos: () => [15, 30],
		news: (e) => e.step === 37 && !e.inspected.includes(`npc_odric`),
		talk: async (e) => {
			e.save.step > 37 ? await e.say(`Alter Bergbewohner`, `Geh vorsichtig, Junge. Die Steinbrücke ist älter als jeder hier oben.`) : (await e.say(`Alter Bergbewohner`, `Ein Fremder, so hoch oben? … Warte. Zeig mir deinen Anhänger.`), e.pendantFlicker(), await e.say(`Alter Bergbewohner`, `Dieses Zeichen … Ich habe es schon einmal gesehen. Ein Junge trug es, als das Archiv geschlossen wurde.`), await e.say(w, `Wer war dieser Junge?`), await e.say(`Alter Bergbewohner`, `Das weiß ich nicht mehr. Es ist, als hätte jemand diese Erinnerung aus meinem Kopf gerissen.`), await Hn(e, `odric`));
		}
	},
	{
		id: `hilde`,
		name: `Hilde`,
		map: `bergpfad`,
		sprite: `hilde`,
		pos: () => [9, 31],
		news: (e) => e.step === 37 && !e.inspected.includes(`npc_hilde`),
		talk: async (e) => {
			await e.say(`Hilde`, `Willkommen in der Siedlung. Viel gibt es hier nicht – Schnee, Stein und alte Geschichten.`), await e.say(`Hilde`, `Meine Großmutter sagte, tief im Felsen liege ein gewaltiges Tor. Wer davor steht, hört die Stimmen der alten Welt.`), await Hn(e, `hilde`);
		}
	},
	{
		id: `joran`,
		name: `Joran`,
		map: `bergpfad`,
		sprite: `joran`,
		pos: () => [24, 31],
		news: (e) => e.step === 37 && !e.inspected.includes(`npc_joran`),
		talk: async (e) => {
			await e.say(`Joran`, `Der Weg zum Tor? Ein Steinschlag hat den Pfad verschüttet. Die Blöcke sind schwer, aber man kann sie schieben.`), await e.say(`Joran`, `Und dahinter kommt die alte Steinbrücke. Schau nicht nach unten.`), await Hn(e, `joran`);
		}
	}
];
async function Wn(e) {
	let t = e.save, n = e.map.id;
	n === `bergpfad` && t.step === 36 && (await e.storyPages(Tn), e.music(`mountain`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 3`, `Das Geheimnis der alten Zeit`, 3.4), await e.banner(`Abschnitt 1`, `Der Weg zum alten Gebirge`, 2.6), await e.think(`Schnee … und Rauch aus Schornsteinen. Eine Siedlung, hoch oben im Gebirge.`), await e.luma(`Lass uns mit den Bewohnern sprechen. Vielleicht wissen sie, wo der Eingang zum Archiv liegt.`), e.setStep(37)), n === `hoehlen` && t.step === 41 && !t.flags.cavesVisited && (t.flags.cavesVisited = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Die Höhlen der Echos`, 2.6), await e.luma(`Hier unten ist alles still … zu still. Irgendwo muss es einen Weg zur Kristallhöhle geben.`), await e.luma(`Siehst du die steinerne Schale dort? Vielleicht reagiert sie auf deinen Erinnerungs-Samen.`)), n === `archiv` && t.step === 45 && !t.flags.archiveVisited && (t.flags.archiveVisited = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Das vergessene Archiv`, 2.6), await e.think(`Eine Bibliothek … so groß wie ein ganzes Dorf. Und so vieles davon ist zerstört.`), await e.luma(`Sieh dich um. Vielleicht sind noch Seiten aus den alten Aufzeichnungen übrig.`)), n === `pruefkammer3` && t.step === 48 && !t.flags.chamberVisited && (t.flags.chamberVisited = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Die Prüfung der Wahrheit`, 2.6), await e.luma(`Drei Sockel, drei Steine. Jeder Sockel trägt ein Zeichen – Welle, Baum und Berg.`));
}
async function Gn(e, t, n, r) {
	let i = e.save, a = i.flags, o = e.map.id;
	if (o === `bergpfad`) {
		if (t === `Ω`) {
			if (i.step < 40) {
				await e.say(``, `Ein gewaltiges Tor aus Stein, tief im Felsen. Violette Zeichen glimmen auf ihm.`);
				return;
			}
			await e.say(``, `Ein gewaltiges Tor aus Stein. In seiner Mitte: dasselbe Zeichen wie auf deinem Anhänger.`), await e.system(`${w} hebt den Anhänger. Die beiden Fragmente darin beginnen zu leuchten …`), e.pendantFlicker(), e.sfx(`rumble`), e.shake(1.2), await e.wait(1.4), a.mtGate = !0, await e.system(`Mit einem tiefen Grollen öffnet sich das Tor.`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Der Weg zum alten Gebirge`, 2.6), e.setStep(41);
			return;
		}
		t === `9` ? await e.say(``, `Ein Lagerfeuer. Seine Wärme tut gut nach dem langen Aufstieg.`) : t === `X` ? await e.say(``, `Kisten mit Seilen, Pickeln und getrocknetem Fleisch.`) : t === `õ` && await e.say(``, `Durch das Fenster siehst du einen warmen Ofen und zwei schlafende Katzen.`);
	} else if (o === `hoehlen`) {
		if (t === `ś`) {
			if (a.seedCave) {
				await e.say(``, `Die Schale schimmert grün. Ihr Werk ist getan.`);
				return;
			}
			if (await e.ask(``, `Eine steinerne Schale mit einer Mulde, so groß wie ein Samen. Erinnerungs-Samen einsetzen?`, [`Ja`, `Nein`]) !== 0) return;
			e.sfx(`secret`), e.pendantFlicker(), await e.system(`Der Erinnerungs-Samen leuchtet auf. An der westlichen Höhlenwand erscheinen verborgene Zeichen …`), a.seedCave = !0, e.setTile(11, 21, `ů`), e.sfx(`rumble`), e.shake(.6), await e.system(`… und die Wand gibt einen Durchgang frei!`), i.step < 42 && e.setStep(42);
			return;
		}
		if (t === `ł`) {
			await e.say(``, `Ein dunkler Kristall. Vielleicht erwacht er, wenn man ihn mit dem Schwert anschlägt.`);
			return;
		}
		if (t === `Ł`) {
			await e.say(``, `Der Kristall leuchtet hell.`);
			return;
		}
		if (t === `c`) {
			await e.say(``, `Blaue und violette Kristalle wachsen aus dem Fels.`);
			return;
		}
		if (t === `Ð`) {
			if (await e.say(``, `Das Archivtor. Riesig, verziert mit Zeichen, die wie Bücher und Sterne aussehen.`), i.step < 44) {
				await e.think(`Es rührt sich nicht. Irgendetwas fehlt noch …`);
				return;
			}
			await e.system(`${w} legt die Hand auf das Tor. Der Anhänger antwortet mit warmem Licht.`), e.sfx(`rumble`), e.shake(1), await e.wait(1.2), a.archiveOpen = !0, await e.system(`Das Archivtor öffnet sich.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Die Höhlen der Echos`, 2.6), e.setStep(45);
		}
	} else if (o === `archiv`) switch (t) {
		case `¶`: {
			a[`page_${n}_${r}`] = !0, e.setTile(n, r, `ŕ`), e.sfx(`item`);
			let t = Fn(i);
			await e.system(`Du findest eine verlorene Archivseite! (${t}/3)`), await e.say(``, [
				`»… das Archiv bewahrt nicht nur Bücher. Es bewahrt Erinnerungen selbst, gespeichert in Steinen aus Licht …«`,
				`»… der Rat hat beschlossen, das Archiv zu versiegeln. Niemand soll erfahren, was wir erschaffen haben …«`,
				`»… den letzten Zugang verbirgt das Regal mit dem blauen Band. Nur wer die Wahrheit sucht, soll ihn finden …«`
			][t - 1]), e.refreshObjective(), t >= 3 && i.step === 45 && (await e.think(`Das Regal mit dem blauen Band … irgendwo hier muss ein geheimer Raum sein.`), e.setStep(46));
			return;
		}
		case `ğ`:
			if (Fn(i) < 3) {
				await e.say(``, `Ein Bücherregal. Ein Buch mit blauem Band leuchtet schwach.`);
				return;
			}
			await e.system(`Du ziehst an dem Buch mit dem blauen Band. Klick! Das Regal gleitet zur Seite.`), e.sfx(`rumble`), e.shake(.6), a.secretShelf = !0, e.setTile(23, 11, `ŕ`), i.step < 47 && e.setStep(47);
			return;
		case `ŝ`: {
			let t = [
				`Bücher, deren Titel ausgelöscht wurden. Nur leere Rücken.`,
				`Eine Reihe Schriftrollen. Die meisten sind zu Staub zerfallen.`,
				`Kleine Erinnerungssteine in Fächern – alle dunkel und leer.`,
				`Ein Buch über das Königreich. Jede zweite Seite fehlt.`
			];
			await e.say(``, t[(n * 7 + r) % t.length]);
			return;
		}
		case `ý`:
			await e.say(``, `Trümmer eines eingestürzten Regals. Hier hat etwas mit großer Wucht gewütet.`);
			return;
		case `©`: return Kn(e);
	}
	else if (o === `pruefkammer3`) return qn(e, t, n);
}
async function Kn(e) {
	let t = e.save;
	t.step > 47 ? await e.say(``, `Das Erinnerungsgerät ist verstummt.`) : (await e.system(`${w} berührt das alte Erinnerungsgerät. Ein Ring aus Licht beginnt sich zu drehen …`), await e.vision(`recording`, [], async () => {
		await e.system(`In der Aufzeichnung erscheint eine Frau – dieselbe, die ${w} schon aus seinen Visionen kennt.`), await e.say(`Unbekannte Frau`, `Wenn jemand diese Aufzeichnung findet, ist unsere Welt bereits dabei, ihre Vergangenheit zu verlieren.`), await e.say(`Unbekannte Frau`, `Die Erinnerungen wurden nicht zufällig gestohlen. Sie wurden absichtlich versiegelt.`), await e.system(`Dann erscheint eine zweite Gestalt. Sie trägt dasselbe Zeichen wie ${w}.`);
	}), await e.think(`Dieselbe Frau … und jemand mit meinem Zeichen. Was hat das alles mit mir zu tun?`), await e.luma(`Hinter der großen Tür im Norden liegt die Prüfkammer. Ich höre, wie sie sich gerade geöffnet hat.`), t.flags.chamberOpen = !0, e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Das vergessene Archiv`, 2.6), e.setStep(48));
}
async function qn(e, t, n) {
	let r = e.save, i = r.flags;
	if (t in kn) {
		let n = kn[t];
		i[`has_${t}`] = !0, e.setTile(...Jn(t), `u`), e.sfx(`item`), await e.system(`Du nimmst einen Erinnerungsstein auf: ${n.name}.`), await e.say(``, n.text);
	} else if (t === `Α` || t === `Β` || t === `Γ`) {
		let n = Object.keys(kn).filter((e) => i[`has_${e}`] && !i[`placed_${kn[e].socket}`]);
		if (!n.length) {
			await e.say(``, `Ein leerer Sockel mit dem Zeichen ${An[t]}.`);
			return;
		}
		let a = await e.ask(``, `Ein Sockel mit dem Zeichen ${An[t]}. Welchen Stein setzt du ein?`, [...n.map((e) => kn[e].name), `Keinen`]);
		if (a >= n.length) return;
		if (kn[n[a]].socket !== t) {
			e.sfx(`wrong`), await e.system(`Der Stein passt nicht in diesen Sockel. Er wird kalt in deiner Hand.`);
			return;
		}
		i[`placed_${t}`] = !0, e.setTile(...Yn(t), `δ`), e.sfx(`secret`), e.refreshObjective(), await e.system(`Der Stein rastet ein und beginnt violett zu leuchten.`), In(r) >= 3 && (i.stonesDone3 = !0, e.setTile(11, 22, `u`), e.sfx(`rumble`), e.shake(.8), await e.system(`Das Runentor im Norden öffnet sich!`), r.step < 49 && e.setStep(49));
	} else if (t === `δ`) await e.say(``, `Ein Erinnerungsstein leuchtet im Sockel.`);
	else if (t === `i`) await e.say(``, `»Zuerst sprach sie zu allen. Dann kam das Kind mit dem Zeichen. Zuletzt schloss sich das Tor.«`);
	else if (t === `π`) {
		if (i.panelsDone3) {
			await e.say(``, `Die Bildtafeln sind eingerastet.`);
			return;
		}
		let t = Ln(r)[n];
		r.vars[`panel_${n}`] = (t + 1) % 3, e.sfx(`push`);
		let a = Ln(r);
		Object.entries(jn).every(([e, t]) => a[Number(e)] === t.goal) && (i.panelsDone3 = !0, await e.wait(.3), e.sfx(`secret`), await e.system(`Die drei Bilder fügen sich zu einer Geschichte zusammen. Ein leises Klicken hallt durch den Raum.`), await e.luma(`Dort an der Wand … ein verborgenes Zeichen. Dein Erinnerungs-Samen kann es sichtbar machen!`), r.step < 50 && e.setStep(50));
	} else if (t === `ś`) {
		if (i.hiddenDoor3) {
			await e.say(``, `Die Schale schimmert grün.`);
			return;
		}
		if (!i.panelsDone3) {
			await e.say(``, `Eine steinerne Schale. Sie bleibt dunkel – noch ist hier nichts verborgen, das sich zeigen will.`);
			return;
		}
		e.sfx(`secret`), await e.system(`Der Erinnerungs-Samen leuchtet. An der Wand erscheint ein Symbol – und dann eine Tür.`), i.hiddenDoor3 = !0, e.setTile(16, 16, `u`), e.sfx(`rumble`), await e.luma(`Vorsicht … dahinter wartet etwas. Ich spüre einen Schatten.`), r.step < 51 && e.setStep(51);
	} else if (t === `c`) await e.say(``, `Violette Kristalle. Sie summen leise, als würden sie sich an etwas erinnern.`);
	else if (t === `©`) return Xn(e);
}
function Jn(e) {
	return {
		α: [4, 28],
		β: [18, 28],
		γ: [8, 27]
	}[e];
}
function Yn(e) {
	return {
		Α: [6, 24],
		Β: [11, 24],
		Γ: [16, 24]
	}[e];
}
async function Xn(e) {
	let t = e.save;
	t.step === 53 ? e.bossActive() || (await e.system(`Der Boden bebt erneut …`), e.startBoss(`golem`)) : t.step === 52 ? (await e.system(`${w} aktiviert die letzte Aufzeichnung …`), await e.vision(`experiment`, [], async () => {
		await e.system(`Vor vielen Jahren versuchten die Menschen, eine mächtige Kraft zu erschaffen, die alle Erinnerungen der Welt bewahren sollte.`), await e.system(`Doch das Experiment geriet außer Kontrolle.`), await e.system(`Die Kraft begann, nicht nur Erinnerungen zu bewahren, sondern sie den Menschen zu nehmen.`), await e.say(`Unbekannte Frau`, `Wir wollten die Vergangenheit schützen. Stattdessen haben wir etwas erschaffen, das sie verschlingt.`);
	}), await e.think(`Diese Frau … ihre Stimme, ihr Gesicht … Sie könnte meine Mutter sein.`), await e.luma(`${w} …`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Die Prüfung der Wahrheit`, 2.4), await e.system(`Als ${w} die letzte Aufzeichnung beendet, bebt der Boden.`), e.shake(1.2), e.startBoss(`golem`), await e.say(`Hüter des Archivs`, `Die Wahrheit darf nicht zurückkehren. Die Vergangenheit muss verborgen bleiben!`), await e.banner(`Bosskampf`, `Der Hüter des Archivs`, 2.4), await e.luma(`Weich seinen Steinsplittern aus und such die sicheren Stellen, wenn der Boden leuchtet!`), await e.luma(`Wenn sich sein Schild öffnet, greif den violetten Kristall an – schnell, bevor er sich wieder schließt!`), e.setStep(53)) : await e.say(``, `Das Erinnerungsgerät ist dunkel.`);
}
async function Zn(e) {
	let t = e.save;
	e.music(`archive`), await e.wait(1), await e.system(`Der violette Kristall zerspringt. Der Hüter des Archivs sinkt in sich zusammen.`), t.fragments = Math.max(t.fragments, 3), t.flags.frag3 = !0, await e.giveFragment(`Drittes Erinnerungsfragment`, `Ein Splitter aus kaltem, violettem Licht. Drei Lichter leuchten jetzt in deinem Anhänger.`), await e.say(`Hüter des Archivs`, `… So sei es. Möge die Wahrheit stärker sein als das, was wir erschaffen haben …`), await e.luma(`Drei Fragmente, ${w}. Und jetzt wissen wir, wer diese Frau ist.`), await e.think(`Meine Mutter … und der Junge mit meinem Zeichen, als das Archiv geschlossen wurde. Das war ich.`), e.setStep(54), t.flags.chapter3Done = !0, await e.endChapter(2);
}
function Qn(e, t, n) {
	let r = e.save;
	return !Dn.includes(`${t},${n}`) || r.flags[`light_${t}_${n}`] ? null : (r.flags[`light_${t}_${n}`] = !0, e.setTile(t, n, `Ł`), e.sfx(`note2`), e.sfx(`secret`), async () => {
		let t = Pn(r);
		if (await e.system(`Der Kristall erwacht und leuchtet hell! (${t}/3)`), e.refreshObjective(), t >= 3 && !r.flags.lightsAll) {
			r.flags.lightsAll = !0;
			for (let t of [
				12,
				13,
				14
			]) e.setTile(18, t, `ŧ`);
			e.sfx(`rumble`), await e.system(`Im Fluss tauchen leuchtende Trittsteine aus dem Wasser auf!`), r.step < 43 && e.setStep(43);
		}
	});
}
function $n(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `bergpfad`) {
		if (t === `!` && i.step <= 38) return async () => {
			e.resetBlocks(), e.sfx(`secret`), await e.system(`Eine alte Rune leuchtet auf. Die Felsblöcke rollen an ihren Platz zurück.`);
		};
		if (i.step === 38 && r <= 18) return async () => {
			await e.think(`Der Pfad ist frei! Dahinter … eine Schlucht. Und eine sehr alte Steinbrücke.`), e.setStep(39);
		};
		if (i.step === 39 && r <= 10) return async () => {
			await e.think(`Geschafft. Ich habe nicht nach unten gesehen.`), e.setStep(40);
		};
		if (i.step === 40 && r <= 4 && !i.flags.gateSeen) return i.flags.gateSeen = !0, async () => {
			await e.think(`Da ist es – ein Tor, mitten im Felsen!`);
		};
	}
	if (a === `hoehlen`) {
		if (n <= 10 && !i.flags.echo) return i.flags.echo = !0, async () => {
			await e.wait(.3), await e.say(`Echo`, `Ich wollte nicht, dass sie alles vergessen müssen …`, `voice`), await e.think(`Das … das war meine Stimme!`), await e.luma(`${w}, diese Stimme klingt wie deine. Vielleicht warst du an dem beteiligt, was damals geschehen ist.`), await e.luma(`Sieh nur, die dunklen Kristalle hier. Schlag sie mit dem Schwert an – vielleicht erwachen sie.`);
		};
		if (i.step === 43 && r <= 11) return async () => {
			await e.think(`Auf der anderen Seite. Dort vorne – ein riesiges Tor.`), e.setStep(44);
		};
	}
	return a === `pruefkammer3` && i.step === 53 && r <= 9 && !e.bossActive() ? async () => {
		await e.system(`Der Boden bebt erneut …`), e.startBoss(`golem`);
	} : null;
}
function er(e, t) {
	return t === `shadow3` ? async () => {
		await e.wait(.6), e.save.flags.arenaOpen3 = !0, e.setTile(11, 10, `u`), e.sfx(`rumble`), await e.system(`Das Schattenwesen zerfällt. Das letzte Runentor öffnet sich.`), await e.luma(`Dahinter … die letzte Aufzeichnung. Und etwas Großes, das schläft.`), e.setStep(52);
	} : null;
}
var tr = [
	`Nachdem ${w} das vergessene Archiv verlassen hat, weiß er endlich mehr über seine Vergangenheit. Seine Mutter war am Bau des Archivs beteiligt und hatte offenbar versucht, die Erinnerungen der Welt zu retten.`,
	`Doch eine dunkle Macht hat das Experiment verändert.`,
	`Luma erzählt ${w}, dass sich diese Macht im schwarzen Turm versteckt. Dort soll sich auch der Ursprung des Vergessens befinden.`,
	`${w} macht sich auf den Weg. Er spürt, dass er der Wahrheit immer näher kommt.`,
	`Doch im schwarzen Turm warten nicht nur gefährliche Kreaturen. Dort warten auch Erinnerungen, die ${w} lieber vergessen würde.`
];
var nr = [
	`greis`,
	`ilka`,
	`mara`
];
var rr = [
	`6,16`,
	`28,15`,
	`16,27`
];
var ir = [
	`3,25`,
	`21,25`,
	`12,31`
];
var ar = [
	`4,5`,
	`18,5`,
	`4,13`,
	`18,13`
];
var or = [
	{
		pos: `5,35`,
		name: `Die Geburt`,
		text: `Eine junge Frau hält ein Neugeborenes im Arm und summt ein leises Lied.`
	},
	{
		pos: `24,33`,
		name: `Die ersten Schritte`,
		text: `Ein kleines Kind macht im Garten seine ersten Schritte. Die Frau lacht.`
	},
	{
		pos: `10,31`,
		name: `Der Baum`,
		text: `Das Kind und die Frau pflanzen zusammen einen kleinen Baum vor dem Haus.`
	},
	{
		pos: `20,26`,
		name: `Der Anhänger`,
		text: `Die Frau legt dem Kind einen Anhänger um den Hals. Er leuchtet.`
	},
	{
		pos: `6,24`,
		name: `Der Abschied`,
		text: `Die Frau kniet an einem Tor und weint. Das Kind wird fortgebracht.`
	}
];
var sr = [
	3,
	4,
	1,
	2,
	0
];
var cr = [18, 8];
var lr = (e) => e.replace(`,`, `_`);
var ur = (e) => e.split(`,`).map(Number);
var dr = (e) => nr.filter((t) => e.inspected.includes(`npc_${t}`)).length;
var fr = (e) => rr.filter((t) => e.flags[`source_${lr(t)}`]).length;
var pr = (e) => or.filter((t) => e.flags[`pic_${lr(t.pos)}`]).length;
var mr = (e) => ir.filter((t) => e.flags[`seal_${lr(t)}`]).length;
var hr = (e) => ar.filter((t) => e.flags[`mstone_${lr(t)}`]).length;
function gr(e) {
	return e === `turm` ? cr : null;
}
function _r(e) {
	return e < 58 ? 1 : e < 63 ? 2 : e < 69 ? 3 : e < 73 ? 4 : 5;
}
function vr(e) {
	switch (e.step) {
		case 55: return `Erkunde das verlassene Gebiet und sprich mit den letzten Bewohnern (${dr(e)}/3).`;
		case 56: return `Reinige die drei dunklen Nebelquellen mit dem Erinnerungs-Samen (${fr(e)}/3).`;
		case 57: return `Folge dem freigelegten Weg zum schwarzen Turm.`;
		case 58: return `Finde die fünf Erinnerungsbilder (${pr(e)}/5).`;
		case 59: return `Lege die Erinnerungsbilder am Altar in die richtige Reihenfolge.`;
		case 60: return `Finde den unsichtbaren Weg über den Abgrund.`;
		case 61: return `Besiege die Schattenwesen.`;
		case 62: return `Öffne das Tor zum Turm.`;
		case 63: return `Öffne den Eingang des Turms.`;
		case 64: return `Finde die drei magischen Siegel (${mr(e)}/3).`;
		case 65: return `Durchsuche den versteckten Raum.`;
		case 66: return `Aktiviere die bewegliche Treppe.`;
		case 67: return `Durchquere den Raum der dunklen Spiegel.`;
		case 68: return `Erreiche den Aufzug zur oberen Turmebene.`;
		case 69: return `Aktiviere die vier Erinnerungssteine (${hr(e)}/4).`;
		case 70: return `Untersuche die Maschine.`;
		case 71: return `Löse das Schutzsiegel der Maschine.`;
		case 72: return `Öffne den Zugang zur Spitze des Turms.`;
		case 73: return `Besiege den Wächter des Vergessens!`;
		default: return `Nächstes Ziel: Den Ursprung des Vergessens erreichen.`;
	}
}
function yr(e, t) {
	let n = e.flags, r = [];
	if (t === `pruefkammer3` && n.chapter3Done && r.push([
		11,
		1,
		`?`
	]), t === `schattenland`) {
		for (let e of rr) n[`source_${lr(e)}`] && r.push([...ur(e), `ō`]);
		n.fogClear && r.push([
			15,
			3,
			`ď`
		], [
			16,
			3,
			`ď`
		], [
			17,
			3,
			`ď`
		]);
	}
	if (t === `erinnerungspfad`) for (let e of or) n[`pic_${lr(e.pos)}`] && r.push([...ur(e.pos), `ň`]);
	if (t === `turm`) {
		n.towerDoor && r.push([
			13,
			33,
			`ũ`
		]);
		for (let e of ir) n[`seal_${lr(e)}`] && r.push([...ur(e), `Ş`]);
		n.sealsDone && r.push([
			23,
			28,
			`ũ`
		]), n.stairs && r.push([
			25,
			30,
			`Ĺ`
		], [
			13,
			18,
			`ļ`
		], [
			13,
			19,
			`ļ`
		], [
			13,
			20,
			`ļ`
		]);
	}
	if (t === `turmspitze`) for (let e of ar) n[`mstone_${lr(e)}`] && r.push([...ur(e), `Ł`]);
	return r;
}
var br = {
	schattenland: `ŏōõ`,
	erinnerungspfad: `ǒǎśΩ`,
	turm: `Þş}ĺĹɱ`,
	turmspitze: `ɯśÞc`,
	turmgipfel: ``
};
async function xr(e, t) {
	let n = e.save;
	n.inspected.includes(`npc_${t}`) || (n.inspected.push(`npc_${t}`), e.refreshObjective()), n.step === 55 && dr(n) >= 3 && (await e.luma(`Drei Quellen speien diesen Nebel aus. Dein Erinnerungs-Samen kann sie reinigen.`), e.setStep(56));
}
var Sr = [
	{
		id: `greis`,
		name: `Alter Bewohner`,
		map: `schattenland`,
		sprite: `greis`,
		pos: () => [9, 10],
		news: (e) => e.step === 55 && !e.inspected.includes(`npc_greis`),
		talk: async (e) => {
			e.save.inspected.includes(`npc_greis`) ? await e.say(`Alter Bewohner`, `Dieselben Augen wie du … Geh, Junge. Vielleicht findest du dort oben, was sie gesucht hat.`) : (await e.say(`Alter Bewohner`, `Vor vielen Jahren kam eine Frau hierher. Sie trug ein Kind bei sich. Danach begann der Himmel schwarz zu werden.`), await e.say(w, `Wie sah die Frau aus?`), await e.say(`Alter Bewohner`, `Sie hatte dieselben Augen wie du.`), await e.think(`Meine Mutter … Sie war hier. Mit mir.`), await xr(e, `greis`));
		}
	},
	{
		id: `ilka`,
		name: `Ilka`,
		map: `schattenland`,
		sprite: `ilka`,
		pos: () => [26, 11],
		news: (e) => e.step === 55 && !e.inspected.includes(`npc_ilka`),
		talk: async (e) => {
			await e.say(`Ilka`, `Nachts sehe ich Gestalten im Nebel. Sie tragen die Gesichter von Menschen, die ich einmal kannte.`), await e.say(`Ilka`, `Drei Quellen speien diesen Nebel aus. Wer sie reinigt, öffnet den Weg nach Norden – zum schwarzen Turm.`), await xr(e, `ilka`);
		}
	},
	{
		id: `mara`,
		name: `Mara`,
		map: `schattenland`,
		sprite: `mara`,
		pos: () => [20, 27],
		news: (e) => e.step === 55 && !e.inspected.includes(`npc_mara`),
		talk: async (e) => {
			await e.say(`Mara`, `Mama sagt, ich darf nicht in den Nebel. Da drin flüstert es.`), await e.say(`Mara`, `Aber manchmal reißt er auf. Dann sieht man den schwarzen Turm im Norden.`), await xr(e, `mara`);
		}
	}
];
async function Cr(e) {
	let t = e.save, n = e.map.id;
	n === `schattenland` && t.step === 54 && (await e.storyPages(tr), e.music(`shadow`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 4`, `Im Schatten der Vergangenheit`, 3.4), await e.banner(`Abschnitt 1`, `Das Land im Schatten`, 2.6), await e.think(`Verdorrte Pflanzen, leere Häuser … und über allem dieser dunkle Nebel.`), await e.luma(`Ein paar Menschen leben noch hier. Lass uns mit ihnen sprechen.`), e.setStep(55)), n === `erinnerungspfad` && t.step === 57 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Der Pfad der verlorenen Erinnerungen`, 2.6), await e.think(`Dieser Ort … Ich kenne ihn. Ein Haus, ein Garten …`), await e.luma(`Vorsicht. Hier werden deine eigenen Erinnerungen sichtbar – und vielleicht gegen dich eingesetzt.`), e.setStep(58)), n === `turm` && t.step === 63 && !t.flags.towerVisited && (t.flags.towerVisited = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Der schwarze Turm`, 2.6), await e.think(`Dunkle Räume, lange Treppen … und überall diese Symbole.`)), n === `turmspitze` && t.step === 68 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Der schwarze Turm`, 2.2), await e.banner(`Abschnitt 4`, `Die Wahrheit hinter dem Vergessen`, 2.6), await e.think(`Eine gewaltige Maschine. In ihrem Zentrum schwebt ein dunkler Kristall.`), await e.luma(`Die vier Steine ringsum … sie sind erloschen. Vielleicht erwachen sie wie die Kristalle in den Höhlen.`), e.setStep(69)), n === `turmgipfel` && t.step === 72 && await wr(e);
}
async function wr(e) {
	await e.wait(.4), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Der Wächter des Vergessens`, 2.6), e.shake(1), e.sfx(`darkvoice`), await e.system(`Auf der Spitze des Turms erhebt sich ein gewaltiges Schattenwesen – aus dunklem Nebel, verlorenen Erinnerungen und leuchtenden violetten Augen.`), await e.say(`Wächter des Vergessens`, `Du solltest deine Vergangenheit nicht zurückholen. Schmerz ist das Einzige, was dich erwartet.`, `dark`), await e.say(w, `Auch schmerzhafte Erinnerungen gehören zu mir. Ich werde nicht länger vor ihnen davonlaufen!`), e.startBoss(`shadowlord`), await e.banner(`Bosskampf`, `Der Wächter des Vergessens`, 2.4), await e.luma(`Er versteckt sich zwischen Schattenkopien von dir! Der echte hat violette Augen.`), await e.luma(`Wenn sein Kern sichtbar wird, tritt auf eine grüne Rune – dein Samen löst den Schutz. Dann schlag zu!`), e.setStep(73);
}
async function Tr(e, t, n, r) {
	let i = e.save, a = i.flags, o = e.map.id, s = `${n}_${r}`;
	if (o === `schattenland`) {
		if (t === `õ`) {
			await e.say(``, `Hinter dem Fenster brennt eine einzelne Kerze. Jemand wacht dort, Nacht für Nacht.`);
			return;
		}
		if (t === `ō`) {
			await e.say(``, `Die Quelle ist rein. Klares Wasser sprudelt zwischen den Steinen.`);
			return;
		}
		if (t === `ŏ`) {
			await e.say(``, `Eine dunkle Nebelquelle. Schwarzer Dunst steigt aus ihr auf und kriecht über den Boden.`), await e.system(`${w} hält den Erinnerungs-Samen über die Quelle …`), a[`source_${s}`] = !0, e.setTile(n, r, `ō`), e.sfx(`cleanse`), e.pendantFlicker();
			let t = fr(i);
			if (await e.system(`Die Quelle ist gereinigt! (${t}/3)`), e.refreshObjective(), i.step === 55 && e.setStep(56), t >= 3 && !a.fogClear) {
				a.fogClear = !0;
				for (let t of [
					15,
					16,
					17
				]) e.setTile(t, 3, `ď`);
				e.sfx(`rumble`), e.shake(.8), await e.system(`Der dunkle Nebelwall im Norden zieht sich zurück. Der Weg zum schwarzen Turm ist frei!`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Das Land im Schatten`, 2.4), e.setStep(57);
			}
		}
	} else if (o === `erinnerungspfad`) {
		if (t === `ǒ`) {
			let t = or.find((e) => e.pos === `${n},${r}`);
			if (!t) return;
			a[`pic_${s}`] = !0, e.setTile(n, r, `ň`), e.sfx(`vision`), await e.system(`Du findest ein Erinnerungsbild: »${t.name}«`), await e.say(``, t.text);
			let o = pr(i);
			e.refreshObjective(), o >= 5 && i.step === 58 && (await e.think(`Fünf Bilder aus meiner Kindheit. Der Altar in der Mitte … vielleicht gehören sie in eine Reihenfolge.`), e.setStep(59));
			return;
		}
		if (t === `ǎ`) {
			if (i.step < 59) {
				await e.say(``, `Ein Altar mit fünf Vertiefungen. Noch fehlen Erinnerungsbilder (${pr(i)}/5).`);
				return;
			}
			if (a.picturesOrdered) {
				await e.say(``, `Die fünf Bilder ruhen geordnet auf dem Altar.`);
				return;
			}
			let t = sr.slice(), n = [];
			for (let r = 1; r <= 5; r++) {
				let i = await e.ask(``, `Welches Bild legst du an die ${r}. Stelle?`, t.map((e) => or[e].name));
				n.push(t[i]), t.splice(i, 1);
			}
			if (n.some((e, t) => e !== t)) {
				e.sfx(`wrong`), await e.system(`Die Bilder verschwimmen. In dieser Reihenfolge ergeben sie keinen Sinn.`);
				return;
			}
			a.picturesOrdered = !0, e.sfx(`secret`), await e.system(`Die Bilder fügen sich zusammen – ein ganzes Leben, von der Geburt bis zum Abschied.`), await e.voice(`Du musst dich erinnern, mein Sohn. Nur dann kannst du verstehen, warum ich gegangen bin.`), await e.think(`Mutter …`), await e.luma(`Diese Erinnerungen sind nicht vollständig. Jemand versucht, dich von der Wahrheit abzuhalten.`), await e.luma(`Dort vorne liegt ein Abgrund. Die Schale daneben – vielleicht zeigt dein Samen uns den Weg.`), e.setStep(60);
			return;
		}
		if (t === `ś`) {
			if (i.step < 60) {
				await e.say(``, `Eine Schale am Rand des Abgrunds. Sie bleibt dunkel.`);
				return;
			}
			e.sfx(`secret`), e.revealPath(5), await e.system(`Der Erinnerungs-Samen leuchtet: Für einen Moment wird ein Weg über dem Abgrund sichtbar! Merk ihn dir gut.`);
			return;
		}
		if (t === `Ω`) {
			if (i.step < 62) {
				await e.say(``, `Ein Tor aus schwarzem Stein. Dahinter ragt der Turm in den Himmel. Noch lauern hier Schatten.`);
				return;
			}
			await e.system(`Das Tor erkennt die Fragmente in deinem Anhänger. Langsam schwingt es auf.`), e.sfx(`rumble`), e.shake(.8), a.towerGate = !0, e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Der Pfad der verlorenen Erinnerungen`, 2.4), e.setStep(63);
		}
	} else if (o === `turm`) switch (t) {
		case `Þ`:
			if (a.towerDoor) return;
			await e.say(``, `Der Eingang des Turms – eine Tür ohne Griff, bedeckt mit dem Zeichen deines Anhängers.`), await e.system(`${w} legt den Anhänger an das Zeichen. Drei Fragmente leuchten auf.`), e.sfx(`rumble`), e.shake(.6), a.towerDoor = !0, e.setTile(13, 33, `ũ`), await e.luma(`Drei Siegel halten hier etwas verschlossen. Ich spüre sie in diesem Raum.`), i.step < 64 && e.setStep(64);
			return;
		case `ş`: {
			a[`seal_${s}`] = !0, e.setTile(n, r, `Ş`), e.sfx(`bosshit`), e.shake(.3);
			let t = mr(i);
			await e.system(`Ein magisches Siegel zerbricht! (${t}/3)`), e.refreshObjective(), t >= 3 && !a.sealsDone && (a.sealsDone = !0, e.setTile(23, 28, `ũ`), e.sfx(`rumble`), await e.system(`An der Ostwand öffnet sich ein versteckter Raum.`), e.setStep(65));
			return;
		}
		case `}`:
			await e.say(``, `Auf einem kleinen Tisch liegt ein altes Tagebuch. Die Handschrift … du erkennst sie. Es ist die deiner Mutter.`), await e.say(``, `»${w} darf niemals erfahren, was wirklich geschehen ist. Ich habe das Vergessen erschaffen, um ihn zu schützen.«`), await e.say(``, `»Doch ich weiß nicht, ob ich damit die richtige Entscheidung getroffen habe.«`), await e.say(w, `Meine Mutter hat das alles getan?`), await e.luma(`Vielleicht wollte sie dich retten. Aber wir müssen herausfinden, wovor.`), a.diary4 = !0, i.step < 66 && e.setStep(66);
			return;
		case `ĺ`:
			await e.system(`Du legst den Hebel um. Irgendwo grollt ein Mechanismus – eine Treppe schiebt sich über den Abgrund!`), a.stairs = !0, e.setTile(25, 30, `Ĺ`);
			for (let t of [
				18,
				19,
				20
			]) e.setTile(13, t, `ļ`);
			e.sfx(`rumble`), e.shake(.8), i.step < 67 && e.setStep(67);
			return;
		case `Ĺ`:
			await e.say(``, `Der Hebel ist umgelegt. Die Treppe steht.`);
			return;
		case `ɱ`:
			await e.say(``, `Ein dunkler Spiegel. Dein Spiegelbild schaut dich an – aber es blinzelt nicht.`);
			return;
	}
	else if (o === `turmspitze`) {
		if (t === `c`) {
			await e.say(``, `Violette Kristalle wachsen aus den Wänden der Maschine.`);
			return;
		}
		if (t === `ɯ`) {
			if (i.step < 70) {
				await e.say(``, `Die Maschine summt. Solange die vier Steine dunkel sind, zeigt sie nichts.`);
				return;
			}
			if (i.step > 70) {
				await e.say(``, `Der dunkle Kristall schwebt still im Zentrum der Maschine.`);
				return;
			}
			await Er(e);
			return;
		}
		if (t === `ś`) {
			if (i.step < 71) {
				await e.say(``, `Eine Schale vor der Maschine. Sie bleibt dunkel.`);
				return;
			}
			if (a.machineSeal) {
				await e.say(``, `Das Schutzsiegel ist gelöst.`);
				return;
			}
			e.sfx(`cleanse`), await e.system(`Der Erinnerungs-Samen leuchtet. Das Schutzsiegel der Maschine zerspringt in grüne Funken.`), a.machineSeal = !0, await e.think(`Der Weg nach oben … die Tür im Norden!`), e.setStep(72);
			return;
		}
		if (t === `Þ`) {
			if (!a.machineSeal) {
				await e.say(``, `Die Tür zur Spitze des Turms. Das Schutzsiegel der Maschine hält sie verschlossen.`);
				return;
			}
			e.sfx(`rumble`), a.summitOpen = !0, await e.system(`Die Tür öffnet sich. Kalter Wind weht von oben herab.`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Die Wahrheit hinter dem Vergessen`, 2.4);
		}
	}
}
async function Er(e) {
	await e.system(`Als du dich näherst, beginnt die Maschine eine Erinnerung abzuspielen …`), await e.vision(`machine`, [], async () => {
		await e.system(`Du siehst deine Mutter und mehrere Forscher. Sie hatten eine Kraft erschaffen, die Erinnerungen bewahren sollte.`), await e.system(`Doch diese Kraft entwickelte einen eigenen Willen. Sie begann, schmerzhafte Erinnerungen aus den Menschen zu entfernen.`), await e.system(`${w} sieht nun auch sich selbst – als kleines Kind.`), await e.say(`Mutter`, `Ich kann nicht zulassen, dass diese Macht meinen Sohn verschlingt.`), await e.system(`Sie versiegelt einen Teil seiner Erinnerungen und schickt ihn fort.`), await e.system(`Doch bevor die Erinnerung endet, erscheint eine dunkle Gestalt.`), await e.say(`Dunkle Gestalt`, `Du kannst die Vergangenheit nicht aufhalten. Alles wird vergessen werden.`, `dark`);
	}), await e.think(`Sie hat mich nicht verlassen … Sie hat mich fortgeschickt, um mich zu retten.`), await e.luma(`Diese Gestalt … Sie hat keinen Namen, ${w}. Sie ist aus all den Erinnerungen entstanden, die den Menschen genommen wurden.`), await e.luma(`Das Schutzsiegel der Maschine – dein Samen kann es lösen. Die Schale dort!`), e.setStep(71);
}
async function Dr(e) {
	let t = e.save;
	e.music(`memory`), await e.wait(1), await e.system(`Der Wächter des Vergessens zerfällt in unzählige leuchtende Erinnerungsfunken.`), t.fragments = Math.max(t.fragments, 4), t.flags.frag4 = !0, await e.giveFragment(`Viertes Erinnerungsfragment`, `Es enthält die letzte Botschaft von ${w}s Mutter.`), await e.system(`Als ${w} das Fragment berührt, erscheint seine Mutter ein letztes Mal.`), await e.vision(`mother`, [], async () => {
		await e.say(`Mutter`, `Mein Sohn, wenn du diese Erinnerung gefunden hast, dann hast du den Weg geschafft.`), await e.say(`Mutter`, `Ich wollte dich vor dieser Macht beschützen. Aber ich habe verstanden, dass man die Vergangenheit nicht einfach auslöschen kann.`), await e.system(`Sie lächelt traurig.`), await e.say(`Mutter`, `Die letzte Erinnerung wartet dort, wo alles begann. Finde den Ursprung und beende, was ich nicht beenden konnte.`);
	}), await e.system(`Die Vision verschwindet.`), await e.vision(`origin`, [], async () => {
		await e.system(`Luma schaut zum Himmel. Über den Wolken erscheint ein gewaltiges leuchtendes Bauwerk.`), await e.luma(`Das ist der Ursprung des Vergessens. Dort müssen wir hin.`);
	}), await e.system(`${w} blickt auf die vier Erinnerungsfragmente.`), await e.think(`Jetzt weiß ich es. Meine Mutter wollte mich nicht verlassen. Sie wollte mich retten.`), e.setStep(74), t.flags.chapter4Done = !0, await e.endChapter(3);
}
function Or(e, t, n) {
	let r = e.save;
	return !ar.includes(`${t},${n}`) || r.flags[`mstone_${t}_${n}`] ? null : (r.flags[`mstone_${t}_${n}`] = !0, e.setTile(t, n, `Ł`), e.sfx(`note1`), e.sfx(`secret`), async () => {
		let t = hr(r);
		await e.system(`Ein Erinnerungsstein erwacht! (${t}/4)`), e.refreshObjective(), t >= 4 && r.step === 69 && (e.sfx(`rumble`), await e.system(`Die Maschine erwacht summend zum Leben.`), e.setStep(70));
	});
}
async function kr(e, t, n) {
	e.sfx(`fall`), await e.fadeOut(.3), e.save.hp = Math.max(1, e.save.hp - 1), e.teleport(t, n, `up`), await e.fadeIn(.3), await e.system(`Du stürzt ins Leere … und findest dich am Rand des Abgrunds wieder.`);
}
function Ar(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `erinnerungspfad`) {
		if (t === `ŋ`) return () => kr(e, 15, 22);
		if (!i.flags.ghostWoman && r <= 32 && r >= 28 && n >= 12 && n <= 18) return i.flags.ghostWoman = !0, async () => {
			await e.voice(`${w} …`), await e.think(`Eine Frau … sie ruft meinen Namen! Aber sobald ich näherkomme, verschwindet sie.`);
		};
		if (i.step === 60 && r <= 13) return async () => {
			await e.think(`Geschafft – über den Abgrund!`), await e.luma(`Vorsicht! Schatten!`), e.setStep(61);
		};
	}
	if (a === `turm`) {
		if (t === `ŋ`) return () => kr(e, 13, 22);
		if (t === `ɱ`) return n === cr[0] && r === cr[1] ? i.flags.mirrorsDone ? null : (i.flags.mirrorsDone = !0, async () => {
			e.sfx(`mirror`), await e.think(`Mein Spiegelbild … mit dem leuchtenden Anhänger. Das ist der richtige Weg.`), i.step < 68 && e.setStep(68);
		}) : async () => {
			e.sfx(`mirror`), await e.fadeOut(.2), e.teleport(13, 14, `up`), await e.fadeIn(.2), await e.system(`Dein Spiegelbild verzieht das Gesicht – und stößt dich zurück in den Raum!`);
		};
		if (!i.flags.mirrorHint && r <= 14 && r >= 9) return i.flags.mirrorHint = !0, async () => {
			await e.luma(`Dunkle Spiegel … Nur einer zeigt dein wahres Spiegelbild – mit dem leuchtenden Anhänger. Geh nah heran.`);
		};
	}
	if (a === `turmgipfel`) {
		if (t === `ș` && e.bossActive()) return e.bossUnshield(), null;
		if (i.step === 73 && r <= 9 && !e.bossActive()) return async () => {
			e.sfx(`darkvoice`), await e.system(`Der Nebel ballt sich erneut zusammen …`), e.startBoss(`shadowlord`);
		};
	}
	return null;
}
function jr(e, t) {
	return t === `shades4` ? async () => {
		await e.wait(.6), await e.think(`Die Schatten sind fort. Dort vorne – das Tor zum Turm.`), e.setStep(62);
	} : null;
}
var Mr = [
	`Nach ihrer Reise durch vergessene Wälder, uralte Archive und den schwarzen Turm stehen ${w} und Luma kurz vor dem Ende ihrer Suche. Vier Erinnerungsfragmente haben sie gefunden. Doch das fünfte liegt an einem Ort, den keine Karte verzeichnet: dem Ursprung des Vergessens.`,
	`Dort, wo die erste Erinnerung verloren ging, wartet die Macht, die seit vielen Jahren die Vergangenheit der Welt verschlingt. ${w} wird erfahren, warum seine Mutter das Archiv erschuf – und warum sie ausgerechnet seine Erinnerungen versiegeln musste.`,
	`Doch die letzte Prüfung verlangt mehr als Mut. Sie verlangt eine Entscheidung, deren Folgen die ganze Welt verändern werden.`
];
var Nr = `Ende A: Alle Erinnerungen zurückbringen`;
var Pr = `Ende B: Einen Teil der Erinnerungen ruhen lassen`;
var Fr = [
	{
		pos: `4,27`,
		name: `Das Elternhaus`,
		text: `Ein kleines Haus mit rotem Dach. Auf der Treppe sitzt ein Kind und wartet, bis die Mutter nach Hause kommt.`
	},
	{
		pos: `29,28`,
		name: `Marnhollow am Abend`,
		text: `Das Dorf Marnhollow am Abend. Fischer ziehen ihre Boote an den Strand, und in den Fenstern gehen die Lichter an.`
	},
	{
		pos: `5,5`,
		name: `Die Mutter mit dem Kind`,
		text: `Eine Frau hält ein kleines Kind in den Armen. Das Kind lacht.`
	}
];
var Ir = 2;
var Lr = [
	`2,8`,
	`20,3`,
	`6,3`
];
var Rr = [
	`trialJoy`,
	`trialLoss`,
	`trialCourage`
];
var zr = (e) => e.replace(`,`, `_`);
var Br = (e) => e.split(`,`).map(Number);
var Vr = (e) => Fr.filter((t) => e.flags[`pic5_${zr(t.pos)}`]).length;
var Hr = (e) => Rr.filter((t) => e.flags[t]).length;
var Ur = (e) => Lr.filter((t) => e.flags[`sym_${zr(t)}`]).length;
function Wr(e) {
	return e < 78 ? 1 : e < 80 ? 2 : e < 83 ? 3 : e < 85 ? 4 : 5;
}
function Gr(e) {
	switch (e.step) {
		case 75: return `Folge dem zerfallenen Pfad durch die Schlucht.`;
		case 76: return `Aktiviere das uralte Tor und setze die vier Erinnerungsfragmente ein.`;
		case 77: return `Finde den ersten Weg durch die Erinnerungswelt.`;
		case 78: return `Bestehe die drei Erinnerungsprüfungen (${Hr(e)}/3) · Erinnerungsbilder: ${Vr(e)}/3`;
		case 79: return `Folge der schwebenden Treppe zum Herzen des Ursprungs.`;
		case 80: return `Untersuche das Herz des Archivs.`;
		case 81: return `Finde mit dem Licht der Wahrheit die versteckten Symbole (${Ur(e)}/3).`;
		case 82: return `Öffne die Kammer des fünften Fragments im Kristall.`;
		case 83: return `Berühre das fünfte Erinnerungsfragment.`;
		case 84: return `Besiege den Ursprung des Vergessens!`;
		case 85: return `Betritt die Entscheidungskammer.`;
		case 86: return `Triff die letzte Entscheidung: Wähle einen der beiden Altäre.`;
		default: return `Kapitel 6 wartet: Wähle im Hauptmenü „Fortsetzen“.`;
	}
}
function Kr(e, t) {
	let n = e.flags, r = [];
	if (t === `turmgipfel` && n.chapter4Done && r.push([
		11,
		1,
		`ɫ`
	], [
		11,
		0,
		`ɫ`
	]), t === `erinnerungsmeer`) {
		for (let e of Fr) n[`pic5_${zr(e.pos)}`] && r.push([...Br(e.pos), `ň`]);
		if (n.trialLoss && r.push([
			28,
			16,
			`ō`
		]), n.stairsUp) for (let e = 0; e <= 5; e++) r.push([
			16,
			e,
			`ļ`
		]);
	}
	if (t === `herz`) for (let e of Lr) n[`sym_${zr(e)}`] && r.push([...Br(e), `ɵ`]);
	return r;
}
var qr = {
	schlucht: `Ω`,
	erinnerungsmeer: `ǒǎŏō`,
	herz: `ɯÞc`,
	entscheidung: `ǰǵɯ`
};
async function Jr(e) {
	let t = e.save, n = e.map.id;
	n === `schlucht` && t.step === 74 && (await e.storyPages(Mr), e.music(`mountain`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 5`, `Das letzte Licht der Erinnerung`, 3.4), await e.banner(`Abschnitt 1`, `Das Tor zum Ursprung`, 2.6), await e.system(`${w} und Luma folgen der letzten Nachricht seiner Mutter. Der Weg führt sie zu einer gewaltigen Schlucht, die auf keiner bekannten Karte eingezeichnet ist.`), e.setStep(75)), n === `erinnerungsmeer` && t.step === 77 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Das Meer der verlorenen Erinnerungen`, 2.6), await e.system(`Hinter dem Tor entdecken ${w} und Luma ein endloses Meer aus schwebenden Erinnerungen.`), await e.system(`In der Ferne erkennt ${w} Bilder aus seinem eigenen Leben: sein Elternhaus, das Dorf Marnhollow und seine Mutter, die ihn als kleines Kind in den Armen hält.`), await e.system(`Doch nicht alle Erinnerungen sind friedlich. Zwischen den leuchtenden Bildern treiben dunkle Schatten, die versuchen, ${w} von seinem Weg abzubringen.`), await e.system(`Um weiterzukommen, muss er drei Erinnerungsprüfungen bestehen:`), await e.system(`1. Die Erinnerung an Freude: ${w} muss ein verlorenes Bild seiner Kindheit wiederfinden.`), await e.system(`2. Die Erinnerung an Verlust: Er muss sich einem Moment stellen, den er lange verdrängt hat.`), await e.system(`3. Die Erinnerung an Mut: Er muss erkennen, dass er nicht allein ist – Luma war die ganze Zeit an seiner Seite.`), e.setStep(78)), n === `herz` && t.step === 79 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Das Herz des Archivs`, 2.6), await e.system(`${w} betritt eine gewaltige Halle. Überall schweben unzählige Lichtkugeln. Jede einzelne enthält die Erinnerung eines Menschen.`), await e.system(`In der Mitte steht ein großer Kristall, der von dunklen Rissen durchzogen ist.`), e.setStep(80)), n === `entscheidung` && t.step === 85 && await oi(e);
}
async function Yr(e, t, n, r) {
	let i = e.save, a = i.flags, o = e.map.id;
	if (o === `schlucht` && t === `Ω`) i.step < 76 && (await e.system(`Ein riesiges steinernes Tor. Fünf leere Vertiefungen befinden sich darin.`), i.step === 75 && e.setStep(76)), await Xr(e);
	else if (o === `erinnerungsmeer`) {
		if (t === `ǒ`) return Zr(e, n, r);
		if (t === `ǎ` && n === 5) return Qr(e);
		if (t === `ǎ`) return ei(e);
		if (t === `ŏ`) return $r(e);
		t === `ō` && await e.system(`Der Strudel hat sich beruhigt. Klares Licht steigt aus ihm auf.`);
	} else if (o === `herz`) {
		if (t === `c`) {
			await e.system(`Violette Kristalle wachsen aus dem Boden.`);
			return;
		}
		if (t === `Þ`) {
			await e.system(`Eine versiegelte Tür. Dahinter spürst du etwas Gewaltiges.`);
			return;
		}
		if (i.step === 80) return ni(e);
		if (i.step === 81) {
			await e.system(`Der Kristall pulsiert. Irgendwo in dieser Halle verbergen sich Zeichen, die nur das Licht der Wahrheit zeigt.`);
			return;
		}
		if (i.step === 82) return ri(e);
		if (i.step < 80) return;
		a.darkOrb ? await e.system(`Der Kristall leuchtet ruhig. Seine Risse sind verschwunden.`) : await e.system(`Die verborgene Kammer im Kristall steht offen.`);
	} else if (o === `entscheidung`) {
		if (t === `ɯ`) {
			await e.system(`Ein gewaltiger Kristall. In ihm befinden sich alle Erinnerungen, die jemals gestohlen wurden.`);
			return;
		}
		if (i.step < 86) {
			await e.system(`Ein Altar. Noch ist es nicht Zeit für eine Entscheidung.`);
			return;
		}
		if (i.step > 86) {
			await e.system(`Die Entscheidung ist gefallen.`);
			return;
		}
		let n = t === `ǰ`;
		if (await e.ask(``, n ? `Ende A: Alle Erinnerungen zurückbringen – die schönen ebenso wie die schmerzhaften. Ist das deine Entscheidung?` : `Ende B: Einen Teil der Erinnerungen ruhen lassen – besonders zerstörerische Erinnerungen bleiben im geschützten Archiv. Ist das deine Entscheidung?`, [n ? `Ja, alle zurückbringen` : `Ja, einen Teil ruhen lassen`, `Nein, noch nachdenken`]) !== 0) return;
		await si(e, n);
	}
}
async function Xr(e) {
	let t = e.save;
	if (!t.flags.originGate) {
		e.sfx(`vision`), await e.system(`Vier der Vertiefungen beginnen zu leuchten, als ${w} seine gesammelten Erinnerungsfragmente hervorholt.`), await e.luma(`Das muss der Eingang sein. Die Fragmente gehören hierher.`), await e.say(w, `Dann liegt die letzte Erinnerung dahinter.`);
		for (let n = 1; n <= 4; n++) t.vars.gateSlots = n, e.sfx(`fragment`), e.pendantFlicker(), await e.wait(.55);
		await e.system(`Als ${w} die vier Fragmente in das Tor einsetzt, erscheint eine Lichtgestalt. Sie sieht aus wie seine Mutter.`), await e.vision(`mother`, [], async () => {
			await e.say(`Erinnerung der Mutter`, `${w} … wenn du diesen Ort erreicht hast, bist du weiter gekommen, als ich jemals gehofft hatte.`);
		}), e.sfx(`rumble`), e.shake(1), t.flags.originGate = !0, await e.system(`Das Tor öffnet sich. Dahinter liegt eine fremde Welt voller schwebender Inseln und zerbrochener Erinnerungen.`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Das Tor zum Ursprung ist geöffnet`, 2.4), e.setStep(77);
	}
}
async function Zr(e, t, n) {
	let r = e.save, i = Fr.find((e) => e.pos === `${t},${n}`);
	i && (r.flags[`pic5_${t}_${n}`] = !0, e.setTile(t, n, `ň`), e.sfx(`vision`), await e.system(`Du findest ein verborgenes Erinnerungsbild: »${i.name}«`), await e.system(i.text), e.refreshObjective(), Vr(r) >= 3 && !r.flags.trialJoy && await e.think(`Drei Bilder aus meinem Leben. Der leere Rahmen auf der Insel im Westen … eines davon gehört hinein.`));
}
async function Qr(e) {
	let t = e.save;
	if (t.flags.trialJoy) {
		await e.system(`Das Bild ruht im Rahmen. Ein kleines Kind lacht in den Armen seiner Mutter.`);
		return;
	}
	if (await e.system(`Ein leerer Bilderrahmen auf einem Sockel. Darunter steht: »Lege das Bild hinein, in dem du lachst.«`), t.step < 78) return;
	let n = Vr(t);
	n < 3 ? await e.system(`Zwischen den Inseln treiben noch verlorene Bilder deiner Kindheit (${n}/3).`) : await e.ask(``, `Welches Bild legst du in den Rahmen?`, Fr.map((e) => e.name)) === Ir ? (e.sfx(`secret`), await e.system(`Das Bild leuchtet auf. Ein kleines Kind lacht in den Armen seiner Mutter – das Kind bist du.`), t.flags.trialJoy = !0, await ti(e)) : (e.sfx(`wrong`), await e.system(`Das Bild verblasst im Rahmen. Darin lachst du nicht.`));
}
async function $r(e) {
	let t = e.save;
	t.flags.trialLoss || (e.groupAlive(`loss`) ? await e.system(`Die Schatten der Erinnerung umkreisen dich!`) : (await e.system(`Ein dunkler Strudel aus Erinnerungen. Darin siehst du einen Moment, den du lange verdrängt hast.`), t.step < 78 || (await e.think(`Ich will das nicht sehen …`), e.sfx(`darkvoice`), e.shake(.5), await e.system(`Dunkle Schatten steigen aus dem Strudel auf!`), e.spawnEnemy(`shade`, 26, 15, `loss`), e.spawnEnemy(`shade`, 30, 15, `loss`), e.spawnEnemy(`shade`, 28, 19, `loss`))));
}
async function ei(e) {
	let t = e.save;
	if (t.flags.trialCourage) {
		await e.system(`Auf dem Sockel leuchtet ein kleines, warmes Licht – genau wie Luma.`);
		return;
	}
	if (await e.system(`Ein Sockel aus Licht. Darauf steht eine Inschrift.`), t.step < 78) return;
	let n = await e.ask(``, `»Wer war die ganze Zeit an deiner Seite?«`, [
		`Niemand`,
		`Meine Mutter`,
		`Luma`
	]);
	n === 0 ? (e.sfx(`wrong`), await e.system(`Die Inschrift flackert. Du warst nie allein.`)) : n === 1 ? (e.sfx(`wrong`), await e.system(`Die Inschrift flackert. Sie hat dich beschützt – doch auf deiner Reise war sie nicht bei dir.`)) : (e.sfx(`secret`), await e.system(`Luma leuchtet hell neben dir auf. Die Inschrift erstrahlt.`), t.flags.trialCourage = !0, await ti(e));
}
async function ti(e) {
	let t = e.save, n = Hr(t);
	if (e.sfx(`progress`), await e.system(`Erinnerungsprüfung bestanden! (${n}/3)`), e.refreshObjective(), !(n < 3 || t.step !== 78)) {
		await e.wait(.4), await e.say(w, `Ich dachte, ich hätte all das verloren.`), await e.luma(`Vielleicht war es nie wirklich weg. Vielleicht hast du nur vergessen, wo du suchen musst.`), e.sfx(`rumble`), e.shake(.8), t.flags.stairsUp = !0;
		for (let t = 0; t <= 5; t++) e.setTile(16, t, `ļ`);
		await e.system(`Am Ende des Meeres erscheint eine schwebende Treppe, die zu einem gewaltigen Gebäude führt.`), await e.giveItem(`light`, `Licht der Wahrheit`, `Damit kann ${w} verborgene Erinnerungen und unsichtbare Wege sichtbar machen.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Das Meer der verlorenen Erinnerungen`, 2.4), e.setStep(79);
	}
}
async function ni(e) {
	await e.system(`Als du näherkommst, beginnt der Kristall zu leuchten.`), await e.system(`Plötzlich erscheint eine vollständige Erinnerung seiner Mutter.`), await e.vision(`experiment`, [], async () => {
		await e.say(`Mutter`, `${w}, ich muss dir endlich die Wahrheit sagen. Das Archiv sollte die Erinnerungen der Menschen bewahren. Niemand sollte jemals vergessen müssen, wer er ist oder woher er kommt.`), await e.system(`Sie erklärt, dass sie gemeinsam mit anderen Forschern eine Maschine erschaffen hatte, die Erinnerungen für immer schützen sollte.`), await e.system(`Doch das Experiment nahm eine unerwartete Wendung. Die gesammelten Erinnerungen begannen sich zu verbinden. Aus Angst, Schmerz, Freude und Trauer entstand eine eigenständige Macht.`), await e.system(`Sie begann, Erinnerungen zu verschlingen – nicht aus Bosheit, sondern weil sie alles festhalten wollte und nicht unterscheiden konnte, was den Menschen wirklich gehörte.`), await e.say(`Mutter`, `Ich versuchte, sie aufzuhalten. Doch je mehr Erinnerungen sie nahm, desto stärker wurde sie.`);
	}), await e.system(`${w} sieht nun, warum seine Mutter seine Erinnerungen versiegelte: Sie wollte verhindern, dass die Macht ihn als Teil des Archivs vereinnahmt.`), await e.say(w, `Du hast mich nicht vergessen lassen, weil du mich bestrafen wolltest … du wolltest mich retten.`), Ce(`truth`), await e.luma(`Der Kristall ist noch verschlossen. Vielleicht zeigt dir das Licht der Wahrheit verborgene Zeichen in dieser Halle.`), e.setStep(81);
}
async function ri(e) {
	let t = e.save;
	e.sfx(`secret`), t.flags.fragChamber = !0, await e.system(`Am Ende der Erinnerung öffnet sich im Kristall eine verborgene Kammer.`), e.sfx(`fragment`), await e.system(`Darin schwebt das fünfte Erinnerungsfragment.`), e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Das fünfte Fragment wird sichtbar`, 2.4), e.sfx(`darkvoice`), e.shake(.8), await e.system(`Doch bevor ${w} es erreichen kann, erscheint eine gewaltige dunkle Gestalt.`), e.setStep(83);
}
async function ii(e) {
	e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Die letzte Prüfung`, 2.6), e.sfx(`rumble`), e.shake(1.4), await e.system(`Als ${w} das fünfte Fragment berührt, beginnt das gesamte Archiv zu beben.`), await e.system(`Die dunkle Gestalt erhebt sich aus dem Boden. In ihrem Inneren leuchten Tausende kleine Bilder – Erinnerungen von Menschen aus allen Teilen der Welt.`), await e.system(`Zum ersten Mal spricht die Macht direkt zu ${w}.`), e.sfx(`darkvoice`), await e.say(`Die Macht des Vergessens`, `Warum willst du sie zurückholen? Die Menschen leiden. Sie erinnern sich an Schmerz, Verlust und Fehler. Ich habe ihnen diese Last genommen.`, `dark`), await e.say(w, `Du hast ihnen nicht nur den Schmerz genommen. Du hast ihnen auch ihre Liebe, ihre Hoffnung und ihre Geschichten genommen.`), await e.say(`Die Macht des Vergessens`, `Ohne Erinnerungen gibt es keinen Schmerz.`, `dark`), await e.luma(`Aber auch kein echtes Leben!`), await e.system(`Die Macht greift an.`), e.teleport(11, 8, `up`), e.setTile(11, 10, `Ħ`), e.startBoss(`origin`), await e.banner(`Bosskampf`, `Der Ursprung des Vergessens`, 2.4), await e.luma(`Erst die dunklen Abbilder! Wenn der Boden bricht, zeigt dir das Licht der Wahrheit die sicheren Felder.`), await e.luma(`Ich sammle die Lichtfragmente. Sobald sein Kern offen ist – schlag zu, mit der Kraft aller Fragmente!`), e.setStep(84);
}
async function ai(e) {
	let t = e.save;
	e.setTile(11, 10, `ũ`), e.music(`chamber`), await e.wait(1), await e.system(`Nach dem letzten Angriff zerbricht die dunkle Hülle. Die Erinnerungen schweben frei durch die Halle.`), await e.system(`Doch die Macht verschwindet nicht vollständig.`), t.flags.darkOrb = !0, await e.system(`Eine kleine, dunkle Lichtkugel bleibt zurück.`), await e.say(`Die Macht des Vergessens`, `Ich wollte nur verhindern, dass ihr leidet …`, `dark`), await e.system(`${w} erkennt, dass diese Macht aus den Erinnerungen der Menschen entstanden ist. Sie war niemals einfach nur ein Monster.`), await e.system(`Das fünfte Fragment schwebt nun vor ihm. Als er es berührt, sieht er seine letzte Erinnerung:`), t.fragments = 5, t.flags.frag5 = !0, await e.giveFragment(`Fünftes Erinnerungsfragment`, `Die letzte Erinnerung.`), await e.vision(`mother`, [], async () => {
		await e.system(`Seine Mutter steht vor dem Archiv und verabschiedet sich von ihm.`), await e.say(`Mutter`, `Du musst deinen eigenen Weg finden, ${w}. Nicht jede Erinnerung ist schön. Aber jede gehört zu dem Menschen, der du geworden bist.`);
	}), await e.system(`${w} besitzt nun alle fünf Erinnerungsfragmente.`), Ce(`fragments`), await e.pendantAwaken(), e.sfx(`item`), await e.system(`Du erhältst: Das vollständige Licht der Erinnerung!`), t.flags.fullLight = !0, Ce(`light`), t.flags.decisionOpen = !0, e.sfx(`rumble`), await e.system(`Im Norden der Halle öffnet sich der Weg zur Entscheidungskammer.`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Die letzte Prüfung`, 2.4), e.setStep(85);
}
async function oi(e) {
	await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Das Schicksal aller Erinnerungen`, 2.6), await e.system(`${w} und Luma erreichen die letzte Kammer.`), await e.system(`In ihrer Mitte schwebt ein gewaltiger Kristall. In ihm befinden sich alle Erinnerungen, die jemals gestohlen wurden.`), await e.system(`Vor ${w} erscheinen zwei Wege. Zwei Möglichkeiten, die Zukunft der Welt zu verändern.`), await e.luma(`Du hast es geschafft. Jetzt kannst du alles zurückbringen.`), await e.say(w, `Aber was geschieht dann mit all dem Schmerz? Mit den Menschen, die ihre schlimmsten Erinnerungen wieder erleben müssen?`), await e.system(`Luma schweigt.`), await e.system(`Plötzlich erscheint die letzte Botschaft seiner Mutter.`), await e.vision(`mother`, [], async () => {
		await e.say(`Mutter`, `Mein Sohn, ich kann dir diese Entscheidung nicht abnehmen. Ich wollte die Menschen vor ihrem Schmerz beschützen. Doch ich habe verstanden, dass Erinnerungen nicht nur aus glücklichen Momenten bestehen. Auch unsere Fehler und Verluste gehören zu uns.`);
	}), await e.system(`${w} steht vor der schwersten Entscheidung seines Lebens.`), await e.system(`Der linke Weg führt zum goldenen Altar: Alle Erinnerungen zurückbringen. Der rechte Weg führt zum blauen Altar: Einen Teil der Erinnerungen ruhen lassen.`), e.setStep(86);
}
async function si(e, t) {
	let n = e.save;
	n.flags[t ? `endingA` : `endingB`] = !0, Ce(t ? `endingA` : `endingB`), e.music(`finale`), e.sfx(`chapter`), await e.banner(`Die letzte Entscheidung`, t ? Nr : Pr, 3.4), t ? await e.vision(`endingA`, [
		`${w} setzt das Licht der Erinnerung frei. Alle verlorenen Erinnerungen kehren zu ihren Besitzern zurück – die schönen ebenso wie die schmerzhaften.`,
		`Menschen erinnern sich an ihre Familien, ihre Freunde und ihre Vergangenheit. Manche weinen, andere lachen. Einige müssen sich ihrer Trauer stellen, doch sie erhalten auch die Möglichkeit, Frieden mit ihr zu schließen.`,
		`Marnhollow erwacht zu neuem Leben. ${w} erinnert sich vollständig an seine Mutter.`
	], async () => {
		await e.luma(`Die Welt wird sich wieder erinnern.`), await e.say(w, `Und diesmal werden wir unsere Erinnerungen beschützen.`);
	}) : await e.vision(`endingB`, [
		`${w} entscheidet, nicht jede Erinnerung zurückzuholen. Die Menschen sollen ihre Vergangenheit wiederfinden können, aber besonders zerstörerische Erinnerungen dürfen in einem geschützten Teil des Archivs ruhen.`,
		`Die Welt erhält einen Teil ihrer Geschichte zurück. Viele Menschen erinnern sich wieder an ihre Lieben, während andere weiterhin mit Lücken leben.`,
		`${w} bewahrt das Archiv und verspricht, dass niemand jemals wieder gegen seinen Willen seiner Erinnerungen beraubt wird.`
	], async () => {
		await e.luma(`Du hast ihnen eine zweite Chance gegeben.`), await e.say(w, `Manchmal bedeutet Erinnern auch, selbst entscheiden zu dürfen, was man bewahren möchte.`);
	}), await e.system(`Beide Entscheidungen beenden die Macht des Vergessens als Bedrohung. Doch sie verändern die Welt auf unterschiedliche Weise.`), await ci(e, t);
}
async function ci(e, t) {
	let n = e.save;
	n.step = 87, n.flags.chapter5Done = !0, n.flags.gameComplete = !0, Ce(`complete`), await e.fadeOut(1), e.travel(`dorf`, 20, 27, `down`), e.lumaFollow(), e.music(`village`), await e.wait(.4), e.sfx(`chapter`), await e.banner(`Epilog`, `Ein neuer Morgen`, 3), await e.fadeIn(1), await e.system(`Einige Zeit später kehren ${w} und Luma nach Marnhollow zurück.`), await e.system(`Das Dorf ist nicht mehr dasselbe. Die Menschen beginnen, ihre Geschichten aufzuschreiben und miteinander zu teilen. Überall entstehen kleine Erinnerungsstätten, an denen Familien Bilder, Gegenstände und Geschichten aufbewahren.`), await e.system(`${w} steht am Meer und blickt zum Horizont.`), await e.system(`Luma schwebt neben ihm.`), await e.luma(`Und was wirst du jetzt tun?`), await e.say(w, `Ich werde weiterreisen. Es gibt noch so viele Geschichten, die niemand kennt.`), e.pendantFlicker(), e.sfx(`luma`), await e.system(`Luma leuchtet heller.`), await e.luma(`Dann komme ich natürlich mit.`), await e.system(`${w} lächelt.`), await e.vision(`epilogue`, [
		`Die Kamera entfernt sich langsam. Über dem Meer erscheint ein sanftes goldenes Licht.`,
		`Zum ersten Mal seit vielen Jahren ist die Welt nicht länger von der Angst vor dem Vergessen beherrscht.`,
		`Ein neues Kapitel beginnt.`
	]), e.sfx(`chapter`), await e.banner(`Ende von Kapitel 5`, `Das letzte Licht der Erinnerung`, 4), await e.finale([
		`Kapitel 5 – Das letzte Licht der Erinnerung

abgeschlossen.`,
		`Deine Entscheidung:\n\n${t ? Nr : Pr}`,
		`Abschlussbelohnungen:\n\n• Alle fünf Erinnerungsfragmente\n• Das vollständige Licht der Erinnerung\n• Die Wahrheit über ${w}s Vergangenheit\n• Zwei unterschiedliche Spielenden\n• Ein abgeschlossenes Abenteuer`,
		`Doch die Geschichte ist noch nicht zu Ende …`,
		`„Aevorin – Jenseits von Erinnerungen“ endet damit nicht nur mit dem Sieg über eine dunkle Macht, sondern mit einer Frage: Sind Erinnerungen wertvoll, obwohl sie manchmal wehtun?`,
		`${w} findet seine Antwort – und die Spieler entscheiden, wie die Welt mit ihrer Vergangenheit weiterlebt.`,
		`Danke fürs Spielen!

Mit „Fortsetzen“ beginnt Kapitel 6 – Die Welt hinter dem Vergessen. Mit „Neues Spiel“ kannst du das andere Ende entdecken.`
	]);
}
function li(e, t, n, r) {
	let i = e.save, a = e.map.id;
	return a === `schlucht` && i.step === 75 && r <= 9 ? async () => {
		await e.system(`Am Ende eines zerfallenen Pfades entdecken sie ein riesiges steinernes Tor. Fünf leere Vertiefungen befinden sich darin.`), e.setStep(76);
	} : a === `herz` ? t === `ʘ` && i.step >= 81 && !i.flags[`sym_${n}_${r}`] ? (i.flags[`sym_${n}_${r}`] = !0, e.setTile(n, r, `ɵ`), e.sfx(`secret`), async () => {
		let t = Ur(i);
		await e.system(`Ein verborgenes Symbol leuchtet auf! (${t}/3)`), e.refreshObjective(), t >= 3 && i.step === 81 && (e.sfx(`rumble`), await e.system(`Die drei Symbole strahlen. Ein Lichtstrahl trifft den Kristall in der Mitte der Halle.`), e.setStep(82));
	}) : i.step === 83 && r <= 7 && n >= 9 && n <= 13 ? () => ii(e) : i.step === 84 && r <= 9 && !e.bossActive() ? async () => {
		e.sfx(`darkvoice`), await e.system(`Die dunkle Gestalt erhebt sich erneut …`), e.setTile(11, 10, `Ħ`), e.startBoss(`origin`);
	} : null : null;
}
function ui(e, t) {
	if (t !== `loss`) return null;
	let n = e.save;
	return async () => {
		await e.wait(.6), await e.vision(`gate`, [], async () => {
			await e.system(`Eine Frau kniet an einem Tor und weint. Ein kleines Kind wird fortgebracht. Es streckt die Arme nach ihr aus.`);
		}), await e.think(`Der Tag, an dem sie mich fortgeschickt hat. So lange habe ich nicht daran denken wollen.`), e.setTile(28, 16, `ō`), e.sfx(`cleanse`), await e.system(`Der dunkle Strudel beruhigt sich.`), n.flags.trialLoss = !0, await ti(e);
	};
}
// ===== Kapitel 6 – Die Welt hinter dem Vergessen =====
var k6Set = new Set([
	`heiligtum`,
	`zwischenwelt`,
	`zeitfluss`,
	`seelenhalle`,
	`zeichenkammer`
]);
var k6Inter = {
	heiligtum: `cɯ`,
	zwischenwelt: `ǒǎ`,
	zeitfluss: `i`,
	seelenhalle: ``,
	zeichenkammer: `cÞ`
};
var k6Intro = [
	`Einige Zeit ist vergangen, seit ${w} im Ursprung des Vergessens seine Entscheidung getroffen hat. Doch eines Nachts beginnt sein Anhänger zu leuchten – heller als je zuvor.`,
	`Das Licht ruft ihn zurück an den Ort, an dem alles endete. Dort schwebt noch immer ein gewaltiger Kristall. In seinem Inneren sind unzählige Erinnerungen gefangen: Erinnerungen an glückliche Tage, verlorene Menschen und längst vergessene Ereignisse.`,
	`Erinnerungen, die niemandem mehr gehören – weil sich niemand mehr an die Menschen erinnert, denen sie einst gehörten.`
];
var k6Story = [
	`Nach seiner Entscheidung im Ursprung des Vergessens kehrt ${w} noch einmal an diesen Ort zurück.`,
	`Vor ihm befindet sich ein gewaltiger Kristall, in dessen Innerem unzählige Erinnerungen gefangen sind. Erinnerungen an glückliche Tage, verlorene Menschen und längst vergessene Ereignisse.`,
	`Die Stimme seiner Mutter erklingt ein letztes Mal: „Mein Sohn, wenn du diese Erinnerungen befreist, wird die Welt ihre Vergangenheit zurückerhalten. Doch auch all das Leid wird zurückkehren. Du musst verstehen, dass nicht jede Erinnerung nur Licht bedeutet.“`,
	`${w} entscheidet sich, die Erinnerungen nicht einfach freizusetzen. Stattdessen möchte er einen anderen Weg finden. Doch in diesem Moment beginnt der Kristall zu zerbrechen …`
];
var k6Key = (e) => e.replace(`,`, `_`);
var k6Shards = {
	"4,5": `Ein warmer Splitter. Darin: ein Fest am Hafen, Musik und Lachen – ein glücklicher Tag, an den sich niemand mehr erinnert.`,
	"18,5": `Ein kalter Splitter. Darin: ein leerer Stuhl am Fenster. Jemand hat hier lange gewartet – auf einen Menschen, der nie zurückkam.`,
	"11,10": `Ein dunkler Splitter. Darin: Rauch über einem Dorf und Menschen, die fliehen. Ein Ereignis, das die Welt vergessen wollte.`
};
var k6ShardCount = (e) => Object.keys(k6Shards).filter((t) => e.flags[`k6shard_${k6Key(t)}`]).length;
var k6FreeCount = (e) => [
	1,
	2,
	3
].filter((t) => e.flags[`k6free${t}`]).length;
var k6SymPos = [
	`3,4`,
	`19,4`,
	`5,10`,
	`17,10`,
	`11,7`
];
var k6SymNames = [
	`das Zeichen des Leuchtturms`,
	`das Zeichen des Waldes`,
	`das Zeichen des Archivs`,
	`das Zeichen des Turms`,
	`das Zeichen des Ursprungs`
];
var k6SymCount = (e) => k6SymPos.filter((t) => e.flags[`k6sym_${k6Key(t)}`]).length;
var k6Stones = [
	[4, 20],
	[8, 20],
	[12, 20]
];
var k6Order = [
	8,
	4,
	12
];
var k6Seq = [];
var k6Plaques = {
	4: `»Mittag. Am Hafen winkt eine Mutter einem Schiff nach, bis es am Horizont verschwindet.«`,
	8: `»Abend. Ein Tisch ist für zwei gedeckt. Ein Stuhl bleibt leer.«`,
	12: `»Morgen. Ein Junge läuft lachend zum Hafen. Heute fährt er zum ersten Mal hinaus.«`,
	19: `»Im Fluss der Vergangenheit beginnt jede Geschichte an ihrem Ende.«`
};
var k6Objs = {
	"29,8": {
		id: 1,
		text: `Du findest einen verblassten Brief. Auf dem Umschlag steht: »Für Vater.«`,
		think: `Ein Brief, der nie angekommen ist … Vielleicht wartet hier jemand genau darauf.`
	},
	"3,8": {
		id: 2,
		text: `Du findest eine kleine, erloschene Laterne.`,
		think: `Eine Laterne ohne Licht. Irgendjemand sucht sie bestimmt.`
	},
	"3,25": {
		id: 3,
		text: `Du findest ein Kreidebild: drei Kinder, die sich an den Händen halten. Unter jedem Kind steht ein Name.`,
		think: `Drei Kinder und drei Namen … Das gehört bestimmt jemandem in dieser Welt.`
	}
};
var k6Echo = {
	1: {
		name: `Wartender Alter`,
		loop: [`Heute ist der Tag. Heute kommt sie zurück …`, `Heute ist der Tag. Heute kommt sie zurück …`],
		hint: `Er wiederholt denselben Augenblick, immer und immer wieder. Vielleicht liegt irgendwo auf diesen Inseln, worauf er wartet.`,
		free: async (e) => {
			await e.say(w, `Ich habe etwas gefunden. Einen Brief – er ist an dich.`), await e.say(`Wartender Alter`, `Ein Brief? … Das ist ihre Schrift.`), await e.say(`Wartender Alter`, `»Ich komme nicht zurück, Vater. Aber ich trage dich in jeder Erinnerung bei mir.«`), await e.say(`Wartender Alter`, `Ich habe so lange gewartet, dass ich vergessen habe, warum. Danke, Junge. Jetzt kann ich mich erinnern – und weitergehen.`);
		}
	},
	2: {
		name: `Frau ohne Licht`,
		loop: [`Wo habe ich nur die Laterne hingestellt? Ohne Licht finden die Kinder nicht heim …`, `Wo habe ich nur die Laterne hingestellt? …`],
		hint: `Sie sucht etwas, das ihr Licht gibt. Lass uns die Inseln absuchen.`,
		free: async (e) => {
			await e.say(w, `Ist das deine Laterne?`), await e.say(`Frau ohne Licht`, `Meine Laterne! Jetzt finden die Kinder …`), await e.say(`Frau ohne Licht`, `… Nein. Sie sind längst heimgekommen. Schon vor so vielen Jahren. Sie sind erwachsen geworden, und ich habe es vergessen.`), await e.say(`Frau ohne Licht`, `Danke, dass du mich daran erinnerst.`);
		}
	},
	3: {
		name: `Zählendes Kind`,
		loop: [`… acht, neun, zehn! Ich komme!`, `… eins, zwei, drei, vier …`],
		hint: `Das Kind zählt und zählt – aber es weiß nicht mehr, wen es eigentlich sucht. Vielleicht finden wir einen Hinweis.`,
		free: async (e) => {
			await e.say(w, `Hier ist ein Kreidebild. Drei Kinder – und drei Namen.`), await e.say(`Zählendes Kind`, `Tami, Ole … und ich! Wir haben Verstecken gespielt!`), await e.say(`Zählendes Kind`, `Ich habe so lange gezählt, dass ich vergessen hab, wen ich suche. Jetzt weiß ich es wieder!`);
		}
	}
};
var k6Npcs = [
	1,
	2,
	3
].map((t) => ({
	id: `k6echo${t}`,
	name: k6Echo[t].name,
	map: `zwischenwelt`,
	sprite: [
		`greis`,
		`hilde`,
		`mara`
	][t - 1],
	ghost: !0,
	pos: () => [
		[5, 22],
		[28, 22],
		[6, 11]
	][t - 1],
	gone: (e) => !!e.flags[`k6free${t}`],
	news: (e) => e.step === 91 && !!e.flags[`k6obj${t}`] && !e.flags[`k6free${t}`],
	talk: (e) => k6TalkEcho(e, t)
}));
function k6Sec(e) {
	return e < 90 ? 1 : e < 93 ? 2 : e < 96 ? 3 : e < 98 ? 4 : 5;
}
function k6Obj(e) {
	switch (e.step) {
		case 88: return `Untersuche die Kristallsplitter im Heiligtum (${k6ShardCount(e)}/3).`;
		case 89: return `Untersuche den großen Kristall.`;
		case 90: return `Betritt das dunkle Portal.`;
		case 91: return `Befreie die Erinnerungsechos aus ihrer Schleife (${k6FreeCount(e)}/3).`;
		case 92: return `Folge dem Licht zur höchsten Insel im Norden.`;
		case 93: return `Folge dem Weg aus Licht nach Norden.`;
		case 94: return `Schlage die drei Zeitsteine in der richtigen Reihenfolge an.`;
		case 95: return `Überquere den Fluss der Vergangenheit.`;
		case 96: return `Betritt die Halle im Norden.`;
		case 97: return `Besiege den Wächter der verlorenen Seelen!`;
		case 98: return `Folge dem Weg aus Licht nach Norden.`;
		case 99: return `Finde mit dem Licht der Wahrheit die fünf verborgenen Zeichen (${k6SymCount(e)}/5).`;
		case 100: return `Halte deinen Anhänger an die alte Tür.`;
		default: return `Nächstes Ziel: Elarion – die Stadt der ersten Erinnerung.`;
	}
}
function k6Tiles(e, t) {
	let n = e.flags, r = [];
	if (t === `heiligtum` && n.k6Shatter) for (let x = 10; x <= 12; x++) for (let y = 3; y <= 5; y++) r.push([x, y, `ũ`]);
	if (t === `zwischenwelt`) {
		for (let [pos, obj] of Object.entries(k6Objs)) n[`k6obj${obj.id}`] && r.push([...pos.split(`,`).map(Number), `ň`]);
		n.k6RiverOpen && r.push([16, 0, `ɫ`], [16, 1, `ɫ`]);
	}
	if (t === `zeitfluss`) {
		k6Seq = [];
		if (n.k6TimeSolved) {
			for (let y = 7; y <= 9; y++) r.push([11, y, `ɫ`]);
			for (let [x, y] of k6Stones) r.push([x, y, `Ł`]);
		}
	}
	if (t === `seelenhalle` && n.k6WardenDone) r.push([11, 0, `ɫ`], [11, 1, `ɫ`]);
	if (t === `zeichenkammer`) for (let pos of k6SymPos) n[`k6sym_${k6Key(pos)}`] && r.push([...pos.split(`,`).map(Number), `ɵ`]);
	return r;
}
async function k6Enter(e) {
	let t = e.save, n = e.map.id;
	if (t.step === 87 && t.flags.chapter5Done) return k6Start(e);
	n === `zwischenwelt` && t.step === 90 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Die Welt zwischen den Zeiten`, 2.6), await e.system(`${w} und Luma gelangen an einen unbekannten Ort: eine Welt zwischen Vergangenheit und Gegenwart.`), await e.system(`Hier existieren Erinnerungen als lebendige Orte. Ganze Städte schweben in der Dunkelheit, Flüsse fließen rückwärts, und Menschen wiederholen dieselben Augenblicke immer wieder.`), await e.think(`Hier wurden die verlorenen Erinnerungen der Welt gesammelt …`), await e.luma(`Sieh nur, die Gestalten auf den Inseln. Sie sind in einem einzigen Augenblick gefangen. Vielleicht können wir ihnen helfen.`), e.setStep(91)), n === `zeitfluss` && t.step === 93 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Der Fluss der Vergangenheit`, 2.6), await e.system(`Ein breiter Fluss versperrt den Weg nach Norden. Sein Wasser fließt rückwärts – zurück zu seiner Quelle.`), await e.luma(`Hier fließt die Zeit rückwärts. Pass auf die Strudel auf – sie ziehen alles zurück an den Anfang.`), await e.think(`Drei Steine und darüber Tafeln … Hier muss es einen Weg über den Fluss geben.`), e.setStep(94)), n === `seelenhalle` && t.step === 96 && await k6WardenIntro(e), n === `zeichenkammer` && t.step === 98 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Das Zeichen der Wahrheit`, 2.6), await e.system(`Eine stille Kammer. In der Nordwand steht eine alte Tür, in die fünf Zeichen eingraviert sind.`), await e.luma(`Die Zeichen auf der Tür sind erloschen. Vielleicht verbergen sich ihre Gegenstücke hier in der Kammer.`), await e.think(`Das Licht der Wahrheit … Damit habe ich im Herzen des Archivs schon einmal verborgene Zeichen gefunden.`), e.setStep(99));
}
async function k6Start(e) {
	await e.storyPages(k6Intro), e.travel(`heiligtum`, 11, 13, `up`), e.lumaFollow(), e.music(`chamber`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 6`, `Die Welt hinter dem Vergessen`, 3.4), await e.banner(`Abschnitt 1`, `Das zerbrochene Heiligtum`, 2.6), await e.system(`Vor ${w} schwebt der gewaltige Kristall. In seinem Inneren sind unzählige Erinnerungen gefangen.`), await e.luma(`Die Splitter ringsum … sie flüstern. Hör ihnen zu, bevor wir den Kristall berühren.`), e.setStep(88);
}
async function k6Interact(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `heiligtum`) {
		if (t === `c`) return k6Shard(e, n, r);
		if (t === `ɯ`) {
			if (i.step === 89) return k6Shatter(e);
			await e.system(`Ein gewaltiger Kristall. In seinem Inneren schweben unzählige Erinnerungen. Die Splitter ringsum flüstern leise.`);
		}
		return;
	}
	if (a === `zwischenwelt`) {
		if (t === `ǒ`) return k6TakeObj(e, n, r);
		if (t === `ǎ`) {
			if (i.step === 92) return k6Lighthouse(e);
			await e.system(i.step > 92 ? `Die Erinnerung an den Leuchtturm leuchtet still auf dem Sockel.` : `Ein Sockel aus Licht. Er scheint auf etwas zu warten.`);
		}
		return;
	}
	if (a === `zeitfluss` && t === `i`) return k6Plaque(e, n);
	if (a === `zeichenkammer`) {
		if (t === `c`) {
			await e.system(`Violette Kristalle. In ihrem Licht flimmern Zeichen, die du nicht lesen kannst.`);
			return;
		}
		if (t === `Þ`) return k6Door(e);
	}
}
async function k6Shard(e, t, n) {
	let r = e.save, i = `${t},${n}`, a = k6Shards[i];
	if (a) {
		if (r.step > 89 || r.flags[`k6shard_${k6Key(i)}`]) {
			await e.system(`Der Splitter ist verstummt.`);
			return;
		}
		r.flags[`k6shard_${k6Key(i)}`] = !0, e.sfx(`vision`), await e.system(a), e.refreshObjective(), k6ShardCount(r) >= 3 && r.step === 88 && (await e.luma(`Glückliche Tage, verlorene Menschen, vergessene Ereignisse … Alles ist in diesem Kristall gefangen.`), await e.think(`Ich sollte mir den großen Kristall genauer ansehen.`), e.setStep(89));
	}
}
async function k6Shatter(e) {
	let t = e.save;
	await e.system(`Als ${w} die Hand nach dem Kristall ausstreckt, erklingt eine vertraute Stimme.`), await e.vision(`mother`, [], async () => {
		await e.say(`Stimme der Mutter`, `Mein Sohn, wenn du diese Erinnerungen befreist, wird die Welt ihre Vergangenheit zurückerhalten. Doch auch all das Leid wird zurückkehren.`), await e.say(`Stimme der Mutter`, `Du musst verstehen, dass nicht jede Erinnerung nur Licht bedeutet.`);
	}), await e.think(`Ich werde sie nicht einfach freisetzen. Es muss einen anderen Weg geben.`), e.sfx(`rumble`), e.shake(1.4), await e.system(`Doch in diesem Moment beginnt der Kristall zu zerbrechen.`), t.flags.k6Shatter = !0;
	for (let n = 10; n <= 12; n++) for (let r = 3; r <= 5; r++) e.setTile(n, r, `ũ`);
	e.sfx(`cleanse`), e.burst(184, 72, 40, [
		`#fff2d0`,
		`#c8e4ff`,
		`#c08cff`
	], 160, 1.2), await e.wait(.8), e.sfx(`darkvoice`), e.k6Fig = 1, e.shake(.6), await e.system(`Aus seiner Mitte erscheint eine geheimnisvolle Gestalt. Sie trägt eine dunkle Rüstung, und ihre Augen glänzen wie zerbrochene Spiegel.`), await e.say(`Gestalt in dunkler Rüstung`, `Du glaubst, du kannst die Vergangenheit verändern?`, `dark`), await e.say(`Gestalt in dunkler Rüstung`, `Ich habe diese Welt vor ihrem eigenen Schmerz bewahrt.`, `dark`), await e.think(`Die Macht hinter dem Vergessen … Sie wurde noch nicht vollständig besiegt.`), await e.lumaMoveTo(e.p.x / 16 + 1, e.p.y / 16), await e.luma(`Ich bin bei dir, ${w}.`), e.k6LumaUntil = e.time + 7, e.sfx(`luma`), e.pendantFlicker(), await e.system(`Doch plötzlich beginnt Luma zu flackern. Ihr Körper wird durchsichtig …`), await e.system(`… und für einen kurzen Moment erkennt ${w} ein Zeichen auf ihrer Brust – dasselbe Zeichen, das auch auf seinem Anhänger zu sehen ist.`), await e.say(w, `Luma, dieses Zeichen …`), e.sfx(`darkvoice`), e.k6Fig = 0, t.flags.k6Portal = !0, e.shake(.8), e.burst(184, 72, 24, [
		`#2a1440`,
		`#7a4fc0`,
		`#140a1e`
	], 90, 1), await e.system(`Bevor er sie fragen kann, verschwindet die Gestalt. Zurück bleibt ein dunkles Portal.`), e.lumaFollow(), await e.luma(`Es führt tiefer hinein. Ich spüre dahinter Erinnerungen … unendlich viele.`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Das zerbrochene Heiligtum`, 2.4), e.setStep(90);
}
async function k6TakeObj(e, t, n) {
	let r = e.save, i = k6Objs[`${t},${n}`];
	i && (r.flags[`k6obj${i.id}`] = !0, e.setTile(t, n, `ň`), e.sfx(`item`), await e.system(i.text), await e.think(i.think), e.refreshObjective());
}
async function k6TalkEcho(e, t) {
	let n = e.save, r = k6Echo[t];
	if (n.flags[`k6free${t}`]) return;
	if (!n.flags[`k6obj${t}`]) {
		for (let t of r.loop) await e.say(r.name, t);
		n.flags[`k6met${t}`] || (n.flags[`k6met${t}`] = !0, await e.luma(r.hint));
		return;
	}
	await r.free(e), n.flags[`k6free${t}`] = !0, e.sfx(`cleanse`);
	let i = e.npcs.find((e) => e.def.id === `k6echo${t}`);
	i && (e.burst(i.x + 8, i.y + 8, 24, [
		`#e8fbff`,
		`#bff6ff`,
		`#fff2d0`
	], 100, 1), e.npcs = e.npcs.filter((e) => e !== i)), await e.system(`Die Gestalt lächelt – und löst sich in warmes Licht auf. Ihre Schleife ist gebrochen.`);
	let a = k6FreeCount(n);
	e.sfx(`progress`), e.refreshObjective(), await e.system(`Erinnerungsecho befreit! (${a}/3)`), a >= 3 && n.step === 91 && (await e.luma(`Sieh nur – im Norden! Auf der höchsten Insel ist ein Licht erschienen.`), e.setStep(92));
}
async function k6Lighthouse(e) {
	let t = e.save;
	await e.system(`Doch etwas stimmt nicht. Zwischen den Erinnerungen entdeckt ${w} plötzlich Bilder seiner eigenen Kindheit.`), await e.vision(`k6lighthouse`, [`Er sieht seine Mutter, den alten Leuchtturm von Marnhollow und einen kleinen Jungen, der ihm erschreckend ähnlich sieht.`], async () => {
		await e.system(`Seine Mutter hält den Jungen im Arm und sagt:`), await e.say(`Mutter`, `Wenn eines Tages alles verloren geht, wird er derjenige sein, der sich erinnert.`);
	}), await e.system(`Es ist eine Erinnerung, die er bisher nicht kannte.`), await e.think(`Dieser Junge … das bin ich. Hat meine Reise schon lange vor meinem ersten Abenteuer begonnen?`), await e.luma(`Sie wusste es. Sie wusste, dass du eines Tages hierherkommen würdest.`), e.sfx(`rumble`), e.shake(.8), t.flags.k6RiverOpen = !0, e.setTile(16, 1, `ɫ`), e.setTile(16, 0, `ɫ`), await e.system(`Hinter der Insel entsteht ein Weg aus Licht. Von dort hört man das Rauschen eines Flusses.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Die Welt zwischen den Zeiten`, 2.4), e.setStep(93);
}
async function k6Plaque(e, t) {
	let n = e.save, r = k6Plaques[t];
	r && (await e.system(`Eine Steintafel. Darauf steht:`), await e.system(r), n.flags.k6TimeSolved || (t === 19 ? await e.think(`Vom Ende zum Anfang … Ich muss die Erinnerung rückwärts erzählen.`) : n.flags.k6StoneHint || (n.flags.k6StoneHint = !0, await e.think(`Unter jeder Tafel steht ein Zeitstein. Mit meinem Schwert könnte ich sie anschlagen.`))));
}
function k6Strike(e, t, n) {
	let r = e.save;
	if (r.step < 94 || r.flags.k6TimeSolved || k6Seq.includes(t)) return null;
	return k6Seq.push(t), e.setTile(t, n, `Ł`), e.sfx(`note${k6Seq.length - 1}`), k6Order.slice(0, k6Seq.length).every((e, t) => e === k6Seq[t]) ? k6Seq.length < 3 ? null : async () => {
		r.flags.k6TimeSolved = !0, e.sfx(`secret`), await e.wait(.4), e.sfx(`rumble`), e.shake(1);
		for (let t = 7; t <= 9; t++) e.setTile(11, t, `ɫ`);
		await e.system(`Abend, Mittag, Morgen … Die Erinnerung ist vom Ende bis zum Anfang erzählt.`), await e.system(`Der Fluss der Vergangenheit hält inne. Eine Brücke aus Licht spannt sich über das Wasser.`), await e.luma(`Die Zeit fließt wieder in die richtige Richtung. Komm!`), e.setStep(95);
	} : async () => {
		await e.wait(.3), e.sfx(`wrong`), e.shake(.4);
		for (let [t, n] of k6Stones) e.setTile(t, n, `ł`);
		k6Seq = [], await e.system(`Die Zeitsteine erlöschen. Die Strömung reißt die Erinnerung zurück an ihren Anfang.`);
	};
}
async function k6Whirl(e) {
	e.sfx(`fall`), await e.fadeOut(.3), e.save.hp = Math.max(1, e.save.hp - 1), e.teleport(17, 17, `up`), await e.fadeIn(.3), await e.system(`Ein Strudel der Zeit reißt dich zurück – an den Anfang des Weges.`);
}
function k6Step(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `zeitfluss`) {
		if (t === `ŋ`) return () => k6Whirl(e);
		if (i.step === 95 && r <= 6) return async () => {
			e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Der Fluss der Vergangenheit`, 2.4), await e.think(`Dort oben … eine Halle voller Lichter.`), e.setStep(96);
		};
	}
	return a === `seelenhalle` && i.step === 97 && r <= 9 && !e.bossActive() ? async () => {
		e.sfx(`darkvoice`), await e.system(`Die Seelenlichter sammeln sich erneut um den Wächter …`), e.teleport(11, 8, `up`), e.startBoss(`warden`);
	} : a === `zeichenkammer` && t === `ʘ` && i.step >= 99 && !i.flags[`k6sym_${n}_${r}`] ? (i.flags[`k6sym_${n}_${r}`] = !0, e.setTile(n, r, `ɵ`), e.sfx(`secret`), async () => {
		let t = k6SymCount(i);
		await e.system(`Ein verborgenes Zeichen leuchtet auf: ${k6SymNames[t - 1]} (${t}/5)`), e.refreshObjective(), t >= 5 && i.step === 99 && await k6Truth(e);
	}) : null;
}
async function k6WardenIntro(e) {
	await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Der Wächter der verlorenen Seelen`, 2.6), await e.system(`Eine weite Halle über dem Nichts. Unzählige kleine Lichter schweben durch die Dunkelheit – Seelen, an die sich niemand mehr erinnert.`), e.sfx(`darkvoice`), await e.say(`Wächter der verlorenen Seelen`, `Halt. Hier ruhen die Erinnerungen derer, an die sich niemand mehr erinnert.`, `dark`), await e.say(`Wächter der verlorenen Seelen`, `Ich habe sie gesammelt, eine nach der anderen, damit sie nicht für immer verlöschen.`, `dark`), await e.say(w, `Dann lass sie frei! Sie gehören nicht in einen Käfig.`), await e.say(`Wächter der verlorenen Seelen`, `Frei? Draußen wartet nur das Vergessen. Hier bin ich ihr Gedächtnis.`, `dark`), await e.luma(`Er meint es nicht böse … Aber er hält sie fest, genau wie die Macht des Vergessens.`), await e.say(`Wächter der verlorenen Seelen`, `Wer die Seelen stört, muss an mir vorbei.`, `dark`), e.teleport(11, 8, `up`), e.startBoss(`warden`), await e.banner(`Bosskampf`, `Der Wächter der verlorenen Seelen`, 2.4), await e.luma(`Erst die Seelenlichter, die er ruft! Wenn seine Laterne hell aufleuchtet – schlag zu!`), e.setStep(97);
}
async function k6WardenDone(e) {
	let t = e.save;
	e.music(`chamber`), await e.wait(1), await e.system(`Die Laterne des Wächters zerspringt. Tausende kleine Lichter steigen auf.`), await e.say(`Wächter der verlorenen Seelen`, `Ich … wollte sie nur nicht allein lassen.`, `dark`), await e.say(w, `Sie sind nicht allein. Solange sich jemand an sie erinnert, sind sie nicht verloren.`), await e.say(`Wächter der verlorenen Seelen`, `Dann erinnere dich an sie, ${w}. An alle.`, `dark`), e.sfx(`cleanse`), e.burst(184, 68, 40, [
		`#e8fbff`,
		`#bff6ff`,
		`#fff2d0`
	], 140, 1.4), await e.system(`Der Wächter löst sich in Licht auf. Die Seelen schweben frei durch die Halle und verblassen sanft, als hätten sie endlich ihren Frieden gefunden.`), t.flags.k6WardenDone = !0, e.setTile(11, 1, `ɫ`), e.setTile(11, 0, `ɫ`), e.sfx(`rumble`), await e.system(`Im Norden erscheint ein schmaler Weg aus Licht.`), e.k6LumaUntil = e.time + 2.5, await e.luma(`Mir ist … seltsam. Als würde etwas in mir antworten.`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Der Wächter der verlorenen Seelen`, 2.4), e.setStep(98);
}
async function k6Truth(e) {
	e.sfx(`rumble`), await e.system(`Die fünf Zeichen strahlen auf. Auf der alten Tür beginnen ihre Gegenstücke zu glühen.`), e.k6LumaUntil = e.time + 12, e.sfx(`luma`), e.pendantFlicker(), await e.system(`Luma flackert stärker als je zuvor. Wieder erscheint das Zeichen auf ihrer Brust – und im selben Takt leuchtet ${w}s Anhänger.`), await e.say(w, `Luma … das Zeichen auf deiner Brust. Es ist dasselbe wie auf meinem Anhänger!`), await e.luma(`Ich weiß es nicht, ${w}. Seit wir durch das Portal gegangen sind, höre ich eine Stimme in mir. Sie klingt wie … meine eigene.`), await e.say(w, `Mein Anhänger und du – ihr seid miteinander verbunden. Vielleicht wart ihr das schon immer.`), await e.luma(`Vielleicht habe ich deshalb so lange auf dich gewartet …`), await e.fragmentGlow(), await e.think(`Der Anhänger ist ganz warm. Als wollte er mir zeigen, wohin wir gehen müssen.`), e.setStep(100);
}
async function k6Door(e) {
	let t = e.save;
	if (t.step < 99) {
		await e.system(`Eine alte Tür. Fünf Zeichen sind in sie eingraviert, doch sie sind erloschen.`);
		return;
	}
	if (t.step === 99) {
		await e.system(`Eine alte Tür mit fünf eingravierten Zeichen. ${k6SymCount(t)} von 5 leuchten.`);
		return;
	}
	if (t.step > 100) {
		await e.system(`Die Tür nach Elarion steht offen.`);
		return;
	}
	await e.system(`In die alte Tür sind fünf Zeichen eingraviert. Sie leuchten im selben Licht wie dein Anhänger.`), await e.system(`${w} hält seinen Anhänger davor …`), await e.pendantAwaken(), e.sfx(`rumble`), e.shake(1.2), t.flags.k6DoorOpen = !0, e.sfx(`door`), await e.system(`Langsam öffnet sich die Tür.`), await e.vision(`k6elarion`, [`Dahinter befindet sich eine riesige Stadt.`, `Doch diese Stadt ist nicht aus Stein gebaut. Sie besteht vollständig aus Erinnerungen.`], async () => {
		await e.system(`Über dem Eingang steht ein Name:`), e.sfx(`chapter`), await e.banner(`Elarion`, `Die Stadt der ersten Erinnerung`, 3.4);
	}), await e.system(`Luma betrachtet die Stadt mit traurigem Blick.`), await e.luma(`Hier hat alles begonnen, ${w}. Und hier wirst du erfahren, wer ich wirklich bin.`), e.setStep(101), t.flags.chapter6Done = !0, await e.endChapter(5);
}
function k6MapHeiligtum() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 16, `w`);
	return t(1, 2, 21, 12, `ũ`), t(10, 3, 3, 3, `ɯ`), n([
		[4, 5],
		[18, 5],
		[11, 10]
	], `c`), {
		...pt,
		id: `heiligtum`,
		name: `Das zerbrochene Heiligtum`,
		w: 23,
		h: 16,
		tiles: r(),
		warps: [{
			x: 11,
			y: 4,
			to: `zwischenwelt`,
			tx: 16,
			ty: 27,
			dir: `up`,
			flag: `k6Portal`
		}],
		music: `chamber`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 8
		}, {
			kind: `k6crystal`,
			x: 11,
			y: 4
		}],
		cutTo: `ũ`
	};
}
function k6MapZwischen() {
	let { set: e, rect: t, each: n, rows: r } = ft(34, 30, `ø`);
	return t(13, 24, 8, 5, `ň`), t(16, 19, 1, 5, `ɫ`), t(12, 11, 10, 8, `ň`), t(2, 20, 7, 7, `ň`), t(9, 25, 4, 1, `ɫ`), t(25, 20, 7, 7, `ň`), t(21, 25, 4, 1, `ɫ`), t(2, 6, 7, 8, `ň`), t(9, 12, 3, 1, `ɫ`), t(25, 6, 7, 8, `ň`), t(22, 12, 3, 1, `ɫ`), t(13, 2, 8, 6, `ň`), t(16, 8, 1, 3, `ɫ`), e(16, 4, `ǎ`), n([
		[29, 8],
		[3, 8],
		[3, 25]
	], `ǒ`), {
		...pt,
		id: `zwischenwelt`,
		name: `Die Welt zwischen den Zeiten`,
		w: 34,
		h: 30,
		tiles: r(),
		warps: [{
			x: 16,
			y: 0,
			to: `zeitfluss`,
			tx: 11,
			ty: 27,
			dir: `up`,
			flag: `k6RiverOpen`
		}],
		music: `memory`,
		indoor: !1,
		enemies: [
			{
				kind: `wisp`,
				x: 16,
				y: 15,
				steps: [90, 93]
			},
			{
				kind: `wisp`,
				x: 5,
				y: 9,
				steps: [90, 93]
			},
			{
				kind: `shade`,
				x: 28,
				y: 10,
				steps: [90, 93]
			},
			{
				kind: `wisp`,
				x: 29,
				y: 24,
				steps: [90, 93]
			}
		],
		decor: [
			{
				kind: `k6city`,
				x: 27,
				y: 2
			},
			{
				kind: `k6city`,
				x: 4,
				y: 2
			},
			{
				kind: `k6city`,
				x: 30,
				y: 17
			},
			{
				kind: `k6city`,
				x: 1,
				y: 17
			},
			{
				kind: `k6city`,
				x: 23,
				y: 28
			},
			{
				kind: `orbs`,
				x: 16,
				y: 15
			}
		],
		cutTo: `ň`
	};
}
function k6MapFluss() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 30, `w`);
	return t(1, 1, 21, 6, `ũ`), t(1, 7, 21, 3, `~`), t(1, 10, 21, 8, `ũ`), t(1, 19, 21, 9, `ũ`), e(17, 18, `ũ`), e(11, 0, `ũ`), t(5, 12, 1, 4, `~`), t(17, 11, 1, 4, `~`), n([
		[4, 18],
		[8, 18],
		[12, 18],
		[19, 18]
	], `i`), n(k6Stones, `ł`), n([
		[8, 11],
		[9, 14],
		[13, 12],
		[14, 15],
		[3, 16],
		[20, 13],
		[11, 13]
	], `ŋ`), {
		...pt,
		id: `zeitfluss`,
		name: `Der Fluss der Vergangenheit`,
		w: 23,
		h: 30,
		tiles: r(),
		warps: [{
			x: 11,
			y: 0,
			to: `seelenhalle`,
			tx: 11,
			ty: 10,
			dir: `up`
		}],
		music: `dream`,
		indoor: !0,
		enemies: [
			{
				kind: `shade`,
				x: 6,
				y: 15,
				steps: [93, 96]
			},
			{
				kind: `shade`,
				x: 16,
				y: 16,
				steps: [93, 96]
			},
			{
				kind: `wisp`,
				x: 11,
				y: 3,
				steps: [93, 96]
			},
			{
				kind: `wisp`,
				x: 18,
				y: 24,
				steps: [93, 96]
			}
		],
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 8
		}],
		cutTo: `ũ`
	};
}
function k6MapSeelen() {
	let { set: e, rect: t, rows: n } = ft(23, 13, `ø`);
	return t(1, 2, 21, 8, `ũ`), e(11, 10, `ũ`), e(11, 11, `o`), {
		...pt,
		id: `seelenhalle`,
		name: `Die Halle der verlorenen Seelen`,
		w: 23,
		h: 13,
		tiles: n(),
		warps: [{
			x: 11,
			y: 11,
			to: `zeitfluss`,
			tx: 11,
			ty: 1,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `zeichenkammer`,
			tx: 11,
			ty: 12,
			dir: `up`,
			flag: `k6WardenDone`
		}],
		music: `shadow`,
		indoor: !1,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 6
		}],
		cutTo: `ũ`
	};
}
function k6MapZeichen() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 15, `w`);
	return t(1, 2, 21, 11, `ũ`), e(11, 1, `Þ`), e(11, 13, `ũ`), e(11, 14, `o`), n([
		[1, 2],
		[21, 2],
		[1, 12],
		[21, 12]
	], `c`), n(k6SymPos.map((e) => e.split(`,`).map(Number)), `ʘ`), {
		...pt,
		id: `zeichenkammer`,
		name: `Die Kammer der Zeichen`,
		w: 23,
		h: 15,
		tiles: r(),
		warps: [{
			x: 11,
			y: 14,
			to: `seelenhalle`,
			tx: 11,
			ty: 2,
			dir: `down`
		}],
		music: `finale`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 7
		}, {
			kind: `k6door`,
			x: 11,
			y: 1
		}],
		cutTo: `ũ`
	};
}
function k6Maps() {
	return [
		k6MapHeiligtum(),
		k6MapZwischen(),
		k6MapFluss(),
		k6MapSeelen(),
		k6MapZeichen()
	];
}
function k6VisLighthouse(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0a1030`,
		`#1c2a58`,
		`#2a3a68`
	]), e.fillRect(0, 0, R, z);
	for (let n = 0; n < 40; n++) e.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t * 1.5 + n))})`, e.fillRect(n * 89 % R, n * 41 % 100, 1, 1);
	e.fillStyle = Ta(e, 120, z, [`#1a2a50`, `#0a1228`]), e.fillRect(0, 120, R, 72), e.fillStyle = `rgba(200,230,255,0.25)`;
	for (let n = 0; n < 12; n++) e.fillRect((n * 53 + t * 10) % 360 - 20, 130 + n * 5 % 50, 14, 1);
	e.fillStyle = `#0c1020`, e.beginPath(), e.moveTo(150, 124), e.lineTo(320, 116), e.lineTo(320, z), e.lineTo(130, z), e.fill();
	let n = Math.sin(t * .9) * 40;
	e.fillStyle = `rgba(255,240,190,0.22)`, e.beginPath(), e.moveTo(240, 43), e.lineTo(40, 23 + n), e.lineTo(40, 63 + n), e.fill(), e.fillStyle = `#d8d0c0`, e.beginPath(), e.moveTo(226, 120), e.lineTo(232, 48), e.lineTo(248, 48), e.lineTo(254, 120), e.fill(), e.fillStyle = `#b04040`, e.fillRect(229, 70, 22, 6), e.fillRect(227, 96, 26, 6), e.fillStyle = `#2a2a3a`, e.fillRect(229, 36, 22, 12), e.fillStyle = `#fff2c0`, e.fillRect(232, 39, 16, 6), V(e, 240, 42, 30, `rgba(255,240,190,0.8)`), V(e, 200, 100, 26, `rgba(255,220,150,0.45)`), e.fillStyle = `rgba(240,232,210,0.95)`, e.beginPath(), e.moveTo(196, 96), e.lineTo(186, 122), e.lineTo(208, 122), e.lineTo(202, 96), e.fill(), e.fillRect(194, 86, 10, 11), B(e, 199, 81, 5, 6), e.fillStyle = `rgba(255,248,230,0.98)`, B(e, 206, 99, 4, 5), B(e, 207, 92, 3, 3);
}
function k6VisElarion(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0a0a24`,
		`#2a2058`,
		`#6a5a9a`
	]), e.fillRect(0, 0, R, z), V(e, 160, 110, 160, `rgba(255,230,200,0.35)`);
	for (let [n, r, i] of [
		[40, 60, 18],
		[70, 90, 22],
		[104, 40, 16],
		[134, 100, 20],
		[160, 120, 26],
		[192, 96, 20],
		[222, 50, 16],
		[250, 84, 22],
		[282, 64, 18]
	]) {
		let a = .45 + .2 * Math.sin(t * 1.3 + n);
		e.fillStyle = `rgba(200,190,255,${a})`, e.fillRect(n - i / 2, 150 - r, i, r), e.beginPath(), e.moveTo(n - i / 2 - 2, 150 - r), e.lineTo(n, 136 - r), e.lineTo(n + i / 2 + 2, 150 - r), e.fill(), e.fillStyle = `rgba(255,240,210,${a + .2})`;
		for (let t = 156 - r; t < 146; t += 10) e.fillRect(n - 2, t, 4, 4);
	}
	for (let n = 0; n < 36; n++) {
		let r = (t * .1 + n / 36) % 1;
		V(e, 10 + n * 37 % 300, 160 - r * 160, 4, `rgba(255,248,220,0.85)`);
	}
	e.fillStyle = `#120e26`, e.fillRect(0, 150, R, 42), e.fillStyle = `rgba(255,240,210,0.25)`, e.beginPath(), e.moveTo(146, 150), e.lineTo(174, 150), e.lineTo(210, z), e.lineTo(110, z), e.fill(), Ea(e, 160, 176, `#0a0818`), V(e, 172, 160 + Math.sin(t * 3) * 2, 8, `rgba(191,246,255,0.9)`);
}
// ===== Kapitel 7 – Die Stadt der ersten Erinnerung =====
var k7Set = new Set([
	`elarion`,
	`forscherhaus`,
	`erinnerungsturm1`,
	`erinnerungsturm2`,
	`erinnerungsturm3`,
	`turmkrone`
]);
var k7Inter = {
	elarion: `LOMlDÞXe`,
	forscherhaus: `StcKX`,
	erinnerungsturm1: `i`,
	erinnerungsturm2: ``,
	erinnerungsturm3: `i`,
	turmkrone: `ɯ`
};
var k7Intro = [
	`Das Geheimnis von Elarion.\n\nNachdem ${w} und Luma das Portal durchschritten haben, betreten sie die geheimnisvolle Stadt Elarion.`,
	`Es ist ein Ort, der seit unzähligen Jahren existieren soll. Doch anders als in den anderen vergessenen Orten ist hier alles lebendig.`,
	`Menschen gehen durch die Straßen, Händler verkaufen ihre Waren und Kinder spielen auf den Plätzen.`
];
var k7Story = [
	`Nachdem ${w} und Luma das Portal durchschritten haben, betreten sie die geheimnisvolle Stadt Elarion. Anders als in den anderen vergessenen Orten ist hier alles lebendig.`,
	`Menschen gehen durch die Straßen, Händler verkaufen ihre Waren und Kinder spielen auf den Plätzen. Doch keiner dieser Menschen ist wirklich am Leben. Sie sind Erinnerungen – Teile der Vergangenheit, die von der Welt vergessen wurden.`,
	`Einst war Elarion das Zentrum einer uralten Zivilisation. Ihre Menschen konnten Erinnerungen bewahren und sogar zwischen Generationen weitergeben. In der Mitte der Stadt steht der Turm der ersten Erinnerung.`,
	`Dort begegnen ${w} und Luma dem alten Eryndor. Er erkennt ${w} sofort: „Du bist also zurückgekehrt.“`,
	`Eryndor erzählt, dass ${w}s Mutter zu den letzten Hütern der Erinnerungen gehörte. Bei einem Experiment wurde eine uralte Energie freigesetzt, die Erinnerungen vollständig aus der Welt löschte.`,
	`Um ihren Sohn zu retten, erschuf sie den Erinnerungs-Samen, versiegelte einen Teil der ursprünglichen Erinnerung in ihm – und opferte dafür ihre eigene Existenz.`,
	`Dann beginnt der Turm zu leuchten, und eine Stimme erklingt: „${w} … mein Sohn. Wenn du mich hören kannst, dann hast du es bis hierher geschafft.“ Luma senkt ihren Kopf.`
];
var k7Residents = {
	mirela: {
		name: `Händlerin Mirela`,
		first: async (e) => {
			await e.say(`Händlerin Mirela`, `Lichtäpfel! Frische Lichtäpfel vom Morgenmarkt!`), await e.say(w, `Wie lange steht dein Stand schon hier?`), await e.say(`Händlerin Mirela`, `Seit heute Morgen, natürlich. Wie jeden Morgen.`), await e.say(`Händlerin Mirela`, `… Wie jeden Morgen. Seltsam. Ich kann mich an keinen Abend erinnern.`), await e.think(`Sie merkt nicht, dass dieser Morgen nie endet.`);
		},
		again: `Lichtäpfel! Frisch vom Morgenmarkt! … Habe ich das eben schon gesagt?`
	},
	kinder: {
		name: `Tavi`,
		first: async (e) => {
			await e.say(`Tavi`, `Wir spielen Hüter und Vergesser! Ich bin die Hüterin. Wenn Nell mich fängt, muss ich alles vergessen!`), await e.say(`Nell`, `Aber du vergisst doch nie was. Hier vergisst keiner was.`), await e.say(w, `Wie lange spielt ihr schon?`), await e.say(`Tavi`, `Schon immer! … Oder seit gestern? Das ist doch dasselbe.`), await e.think(`Selbst ihre Spiele handeln vom Erinnern.`);
		},
		again: `Eins, zwei, drei – die Hüterin ist frei!`
	},
	oswin: {
		name: `Laternenanzünder Oswin`,
		first: async (e) => {
			await e.say(`Laternenanzünder Oswin`, `Bald wird es dunkel. Dann zünde ich die Laternen an, damit die Erinnerungen den Heimweg finden.`), await e.say(w, `Wird es hier denn jemals dunkel?`), await e.say(`Laternenanzünder Oswin`, `… Nein. Nie. Und trotzdem warte ich jeden Abend darauf.`), await e.say(`Laternenanzünder Oswin`, `Siehst du den Turm dort? Der Turm der ersten Erinnerung. Seit dem großen Leuchten hat ihn niemand mehr betreten.`);
		},
		again: `Bald wird es dunkel. Ganz bestimmt.`
	}
};
var k7TalkCount = (e) => Object.keys(k7Residents).filter((t) => e.flags[`k7talk_${t}`]).length;
var k7Statues = {
	"5,9": {
		id: 1,
		text: [`»Ilvara, die Erste Hüterin.«`, `»Sie lehrte, dass eine Erinnerung nicht stirbt, solange jemand sie weitergibt.«`]
	},
	"12,9": {
		id: 2,
		text: [`»Corvan, Hüter der Brücke.«`, `»Er verband die Erinnerungen der Alten mit den Träumen der Kinder. So trug jede Generation das Wissen der vorigen in sich.«`]
	},
	"5,13": {
		id: 3,
		text: [`»Seyla, Hüterin der Stimmen.«`, `»Sie bewahrte Lieder, Namen und Geschichten in Kristallen aus Licht, damit niemand je ganz verloren ging.«`]
	},
	"12,13": {
		id: 4,
		text: [`»Taren, der Turmbauer.«`, `»Er errichtete den Turm der ersten Erinnerung. Darin ruht die älteste Erinnerung der Welt – der Ursprung des Erinnerungs-Samens.«`]
	}
};
var k7StatueCount = (e) => [
	1,
	2,
	3,
	4
].filter((t) => e.flags[`k7statue${t}`]).length;
var k7Notes = {
	"4,1": {
		id: 1,
		title: `Ein Forschungstagebuch der letzten Hüter. Auf einer Seite steht:`,
		text: [`»Tag 211. Heute haben wir eine Erinnerung von einem Menschen auf einen anderen übertragen, ohne dass sie beim ersten verblasste. Eryndor hat vor Freude geweint.«`, `»Wenn uns das für eine ganze Stadt gelingt – für die ganze Welt –, dann muss nie wieder etwas vergessen werden.«`],
		think: `Diese Handschrift … ich habe sie schon einmal gesehen. Im Archiv.`
	},
	"2,3": {
		id: 2,
		title: `Lose Blätter mit Notizen zum Experiment:`,
		text: [`»Unter dem Turm der ersten Erinnerung ruht eine uralte Energie. Älter als Elarion. Älter als jede Erinnerung.«`, `»Morgen bündeln wir sie. Mein Sohn hat heute nach einem Leuchtturm gefragt, den er im Traum gesehen hat. Er ist drei Jahre alt und erinnert sich an Dinge, die er nie erlebt hat.«`],
		think: `Drei Jahre alt … das war ich.`
	},
	"8,5": {
		id: 3,
		title: `Ein letzter Eintrag, hastig geschrieben:`,
		text: [`»Es ist schiefgegangen. Die Energie speichert die Erinnerungen nicht – sie löscht sie. Die Menschen vergessen ihre Namen, ihre Geschichte und schließlich, dass sie jemals existiert haben.«`, `»Ich kann es nicht mehr aufhalten. Aber ich kann etwas retten. Ich werde einen Samen erschaffen und einen Teil der ersten Erinnerung darin versiegeln. In ihm.«`, `»Verzeih mir, mein Sohn. Eines Tages wirst du verstehen.«`],
		think: `Mutter …`
	}
};
var k7NoteCount = (e) => [
	1,
	2,
	3
].filter((t) => e.flags[`k7note${t}`]).length;
var k7Plates = {
	"16,10": {
		n: 1,
		name: `das Zeichen des Kindes`
	},
	"6,10": {
		n: 2,
		name: `das Zeichen des Turms`
	},
	"17,5": {
		n: 3,
		name: `das Zeichen des Sturms`
	},
	"5,5": {
		n: 4,
		name: `das Zeichen des Samens`
	}
};
var k7Seq = [];
var k7Plaques = {
	erinnerungsturm1: {
		"13,13": [`»Prüfung der Erinnerung.«`, `»Erzähle die erste Erinnerung so, wie sie geschah: Ein Kind kam in die Stadt. Die Hüterin stieg in den Turm. Ein Sturm erwachte. Ein Samen wurde geboren.«`],
		"16,9": [`»Das Kind.«`],
		"6,9": [`»Der Turm.«`],
		"17,4": [`»Der Sturm.«`],
		"5,4": [`»Der Samen.«`]
	},
	erinnerungsturm3: { "9,18": [`»Prüfung der Wahrheit.«`, `»Nicht alles, was leuchtet, trägt dich. Die Wahrheit zeigt sich nur dem, der sie sucht.«`] }
};
var k7HiddenPath = [
	[11, 16],
	[11, 15],
	[11, 14],
	[10, 14],
	[9, 14],
	[8, 14],
	[8, 13],
	[8, 12],
	[8, 11],
	[9, 11],
	[10, 11],
	[11, 11],
	[12, 11],
	[13, 11],
	[14, 11],
	[14, 10],
	[14, 9],
	[14, 8],
	[13, 8],
	[12, 8],
	[12, 7],
	[12, 6],
	[12, 5]
];
var k7Waves = {
	1: [
		[`shade`, 6, 5],
		[`shade`, 16, 5],
		[`shade`, 11, 4]
	],
	2: [
		[`shade`, 5, 9],
		[`shade`, 17, 9],
		[`wisp`, 8, 4],
		[`wisp`, 14, 4]
	],
	3: [
		[`shade`, 5, 5],
		[`shade`, 17, 5],
		[`shade`, 5, 10],
		[`shade`, 17, 10],
		[`wisp`, 11, 4]
	]
};
var k7Npcs = [
	{
		id: `k7mirela`,
		name: `Händlerin Mirela`,
		map: `elarion`,
		sprite: `k7mirela`,
		ghost: !0,
		pos: () => [30, 10],
		news: (e) => e.step === 102 && !e.flags.k7talk_mirela,
		talk: (e) => k7TalkResident(e, `mirela`)
	},
	{
		id: `k7tavi`,
		name: `Tavi`,
		map: `elarion`,
		sprite: `k7tavi`,
		ghost: !0,
		wander: 1.2,
		pos: () => [5, 30],
		news: (e) => e.step === 102 && !e.flags.k7talk_kinder,
		talk: (e) => k7TalkResident(e, `kinder`)
	},
	{
		id: `k7nell`,
		name: `Nell`,
		map: `elarion`,
		sprite: `k7nell`,
		ghost: !0,
		wander: 1.2,
		pos: () => [8, 31],
		news: () => !1,
		talk: (e) => k7TalkResident(e, `kinder`)
	},
	{
		id: `k7oswin`,
		name: `Laternenanzünder Oswin`,
		map: `elarion`,
		sprite: `k7oswin`,
		ghost: !0,
		pos: () => [22, 16],
		news: (e) => e.step === 102 && !e.flags.k7talk_oswin,
		talk: (e) => k7TalkResident(e, `oswin`)
	},
	{
		id: `k7ana`,
		name: `Schülerin Ana`,
		map: `elarion`,
		sprite: `k7ana`,
		ghost: !0,
		pos: () => [7, 15],
		news: () => !1,
		talk: async (e) => {
			e.save.step < 104 ? await e.say(`Schülerin Ana`, `Ich lerne bei den alten Hütern. Sie sagen, eine Erinnerung ist wie ein Licht: Man kann sie weitergeben, ohne dass sie beim Geber erlischt.`) : (await e.say(`Schülerin Ana`, `Die Statuen zeigen die großen Hüter von Elarion. Nur die fünfte hat kein Gesicht.`), await e.say(`Schülerin Ana`, `Mein Lehrer sagt, ihr Name wurde nicht vergessen – er wurde gelöscht. Das ist etwas anderes.`));
		}
	},
	{
		id: `k7eryndor`,
		name: `Eryndor`,
		map: `elarion`,
		sprite: `k7eryndor`,
		pos: (e) => e.step <= 105 ? [10, 9] : [22, 12],
		gone: (e) => !e.flags.k7Met,
		news: (e) => e.step === 105,
		talk: (e) => k7TalkEryndor(e)
	},
	{
		id: `k7eryndorHaus`,
		name: `Eryndor`,
		map: `forscherhaus`,
		sprite: `k7eryndor`,
		pos: () => [7, 7],
		gone: (e) => !e.flags.k7NotesDone,
		news: () => !1,
		talk: async (e) => {
			await e.say(`Eryndor`, `Der Turm hat sich geöffnet. Geh, ${w}. Ich habe lange genug auf diesen Tag gewartet.`);
		}
	}
];
function k7Sec(e) {
	return e < 104 ? 1 : e < 106 ? 2 : e < 108 ? 3 : e < 112 ? 4 : 5;
}
function k7Obj(e) {
	switch (e.step) {
		case 102: return `Erkunde Elarion und sprich mit den Bewohnern (${k7TalkCount(e)}/3).`;
		case 103: return `Gehe zum Turm in der Mitte der Stadt.`;
		case 104: return `Lies die Inschriften der alten Hüter auf dem Platz im Westen (${k7StatueCount(e)}/4).`;
		case 105: return `Sprich mit Eryndor an der namenlosen Statue.`;
		case 106: return `Gehe zum Haus der letzten Forscher im Osten der Stadt.`;
		case 107: return `Finde die Aufzeichnungen deiner Mutter (${k7NoteCount(e)}/3).`;
		case 108: return `Betritt den Turm der ersten Erinnerung.`;
		case 109: return `Prüfung der Erinnerung: Betritt die Zeichen im Boden in der richtigen Reihenfolge.`;
		case 110: return `Prüfung des Mutes: Besiege die Schatten in der Halle.`;
		case 111: return `Prüfung der Wahrheit: Finde den wahren Weg über den Abgrund.`;
		case 112: return `Steige auf die Spitze des Turms und berühre die erste Erinnerung.`;
		default: return `Nächstes Ziel: Lumas Geheimnis.`;
	}
}
function k7Tiles(e, t) {
	let n = e.flags, r = [];
	if (t === `elarion` && n.k7TowerOpen && r.push([19, 9, `ɫ`], [20, 9, `ɫ`]), t === `erinnerungsturm1` && (k7Seq = [], n.k7Trial1)) {
		for (let e of Object.keys(k7Plates)) r.push([...e.split(`,`).map(Number), `ɵ`]);
		r.push([11, 1, `ɫ`], [11, 0, `ɫ`]);
	}
	return t === `erinnerungsturm2` && n.k7Trial2 && r.push([11, 1, `ɫ`], [11, 0, `ɫ`]), r;
}
async function k7Enter(e) {
	let t = e.save, n = e.map.id;
	if (t.step === 101 && t.flags.chapter6Done) return k7Start(e);
	n === `forscherhaus` && t.step === 106 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Das Haus der letzten Forscher`, 2.6), await e.system(`Staub liegt auf Regalen, Tischen und Kristallen. Hier scheint die Zeit stehen geblieben zu sein – an dem Tag, an dem alles geschah.`), await e.luma(`…`), await e.think(`Irgendwo hier müssen ihre Aufzeichnungen sein.`), e.setStep(107)), n === `erinnerungsturm1` && t.step === 108 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Der Turm der ersten Erinnerung`, 2.6), await e.system(`Hallen aus hellem, uraltem Stein. Die alten Hüter haben ihre wichtigste Erinnerung mit Prüfungen geschützt.`), await e.luma(`Wer die erste Erinnerung erreichen will, muss zeigen, dass er sie verdient.`), await e.think(`Zeichen im Boden und Tafeln an den Wänden … Ich sollte sie zuerst lesen.`), e.setStep(109)), n === `erinnerungsturm2` && t.step === 110 && !t.flags.k7T2Seen && (t.flags.k7T2Seen = !0, await e.wait(.3), await e.system(`Eine weite, runde Halle. Der Boden ist von alten Kampfspuren gezeichnet.`), await e.luma(`Die Prüfung des Mutes. Ich spüre Schatten, die nur darauf warten, dass jemand die Mitte betritt.`)), n === `erinnerungsturm3` && t.step === 111 && !t.flags.k7T3Seen && (t.flags.k7T3Seen = !0, await e.wait(.3), await e.system(`Ein Abgrund trennt dich vom Aufgang. Rechts spannt sich ein leuchtender Weg aus Licht darüber.`), await e.luma(`Dieser Weg aus Licht … Irgendetwas stimmt nicht mit ihm.`), await e.think(`Das Licht der Wahrheit zeigt mir, was verborgen ist. Vielleicht auch einen Weg.`)), n === `turmkrone` && t.step === 112 && !t.flags.k7KroneSeen && (t.flags.k7KroneSeen = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Die Stimme der Mutter`, 2.6), await e.system(`Die Spitze des Turms. Über ganz Elarion schwebt ein goldener Kristall – die erste Erinnerung.`), await e.think(`Er leuchtet im selben Takt wie mein Anhänger.`));
}
async function k7Start(e) {
	await e.storyPages(k7Intro), e.travel(`elarion`, 20, 32, `up`), e.lumaFollow(), e.music(`memory`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 7`, `Die Stadt der ersten Erinnerung`, 3.4), await e.banner(`Abschnitt 1`, `Die vergessenen Straßen`, 2.6), await e.system(`Doch keiner dieser Menschen ist wirklich am Leben.`), await e.system(`Sie sind Erinnerungen. Jeder Bewohner ist ein Teil der Vergangenheit, der von der Welt vergessen wurde.`), await e.luma(`Hör ihnen zu, ${w}. Vielleicht wissen sie mehr, als sie selbst ahnen.`), e.setStep(102);
}
async function k7TalkResident(e, t) {
	let n = e.save, r = k7Residents[t];
	if (n.flags[`k7talk_${t}`]) {
		await e.say(r.name, r.again);
		return;
	}
	await r.first(e), n.flags[`k7talk_${t}`] = !0, n.step === 102 && (e.sfx(`progress`), e.refreshObjective(), k7TalkCount(n) >= 3 && (await e.luma(`Sie leben, aber sie sind nicht lebendig. Jeder hier ist eine Erinnerung – ein Stück Vergangenheit, das die Welt vergessen hat.`), await e.think(`Eine ganze Stadt aus vergessenen Menschen … Und in ihrer Mitte dieser Turm.`), await e.luma(`Der Turm der ersten Erinnerung. Dort soll die Wahrheit über den Ursprung des Erinnerungs-Samens liegen.`), e.setStep(103)));
}
function k7SpawnNpc(e, t, n, r) {
	let i = Ri.find((e) => e.id === t);
	if (!i) return null;
	let a = e.npcs.find((e) => e.def === i);
	return a || (a = {
		def: i,
		x: n * 16,
		y: r * 16,
		hx: n * 16,
		hy: r * 16,
		t: 0,
		path: [],
		wt: 1,
		wvx: 0
	}, e.npcs.push(a)), a.x = a.hx = n * 16, a.y = a.hy = r * 16, e.burst(n * 16 + 8, r * 16 + 8, 14, [`#e8fbff`, `#fff2d0`], 70, .8), a;
}
async function k7MeetEryndor(e) {
	let t = e.save;
	t.flags.k7Met = !0, await e.system(`Aus dem Schatten des Turms tritt ein alter Mann. Er sieht ${w} an, als hätte er ihn erwartet.`), k7SpawnNpc(e, `k7eryndor`, 21, 12), e.sfx(`luma`), await e.say(`Eryndor`, `Du bist also zurückgekehrt.`), await e.say(w, `Zurückgekehrt? Ich war noch nie hier.`), await e.system(`Der alte Mann lächelt traurig.`), await e.say(`Eryndor`, `Dein Körper vielleicht nicht. Aber deine Erinnerung war schon immer ein Teil dieser Stadt.`), await e.say(w, `Wer bist du?`), await e.say(`Eryndor`, `Mein Name ist Eryndor. Einst war ich ein Hüter wie die anderen. Heute bin ich nur noch einer, der sich erinnert.`), await e.say(`Eryndor`, `Komm zum Platz der alten Hüter, im Westen der Stadt. Dort beginnt deine Geschichte – lange bevor du dich an sie erinnern konntest.`), await e.system(`Luma sagt kein Wort. Sie hält sich dicht hinter ${w}.`);
	let n = e.npcs.find((e) => e.def.id === `k7eryndor`);
	n && (n.x = n.hx = 160, n.y = n.hy = 144), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Die vergessenen Straßen`, 2.4), await e.banner(`Abschnitt 2`, `Der Platz der alten Hüter`, 2.6), e.setStep(104);
}
async function k7TalkEryndor(e) {
	let t = e.save;
	if (t.step === 104) {
		await e.say(`Eryndor`, `Lies zuerst, was auf den Statuen geschrieben steht. Dann wirst du verstehen, was ich dir erzählen muss.`);
		return;
	}
	if (t.step === 105) {
		await e.say(`Eryndor`, `Elarion war einst das Herz einer uralten Zivilisation. Ihre Menschen konnten Erinnerungen bewahren – und sie sogar von einer Generation an die nächste weitergeben.`), await e.say(`Eryndor`, `Ein Kind konnte sich an das Lachen seiner Urgroßmutter erinnern, als hätte es sie selbst gekannt. Niemand ging je ganz verloren.`), await e.say(w, `Und die fünfte Statue? Sie hat kein Gesicht.`), await e.say(`Eryndor`, `Sie gehört der letzten Hüterin. Ihr Name wurde aus der Welt gelöscht – aus jedem Stein, jedem Buch, jedem Gedächtnis.`), await e.say(`Eryndor`, `Du wurdest als kleines Kind nach Elarion gebracht, ${w}. Deine Mutter gehörte zu den letzten Hütern der Erinnerungen.`), await e.say(w, `Meine Mutter … war hier?`), await e.say(`Eryndor`, `Gemeinsam mit anderen Forschern hat sie nach einem Weg gesucht, die Vergangenheit der Welt für immer zu bewahren.`), await e.say(`Eryndor`, `Ihre Aufzeichnungen liegen noch im Haus der letzten Forscher, im Osten der Stadt. Ich habe es all die Jahre verschlossen gehalten. Für dich.`), e.sfx(`item`), await e.system(`Eryndor reicht dir einen kleinen Schlüssel aus Licht.`), t.flags.k7HouseOpen = !0, await e.system(`Luma sieht die Statue ohne Gesicht lange an. Dann wendet sie sich ab.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Der Platz der alten Hüter`, 2.4), e.setStep(106);
		return;
	}
	if (t.step < 108) {
		await e.say(`Eryndor`, `Das Haus der letzten Forscher liegt im Osten der Stadt. Das Dach ist blau – wie früher.`);
		return;
	}
	await e.say(`Eryndor`, t.step >= 113 ? `Was auch immer sie dir verschwiegen hat, ${w} – sie hat dich nie allein gelassen.` : `Der Turm wartet auf dich, ${w}.`);
}
async function k7Interact(e, t, n, r) {
	let i = e.save, a = e.map.id, o = `${n},${r}`;
	if (a === `elarion`) {
		if (t === `L`) return k7Statue(e, n, r);
		if (t === `Þ`) {
			if (i.step === 103) return k7MeetEryndor(e);
			await e.system(`Das Tor des Turms. Kein Griff, kein Schloss – nur das Zeichen deines Anhängers, matt und kalt.`);
			return;
		}
		if (t === `D`) {
			n === 30 && r === 24 ? await e.system(i.flags.k7HouseOpen ? `Das Haus der letzten Forscher.` : `Ein Haus mit blauem Dach. Auf einem verblassten Schild steht: »Haus der letzten Forscher«. Die Tür ist verschlossen.`) : await e.system(`Hinter der Tür hört man Stimmen, Lachen und das Klappern von Geschirr – die Erinnerung an einen ganz gewöhnlichen Abend.`);
			return;
		}
		let s = {
			O: `Ein Brunnen aus hellem Stein. Sein Wasser fließt nach oben und löst sich in kleine Lichter auf.`,
			M: `Ein Marktstand voller Lichtäpfel, Bänder und kleiner Kristalle. Alles sieht aus, als wäre es gerade erst hingelegt worden.`,
			l: `Eine Laterne. Sie ist nicht angezündet – und trotzdem leuchtet sie ein wenig.`,
			X: `Kisten mit Waren. Darauf steht in alter Schrift: »Für den Morgenmarkt.«`,
			e: `Eine Bank. Auf der Lehne sind zwei Namen eingeritzt. Einer davon ist nicht mehr zu lesen.`
		};
		s[t] && await e.system(s[t]);
		return;
	}
	if (a === `forscherhaus`) {
		if (k7Notes[o]) return k7Note(e, o);
		let s = {
			S: `Ein Regal voller Bücher über Erinnerungen, Kristalle und Licht. Viele Seiten sind leer – als wäre die Schrift einfach verschwunden.`,
			t: `Ein Arbeitstisch voller Werkzeuge und zerbrochener Glaskolben.`,
			c: `Ein Erinnerungskristall. Er ist dunkel und kalt.`,
			K: `Ein kleiner Ofen. Die Asche darin ist längst erkaltet.`,
			X: `Eine Kiste mit leeren Kristallfassungen.`
		};
		s[t] && await e.system(s[t]);
		return;
	}
	if (t === `i` && k7Plaques[a]?.[o]) {
		await e.system(`Eine Steintafel. Darauf steht:`);
		for (let t of k7Plaques[a][o]) await e.system(t);
		return;
	}
	if (a === `turmkrone` && t === `ɯ`) {
		if (i.step === 112) return k7MotherVoice(e);
		await e.system(`Der goldene Kristall leuchtet still über der Stadt.`);
	}
}
async function k7Statue(e, t, n) {
	let r = e.save, i = k7Statues[`${t},${n}`];
	if (!i) {
		await e.system(`Eine Statue ohne Gesicht. Der Name auf ihrem Sockel ist nicht verwittert – er ist einfach fort.`), r.step >= 104 && r.step <= 105 && (e.pendantFlicker(), await e.think(`Als ich davorstehe, wird mein Anhänger warm.`));
		return;
	}
	await e.system(`Eine Statue aus hellem Stein. Auf dem Sockel steht:`);
	for (let t of i.text) await e.system(t);
	r.step === 104 && !r.flags[`k7statue${i.id}`] && (r.flags[`k7statue${i.id}`] = !0, e.sfx(`progress`), e.refreshObjective(), k7StatueCount(r) >= 4 && (await e.luma(`Vier Hüter … und ein fünfter Platz ohne Namen.`), await e.think(`Eryndor wartet an der Statue ohne Gesicht.`), e.setStep(105)));
}
async function k7Note(e, t) {
	let n = e.save, r = k7Notes[t];
	if (r.id === 3 && !n.flags.k7note3 && k7NoteCount(n) < 2) {
		await e.system(`Ein gefaltetes Blatt, versiegelt mit dem Zeichen deines Anhängers. Das Siegel rührt sich nicht.`), await e.think(`Vielleicht muss ich zuerst ihre anderen Aufzeichnungen lesen.`);
		return;
	}
	r.id === 3 && !n.flags.k7note3 && (e.pendantFlicker(), await e.system(`Das Siegel erkennt deinen Anhänger und löst sich auf.`)), await e.system(r.title);
	for (let t of r.text) await e.system(t);
	await e.think(r.think), n.flags[`k7note${r.id}`] || (n.flags[`k7note${r.id}`] = !0, n.step === 107 && (e.sfx(`progress`), e.refreshObjective(), k7NoteCount(n) >= 3 && await k7NotesDone(e)));
}
async function k7NotesDone(e) {
	let t = e.save;
	t.flags.k7NotesDone = !0, await e.wait(.4), e.sfx(`door`), k7SpawnNpc(e, `k7eryndorHaus`, 7, 7), await e.say(`Eryndor`, `Jetzt kennst du ihre Worte. Lass mich dir den Rest erzählen.`), await e.vision(`experiment`, [`Bei einem Experiment wurde eine uralte Energie freigesetzt. Sie begann, Erinnerungen nicht nur zu speichern, sondern sie vollständig aus der Welt zu löschen.`, `Die Menschen verloren ihre Identität, ihre Geschichte und schließlich sogar die Erinnerung daran, dass sie jemals existiert hatten.`], async () => {}), await e.say(`Eryndor`, `Deine Mutter erkannte, dass sie die Katastrophe nicht mehr aufhalten konnte. Deshalb erschuf sie den Erinnerungs-Samen und versiegelte einen Teil der ursprünglichen Erinnerung in dir.`), await e.say(`Eryndor`, `Doch dafür musste sie einen hohen Preis bezahlen. Sie opferte ihre eigene Existenz, damit du überleben konntest.`), await e.say(w, `Meine Mutter ist also gestorben, um mich zu retten?`), await e.system(`Eryndor antwortet nicht sofort.`), await e.say(`Eryndor`, `Nein, ${w}. Sie hat dich gerettet, weil du der Schlüssel bist, um alles wiederherzustellen.`), await e.say(`Eryndor`, `Aber sie hat auch gehofft, dass du eines Tages selbst entscheiden kannst, was mit dieser Welt geschehen soll.`), e.sfx(`rumble`), e.shake(1.2), e.glow = 1.2, await e.system(`In diesem Moment beginnt der Turm der ersten Erinnerung zu leuchten. Sein Licht fällt durch die Fenster bis in das Haus.`), await e.system(`Eine Stimme erklingt aus seinem Inneren. Es ist die Stimme von ${w}s Mutter.`), await e.system(`Doch diesmal klingt sie nicht wie eine alte Aufnahme. Sie klingt, als würde sie direkt mit ihm sprechen.`), e.sfx(`voice`), await e.say(`Mutter`, `${w} … mein Sohn. Wenn du mich hören kannst, dann hast du es bis hierher geschafft.`), await e.say(w, `Mutter …?`), await e.system(`Luma senkt ihren Kopf.`), await e.think(`Luma sieht mich nicht an. Es ist, als würde sie etwas vor mir verbergen.`), await e.say(`Eryndor`, `Der Turm hat sich geöffnet. Er hat auf dich gewartet, ${w} – genau wie ich.`), t.flags.k7TowerOpen = !0, e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Das Haus der letzten Forscher`, 2.4), e.setStep(108);
}
function k7Plate(e, t, n) {
	let r = e.save, i = k7Plates[`${t},${n}`];
	if (!i || r.flags.k7Trial1 || k7Seq.includes(i.n)) return null;
	if (k7Seq.push(i.n), e.setTile(t, n, `ɵ`), e.sfx(`note${Math.min(k7Seq.length - 1, 2)}`), k7Seq.every((e, t) => e === t + 1)) return k7Seq.length < 4 ? async () => {
		await e.system(`${i.name[0].toUpperCase()}${i.name.slice(1)} leuchtet auf.`);
	} : async () => {
		r.flags.k7Trial1 = !0, e.sfx(`secret`), await e.wait(.4), e.sfx(`rumble`), e.shake(1), e.setTile(11, 1, `ɫ`), e.setTile(11, 0, `ɫ`), await e.system(`Alle vier Zeichen leuchten golden. Am Ende der Halle öffnet sich ein Durchgang aus Licht.`), await e.luma(`Es ist deine Geschichte, ${w}. Der Turm kennt sie.`), e.setStep(110);
	};
	return async () => {
		await e.wait(.3), e.sfx(`wrong`), e.shake(.4);
		for (let t of Object.keys(k7Plates)) e.setTile(...t.split(`,`).map(Number), `ș`);
		k7Seq = [], await e.system(`Die Zeichen erlöschen. So ist es nicht geschehen.`);
	};
}
function k7WaveNo(e) {
	return [
		1,
		2,
		3
	].find((t) => !e.flags[`cleared_k7w${t}`]);
}
function k7SpawnWave(e, t) {
	for (let [n, r, i] of k7Waves[t]) e.spawnEnemy(n, r, i, `k7w${t}`);
	e.sfx(`darkvoice`), e.shake(.5);
}
function k7Cleared(e, t) {
	let n = +t.slice(3);
	return n < 3 ? async () => {
		k7SpawnWave(e, n + 1), await e.system(n === 1 ? `Aus den Wänden lösen sich weitere Schatten!` : `Die letzten Schatten erheben sich – mehr als je zuvor!`);
	} : async () => {
		let t = e.save;
		await e.wait(.6), t.flags.k7Trial2 = !0, e.sfx(`secret`), e.sfx(`rumble`), e.shake(.8), e.setTile(11, 1, `ɫ`), e.setTile(11, 0, `ɫ`), e.setTile(11, 13, `ũ`), await e.system(`Die Schatten lösen sich in Licht auf. Am Ende der Halle öffnet sich der Weg nach oben.`), await e.luma(`Sie waren Erinnerungen an Angst. Du hast dich ihnen gestellt.`), e.setStep(111);
	};
}
async function k7Fall(e, t) {
	e.sfx(`fall`), await e.fadeOut(.3), e.save.hp = Math.max(1, e.save.hp - 1), e.teleport(11, 18, `up`), await e.fadeIn(.3), await e.system(t ? `Der Weg aus Licht zerfällt unter deinen Füßen. Er war nur eine Täuschung!` : `Du stürzt ins Leere … und findest dich am Rand des Abgrunds wieder.`);
}
function k7Step(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `elarion` && i.step === 103 && r <= 12 && n >= 16 && n <= 23) return () => k7MeetEryndor(e);
	if (a === `erinnerungsturm1` && t === `ș` && i.step === 109) return k7Plate(e, n, r);
	if (a === `erinnerungsturm2` && i.step === 110 && r <= 9 && !i.flags.k7Trial2) {
		let t = k7WaveNo(i);
		return !t || e.groupAlive(`k7w${t}`) ? null : (e.setTile(11, 13, `ĕ`), k7SpawnWave(e, t), async () => {
			t === 1 && (await e.system(`Die Tür hinter dir schließt sich. Schatten steigen aus dem Boden!`), await e.luma(`Die Prüfung des Mutes hat begonnen!`));
		});
	}
	if (a === `erinnerungsturm3`) {
		if (t === `ŋ`) return () => k7Fall(e, !1);
		if (t === `ɫ` && n === 16 && r <= 13) return () => k7Fall(e, !0);
		if (i.step === 111 && r <= 4) return async () => {
			e.sfx(`secret`), await e.system(`Hinter dir leuchtet der verborgene Pfad noch einmal auf – dann ist er verschwunden.`), await e.luma(`Nicht alles, was leuchtet, ist wahr. Und nicht alles Wahre leuchtet.`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Der Turm der ersten Erinnerung`, 2.4), e.setStep(112);
		};
	}
	return null;
}
async function k7MotherVoice(e) {
	let t = e.save;
	await e.system(`Als ${w} den goldenen Kristall berührt, wird es still. Dann erklingt die Stimme seiner Mutter – ganz nah.`), e.sfx(`voice`), e.glow = 1, await e.say(`Mutter`, `${w}. Ich spreche nicht aus einer alten Erinnerung zu dir. Ein Teil von mir ist hier geblieben – in der ersten Erinnerung, die ich versiegelt habe.`), await e.say(`Mutter`, `Ich habe dir so viel genommen: dein Zuhause, deine Kindheit, sogar die Erinnerung an mein Gesicht. Es tut mir leid.`), await e.say(`Mutter`, `Das, was wir in diesem Turm geweckt haben, ist nicht verschwunden. Es wartet noch immer.`), await e.say(`Mutter`, `Der Samen in dir kann alles wiederherstellen. Aber er kann auch alles für immer verschließen. Diese Entscheidung gehört dir – nicht mir.`), await e.say(`Mutter`, `Und eines sollst du wissen: Ich habe dich nie allein gelassen. Nicht einen einzigen Tag.`), await e.say(w, `Mutter! Wo bist du?`), await e.system(`Doch die Stimme antwortet nicht mehr. Der Kristall leuchtet sanft weiter.`), await e.system(`Luma steht abseits. Sie hält den Blick gesenkt.`), await e.fadeOut(1), e.travel(`elarion`, 20, 11, `down`), e.lumaFollow(), e.music(`memory`), await e.fadeIn(1), await k7Ending(e);
}
async function k7Ending(e) {
	let t = e.save;
	await e.system(`Als ${w} den Turm verlässt, liegt Elarion still unter einem goldenen Himmel.`), await e.lumaMoveTo(e.p.x / 16 + 1, e.p.y / 16), await e.say(w, `Du wusstest das alles, oder? Du wusstest, wer meine Mutter war.`), await e.system(`Luma schweigt.`), e.k6LumaUntil = e.time + 30, e.sfx(`luma`), e.pendantFlicker(), await e.system(`Dann beginnt sie langsam zu leuchten.`), await e.vision(`k7lumaface`, [`Ihr Aussehen verändert sich. Für einen kurzen Augenblick sieht ${w} das Gesicht einer jungen Frau.`, `Es ist das Gesicht seiner Mutter.`], async () => {}), await e.system(`Luma flüstert:`), await e.luma(`Es tut mir leid, ${w}. Ich habe dir nicht die ganze Wahrheit gesagt.`), e.k6LumaUntil = 0, e.lumaFollow(), e.setStep(113), t.flags.chapter7Done = !0, await e.endChapter(6);
}
function k7MapElarion() {
	let { set: e, rect: t, each: n, rows: r } = ft(40, 36, `ø`), i = (n, r, i) => {
		t(n, r, 5, 2, i), t(n, r + 2, 5, 1, `H`), e(n + 1, r + 2, `W`), e(n + 3, r + 2, `W`), e(n + 2, r + 2, `D`);
	};
	t(1, 1, 38, 34, `.`);
	for (let t = 2; t <= 37; t += 3) (t < 15 || t > 24) && e(t, 1, `T`);
	for (let t = 3; t <= 33; t += 3) e(1, t, `T`), e(38, t, `T`);
	return t(19, 10, 2, 25, `:`), t(2, 19, 36, 2, `:`), t(15, 10, 10, 3, `p`), t(16, 1, 8, 9, `w`), e(19, 9, `Þ`), e(20, 9, `Þ`), t(3, 6, 12, 10, `p`), n([
		[5, 9],
		[12, 9],
		[5, 13],
		[12, 13],
		[8, 7]
	], `L`), t(8, 11, 2, 2, `O`), n([
		[3, 6],
		[14, 6],
		[3, 15],
		[14, 15]
	], `l`), t(8, 16, 2, 3, `:`), t(25, 6, 12, 10, `p`), n([
		[27, 8],
		[28, 8],
		[32, 8],
		[33, 8],
		[27, 12],
		[28, 12]
	], `M`), n([
		[35, 9],
		[35, 13],
		[33, 13]
	], `X`), n([[25, 6], [36, 6]], `l`), t(30, 16, 2, 3, `:`), i(6, 3, `V`), i(3, 22, `R`), i(9, 22, `V`), i(12, 28, `U`), i(23, 22, `V`), i(28, 22, `U`), i(23, 28, `R`), i(31, 28, `V`), n([
		[18, 13],
		[21, 13],
		[18, 17],
		[21, 17],
		[18, 23],
		[21, 23],
		[18, 29],
		[21, 29]
	], `l`), n([
		[3, 27],
		[3, 30],
		[3, 33],
		[6, 33],
		[9, 33],
		[16, 23],
		[25, 33],
		[30, 32],
		[35, 33],
		[14, 17],
		[25, 17],
		[36, 24]
	], `T`), n([
		[5, 28],
		[8, 28],
		[6, 31],
		[10, 30],
		[10, 33],
		[4, 32],
		[15, 33],
		[27, 32],
		[34, 31],
		[24, 18],
		[15, 18]
	], `f`), n([[7, 28], [16, 32]], `e`), n([
		[11, 27],
		[22, 25],
		[36, 21],
		[13, 33]
	], `b`), {
		...pt,
		id: `elarion`,
		name: `Elarion`,
		w: 40,
		h: 36,
		tiles: r(),
		warps: [
			{
				x: 19,
				y: 9,
				to: `erinnerungsturm1`,
				tx: 11,
				ty: 14,
				dir: `up`,
				flag: `k7TowerOpen`
			},
			{
				x: 20,
				y: 9,
				to: `erinnerungsturm1`,
				tx: 11,
				ty: 14,
				dir: `up`,
				flag: `k7TowerOpen`
			},
			{
				x: 30,
				y: 24,
				to: `forscherhaus`,
				tx: 6.5,
				ty: 8,
				dir: `up`,
				flag: `k7HouseOpen`
			},
			{
				x: 8,
				y: 5,
				to: `hueterhalle`,
				tx: 11,
				ty: 17,
				dir: `up`,
				flag: `k8HallOpen`
			}
		],
		music: `memory`,
		indoor: !1,
		decor: [{
			kind: `k7tower`,
			x: 20,
			y: 10
		}, {
			kind: `orbs`,
			x: 20,
			y: 32
		}],
		cutTo: `.`
	};
}
function k7MapHaus() {
	let { set: e, rect: t, each: n, rows: r } = ft(14, 10, `=`);
	return t(1, 2, 12, 7, `_`), n([
		[1, 1],
		[2, 1],
		[4, 1],
		[5, 1],
		[10, 1],
		[11, 1]
	], `S`), e(8, 1, `c`), e(12, 1, `K`), n([
		[2, 3],
		[3, 3],
		[10, 3],
		[11, 3],
		[8, 5]
	], `t`), t(2, 5, 2, 2, `m`), n([[1, 7], [12, 7]], `X`), e(6, 9, `d`), e(7, 9, `d`), {
		...pt,
		id: `forscherhaus`,
		name: `Das Haus der letzten Forscher`,
		w: 14,
		h: 10,
		tiles: r(),
		warps: [{
			x: 6,
			y: 9,
			to: `elarion`,
			tx: 30,
			ty: 25,
			dir: `down`
		}, {
			x: 7,
			y: 9,
			to: `elarion`,
			tx: 30,
			ty: 25,
			dir: `down`
		}],
		music: `house`,
		indoor: !0,
		cutTo: `_`
	};
}
function k7MapTurm1() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 17, `w`);
	return t(1, 2, 21, 13, `ũ`), e(11, 15, `ũ`), e(11, 16, `o`), e(11, 1, `ĕ`), n(Object.keys(k7Plates).map((e) => e.split(`,`).map(Number)), `ș`), n([
		[16, 9],
		[6, 9],
		[17, 4],
		[5, 4],
		[13, 13]
	], `i`), {
		...pt,
		id: `erinnerungsturm1`,
		name: `Turm der ersten Erinnerung – Halle der Erinnerung`,
		w: 23,
		h: 17,
		tiles: r(),
		warps: [{
			x: 11,
			y: 16,
			to: `elarion`,
			tx: 20,
			ty: 10,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `erinnerungsturm2`,
			tx: 11,
			ty: 12,
			dir: `up`,
			flag: `k7Trial1`
		}],
		music: `temple`,
		indoor: !0,
		enemies: [{
			kind: `wisp`,
			x: 11,
			y: 7,
			steps: [108, 109]
		}, {
			kind: `wisp`,
			x: 4,
			y: 8,
			steps: [108, 109]
		}],
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 8
		}],
		cutTo: `ũ`
	};
}
function k7MapTurm2() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 15, `w`);
	return t(1, 2, 21, 11, `ũ`), e(11, 13, `ũ`), e(11, 14, `o`), e(11, 1, `ĕ`), {
		...pt,
		id: `erinnerungsturm2`,
		name: `Turm der ersten Erinnerung – Halle des Mutes`,
		w: 23,
		h: 15,
		tiles: r(),
		warps: [{
			x: 11,
			y: 14,
			to: `erinnerungsturm1`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `erinnerungsturm3`,
			tx: 11,
			ty: 19,
			dir: `up`,
			flag: `k7Trial2`
		}],
		music: `shadow`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 7
		}],
		cutTo: `ũ`
	};
}
function k7MapTurm3() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 22, `w`);
	return t(1, 2, 21, 3, `ũ`), t(1, 5, 21, 12, `ŋ`), t(1, 17, 21, 3, `ũ`), e(11, 20, `ũ`), e(11, 21, `o`), e(11, 1, `ũ`), e(11, 0, `ũ`), n(k7HiddenPath, `ţ`), t(16, 5, 1, 12, `ɫ`), e(9, 18, `i`), {
		...pt,
		id: `erinnerungsturm3`,
		name: `Turm der ersten Erinnerung – Halle der Wahrheit`,
		w: 23,
		h: 22,
		tiles: r(),
		warps: [{
			x: 11,
			y: 21,
			to: `erinnerungsturm2`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `turmkrone`,
			tx: 11,
			ty: 10,
			dir: `up`
		}],
		music: `dream`,
		indoor: !0,
		cutTo: `ũ`
	};
}
function k7MapKrone() {
	let { set: e, rect: t, rows: n } = ft(23, 13, `ø`);
	return t(1, 2, 21, 9, `ũ`), e(11, 11, `ũ`), e(11, 12, `o`), t(10, 3, 3, 3, `ɯ`), {
		...pt,
		id: `turmkrone`,
		name: `Die Spitze des Turms`,
		w: 23,
		h: 13,
		tiles: n(),
		warps: [{
			x: 11,
			y: 12,
			to: `erinnerungsturm3`,
			tx: 11,
			ty: 2,
			dir: `down`
		}],
		music: `finale`,
		indoor: !1,
		decor: [{
			kind: `k7crystal`,
			x: 11,
			y: 4
		}, {
			kind: `orbs`,
			x: 11,
			y: 8
		}],
		cutTo: `ũ`
	};
}
function k7Maps() {
	return [
		k7MapElarion(),
		k7MapHaus(),
		k7MapTurm1(),
		k7MapTurm2(),
		k7MapTurm3(),
		k7MapKrone()
	];
}
function k7VisLumaFace(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#1a1030`,
		`#4a3460`,
		`#a07a50`
	]), e.fillRect(0, 0, R, z), V(e, 160, 86, 150, `rgba(255,226,160,0.55)`);
	for (let n = 0; n < 40; n++) {
		let r = (t * .12 + n / 40) % 1;
		V(e, 8 + n * 53 % 304, 190 - r * 190, 3, `rgba(255,240,200,0.9)`);
	}
	for (let n = 0; n < 14; n++) {
		let r = n / 13 * 2 - 1, i = Math.sin(t * 1.4 + n) * 6;
		e.fillStyle = `rgba(255,214,130,${.35 + .25 * (1 - Math.abs(r))})`, e.beginPath(), e.moveTo(160 + r * 16, 50), e.quadraticCurveTo(160 + r * 46 + i, 110, 160 + r * 70 + i * 2, 186), e.lineTo(160 + r * 58 + i * 2, 186), e.quadraticCurveTo(160 + r * 34 + i, 112, 160 + r * 10, 56), e.fill();
	}
	e.fillStyle = `rgba(240,200,120,0.95)`, B(e, 160, 70, 32, 36), e.fillRect(128, 70, 12, 60), e.fillRect(180, 70, 12, 60), e.fillStyle = `#f8e2cc`, e.fillRect(153, 102, 14, 22), B(e, 160, 82, 21, 27), e.fillStyle = `rgba(240,200,120,0.98)`, e.beginPath(), e.moveTo(138, 76), e.quadraticCurveTo(146, 50, 172, 56), e.quadraticCurveTo(180, 64, 182, 78), e.quadraticCurveTo(172, 62, 160, 64), e.quadraticCurveTo(146, 64, 138, 76), e.fill(), e.fillStyle = `rgba(250,240,232,0.95)`, e.beginPath(), e.moveTo(120, 192), e.quadraticCurveTo(128, 128, 160, 122), e.quadraticCurveTo(192, 128, 200, 192), e.fill(), e.strokeStyle = `#7a5a48`, e.lineWidth = 1.5, e.beginPath(), e.moveTo(146, 80), e.quadraticCurveTo(151, 84, 156, 80), e.moveTo(164, 80), e.quadraticCurveTo(169, 84, 174, 80), e.stroke(), e.strokeStyle = `#b07a6a`, e.beginPath(), e.moveTo(155, 97), e.quadraticCurveTo(160, 100, 165, 97), e.stroke(), e.fillStyle = `rgba(255,170,150,0.25)`, B(e, 146, 90, 5, 3), B(e, 174, 90, 5, 3), V(e, 160, 136, 14, `rgba(191,246,255,0.9)`), e.fillStyle = `#fff2d0`, e.beginPath(), e.moveTo(160, 128), e.lineTo(166, 136), e.lineTo(160, 144), e.lineTo(154, 136), e.fill();
}

// ===== Kapitel 8 – Das Erbe der Hüter =====
var k8Set = new Set([`elarion`, `hueterhalle`]);
var k8Inter = {
	elarion: `ŀ`,
	hueterhalle: `iĕŀ`
};
var k8Intro = [
	`Die Wahrheit über Luma.\n\n${w} ist erschüttert.`,
	`Luma war die ganze Zeit an seiner Seite gewesen. Sie hatte ihm geholfen, Gefahren zu überstehen und die Geheimnisse seiner Vergangenheit zu entdecken.`,
	`Doch nun stellt sich heraus, dass sie viel mehr mit seiner Familie verbunden ist, als er jemals vermutet hätte.`
];
var k8Story = [
	`${w} ist erschüttert. Luma war die ganze Zeit an seiner Seite – und nun stellt sich heraus, dass sie viel mehr mit seiner Familie verbunden ist, als er jemals vermutet hätte.`,
	`Seine Mutter hat sie erschaffen: Ein Teil ihrer Erinnerungen wurde in einem besonderen Kristall gespeichert, und aus diesem Kristall entstand Luma. Doch auf der gemeinsamen Reise hat Luma eigene Erinnerungen entwickelt. Sie ist zu einer eigenständigen Person geworden.`,
	`Dann wird Elarion angegriffen. Aus dunklen Rissen steigen Erinnerungsfresser – Schattenwesen, die sich von Erinnerungen ernähren und ganze Orte aus der Existenz löschen. Gesteuert werden sie aus dem Schattenreich.`,
	`Eryndor übergibt ${w} den Hüterstein, der verborgene Erinnerungen sichtbar macht und verschlossene Wege öffnet.`,
	`Über der Stadt erscheint ein riesiges dunkles Zeichen – dasselbe wie auf ${w}s Anhänger. Morvath, der erste Hüter des Vergessens, offenbart sich: Er will die Menschheit von ihren schmerzhaften Erinnerungen befreien.`,
	`„Ohne unsere Vergangenheit wären wir nicht die Menschen, die wir heute sind“, widerspricht ${w}. Morvath lacht: „Dann wirst du bald erkennen, wie falsch du liegst.“`
];
var k8Mems = {
	"8,17": {
		id: 1,
		lines: [`Marnhollow, an deinem ersten Morgen. Ich habe dich lange beobachtet, bevor ich mich gezeigt habe.`, `Ich hatte solche Angst, dass du mich nicht sehen kannst. Und dann hast du mich angesehen – und gelächelt.`]
	},
	"30,17": {
		id: 2,
		lines: [`Der Wächter des Waldes. Als er dich zu Boden warf, habe ich zum ersten Mal etwas gespürt, das nicht in mir angelegt war.`, `Ich wollte schreien. Ich wusste nicht einmal, dass ich das kann.`]
	},
	"19,26": {
		id: 3,
		lines: [`Das Meer der verlorenen Erinnerungen. Für einen Augenblick dachte ich, ich hätte dich verloren.`, `In diesem Moment wusste ich: Ich begleite dich nicht mehr, weil es meine Aufgabe ist. Sondern weil ich es will.`]
	}
};
var k8MemCount = (e) => [
	1,
	2,
	3
].filter((t) => e.flags[`k8mem${t}`]).length;
var k8Rifts = [
	{
		x: 31,
		y: 13,
		spawn: [
			[30, 14],
			[33, 11],
			[31, 11]
		]
	},
	{
		x: 6,
		y: 30,
		spawn: [
			[4, 29],
			[8, 30],
			[6, 32]
		]
	},
	{
		x: 10,
		y: 14,
		spawn: [
			[7, 14],
			[11, 15],
			[9, 15]
		]
	}
];
var k8SealCount = (e) => [
	1,
	2,
	3
].filter((t) => e.flags[`k8seal${t}`]).length;
var k8Records = {
	"4,10": [`»Chronik der Hüter, Band I.«`, `»Morvath war der Begabteste unter uns. Er konnte Erinnerungen lesen, wie andere Menschen Bücher lesen.«`],
	"18,10": [`»Chronik der Hüter, Band II.«`, `»Morvath und die letzte Hüterin forschten Seite an Seite. Sie nannten ihr Werk den ewigen Schutz aller Erinnerungen.«`],
	"4,15": [`»Chronik der Hüter, Band III.«`, `»Nach dem Krieg im Norden kehrte Morvath verändert zurück. Er sprach nur noch von dem Leid, das die Menschen in ihren Erinnerungen mit sich tragen.«`]
};
var k8RecordCount = (e) => Object.keys(k8Records).filter((t) => e.flags[`k8rec_${t.replace(`,`, `_`)}`]).length;
var k8Bridge = [
	[9, 5],
	[9, 4],
	[10, 4],
	[11, 4],
	[11, 3],
	[11, 2]
];
var k8Final = [
	[4, 11],
	[13, 11],
	[7, 15],
	[10, 15],
	[9, 8]
];
var k8Dark = (e) => e.step === 115 || e.step >= 121 && e.step <= 122;
for (let e of k7Npcs) e.id !== `k7eryndor` && e.id !== `k7eryndorHaus` && (e.gone = (e) => k8Dark(e));
var k8EryTalk = k7Npcs.find((e) => e.id === `k7eryndor`);
var k8EryOld = k8EryTalk.talk;
k8EryTalk.talk = (e) => e.save.step >= 114 ? k8TalkEryndor(e) : k8EryOld(e);
var k8Npcs = [{
	id: `k8eryndorHalle`,
	name: `Eryndor`,
	map: `hueterhalle`,
	sprite: `k7eryndor`,
	pos: () => [14, 16],
	gone: (e) => e.step < 116 || e.step > 120,
	news: () => !1,
	talk: (e) => k8TalkEryndor(e)
}];
function k8Sec(e) {
	return e < 115 ? 1 : e < 116 ? 2 : e < 118 ? 3 : e < 121 ? 4 : 5;
}
function k8Obj(e) {
	switch (e.step) {
		case 114: return `Folge Luma zu den Orten ihrer eigenen Erinnerungen (${k8MemCount(e)}/3).`;
		case 115: return `Verteidige Elarion: Besiege die Erinnerungsfresser und versiegle die Risse (${k8SealCount(e)}/3).`;
		case 116: return `Gehe in die Halle der Hüter nördlich vom Platz der alten Hüter.`;
		case 117: return `Lies die Chroniken über Morvath (${k8RecordCount(e)}/3).`;
		case 118: return `Mach mit dem Hüterstein die verblasste Tafel sichtbar.`;
		case 119: return `Öffne mit dem Hüterstein die versiegelte Tür im Norden.`;
		case 120: return e.flags.k8Bridge ? `Untersuche das dunkle Zeichen hinter dem Abgrund.` : `Finde mit dem Hüterstein einen Weg über den Abgrund.`;
		case 121: return e.flags.k8MorvathSeen ? `Besiege die Erinnerungsfresser!` : `Kehre in die Stadt zurück.`;
		case 122: return `Betritt das Portal zum Schattenreich.`;
		default: return `Nächstes Ziel: Das Schattenreich.`;
	}
}
function k8Tiles(e, t) {
	let n = e.flags, r = [];
	if (t === `elarion`) {
		if (e.step === 114) for (let [e, t] of Object.entries(k8Mems)) n[`k8mem${t.id}`] || r.push([...e.split(`,`).map(Number), `ɵ`]);
		if (e.step === 115) k8Rifts.forEach((e, t) => n[`k8seal${t + 1}`] || r.push([e.x, e.y, `ŀ`]));
	}
	return t === `hueterhalle` && (n.k8DoorOpen && r.push([11, 8, `ũ`]), n.k8Bridge && k8Bridge.forEach(([e, t]) => r.push([e, t, `ɫ`]))), r;
}
async function k8Enter(e) {
	let t = e.save, n = e.map.id;
	if (t.step === 113 && t.flags.chapter7Done) return k8Start(e);
	n === `hueterhalle` && t.step === 116 && (await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 3`, `Die Halle der Hüter`, 2.6), await e.system(`Hohe Säulen, Regale voller Kristalle und steinerne Tafeln. Hier haben die Hüter ihre Geschichte aufgeschrieben.`), await e.say(`Eryndor`, `Lies die Chroniken. Sie erzählen von dem, der euch jetzt jagt.`), e.setStep(117)), n === `elarion` && t.step === 121 && (t.flags.k8MorvathSeen ? t.flags.cleared_k8final || e.groupAlive(`k8final`) || k8SpawnFinal(e) : await k8Morvath(e));
}
async function k8Start(e) {
	await e.storyPages(k8Intro), e.travel(`elarion`, 20, 11, `down`), e.lumaFollow(), e.music(`memory`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 8`, `Das Erbe der Hüter`, 3.4), await e.banner(`Abschnitt 1`, `Die Wahrheit über Luma`, 2.6), await e.lumaMoveTo(e.p.x / 16 + 1, e.p.y / 16), await e.say(w, `Luma. Bitte. Ich muss es wissen. Wer bist du?`), await e.system(`Luma schweigt lange. Dann erklärt sie ihm schließlich die Wahrheit.`), await e.luma(`Ich bin keine gewöhnliche Begleiterin, ${w}. Deine Mutter hat mich erschaffen – kurz bevor sie das große Experiment beendete.`), await e.vision(`k8lumabirth`, [`Ein Teil der Erinnerungen seiner Mutter wurde in einem besonderen Kristall gespeichert.`, `Aus diesem Kristall entstand Luma.`], async () => {
		await e.say(`Mutter`, `Finde ihn, wenn die Zeit gekommen ist. Führe ihn – aber entscheide nicht für ihn.`);
	}), await e.luma(`Ich bin weder ganz Mensch noch eine einfache Erinnerung. Ich habe einen eigenen Willen. Eigene Gefühle. Eigene Gedanken.`), await e.luma(`Meine Aufgabe war es, dich eines Tages zu finden und dich auf den richtigen Weg zu führen.`), await e.say(w, `Dann war alles nur … eine Aufgabe?`), await e.luma(`Am Anfang, ja. Aber dann ist etwas geschehen, womit niemand gerechnet hat.`), await e.luma(`Ich habe begonnen, eigene Erinnerungen zu haben. Komm mit. Ich zeige sie dir.`), e.lumaFollow(), e.setStep(114);
}
async function k8Memory(e, t, n) {
	let r = e.save, i = k8Mems[`${t},${n}`];
	r.flags[`k8mem${i.id}`] = !0, e.setTile(t, n, e.map.tiles[n][t]), e.sfx(`vision`), e.glow = .8, await e.system(`An dieser Stelle bleibt Luma stehen. Ein Licht steigt aus ihr auf – eine Erinnerung.`);
	for (let t of i.lines) await e.luma(t);
	e.sfx(`progress`), e.refreshObjective(), k8MemCount(r) >= 3 && await k8Attack(e);
}
async function k8Attack(e) {
	await e.luma(`Diese Erinnerungen stammen nicht von deiner Mutter, ${w}. Sie gehören mir.`), await e.think(`Sie ist längst mehr als eine Erinnerung. Sie ist Luma – eine eigene Person.`), await e.say(w, `Dann bist du nicht nur ihr Erbe. Du bist meine Freundin.`), await e.luma(`… Danke, ${w}.`), e.sfx(`rumble`), e.shake(1.6), e.music(`shadow`), await e.system(`Doch bevor die beiden weiterreden können, wird Elarion angegriffen.`), e.npcs = e.npcs.filter((e) => !k7Npcs.includes(e.def) || e.def.id === `k7eryndor`), k8Rifts.forEach((t) => e.setTile(t.x, t.y, `ŀ`)), e.sfx(`darkvoice`), await e.system(`Aus dunklen Rissen in der Stadt steigen Kreaturen, die wie lebendige Schatten aussehen. Die Bewohner verblassen vor Angst.`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Die Wahrheit über Luma`, 2.4), k7SpawnNpc(e, `k7eryndor`, Math.round(e.p.x / 16) - 1, Math.round(e.p.y / 16 + .5)), await e.say(`Eryndor`, `Erinnerungsfresser! Sie ernähren sich von Erinnerungen – und können ganze Orte aus der Existenz löschen!`), await e.say(`Eryndor`, `Drei Risse haben sich geöffnet: am Markt, im Park und auf dem Platz der Hüter. Schließt sie, bevor die Stadt verschwindet!`), await e.banner(`Abschnitt 2`, `Die Verteidigung von Elarion`, 2.6), await e.luma(`Besiege die Wesen an jedem Riss. Dann kann dein Anhänger ihn versiegeln!`), e.setStep(115);
}
function k8SpawnRift(e, t) {
	for (let [n, r] of k8Rifts[t].spawn) e.spawnEnemy(`shade`, n, r, `k8r${t + 1}`, !0);
	e.sfx(`darkvoice`), e.shake(.4);
}
async function k8Seal(e, t, n) {
	let r = e.save, i = k8Rifts.findIndex((e) => e.x === t && e.y === n);
	if (i < 0 || r.flags[`k8seal${i + 1}`]) return;
	if (!r.flags[`cleared_k8r${i + 1}`]) {
		await e.system(`Ein dunkler Riss. Daraus strömt kalte Leere.`), await e.luma(`Erst die Erinnerungsfresser! Solange sie hier sind, lässt sich der Riss nicht schließen.`);
		return;
	}
	e.pendantFlicker(), e.sfx(`cleanse`), e.burst(t * 16 + 8, n * 16 + 8, 24, [`#e8fbff`, `#fff2d0`, `#c08cff`], 110, 1), r.flags[`k8seal${i + 1}`] = !0, e.setTile(t, n, e.map.tiles[n][t]), await e.system(`Dein Anhänger leuchtet auf. Der Riss schließt sich. (${k8SealCount(r)}/3)`), e.refreshObjective(), k8SealCount(r) >= 3 && await k8Defended(e);
}
async function k8Defended(e) {
	let t = e.save;
	await e.system(`Ein letzter Erinnerungsfresser zerfällt. Mit fremder Stimme flüstert er:`), await e.darkVoice(`Das Schattenreich … vergisst … niemals …`), await e.luma(`Ich habe es gespürt. Sie werden gesteuert – von weit her. Von einem Ort voller Schatten.`), k7SpawnNpc(e, `k7eryndor`, Math.round(e.p.x / 16) + 1, Math.round(e.p.y / 16 + .5)), await e.say(`Eryndor`, `Das Schattenreich. Dort liegt das Herz der Macht, die einst das Vergessen erschaffen hat.`), await e.say(`Eryndor`, `Der Weg dorthin ist gefährlich. Bevor ihr geht, müsst ihr wissen, gegen wen ihr kämpft.`), await e.say(`Eryndor`, `Kommt in die Halle der Hüter, nördlich vom Platz der alten Hüter. Ich öffne sie für euch.`), t.flags.k8HallOpen = !0, e.music(`memory`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Die Verteidigung von Elarion`, 2.4), e.setStep(116);
}
function k8Cleared(e, t) {
	return t === `k8final` ? async () => {
		await k8Portal(e);
	} : async () => {
		await e.wait(.4), e.sfx(`secret`), await e.luma(`Der Riss ist schutzlos! Versiegle ihn mit deinem Anhänger!`);
	};
}
async function k8TalkEryndor(e) {
	let t = e.save.step;
	await e.say(`Eryndor`, t === 114 ? `Sie hat dir nie wehtun wollen, ${w}. Hör ihr zu.` : t === 115 ? `Die Risse! Schließt sie, bevor die Stadt verschwindet!` : t === 116 ? `Die Halle der Hüter liegt nördlich vom Platz der alten Hüter. Ich habe sie geöffnet.` : t === 117 ? `Lies die Chroniken. Alle drei.` : t <= 120 ? `Der Hüterstein antwortet dir. Vertrau ihm.` : t === 121 ? `Die Erinnerungsfresser! Halte durch, ${w}!` : `Das Portal … Sei vorsichtig, ${w}.`);
}
async function k8Record(e, t, n) {
	let r = e.save, i = `${t},${n}`, a = k8Records[i];
	if (a) {
		await e.system(`Eine steinerne Tafel. Darauf steht:`);
		for (let t of a) await e.system(t);
		r.step === 117 && !r.flags[`k8rec_${t}_${n}`] && (r.flags[`k8rec_${t}_${n}`] = !0, e.sfx(`progress`), e.refreshObjective(), k8RecordCount(r) >= 3 && await k8Stone(e));
		return;
	}
	if (i === `18,15`) {
		if (!r.items.hstone) {
			await e.system(`Eine Tafel. Ihre Schrift ist vollständig verblasst.`);
			return;
		}
		if (r.step === 118) {
			e.sfx(`secret`), e.glow = 1, await e.system(`Der Hüterstein leuchtet auf. Auf der Tafel erscheinen Buchstaben, Zeile für Zeile:`), await e.system(`»Sie glaubt, wir bündeln die Energie, um alles zu bewahren. Ich werde sie lehren zu vergessen. Es ist der einzige Weg, das Leid der Menschen zu beenden. – M.«`), await e.say(w, `Morvath … Er wusste, was bei dem Experiment geschehen würde?`), await e.luma(`Hinter der versiegelten Tür im Norden spüre ich etwas. Etwas Dunkles.`), e.setStep(119);
			return;
		}
		await e.system(`»Ich werde sie lehren zu vergessen. – M.«`);
		return;
	}
	if (i === `7,6`) {
		if (r.flags.k8Bridge) {
			await e.system(`Ein Sockel. Der Hüterstein ruht noch einen Moment in seiner Mulde und leuchtet.`);
			return;
		}
		e.sfx(`secret`), e.glow = 1, await e.system(`Ein Sockel mit einer Mulde, die genau die Form des Hütersteins hat. Du legst ihn hinein …`), e.sfx(`rumble`), e.shake(.6), r.flags.k8Bridge = !0;
		for (let [t, n] of k8Bridge) e.setTile(t, n, `ɫ`);
		await e.system(`Über dem Abgrund erscheint ein Weg aus Licht.`), e.refreshObjective();
	}
}
async function k8Stone(e) {
	let t = e.save;
	await e.say(`Eryndor`, `Morvath. Der erste unter den Hütern – und der engste Gefährte deiner Mutter.`), await e.say(`Eryndor`, `Eines Tages verschwand er. Seitdem ist sein Name nur noch ein Flüstern in dieser Stadt.`), e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Die Halle der Hüter`, 2.4), await e.banner(`Abschnitt 4`, `Der Hüterstein`, 2.6), await e.say(`Eryndor`, `Nimm dies, ${w}.`), await e.giveItem(`hstone`, `Hüterstein`, `Er macht verborgene Erinnerungen sichtbar und öffnet verschlossene Wege.`), await e.say(`Eryndor`, `Deine Mutter wollte niemals, dass du die Vergangenheit einfach wiederherstellst.`), await e.say(`Eryndor`, `Sie wollte, dass du verstehst, warum Erinnerungen so wertvoll sind. Und dass selbst die schmerzhaftesten Erinnerungen zu dem gehören, was wir sind.`), await e.system(`${w} nimmt den Hüterstein entgegen.`), await e.say(`Eryndor`, `Die verblasste Tafel dort drüben ist Morvaths letzte Aufzeichnung. Niemand konnte sie je lesen.`), e.setStep(118);
}
async function k8Door(e) {
	let t = e.save;
	if (t.step !== 119) {
		await e.system(t.step < 119 ? `Eine Tür, versiegelt mit einem dunklen Zeichen. Sie rührt sich nicht.` : `Die Tür steht offen.`);
		return;
	}
	e.sfx(`secret`), e.glow = .8, await e.system(`Der Hüterstein glüht. Das dunkle Siegel auf der Tür zerfällt zu Staub.`), e.sfx(`door`), t.flags.k8DoorOpen = !0, e.setTile(11, 8, `ũ`), e.setStep(120);
}
async function k8Sigil(e) {
	let t = e.save;
	if (t.step !== 120) {
		await e.system(`Das dunkle Zeichen ist erloschen.`);
		return;
	}
	await e.system(`Ein dunkles Zeichen, tief in den Stein gebrannt. Es ist dasselbe Zeichen, das ${w} auf seinem Anhänger trägt.`), e.pendantFlicker(), e.sfx(`rumble`), e.shake(1.4), await e.system(`Als der Hüterstein es berührt, beginnt das Zeichen zu pulsieren – und aus der Ferne antwortet etwas.`), await e.say(`Eryndor`, `${w}! Der Himmel über der Stadt!`), e.music(`shadow`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Der Hüterstein`, 2.4), e.setStep(121);
}
async function k8Morvath(e) {
	let t = e.save;
	t.flags.k8MorvathSeen = !0, await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Der erste Hüter`, 2.6), e.shake(1), await e.system(`Über der Stadt ist ein riesiges dunkles Zeichen erschienen. Es ist dasselbe Zeichen, das ${w} auf seinem Anhänger trägt.`), await e.darkVoice(`Ihr habt lange genug nach der Wahrheit gesucht.`), await e.vision(`k8morvath`, [`Eine gewaltige Gestalt erscheint am Himmel.`], async () => {
		await e.say(`Morvath`, `Ich bin Morvath. Der erste Hüter des Vergessens.`, `dark`), await e.say(`Morvath`, `Einst wollte ich gemeinsam mit deiner Mutter die Erinnerungen dieser Welt beschützen.`, `dark`), await e.say(`Morvath`, `Doch ich habe erkannt, dass die Menschen durch ihre Vergangenheit immer wieder Leid erfahren. Kriege. Verlust. Verrat. Trauer.`, `dark`), await e.say(`Morvath`, `Ich wollte sie davon befreien. Deshalb habe ich das Vergessen erschaffen.`, `dark`), await e.say(`Morvath`, `Eine Welt ohne schmerzhafte Erinnerungen ist eine bessere Welt.`, `dark`), await e.say(w, `Ohne unsere Vergangenheit wären wir nicht die Menschen, die wir heute sind.`), e.sfx(`darkvoice`), await e.system(`Morvath lacht.`), await e.say(`Morvath`, `Dann wirst du bald erkennen, wie falsch du liegst.`, `dark`);
	}), k8SpawnFinal(e), await e.system(`Aus den Schatten des Zeichens stürzen Erinnerungsfresser herab!`), e.refreshObjective();
}
function k8SpawnFinal(e) {
	for (let [t, n] of k8Final) e.spawnEnemy(`shade`, t, n, `k8final`, !0);
	e.sfx(`darkvoice`), e.shake(.5);
}
async function k8Portal(e) {
	let t = e.save;
	await e.wait(.6), e.sfx(`rumble`), e.shake(1.2), t.flags.k8Portal = !0, await e.system(`Das dunkle Zeichen am Himmel zieht sich zusammen. Vor dem Turm öffnet Morvath ein gewaltiges Portal zum Schattenreich.`), await e.darkVoice(`Komm, Sohn der letzten Hüterin. Ich zeige dir, was Erinnerungen wirklich sind.`), e.setStep(122);
}
async function k8Ending(e) {
	let t = e.save;
	k7SpawnNpc(e, `k7eryndor`, Math.round(e.p.x / 16) + 2, Math.round(e.p.y / 16 + .5)), await e.system(`Bevor ${w} hindurchgehen kann, hält Eryndor ihn zurück.`), await e.say(`Eryndor`, `Dort wirst du nicht nur gegen Morvath kämpfen müssen. Du wirst auch gegen deine eigenen Erinnerungen antreten.`), await e.lumaMoveTo(e.p.x / 16 - 1, e.p.y / 16), await e.system(`Luma nimmt ${w} an die Hand.`), await e.luma(`Egal, was dort auf uns wartet. Wir gehen gemeinsam.`), e.sfx(`darkvoice`), e.burst(320, 200, 40, [`#2a1440`, `#7a4fc0`, `#fff2d0`], 140, 1.2), await e.fadeOut(1.2), await e.system(`Gemeinsam betreten sie das Schattenreich.`), e.setStep(123), t.flags.chapter8Done = !0, await e.endChapter(7);
}
async function k8Interact(e, t, n, r) {
	let i = e.map.id;
	if (i === `elarion`) {
		if (t === `ŀ`) return k8Seal(e, n, r);
		if (t === `D` && n === 8 && r === 5) {
			await e.system(e.save.flags.k8HallOpen ? `Die Halle der Hüter. Die Tür steht offen.` : `Ein altes Gebäude mit verschlossener Tür. Über dem Eingang steht: »Halle der Hüter«.`);
			return;
		}
		return k7Interact(e, t, n, r);
	}
	if (t === `i`) return k8Record(e, n, r);
	if (t === `ĕ`) return k8Door(e);
	if (t === `ŀ`) return k8Sigil(e);
}
function k8Step(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `elarion`) {
		if (i.step === 114 && k8Mems[`${n},${r}`] && !i.flags[`k8mem${k8Mems[`${n},${r}`].id}`]) return () => k8Memory(e, n, r);
		if (i.step === 115) {
			let t = k8Rifts.findIndex((t, a) => !i.flags[`k8seal${a + 1}`] && !i.flags[`cleared_k8r${a + 1}`] && !e.groupAlive(`k8r${a + 1}`) && Math.hypot(t.x - n, t.y - r) <= 4);
			if (t >= 0) return k8SpawnRift(e, t), async () => {
				await e.system(`Erinnerungsfresser kriechen aus dem Riss!`);
			};
		}
		return i.step === 122 && n >= 18 && n <= 22 && r >= 10 && r <= 13 ? () => k8Ending(e) : k7Step(e, t, n, r);
	}
	return a === `hueterhalle` && t === `ŋ` ? async () => {
		e.sfx(`fall`), await e.fadeOut(.3), i.hp = Math.max(1, i.hp - 1), e.teleport(11, 7, `up`), await e.fadeIn(.3), await e.system(`Du stürzt ins Leere … und findest dich vor dem Abgrund wieder.`);
	} : null;
}
function k8MapHalle() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 20, `w`);
	return t(1, 9, 21, 9, `ũ`), e(11, 18, `ũ`), e(11, 19, `o`), e(11, 8, `ĕ`), t(1, 6, 21, 2, `ũ`), t(1, 2, 21, 4, `ŋ`), t(8, 1, 7, 1, `ũ`), e(11, 1, `ŀ`), n([
		[4, 10],
		[18, 10],
		[4, 15],
		[18, 15],
		[7, 6]
	], `i`), n([
		[6, 9],
		[7, 9],
		[15, 9],
		[16, 9]
	], `S`), n([
		[1, 9],
		[21, 9],
		[1, 17],
		[21, 17]
	], `c`), {
		...pt,
		id: `hueterhalle`,
		name: `Die Halle der Hüter`,
		w: 23,
		h: 20,
		tiles: r(),
		warps: [{
			x: 11,
			y: 19,
			to: `elarion`,
			tx: 8,
			ty: 6,
			dir: `down`
		}],
		music: `archive`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 13
		}],
		cutTo: `ũ`
	};
}
function k8Maps() {
	return [k8MapHalle()];
}
function k8DrawSign(e, t) {
	let n = 160, r = 34 + Math.sin(t * .8) * 2, i = .55 + Math.sin(t * 2) * .15;
	V(e, n, r, 70, `rgba(90,30,140,${i})`), e.strokeStyle = `rgba(20,6,34,0.92)`, e.lineWidth = 4, e.beginPath(), e.arc(n, r, 24, 0, Math.PI * 2), e.stroke(), e.fillStyle = `rgba(20,6,34,0.92)`, e.beginPath(), e.moveTo(n, r - 18), e.lineTo(n + 12, r), e.lineTo(n, r + 18), e.lineTo(n - 12, r), e.fill(), e.strokeStyle = `rgba(192,140,255,${i})`, e.lineWidth = 1, e.beginPath(), e.arc(n, r, 28, 0, Math.PI * 2), e.stroke(), e.fillStyle = `rgba(192,140,255,${i})`, e.fillRect(n - 1, r - 4, 2, 8);
}
function k8VisMorvath(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#140818`,
		`#4a1a3a`,
		`#c06a3a`
	]), e.fillRect(0, 0, R, z), V(e, 160, 120, 120, `rgba(255,170,90,0.35)`);
	for (let n = 0; n < 18; n++) {
		let r = n / 17 * Math.PI - Math.PI, i = Math.sin(t * 1.2 + n) * 8;
		e.strokeStyle = `rgba(14,6,22,0.9)`, e.lineWidth = 3 + n % 3, e.beginPath(), e.moveTo(160, 70), e.quadraticCurveTo(160 + Math.cos(r) * 80 + i, 70 + Math.sin(r) * 60, 160 + Math.cos(r) * 160 + i * 2, 60 + Math.sin(r) * 50 + n % 4 * 12), e.stroke();
	}
	e.fillStyle = `#0e0616`, e.beginPath(), e.moveTo(160, 30), e.quadraticCurveTo(190, 34, 196, 70), e.quadraticCurveTo(214, 110, 206, 170), e.lineTo(114, 170), e.quadraticCurveTo(106, 110, 124, 70), e.quadraticCurveTo(130, 34, 160, 30), e.fill(), B(e, 160, 46, 16, 18);
	let n = .7 + Math.sin(t * 3) * .3;
	e.fillStyle = `rgba(255,220,140,${n})`, e.fillRect(150, 44, 6, 2), e.fillRect(164, 44, 6, 2), V(e, 153, 45, 6, `rgba(255,200,120,0.8)`), V(e, 167, 45, 6, `rgba(255,200,120,0.8)`), V(e, 160, 100, 22, `rgba(255,210,120,${.5 * n})`), e.fillStyle = `rgba(255,220,150,${n})`, e.beginPath(), e.moveTo(160, 88), e.lineTo(168, 100), e.lineTo(160, 112), e.lineTo(152, 100), e.fill(), e.strokeStyle = `rgba(255,220,150,${n})`, e.lineWidth = 1, e.beginPath(), e.arc(160, 100, 16, 0, Math.PI * 2), e.stroke(), e.fillStyle = `#1a0e14`, e.fillRect(0, 170, R, 22), V(e, 160, 172, 30, `rgba(191,246,255,0.7)`), Ea(e, 160, 176, `#0a0610`);
}
function k8VisLumaBirth(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0a0a1e`,
		`#1e1a3a`,
		`#2a2440`
	]), e.fillRect(0, 0, R, z), e.fillStyle = `#16122a`, e.fillRect(0, 140, R, 52);
	for (let t = 0; t < 6; t++) e.fillStyle = `#221c3a`, e.fillRect(20 + t * 52, 40, 6, 100);
	let n = 96 + Math.sin(t * 1.5) * 2;
	V(e, 160, n, 60, `rgba(255,214,140,0.55)`), e.fillStyle = `rgba(255,236,200,0.9)`, e.beginPath(), e.moveTo(160, n - 30), e.lineTo(178, n), e.lineTo(160, n + 34), e.lineTo(142, n), e.fill(), e.fillStyle = `rgba(255,250,235,0.9)`, e.fillRect(159, n - 26, 2, 54);
	let r = Math.min(1, t / 4), i = n - 20 - r * 30;
	V(e, 160, i, 10 + r * 10, `rgba(191,246,255,0.95)`), e.fillStyle = `#e8fdff`, B(e, 160, i, 3, 3), e.fillStyle = `rgba(220,250,255,0.7)`, B(e, 154, i - 1, 3, 1.5 + Math.abs(Math.sin(t * 12))), B(e, 166, i - 1, 3, 1.5 + Math.abs(Math.sin(t * 12))), e.fillStyle = `rgba(240,232,210,0.9)`, e.beginPath(), e.moveTo(92, 140), e.lineTo(86, 182), e.lineTo(112, 182), e.lineTo(104, 140), e.fill(), e.fillRect(90, 126, 14, 15), B(e, 97, 120, 6, 7), e.fillStyle = `rgba(240,200,120,0.95)`, e.fillRect(91, 114, 12, 20), e.fillStyle = `rgba(240,232,210,0.9)`, e.fillRect(104, 128, 26, 4);
	for (let n = 0; n < 24; n++) {
		let r = (t * .2 + n / 24) % 1;
		V(e, 120 + n * 37 % 80, 150 - r * 120, 2, `rgba(255,240,200,0.9)`);
	}
}

// ===== Kapitel 9 – Das Reich ohne Erinnerung =====
var k9Set = new Set([`schattenreich`, `vergangenheitshallen`, `festung1`, `festung2`, `festung3`, `thronsaal`]);
var k9Inter = {
	vergangenheitshallen: `ǒĕi`,
	festung1: `i`,
	festung3: `i`
};
var k9Intro = [
	`Der letzte Hüter.\n\n${w} und Luma betreten das Schattenreich.`,
	`Es ist ein Ort, an dem keine Zeit zu existieren scheint. Der Himmel ist vollkommen schwarz.`,
	`Überall schweben zerbrochene Gebäude, alte Ruinen und riesige Kristalle, die langsam in der Dunkelheit versinken.`,
	`Hierher gelangen all jene Erinnerungen, die von Morvath aus der Welt entfernt wurden.`
];
var k9Story = [
	`${w} und Luma betreten das Schattenreich – einen Ort ohne Zeit, an dem zerbrochene Gebäude und versinkende Kristalle in der Dunkelheit schweben. Hierher gelangen alle Erinnerungen, die Morvath aus der Welt entfernt hat.`,
	`${w} erkennt: Das Schattenreich ist kein Ort des Bösen. Es ist ein Gefängnis für alles, was die Welt vergessen hat.`,
	`In den Hallen der Vergangenheit sieht er seine Mutter, das alte Dorf Marnhollow und sich selbst als kleines Kind. Und er bemerkt, dass ihm eine Erinnerung fehlt: der Tag, an dem das Experiment schiefging.`,
	`Seine Mutter und Morvath arbeiteten gemeinsam am Ursprungskristall, bis Morvath die Kontrolle über alle Erinnerungen an sich reißen wollte. Der kleine ${w} half seiner Mutter im Kampf. Um ihn zu retten, versiegelte sie seine Erinnerung – und schloss einen Teil von Morvaths Macht in seinem Anhänger ein.`,
	`In der Festung des Vergessens stellt sich ${w} seinen größten Ängsten. Im Thronsaal erzählt Morvath, dass er einst seine Familie verlor und den Schmerz des Verblassens nie wieder erleben wollte. Dann greift er an.`
];
var k9Lost = {
	"5,16": {
		id: 1,
		lines: [`Eine leise Melodie hängt in der Luft. Ein Kinderlied – doch niemand auf der Welt kennt es mehr.`],
		luma: `Jemand hat es einmal jeden Abend gesungen. Jetzt gibt es dieses Lied nur noch hier.`
	},
	"30,16": {
		id: 2,
		lines: [`Ein verwittertes Ortsschild schwebt über dem Boden: »Velmira«. Auf keiner Karte der Welt ist dieser Name noch verzeichnet.`],
		luma: `Eine ganze Stadt … und niemand weiß mehr, dass es sie gab.`
	},
	"20,16": {
		id: 3,
		lines: [`Ein leerer Stuhl an einem gedeckten Tisch. Ein Abschied, um den niemand mehr trauert.`],
		luma: `Es fühlt sich an wie ein Raum, aus dem jemand gerade gegangen ist – für immer.`
	}
};
var k9LostCount = (e) => [1, 2, 3].filter((t) => e.flags[`k9lost${t}`]).length;
var k9Bridge = [
	[18, 8],
	[18, 9],
	[18, 10],
	[18, 11]
];
var k9Mirrors = {
	"4,6": { id: 1, name: `Mutter` },
	"18,6": { id: 2, name: `Marnhollow` },
	"4,13": { id: 3, name: `Kind` }
};
var k9MirrorCount = (e) => [1, 2, 3].filter((t) => e.flags[`k9mirror${t}`]).length;
var k9VerratWave = [
	[`shade`, 6, 9],
	[`shade`, 16, 9],
	[`wisp`, 8, 5],
	[`wisp`, 14, 5],
	[`shade`, 11, 14]
];
var k9Path = [
	[11, 16],
	[11, 15],
	[10, 15],
	[9, 15],
	[9, 14],
	[9, 13],
	[10, 13],
	[11, 13],
	[12, 13],
	[13, 13],
	[13, 12],
	[13, 11],
	[13, 10],
	[12, 10],
	[11, 10],
	[10, 10],
	[9, 10],
	[9, 9],
	[9, 8],
	[9, 7],
	[10, 7],
	[11, 7],
	[11, 6],
	[11, 5]
];
var k9Lone = {
	1: [
		[`shade`, 6, 4],
		[`shade`, 16, 4],
		[`shade`, 11, 7]
	],
	2: [
		[`shade`, 4, 10],
		[`shade`, 18, 10],
		[`wisp`, 8, 3],
		[`wisp`, 14, 3],
		[`shade`, 11, 5]
	]
};
var k9Sparks = {
	"3,11": 1,
	"19,11": 2,
	"11,3": 3
};
var k9SparkCount = (e) => [1, 2, 3].filter((t) => e.flags[`k9spark${t}`]).length;
var k9Plates = {
	"5,12": {
		id: 1,
		lines: [`Der Abschied von deiner Mutter. Es tat so weh – weil du sie geliebt hast.`]
	},
	"17,12": {
		id: 2,
		lines: [`Lumas Licht, das im Meer der verlorenen Erinnerungen beinahe erloschen wäre. Die Angst – und danach die Erleichterung, als sie wieder neben dir schwebte.`]
	},
	"11,5": {
		id: 3,
		lines: [`Die Bewohner von Elarion, die nur noch Erinnerungen sind. Traurig – und doch hat ihr Lachen die ganze Stadt lebendig gemacht.`]
	}
};
var k9PlateCount = (e) => [1, 2, 3].filter((t) => e.flags[`k9plate${t}`]).length;
var k9Npcs = [
	{
		id: `k9mutterT1`,
		name: `Mutter`,
		map: `festung1`,
		sprite: `k9mutter`,
		pos: () => [11, 3],
		gone: (e) => e.step < 128 || e.step > 129 || !!e.flags.k9Trial1,
		news: () => !1,
		talk: (e) => k9Trial1Scene(e)
	},
	{
		id: `k9grau1`,
		name: `Bewohnerin`,
		map: `festung3`,
		sprite: `k9grau`,
		pos: () => [6, 8],
		gone: (e) => e.step < 131,
		news: () => !1,
		talk: (e) => e.say(`Bewohnerin`, e.save.flags.k9Trial3 ? `Farben … Ich hatte vergessen, wie sie aussehen.` : `Ich bin nicht traurig. Ich bin nicht glücklich. Ich bin einfach nur hier.`)
	},
	{
		id: `k9grau2`,
		name: `Bewohner`,
		map: `festung3`,
		sprite: `k9grau2`,
		pos: () => [16, 8],
		gone: (e) => e.step < 131,
		news: () => !1,
		talk: (e) => e.say(`Bewohner`, e.save.flags.k9Trial3 ? `Mir ist, als hätte ich gerade an jemanden gedacht. Es tut weh. Und es ist schön.` : `Erinnerungen? Wozu? Sie tun doch nur weh.`)
	},
	{
		id: `k9grau3`,
		name: `Alter Mann`,
		map: `festung3`,
		sprite: `k9grau2`,
		pos: () => [14, 11],
		gone: (e) => e.step < 131,
		news: () => !1,
		talk: (e) => e.say(`Alter Mann`, e.save.flags.k9Trial3 ? `Ich hatte eine Tochter. Jetzt weiß ich es wieder.` : `Ich hatte einmal ein Kind … glaube ich. Es ist nicht wichtig.`)
	},
	{
		id: `k9morvathNpc`,
		name: `Morvath`,
		map: `thronsaal`,
		sprite: `k9morvath`,
		pos: () => [11, 3],
		gone: (e) => !(e.step === 132 && !e.flags.k9ThroneSeen) && !e.flags.k9MorvathFallen,
		news: () => !1,
		talk: (e) => e.say(`Morvath`, `Ich war niemals das Herz des Vergessens …`, `dark`)
	}
];
function k9Sec(e) {
	return e < 126 ? 1 : e < 127 ? 2 : e < 129 ? 3 : e < 132 ? 4 : 5;
}
function k9Obj(e) {
	switch (e.step) {
		case 124: return `Erkunde das Schattenreich und finde die verlorenen Erinnerungen (${k9LostCount(e)}/3).`;
		case 125: return `Folge der Lichtbrücke nach Norden zu den Hallen der Vergangenheit.`;
		case 126: return `Sieh dir die Erinnerungsspiegel an (${k9MirrorCount(e)}/3).`;
		case 127: return e.flags.k9VerratWave ? `Besiege Morvaths Schatten!` : `Mach mit dem Hüterstein den versiegelten Spiegel im Norden sichtbar.`;
		case 128: return `Betritt die Festung des Vergessens hinter dem zerbrochenen Spiegel.`;
		case 129: return `Erste Prüfung: Finde mit deinem Licht den Weg durch die Dunkelheit.`;
		case 130: return e.flags.k9LumaWaves ? `Sammle Lumas Lichter (${k9SparkCount(e)}/3).` : `Zweite Prüfung: Kämpfe allein weiter.`;
		case 131: return `Dritte Prüfung: Berühre die drei Erinnerungsplatten (${k9PlateCount(e)}/3).`;
		case 132: return `Stelle dich Morvath im Thronsaal.`;
		default: return `Nächstes Ziel: Das Herz des Vergessens.`;
	}
}
function k9Tiles(e, t) {
	let n = e.flags, r = [];
	if (t === `schattenreich`) {
		if (e.step === 124) for (let [e, t] of Object.entries(k9Lost)) n[`k9lost${t.id}`] || r.push([...e.split(`,`).map(Number), `ɵ`]);
		n.k9LostDone && k9Bridge.forEach(([e, t]) => r.push([e, t, `ɫ`]));
	}
	return t === `vergangenheitshallen` && n.k9FortOpen && r.push([11, 2, `ũ`], [11, 1, `ũ`]), t === `festung1` && n.k9Trial1 && r.push([11, 1, `ũ`], [11, 0, `ũ`]), t === `festung2` && (e.step === 130 && n.k9LumaWaves && Object.entries(k9Sparks).forEach(([e, t]) => n[`k9spark${t}`] || r.push([...e.split(`,`).map(Number), `ɵ`])), n.k9Trial2 && r.push([11, 1, `ũ`], [11, 0, `ũ`])), t === `festung3` && n.k9Trial3 && r.push([11, 1, `p`], [11, 0, `p`]), r;
}
async function k9Enter(e) {
	let t = e.save, n = e.map.id;
	if (n === `elarion` && t.step === 123 && t.flags.chapter8Done) return k9Start(e);
	if (n === `vergangenheitshallen`) {
		if (t.step === 125) return k9HallsIntro(e);
		t.step === 127 && t.flags.k9VerratWave && !t.flags.cleared_k9verrat && !e.groupAlive(`k9verrat`) && k9SpawnVerrat(e);
		return;
	}
	if (n === `festung1` && t.step === 128) return k9FortIntro(e);
	if (n === `festung2` && t.step === 130) {
		if (!t.flags.k9T2Seen) return k9Trial2Intro(e);
		t.flags.k9Trial2 || (e.lumaS.on = !1), t.flags.cleared_k9l1 ? t.flags.cleared_k9l2 || e.groupAlive(`k9l2`) || k9SpawnLone(e, 2) : e.groupAlive(`k9l1`) || k9SpawnLone(e, 1);
		return;
	}
	if (n === `festung3` && t.step === 131 && !t.flags.k9T3Seen) return k9Trial3Intro(e);
	if (n === `thronsaal` && t.step === 132 && !t.flags.k9ThroneSeen) return k9ThroneIntro(e);
}
async function k9Start(e) {
	await e.storyPages(k9Intro), e.travel(`schattenreich`, 18, 26, `up`), e.lumaFollow(), e.music(`shadow`), await e.fadeIn(.8), e.sfx(`chapter`), await e.banner(`Kapitel 9`, `Das Reich ohne Erinnerung`, 3.4), await e.banner(`Abschnitt 1`, `Das Schattenreich`, 2.6), await e.lumaMoveTo(e.p.x / 16 + 1, e.p.y / 16), await e.system(`Unter ihren Füßen schwebt ein Stück Fels im Nichts. Ringsum treiben Ruinen und Kristalle, die langsam in der Dunkelheit versinken.`), await e.luma(`Hier gibt es keine Zeit, ${w}. Ich kann es spüren. Alles steht still – und versinkt trotzdem.`), await e.say(w, `Ist das Morvaths Reich?`), await e.luma(`Ich glaube … hierher kommt alles, was er aus der Welt entfernt hat. Lass uns sehen, was hier verborgen liegt.`), e.setStep(124);
}
async function k9LostMemory(e, t, n) {
	let r = e.save, i = k9Lost[`${t},${n}`];
	r.flags[`k9lost${i.id}`] = !0, e.setTile(t, n, e.map.tiles[n][t]), e.sfx(`vision`), e.glow = .7;
	for (let t of i.lines) await e.system(t);
	await e.luma(i.luma), e.sfx(`progress`), e.refreshObjective(), k9LostCount(r) >= 3 && await k9LostDone(e);
}
async function k9LostDone(e) {
	let t = e.save;
	await e.think(`Ein Lied, eine Stadt, ein Abschied … Niemand hat sie zerstört. Man hat sie nur vergessen.`), await e.say(w, `Das ist kein Ort des Bösen, Luma. Es ist ein Gefängnis.`), await e.say(w, `Ein Gefängnis für alles, was die Welt vergessen hat.`), await e.luma(`Und je tiefer wir gehen, desto mehr davon gehört … zu dir. Ich spüre es.`), e.sfx(`rumble`), e.shake(.6), t.flags.k9LostDone = !0;
	for (let [t, n] of k9Bridge) e.setTile(t, n, `ɫ`);
	await e.system(`Im Norden erscheint eine Brücke aus Licht. Sie führt zu einer Halle, die über dem Nichts schwebt.`), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Das Schattenreich`, 2.4), e.setStep(125);
}
async function k9HallsIntro(e) {
	await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Die Hallen der Vergangenheit`, 2.6), await e.system(`Eine lange Halle voller Spiegel. In jedem von ihnen bewegen sich Bilder – wie Erinnerungen hinter Glas.`), await e.luma(`${w} … diese Bilder. Sie gehören dir.`), e.setStep(126);
}
async function k9Mirror(e, t, n) {
	let r = e.save, i = k9Mirrors[`${t},${n}`];
	if (!i) return e.system(`Ein alter Spiegel. Darin wabert nur grauer Nebel.`);
	let a = !r.flags[`k9mirror${i.id}`];
	e.sfx(`vision`), i.id === 1 ? await e.vision(`mother`, [`Er sieht seine Mutter.`], async () => {
		await e.say(`Mutter`, `Schlaf, mein Kleiner. Solange du dich an mich erinnerst, bin ich bei dir.`);
	}) : i.id === 2 ? await e.vision(`k9marnhollow`, [`Er sieht das alte Dorf Marnhollow.`], async () => {
		await e.system(`Rauch steigt aus den Schornsteinen. Am Hafen ruft jemand seinen Namen. Es riecht nach Salz und frischem Brot.`);
	}) : await e.vision(`k6lighthouse`, [`Er sieht sich selbst als kleines Kind.`], async () => {
		await e.say(`Mutter`, `Siehst du das Licht, Aevorin? Es zeigt jedem den Weg nach Hause.`);
	}), a && r.step === 126 && (r.flags[`k9mirror${i.id}`] = !0, e.sfx(`progress`), e.refreshObjective(), i.id === 3 && await e.think(`Ich war so klein … Aber da fehlt etwas. Als hätte jemand einen Tag aus meinem Leben herausgeschnitten.`), k9MirrorCount(r) >= 3 && await k9Missing(e));
}
async function k9Missing(e) {
	await e.think(`Doch diesmal erkennt ${w} etwas, das er zuvor nicht bemerkt hatte.`), await e.say(w, `Sie hat mich nicht nur vor dem Vergessen geschützt, Luma. Sie hat mir auch eine Erinnerung genommen.`), await e.luma(`Der Tag, an dem das Experiment schiefging …`), e.pendantFlicker(), await e.luma(`Dein Anhänger wird kalt. Dort hinten – der Spiegel im Norden. Er ist versiegelt.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Die Hallen der Vergangenheit`, 2.4), await e.banner(`Abschnitt 3`, `Der Ursprung des Verrats`, 2.6), e.setStep(127);
}
async function k9Sealed(e) {
	let t = e.save;
	if (t.flags.k9FortOpen) return;
	if (t.step !== 127 || t.flags.k9VerratWave) {
		await e.system(t.flags.k9VerratWave ? `Der Spiegel bebt. Erst müssen die Schatten fallen.` : `Ein großer Spiegel, versiegelt mit einem dunklen Zeichen. Dahinter liegt nur Schwärze.`);
		return;
	}
	e.sfx(`secret`), e.glow = 1, await e.system(`Der Hüterstein leuchtet auf. Das dunkle Siegel löst sich – und der Spiegel zeigt einen Tag, den ${w} nie gesehen hat.`), await e.vision(`k9betrayal`, [`Seine Mutter und Morvath arbeiten gemeinsam am Ursprungskristall.`, `Doch während seine Mutter die Erinnerungen der Welt bewahren will, verändert Morvath das Experiment.`], async () => {
		await e.say(`Mutter`, `Morvath, hör auf! Das ist nicht, was wir wollten!`), await e.say(`Morvath`, `Du willst bewahren. Ich will beherrschen. Nur so endet das Leid.`, `dark`), await e.system(`Es kommt zu einem Kampf zwischen den beiden. Da läuft ein kleiner Junge in das Licht des Kristalls und legt seine Hände darauf.`), await e.say(`Mutter`, `Aevorin, nein! Geh weg vom Kristall!`), await e.system(`Doch der Kristall antwortet dem Kind. Seine Erinnerungen sind stark genug, um die Energie zu lenken. Gemeinsam drängen Mutter und Sohn Morvath zurück.`), await e.say(`Mutter`, `Vergib mir, mein Schatz. Diesen Tag darfst du nicht behalten – sonst findet er dich.`), await e.system(`Sie versiegelt seine Erinnerung an diesen Tag. Und den Rest von Morvaths Macht schließt sie in einen kleinen Anhänger ein.`);
	}), await e.say(w, `Ich war dabei. Ich habe ihr geholfen …`), await e.luma(`Morvath wurde damals nicht vollständig besiegt. Ein Teil von ihm … steckt in deinem Anhänger.`), e.pendantFlicker(), e.sfx(`rumble`), e.shake(1), await e.say(`Morvath`, `Endlich erinnerst du dich, Junge. All die Jahre habe ich durch diesen Anhänger zugesehen.`, `dark`), await e.say(`Morvath`, `Er war nie nur ein Schlüssel. Er war ein Gefängnis. Und jeder deiner Schritte hat dich zu mir geführt.`, `dark`), await e.think(`Morvath wollte mich von Anfang an zu sich führen.`), await e.say(w, `Dann hör jetzt genau zu: Ich bin nicht mehr das Kind von damals. Ich komme – aber nicht, weil du mich rufst.`), await e.say(`Morvath`, `Dann zeig mir, wie stark du geworden bist.`, `dark`), t.flags.k9VerratWave = !0, k9SpawnVerrat(e), await e.system(`Aus dem Spiegel quellen Schatten!`), e.refreshObjective();
}
function k9SpawnVerrat(e) {
	for (let [t, n, r] of k9VerratWave) e.spawnEnemy(t, n, r, `k9verrat`, !0);
	e.sfx(`darkvoice`), e.shake(.4);
}
async function k9VerratDone(e) {
	let t = e.save;
	await e.wait(.5), e.pendantFlicker(), e.sfx(`cleanse`), e.glow = 1, await e.system(`${w}s Anhänger leuchtet hell auf – heller als je zuvor. Das kalte Flüstern darin verstummt.`), await e.luma(`Er gehört jetzt dir, ${w}. Nicht mehr ihm.`), e.sfx(`rumble`), e.shake(1), t.flags.k9FortOpen = !0, e.setTile(11, 2, `ũ`), e.setTile(11, 1, `ũ`), await e.system(`Der versiegelte Spiegel zerspringt. Dahinter führt ein Gang in die Tiefe – zum Zentrum des Schattenreiches.`), e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Der Ursprung des Verrats`, 2.4), e.setStep(128);
}
async function k9FortIntro(e) {
	await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 4`, `Die Festung des Vergessens`, 2.6), await e.system(`Das Zentrum des Schattenreiches. Schwarze Mauern ragen in einen Himmel ohne Sterne.`), await e.luma(`Hier warten Prüfungen auf dich. Ich spüre … sie wissen, wovor du Angst hast.`), e.setStep(129);
}
async function k9Trial1Scene(e) {
	let t = e.save;
	if (t.flags.k9Trial1 || t.step !== 129) return;
	await e.system(`Am Ende des Weges steht ein kleines Haus im warmen Licht. Davor steht seine Mutter. Sie lebt.`), await e.say(`Mutter`, `Oh – ein Reisender? Verzeih, ich erwarte keinen Besuch.`), await e.say(w, `Mutter … ich bin es. ${w}.`), await e.say(`Mutter`, `${w}? Ein schöner Name. Aber ich habe keinen Sohn. Ich hatte nie einen.`), await e.think(`Eine Welt, in der sie lebt … aber ich nie geboren wurde.`);
	let n = await e.ask(w, `Was sagst du ihr?`, [`Bitte erinnere dich an mich!`, `Ich bin froh, dass du glücklich bist.`]);
	if (n !== 1) {
		await e.say(`Mutter`, `Es tut mir leid. Ich kenne dich nicht.`), e.sfx(`fall`), await e.fadeOut(.5), e.teleport(11, 18, `up`), await e.fadeIn(.5), await e.system(`Die Welt ohne dich zieht dich in die Tiefe. Diese Angst lässt sich nicht festhalten – nur loslassen.`);
		return;
	}
	await e.say(`Mutter`, `Du hast gute Augen, Fremder. Irgendwie … vertraute Augen.`), e.sfx(`cleanse`), e.burst(184, 56, 30, [`#fff2d0`, `#ffe9a8`, `#ffffff`], 120, 1.2), e.npcs = e.npcs.filter((e) => e.def.id !== `k9mutterT1`), await e.system(`Sie lächelt – und verblasst im Licht.`), await e.say(w, `Ich habe Angst, sie zu verlieren. Aber ihr Glück hängt nicht davon ab, dass ich alles festhalte.`), t.flags.k9Trial1 = !0, e.setTile(11, 1, `ũ`), e.setTile(11, 0, `ũ`), e.sfx(`secret`), await e.system(`Erste Prüfung bestanden. Im Norden öffnet sich ein Durchgang.`), e.setStep(130);
}
async function k9Trial2Intro(e) {
	let t = e.save;
	t.flags.k9T2Seen = !0, await e.wait(.3), await e.system(`Kaum betreten sie die Halle, beginnt Luma zu flackern.`), await e.luma(`${w} … ich … ich kann mich nicht mehr halten …`), e.sfx(`darkvoice`), e.burst(e.lumaS.x + 4, e.lumaS.y + 4, 24, [`#bff6ff`, `#e8fdff`, `#7fe8ff`], 90, 1), e.lumaS.on = !1, await e.say(w, `Luma! LUMA!`), await e.say(`Stimme des Vergessens`, `Das ist die Zukunft, die dich erwartet. Alles, was du liebst, verblasst.`, `dark`), await e.think(`Nein … Ich darf jetzt nicht aufgeben. Sie würde nicht wollen, dass ich aufgebe.`), k9SpawnLone(e, 1), e.refreshObjective();
}
function k9SpawnLone(e, t) {
	for (let [n, r, i] of k9Lone[t]) e.spawnEnemy(n, r, i, `k9l${t}`, !0);
	e.sfx(`darkvoice`), e.shake(.4);
}
async function k9Spark(e, t, n) {
	let r = e.save, i = k9Sparks[`${t},${n}`];
	r.flags[`k9spark${i}`] = !0, e.setTile(t, n, e.map.tiles[n][t]), e.sfx(`luma`), e.glow = .6, e.burst(t * 16 + 8, n * 16 + 8, 16, [`#bff6ff`, `#e8fdff`], 70, .8);
	let a = k9SparkCount(r);
	await e.voice(a === 1 ? `… ${w} … ich höre dich …` : a === 2 ? `… ich bin hier … halt an mir fest …` : `… ${w}!`), e.refreshObjective(), a >= 3 && await k9LumaBack(e);
}
async function k9LumaBack(e) {
	let t = e.save;
	e.lumaS.x = e.p.x + 12, e.lumaS.y = e.p.y - 8, e.lumaFollow(), e.sfx(`awaken`), e.glow = 1, e.burst(e.p.x + 12, e.p.y, 30, [`#bff6ff`, `#e8fdff`, `#7fe8ff`], 110, 1.2), await e.system(`Die drei Lichter fliegen zusammen – und Luma erscheint wieder neben ihm.`), await e.luma(`Ich war nie wirklich weg. Solange du dich an mich erinnerst, finde ich zu dir zurück.`), await e.say(w, `Dann werde ich dich niemals vergessen.`), t.flags.k9Trial2 = !0, e.setTile(11, 1, `ũ`), e.setTile(11, 0, `ũ`), e.sfx(`secret`), await e.system(`Zweite Prüfung bestanden. Im Norden öffnet sich ein Durchgang.`), e.setStep(131);
}
async function k9Trial3Intro(e) {
	e.save.flags.k9T3Seen = !0, await e.wait(.3), await e.system(`Eine Stadt ohne Farben. Menschen gehen ruhig umher und lächeln. Niemand weint. Niemand lacht.`), await e.luma(`Hier ist es so … still. Als hätte jemand alles Laute aus der Welt genommen.`), await e.say(`Stimme des Vergessens`, `Sieh dich um. Kein Schmerz. Kein Verlust. Ist das nicht, was alle wollen?`, `dark`), e.refreshObjective();
}
async function k9Plate(e, t, n) {
	let r = e.save, i = k9Plates[`${t},${n}`];
	r.flags[`k9plate${i.id}`] = !0, e.sfx(`vision`), e.glow = .8, await e.system(`Für einen Augenblick kehren die Farben zurück. Eine Erinnerung:`);
	for (let t of i.lines) await e.system(t);
	e.sfx(`progress`), e.refreshObjective(), k9PlateCount(r) >= 3 && await k9Trial3Choice(e);
}
async function k9Trial3Choice(e) {
	let t = e.save;
	await e.say(`Stimme des Vergessens`, `Bleib hier, ${w}. In dieser Welt tut nichts mehr weh.`, `dark`);
	for (;;) {
		if (await e.ask(w, `Was antwortest du?`, [`Ich bleibe. Kein Schmerz mehr.`, `Ohne Schmerz gibt es auch keine Liebe.`]) === 1) break;
		e.sfx(`darkvoice`), await e.system(`Die letzten Farben um dich verblassen. Es wird still – so still.`), await e.luma(`${w}! Das bist nicht du! Erinnere dich an alles, was du gefühlt hast!`);
	}
	await e.say(w, `Ich nehme den Schmerz. Denn er ist nur da, weil ich geliebt habe.`), e.sfx(`awaken`), e.glow = 1, t.flags.k9Trial3 = !0, e.setTile(11, 1, `p`), e.setTile(11, 0, `p`), await e.system(`Farben strömen zurück in die Stadt. Die Bewohner blinzeln, als würden sie aus einem langen Schlaf erwachen.`), await e.say(`Morvath`, `Du bist wirklich ihr Sohn … Dann komm. Ich erwarte dich.`, `dark`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Die Festung des Vergessens`, 2.4), e.setStep(132);
}
async function k9ThroneIntro(e) {
	let t = e.save;
	await e.wait(.3), e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Der Kampf gegen den ersten Hüter`, 2.6), await e.system(`Der Thronsaal von Morvath. Hinter dem Thron pulsiert ein gewaltiger schwarzer Kristall.`), await e.say(`Morvath`, `Du hast es weit gebracht, ${w}.`, `dark`), await e.say(`Morvath`, `Aber du hast immer noch nicht verstanden, warum ich das alles getan habe.`, `dark`), await e.say(`Morvath`, `Ich hatte einst eine Familie. Eine Frau. Ein Kind. Dann kam der große Krieg – und nahm mir beide.`, `dark`), await e.say(`Morvath`, `Und dann musste ich zusehen, wie selbst meine Erinnerungen an sie verblassten. Ihr Lachen. Ihre Gesichter. Tag für Tag ein Stück weniger.`, `dark`), await e.say(`Morvath`, `Diesen Schmerz wollte ich nie wieder erleben. Also entschied ich, das Vergessen zu beherrschen.`, `dark`), await e.think(`Aus seinem Wunsch, Leid zu verhindern, ist eine Macht entstanden, die alles verschlungen hat.`), await e.think(`Er war nicht immer böse. Er ist an seinem eigenen Schmerz zerbrochen.`), await e.say(w, `Morvath, ich …`), e.sfx(`darkvoice`), e.shake(1), await e.system(`Doch bevor ${w} antworten kann, greift Morvath an.`), t.flags.k9ThroneSeen = !0, e.npcs = e.npcs.filter((e) => e.def.id !== `k9morvathNpc`), e.teleport(11, 8, `up`), e.startBoss(`morvath`);
}
async function k9MorvathDone(e) {
	let t = e.save;
	t.flags.k9MorvathFallen = !0, k7SpawnNpc(e, `k9morvathNpc`, 11, 4), e.music(`chamber`), await e.wait(1), await e.system(`Morvath sinkt zu Boden. Doch im selben Moment beginnt das Schattenreich zu zerbrechen.`), e.sfx(`rumble`), e.shake(1.6), await e.system(`Morvath lacht ein letztes Mal.`), await e.say(`Morvath`, `Du glaubst, du hast gewonnen? Ich war niemals das Herz des Vergessens.`, `dark`), await e.think(`Was …?`), await e.system(`Morvath zeigt auf den gewaltigen schwarzen Kristall hinter seinem Thron.`), await e.say(`Morvath`, `Das Vergessen existierte schon vor mir. Ich habe es nur benutzt.`, `dark`), t.flags.k9CrystalAwake = !0, e.sfx(`darkvoice`), e.shake(1.2), await e.say(`Morvath`, `Und jetzt, da mein Siegel gebrochen ist, wird es erwachen.`, `dark`), await e.system(`Der Kristall beginnt zu pulsieren. Eine gewaltige Energie breitet sich aus.`), e.shake(1.6), await e.luma(`${w}! Wir müssen hier weg!`), await e.wait(.4), await e.system(`Doch bevor sie fliehen können, hören sie eine vertraute Stimme.`), await e.voice(`Mein Sohn …`), await e.system(`${w} dreht sich um.`), await e.vision(`mother`, [`Vor ihm erscheint das Abbild seiner Mutter.`, `Diesmal ist sie nicht nur eine Erinnerung.`], async () => {
		await e.system(`Sie scheint wirklich dort zu sein.`), await e.say(w, `Mutter …?`);
	}), await e.fadeOut(1.2), e.setStep(133), t.flags.chapter9Done = !0, await e.endChapter(8);
}
function k9Cleared(e, t) {
	return t === `k9verrat` ? async () => {
		await k9VerratDone(e);
	} : t === `k9l1` ? async () => {
		await e.wait(.4), await e.think(`Allein … aber nicht schwach.`), await e.say(`Stimme des Vergessens`, `Wie lange willst du noch kämpfen? Für jemanden, den es nicht mehr gibt?`, `dark`), k9SpawnLone(e, 2);
	} : t === `k9l2` ? async () => {
		let t = e.save;
		await e.wait(.4), t.flags.k9LumaWaves = !0;
		for (let [t, n] of Object.entries(k9Sparks)) e.setTile(...t.split(`,`).map(Number), `ɵ`);
		e.sfx(`secret`), await e.system(`Die Halle wird still. In der Dunkelheit erscheinen drei winzige Lichter – sie leuchten genau wie Luma.`), e.refreshObjective();
	} : async () => {};
}
async function k9Interact(e, t, n, r) {
	let i = e.map.id;
	if (i === `vergangenheitshallen`) {
		if (t === `ǒ`) return k9Mirror(e, n, r);
		if (t === `ĕ`) return k9Sealed(e);
		if (t === `i`) return e.system(`»Was vergessen wird, verschwindet nicht. Es wartet.«`);
	}
	if (i === `festung1` && t === `i`) return e.system(`»Erste Prüfung: Die Welt ohne dich. Wer nie geboren wurde, hinterlässt keine Spur. Folge der Spur, die nur dein Licht zeigt.«`);
	if (i === `festung3` && t === `i`) return e.system(`»Dritte Prüfung: Die Welt ohne Schmerz. Und ohne alles, was ihn wert ist.«`);
}
function k9Step(e, t, n, r) {
	let i = e.save, a = e.map.id;
	if (a === `schattenreich` && i.step === 124 && k9Lost[`${n},${r}`] && !i.flags[`k9lost${k9Lost[`${n},${r}`].id}`]) return () => k9LostMemory(e, n, r);
	if (a === `festung1`) {
		if (t === `ŋ`) return async () => {
			e.sfx(`fall`), await e.fadeOut(.3), i.hp = Math.max(1, i.hp - 1), e.teleport(11, 18, `up`), await e.fadeIn(.3), await e.system(`Du stürzt ins Leere … und findest dich am Anfang wieder.`);
		};
		if (i.step === 129 && !i.flags.k9Trial1 && r <= 4) return () => k9Trial1Scene(e);
	}
	if (a === `festung2` && i.step === 130 && i.flags.k9LumaWaves && k9Sparks[`${n},${r}`] && !i.flags[`k9spark${k9Sparks[`${n},${r}`]}`]) return () => k9Spark(e, n, r);
	if (a === `festung3` && i.step === 131 && k9Plates[`${n},${r}`] && !i.flags[`k9plate${k9Plates[`${n},${r}`].id}`]) return () => k9Plate(e, n, r);
	return a === `thronsaal` && i.step === 132 && i.flags.k9ThroneSeen && !i.flags.k9MorvathFallen && r <= 9 && !e.bossActive() ? async () => {
		e.sfx(`darkvoice`), await e.system(`Die Schatten um den Thron ballen sich erneut zusammen …`), e.teleport(11, 8, `up`), e.startBoss(`morvath`);
	} : null;
}
function k9MapSchatten() {
	let { set: e, rect: t, rows: n } = ft(36, 30, `ø`);
	return t(14, 22, 9, 6, `ň`), t(18, 18, 1, 4, `ɫ`), t(13, 12, 10, 6, `ň`), t(9, 15, 4, 1, `ɫ`), t(2, 12, 7, 7, `ň`), t(23, 15, 4, 1, `ɫ`), t(27, 12, 7, 7, `ň`), t(13, 3, 10, 5, `ň`), t(13, 2, 10, 1, `w`), e(18, 2, `D`), t(30, 12, 3, 3, `ɯ`), t(19, 12, 3, 3, `ɯ`), e(3, 13, `w`), e(4, 13, `w`), e(3, 14, `w`), e(14, 13, `w`), e(14, 14, `w`), e(28, 18, `w`), e(32, 18, `w`), t(4, 4, 3, 2, `w`), t(28, 4, 2, 3, `w`), t(4, 24, 2, 2, `w`), t(29, 23, 3, 2, `w`), t(9, 7, 2, 1, `w`), t(25, 26, 2, 1, `w`), {
		...pt,
		id: `schattenreich`,
		name: `Das Schattenreich`,
		w: 36,
		h: 30,
		tiles: n(),
		warps: [{
			x: 18,
			y: 2,
			to: `vergangenheitshallen`,
			tx: 11,
			ty: 17,
			dir: `up`,
			flag: `k9LostDone`
		}],
		music: `shadow`,
		indoor: !1,
		decor: [{
			kind: `bigcrystal`,
			x: 20,
			y: 13
		}, {
			kind: `bigcrystal`,
			x: 31,
			y: 13
		}],
		enemies: [
			{
				kind: `shade`,
				x: 6,
				y: 14,
				steps: [124, 125]
			},
			{
				kind: `shade`,
				x: 29,
				y: 16,
				steps: [124, 125]
			},
			{
				kind: `wisp`,
				x: 16,
				y: 15,
				steps: [124, 125]
			},
			{
				kind: `wisp`,
				x: 17,
				y: 5,
				steps: [125, 132]
			}
		],
		cutTo: `ň`
	};
}
function k9MapHallen() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 20, `w`);
	return t(1, 3, 21, 15, `ũ`), e(11, 18, `ũ`), e(11, 19, `o`), e(11, 2, `ĕ`), n([
		[4, 6],
		[18, 6],
		[4, 13]
	], `ǒ`), n([
		[18, 13],
		[8, 3],
		[14, 3]
	], `ǒ`), e(11, 10, `i`), n([
		[1, 3],
		[21, 3],
		[1, 17],
		[21, 17]
	], `c`), {
		...pt,
		id: `vergangenheitshallen`,
		name: `Die Hallen der Vergangenheit`,
		w: 23,
		h: 20,
		tiles: r(),
		warps: [{
			x: 11,
			y: 19,
			to: `schattenreich`,
			tx: 18,
			ty: 4,
			dir: `down`
		}, {
			x: 11,
			y: 1,
			to: `festung1`,
			tx: 11,
			ty: 19,
			dir: `up`,
			flag: `k9FortOpen`
		}],
		music: `memory`,
		indoor: !0,
		decor: [{
			kind: `orbs`,
			x: 11,
			y: 7
		}],
		cutTo: `ũ`
	};
}
function k9MapFestung1() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 22, `w`);
	return t(1, 2, 21, 3, `ũ`), t(1, 5, 21, 12, `ŋ`), t(1, 17, 21, 3, `ũ`), e(11, 20, `ũ`), e(11, 21, `o`), n(k9Path, `ţ`), e(9, 18, `i`), {
		...pt,
		id: `festung1`,
		name: `Festung des Vergessens – Die Welt ohne dich`,
		w: 23,
		h: 22,
		tiles: r(),
		warps: [{
			x: 11,
			y: 21,
			to: `vergangenheitshallen`,
			tx: 11,
			ty: 3,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `festung2`,
			tx: 11,
			ty: 13,
			dir: `up`,
			flag: `k9Trial1`
		}],
		music: `dream`,
		indoor: !0,
		cutTo: `ũ`
	};
}
function k9MapFestung2() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 15, `w`);
	return t(1, 2, 21, 11, `ũ`), e(11, 13, `ũ`), e(11, 14, `o`), n([
		[5, 6],
		[17, 6],
		[5, 9],
		[17, 9]
	], `w`), n([
		[1, 2],
		[21, 2],
		[1, 12],
		[21, 12]
	], `c`), {
		...pt,
		id: `festung2`,
		name: `Festung des Vergessens – Allein`,
		w: 23,
		h: 15,
		tiles: r(),
		warps: [{
			x: 11,
			y: 14,
			to: `festung1`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `festung3`,
			tx: 11,
			ty: 15,
			dir: `up`,
			flag: `k9Trial2`
		}],
		music: `shadow`,
		indoor: !0,
		cutTo: `ũ`
	};
}
function k9MapFestung3() {
	let { set: e, rect: t, each: n, rows: r } = ft(23, 17, `w`);
	return t(1, 2, 21, 13, `p`), e(11, 15, `p`), e(11, 16, `o`), n(Object.keys(k9Plates).map((e) => e.split(`,`).map(Number)), `ș`), e(9, 14, `i`), n([
		[3, 4],
		[19, 4],
		[3, 10],
		[19, 10]
	], `w`), {
		...pt,
		id: `festung3`,
		name: `Festung des Vergessens – Die Welt ohne Schmerz`,
		w: 23,
		h: 17,
		tiles: r(),
		warps: [{
			x: 11,
			y: 16,
			to: `festung2`,
			tx: 11,
			ty: 2,
			dir: `down`
		}, {
			x: 11,
			y: 0,
			to: `thronsaal`,
			tx: 11,
			ty: 10,
			dir: `up`,
			flag: `k9Trial3`
		}],
		music: `chamber`,
		indoor: !0,
		cutTo: `p`
	};
}
function k9MapThron() {
	let { set: e, rect: t, rows: n } = ft(23, 13, `w`);
	return t(1, 2, 21, 8, `ũ`), e(11, 10, `ũ`), e(11, 11, `ũ`), e(11, 12, `o`), {
		...pt,
		id: `thronsaal`,
		name: `Der Thronsaal von Morvath`,
		w: 23,
		h: 13,
		tiles: n(),
		warps: [{
			x: 11,
			y: 12,
			to: `festung3`,
			tx: 11,
			ty: 2,
			dir: `down`
		}],
		music: `shadow`,
		indoor: !0,
		cutTo: `ũ`
	};
}
function k9Maps() {
	return [
		k9MapSchatten(),
		k9MapHallen(),
		k9MapFestung1(),
		k9MapFestung2(),
		k9MapFestung3(),
		k9MapThron()
	];
}
function k9Overlay(e, t) {
	let n = e.map.id, r = e.save;
	if (n === `schattenreich`) {
		t.fillStyle = `rgba(30, 10, 50, 0.16)`, t.fillRect(0, 0, 320, 192);
		for (let n = 0; n < 16; n++) {
			let r = (n * 53 + 17) % 320, i = (e.time * (4 + n % 3 * 2) + n * 37) % 220 - 14, a = 2 + n % 3;
			t.fillStyle = `rgba(160, 120, 240, ${.18 + n % 4 * .06})`, t.beginPath(), t.moveTo(r, i - a * 2), t.lineTo(r + a, i), t.lineTo(r, i + a * 2), t.lineTo(r - a, i), t.fill();
		}
	}
	n === `festung2` && r.step === 130 && !r.flags.k9Trial2 && (t.fillStyle = `rgba(0, 0, 12, 0.38)`, t.fillRect(0, 0, 320, 192)), n === `festung3` && !r.flags.k9Trial3 && (t.save(), t.globalCompositeOperation = `saturation`, t.globalAlpha = .92, t.fillStyle = `#808080`, t.fillRect(0, 0, 320, 192), t.restore()), n === `thronsaal` && (t.fillStyle = r.flags.k9CrystalAwake ? `rgba(60, 10, 80, ${.22 + Math.sin(e.time * 6) * .08})` : `rgba(40, 10, 60, 0.16)`, t.fillRect(0, 0, 320, 192));
}
function k9DrawThrone(e, t, n) {
	let r = 184, i = n.flags.k9CrystalAwake ? .75 + Math.sin(t * 6) * .25 : .35 + Math.sin(t * 1.5) * .1;
	V(e, r, 26, 46, `rgba(90, 20, 130, ${i})`), e.fillStyle = `#07040c`, e.beginPath(), e.moveTo(r, 0), e.lineTo(r + 17, 22), e.lineTo(r + 9, 46), e.lineTo(r - 9, 46), e.lineTo(r - 17, 22), e.closePath(), e.fill(), e.strokeStyle = `rgba(170, 100, 255, ${i})`, e.lineWidth = 1, e.stroke(), e.beginPath(), e.moveTo(r, 0), e.lineTo(r - 3, 26), e.lineTo(r, 46), e.moveTo(r - 17, 22), e.lineTo(r - 3, 26), e.lineTo(r + 17, 22), e.strokeStyle = `rgba(120, 60, 200, ${i * .6})`, e.stroke(), e.fillStyle = `#16101e`, e.fillRect(r - 14, 24, 4, 28), e.fillRect(r + 10, 24, 4, 28), e.fillRect(r - 12, 30, 24, 22), e.fillStyle = `#2a2038`, e.fillRect(r - 10, 42, 20, 6), e.fillStyle = `rgba(255, 210, 120, 0.8)`, e.fillRect(r - 1, 33, 2, 5), e.fillRect(r - 3, 35, 6, 1);
}
function k9DrawSparks(e) {
	let t = e.save;
	if (t.step !== 130 || !t.flags.k9LumaWaves) return;
	for (let [n, r] of Object.entries(k9Sparks)) {
		if (t.flags[`k9spark${r}`]) continue;
		let [i, a] = n.split(`,`).map(Number), o = i * 16 + 8, s = a * 16 + 6 + Math.sin(e.time * 3 + r) * 2;
		e.glowDot(o, s, 12 + Math.sin(e.time * 5 + r) * 2, `191, 246, 255`), e.ctx.fillStyle = `#e8fdff`, e.ctx.fillRect(o - 1, s - 1, 3, 3);
	}
}
function k9DrawMorvath(e, t) {
	let n = e.ctx, r = t.phase === `dying`, i = Math.round(t.x), a = Math.round(t.y + Math.sin(e.time * 1.2) * 2);
	n.save(), r ? n.globalAlpha = Math.max(0, 1 - t.t / 2.2) : t.phase === `copies` && (n.globalAlpha = .3), t.flash > 0 && Math.floor(t.flash * 20) % 2 == 0 && (n.globalAlpha *= .5), e.glowDot(i, a, 44, `110, 40, 160`), n.fillStyle = `rgba(20, 16, 30, 0.35)`, e.ellipse(i, a + 24, 18, 4), n.strokeStyle = `rgba(14, 6, 22, 0.85)`, n.lineWidth = 3;
	for (let t = 0; t < 8; t++) {
		let r = (t / 7 - .5) * 2.4, o = Math.sin(e.time * 1.6 + t) * 5;
		n.beginPath(), n.moveTo(i, a), n.quadraticCurveTo(i + Math.sin(r) * 24 + o, a + 6, i + Math.sin(r) * 34 + o, a + 20 + t % 3 * 3), n.stroke();
	}
	n.fillStyle = `#0e0616`, n.beginPath(), n.moveTo(i, a - 30), n.quadraticCurveTo(i - 15, a - 12, i - 18, a + 22), n.lineTo(i + 18, a + 22), n.quadraticCurveTo(i + 15, a - 12, i, a - 30), n.fill(), n.fillStyle = `#2a1440`, n.fillRect(i - 1, a - 14, 2, 36), n.fillStyle = `#05030a`, e.ellipse(i, a - 19, 6, 7);
	let o = .7 + Math.sin(e.time * 3) * .3;
	if (e.glowDot(i - 3, a - 20, 5, `255, 200, 120`), e.glowDot(i + 3, a - 20, 5, `255, 200, 120`), n.fillStyle = `rgba(255, 220, 140, ${o})`, n.fillRect(i - 5, a - 21, 3, 1), n.fillRect(i + 2, a - 21, 3, 1), t.phase === `crystal` || r) e.glowDot(i, a - 2, 15, `255, 200, 120`), n.fillStyle = t.flash > 0 ? `#ffffff` : `rgba(255, 220, 150, ${.8 + Math.sin(e.time * 10) * .2})`, n.beginPath(), n.moveTo(i, a - 8), n.lineTo(i + 5, a - 2), n.lineTo(i, a + 4), n.lineTo(i - 5, a - 2), n.fill();
	else n.strokeStyle = `rgba(192, 140, 255, ${o * .7})`, n.lineWidth = 1, n.beginPath(), n.arc(i, a - 2, 5, 0, Math.PI * 2), n.stroke();
	n.restore(), r || (n.fillStyle = `#1b1a2e`, n.fillRect(i - 20, a - 40, 40, 4), n.fillStyle = `#e3a53c`, n.fillRect(i - 19, a - 39, Math.round(38 * t.hp / Wa), 2));
}
function k9Mom(e, t, n, r) {
	e.fillStyle = `rgba(232, 200, 120, ${r})`, B(e, t - 2, n - 78, 9, 12), e.fillStyle = `rgba(240, 232, 210, ${r})`, e.beginPath(), e.moveTo(t - 6, n - 58), e.lineTo(t - 20, n), e.lineTo(t + 20, n), e.lineTo(t + 6, n - 58), e.fill(), e.fillRect(t - 8, n - 72, 16, 15), B(e, t, n - 80, 7, 8);
}
function k9VisMarnhollow(e, t) {
	e.fillStyle = Ta(e, 0, z, [`#2a1a3a`, `#c0603a`, `#f0a050`]), e.fillRect(0, 0, R, z), V(e, 230, 112, 40, `rgba(255, 220, 150, 0.8)`), e.fillStyle = `#ffe0a0`, B(e, 230, 112, 12, 12), e.fillStyle = `#1a2a4a`, e.fillRect(0, 120, R, 72);
	for (let t = 0; t < 8; t++) e.fillStyle = `rgba(255, 220, 160, 0.35)`, e.fillRect(200 + t * 7 % 50, 126 + t * 6, 30 - t * 3, 1);
	e.fillStyle = `#20141c`, e.fillRect(0, 110, 180, 30);
	for (let [t, n, r] of [[16, 34, 26], [58, 30, 22], [96, 38, 28], [142, 30, 24]]) {
		e.fillStyle = `#20141c`, e.fillRect(t, 110 - r, n, r), e.beginPath(), e.moveTo(t - 4, 110 - r), e.lineTo(t + n / 2, 110 - r - 14), e.lineTo(t + n + 4, 110 - r), e.fill(), e.fillStyle = `#ffcf70`, e.fillRect(t + 6, 110 - r + 8, 4, 4), e.fillRect(t + n - 10, 110 - r + 8, 4, 4);
	}
	for (let n = 0; n < 10; n++) {
		let r = (t * .3 + n / 10) % 1;
		V(e, 30 + n % 3 * 42 + Math.sin(t + n) * 3, 70 - r * 50, 4 + r * 4, `rgba(200, 190, 200, ${.35 * (1 - r)})`);
	}
	e.fillStyle = `#140c14`, e.fillRect(176, 126, 60, 3), e.fillRect(180, 116, 2, 10);
}
function k9VisBetrayal(e, t) {
	e.fillStyle = Ta(e, 0, z, [`#0a0618`, `#24143a`, `#120a1e`]), e.fillRect(0, 0, R, z), e.fillStyle = `#0e0a18`, e.fillRect(0, 150, R, 42);
	let n = 74 + Math.sin(t * 1.4) * 2;
	V(e, 160, n, 70, `rgba(180, 120, 255, 0.5)`), e.fillStyle = `rgba(200, 160, 255, 0.95)`, e.beginPath(), e.moveTo(160, n - 40), e.lineTo(182, n), e.lineTo(160, n + 44), e.lineTo(138, n), e.fill(), e.fillStyle = `rgba(250, 240, 255, 0.9)`, e.fillRect(159, n - 34, 2, 70);
	let r = .6 + Math.sin(t * 9) * .3;
	e.strokeStyle = `rgba(255, 230, 160, ${r})`, e.lineWidth = 3, e.beginPath(), e.moveTo(96, 100), e.quadraticCurveTo(120, 70 + Math.sin(t * 5) * 6, 146, n), e.stroke(), e.strokeStyle = `rgba(60, 10, 90, ${r + .2})`, e.lineWidth = 4, e.beginPath(), e.moveTo(226, 100), e.quadraticCurveTo(200, 70 + Math.cos(t * 5) * 6, 174, n), e.stroke(), k9Mom(e, 92, 160, .95), e.fillStyle = `#0e0616`, e.beginPath(), e.moveTo(228, 84), e.quadraticCurveTo(246, 100, 248, 160), e.lineTo(208, 160), e.quadraticCurveTo(210, 100, 228, 84), e.fill(), B(e, 228, 80, 8, 9), e.fillStyle = `rgba(255, 220, 140, 0.9)`, e.fillRect(223, 79, 3, 1), e.fillRect(230, 79, 3, 1);
	let i = Math.min(1, Math.max(0, (t - 2.5) / 1.5));
	i > 0 && (V(e, 150, 150, 18 * i, `rgba(191, 246, 255, ${.8 * i})`), e.globalAlpha = i, Ea(e, 150, 160, `#e8fdff`), e.globalAlpha = 1, e.strokeStyle = `rgba(191, 246, 255, ${i * r})`, e.lineWidth = 2, e.beginPath(), e.moveTo(152, 150), e.lineTo(156, n + 30), e.stroke());
	let a = Math.min(1, Math.max(0, (t - 6) / 2));
	if (a > 0) {
		for (let n = 0; n < 10; n++) {
			let r = t * 3 + n * .63, i = 40 * (1 - a) + 4;
			e.fillStyle = `rgba(60, 10, 90, 0.85)`, e.fillRect(160 + Math.cos(r) * i, 132 + Math.sin(r) * i * .6, 3, 3);
		}
		V(e, 160, 132, 10, `rgba(192, 140, 255, ${a})`), e.fillStyle = `#e3a53c`, B(e, 160, 132, 4, 4), e.fillStyle = `#2a1440`, B(e, 160, 132, 2, 2);
	}
}

var di = new Set([
	`waldweg`,
	`fluesterwald`,
	`namenlos`,
	`huette_a`,
	`huette_b`,
	`huette_c`,
	`tempel`
]);
var fi = new Set([
	`bergpfad`,
	`hoehlen`,
	`archiv`,
	`pruefkammer3`
]);
var pi = new Set([
	`schattenland`,
	`erinnerungspfad`,
	`turm`,
	`turmspitze`,
	`turmgipfel`
]);
var mi = new Set([
	`schlucht`,
	`erinnerungsmeer`,
	`herz`,
	`entscheidung`
]);
function hi(e) {
	return e >= 124 ? 8 : e >= 114 ? 7 : e >= 102 ? 6 : e >= 88 ? 5 : e >= 75 ? 4 : e >= 55 ? 3 : e >= 37 ? 2 : +(e >= 20);
}
function gi(e) {
	return e.map.id === `thronsaal` ? k9MorvathDone(e) : e.map.id === `seelenhalle` ? k6WardenDone(e) : e.map.id === `herz` ? ai(e) : e.map.id === `turmgipfel` ? Dr(e) : e.map.id === `pruefkammer3` ? Zn(e) : Sn(e);
}
function _i(e, t, n) {
	return e.map.id === `zeitfluss` ? k6Strike(e, t, n) : e.map.id === `turmspitze` ? Or(e, t, n) : Qn(e, t, n);
}
var vi = [
	`Vor langer Zeit lebte das Königreich ${he} in Frieden. Doch tief unter dem Land schlummerte eine uralte Macht, deren Existenz längst aus den Geschichtsbüchern verschwunden war.`,
	`Eine Macht, die nicht nur die Welt, sondern auch die Erinnerungen der Menschen verändern konnte.`,
	`Eines Nachts wird ein junger Held von einer geheimnisvollen Stimme aus seinen Träumen gerissen. Eine Stimme, die seinen Namen kennt, obwohl er selbst kaum etwas über seine Vergangenheit weiß.`,
	`Während dunkle Schatten über ${he} ziehen, verschwinden Menschen spurlos. Alte Ruinen erwachen zum Leben und vergessene Orte tauchen wieder auf.`,
	`Auf seiner Reise entdeckt der Held eine erschreckende Wahrheit: Die Vergangenheit ${he}s wurde nicht vergessen – sie wurde absichtlich ausgelöscht.`,
	`Nun muss er die verlorenen Erinnerungen wiederfinden, uralte Geheimnisse aufdecken und herausfinden, welche Verbindung er selbst zu dieser vergessenen Geschichte hat.`,
	`Doch je näher er der Wahrheit kommt, desto mehr erkennt er, dass manche Erinnerungen besser für immer verborgen geblieben wären.`,
	`Denn nicht alles, was vergessen wurde, sollte wieder ans Licht kommen.`
];
var yi = [
	`Weit entfernt vom Rest der Welt liegt das kleine Küstendorf Marnhollow. Dort lebt ein junger Mann namens ${w}.`,
	`Die Menschen im Dorf führen ein ruhiges Leben. Fischer fahren jeden Morgen aufs Meer hinaus, Händler verkaufen ihre Waren und am Abend treffen sich die Bewohner auf dem Dorfplatz.`,
	`Doch seit einigen Tagen geschehen seltsame Dinge.`,
	`Ein alter Fischer kann sich plötzlich nicht mehr an den Namen seiner Frau erinnern. Ein kleines Mädchen weiß nicht mehr, wo es wohnt. Und manche Bewohner behaupten, dass es früher einen großen Leuchtturm am Ende der Klippen gegeben habe – obwohl dort nur noch alte Ruinen stehen.`,
	`${w} beginnt, Fragen zu stellen.`,
	`Eines Morgens findet er vor seiner Haustür einen kleinen Gegenstand: einen seltsamen, zerbrochenen Anhänger. Als er ihn berührt, hört er eine fremde Stimme:`,
	`„Wenn du dich erinnerst, wird die Wahrheit erwachen.“`,
	`Damit beginnt sein Abenteuer.`
];
var bi = [
	{
		title: `Kapitel 1 – Das Erwachen der vergessenen Erinnerung`,
		desc: `Der Held entdeckt ein geheimnisvolles Zeichen und erfährt, dass in seiner Welt Erinnerungen verschwinden.`,
		sections: [
			`Ein geheimnisvoller Morgen`,
			`Der Weg zu den Klippen`,
			`Die vergessene Kammer`,
			`Die erste Prüfung`,
			`Die Warnung`
		],
		playable: !0,
		story: yi,
		tasks: [
			`Dorf erkunden und Hinweise sammeln`,
			`Ruinen finden und Tür öffnen`,
			`Luma treffen und Geschichte erfahren`,
			`Rätsel lösen und Fragment finden`,
			`Zurückkehren und neue Gefahr entdecken`
		],
		reward: `Das erste Erinnerungsfragment.`,
		companion: `Luma, ein kleines Lichtwesen.`,
		next: `Den Wald der verlorenen Stimmen finden.`
	},
	{
		title: `Kapitel 2 – Der Wald der verlorenen Stimmen`,
		desc: `Tief im alten Wald findet der Held Stimmen und Erinnerungen einer längst verschwundenen Gemeinschaft.`,
		sections: [
			`Der vergessene Weg`,
			`Die flüsternden Bäume`,
			`Das Dorf ohne Namen`,
			`Der Tempel der Stimmen`,
			`Bosskampf: Der verwurzelte Wächter`
		],
		playable: !0,
		story: [
			`${w} verlässt Marnhollow und macht sich auf den Weg zum geheimnisvollen Wald.`,
			`Im Wald hört ${w} geheimnisvolle Stimmen. Einige rufen seinen Namen.`,
			`Tief im Wald entdeckt ${w} ein verlassenes Dorf.`,
			`Unter dem Dorf liegt ein uralter Tempel.`,
			`Und tief im Tempel wartet der Wächter des Waldes – ein riesiges Wesen aus Holz, Moos und Wurzeln.`
		],
		tasks: [
			`Rastplatz untersuchen, Tagebuch finden, Steg reparieren, Wächter überzeugen`,
			`Waldzeichen finden, Labyrinth durchqueren, den Stimmen folgen`,
			`Häuser durchsuchen, Truhe öffnen, geheimen Zugang finden`,
			`Klangsteine finden, Klangrätsel lösen, Wurzeln überwinden`,
			`Wurzeln ausweichen, Dornen entkommen, Kristall angreifen`
		],
		reward: `Das zweite Erinnerungsfragment.`,
		gift: `Der Erinnerungs-Samen – macht verborgene Symbole und geheime Wege sichtbar.`,
		next: `Das vergessene Archiv finden.`,
		start: `Wähle „Fortsetzen“ und folge im Dorf dem Weg nach Westen.`
	},
	{
		title: `Kapitel 3 – Das Geheimnis der alten Zeit`,
		desc: `In einem vergessenen Archiv entdeckt der Held, dass das Verschwinden der Erinnerungen kein Zufall ist.`,
		sections: [
			`Der Weg zum alten Gebirge`,
			`Die Höhlen der Echos`,
			`Das vergessene Archiv`,
			`Die Prüfung der Wahrheit`,
			`Der Hüter des Archivs`
		],
		playable: !0,
		story: Tn,
		tasks: [
			`Bergsiedlung erkunden und Tor finden`,
			`Höhlenrätsel lösen und Archiv öffnen`,
			`Aufzeichnungen und Hinweise entdecken`,
			`Erinnerungsrätsel lösen und Wahrheit erfahren`,
			`Boss besiegen und drittes Fragment finden`
		],
		reward: `Das dritte Erinnerungsfragment.`,
		next: `Der Macht hinter dem Vergessen begegnen.`,
		start: `Wähle „Fortsetzen“, verlasse den Tempel durch den verborgenen Weg und folge im Dorf ohne Namen dem Pfad nach Norden.`
	},
	{
		title: `Kapitel 4 – Im Schatten der Vergangenheit`,
		desc: `Der Held begegnet der Macht hinter dem Vergessen und muss sich seiner eigenen Vergangenheit stellen.`,
		sections: [
			`Das Land im Schatten`,
			`Der Pfad der verlorenen Erinnerungen`,
			`Der schwarze Turm`,
			`Die Wahrheit hinter dem Vergessen`,
			`Der Wächter des Vergessens`
		],
		playable: !0,
		story: tr,
		tasks: [
			`Verlassenes Gebiet erkunden und Nebelquellen reinigen`,
			`Erinnerungsbilder sammeln und Rätsel lösen`,
			`Turm erkunden und Tagebuch finden`,
			`Die Vergangenheit seiner Mutter entdecken`,
			`Boss besiegen und viertes Fragment finden`
		],
		reward: `Viertes Erinnerungsfragment: Enthüllt die letzte Botschaft von ${w}s Mutter.`,
		insight: `Seine Mutter hat seine Erinnerungen versiegelt, um ihn zu schützen.`,
		next: `Der Ursprung des Vergessens.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“ und folge dem verborgenen Weg an der Nordwand der Prüfkammer.`
	},
	{
		title: `Kapitel 5 – Das letzte Licht der Erinnerung`,
		desc: `Die Wahrheit kommt ans Licht. Der Held muss entscheiden, ob die verlorenen Erinnerungen zurückkehren sollen.`,
		sections: [
			`Das Tor zum Ursprung`,
			`Das Meer der verlorenen Erinnerungen`,
			`Das Herz des Archivs`,
			`Die letzte Prüfung`,
			`Das Schicksal aller Erinnerungen`
		],
		playable: !0,
		story: Mr,
		tasks: [
			`Das uralte Tor mit den vier Erinnerungsfragmenten öffnen und den Eingang zum Ursprung finden.`,
			`Drei Erinnerungsprüfungen bestehen und das Licht der Wahrheit erhalten.`,
			`Das Geheimnis des Archivs aufdecken und das fünfte Erinnerungsfragment finden.`,
			`Den Ursprung des Vergessens besiegen und alle fünf Erinnerungsfragmente vereinen.`,
			`Die letzte Entscheidung treffen und das Schicksal der Welt bestimmen.`
		],
		reward: `Alle fünf Erinnerungsfragmente.`,
		gift: `Das vollständige Licht der Erinnerung.`,
		insight: `Die Wahrheit über ${w}s Vergangenheit.`,
		next: `Kapitel 6 – Die Welt hinter dem Vergessen.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“ und folge auf der Spitze des Turms der Lichtbrücke nach Norden.`
	},
	{
		title: `Kapitel 6 – Die Welt hinter dem Vergessen`,
		desc: `Hinter dem zerbrochenen Kristall liegt eine Welt zwischen Vergangenheit und Gegenwart – und die erste Spur zu Lumas Geheimnis.`,
		sections: [
			`Das zerbrochene Heiligtum`,
			`Die Welt zwischen den Zeiten`,
			`Der Fluss der Vergangenheit`,
			`Der Wächter der verlorenen Seelen`,
			`Das Zeichen der Wahrheit`
		],
		playable: !0,
		story: k6Story,
		tasks: [
			`${w} untersucht den zerstörten Ursprungskristall.`,
			`Er erkundet eine fremde Dimension voller lebendiger Erinnerungen.`,
			`Ein Dungeon, in dem die Zeit rückwärts fließt.`,
			`${w} muss einen mächtigen Wächter besiegen, der die Erinnerungen beschützt.`,
			`${w} entdeckt die Verbindung zwischen seinem Anhänger und Luma.`
		],
		reward: `Der Weg nach Elarion.`,
		insight: `${w}s Anhänger und Luma tragen dasselbe Zeichen.`,
		next: `Elarion – Die Stadt der ersten Erinnerung.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“. Nach dem Ende von Kapitel 5 beginnt Kapitel 6 von selbst.`
	},
	{
		title: `Kapitel 7 – Die Stadt der ersten Erinnerung`,
		desc: `Das Geheimnis von Elarion: eine lebendige Stadt aus vergessenen Erinnerungen – und die Wahrheit über ${w}s Mutter.`,
		sections: [
			`Die vergessenen Straßen`,
			`Der Platz der alten Hüter`,
			`Das Haus der letzten Forscher`,
			`Der Turm der ersten Erinnerung`,
			`Die Stimme der Mutter`
		],
		playable: !0,
		story: k7Story,
		tasks: [
			`${w} erkundet die geheimnisvolle Stadt Elarion.`,
			`Er erfährt mehr über die Zivilisation, die Erinnerungen bewahren konnte.`,
			`${w} entdeckt die Aufzeichnungen seiner Mutter.`,
			`Ein großer Dungeon voller alter Prüfungen.`,
			`${w} hört eine wichtige Botschaft aus seiner Vergangenheit.`
		],
		reward: `Die Botschaft der ersten Erinnerung.`,
		insight: `Lumas Gesicht ist das Gesicht seiner Mutter.`,
		next: `Lumas Geheimnis.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“. Nach dem Ende von Kapitel 6 beginnt Kapitel 7 von selbst.`
	},
	{
		title: `Kapitel 8 – Das Erbe der Hüter`,
		desc: `Die Wahrheit über Luma: Wer sie wirklich ist – und wer hinter dem Vergessen steht.`,
		sections: [
			`Die Wahrheit über Luma`,
			`Die Verteidigung von Elarion`,
			`Die Halle der Hüter`,
			`Der Hüterstein`,
			`Der erste Hüter`
		],
		playable: !0,
		story: k8Story,
		tasks: [
			`${w} erfährt, wie Luma entstanden ist.`,
			`Er muss die Stadt gegen die Erinnerungsfresser beschützen.`,
			`Er findet alte Aufzeichnungen über Morvath.`,
			`${w} erhält einen neuen wichtigen Gegenstand.`,
			`Morvath erscheint und offenbart seine wahren Absichten.`
		],
		reward: `Der Hüterstein.`,
		insight: `Morvath, der erste Hüter, hat das Vergessen erschaffen.`,
		next: `Das Schattenreich.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“. Nach dem Ende von Kapitel 7 beginnt Kapitel 8 von selbst.`
	},
	{
		title: `Kapitel 9 – Das Reich ohne Erinnerung`,
		desc: `Der letzte Hüter: Im Schattenreich kommt die Wahrheit über Morvath und den Anhänger ans Licht.`,
		sections: [
			`Das Schattenreich`,
			`Die Hallen der Vergangenheit`,
			`Der Ursprung des Verrats`,
			`Die Festung des Vergessens`,
			`Der Kampf gegen den ersten Hüter`
		],
		playable: !0,
		story: k9Story,
		tasks: [
			`Erkundung der verlorenen Welt.`,
			`${w} erlebt vergessene Erinnerungen.`,
			`Die Wahrheit über Morvath und den Anhänger wird enthüllt.`,
			`Der letzte große Dungeon mit mehreren Prüfungen.`,
			`${w} stellt sich Morvath.`
		],
		reward: `Der Anhänger gehört nun ganz dir.`,
		insight: `Morvath war nie das Herz des Vergessens. Das Vergessen existierte schon vor ihm.`,
		next: `Das erwachende Herz des Vergessens.`,
		nextLabel: `Neue Spur`,
		start: `Wähle „Fortsetzen“. Nach dem Ende von Kapitel 8 beginnt Kapitel 9 von selbst.`
	}
];
function xi(e) {
	return e < 5 ? 1 : e < 10 ? 2 : e < 11 ? 3 : e < 16 ? 4 : 5;
}
function Si(e) {
	let t = hi(e.step), n = [
		xi,
		ln,
		Rn,
		_r,
		Wr,
		k6Sec,
		k7Sec,
		k8Sec,
		k9Sec
	][t](e.step), r = bi[t].sections[n - 1];
	return r.startsWith(`Bosskampf`) ? r : `Abschnitt ${n} – ${r}`;
}
function Ci(e, t, n) {
	return t === 0 ? n === 5 ? e.step >= 19 : xi(e.step) > n : t === 1 ? e.step < 20 ? !1 : e.step >= 36 || ln(e.step) > n : t === 2 ? e.step < 37 ? !1 : e.step >= 54 || Rn(e.step) > n : t === 3 ? e.step < 55 ? !1 : e.step >= 74 || _r(e.step) > n : t === 4 ? e.step < 75 ? !1 : e.step >= 87 || Wr(e.step) > n : t === 5 ? e.step < 88 ? !1 : e.step >= 101 || k6Sec(e.step) > n : t === 6 ? e.step < 102 ? !1 : e.step >= 113 || k7Sec(e.step) > n : t === 7 ? e.step < 114 ? !1 : e.step >= 123 || k8Sec(e.step) > n : e.step < 124 ? !1 : e.step >= 133 || k9Sec(e.step) > n;
}
var wi = 3;
var Ti = 3;
var Ei = [
	`brunnen`,
	`tafel`,
	`stein`
];
var Di = [
	`mem_build`,
	`mem_light`,
	`mem_dark`
];
function Oi(e) {
	if (e.step >= 124) return k9Obj(e);
	if (e.step >= 114) return k8Obj(e);
	if (e.step >= 102) return k7Obj(e);
	if (e.step >= 88) return k6Obj(e);
	if (e.step >= 75) return Gr(e);
	if (e.step >= 55) return vr(e);
	if (e.step >= 37) return zn(e);
	if (e.step >= 20) return un(e);
	let t = (e, t) => e.filter((e) => t.includes(e)).length;
	switch (e.step) {
		case 0: return `Verlasse dein Haus.`;
		case 1: return `Sprich mit den Bewohnern von Marnhollow (${Math.min(e.talked.length, wi)}/${wi}).`;
		case 2: return `Untersuche den Dorfplatz (${t(e.inspected, Ei)}/3).`;
		case 3: return `Frage die Bewohner nach dem Gedenkstein (${Math.min(e.clues.length, Ti)}/${Ti}).`;
		case 4: return `Sprich mit der alten Wenna am Fuß der Klippen.`;
		case 5: return `Öffne mit Wennas Schlüssel das Tor zu den Klippen.`;
		case 6: return `Folge dem Klippenpfad zu den alten Ruinen.`;
		case 7: return `Öffne die Steintür. Vielleicht helfen die Steintafeln.`;
		case 8: return `Betritt die alte Kammer hinter der Steintür.`;
		case 9: return `Untersuche die Inschrift an der Wand.`;
		case 10: return `Berühre die drei leuchtenden Steine (${t(e.inspected, Di)}/3).`;
		case 11: return `Folge Luma in den Prüfungsraum.`;
		case 12: return `Betätige die drei Schalter in der richtigen Reihenfolge.`;
		case 13: return `Löse das Rätsel mit den Steinblöcken.`;
		case 14: return `Besiege das Schattenwesen.`;
		case 15: return `Nimm das Erinnerungsfragment auf.`;
		case 16: return `Verlasse die Kammer.`;
		case 17: return `Kehre durch den dunklen Nebel ins Dorf zurück.`;
		case 18: return `Sprich mit der alten Wenna.`;
		default: return `Nächstes Ziel: Den Wald der verlorenen Stimmen finden.`;
	}
}
function ki(e, t, n) {
	return e === `klippen` && t.step === 17 ? `fog` : n;
}
function Ai(e, t) {
	return t.step !== 17 && t.step !== 18 ? 0 : e === `klippen` ? 1 : e === `dorf` ? .35 : 0;
}
async function ji(e) {
	e.music(`title`), await e.storyPages([...vi.slice(0, 2), ...yi.slice(0, 5)]), e.sfx(`chapter`), await e.banner(`Kapitel 1`, `Das Erwachen der vergessenen Erinnerung`, 3.6), await e.wait(.4), await e.voice(`${w} …`), await e.voice(`${w} … hörst du mich?`), await e.voice(`Ihr habt es vergessen. Ihr alle habt es vergessen …`), e.music(`house`), await e.fadeIn(1.2), await e.banner(`Abschnitt 1`, `Ein geheimnisvoller Morgen`, 2.6), await e.think(`… Wieder dieser Traum. Jede Nacht dieselbe Stimme. Sie kennt meinen Namen.`), await e.think(`Mein altes Schwert hängt noch an der Wand. Ich sollte es mitnehmen und dann nach draußen gehen.`), await e.system(`Steuerung: Pfeiltasten oder WASD zum Laufen. Leertaste, E oder Enter zum Sprechen, Untersuchen und Zuschlagen. Esc öffnet das Menü.`), e.setStep(0);
}
async function Mi(e) {
	let t = e.save, n = e.map.id;
	n === `dorf` && !t.items.pendant && (await e.wait(.3), await e.think(`Hm? Da liegt etwas vor meiner Tür …`), await e.giveItem(`pendant`, `Zerbrochener Anhänger`, `Ein seltsamer, zerbrochener Anhänger. Er fühlt sich merkwürdig warm an.`), e.shake(.3), await e.voice(`Wenn du dich erinnerst, wird die Wahrheit erwachen.`), await e.think(`Diese Stimme … Es ist dieselbe wie in meinem Traum!`), await e.think(`Was geht hier nur vor? Ich sollte mich im Dorf umhören.`), e.setStep(1)), n === `klippen` && !t.flags.cliffsVisited && (t.flags.cliffsVisited = !0, await e.wait(.3), await e.think(`Der Wind riecht nach Salz und nassem Moos. Hier oben war ich noch nie …`), await e.think(`… oder doch? Irgendetwas an diesem Pfad kommt mir vertraut vor.`)), n === `kammer` && t.step === 8 && (await e.wait(.3), await e.think(`Eine alte Kammer. Die Luft ist kalt und still, als hätte hier seit Jahrhunderten niemand mehr geatmet.`), await e.think(`Die Zeichen im Boden leuchten schwach … und dort an der Wand steht etwas geschrieben.`), e.setStep(9)), n === `pruefung` && t.step === 11 && (await e.wait(.3), await e.luma(`Dies ist die erste Prüfung. Drei Tore, drei Aufgaben.`), await e.luma(`Ich darf dir nicht helfen. Nur wer sich selbst erinnert, kann das Fragment berühren.`), await e.think(`Auf dem Boden sind drei Platten mit Bildern … Und an der Wand hängt eine Tafel.`), e.setStep(12)), n === `klippen` && t.step === 16 && (e.sfx(`chapter`), await e.banner(`Abschnitt 5`, `Die Warnung`, 2.8), e.setStep(17), e.music(`fog`), e.respawnEnemies(), e.shake(.8), await e.think(`Was … was ist mit den Klippen passiert? Dieser Nebel – er ist schwarz wie die Nacht.`), await e.darkVoice(`Du hättest die Vergangenheit ruhen lassen sollen.`), await e.luma(`…!`), await e.luma(`Es hat dich gefunden. Wir müssen vorsichtig sein.`), await e.luma(`Das Vergessen ist nicht nur eine Erinnerung. Es ist etwas, das lebt.`), await e.think(`Das Dorf … Ich muss sofort zurück ins Dorf!`)), n === `dorf` && t.step === 17 && (await e.wait(.3), await e.think(`Marnhollow … Der Nebel reicht bis hierher. Und es ist so still.`), await e.luma(`Sprich mit der alten Frau, die dir den Schlüssel gegeben hat. Schnell.`), e.setStep(18)), await hn(e), await Wn(e), await Cr(e), await Jr(e), await k6Enter(e), await k7Enter(e), await k8Enter(e), await k9Enter(e);
}
async function Ni(e) {
	let t = e.save;
	t.step === 1 && t.talked.length >= wi && (await e.think(`Bren, der seine Frau nicht mehr beim Namen nennen kann … Alle wirken heute so seltsam vergesslich.`), await e.think(`Vielleicht finde ich auf dem Dorfplatz einen Hinweis. Dort kommt doch jeder vorbei.`), e.setStep(2)), t.step === 2 && Ei.every((e) => t.inspected.includes(e)) && (await e.think(`Ein Leuchtturm auf den Klippen … und ein Name, der aus dem Stein verschwunden ist.`), await e.think(`Ich frage die anderen, für wen dieser Gedenkstein errichtet wurde.`), e.setStep(3)), t.step === 3 && t.clues.length >= Ti && (await e.think(`Sie alle haben dieselbe Erinnerung verloren: den Leuchtturm – und den Menschen, der sein Licht gehütet hat.`), await e.think(`Das ist kein Zufall.`), e.pendantFlicker(), await e.voice(`… die Klippen …`), await e.think(`Die alte Wenna wohnt direkt am Fuß der Klippen. Wenn jemand etwas weiß, dann sie.`), e.setStep(4));
}
async function Pi(e, t) {
	let n = e.save;
	n.step === 1 && !n.talked.includes(t) && (n.talked.push(t), e.refreshObjective()), await Ni(e);
}
async function Fi(e, t) {
	e.save.clues.includes(t) || (e.save.clues.push(t), e.sfx(`progress`), e.refreshObjective()), await Ni(e);
}
var Ii = (e, t) => e.save.step === 3 && !e.save.clues.includes(t);
async function Li(e, t) {
	return e.save.step < 17 || !t.late ? !1 : (await e.say(t.name, t.late), !0);
}
var Ri = [
	{
		id: `bren`,
		name: `Bren`,
		map: `dorf`,
		sprite: `bren`,
		pos: () => [34, 30],
		news: (e) => e.step === 1 && !e.talked.includes(`bren`) || e.step === 3 && !e.clues.includes(`bren`),
		late: `Dieser schwarze Nebel über den Klippen … So etwas habe ich in vierzig Jahren auf See nicht gesehen.`,
		talk: async (e) => {
			if (!await Li(e, Ri[0])) {
				if (Ii(e, `bren`)) return await e.say(w, `Bren, kennst du den Gedenkstein auf dem Dorfplatz?`), await e.say(`Bren`, `Den Stein? Natürlich. Er ist für den Wächter des Lichts. Den Mann, der jeden Abend oben auf den Klippen …`), await e.say(`Bren`, `… Hm. Auf den Klippen. Da oben ist doch nichts als Ruinen.`), await e.say(`Bren`, `Aber ich schwöre dir, Junge: Mein ganzes Leben bin ich einem Licht nach Hause gesegelt. Und jetzt weiß ich nicht einmal mehr, wer es entzündet hat.`), Fi(e, `bren`);
				e.save.step >= 4 ? await e.say(`Bren`, `Die alte Wenna weiß mehr, als sie zugibt. Das war schon immer so.`) : (e.save.flags.brenTalked ? await e.say(`Bren`, `Vierzig Jahre … und ihr Name ist einfach fort. Geh nur, Junge. Ich bleib noch ein wenig hier am Wasser.`) : (await e.say(`Bren`, `Ah, ${w}. Guten Morgen.`), await e.say(`Bren`, `Weißt du … heute früh wollte ich mich von meiner Frau verabschieden, so wie jeden Morgen seit vierzig Jahren.`), await e.say(`Bren`, `Und dann wollte ich ihren Namen sagen – und da war nichts. Einfach nichts.`), await e.say(`Bren`, `Ich sehe ihr Gesicht. Ich höre ihr Lachen. Aber ihr Name … als hätte ihn jemand aus mir herausgeschnitten.`), e.save.flags.brenTalked = !0), await Pi(e, `bren`));
			}
		}
	},
	{
		id: `pim`,
		name: `Pim`,
		map: `dorf`,
		sprite: `pim`,
		wander: 1.5,
		pos: () => [29, 27],
		news: (e) => e.step === 1 && !e.talked.includes(`pim`) || e.step === 3 && !e.clues.includes(`pim`),
		late: `Opa sagt, ich soll heute nicht mehr an den Strand. Wegen dem Nebel. Und der Ring im Meer … der leuchtet jetzt ganz rot.`,
		talk: async (e) => {
			if (!await Li(e, Ri[1])) {
				if (Ii(e, `pim`)) return await e.say(`Pim`, `Der Name auf dem Stein? Den hat Opa Bren mir mal beigebracht! Ich musste ihn sogar auswendig lernen.`), await e.say(`Pim`, `Er fing an mit … mit …`), await e.say(`Pim`, `Mist! Gestern wusste ich ihn noch. Ganz bestimmt!`), Fi(e, `pim`);
				await e.say(`Pim`, `Hey, ${w}! Opa Bren sagt, früher stand oben auf den Klippen ein riesiger Leuchtturm. So hoch, dass man sein Licht bis zu den Nebelinseln sehen konnte!`), await e.say(`Pim`, `Ich glaub ja, er erfindet das. Da oben liegen doch nur alte Steine.`), await e.say(`Pim`, `Aber hast du den leuchtenden Ring draußen im Meer gesehen? Der ist seit drei Nächten da. Keiner weiß, wo er herkommt.`), await e.say(`Pim`, `Ach, und pass am Strand auf die Krabben auf. Die zwicken ganz schön!`), await Pi(e, `pim`);
			}
		}
	},
	{
		id: `sela`,
		name: `Sela`,
		map: `dorf`,
		sprite: `sela`,
		pos: () => [23, 14],
		news: (e) => e.step === 1 && !e.talked.includes(`sela`) || e.step === 3 && !e.clues.includes(`sela`) || !!e.flags.lioAsked && !e.flags.lioKnow,
		late: `Hast du den dunklen Nebel gesehen? Die Leute schließen ihre Fenster, und keiner weiß, warum.`,
		talk: async (e) => {
			if (await Li(e, Ri[2])) return;
			let t = e.save.flags;
			if (Ii(e, `sela`)) return await e.say(w, `Sela, für wen wurde der Gedenkstein auf dem Platz errichtet?`), await e.say(`Sela`, `Mein Großvater hat ihn mitgebaut, weißt du. Für den Leuchtturmwärter.`), await e.say(`Sela`, `Jeden Morgen, wenn ich meinen Stand aufbaue, lese ich seinen Namen. Jeden einzelnen Morgen, seit zwanzig Jahren.`), await e.say(`Sela`, `Und jetzt … Nein. Er ist weg.`), Fi(e, `sela`);
			t.lioAsked && !t.lioKnow ? (await e.say(w, `Sela, weißt du, wo die kleine Lio wohnt?`), await e.say(`Sela`, `Lio? Im Haus mit dem blauen Dach, gleich westlich vom Platz. Wieso – hat die Kleine sich verlaufen?`), t.lioKnow = !0) : t.selaTalked ? await e.ask(`Sela`, `Ein Fischbrötchen gefällig? Nur 5 Muscheln – das macht dich wieder munter!`, [`Ja, gern`, `Nein, danke`]) === 0 ? e.save.shells < 5 ? await e.say(`Sela`, `Da fehlen dir noch ein paar Muscheln. Am Strand und in den Büschen findest du sicher welche.`) : (e.addShells(-5), e.heal(99), e.sfx(`heart`), await e.say(`Sela`, `Lass es dir schmecken! Du siehst gleich viel frischer aus.`)) : await e.say(`Sela`, `Dann vielleicht später. Ich bin den ganzen Tag hier.`) : (t.selaTalked = !0, await e.say(`Sela`, `Frischer Fisch! Salz! Seile! … Ach, du bist es, ${w}.`), await e.say(`Sela`, `Hast du es schon gehört? Der alte Bren weiß den Namen seiner eigenen Frau nicht mehr. Dabei kennt die doch jeder! Sie heißt …`), await e.say(`Sela`, `… sie heißt …`), await e.say(`Sela`, `Ach, du weißt schon, wen ich meine.`), await Pi(e, `sela`));
		}
	},
	{
		id: `lio`,
		name: `Lio`,
		map: `dorf`,
		sprite: `lio`,
		pos: (e) => e.flags.lioHome ? [13, 16] : [19, 17],
		news: (e) => e.step === 1 && !e.talked.includes(`lio`) || !!e.flags.lioKnow && !e.flags.lioHome,
		late: `${w}! Da oben auf den Klippen war es eben ganz dunkel. Hast du denn gar keine Angst?`,
		talk: async (e) => {
			if (await Li(e, Ri[3])) return;
			let t = e.save.flags;
			t.lioHome ? e.save.step === 3 ? (await e.say(`Lio`, `Der Stein am Platz? Mama sagt, da steht der Name von einem Helden drauf.`), await e.say(`Lio`, `Aber als ich sie gefragt hab, wie er heißt, hat sie ganz lange gar nichts gesagt.`)) : await e.say(`Lio`, `Ich wohne im Haus mit dem blauen Dach! Das vergess ich nie wieder. Versprochen!`) : t.lioKnow ? (await e.say(w, `Lio, du wohnst im Haus mit dem blauen Dach – gleich da drüben!`), await e.say(`Lio`, `Das blaue Dach … mit den Blumen am Fenster! Jetzt weiß ich es wieder!`), await e.say(`Lio`, `Danke, ${w}! Hier, die hab ich heute am Strand gefunden. Für dich!`), e.addShells(5), e.sfx(`shell`), await e.system(`Du erhältst 5 Muscheln.`), t.lioHome = !0, await e.moveNpc(`lio`, [[13, 17], [13, 16]]), await Pi(e, `lio`)) : (await e.say(`Lio`, `*schnief* … ${w}? Ich … ich weiß nicht mehr, wo ich wohne.`), await e.say(`Lio`, `Ich bin nur kurz zum Brunnen gegangen, um Wasser zu holen. Und als ich mich umgedreht hab, war alles so fremd.`), t.lioAsked || (t.lioAsked = !0, await e.think(`Sela vom Marktstand kennt jeden im Dorf. Vielleicht weiß sie, wo Lio wohnt.`)), await Pi(e, `lio`));
		}
	},
	{
		id: `garrik`,
		name: `Garrik`,
		map: `dorf`,
		sprite: `garrik`,
		pos: () => [22, 9],
		news: (e) => e.step === 1 && !e.talked.includes(`garrik`) || e.step === 3 && !e.clues.includes(`garrik`),
		late: `Du bist zurück! Was ist da oben passiert? Der Nebel kam ganz plötzlich – wie eine Welle aus Schatten.`,
		talk: async (e) => {
			if (!await Li(e, Ri[4])) {
				if (Ii(e, `garrik`)) return await e.say(`Garrik`, `Der Gedenkstein? Ich stehe hier jeden Tag Wache und hab nie darüber nachgedacht.`), await e.say(`Garrik`, `Ein Leuchtturm, sagst du? Dort oben, hinter diesem Tor?`), await e.say(`Garrik`, `… Den Namen weiß ich nicht. Mein Kopf ist da leer wie ein Fass ohne Boden. Und das macht mir mehr Angst, als ich zugeben möchte.`), Fi(e, `garrik`);
				e.save.flags.gateOpen ? (await e.say(`Garrik`, `Das Tor steht offen … zum ersten Mal, seit ich denken kann.`), await e.say(`Garrik`, `Oben auf dem Pfad soll es Waldwesen geben. Klein, grün und bissig. Pass auf dich auf, ${w}.`)) : e.save.items.key ? (await e.say(`Garrik`, `Du hast einen Schlüssel für das Tor? Von der alten Wenna?`), await e.say(`Garrik`, `… Na schön. Aber sei vorsichtig da oben, hörst du?`)) : (await e.say(`Garrik`, `Halt. Das Tor zu den Klippen bleibt verschlossen. Anweisung des Dorfrats.`), await e.say(w, `Seit wann denn?`), await e.say(`Garrik`, `Seit … Jahren, schätze ich. Und warum? Hm. Das weiß ich ehrlich gesagt nicht mehr.`), await e.say(`Garrik`, `Aber Befehl ist Befehl.`), await Pi(e, `garrik`));
			}
		}
	},
	{
		id: `wenna`,
		name: `Wenna`,
		map: `dorf`,
		sprite: `wenna`,
		pos: () => [26, 11],
		news: (e) => e.step === 4 || e.step === 18 || e.step === 1 && !e.talked.includes(`wenna`),
		talk: async (e) => {
			let t = e.save;
			if (t.step === 4) return zi(e);
			if (t.step === 18) return Bi(e);
			t.step >= 19 ? await e.say(`Wenna`, `Hm? Ach, ein junger Wanderer. Setz dich ruhig, wenn du magst. Ich schaue nur ein wenig zu den Klippen hinauf.`) : t.step >= 5 ? await e.say(`Wenna`, `Geh nur. Die Klippen warten schon sehr lange auf dich.`) : (await e.say(`Wenna`, `Hm? Ach, der junge ${w}.`), await e.say(`Wenna`, `Ich sitze hier jeden Tag und schaue zu den Klippen hinauf. Frag mich nicht, warum. Alte Frauen haben ihre Gewohnheiten.`), await e.say(`Wenna`, `Komm wieder, wenn du weißt, welche Frage du mir stellen willst.`), await Pi(e, `wenna`));
		}
	},
	...mn,
	...Un,
	...Sr,
	...k6Npcs,
	...k7Npcs,
	...k8Npcs,
	...k9Npcs
];
async function zi(e) {
	await e.say(w, `Wenna … Bren, Sela, Garrik – sie alle haben den Leuchtturm vergessen. Und den Menschen, der ihn gehütet hat.`), await e.say(`Wenna`, `…`), await e.say(`Wenna`, `Du bist nicht der Erste, der diese seltsamen Dinge bemerkt.`), await e.say(`Wenna`, `Vor vielen Jahren gab es einen Ort, an dem die Erinnerungen der Menschen bewahrt wurden.`), await e.say(`Wenna`, `Doch niemand spricht mehr darüber. Vielleicht ist es besser so.`), await e.say(`Wenna`, `Dieser Anhänger an deinem Hals … Zeig ihn mir. Woher hast du ihn?`), await e.say(w, `Er lag heute Morgen vor meiner Tür. Und als ich ihn berührt habe, hörte ich eine Stimme.`), await e.say(`Wenna`, `… Dann hat es also begonnen.`), await e.say(`Wenna`, `Nimm das. Ich habe ihn lange genug für jemanden aufbewahrt, der nie zurückgekehrt ist.`), await e.giveItem(`key`, `Alter Schlüssel`, `Ein schwerer, rostiger Schlüssel. In den Griff ist ein kleiner Leuchtturm eingraviert.`), await e.say(`Wenna`, `Er öffnet das Tor zu den Klippen. Aber versprich mir eines, ${w}:`), await e.say(`Wenna`, `Nicht alles, was vergessen wurde, sollte wieder ans Licht kommen.`), e.setStep(5), e.sfx(`chapter`), await e.banner(`Abschnitt 1 abgeschlossen`, `Ein geheimnisvoller Morgen`, 3), await e.think(`Die Ruinen auf den Klippen … Dort muss ich hin. Garrik bewacht das Tor.`);
}
async function Bi(e) {
	await e.say(w, `Wenna! Ich war in den Ruinen. Dein Schlüssel hat das Tor geöffnet, und dort oben …`), await e.say(`Wenna`, `Mein … Schlüssel?`), await e.say(`Wenna`, `Verzeih, junger Mann. Kennen wir uns?`), await e.say(w, `Ich bin es doch, ${w}! Du hast mir heute Morgen erst den alten Schlüssel gegeben!`), await e.say(`Wenna`, `Ich sitze hier jeden Tag und schaue zu den Klippen hinauf. Aber dich … dich habe ich noch nie gesehen.`), await e.say(`Wenna`, `Und einen Schlüssel habe ich nie besessen. Wozu auch? Hinter dem Tor gibt es nichts.`), await e.luma(`Das Vergessen … es war schon hier. Es nimmt sich die Erinnerungen der Menschen, die dir geholfen haben.`), await e.think(`Sie hat mich vergessen. Einfach so.`), await e.system(`${w} blickt auf seinen Anhänger.`), await e.fragmentGlow(), await e.think(`Das erste Fragment … es leuchtet in meinem Anhänger. Diese Erinnerung kann mir niemand mehr nehmen.`), await e.luma(`Vier Fragmente fehlen noch. Ich spüre das nächste – tief im alten Wald, westlich des Dorfes.`), await e.luma(`Dort, wo die Stimmen einer verschwundenen Gemeinschaft noch immer flüstern.`), e.setStep(19), e.save.flags.chapter1Done = !0, await e.endChapter();
}
async function Vi(e, t) {
	e.save.inspected.includes(t) || (e.save.inspected.push(t), e.save.step === 2 && e.sfx(`confirm`), e.refreshObjective()), await Ni(e);
}
var Hi = {
	heldenhaus: `QSyYKtjAX`,
	dorf: `ONGMgIknXleD`,
	klippen: `JZLz`,
	kammer: `Ecah`,
	pruefung: `ic8`
};
function Ui(e, t) {
	return !!t && ((Hi[e] ?? pn[e] ?? Vn[e] ?? br[e] ?? qr[e] ?? k6Inter[e] ?? k7Inter[e] ?? ``) + (k8Inter[e] ?? ``) + (k9Inter[e] ?? ``)).includes(t);
}
function Wi(e, t) {
	let n = [
		...dn(e, t),
		...Bn(e, t),
		...yr(e, t),
		...Kr(e, t),
		...k6Tiles(e, t),
		...k7Tiles(e, t),
		...k8Tiles(e, t),
		...k9Tiles(e, t)
	];
	return t === `klippen` && e.flags.doorOpen && n.push([
		22,
		4,
		`z`
	]), n;
}
async function Gi(e, t, n, r) {
	let i = e.map.id;
	return di.has(i) ? vn(e, t, n, r) : fi.has(i) ? Gn(e, t, n, r) : pi.has(i) ? Tr(e, t, n, r) : mi.has(i) ? Yr(e, t, n, r) : k6Set.has(i) ? k6Interact(e, t, n, r) : k9Set.has(i) ? k9Interact(e, t, n, r) : k8Set.has(i) ? k8Interact(e, t, n, r) : k7Set.has(i) ? k7Interact(e, t, n, r) : i === `heldenhaus` ? Ki(e, t) : i === `klippen` ? Ji(e, t, n) : i === `kammer` ? Xi(e, t, n, r) : i === `pruefung` ? ta(e, t, n, r) : qi(e, t, n, r);
}
async function Ki(e, t) {
	let n = e.save;
	switch (t) {
		case `Q`:
			n.items.sword ? await e.think(`Hier hing mein Schwert. Seltsam, wie fremd die leere Wand plötzlich aussieht.`) : (await e.think(`Mein altes Schwert …`), await e.giveItem(`sword`, `Altes Schwert`, `Es liegt vertraut in der Hand – doch du weißt nicht mehr, woher du es hast.`), await e.system(`Drücke die Aktionstaste, um das Schwert zu schwingen. In Büschen verstecken sich oft Muscheln.`));
			return;
		case `S`:
			await e.think(`Ein Regal voller Bücher. Auf einem Rücken steht »Chronik von Marnhollow – Band II«.`), await e.think(`Band I fehlt. Hatte ich ihn jemals? … Ich weiß es nicht.`);
			return;
		case `y`:
		case `Y`:
			await e.think(`Mein Bett. Die Decke ist noch ganz zerwühlt von der unruhigen Nacht.`);
			return;
		case `K`:
			await e.think(`Die Glut im Ofen ist fast erloschen.`);
			return;
		case `t`:
			await e.think(`Auf dem Tisch liegt ein Zettel in meiner eigenen Handschrift: »Vergiss nicht, …«`), await e.think(`Der Rest ist leer. Was wollte ich nicht vergessen?`);
			return;
		case `j`:
			await e.think(`Ein Krug mit frischem Wasser.`);
			return;
		case `A`:
			await e.think(`Meine kleine Pflanze. Sie hält tapfer durch.`);
			return;
		case `X`:
			await e.think(`Ein Fass mit gesalzenem Fisch. Reicht noch für eine Woche.`);
			return;
	}
}
async function qi(e, t, n, r) {
	let i = e.save;
	switch (t) {
		case `O`: return await e.say(``, `Der Brunnen von Marnhollow. Über dem Wasser schwebt eine leuchtende Kugel aus Wasser – sie war schon immer da, sagen alle.`), await e.say(``, `In den Rand hat jemand Worte geritzt: »Was das Meer nimmt, bringt das Licht zurück.«`), await e.think(`Die Kerben sind alt … aber jemand hat sie erst vor kurzem nachgezogen.`), Vi(e, `brunnen`);
		case `N`: return await e.say(``, `Anschlagtafel von Marnhollow: »Dorfversammlung heute Abend. Thema: Warum vergessen wir?«`), await e.say(``, `»Gesucht: mein Hund. Er hört auf den Namen …« – Der Name ist durchgestrichen. Mehrmals.`), Vi(e, `tafel`);
		case `G`: return await e.say(``, `Ein verwitterter Gedenkstein. Die Inschrift lautet:`), await e.say(``, `»Zum Dank an ▒▒▒▒▒, der das Licht auf den Klippen hütete, damit alle heimkehren.«`), e.pendantFlicker(), await e.think(`Der Name ist nicht verwittert. Er ist einfach … fort. Als wäre er nie in den Stein gemeißelt worden.`), Vi(e, `stein`);
		case `g`:
			if (!i.items.key) {
				await e.say(``, `Ein schweres Eisentor versperrt den Pfad zu den Klippen. Es ist fest verschlossen.`);
				return;
			}
			await e.say(``, `Der alte Schlüssel gleitet ins Schloss. Mit einem tiefen Knarren schwingt das Tor auf …`), e.sfx(`door`), e.shake(.3), i.flags.gateOpen = !0, i.step < 6 && (e.sfx(`chapter`), await e.banner(`Abschnitt 2`, `Der Weg zu den Klippen`, 3), await e.think(`Dahinter liegt der alte Klippenpfad. Irgendwo dort oben müssen die Ruinen sein.`), e.setStep(6));
			return;
		case `I`:
			await e.say(``, `Westen: Der alte Wald. – Darunter, in frischer Schrift: »Seit Wochen geht niemand mehr hinein.«`), i.step >= 19 && await e.luma(`Dort im Westen liegt der Wald der verlorenen Stimmen. Der Weg ist frei – ich spüre das nächste Fragment schon.`);
			return;
		case `k`:
		case `n`:
			await e.say(``, `Ein Fischerboot. Es schaukelt sanft auf den Wellen.`);
			return;
		case `X`:
			await e.say(``, `Kisten voller Netze, Seile und Salz.`);
			return;
		case `l`:
			await e.say(``, `Eine Laterne. Abends wird sie angezündet – zumindest erinnert sich jeder daran.`);
			return;
		case `e`:
			await e.say(``, `Eine Holzbank. Hier sitzen die Alten am Abend und erzählen Geschichten.`);
			return;
		case `D`:
			n === 28 && r === 10 ? await e.say(``, `Wennas Haus. Die Tür ist verschlossen.`) : n === 13 && r === 15 ? await e.say(``, i.flags.lioHome ? `Drinnen klappert jemand mit Geschirr. Es riecht nach warmer Suppe.` : `Verschlossen. Niemand öffnet.`) : n === 32 && r === 15 ? await e.say(``, `Brens Haus. Es riecht nach Fisch und Pfeifentabak.`) : await e.say(``, `Verschlossen. Familie Thorn ist wohl auf dem Markt.`);
			return;
	}
}
async function Ji(e, t, n) {
	let r = e.save;
	switch (t) {
		case `J`:
			await e.say(``, `Eine alte Steintafel. Sie ist über und über mit fremden Symbolen bedeckt, die schwach bläulich schimmern.`), n === 8 ? (await e.say(``, `Zwischen den Zeichen ist ein Bild eingeritzt: eine Steintür – und daneben ein Fuß, der auf einen Kreis tritt.`), await e.think(`Ein Kreis im Boden … ein Schalter? Vielleicht öffnet er die Tür.`)) : n === 16 ? (await e.say(``, `Ein Bild zeigt einen einzelnen Baum, ganz am Rand der Klippe. Dahinter: Wellen.`), await e.think(`Ein Baum direkt am Meer …`)) : (await e.say(``, `Unter den Symbolen ist ein Busch abgebildet. Und unter dem Busch, halb verborgen, wieder dieser Kreis.`), await e.think(`Etwas ist unter einem Busch versteckt? Mit meinem Schwert sollte ich den freibekommen.`)), e.pendantFlicker();
			return;
		case `Z`:
			await e.say(``, `Eine schwere Steintür, über und über mit Moos bewachsen. Kein Schloss, kein Griff – nur ein eingemeißelter Kreis.`), await e.think(`Wennas Schlüssel passt hier nirgends hinein. Es muss einen anderen Weg geben.`), r.step === 6 && e.setStep(7);
			return;
		case `L`:
			await e.say(``, `Eine zerbrochene Steinsäule. Einst muss hier etwas Großes gestanden haben.`);
			return;
		case `z`:
			await e.say(``, `Die Steinplatte ist eingesunken. Der Mechanismus hat die Steintür geöffnet.`);
			return;
	}
}
var Yi = {
	"2,4": {
		id: `mem_build`,
		kind: `build`,
		text: [`Viele Hände tragen Stein um Stein.`, `Gemeinsam errichten die Menschen ein gewaltiges Bauwerk am Rand der Klippen.`]
	},
	"12,4": {
		id: `mem_light`,
		kind: `light`,
		text: [`Eine Gestalt steht auf der Spitze des Turms.`, `Sie schickt einen hellen Lichtstrahl in den Himmel – und alle unten blicken staunend hinauf.`]
	},
	"7,7": {
		id: `mem_dark`,
		kind: `dark`,
		text: [`Eine dunkle Gestalt beugt sich über die schlafenden Menschen.`, `Sie zieht leuchtende Fäden aus ihren Köpfen … ihre Erinnerungen.`]
	}
};
async function Xi(e, t, n, r) {
	let i = e.save;
	if (t === `c`) await e.say(``, `Violette Kristalle wachsen aus dem Boden. In ihrem Inneren scheinen winzige Lichter zu schweben.`);
	else if (t === `h`) await e.say(``, `Eine versiegelte Tür. Fremde Zeichen leuchten auf ihr – aber sie rührt sich nicht.`);
	else if (t === `a`) {
		let t = Yi[`${n},${r}`];
		if (!t) return;
		if (i.step < 10) {
			await e.say(``, `Ein glatter Stein auf einem Sockel. Er schimmert schwach, als würde er schlafen.`);
			return;
		}
		await e.system(`${w} legt die Hand auf den leuchtenden Stein …`), await e.vision(t.kind, t.text), i.inspected.includes(t.id) || (i.inspected.push(t.id), e.refreshObjective()), i.step === 10 && Di.every((e) => i.inspected.includes(e)) && await Zi(e);
	} else t === `E` && (i.flags.pendantLit ? await e.say(``, `»Was verloren geht, verschwindet nicht. Es wartet nur darauf, gefunden zu werden.«`) : (await e.say(``, `In die Wand sind leuchtende Schriftzeichen gemeißelt. Seltsam – du kannst sie lesen:`), await e.say(``, `»Was verloren geht, verschwindet nicht. Es wartet nur darauf, gefunden zu werden.«`), await e.think(`Ich kenne diese Schrift nicht. Und trotzdem verstehe ich jedes einzelne Wort …`), await e.system(`${w} legt seine Hand auf die Inschrift.`), await e.pendantAwaken(), await e.voice(`Du hast den ersten Schritt getan, ${w}. Erinnere dich …`), await e.think(`Mein Anhänger … er leuchtet! Zum ersten Mal, seit ich ihn gefunden habe.`), e.sfx(`chapter`), await e.banner(`Abschnitt 2 abgeschlossen`, `Der Weg zu den Klippen`, 2.6), e.setStep(10), await e.banner(`Abschnitt 3`, `Die vergessene Kammer`, 2.6), await e.think(`Die drei Steine in der Kammer … sie leuchten jetzt auch. Als hätten sie auf mich gewartet.`)));
}
async function Zi(e) {
	await e.wait(.4), await e.lumaAppear(7, 5), await e.luma(`Du kannst mich hören? Das ist unmöglich …`), await e.luma(`Die Menschen haben uns vergessen. Aber du trägst noch immer einen Teil der alten Erinnerung in dir.`), await e.say(w, `Wer bist du? Und was ist hier geschehen?`), await e.luma(`Mein Name ist Luma. Ich habe lange auf jemanden gewartet, der die Wahrheit wiederfinden kann.`), await e.luma(`Was du gesehen hast, ist wirklich geschehen. Einst bewahrten die Menschen hier ihre Erinnerungen – im Licht des großen Turms.`), await e.luma(`Doch dann kam das Vergessen. Es hat die alte Erinnerung zerrissen und in fünf Fragmente zersplittert.`), await e.luma(`Dein Anhänger kann sie wieder aufnehmen. Du musst die fünf verlorenen Erinnerungsfragmente finden.`), await e.say(w, `Fünf Fragmente … Wo soll ich anfangen?`), await e.luma(`Gleich hier. Hinter dieser Wand liegt die erste Prüfung. Folge mir!`), await e.lumaMoveTo(12, 2.2), e.sfx(`rumble`), e.shake(1), e.save.flags.trialOpen = !0, await e.wait(1.2), e.sfx(`chapter`), await e.banner(`Abschnitt 3 abgeschlossen`, `Die vergessene Kammer`, 2.4), e.setStep(11), await e.banner(`Abschnitt 4`, `Die erste Prüfung`, 2.6), e.lumaFollow();
}
var Qi = ``;
function $i() {
	return Qi;
}
function ea() {
	Qi = ``;
}
async function ta(e, t, n, r) {
	let i = e.save;
	if (t === `c`) await e.say(``, `Violette Kristalle. Ihr Licht pulsiert im Takt deines Herzens.`);
	else if (t === `i` && n === 4 && r === 13) await e.say(``, `Auf der Tafel steht: »Drei Bilder, drei Zeiten. Wecke sie in der Reihenfolge, in der sie geschahen.«`), await e.think(`Ein Bauwerk, ein Lichtstrahl, ein Auge … Wie die drei Erinnerungen in der Kammer.`);
	else if (t === `i`) await e.say(``, `»Nur ein Gewicht aus Stein öffnet das zweite Tor. Wer sich verirrt, findet Hilfe in der violetten Rune.«`);
	else if (t === `8`) {
		if (!i.flags.cleared_boss) {
			await e.say(``, `Ein leerer Sockel. Eine eisige Kälte geht von ihm aus.`);
			return;
		}
		if (i.flags.frag1) {
			await e.say(``, `Der Sockel ist leer. Das Fragment leuchtet jetzt in deinem Anhänger.`);
			return;
		}
		await na(e);
	}
}
async function na(e) {
	let t = e.save;
	t.flags.frag1 = !0, t.fragments = Math.max(t.fragments, 1), await e.giveFragment(`Erstes Erinnerungsfragment`, `Ein Splitter aus reinem Licht. Er fügt sich in deinen Anhänger, als hätte er schon immer dorthin gehört.`), await e.system(`Als ${w} das Fragment berührt, sieht er eine Erinnerung …`), await e.vision(`gate`, [], async () => {
		await e.say(`Unbekannte Frau`, `Eines Tages wird jemand zurückkehren.`), await e.say(`Unbekannte Frau`, `Jemand, der sich nicht vor der Wahrheit fürchtet.`);
	}), await e.system(`Dann verschwindet das Bild.`), await e.say(w, `Wer war diese Frau?`), await e.luma(`Ich … weiß es nicht. Auch meine Erinnerungen sind zerbrochen.`), await e.luma(`Aber das Tor, vor dem sie stand … ich glaube, ich habe es schon einmal gesehen.`), await e.luma(`Komm, lass uns gehen. Ich spüre, dass draußen etwas nicht stimmt.`), e.sfx(`chapter`), await e.banner(`Abschnitt 4 abgeschlossen`, `Die erste Prüfung`, 2.6), e.setStep(16);
}
function ra(e, t, n, r) {
	let i = e.save, a = e.map.id;
	return di.has(a) ? Cn(e, n, r) : fi.has(a) ? $n(e, t, n, r) : pi.has(a) ? Ar(e, t, n, r) : mi.has(a) ? li(e, t, n, r) : k6Set.has(a) ? k6Step(e, t, n, r) : k9Set.has(a) ? k9Step(e, t, n, r) : k8Set.has(a) ? k8Step(e, t, n, r) : k7Set.has(a) ? k7Step(e, t, n, r) : a === `klippen` ? t === `z` && !i.flags.doorOpen ? async () => {
		e.sfx(`switch`), await e.say(``, `Klick! Die Steinplatte unter deinen Füßen sinkt ein Stück in den Boden.`), i.flags.doorOpen = !0, e.sfx(`rumble`), e.shake(1.4), await e.wait(1.6), await e.think(`Dieses Grollen … es kam von der Ruine! Die Steintür!`), e.setStep(8);
	} : r >= 21 && r <= 23 && n >= 9 && n <= 11 && !i.flags.passSeen && !i.flags.cleared_pass ? async () => {
		i.flags.passSeen = !0, await e.think(`Da vorne im Pass … kleine Wesen aus Moos! Sie versperren den ganzen Weg.`), await e.think(`Sie sehen nicht so aus, als wollten sie mich durchlassen.`);
	} : r <= 9 && i.step === 6 ? async () => {
		await e.think(`Die alten Ruinen! Halb vom Moos verschluckt … und dort, eine Tür aus Stein.`), e.setStep(7);
	} : null : a === `pruefung` ? `123`.includes(t) && t && !i.flags.orderSolved && !Qi.includes(t) ? (Qi += t, e.sfx(`switch`), `123`.slice(0, Qi.length) === Qi ? Qi === `123` ? async () => {
		i.flags.orderSolved = !0, e.sfx(`secret`), await e.wait(.4), e.sfx(`rumble`), e.shake(1), await e.system(`Die Runen der drei Platten leuchten auf. Das erste Tor öffnet sich!`), await e.luma(`Zuerst bauten sie, dann leuchtete das Licht, dann kam die Dunkelheit. Du erinnerst dich gut.`), e.setStep(13);
	} : null : async () => {
		await e.wait(.25), e.sfx(`wrong`), e.shake(.3), Qi = ``, await e.system(`Die Platten springen mit einem dumpfen Klacken zurück. Die Reihenfolge war falsch.`);
	}) : t === `!` && !i.flags.blocksSolved ? async () => {
		e.resetBlocks(), e.sfx(`secret`), await e.system(`Die violette Rune leuchtet auf. Die Steinblöcke kehren an ihren Platz zurück.`);
	} : r <= 5 && i.flags.blocksSolved && !i.flags.bossAwake && !i.flags.cleared_boss ? async () => {
		i.flags.bossAwake = !0, e.sfx(`boss`), e.shake(.8), await e.luma(`Vorsicht! Ein Schattenwesen – ein Splitter des Vergessens!`), await e.think(`Es bewacht den Sockel. Ich muss es besiegen!`), e.setStep(14);
	} : null : null;
}
function ia(e) {
	let t = e.save;
	return t.flags.blocksSolved ? null : (t.flags.blocksSolved = !0, async () => {
		e.sfx(`secret`), await e.wait(.3), e.sfx(`rumble`), e.shake(1), await e.system(`Ein schweres Knirschen hallt durch den Raum. Das zweite Tor öffnet sich!`), await e.luma(`Dahinter … ich spüre etwas Kaltes. Sei vorsichtig.`);
	});
}
function aa(e, t) {
	return t && t.startsWith(`k9`) ? k9Cleared(e, t) : t && t.startsWith(`k8`) ? k8Cleared(e, t) : t && t.startsWith(`k7w`) ? k7Cleared(e, t) : t === `maze` ? wn(e, t) : t === `shadow3` ? er(e, t) : t === `shades4` ? jr(e, t) : t === `loss` ? ui(e, t) : t === `pass` ? async () => {
		await e.wait(.6), await e.think(`Sie haben sich in Licht aufgelöst … als wären sie selbst nur Erinnerungen gewesen.`), await e.think(`Der Weg ist frei.`);
	} : t === `boss` ? async () => {
		await e.wait(.8), e.sfx(`secret`), await e.luma(`Du hast es besiegt! Sieh nur – auf dem Sockel!`), await e.think(`Dort leuchtet etwas … ein Splitter aus Licht.`), e.setStep(15);
	} : null;
}
var j = (e = !1) => ({ solid: e });
var M = (e = `auto`, t = !0) => ({
	solid: t,
	base: e,
	obj: !0
});
var oa = {
	".": j(),
	f: j(),
	":": j(),
	s: j(),
	p: j(),
	P: j(),
	q: j(),
	x: j(),
	z: j(),
	"~": j(!0),
	"#": j(!0),
	H: j(!0),
	W: j(!0),
	D: j(!0),
	R: j(!0),
	U: j(!0),
	V: j(!0),
	B: j(!0),
	C: j(!0),
	Z: j(!0),
	_: j(),
	m: j(),
	d: j(),
	"=": j(!0),
	u: j(),
	v: j(),
	o: j(),
	w: j(!0),
	h: j(!0),
	1: j(),
	2: j(),
	3: j(),
	4: j(),
	5: j(!0),
	6: j(!0),
	"!": j(),
	ü: j(),
	">": j(!0),
	";": j(!0),
	ä: j(!0),
	ö: j(!0),
	õ: j(!0),
	ð: j(!0),
	$: j(!0),
	"%": j(),
	"&": j(!0),
	7: j(!0),
	"?": j(!0),
	ñ: j(),
	ø: j(!0),
	ŗ: j(),
	â: j(!0),
	Ω: j(!0),
	ů: j(),
	ŵ: j(!0),
	ħ: j(!0),
	ŧ: j(),
	Ð: j(!0),
	ŕ: j(),
	Þ: j(!0),
	Ħ: j(!0),
	Ĥ: j(!0),
	ď: j(),
	ŀ: j(!0),
	ř: j(!0),
	ŋ: j(),
	ţ: j(),
	ň: j(),
	ũ: j(),
	ș: j(),
	ĕ: j(!0),
	ɱ: j(),
	ļ: j(),
	ť: M(),
	ŏ: M(),
	ō: M(),
	ǒ: M(),
	ǎ: M(),
	ş: M(),
	Ş: M(),
	ĺ: M(),
	Ĺ: M(),
	ɯ: M(),
	ɫ: j(),
	ʘ: j(),
	ɵ: j(),
	ǰ: M(),
	ǵ: M(),
	þ: M(),
	ś: M(),
	ł: M(),
	Ł: M(),
	ŝ: M(),
	ğ: M(),
	"¶": M(),
	"©": M(),
	ý: M(),
	α: M(),
	β: M(),
	γ: M(),
	Α: M(),
	Β: M(),
	Γ: M(),
	δ: M(),
	π: M(`w`),
	0: M(),
	9: M(),
	"@": M(),
	"/": M(`~`),
	"[": M(),
	"<": M(),
	"|": M(),
	Ä: M(`=`),
	"{": M(`_`),
	"`": M(`_`),
	"}": M(`_`),
	"*": M(`u`),
	"+": M(`u`),
	"^": M(`u`),
	T: M(),
	b: M(),
	r: M(),
	F: M(`.`),
	O: M(`p`),
	N: M(`p`),
	G: M(`p`),
	M: M(`p`),
	L: M(`q`),
	g: M(`#`),
	k: M(`~`),
	n: M(`~`),
	l: M(),
	e: M(),
	X: M(),
	I: M(`.`),
	J: M(`q`),
	y: M(`_`),
	Y: M(`_`),
	t: M(`_`),
	S: M(`=`),
	Q: M(`=`),
	K: M(`=`),
	j: M(`_`),
	A: M(`_`),
	E: M(`w`),
	i: M(`w`),
	c: M(`u`),
	a: M(`u`),
	8: M(`u`)
};
function sa(e) {
	return oa[e]?.solid ?? !0;
}
function ca(e, t, n) {
	return (n * .6 + e * .18 + (t % 4 == 0 ? .5 : 0)) % 1.6 < .7;
}
var N = {
	grass: `#5dac4c`,
	grassD: `#4a9440`,
	grassL: `#7cc65f`,
	dirt: `#cfa46a`,
	dirtD: `#b48a55`,
	dirtL: `#e0bd86`,
	sand: `#ecd9a0`,
	sandD: `#d6bf84`,
	sandL: `#f7ebc4`,
	stone: `#b4ad9f`,
	stoneD: `#8f887b`,
	stoneL: `#cbc5b9`,
	water: `#2f6db4`,
	waterD: `#25589a`,
	waterL: `#5f9fe6`,
	foam: `#e6f3ff`,
	wood: `#9a6a3a`,
	woodD: `#6e4825`,
	woodL: `#b98652`,
	leaf: `#2f7d3b`,
	leafD: `#225e2c`,
	leafL: `#4aa24f`,
	rock: `#8d8f99`,
	rockD: `#62646f`,
	rockL: `#b3b5be`,
	cliff: `#8a6a4b`,
	cliffD: `#664d36`,
	cliffL: `#a8855f`,
	cq: `#7f9a58`,
	cqD: `#6b8549`,
	plaster: `#eadcbc`,
	plasterD: `#cdbb94`,
	timber: `#6b4529`,
	out: `#2a2230`,
	rune: `#7fe8ff`
};
var la = {
	ä: [
		`#5f7f36`,
		`#46612a`,
		`#7fa04a`
	],
	â: [
		`#dfe8f0`,
		`#aab8c8`,
		`#ffffff`
	],
	ř: [
		`#3a3440`,
		`#26222c`,
		`#4e4858`
	],
	R: [
		`#d0623a`,
		`#a2442a`,
		`#ec8a52`
	],
	U: [
		`#2f8fa6`,
		`#226a7d`,
		`#4fb3c6`
	],
	V: [
		`#4f8b49`,
		`#3a6b36`,
		`#6aa862`
	]
};
function P(e, t, n, r, i, a) {
	e.fillStyle = a, e.fillRect(t, n, r, i);
}
function F(e, t, n) {
	for (let [r, i, a, o] of t) P(e, r, i, a, o, n);
}
function ua(e) {
	let t = e >>> 0 || 1;
	return () => (t = Math.imul(t, 1664525) + 0x3c6ef35f >>> 0, t / 4294967296);
}
function I(e, t, n, r, i, a) {
	e.fillStyle = a;
	for (let a = 0; a < 16; a++) for (let o = 0; o < 16; o++) {
		let s = (o + .5 - t) / r, c = (a + .5 - n) / i;
		s * s + c * c <= 1 && e.fillRect(o, a, 1, 1);
	}
}
function L(e, t, n, r, i = 1, a = 1) {
	for (let o = 0; o < n; o++) P(e, Math.floor(t() * 16), Math.floor(t() * 16), i, a, r);
}
var da = [
	[
		[
			7,
			3,
			2,
			1
		],
		[
			6,
			4,
			1,
			1
		],
		[
			9,
			4,
			1,
			1
		],
		[
			5,
			5,
			1,
			1
		],
		[
			10,
			5,
			1,
			1
		],
		[
			4,
			6,
			1,
			2
		],
		[
			11,
			6,
			1,
			2
		],
		[
			5,
			8,
			1,
			1
		],
		[
			10,
			8,
			1,
			1
		],
		[
			6,
			9,
			1,
			1
		],
		[
			9,
			9,
			1,
			1
		],
		[
			7,
			10,
			2,
			1
		],
		[
			7,
			5,
			2,
			4
		],
		[
			7,
			11,
			2,
			2
		]
	],
	[
		[
			4,
			4,
			1,
			1
		],
		[
			5,
			5,
			1,
			1
		],
		[
			6,
			6,
			1,
			1
		],
		[
			7,
			7,
			2,
			1
		],
		[
			9,
			6,
			1,
			1
		],
		[
			10,
			5,
			1,
			1
		],
		[
			11,
			4,
			1,
			1
		],
		[
			4,
			8,
			1,
			1
		],
		[
			5,
			9,
			1,
			1
		],
		[
			6,
			10,
			1,
			1
		],
		[
			7,
			11,
			2,
			1
		],
		[
			9,
			10,
			1,
			1
		],
		[
			10,
			9,
			1,
			1
		],
		[
			11,
			8,
			1,
			1
		]
	],
	[
		[
			6,
			3,
			4,
			1
		],
		[
			4,
			4,
			2,
			1
		],
		[
			10,
			4,
			2,
			1
		],
		[
			3,
			5,
			1,
			6
		],
		[
			12,
			5,
			1,
			6
		],
		[
			4,
			11,
			2,
			1
		],
		[
			10,
			11,
			2,
			1
		],
		[
			6,
			12,
			4,
			1
		],
		[
			7,
			7,
			2,
			2
		],
		[
			6,
			6,
			1,
			1
		],
		[
			9,
			9,
			1,
			1
		]
	]
];
var fa = {
	1: [
		[
			5,
			9,
			6,
			2
		],
		[
			4,
			7,
			3,
			2
		],
		[
			9,
			7,
			3,
			2
		],
		[
			6,
			5,
			4,
			2
		],
		[
			7,
			3,
			2,
			2
		]
	],
	2: [
		[
			7,
			3,
			2,
			9
		],
		[
			5,
			5,
			1,
			1
		],
		[
			10,
			5,
			1,
			1
		],
		[
			4,
			8,
			1,
			1
		],
		[
			11,
			8,
			1,
			1
		],
		[
			6,
			11,
			4,
			1
		]
	],
	3: [
		[
			5,
			6,
			6,
			1
		],
		[
			4,
			7,
			1,
			2
		],
		[
			11,
			7,
			1,
			2
		],
		[
			5,
			9,
			6,
			1
		],
		[
			7,
			7,
			2,
			2
		]
	]
};
function pa(e, t) {
	P(e, 0, 0, 16, 16, `#3a3f4f`), P(e, 0, 0, 16, 1, `#4a5062`), P(e, 0, 0, 1, 16, `#4a5062`), P(e, 15, 0, 1, 16, `#2a2e3a`), P(e, 0, 15, 16, 1, `#2a2e3a`), L(e, t, 4, `#333847`);
}
function ma(e) {
	P(e, 0, 0, 16, 4, `#141624`), P(e, 0, 4, 16, 12, `#2c3348`), P(e, 0, 4, 16, 1, `#3d4660`);
	for (let t of [8, 12]) P(e, 0, t, 16, 1, `#232a3c`);
	P(e, 3, 6, 4, 1, `#4a5a7a`), P(e, 9, 10, 4, 1, `#4a5a7a`), P(e, 7, 5, 1, 10, `#232a3c`);
}
function ha(e, t, n, r, i, a) {
	let o = ua(n * 7919 + t.charCodeAt(0) * 131);
	switch (t) {
		case `.`:
		case `f`:
			if (P(e, 0, 0, 16, 16, N.grass), L(e, o, 7, N.grassD, 1, 2), L(e, o, 4, N.grassL), t === `f`) {
				let t = [
					`#fff4f0`,
					`#f6d04d`,
					`#ef8fb0`,
					`#f2a03c`
				];
				for (let n = 0; n < 3; n++) {
					let n = 2 + Math.floor(o() * 11), r = 2 + Math.floor(o() * 11), i = t[Math.floor(o() * t.length)];
					P(e, n - 1, r, 3, 1, i), P(e, n, r - 1, 1, 3, i), P(e, n, r, 1, 1, `#f0a020`);
				}
			}
			break;
		case `:`:
			P(e, 0, 0, 16, 16, N.dirt), L(e, o, 6, N.dirtD), L(e, o, 4, N.dirtL);
			break;
		case `s`:
			P(e, 0, 0, 16, 16, N.sand), L(e, o, 6, N.sandD), L(e, o, 5, N.sandL);
			break;
		case `p`: {
			P(e, 0, 0, 16, 16, N.stone);
			for (let t of [7, 15]) P(e, 0, t, 16, 1, N.stoneD);
			let t = n % 2 ? 4 : 0;
			for (let n of [7 - t, 15 - t]) P(e, (n + 16) % 16, 0, 1, 7, N.stoneD);
			for (let n of [3 + t, 11 + t]) P(e, n % 16, 8, 1, 7, N.stoneD);
			P(e, 0, 0, 16, 1, N.stoneL), P(e, 0, 8, 16, 1, N.stoneL), L(e, o, 3, N.stoneD);
			break;
		}
		case `P`:
			P(e, 0, 0, 16, 16, N.wood);
			for (let t = 3; t < 16; t += 4) P(e, 0, t, 16, 1, N.woodD);
			for (let t = 0; t < 16; t += 4) P(e, 1, t, 14, 1, N.woodL);
			P(e, 0, 0, 1, 16, N.woodD), P(e, 15, 0, 1, 16, N.woodD);
			break;
		case `q`:
		case `x`:
		case `z`:
			if (P(e, 0, 0, 16, 16, N.cq), L(e, o, 6, N.cqD, 1, 2), L(e, o, 2, `#a3a39a`), t === `x`) for (let t = 0; t < 4; t++) {
				let t = Math.floor(o() * 13), n = Math.floor(o() * 13);
				P(e, t, n, 3, 2, `#b9b3a6`), P(e, t, n + 2, 3, 1, `#7d786d`);
			}
			t === `z` && (I(e, 8, 8, 6, 6, `#4b4f57`), I(e, 8, 8, 5, 5, r & 1 ? `#6b6f76` : `#a8acb4`), I(e, 8, 8, 2.2, 2.2, r & 1 ? `#2b8fb4` : N.rune));
			break;
		case `_`:
		case `m`:
		case `d`:
			P(e, 0, 0, 16, 16, N.wood);
			for (let t = 3; t < 16; t += 4) P(e, 0, t, 16, 1, N.woodD);
			for (let t = 0; t < 16; t += 4) P(e, 0, t, 16, 1, N.woodL), P(e, (t * 5 + n * 3) % 12 + 2, t, 1, 3, N.woodD);
			if (t === `m`) {
				P(e, 0, 0, 16, 16, `#a8323e`), L(e, o, 4, `#8c2633`);
				let t = `#e0b24a`;
				r & 1 && P(e, 0, 1, 16, 1, t), r & 2 && P(e, 0, 14, 16, 1, t), r & 4 && P(e, 1, 0, 1, 16, t), r & 8 && P(e, 14, 0, 1, 16, t), P(e, 7, 7, 2, 2, t);
			}
			if (t === `d`) {
				P(e, 2, 3, 12, 11, `#5e7f45`), P(e, 3, 4, 10, 9, `#74994f`);
				for (let t = 4; t < 12; t += 2) P(e, t, 5, 1, 7, `#5e7f45`);
			}
			break;
		case `~`: {
			P(e, 0, 0, 16, 16, N.water);
			for (let t = 0; t < 3; t++) {
				let r = (t * 6 + i * 2 + n * 3) % 16, a = 2 + t * 5;
				P(e, r, a, 4, 1, N.waterL), P(e, (r + 8) % 16, a + 2, 3, 1, N.waterD);
			}
			let t = 1 + i % 2;
			r & 1 && P(e, 0, 0, 16, t + 1, N.foam), r & 2 && P(e, 0, 16 - t - 1, 16, t + 1, N.foam), r & 4 && P(e, 0, 0, t + 1, 16, N.foam), r & 8 && P(e, 16 - t - 1, 0, t + 1, 16, N.foam);
			break;
		}
		case `#`:
			P(e, 0, 0, 16, 16, N.cliff);
			for (let t of [
				4,
				8,
				12
			]) P(e, 0, t, 16, 1, N.cliffD), P(e, Math.floor(o() * 12), t + 1, 5, 1, N.cliffL);
			if (P(e, Math.floor(o() * 14), 0, 1, 16, N.cliffD), r & 1) {
				P(e, 0, 0, 16, 3, N.cq), P(e, 0, 3, 16, 1, N.cliffD);
				for (let t = 1; t < 16; t += 3) P(e, t, 3, 1, 1, N.cqD);
			}
			r & 2 && P(e, 0, 15, 16, 1, `#4b3826`);
			break;
		case `H`:
		case `W`:
		case `D`:
			if (P(e, 0, 0, 16, 16, N.plaster), L(e, o, 4, N.plasterD), P(e, 0, 0, 16, 2, N.timber), P(e, 0, 0, 1, 16, N.timber), P(e, 15, 0, 1, 16, N.timber), P(e, 0, 13, 16, 3, `#9a8f80`), P(e, 0, 13, 16, 1, `#7c7265`), t === `W`) {
				P(e, 3, 3, 10, 8, N.timber), P(e, 4, 4, 8, 6, `#8cc0e0`), P(e, 7, 4, 2, 6, N.timber), P(e, 4, 6, 8, 1, N.timber), P(e, 5, 4, 1, 2, `#d4ecf8`), P(e, 2, 11, 12, 2, N.woodD);
				for (let t = 3; t < 13; t += 3) P(e, t, 10, 2, 1, t % 2 ? `#e2364a` : `#f6d04d`);
			}
			if (t === `D`) {
				P(e, 3, 2, 10, 14, N.timber), P(e, 4, 3, 8, 13, `#5c3a1f`), P(e, 5, 2, 6, 1, `#5c3a1f`);
				for (let t = 6; t < 12; t += 2) P(e, t, 4, 1, 12, `#4a2e17`);
				P(e, 10, 9, 1, 2, `#e3a53c`);
			}
			break;
		case `R`:
		case `U`:
		case `V`:
		case `ä`:
		case `â`:
		case `ř`: {
			let [n, i, a] = la[t];
			P(e, 0, 0, 16, 16, n);
			for (let t = 0; t < 16; t += 4) {
				P(e, 0, t + 3, 16, 1, i), P(e, 0, t, 16, 1, a);
				let n = t / 4 % 2 ? 0 : 4;
				for (let r = n; r < 16; r += 8) P(e, r, t, 1, 3, i);
			}
			r & 1 && (P(e, 0, 0, 16, 3, i), P(e, 0, 1, 16, 1, a)), r & 2 && (P(e, 0, 13, 16, 3, i), P(e, 0, 15, 16, 1, N.out)), r & 4 && P(e, 0, 0, 1, 16, N.out), r & 8 && P(e, 15, 0, 1, 16, N.out);
			break;
		}
		case `B`:
			P(e, 0, 0, 16, 16, `#7b7f86`);
			for (let t of [
				4,
				9,
				14
			]) P(e, 0, t, 16, 1, `#5a5e66`);
			for (let [t, n] of [
				[0, 5],
				[5, 1],
				[10, 7]
			]) for (let r = n; r < 16; r += 8) P(e, r, t, 1, 4, `#5a5e66`);
			if (P(e, 0, 0, 16, 1, `#9a9ea6`), L(e, o, 5, `#8d9199`), r & 1) {
				P(e, 0, 0, 16, 2, `#4e8a3c`);
				for (let t = 0; t < 16; t += 3) P(e, t, 2, 1, 1 + (t * 7 + n) % 4, `#4e8a3c`);
			}
			break;
		case `C`:
			if (P(e, 0, 0, 16, 16, `#5a7a48`), L(e, o, 10, `#4a6a3a`, 2, 1), L(e, o, 6, `#79a05a`), L(e, o, 3, `#8d9199`, 2, 2), r & 1 && P(e, 0, 0, 16, 1, `#3c5a30`), r & 4 && P(e, 0, 0, 1, 16, `#3c5a30`), r & 8 && P(e, 15, 0, 1, 16, `#3c5a30`), r & 2) {
				P(e, 0, 13, 16, 3, `#6b6f76`);
				for (let t = 1; t < 16; t += 4) P(e, t, 14, 2, 2 + t % 3, `#4e8a3c`);
			}
			break;
		case `Z`:
			P(e, 0, 0, 16, 16, `#7b7f86`), P(e, 0, 0, 16, 1, `#9a9ea6`), P(e, 2, 3, 12, 13, `#4b4f57`), P(e, 4, 1, 8, 2, `#4b4f57`), r & 1 ? (P(e, 3, 3, 10, 13, `#0d0c16`), P(e, 5, 2, 6, 1, `#0d0c16`), P(e, 4, 12, 8, 1, `#2a2a38`), P(e, 4, 14, 8, 1, `#2a2a38`)) : (P(e, 3, 3, 10, 13, `#9a9ea6`), P(e, 5, 2, 6, 1, `#9a9ea6`), P(e, 3, 3, 1, 13, `#b5b9c0`), I(e, 8, 9, 3.2, 3.2, `#5a5e66`), I(e, 8, 9, 2, 2, `#9a9ea6`), P(e, 7, 8, 2, 2, N.rune), P(e, 4, 6, 1, 1, `#4e8a3c`));
			break;
		case `u`:
		case `o`:
		case `!`:
			if (pa(e, o), t === `o`) for (let t = 0; t < 4; t++) P(e, 2, 2 + t * 4, 12, 3, [
				`#4a5062`,
				`#3a3f4f`,
				`#2a2e3a`,
				`#1a1c26`
			][t]);
			t === `!` && F(e, [
				[
					4,
					4,
					8,
					1
				],
				[
					4,
					11,
					8,
					1
				],
				[
					4,
					4,
					1,
					8
				],
				[
					11,
					4,
					1,
					8
				],
				[
					7,
					6,
					2,
					4
				],
				[
					6,
					7,
					4,
					2
				]
			], [
				`#c08cff`,
				`#e0c0ff`,
				`#c08cff`
			][i]);
			break;
		case `v`: {
			pa(e, o);
			let t = r & 1, a = t ? [
				`#bff6ff`,
				`#e8fdff`,
				`#bff6ff`
			][i] : [
				`#3f8fa8`,
				`#5fb8d0`,
				`#4aa0b8`
			][i];
			F(e, da[n % 3], a), t && (P(e, 1, 1, 14, 1, N.rune), P(e, 1, 14, 14, 1, N.rune));
			break;
		}
		case `1`:
		case `2`:
		case `3`:
		case `4`:
			pa(e, o), P(e, 2, 2, 12, 12, `#23273a`), P(e, 3, 3, 10, 10, a ? `#2b5d8a` : `#5a6078`), P(e, 3, 3, 10, 1, a ? `#3f7fb0` : `#7a8098`), t === `4` ? F(e, [
				[
					5,
					5,
					6,
					1
				],
				[
					5,
					10,
					6,
					1
				],
				[
					5,
					5,
					1,
					6
				],
				[
					10,
					5,
					1,
					6
				]
			], a ? `#bff6ff` : `#9aa0b8`) : F(e, fa[t], a ? `#bff6ff` : `#c8ccd8`);
			break;
		case `w`:
			r & 1 ? ma(e) : (P(e, 0, 0, 16, 16, `#141624`), L(e, o, 5, `#1c2032`, 2, 1));
			break;
		case `h`:
			ma(e), r & 1 ? (P(e, 3, 3, 10, 13, `#05050c`), P(e, 5, 2, 6, 1, `#05050c`), P(e, 4, 14, 8, 1, `#23273a`)) : (P(e, 3, 3, 10, 13, `#3d4660`), P(e, 5, 2, 6, 1, `#3d4660`), P(e, 4, 4, 8, 11, `#2c3348`), F(e, [
				[
					7,
					6,
					2,
					1
				],
				[
					6,
					7,
					1,
					3
				],
				[
					9,
					7,
					1,
					3
				],
				[
					7,
					10,
					2,
					1
				],
				[
					7,
					12,
					2,
					2
				]
			], [
				`#5fd0e8`,
				`#7fe8ff`,
				`#5fd0e8`
			][i]));
			break;
		case `5`:
		case `6`:
			if (r & 1) pa(e, o), P(e, 0, 0, 2, 16, `#2c3348`), P(e, 14, 0, 2, 16, `#2c3348`);
			else {
				ma(e), P(e, 2, 3, 12, 13, `#1c2032`);
				for (let t = 3; t < 14; t += 3) P(e, t, 3, 2, 13, `#4a5a7a`);
				P(e, 2, 8, 12, 1, `#4a5a7a`), F(e, da[t === `5` ? 0 : 2].map(([e, t, n, r]) => [
					e,
					t + 1,
					n,
					r
				]), [
					`#5fb8d0`,
					`#7fe8ff`,
					`#5fb8d0`
				][i]);
			}
			break;
		case `ď`:
		case `ŀ`:
			if (P(e, 0, 0, 16, 16, `#4a4450`), L(e, o, 7, `#3a3540`, 2, 1), L(e, o, 4, `#5e5868`), o() < .3 && P(e, Math.floor(o() * 14), Math.floor(o() * 14), 2, 1, `#6a5a3a`), t === `ŀ`) {
				for (let t = 0; t < 10; t++) I(e, (t * 5 + i * 2) % 16 + 1, 3 + t * 7 % 11, 3, 3, t % 2 ? `#140a1e` : `#2a1440`);
				P(e, 7, 7, 1, 1, `#c08cff`);
			}
			break;
		case `ŋ`:
		case `ţ`:
			if (t === `ţ` && r & 1) {
				P(e, 0, 0, 16, 16, `#0a0612`), P(e, 1, 1, 14, 14, `#3a2a5a`), P(e, 2, 2, 12, 12, `#5a4a8a`), P(e, 2, 2, 12, 1, [
					`#c8a8ff`,
					`#e0d0ff`,
					`#c8a8ff`
				][i]);
				break;
			}
			P(e, 0, 0, 16, 16, `#06030c`);
			for (let t = 0; t < 3; t++) P(e, (n * 5 + t * 6 + i * 3) % 15, (n * 3 + t * 5) % 15, 1, 1, `#4a2a7a`);
			break;
		case `ň`:
			P(e, 0, 0, 16, 16, `#4a4060`), L(e, o, 6, `#3e3654`, 2, 2), L(e, o, 3, `#6a5a8a`), o() < .3 && P(e, Math.floor(o() * 14), Math.floor(o() * 14), 1, 1, `#e0d0ff`);
			break;
		case `ũ`:
		case `ș`:
		case `ļ`:
			if (P(e, 0, 0, 16, 16, `#1e1a2a`), P(e, 0, 0, 16, 1, `#2a2440`), P(e, 0, 0, 1, 16, `#2a2440`), P(e, 15, 0, 1, 16, `#14101e`), P(e, 0, 15, 16, 1, `#14101e`), o() < .35 && P(e, 3 + Math.floor(o() * 8), 4 + Math.floor(o() * 8), 4, 1, `#5a2a8a`), t === `ș` && F(e, [
				[
					4,
					4,
					8,
					1
				],
				[
					4,
					11,
					8,
					1
				],
				[
					4,
					4,
					1,
					8
				],
				[
					11,
					4,
					1,
					8
				],
				[
					7,
					6,
					2,
					1
				],
				[
					6,
					7,
					1,
					2
				],
				[
					9,
					7,
					1,
					2
				],
				[
					7,
					9,
					2,
					1
				]
			], [
				`#6fbf4a`,
				`#9be36a`,
				`#c8ff9a`
			][i]), t === `ļ`) for (let t = 0; t < 16; t += 4) P(e, 1, t, 14, 3, `#4a4458`), P(e, 1, t, 14, 1, `#6a6478`);
			break;
		case `ĕ`:
			ma(e), P(e, 2, 2, 12, 14, `#0a0812`), P(e, 3, 3, 10, 12, `#2a2440`), P(e, 7, 3, 2, 12, `#0a0812`), P(e, 6, 8, 4, 1, [
				`#c08cff`,
				`#e0d0ff`,
				`#c08cff`
			][i]), P(e, 7, 6, 2, 1, [
				`#c08cff`,
				`#e0d0ff`,
				`#c08cff`
			][i]);
			break;
		case `ɱ`:
			ma(e), P(e, 2, 2, 12, 14, `#3a3448`), P(e, 3, 3, 10, 13, `#0e0c18`), P(e, 4, 4, 1, 6 + i, `#4a4060`), P(e, 6, 4, 1, 3, `#2e2840`);
			break;
		case `ɫ`: {
			P(e, 0, 0, 16, 16, `#0a0c14`), L(e, o, 3, `#1a1e34`);
			let t = r & 4 ? 0 : 3, a = r & 8 ? 16 : 13, s = r & 1 ? 0 : 3, c = r & 2 ? 16 : 13;
			P(e, t, 3, a - t, 10, `rgba(127, 232, 255, 0.35)`), P(e, 3, s, 10, c - s, `rgba(127, 232, 255, 0.35)`), P(e, Math.min(t + 1, 4), 4, Math.max(a - 1, 12) - Math.min(t + 1, 4), 8, `rgba(191, 246, 255, 0.5)`), P(e, 4, Math.min(s + 1, 4), 8, Math.max(c - 1, 12) - Math.min(s + 1, 4), `rgba(191, 246, 255, 0.5)`), P(e, 7, 7, 2, 2, [
				`#9ff0ff`,
				`#bff6ff`,
				`#e8fdff`
			][i]);
			for (let t = 0; t < 2; t++) P(e, (n * 5 + t * 7 + i * 3) % 14 + 1, (n * 3 + t * 9 + i * 2) % 14 + 1, 1, 1, `#ffffff`);
			break;
		}
		case `ʘ`:
		case `ɵ`: {
			P(e, 0, 0, 16, 16, `#1e1a2a`), P(e, 0, 0, 16, 1, `#2a2440`), P(e, 0, 0, 1, 16, `#2a2440`), P(e, 15, 0, 1, 16, `#14101e`), P(e, 0, 15, 16, 1, `#14101e`);
			let n = t === `ɵ`;
			if (n || r & 1) {
				let t = n ? [
					`#ffd27a`,
					`#fff2d0`,
					`#ffe9a8`
				][i] : [
					`#b89a4a`,
					`#d8b860`,
					`#b89a4a`
				][i];
				F(e, [
					[
						5,
						3,
						6,
						1
					],
					[
						5,
						12,
						6,
						1
					],
					[
						3,
						5,
						1,
						6
					],
					[
						12,
						5,
						1,
						6
					],
					[
						4,
						4,
						1,
						1
					],
					[
						11,
						4,
						1,
						1
					],
					[
						4,
						11,
						1,
						1
					],
					[
						11,
						11,
						1,
						1
					]
				], t), F(e, [
					[
						6,
						7,
						4,
						1
					],
					[
						5,
						8,
						1,
						1
					],
					[
						10,
						8,
						1,
						1
					],
					[
						6,
						9,
						4,
						1
					],
					[
						7,
						8,
						2,
						1
					]
				], t);
			}
			break;
		}
		case `ñ`:
			P(e, 0, 0, 16, 16, `#e6eef5`), L(e, o, 6, `#c8d4e0`, 2, 1), L(e, o, 4, `#ffffff`);
			break;
		case `ø`:
			P(e, 0, 0, 16, 16, `#0a0c14`), L(e, o, 3, `#151a28`, 2, 1);
			break;
		case `ŗ`:
			P(e, 0, 0, 16, 16, `#0a0c14`), P(e, 2, 0, 12, 16, `#5e6470`), P(e, 3, 0, 10, 16, `#7a808c`);
			for (let t = 3; t < 16; t += 5) P(e, 3, t, 10, 1, `#5e6470`);
			P(e, 3, 0, 10, 2, `#e6eef5`), P(e, 2, 0, 1, 16, `#3a3e48`), P(e, 13, 0, 1, 16, `#3a3e48`);
			break;
		case `Ω`:
			P(e, 0, 0, 16, 16, `#6b6f76`);
			for (let t of [
				4,
				9,
				14
			]) P(e, 0, t, 16, 1, `#4b4f57`);
			P(e, 1, 2, 14, 14, `#2c2a26`), P(e, 2, 3, 12, 13, `#4a4436`), P(e, 7, 3, 2, 13, `#2c2a26`), F(e, [
				[
					4,
					6,
					2,
					1
				],
				[
					10,
					6,
					2,
					1
				],
				[
					4,
					10,
					2,
					2
				],
				[
					10,
					10,
					2,
					2
				],
				[
					7,
					1,
					2,
					2
				]
			], [
				`#a070ff`,
				`#c8a8ff`,
				`#a070ff`
			][i]);
			break;
		case `ů`:
		case `ŧ`:
			P(e, 0, 0, 16, 16, `#1c2234`), L(e, o, 6, `#242c42`, 2, 2), L(e, o, 3, `#2e3a5a`), o() < .25 && P(e, Math.floor(o() * 14), Math.floor(o() * 14), 1, 1, `#7fe8ff`), t === `ŧ` && (P(e, 0, 0, 16, 16, N.waterD), P(e, i * 3 % 12, 4, 4, 1, N.waterL), I(e, 8, 8, 5.5, 4.5, `#2b5d8a`), I(e, 8, 7.5, 4.8, 3.8, [
				`#7fe8ff`,
				`#9ff0ff`,
				`#bff6ff`
			][i]));
			break;
		case `ŵ`:
		case `ħ`:
			P(e, 0, 0, 16, 16, `#0f1220`), L(e, o, 6, `#171c30`, 3, 2), r & 1 && (P(e, 0, 8, 16, 8, `#2a3048`), P(e, 0, 8, 16, 1, `#3d4660`), P(e, Math.floor(o() * 10), 11, 5, 1, `#1c2234`));
			break;
		case `Ð`:
		case `Þ`: {
			ma(e), P(e, 2, 2, 12, 14, `#1c2032`), P(e, 3, 3, 10, 13, `#3a3020`), P(e, 7, 3, 2, 13, `#1c2032`);
			let t = [
				`#5fd0e8`,
				`#7fe8ff`,
				`#bff6ff`
			][i];
			I(e, 8, 9, 3.5, 3.5, `#1c2032`), F(e, [
				[
					7,
					6,
					2,
					1
				],
				[
					5,
					8,
					1,
					2
				],
				[
					10,
					8,
					1,
					2
				],
				[
					7,
					11,
					2,
					1
				],
				[
					7,
					8,
					2,
					2
				]
			], t), P(e, 4, 1, 8, 1, `#e3a53c`);
			break;
		}
		case `ŕ`:
			P(e, 0, 0, 16, 16, `#2a2436`);
			for (let t of [7, 15]) P(e, 0, t, 16, 1, `#1e1a28`);
			P(e, n % 2 ? 7 : 3, 0, 1, 7, `#1e1a28`), P(e, n % 2 ? 11 : 13, 8, 1, 7, `#1e1a28`), L(e, o, 3, `#342c44`);
			break;
		case `Ħ`:
			ma(e), P(e, 2, 3, 12, 13, `#1c2032`);
			for (let t = 3; t < 14; t += 3) P(e, t, 3, 2, 13, `#3a3060`);
			F(e, da[n % 3].map(([e, t, n, r]) => [
				e,
				t + 1,
				n,
				r
			]), [
				`#a070ff`,
				`#c8a8ff`,
				`#a070ff`
			][i]);
			break;
		case `Ĥ`:
			ma(e), r & 1 && F(e, [
				[
					7,
					6,
					2,
					1
				],
				[
					6,
					7,
					1,
					2
				],
				[
					9,
					7,
					1,
					2
				],
				[
					7,
					9,
					2,
					4
				]
			], `#9be36a`);
			break;
		case `ü`:
		case `>`:
		case `;`:
			if (P(e, 0, 0, 16, 16, `#3c7038`), L(e, o, 7, `#305e2e`, 1, 2), L(e, o, 4, `#4e8846`), o() < .3 && P(e, Math.floor(o() * 14), Math.floor(o() * 14), 1, 1, `#9fe8c0`), t === `>` && !(r & 1)) {
				for (let t = 1; t < 16; t += 4) P(e, t, 0, 2, 16, `#2a4a22`);
				P(e, 0, 5, 16, 2, `#2a4a22`), P(e, 0, 11, 16, 2, `#2a4a22`), F(e, da[2].map(([e, t, n, r]) => [
					e,
					t,
					n,
					r
				]), [
					`#ff9a3c`,
					`#ffc070`,
					`#ff9a3c`
				][i]);
			}
			if (t === `;` && !(r & 1)) {
				for (let t = 0; t < 9; t++) {
					let n = (t * 5 + i) % 15;
					P(e, n, 2 + t * 3 % 10, 2, 6, `#140a1e`), P(e, n, 1 + t * 3 % 10, 1, 1, `#7a4fc0`);
				}
				P(e, 6, 7, 1, 1, `#ff5ad0`), P(e, 9, 7, 1, 1, `#ff5ad0`);
			}
			break;
		case `ö`:
		case `õ`:
		case `ð`:
			P(e, 0, 0, 16, 16, `#5a3f2a`);
			for (let t = 3; t < 16; t += 4) P(e, t, 0, 1, 13, `#3e2a1c`);
			P(e, 0, 0, 16, 1, `#3e2a1c`), P(e, 0, 13, 16, 3, `#55585a`), P(e, 0, 13, 16, 1, `#3f4244`), t === `õ` && (P(e, 4, 3, 8, 7, `#2a1c12`), P(e, 5, 4, 6, 5, [
				`#ffb060`,
				`#ffc27a`,
				`#ffa850`
			][i]), P(e, 7, 4, 2, 5, `#2a1c12`)), t === `ð` && (P(e, 4, 2, 8, 14, `#2a1c12`), P(e, 5, 3, 6, 13, `#4a3020`), P(e, 9, 9, 1, 2, `#c8a050`));
			break;
		case `$`:
			if (P(e, 0, 0, 16, 16, N.dirt), L(e, o, 5, N.dirtD), r & 1) {
				P(e, 2, 2, 12, 12, `#0d0c16`);
				for (let t = 4; t < 14; t += 3) P(e, 5, t, 6, 1, `#6e4825`);
				P(e, 4, 3, 1, 11, `#6e4825`), P(e, 11, 3, 1, 11, `#6e4825`);
			} else {
				P(e, 2, 2, 12, 12, `#4a2e17`);
				for (let t = 3; t < 14; t += 3) P(e, 3, t, 10, 2, N.wood);
				I(e, 8, 8, 2.5, 2.5, `#5d6577`), I(e, 8, 8, 1.4, 1.4, `#4a2e17`);
			}
			break;
		case `%`:
			if (pa(e, o), r & 1) {
				for (let [t, n] of [
					[2, 11],
					[6, 14],
					[10, 12],
					[13, 9]
				]) P(e, t, 15 - n, 3, n, `#5a3a22`), P(e, t + 1, 15 - n - 2, 1, 2, `#7a5236`), P(e, t, 15 - n, 1, n, `#7a5236`);
				P(e, 0, 14, 16, 2, `#3a2416`);
			} else for (let t = 1; t < 16; t += 4) P(e, t, 11, 3, 3, `#3a2416`), P(e, t + 1, 10, 1, 1, `#5a3a22`);
			break;
		case `&`:
			ma(e), F(e, [
				[
					6,
					5,
					1,
					3
				],
				[
					7,
					8,
					1,
					2
				],
				[
					8,
					10,
					1,
					3
				],
				[
					5,
					7,
					1,
					1
				],
				[
					9,
					9,
					2,
					1
				],
				[
					10,
					12,
					1,
					2
				]
			], `#0d0f18`), P(e, 7, 5, 1, 2, `#4a5a7a`);
			break;
		case `7`:
			if (r & 1) pa(e, o), P(e, 0, 0, 2, 16, `#2c3348`), P(e, 14, 0, 2, 16, `#2c3348`);
			else {
				ma(e), P(e, 2, 3, 12, 13, `#1c2032`);
				for (let [t, n] of [
					[4, 9],
					[7, 12],
					[10, 7]
				]) P(e, t, 15 - n, 2, n, [
					`#5fb8d0`,
					`#7fe8ff`,
					`#5fb8d0`
				][i]);
			}
			break;
		case `?`:
			ma(e), r & 1 && (P(e, 3, 3, 10, 13, `#05050c`), P(e, 5, 2, 6, 1, `#05050c`), F(e, [
				[
					7,
					5,
					2,
					1
				],
				[
					6,
					6,
					1,
					2
				],
				[
					9,
					6,
					1,
					2
				],
				[
					7,
					8,
					2,
					1
				],
				[
					7,
					9,
					2,
					4
				]
			], [
				`#9be36a`,
				`#c8ff9a`,
				`#9be36a`
			][i]), P(e, 3, 3, 1, 13, `#e3a53c`), P(e, 12, 3, 1, 13, `#e3a53c`));
			break;
		case `=`:
			if (r & 1) {
				P(e, 0, 0, 16, 4, `#3b2a20`), P(e, 0, 4, 16, 7, `#d8c4a0`), L(e, o, 3, `#c4ad86`), P(e, 0, 4, 16, 1, `#b39a72`), P(e, 0, 11, 16, 5, `#8a5a34`), P(e, 0, 11, 16, 1, `#a87447`);
				for (let t = 3; t < 16; t += 5) P(e, t, 12, 1, 4, `#6e4627`);
			} else P(e, 0, 0, 16, 16, `#3b2a20`), L(e, o, 6, `#46332a`, 2, 1);
			break;
		default: P(e, 0, 0, 16, 16, `#ff00ff`);
	}
}
function ga(e, t, n, r, i) {
	let a = ua(n * 104729 + t.charCodeAt(0));
	switch (t) {
		case `T`:
			P(e, 6, 11, 4, 5, N.woodD), P(e, 7, 11, 1, 4, N.wood), I(e, 8, 7, 7.5, 7, `#1c4a24`), I(e, 8, 7, 6.6, 6.2, N.leaf), I(e, 9, 8.5, 5, 4.5, N.leafD), I(e, 7.5, 6.5, 5, 4.6, N.leaf), I(e, 6, 5, 2.6, 2.2, N.leafL), L(e, a, 3, N.leafD);
			break;
		case `b`:
			I(e, 8, 9, 7, 6, `#1f5a28`), I(e, 8, 9, 6.2, 5.3, `#3f9445`), I(e, 6, 7.5, 2.5, 2, `#5cb25a`), I(e, 11, 8, 1.6, 1.4, `#5cb25a`);
			break;
		case `r`:
			I(e, 8, 9.5, 7, 5.5, N.out), I(e, 8, 9.5, 6.2, 4.8, N.rock), I(e, 8.5, 11, 5, 3, N.rockD), I(e, 6, 7.5, 2.6, 1.6, N.rockL);
			break;
		case `F`:
			P(e, 6, 3, 4, 12, N.woodD), P(e, 7, 3, 2, 11, N.woodL), r & 8 && F(e, [[
				9,
				5,
				7,
				2
			], [
				9,
				10,
				7,
				2
			]], N.woodD), r & 4 && F(e, [[
				0,
				5,
				7,
				2
			], [
				0,
				10,
				7,
				2
			]], N.woodD), r & 1 && P(e, 7, 0, 2, 4, N.woodD), r & 2 && P(e, 7, 14, 2, 2, N.woodD);
			break;
		case `O`: break;
		case `N`:
			P(e, 3, 9, 2, 7, N.woodD), P(e, 11, 9, 2, 7, N.woodD), P(e, 1, 1, 14, 10, N.woodD), P(e, 2, 2, 12, 8, N.woodL), P(e, 3, 3, 4, 5, `#f3ecd8`), P(e, 9, 3, 4, 6, `#efe3c0`), F(e, [
				[
					4,
					4,
					2,
					1
				],
				[
					4,
					6,
					2,
					1
				],
				[
					10,
					5,
					2,
					1
				],
				[
					10,
					7,
					2,
					1
				]
			], `#8a8070`), P(e, 5, 3, 1, 1, `#e2364a`);
			break;
		case `G`:
			P(e, 1, 13, 14, 3, N.stoneD), P(e, 3, 2, 10, 12, `#5d616a`), P(e, 4, 1, 8, 1, `#5d616a`), P(e, 4, 2, 8, 11, `#9ea2a8`), P(e, 5, 1, 6, 1, `#9ea2a8`), P(e, 4, 2, 1, 11, `#b9bdc3`);
			for (let t of [
				4,
				6,
				8,
				10
			]) P(e, 6, t, 4, 1, `#6f737b`);
			P(e, 7, 6, 2, 1, `#2b2d33`), P(e, 10, 11, 2, 1, `#6f9a4a`);
			break;
		case `M`: {
			let t = [
				`#e8742f`,
				`#f2c23c`,
				`#2fa3a8`,
				`#f2c23c`
			];
			for (let n = 0; n < 16; n += 2) P(e, n, 0, 2, 6, t[n / 2 % 4]);
			P(e, 0, 0, 16, 1, `#a2442a`);
			for (let n = 0; n < 16; n += 4) P(e, n, 6, 2, 1, t[n / 2 % 4]);
			P(e, 0, 8, 16, 8, N.woodD), P(e, 0, 8, 16, 2, N.woodL), P(e, 2, 7, 4, 2, `#a9c3cf`), P(e, 9, 7, 3, 2, `#e8e2d0`), P(e, 13, 7, 2, 2, `#e0a43a`);
			break;
		}
		case `L`:
			P(e, 3, 13, 10, 3, `#7d786d`), P(e, 4, 3, 8, 11, `#c2bcae`), P(e, 10, 3, 2, 11, `#8f897c`), P(e, 7, 2, 3, 1, `#c2bcae`), P(e, 8, 1, 2, 1, `#c2bcae`);
			for (let t of [6, 10]) P(e, 4, t, 8, 1, `#8f897c`);
			P(e, 5, 11, 2, 1, `#6f9a4a`);
			break;
		case `g`:
			if (P(e, 1, 2, 14, 14, `#2a2a33`), r & 1) {
				P(e, 3, 3, 10, 13, N.dirt), P(e, 1, 2, 2, 14, `#5b5d6b`), P(e, 13, 2, 2, 14, `#5b5d6b`);
				break;
			}
			for (let t = 3; t < 14; t += 3) P(e, t, 2, 1, 14, `#6b6e7d`);
			P(e, 1, 5, 14, 1, `#4a4c58`), P(e, 1, 11, 14, 1, `#4a4c58`), P(e, 6, 7, 4, 4, `#d9a73a`), P(e, 7, 8, 2, 2, `#5c3a1f`);
			break;
		case `k`:
		case `n`:
			P(e, 0, 4, 16, 9, `#4a2e17`), P(e, 0, 5, 16, 7, N.wood), P(e, 0, 7, 16, 3, N.woodL), t === `k` ? (P(e, 0, 4, 3, 2, N.water), P(e, 0, 11, 3, 2, N.water)) : (P(e, 13, 4, 3, 2, N.water), P(e, 13, 11, 3, 2, N.water), P(e, 4, 6, 2, 5, N.woodD));
			break;
		case `l`:
			P(e, 6, 14, 4, 2, `#2d2b33`), P(e, 7, 5, 2, 10, `#3d3a44`), P(e, 4, 0, 8, 6, `#2d2b33`), P(e, 5, 1, 6, 4, `#ffd877`);
			break;
		case `e`:
			P(e, 1, 3, 14, 2, N.woodD), P(e, 1, 7, 14, 4, N.woodD), P(e, 1, 7, 14, 3, N.woodL), P(e, 2, 11, 2, 4, N.woodD), P(e, 12, 11, 2, 4, N.woodD);
			break;
		case `X`:
			P(e, 2, 3, 12, 12, N.woodD), P(e, 3, 4, 10, 10, N.wood), P(e, 3, 4, 10, 1, N.woodL);
			for (let t = 0; t < 10; t++) P(e, 3 + t, 4 + t, 1, 1, N.woodD);
			break;
		case `I`:
			P(e, 7, 8, 2, 8, N.woodD), P(e, 2, 2, 12, 7, N.woodD), P(e, 3, 3, 10, 5, N.woodL), P(e, 4, 4, 7, 1, N.woodD), P(e, 4, 6, 5, 1, N.woodD);
			break;
		case `J`:
			P(e, 2, 13, 12, 3, `#5a5e66`), P(e, 3, 1, 10, 13, `#4b4f57`), P(e, 4, 1, 8, 12, `#8d9199`), P(e, 4, 1, 1, 12, `#a8acb4`), F(e, [
				[
					6,
					3,
					1,
					3
				],
				[
					7,
					3,
					2,
					1
				],
				[
					10,
					3,
					1,
					2
				],
				[
					6,
					7,
					3,
					1
				],
				[
					8,
					8,
					1,
					2
				],
				[
					10,
					7,
					1,
					1
				],
				[
					6,
					10,
					1,
					1
				],
				[
					8,
					11,
					3,
					1
				]
			], [
				`#5fd0e8`,
				`#7fe8ff`,
				`#5fd0e8`
			][i]);
			break;
		case `y`:
			P(e, 1, 1, 14, 15, N.woodD), P(e, 2, 2, 12, 14, `#efe9dc`), P(e, 3, 3, 10, 5, `#ffffff`), P(e, 2, 10, 12, 6, `#2f8a8e`), P(e, 2, 10, 12, 1, `#55b8b3`);
			break;
		case `Y`:
			P(e, 1, 0, 14, 16, N.woodD), P(e, 2, 0, 12, 13, `#2f8a8e`), P(e, 4, 6, 6, 1, `#55b8b3`), P(e, 1, 13, 14, 3, N.wood);
			break;
		case `t`: {
			let t = !(r & 1), n = !(r & 2);
			P(e, 1, t ? 2 : 0, 14, n ? t ? 10 : 12 : t ? 14 : 16, N.woodD), P(e, 2, t ? 3 : 0, 12, n ? t ? 8 : 11 : t ? 13 : 16, N.woodL), n && F(e, [[
				2,
				12,
				2,
				3
			], [
				12,
				12,
				2,
				3
			]], N.woodD), t ? I(e, 8, 8, 3.5, 2.8, `#f3f0e8`) : (P(e, 5, 3, 6, 5, `#f3ecd8`), P(e, 6, 4, 4, 1, `#8a8070`));
			break;
		}
		case `S`: {
			P(e, 1, 1, 14, 15, N.woodD), P(e, 2, 2, 12, 13, `#4a2e17`);
			let t = [
				`#b8344a`,
				`#3f78c8`,
				`#5c9a4a`,
				`#e3a53c`,
				`#7a4f9a`
			];
			for (let n of [2, 8]) {
				let r = 2;
				for (; r < 13;) {
					let i = 1 + Math.floor(a() * 2), o = 4 + Math.floor(a() * 2);
					P(e, r, n + 6 - o, i, o, t[Math.floor(a() * t.length)]), r += i + +(a() < .2);
				}
				P(e, 1, n + 6, 14, 1, N.wood);
			}
			break;
		}
		case `Q`:
			P(e, 2, 8, 2, 3, N.woodD), P(e, 12, 8, 2, 3, N.woodD), r & 1 || (P(e, 1, 6, 10, 2, `#e8edf5`), P(e, 1, 7, 10, 1, `#9aa3b5`), P(e, 11, 4, 1, 6, `#e3a53c`), P(e, 12, 6, 3, 2, `#7a4a26`));
			break;
		case `K`: {
			P(e, 1, 2, 14, 14, `#6f6a66`), P(e, 2, 3, 12, 12, `#8d8782`), P(e, 4, 7, 8, 9, `#2a1d18`);
			let t = i % 2;
			P(e, 5, 12 - t, 6, 4 + t, `#d9541e`), P(e, 6, 13 - t, 4, 3 + t, `#ff9a2e`), P(e, 7, 14, 2, 2, `#ffe07a`);
			break;
		}
		case `j`:
			I(e, 8, 10, 5, 5, N.out), I(e, 8, 10, 4.3, 4.3, `#b5653e`), P(e, 5, 4, 6, 2, N.out), P(e, 6, 8, 2, 2, `#d88a5e`);
			break;
		case `A`:
			P(e, 5, 10, 6, 6, `#b5653e`), P(e, 4, 10, 8, 2, `#c8754a`), I(e, 8, 6, 5, 4.5, N.leafD), I(e, 7, 5, 3.5, 3, N.leafL);
			break;
		case `E`: {
			P(e, 1, 4, 14, 11, `#1c2234`), P(e, 1, 4, 14, 1, `#4a5a7a`);
			let t = [
				`#7fe8ff`,
				`#bff6ff`,
				`#9ff0ff`
			][i];
			for (let n of [
				6,
				9,
				12
			]) for (let r = 3; r < 13; r += 3) P(e, r, n, 2, 1, t);
			break;
		}
		case `i`:
			P(e, 3, 5, 10, 9, `#4a5062`), P(e, 4, 6, 8, 7, `#8d9199`), F(e, [
				[
					5,
					7,
					3,
					1
				],
				[
					9,
					7,
					2,
					1
				],
				[
					5,
					9,
					6,
					1
				],
				[
					5,
					11,
					2,
					1
				],
				[
					8,
					11,
					3,
					1
				]
			], [
				`#5fd0e8`,
				`#7fe8ff`,
				`#5fd0e8`
			][i]);
			break;
		case `c`:
			for (let [t, n, r, i] of [
				[
					3,
					7,
					3,
					8
				],
				[
					6,
					3,
					4,
					12
				],
				[
					10,
					6,
					3,
					9
				]
			]) P(e, t, n + 1, r, i - 1, `#7a4fc0`), P(e, t + 1, n, r - 2 || 1, 1, `#b48cf0`), P(e, t, n + 1, 1, i - 1, `#c8a8ff`), P(e, t + r - 1, n + 2, 1, i - 2, `#5a3590`);
			P(e, 7, 4, 1, 3, `#f0e6ff`);
			break;
		case `a`:
			P(e, 2, 12, 12, 4, `#23273a`), P(e, 3, 11, 10, 2, `#4a5062`), I(e, 8, 7, 4.5, 5, `#2b8fb4`), I(e, 8, 7, 3.6, 4.2, [
				`#5fd0e8`,
				`#7fe8ff`,
				`#9ff0ff`
			][i]), P(e, 6, 4, 2, 2, `#e8fdff`);
			break;
		case `ť`:
			P(e, 7, 4, 2, 12, `#2a2026`), P(e, 6, 13, 4, 3, `#2a2026`), e.fillStyle = `#2a2026`;
			for (let [t, n, r] of [
				[
					3,
					3,
					4
				],
				[
					9,
					5,
					5
				],
				[
					4,
					7,
					3
				],
				[
					10,
					2,
					3
				],
				[
					2,
					1,
					2
				],
				[
					12,
					4,
					2
				]
			]) e.fillRect(t, n, r, 1);
			P(e, 3, 2, 1, 2, `#2a2026`), P(e, 12, 2, 1, 3, `#2a2026`);
			break;
		case `ŏ`:
		case `ō`: {
			for (let t = 0; t < 8; t++) {
				let n = t / 8 * Math.PI * 2;
				P(e, Math.round(7 + Math.cos(n) * 5.5), Math.round(8 + Math.sin(n) * 4.5), 3, 2, t % 2 ? `#5e5868` : `#3a3540`);
			}
			let n = t === `ŏ`;
			I(e, 8, 9, 4, 3, n ? `#140a1e` : `#2b8fb4`), I(e, 8, 9, 2.5, 1.8, n ? [
				`#4a1a6a`,
				`#6a2a8a`,
				`#4a1a6a`
			][i] : [
				`#7fe8ff`,
				`#bff6ff`,
				`#9ff0ff`
			][i]), n ? (P(e, 6 + i, 2, 2, 3, `rgba(60, 20, 90, 0.8)`), P(e, 9 - i, 0, 2, 3, `rgba(40, 10, 70, 0.7)`)) : P(e, 7, 3 + i, 1, 2, `#e8fdff`);
			break;
		}
		case `ǒ`: {
			let t = +(i === 1);
			P(e, 3, 3 - t, 10, 9, `#e3a53c`), P(e, 4, 4 - t, 8, 7, `#2a2440`), P(e, 5, 5 - t, 6, 5, [
				`#8a7ab8`,
				`#a898d0`,
				`#c0b0e8`
			][i]), P(e, 6, 13, 4, 1, `rgba(20, 16, 30, 0.5)`);
			break;
		}
		case `ǎ`:
			P(e, 1, 7, 14, 9, `#2a2440`), P(e, 2, 6, 12, 8, `#4a4060`), P(e, 2, 6, 12, 1, `#6a5a8a`);
			for (let t of [
				3,
				5,
				7,
				9,
				11
			]) P(e, t, 9, 2, 2, `#1e1a2a`);
			break;
		case `ş`:
		case `Ş`: {
			let n = t === `Ş`;
			P(e, 3, 12, 10, 4, `#2a2440`), I(e, 8, 8, 5.5, 5.5, n ? `#2a2440` : `#3a2a5a`), n ? (P(e, 4, 7, 3, 1, `#5a4a8a`), P(e, 9, 9, 3, 1, `#5a4a8a`)) : F(e, [
				[
					7,
					4,
					2,
					8
				],
				[
					4,
					7,
					8,
					2
				],
				[
					5,
					5,
					1,
					1
				],
				[
					10,
					5,
					1,
					1
				],
				[
					5,
					10,
					1,
					1
				],
				[
					10,
					10,
					1,
					1
				]
			], [
				`#c08cff`,
				`#e0d0ff`,
				`#ff9ad8`
			][i]);
			break;
		}
		case `ĺ`:
		case `Ĺ`:
			P(e, 4, 11, 8, 5, `#3a3448`), P(e, 5, 10, 6, 2, `#5a5468`), e.strokeStyle = `#8a8070`, e.lineWidth = 2, e.beginPath(), e.moveTo(8, 11), e.lineTo(t === `ĺ` ? 4 : 12, 3), e.stroke(), P(e, t === `ĺ` ? 2 : 11, 2, 3, 3, `#b8344a`);
			break;
		case `ɯ`:
			P(e, 0, 0, 16, 16, `#14101e`), P(e, 0, 0, 16, 1, `#2a2440`);
			break;
		case `ǰ`:
		case `ǵ`: {
			P(e, 2, 11, 12, 5, `#2a2440`), P(e, 3, 10, 10, 2, `#4a4060`), P(e, 3, 10, 10, 1, `#6a5a8a`), P(e, 5, 6, 6, 4, `#3a3450`);
			let n = t === `ǰ`, r = n ? [
				`#ffd27a`,
				`#fff2d0`,
				`#ffe9a8`
			][i] : [
				`#7fb0ff`,
				`#a8d0ff`,
				`#c8e4ff`
			][i];
			I(e, 8, 4 - (i === 1), 3, 3, r), n ? F(e, [
				[
					8,
					0,
					1,
					1
				],
				[
					3,
					4,
					1,
					1
				],
				[
					13,
					4,
					1,
					1
				]
			], `#fff2d0`) : (P(e, 7, 3, 1, 3, `#2a3a6a`), P(e, 9, 3, 1, 3, `#2a3a6a`));
			break;
		}
		case `þ`:
			P(e, 7, 12, 2, 4, `#4a2e17`);
			for (let [t, n] of [
				[1, 4],
				[4, 8],
				[7, 12],
				[10, 14]
			]) P(e, 8 - n / 2, t, n, 3, `#1f4a32`), P(e, 8 - n / 2, t, n, 1, `#eef4fa`);
			P(e, 7, 0, 2, 1, `#eef4fa`);
			break;
		case `ś`:
			P(e, 4, 11, 8, 5, `#3a3e48`), P(e, 2, 8, 12, 4, `#6a7088`), P(e, 3, 8, 10, 1, `#8a90a8`), P(e, 4, 9, 8, 2, `#1c2032`), F(e, [
				[
					7,
					4,
					2,
					1
				],
				[
					6,
					5,
					1,
					2
				],
				[
					9,
					5,
					1,
					2
				],
				[
					7,
					7,
					2,
					2
				]
			], [
				`#6fbf4a`,
				`#9be36a`,
				`#c8ff9a`
			][i]);
			break;
		case `ł`:
		case `Ł`: {
			let n = t === `Ł`;
			P(e, 4, 13, 8, 3, `#23273a`);
			let r = n ? [
				`#bff6ff`,
				`#e8fdff`,
				`#9ff0ff`
			][i] : `#3a4a6a`, a = n ? `#5fd0e8` : `#26304a`;
			for (let [t, n, i, o] of [
				[
					6,
					2,
					4,
					12
				],
				[
					3,
					6,
					3,
					8
				],
				[
					10,
					5,
					3,
					9
				]
			]) P(e, t, n, i, o, a), P(e, t, n, 1, o, r), P(e, t + 1, n - 1, Math.max(1, i - 2), 1, r);
			break;
		}
		case `ŝ`:
		case `ğ`: {
			P(e, 0, 0, 16, 16, `#3a2414`), P(e, 1, 1, 14, 14, `#24160c`);
			let n = [
				`#7a2a3a`,
				`#2a4a7a`,
				`#3a6a3a`,
				`#8a6a2a`,
				`#5a3a7a`
			];
			for (let t of [1, 8]) {
				let r = 1;
				for (; r < 14;) {
					let i = 1 + Math.floor(a() * 2), o = 5 + Math.floor(a() * 2);
					P(e, r, t + 7 - o, i, o, n[Math.floor(a() * n.length)]), r += i + +(a() < .25);
				}
				P(e, 0, t + 6, 16, 1, `#5a3a22`);
			}
			t === `ğ` && P(e, 7, 2, 2, 5, `#5fd0e8`);
			break;
		}
		case `¶`:
			P(e, 3, 5, 10, 8, `#c8bca0`), P(e, 4, 4, 9, 8, `#efe3c0`);
			for (let t of [
				6,
				8,
				10
			]) P(e, 5, t, 6, 1, `#8a8070`);
			i && P(e, 12, 3, 1, 1, `#ffffff`);
			break;
		case `©`: {
			P(e, 3, 11, 10, 5, `#3a3e48`), P(e, 4, 10, 8, 2, `#6a7088`);
			let t = [
				`#7fe8ff`,
				`#bff6ff`,
				`#9ff0ff`
			][i];
			I(e, 8, 5, 5, 4.5, `#1c2032`), I(e, 8, 5, 4, 3.5, t), I(e, 8, 5, 2.4, 2, `#1c2032`), P(e, 7, 4, 2, 2, `#e8fdff`);
			break;
		}
		case `ý`:
			P(e, 2, 9, 5, 5, `#5a5e66`), P(e, 8, 10, 6, 4, `#4a4e56`), P(e, 5, 6, 5, 4, `#6e4825`), P(e, 3, 12, 3, 2, `#7a2a3a`), P(e, 10, 8, 3, 2, `#2a4a7a`);
			break;
		case `α`:
		case `β`:
		case `γ`: {
			let n = {
				α: [`#2b5d8a`, `#5fb0f0`],
				β: [`#2f6a2a`, `#7fd06a`],
				γ: [`#5a5a66`, `#b0b4c0`]
			}[t];
			P(e, 4, 12, 8, 3, `#23273a`), I(e, 8, 8, 4.5, 4.5, n[0]), I(e, 7.5, 7.5, 3.3, 3.3, n[1]), i && P(e, 6, 6, 1, 1, `#ffffff`);
			break;
		}
		case `Α`:
		case `Β`:
		case `Γ`:
		case `δ`:
			P(e, 2, 9, 12, 7, `#3a3e48`), P(e, 3, 8, 10, 2, `#6a7088`), I(e, 8, 9, 3.5, 2, `#1c2032`), t === `δ` ? I(e, 8, 6, 3.5, 3.5, [
				`#a070ff`,
				`#c8a8ff`,
				`#e0d0ff`
			][i]) : F(e, {
				Α: [
					[
						4,
						13,
						2,
						1
					],
					[
						6,
						12,
						2,
						1
					],
					[
						8,
						13,
						2,
						1
					],
					[
						10,
						12,
						2,
						1
					]
				],
				Β: [
					[
						7,
						11,
						2,
						4
					],
					[
						5,
						12,
						6,
						1
					],
					[
						6,
						11,
						4,
						1
					]
				],
				Γ: [
					[
						7,
						11,
						2,
						1
					],
					[
						6,
						12,
						4,
						1
					],
					[
						5,
						13,
						6,
						1
					],
					[
						4,
						14,
						8,
						1
					]
				]
			}[t], `#9aa0b8`);
			break;
		case `π`:
			P(e, 2, 3, 12, 12, `#6e4825`), P(e, 3, 4, 10, 10, `#1c2234`), r === 0 ? (P(e, 7, 6, 2, 2, `#e8dcc0`), P(e, 6, 8, 4, 5, `#e8dcc0`), P(e, 3, 4, 1, 10, `#7fe8ff`), P(e, 12, 4, 1, 10, `#7fe8ff`)) : r === 1 ? (P(e, 7, 8, 2, 2, `#f2c49c`), P(e, 6, 10, 4, 3, `#2a8088`), P(e, 7, 11, 2, 1, `#e3a53c`), P(e, 5, 5, 6, 1, `#d94a5c`)) : (P(e, 4, 6, 8, 8, `#4a4436`), P(e, 7, 6, 2, 8, `#2c2a26`), P(e, 5, 9, 6, 1, `#a070ff`));
			break;
		case `0`:
			e.fillStyle = `#8a7656`, e.beginPath(), e.moveTo(8, 1), e.lineTo(15, 14), e.lineTo(1, 14), e.fill(), e.fillStyle = `#b8a07a`, e.beginPath(), e.moveTo(8, 2), e.lineTo(14, 13), e.lineTo(8, 13), e.fill(), e.fillStyle = `#1b1410`, e.beginPath(), e.moveTo(8, 6), e.lineTo(11, 14), e.lineTo(5, 14), e.fill(), P(e, 1, 14, 14, 1, `#5a4a36`), P(e, 3, 9, 2, 1, `#6e4825`);
			break;
		case `9`:
			for (let t = 0; t < 8; t++) {
				let n = t / 8 * Math.PI * 2;
				P(e, Math.round(7 + Math.cos(n) * 5), Math.round(8 + Math.sin(n) * 4), 3, 2, t % 2 ? `#8d8f99` : `#62646f`);
			}
			I(e, 8, 9, 3.5, 2.5, `#3a3530`), P(e, 5, 8, 6, 1, `#5a3a22`), P(e, 7, 7, 1, 3, `#5a3a22`), i && P(e, 9, 6, 1, 1, `#c8c8d0`);
			break;
		case `@`:
			for (let [t, n] of [
				[2, 9],
				[7, 9],
				[12, 9],
				[4, 5],
				[9, 5]
			]) I(e, t + 1.5, n + 2.5, 2.6, 2.6, `#5a3a22`), I(e, t + 1.5, n + 2.5, 1.8, 1.8, `#c8995a`), P(e, t + 1, n + 2, 1, 1, `#8a6034`);
			break;
		case `/`:
			P(e, 0, 2, 5, 12, N.woodD), P(e, 1, 3, 3, 10, N.wood), P(e, 11, 2, 5, 12, N.woodD), P(e, 12, 3, 3, 10, N.wood), P(e, 6, 9, 3, 2, N.woodD), P(e, 4, 3, 2, 1, N.woodD), P(e, 10, 12, 2, 1, N.woodD);
			break;
		case `[`:
			P(e, 4, 6, 9, 7, `#2a1c12`), P(e, 4, 5, 9, 7, `#7a3a2a`), P(e, 5, 6, 7, 5, `#8f4a36`), P(e, 8, 5, 1, 7, `#e3a53c`), P(e, 11, 6, 1, 5, `#efe3c0`);
			break;
		case `<`:
		case `|`:
			P(e, 2, 0, 12, 16, `#3a2a1e`), P(e, 3, 0, 10, 16, `#4e3826`), P(e, 3, 0, 2, 16, `#5e4430`), P(e, 11, 0, 2, 16, `#33241a`), P(e, 1, 14, 3, 2, `#3a2a1e`), P(e, 12, 14, 3, 2, `#3a2a1e`), F(e, [
				[
					7,
					3,
					1,
					10
				],
				[
					5,
					5,
					1,
					1
				],
				[
					6,
					4,
					1,
					1
				],
				[
					9,
					5,
					1,
					1
				],
				[
					8,
					4,
					1,
					1
				],
				[
					6,
					9,
					1,
					1
				],
				[
					9,
					9,
					1,
					1
				]
			], t === `|` ? [
				`#ff9a3c`,
				`#ffc070`,
				`#ffb050`
			][i] : `#6a4a30`);
			break;
		case `Ä`:
			P(e, 3, 4, 10, 9, `#6e4825`), P(e, 4, 5, 8, 7, `#d8c8a0`), P(e, 5, 7, 2, 4, `#5a4a6a`), P(e, 5, 6, 2, 1, `#c89070`), P(e, 9, 7, 2, 4, `#8a3a4a`), P(e, 9, 6, 2, 1, `#c89070`), P(e, 7, 9, 2, 2, `#3a5a7a`), P(e, 7, 8, 2, 1, `#c89070`);
			break;
		case `{`:
		case "`":
			P(e, 2, 5, 12, 10, `#4a2e17`), P(e, 3, 6, 10, 8, `#8a5a2a`), P(e, 2, 9, 12, 1, `#c8a050`), t === `{` ? (P(e, 3, 4, 10, 2, `#6e4220`), P(e, 7, 8, 2, 3, `#e3a53c`)) : (P(e, 3, 1, 10, 4, `#6e4220`), P(e, 3, 6, 10, 3, `#1b1410`));
			break;
		case `}`:
			P(e, 2, 4, 12, 9, N.woodD), P(e, 3, 5, 10, 7, N.woodL), P(e, 2, 13, 2, 3, N.woodD), P(e, 12, 13, 2, 3, N.woodD), P(e, 5, 6, 6, 5, `#efe3c0`), P(e, 6, 7, 4, 1, `#8a8070`), P(e, 6, 9, 3, 1, `#8a8070`), P(e, 10, 6, 1, 1, `#b8344a`);
			break;
		case `*`:
			P(e, 3, 11, 10, 5, `#23273a`), P(e, 4, 10, 8, 2, `#4a5062`), I(e, 8, 7, 3.6, 3.6, `#2b5d8a`), I(e, 8, 7, 2.6, 2.6, [
				`#7fe8ff`,
				`#bff6ff`,
				`#9ff0ff`
			][i]), i && (P(e, 2, 4, 1, 5, `#7fe8ff`), P(e, 13, 4, 1, 5, `#7fe8ff`));
			break;
		case `+`:
			P(e, 4, 13, 8, 3, `#23273a`), P(e, 5, 3, 6, 11, `#6a7088`), P(e, 5, 3, 2, 11, `#8a90a8`), P(e, 10, 3, 1, 11, `#4a5062`), P(e, 4, 2, 8, 2, `#4a5062`), r & 1 && (I(e, 8, 2, 2.6, 2.6, `#2b5d8a`), I(e, 8, 2, 1.8, 1.8, [
				`#7fe8ff`,
				`#bff6ff`,
				`#9ff0ff`
			][i]));
			break;
		case `^`:
			P(e, 1, 6, 14, 10, `#23273a`), P(e, 2, 5, 12, 9, `#4a5062`), P(e, 2, 5, 12, 1, `#6a7088`);
			for (let t of [
				4,
				7,
				10
			]) P(e, t, 8, 2, 2, r & 1 ? `#7fe8ff` : `#1c2032`);
			break;
		case `8`: P(e, 2, 12, 12, 4, `#23273a`), P(e, 3, 6, 10, 7, `#4a5062`), P(e, 3, 6, 10, 1, `#6a7088`), P(e, 4, 7, 8, 1, `#2c3348`), F(e, da[1].map(([e, t, n]) => [
			e,
			Math.floor(t / 2) + 6,
			n,
			1
		]), `#3f8fa8`);
	}
}
var _a = new Set([
	`~`,
	`k`,
	`n`,
	`ŧ`,
	`/`
]);
var va = new Set([
	`=`,
	`S`,
	`Q`,
	`K`,
	`w`,
	`E`,
	`h`,
	`i`,
	`5`,
	`6`,
	`7`,
	`&`,
	`?`,
	`Ä`,
	`Þ`,
	`Ħ`,
	`Ĥ`,
	`π`,
	`ɱ`,
	`ĕ`
]);
var ya = class {
	cache = new Map();
	get(e, t) {
		let n = this.cache.get(e);
		return n || (n = document.createElement(`canvas`), n.width = 16, n.height = 16, t(n.getContext(`2d`)), this.cache.set(e, n)), n;
	}
	draw(e, t, n, r, i, a, o) {
		let s = n(r, i), c = oa[s], l = (r * 73856093 ^ i * 19349663) >>> 0, u = Math.floor(a * 2.2 + (r + i) * .35) % 3, d = c?.obj ? c.base === `auto` ? this.inferBase(n, r, i, t) : c.base ?? `.` : s, f = d === `%` ? +!!ca(r, i, a) : d === `ţ` ? o.reveal || o.lit.has(`${r},${i}`) || o.near(r, i) ? 1 : 0 : d === `ʘ` ? +!!o.near(r, i) : this.groundBits(d, n, r, i, t, o), p = `~v!h56>;7?õŧΩÐÞĦŀŋţșĕɱɫʘɵ`.includes(d) ? u : 0, m = d === `~` ? l % 4 : l % 3, h = `123`.includes(d) ? o.order || o.pressed.includes(d) : d === `4` && o.blocks;
		if (e.drawImage(this.get(`g${d}:${m}:${f}:${p}:${+!!h}`, (e) => ha(e, d, m, f, p, h)), r * 16, i * 16), c?.obj) {
			let t = 0;
			s === `F` && (t = this.sameBits(n, r, i, (e) => e === `F`)), s === `t` && (t = this.sameBits(n, r, i, (e) => e === `t`)), s === `Q` && (t = +!!o.sword), s === `g` && (t = +!!o.gate), (s === `+` || s === `^`) && (t = +!!o.stones), s === `π` && (t = o.panels[r] ?? 0);
			let c = s === `K` || s === `9` ? Math.floor(a * 6) % 2 : `JEia<|*+^Łś©δαβγ¶ŏōǒşǰǵ`.includes(s) ? u : 0, d = l % 3;
			e.drawImage(this.get(`o${s}:${d}:${t}:${c}`, (e) => ga(e, s, d, t, c)), r * 16, i * 16);
		}
	}
	inferBase(e, t, n, r) {
		if (r.indoor) return r.cutTo;
		let i = {};
		for (let [r, a] of [
			[0, 1],
			[0, -1],
			[1, 0],
			[-1, 0]
		]) {
			let o = e(t + r, n + a);
			`ps:q.üñ`.includes(o) && o && (i[o] = (i[o] ?? 0) + 1);
		}
		let a = r.cutTo, o = 0;
		for (let e of [
			`p`,
			`s`,
			`q`,
			`:`,
			`ü`,
			`ñ`,
			`.`
		]) (i[e] ?? 0) > o && (a = e, o = i[e]);
		return a;
	}
	sameBits(e, t, n, r) {
		let i = 0;
		return r(e(t, n - 1)) && (i |= 1), r(e(t, n + 1)) && (i |= 2), r(e(t - 1, n)) && (i |= 4), r(e(t + 1, n)) && (i |= 8), i;
	}
	groundBits(e, t, n, r, i, a) {
		let o = () => {
			let e = t(n, r + 1);
			return +(e !== `` && !va.has(e));
		};
		switch (e) {
			case `~`: return 15 & ~this.sameBits(t, n, r, (e) => _a.has(e) || e === ``);
			case `#`: {
				let e = 0, i = t(n, r - 1);
				i !== `#` && i !== `g` && i !== `` && (e |= 1);
				let a = t(n, r + 1);
				return a !== `#` && a !== `g` && a !== `` && (e |= 2), e;
			}
			case `R`:
			case `U`:
			case `V`:
			case `ä`:
			case `â`:
			case `ř`: return 15 & ~this.sameBits(t, n, r, (t) => t === e);
			case `ŵ`:
			case `ħ`: {
				let e = t(n, r + 1);
				return +(e !== `` && e !== `ŵ` && e !== `ħ` && e !== `Ð`);
			}
			case `ɫ`: return this.sameBits(t, n, r, (e) => e !== `` && e !== `ø` && e !== `#` && e !== `w` && e !== `ŋ`);
			case `>`: return +!!a.signs;
			case `;`: return +!!a.maze;
			case `$`: return +!!a.hatch;
			case `7`: return +!!a.klang;
			case `?`: return +!!a.seed;
			case `&`:
			case `ö`:
			case `õ`:
			case `ð`: return 0;
			case `m`: return 15 & ~this.sameBits(t, n, r, (e) => e === `m`);
			case `=`: return i.indoor ? o() : 0;
			case `w`: return o();
			case `Z`:
			case `z`: return +!!a.door;
			case `v`: return +!!a.runes;
			case `h`: return +!!a.trial;
			case `5`: return +!!a.order;
			case `6`: return +!!a.blocks;
			case `B`: return t(n, r - 1) === `C` || t(n, r - 1) === `B` ? 0 : 1;
			case `C`: return 15 & ~this.sameBits(t, n, r, (e) => e === `C` || e === ``);
			default: return 0;
		}
	}
};
function ba(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0c0818`,
		`#22143a`,
		`#0a0612`
	]), e.fillRect(0, 0, R, z), V(e, 160, 70, 80, `rgba(160,112,255,0.45)`), e.strokeStyle = `#4a4060`, e.lineWidth = 3, e.beginPath(), e.ellipse(160, 70, 46, 30, 0, 0, Math.PI * 2), e.stroke(), e.fillStyle = `#1a0a2a`, e.beginPath(), e.moveTo(160, 48), e.lineTo(172, 70), e.lineTo(160, 92), e.lineTo(148, 70), e.fill();
	for (let t of [
		40,
		64,
		256,
		282
	]) Ea(e, t, 150, `#0a0612`);
	e.fillStyle = `rgba(232,220,192,0.9)`, e.beginPath(), e.moveTo(126, 112), e.lineTo(118, 150), e.lineTo(142, 150), e.lineTo(134, 112), e.fill(), e.fillRect(125, 102, 10, 11), B(e, 130, 97, 5, 6), e.fillStyle = `#2a8088`, e.fillRect(156, 132, 8, 18), e.fillStyle = `#d94a5c`, e.fillRect(156, 124, 8, 7), V(e, 146 + t * .5 % 1 * 10, 128, 10, `rgba(191,246,255,0.9)`);
	let n = Math.max(0, Math.min(1, (t - 2) / 2));
	e.fillStyle = `rgba(5,2,10,${n})`, e.beginPath(), e.moveTo(232, 40), e.quadraticCurveTo(214, 80, 212, 150), e.lineTo(262, 150), e.quadraticCurveTo(256, 80, 244, 40), e.quadraticCurveTo(238, 30, 232, 40), e.fill(), n > .5 && (e.fillStyle = `#c08cff`, e.fillRect(233, 50, 2, 2), e.fillRect(240, 50, 2, 2)), e.fillStyle = `#0a0612`, e.fillRect(0, 150, R, z - 150);
}
function xa(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#1a2440`,
		`#3a4a70`,
		`#1a1a30`
	]), e.fillRect(0, 0, R, z), V(e, 160, 90, 130, `rgba(255,240,210,0.45)`);
	for (let n = 0; n < 20; n++) {
		let r = (t * .1 + n / 20) % 1;
		V(e, 40 + n * 47 % 240, z - r * z, 3, `rgba(255,240,210,0.8)`);
	}
	let n = Math.sin(t * 1.2) * 1.5;
	e.fillStyle = `rgba(240,232,210,0.95)`, e.beginPath(), e.moveTo(154, 92), e.lineTo(140, 160), e.lineTo(180, 160), e.lineTo(166, 92), e.fill(), e.fillRect(152, 78, 16, 15), B(e, 160, 70, 7, 8), e.beginPath(), e.moveTo(154, 66), e.quadraticCurveTo(140 + n, 80, 142 + n, 104), e.lineTo(148, 102), e.quadraticCurveTo(150, 84, 158, 70), e.fill(), V(e, 160, 96, 8, `rgba(255,200,103,0.9)`);
}
function Sa(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0a0820`,
		`#2a1a4a`,
		`#5a4a7a`
	]), e.fillRect(0, 0, R, z);
	for (let n = 0; n < 50; n++) e.fillStyle = `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t + n))})`, e.fillRect(n * 83 % R, n * 37 % 90, 1, 1);
	let n = 50 + Math.sin(t * .8) * 3;
	V(e, 160, n, 90, `rgba(200,170,255,0.6)`), e.fillStyle = `#e8e0ff`, e.beginPath(), e.moveTo(160, n - 40), e.lineTo(190, n), e.lineTo(176, n + 20), e.lineTo(144, n + 20), e.lineTo(130, n), e.fill(), e.fillStyle = `#a898d0`, e.fillRect(120, n + 18, 80, 4), e.fillRect(140, n + 22, 40, 10);
	for (let n = 0; n < 9; n++) e.fillStyle = `rgba(200,190,230,${.5 - n * .03})`, B(e, (n * 53 + t * 6) % (R + 80) - 40, 130 + n % 3 * 14, 50, 14);
	e.fillStyle = `#0a0612`, e.fillRect(0, 168, R, z - 168), Ea(e, 150, 168, `#0a0612`), V(e, 166, 150, 8, `rgba(191,246,255,0.9)`);
}
function Ca(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0e1428`,
		`#1c2a4a`,
		`#0a0e1c`
	]), e.fillRect(0, 0, R, z), e.fillStyle = `#141a30`;
	for (let t = 0; t < R; t += 40) e.fillRect(t + 4, 20, 30, 130);
	e.fillStyle = `#1e2846`;
	for (let t = 0; t < R; t += 40) for (let n = 30; n < 150; n += 16) e.fillRect(t + 6, n, 26, 2);
	V(e, 160, 90, 110, `rgba(127,232,255,0.25)`), e.fillStyle = `rgba(191,246,255,0.06)`;
	for (let n = t * 30 % 4; n < z; n += 4) e.fillRect(0, n, R, 1);
	e.fillStyle = `rgba(232,220,192,0.9)`, e.beginPath(), e.moveTo(126, 92), e.lineTo(116, 150), e.lineTo(146, 150), e.lineTo(136, 92), e.fill(), e.fillRect(125, 80, 12, 13), B(e, 131, 74, 6, 7), e.fillStyle = `rgba(42,128,136,${.6 + Math.sin(t * 2) * .2})`, e.beginPath(), e.moveTo(196, 96), e.lineTo(186, 150), e.lineTo(214, 150), e.lineTo(204, 96), e.fill(), e.fillRect(194, 84, 12, 13), B(e, 200, 78, 6, 7), V(e, 200, 104, 14, `rgba(255,200,103,0.9)`), e.fillStyle = `#ffd27a`, e.fillRect(198, 102, 4, 4), e.fillStyle = `#0a0e1c`, e.fillRect(0, 150, R, z - 150);
}
function wa(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#120a1e`,
		`#2a1440`,
		`#0a0612`
	]), e.fillRect(0, 0, R, z), V(e, 160, 80, 70 * (.7 + Math.sin(t * 6) * .3), `rgba(192,140,255,0.7)`), e.strokeStyle = `#4a4436`, e.lineWidth = 3, e.beginPath(), e.moveTo(110, 150), e.lineTo(140, 40), e.moveTo(210, 150), e.lineTo(180, 40), e.moveTo(120, 110), e.lineTo(200, 110), e.stroke(), e.fillStyle = `#c08cff`, e.beginPath(), e.moveTo(160, 50), e.lineTo(176, 80), e.lineTo(160, 110), e.lineTo(144, 80), e.fill(), e.fillStyle = `#f0e6ff`, e.fillRect(157, 66, 4, 10);
	for (let n = 0; n < 8; n++) {
		let r = 30 + n * 37 + (n > 3 ? 18 : 0);
		Ea(e, r, 150, `#0a0612`), e.strokeStyle = `rgba(191,246,255,${.3 + .3 * Math.sin(t * 5 + n)})`, e.lineWidth = 1, e.beginPath(), e.moveTo(r, 140), e.quadraticCurveTo((r + 160) / 2, 40 + n % 3 * 20, 160, 80), e.stroke();
	}
	e.strokeStyle = `rgba(255,90,208,${.4 + .4 * Math.sin(t * 9)})`, e.beginPath(), e.moveTo(180, 70), e.lineTo(220, 40), e.lineTo(240, 50), e.moveTo(140, 90), e.lineTo(90, 100), e.stroke();
}
var R = 320;
var z = 192;
function Ta(e, t, n, r) {
	let i = e.createLinearGradient(0, t, 0, n);
	return r.forEach((e, t) => i.addColorStop(t / (r.length - 1), e)), i;
}
function B(e, t, n, r, i) {
	e.beginPath(), e.ellipse(t, n, r, i, 0, 0, Math.PI * 2), e.fill();
}
function V(e, t, n, r, i) {
	let a = e.createRadialGradient(t, n, 0, t, n, r);
	a.addColorStop(0, i), a.addColorStop(1, `rgba(0,0,0,0)`), e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
}
function Ea(e, t, n, r, i = !1, a = !1) {
	e.fillStyle = r, e.fillRect(t - 1, n - 9, 3, 3), e.fillRect(t - 2, n - 6, 5, 5), e.fillRect(t - 2, n - 1, 2, 3), e.fillRect(t + 1, n - 1, 2, 3), a && (e.fillRect(t - 3, n - 11, 1, 5), e.fillRect(t + 3, n - 11, 1, 5)), i && (e.fillStyle = `#c8bda5`, e.fillRect(t - 2, n - 12, 5, 3));
}
function Da(e, t) {
	e.fillStyle = Ta(e, 0, 120, [
		`#7a8fb0`,
		`#e8b880`,
		`#f6d6a0`
	]), e.fillRect(0, 0, R, 120), V(e, 250, 70, 50, `rgba(255,230,170,0.8)`), e.fillStyle = `#fff2d0`, B(e, 250, 70, 10, 10), e.fillStyle = Ta(e, 110, z, [`#5a7a98`, `#2a4058`]), e.fillRect(0, 110, R, 82), e.fillStyle = `rgba(255,240,210,0.5)`;
	for (let n = 0; n < 10; n++) e.fillRect((n * 47 + t * 6) % 350 - 15, 125 + n * 13 % 50, 8, 1);
	e.fillStyle = `#4a4038`, e.beginPath(), e.moveTo(0, 112), e.lineTo(210, 116), e.lineTo(236, z), e.lineTo(0, z), e.fill(), e.fillStyle = `#5d7a46`, e.fillRect(0, 110, 212, 4), e.fillStyle = `#b8ae9a`, e.fillRect(150, 52, 36, 60), e.fillStyle = `#968c78`;
	for (let t = 56; t < 112; t += 6) e.fillRect(150, t, 36, 1);
	for (let t = 52; t < 112; t += 12) for (let n = 156; n < 186; n += 10) e.fillRect(n, t, 1, 6);
	e.fillStyle = `#7a5a3a`;
	for (let t of [144, 192]) e.fillRect(t, 30, 2, 82);
	for (let t = 40; t < 110; t += 18) e.fillRect(144, t, 50, 2);
	e.fillRect(168, 18, 2, 34), e.fillRect(140, 18, 60, 2);
	let n = Math.sin(t * 1.5) * 4;
	e.fillStyle = `#3a2a1a`, e.fillRect(196 + n / 2, 20, 1, 24), e.fillStyle = `#c8bda5`, e.fillRect(193 + n, 44, 7, 5);
	for (let n = 0; n < 6; n++) {
		let r = (t * 14 + n * 22) % 120, i = Math.floor((t * 14 + n * 22) / 120) % 2 == 1, a = i ? 140 - r : 20 + r;
		Ea(e, Math.round(a), 110, `#2a2230`, !i);
	}
	Ea(e, 160, 52, `#2a2230`, !0), Ea(e, 178, 52, `#2a2230`, !1, Math.sin(t * 3) > 0);
}
function Oa(e, t) {
	e.fillStyle = Ta(e, 0, 140, [
		`#060820`,
		`#1a2050`,
		`#2a3060`
	]), e.fillRect(0, 0, R, 140);
	for (let n = 0; n < 60; n++) e.fillStyle = `rgba(255,255,255,${.4 + .6 * Math.abs(Math.sin(t * 2 + n))})`, e.fillRect(n * 97 % R, n * 53 % 120, 1, 1);
	let n = .75 + Math.sin(t * 3) * .2, r = e.createLinearGradient(0, 0, 0, 40);
	r.addColorStop(0, `rgba(220,250,255,0)`), r.addColorStop(1, `rgba(220,250,255,${.85 * n})`), e.fillStyle = r, e.beginPath(), e.moveTo(150, 34), e.lineTo(166, 34), e.lineTo(196, -4), e.lineTo(120, -4), e.fill(), V(e, 158, 34, 46 * n, `rgba(200,250,255,0.9)`), e.fillStyle = Ta(e, 130, z, [`#1a2a48`, `#0a1424`]), e.fillRect(0, 130, R, 62), e.fillStyle = `rgba(200,240,255,${.25 * n})`, e.fillRect(150, 136, 16, 50), e.fillStyle = `#0e0e18`, e.beginPath(), e.moveTo(0, 132), e.lineTo(220, 128), e.lineTo(240, z), e.lineTo(0, z), e.fill(), e.beginPath(), e.moveTo(144, 130), e.lineTo(150, 44), e.lineTo(166, 44), e.lineTo(172, 130), e.fill(), e.fillRect(146, 36, 24, 8), e.fillStyle = `#fff6d8`, e.fillRect(150, 38, 16, 5), Ea(e, 158, 37, `#0e0e18`, !1, !0);
	for (let t = 0; t < 7; t++) Ea(e, 40 + t * 14, 130, `#0e0e18`);
}
function ka(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0a0612`,
		`#22103a`,
		`#140a1e`
	]), e.fillRect(0, 0, R, z), e.fillStyle = `#100818`, e.fillRect(0, 146, R, 46);
	let n = [];
	for (let t = 0; t < 5; t++) {
		let r = 30 + t * 38;
		e.fillStyle = `#3a2a50`, B(e, r + 8, 146, 14, 4), e.fillStyle = `#4a3a62`, B(e, r - 6, 144, 3, 3), n.push([r - 6, 141]);
	}
	let r = Math.sin(t * 1.2) * 2;
	e.fillStyle = `#05020a`, e.beginPath(), e.moveTo(250 + r, 40), e.quadraticCurveTo(232, 60, 228, 146), e.lineTo(292, 146), e.quadraticCurveTo(286, 60, 266 + r, 40), e.quadraticCurveTo(258, 30, 250 + r, 40), e.fill(), e.beginPath(), e.moveTo(238, 76), e.lineTo(212, 86), e.lineTo(214, 90), e.lineTo(242, 84), e.fill(), V(e, 256 + r, 52, 10, `rgba(255,90,208,0.7)`), e.fillStyle = `#ff5ad0`, e.fillRect(253 + r, 51, 2, 2), e.fillRect(259 + r, 51, 2, 2), n.forEach(([n, r], i) => {
		e.strokeStyle = `rgba(191,246,255,${.35 + .25 * Math.sin(t * 4 + i)})`, e.lineWidth = 1, e.beginPath(), e.moveTo(n, r);
		let a = (n + 212) / 2;
		e.quadraticCurveTo(a, 40 + i * 8, 212, 88), e.stroke();
		for (let o = 0; o < 3; o++) {
			let s = (t * .5 + o / 3 + i * .1) % 1;
			V(e, (1 - s) * (1 - s) * n + 2 * (1 - s) * s * a + s * s * 212, (1 - s) * (1 - s) * r + 2 * (1 - s) * s * (40 + i * 8) + s * s * 88, 4, `rgba(191,246,255,0.9)`);
		}
	}), V(e, 212, 88, 12 + Math.sin(t * 5) * 2, `rgba(191,246,255,0.6)`);
}
function Aa(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#1a2440`,
		`#3a5070`,
		`#1a2030`
	]), e.fillRect(0, 0, R, z), V(e, 160, 90, 120, `rgba(255,240,200,0.45)`), e.fillStyle = `#2a2a3c`, e.fillRect(96, 30, 24, 130), e.fillRect(200, 30, 24, 130), e.beginPath(), e.moveTo(96, 40), e.quadraticCurveTo(160, -10, 224, 40), e.lineTo(224, 56), e.quadraticCurveTo(160, 6, 96, 56), e.fill(), e.fillStyle = `#7fe8ff`;
	for (let t = 0; t < 6; t++) e.fillRect(104, 50 + t * 18, 8, 2);
	for (let t = 0; t < 6; t++) e.fillRect(208, 50 + t * 18, 8, 2);
	e.fillStyle = `rgba(255,248,220,0.85)`, e.fillRect(150, 52, 20, 108), e.fillStyle = `#20202e`, e.fillRect(120, 52, 30, 108), e.fillRect(170, 52, 30, 108), e.fillStyle = `#141420`, e.fillRect(0, 160, R, 32), e.fillStyle = `rgba(255,248,220,0.3)`, e.beginPath(), e.moveTo(150, 160), e.lineTo(170, 160), e.lineTo(200, z), e.lineTo(120, z), e.fill();
	let n = Math.sin(t * 1.6) * 2;
	e.fillStyle = `#0a0a14`, e.beginPath(), e.moveTo(154, 112), e.lineTo(146, 160), e.lineTo(174, 160), e.lineTo(166, 112), e.fill(), e.fillRect(155, 102, 10, 12), B(e, 160, 97, 5, 6), e.beginPath(), e.moveTo(156, 94), e.quadraticCurveTo(140 + n, 104, 138 + n * 2, 124), e.lineTo(144 + n, 122), e.quadraticCurveTo(150, 108, 158, 100), e.fill();
	for (let n = 0; n < 14; n++) {
		let r = (t * .12 + n / 14) % 1;
		V(e, 60 + n * 53 % 200, z - r * z, 3, `rgba(255,240,200,0.8)`);
	}
}
function ja(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#1a2a24`,
		`#2e4a3a`,
		`#16241e`
	]), e.fillRect(0, 0, R, z), e.fillStyle = `#12201a`;
	for (let [t, n] of [
		[20, 18],
		[70, 12],
		[250, 20],
		[292, 14]
	]) e.fillRect(t, 0, n, 150);
	V(e, 160, 70, 90, `rgba(255,230,170,0.35)`), e.fillStyle = `#4a4e56`, e.fillRect(130, 96, 60, 14), e.fillStyle = `#5e6470`, e.fillRect(130, 96, 60, 3);
	let n = Math.sin(t * 1.4) * 1.5;
	e.fillStyle = `#e8dcc0`, e.beginPath(), e.moveTo(156, 64), e.lineTo(148, 96), e.lineTo(172, 96), e.lineTo(164, 64), e.fill(), e.fillRect(155, 56, 10, 9), B(e, 160, 52, 5, 6), e.fillRect(140 - n, 62, 16, 3), e.fillRect(164, 62, 16 + n, 3), V(e, 160, 70, 26, `rgba(255,248,220,0.5)`);
	let r = .55 + Math.sin(t * 2) * .2;
	e.globalAlpha *= r, e.fillStyle = `#05020a`, e.beginPath(), e.moveTo(200, 30), e.quadraticCurveTo(186, 60, 184, 110), e.lineTo(230, 110), e.quadraticCurveTo(226, 60, 212, 30), e.quadraticCurveTo(206, 22, 200, 30), e.fill(), e.fillStyle = `#ff5ad0`, e.fillRect(201, 38, 2, 2), e.fillRect(207, 38, 2, 2), e.globalAlpha /= r, e.fillStyle = `#0c140f`, e.fillRect(0, 150, R, 42);
	for (let n = 0; n < 16; n++) Ea(e, 20 + n * 18 + n % 2 * 6, 150 + n % 3 * 8, n % 2 ? `#0a120d` : `#101a14`, !1, n % 5 == 0 && Math.sin(t * 2 + n) > .6);
}
function Ma(e, t, n, r) {
	for (let [i, a, o] of [
		[
			30,
			34,
			26
		],
		[
			78,
			40,
			30
		],
		[
			132,
			30,
			24
		],
		[
			176,
			44,
			32
		],
		[
			232,
			36,
			26
		],
		[
			276,
			30,
			22
		]
	]) e.fillStyle = n, e.fillRect(i, t - o, a, o), e.beginPath(), e.moveTo(i - 4, t - o), e.lineTo(i + a / 2, t - o - 14), e.lineTo(i + a + 4, t - o), e.fill(), e.fillStyle = r, e.fillRect(i + 6, t - o + 8, 5, 5), e.fillRect(i + a - 11, t - o + 8, 5, 5);
}
function Na(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#2a3a6a`,
		`#e89a6a`,
		`#ffd8a0`
	]), e.fillRect(0, 0, R, z), V(e, 160, 150, 170, `rgba(255,230,170,0.55)`);
	for (let n = 0; n < 60; n++) {
		let r = (t * .18 + n / 60) % 1, i = 20 + n * 53 % 280 + Math.sin(t + n) * 6, a = r * 150;
		V(e, i, a, 5, `rgba(255,248,220,0.9)`), e.fillStyle = `#ffffff`, e.fillRect(Math.round(i), Math.round(a), 1, 1);
	}
	e.fillStyle = `#3a2a3a`, e.fillRect(0, 150, R, 42), Ma(e, 152, `#4a3448`, `#ffd27a`);
	for (let [t, n] of [
		[60, !0],
		[70, !1],
		[150, !0],
		[210, !1],
		[222, !0],
		[262, !0]
	]) Ea(e, t, 168, `#2a1a2a`, !1, n);
	Ea(e, 160, 176, `#1a1020`), V(e, 174, 160, 8, `rgba(191,246,255,0.9)`);
}
function Pa(e, t) {
	e.fillStyle = Ta(e, 0, z, [
		`#0e1430`,
		`#2a3a6a`,
		`#4a5a8a`
	]), e.fillRect(0, 0, R, z);
	let n = 74 + Math.sin(t * .8) * 2;
	V(e, 160, n, 70, `rgba(127,176,255,0.55)`), e.fillStyle = `rgba(168,208,255,0.85)`, e.beginPath(), e.moveTo(160, n - 34), e.lineTo(184, n), e.lineTo(160, n + 34), e.lineTo(136, n), e.fill(), e.strokeStyle = `rgba(232,248,255,0.8)`, e.lineWidth = 1, e.strokeRect(124.5, n - 40.5, 71, 81);
	for (let r = 0; r < 28; r++) {
		let i = (t * .15 + r / 28) % 1;
		V(e, 160 + (r % 2 ? 1 : -1) * i * 170, n + Math.sin(i * Math.PI) * -40 + r % 5 * 6, 4, `rgba(255,240,210,0.85)`);
	}
	for (let r = 0; r < 10; r++) {
		let i = t * .6 + r / 10 * Math.PI * 2;
		V(e, 160 + Math.cos(i) * 14, n + Math.sin(i) * 22, 3, `rgba(200,228,255,0.9)`);
	}
	e.fillStyle = `#141a30`, e.fillRect(0, 160, R, 32), Ea(e, 150, 176, `#0a0e1c`), V(e, 166, 160, 8, `rgba(191,246,255,0.9)`);
}
function Fa(e, t) {
	let n = Math.max(1, 2 - t * .06);
	e.save(), e.translate(160, 150), e.scale(n, n), e.translate(-160, -150), e.fillStyle = Ta(e, 0, 112, [
		`#3a4a7a`,
		`#d88a6a`,
		`#ffd8a0`
	]), e.fillRect(-40, -40, 400, 160);
	let r = Math.min(1, t * .08);
	V(e, 160, 110, 60 + r * 80, `rgba(255,220,140,${.4 + r * .4})`), e.fillStyle = `#ffe9a8`, B(e, 160, 112, 16, 10), e.fillStyle = Ta(e, 112, z, [
		`#c87a5a`,
		`#3a4a7a`,
		`#1a2440`
	]), e.fillRect(-40, 112, 400, z);
	for (let n = 0; n < 12; n++) {
		let r = 116 + n * 6, i = 30 - n * 1.5 + Math.sin(t * 2 + n) * 4;
		e.fillStyle = `rgba(255,230,170,${.5 - n * .035})`, e.fillRect(160 - i, r, i * 2, 1);
	}
	e.fillStyle = `#e8d0a0`, e.fillRect(-40, 150, 400, 60), e.fillStyle = `#c8b080`, e.fillRect(-40, 150, 400, 2), Ea(e, 158, 166, `#2a1a24`), V(e, 170, 152 + Math.sin(t * 3) * 2, 7 + r * 3, `rgba(191,246,255,0.95)`), e.restore();
}
function Ia(e, t, n, r) {
	e.save(), e.globalAlpha = r, t === `build` ? Da(e, n) : t === `light` ? Oa(e, n) : t === `dark` ? ka(e, n) : t === `assembly` ? ja(e, n) : t === `recording` ? Ca(e, n) : t === `experiment` ? wa(e, n) : t === `machine` ? ba(e, n) : t === `mother` ? xa(e, n) : t === `origin` ? Sa(e, n) : t === `endingA` ? Na(e, n) : t === `endingB` ? Pa(e, n) : t === `epilogue` ? Fa(e, n) : t === `k6lighthouse` ? k6VisLighthouse(e, n) : t === `k6elarion` ? k6VisElarion(e, n) : t === `k7lumaface` ? k7VisLumaFace(e, n) : t === `k8morvath` ? k8VisMorvath(e, n) : t === `k8lumabirth` ? k8VisLumaBirth(e, n) : t === `k9marnhollow` ? k9VisMarnhollow(e, n) : t === `k9betrayal` ? k9VisBetrayal(e, n) : Aa(e, n), e.fillStyle = `rgba(120, 200, 255, 0.10)`, e.fillRect(0, 0, R, z);
	let i = e.createRadialGradient(R / 2, z / 2, 60, R / 2, z / 2, 200);
	i.addColorStop(0, `rgba(0,0,0,0)`), i.addColorStop(1, `rgba(4,6,14,0.85)`), e.fillStyle = i, e.fillRect(0, 0, R, z), e.fillStyle = `rgba(255,255,255,0.12)`;
	for (let t = 0; t < 40; t++) e.fillRect(Math.random() * R, Math.random() * z, 1, 1);
	e.strokeStyle = `rgba(191,246,255,0.55)`, e.lineWidth = 1, e.strokeRect(6.5, 6.5, 307, 179), e.strokeRect(9.5, 9.5, 301, 173), e.restore();
}
var La = `"Pixelify Sans", "Courier New", monospace`;
var kTextFont = `"Aevorin Text", "Pixelify Sans", "Courier New", monospace`;
// Lesbare Pixelschrift (Jersey 10) für alle Texte; große Schriftzüge (Logo) bleiben Pixelify
var kFontSize = (e) => e >= 20 ? e : Math.round((e < 9 ? e + 1 : e) * 1.3);
var kOldFont = !1;
// Jersey 10 gibt es nur in einer Stärke: die Ränder werden beim Zeichnen etwas abgetragen, damit die Schrift dünner wirkt
var kThin = .3, kThinCache = new Map();
var kThinText = (e, t, n, r, i, a, o) => {
	let s = e.font + "|" + i + "|" + o + "|" + t, c = kThinCache.get(s);
	if (!c) {
		kThinCache.size > 400 && kThinCache.clear();
		let n = e.measureText(t).width, r = parseFloat(/([0-9.]+)px/.exec(e.font)[1]), l = document.createElement("canvas");
		l.width = Math.ceil((n + 4) * o), l.height = Math.ceil((r * 1.5 + 4) * o);
		let u = l.getContext("2d");
		u.scale(o, o), u.font = e.font, u.textBaseline = "top", u.fillStyle = i, u.fillText(t, 2, 2), u.globalCompositeOperation = "destination-out", u.lineJoin = "round", u.lineWidth = kThin, u.strokeStyle = "#000", u.strokeText(t, 2, 2);
		c = { c: l, w: n }, kThinCache.set(s, c);
	}
	let l = a === "center" ? n - c.w / 2 : a === "right" ? n - c.w : n;
	e.drawImage(c.c, Math.round((l - 2) * o) / o, Math.round((r - 2) * o) / o, c.c.width / o, c.c.height / o);
};
var kFontCss = (e, t) => e >= 20 || kOldFont ? `${t ? `bold ` : ``}${e}px ${La}` : `${kFontSize(e)}px ${kTextFont}`;
var Ra = 78;
var za = .26;
var Ba = [
	{
		kind: `master`,
		label: `Gesamtlautstärke`,
		hint: `Alles zusammen: Musik, Effekte und Hintergrund.`
	},
	{
		kind: `sfx`,
		label: `SFX`,
		hint: `Effekte: Schwertschläge, Treffer, Schritte, Gegenstände.`
	},
	{
		kind: `ambience`,
		label: `Hintergrundgeräusche`,
		hint: `Atmosphäre im Hintergrund: Meer, Wind, Wald, Höhlen.`
	},
	{
		kind: `music`,
		label: `Musik`,
		hint: `Die Melodien der Orte und Kämpfe.`
	}
];
var Va = {
	up: [0, -1],
	down: [0, 1],
	left: [-1, 0],
	right: [1, 0]
};
var Ha = new Set([
	`D`,
	`Z`,
	`g`,
	`h`,
	`ð`,
	`$`,
	`?`,
	`Ω`,
	`Ð`,
	`Þ`,
	`ĕ`
]);
var Ua = {
	crab: 2,
	moos: 2,
	wisp: 1,
	shadow: 7,
	shade: 2
};
var Wa = 6;
var Ga = (e) => e === `origin` ? 3 : Wa;
var Ka = 3.2;
var qa = .75;
var Ja = 1.25;
var Ya = class {
	canvas;
	ctx;
	k = 1;
	raf = 0;
	last = 0;
	alive = !0;
	audio = new ze();
	input;
	sprites;
	tiles = new ya();
	maps = Et();
	mode = `loading`;
	save = _e();
	map;
	grid = [];
	entry = {
		x: 0,
		y: 0,
		dir: `down`
	};
	p = {
		x: 0,
		y: 0,
		dir: `down`,
		walk: 0,
		moving: !1,
		attack: 0,
		inv: 0,
		kbx: 0,
		kby: 0,
		kbt: 0,
		push: 0
	};
	npcs = [];
	enemies = [];
	blocks = [];
	pickups = [];
	parts = [];
	lumaS = {
		x: 0,
		y: 0,
		on: !1,
		follow: !1,
		tx: 0,
		ty: 0,
		done: null
	};
	boss = null;
	hazards = [];
	shots = [];
	copies = [];
	lumaGather = !1;
	revealT = 0;
	litPath = new Set();
	glowTiles = new Map();
	struck = !1;
	lock = 0;
	dialogue = null;
	pages = null;
	bannerS = null;
	visionS = null;
	fade = 1;
	fadeAnim = null;
	holdItem = null;
	objFlash = 0;
	glow = 0;
	awakenT = 0;
	shakeT = 0;
	time = 0;
	cam = {
		x: 0,
		y: 0
	};
	lastTile = ``;
	blipCount = 0;
	paused = !1;
	pauseSel = 0;
	pauseView = `main`;
	adminCh = 1;
	god = !1;
	onOpenUsers = null;
	setUsersHandler(e) {
		this.onOpenUsers = e;
	}
	onNeedAccount = null;
	setAccountHandler(e) {
		this.onNeedAccount = e;
	}
	adminTeleport(e, t, n = !1) {
		Oe[e - 1] && (this.resume(k(e, Math.max(1, t || 1))), n && setTimeout(() => {
			this.mode === `play` && !this.dialogue && this.system(`Der Admin hat dich zu Kapitel ${e}${t ? `, Abschnitt ${t}` : ``} geportet.`);
		}, 1800));
	}
	progressInfo() {
		let e = this.mode === `play` ? this.save : ye();
		if (!e) return {
			chapter: 0,
			section: `Noch kein Spielstand`
		};
		try {
			return {
				chapter: hi(e.step) + 1,
				section: (this.mode === `play` ? `` : `Im Menü · `) + Si(e)
			};
		} catch {
			return {
				chapter: 0,
				section: ``
			};
		}
	}
	menu = `main`;
	menuSel = 0;
	storyPage = 0;
	chapterSel = 0;
	menuSave = null;
	constructor(e) {
		this.canvas = e, this.ctx = e.getContext(`2d`), this.input = new Ve(() => this.audio.unlock()), this.audio.unlock(), window.addEventListener(`resize`, this.resize), window.addEventListener(`beforeunload`, this.persist), e.addEventListener(`pointerdown`, this.tap), e.addEventListener(`pointermove`, this.hover), this.resize(), this.boot();
	}
	destroy() {
		this.alive = !1, cancelAnimationFrame(this.raf), this.input.destroy(), this.audio.destroy(), window.removeEventListener(`resize`, this.resize), window.removeEventListener(`beforeunload`, this.persist), this.canvas.removeEventListener(`pointerdown`, this.tap), this.canvas.removeEventListener(`pointermove`, this.hover);
	}
	press(e, t) {
		this.audio.unlock(), t ? this.input.press(e) : this.input.release(e);
	}
	targets = [];
	clickTarget(e, t, n, r, i) {
		this.targets.push({
			x: e,
			y: t,
			w: n,
			h: r,
			pick: i
		});
	}
	toLogical(e) {
		let t = this.canvas.getBoundingClientRect();
		return [(e.clientX - t.left) / t.width * 320, (e.clientY - t.top) / t.height * 192];
	}
	hit(e) {
		let [t, n] = this.toLogical(e);
		return this.targets.find((e) => t >= e.x && t < e.x + e.w && n >= e.y && n < e.y + e.h);
	}
	tap = (e) => {
		let t = this.hit(e);
		t && (t.pick(), this.input.press(`action`), this.input.release(`action`));
	};
	hover = (e) => {
		this.canvas.style.cursor = this.hit(e) ? `pointer` : `default`;
	};
	async boot() {
		try {
			try {
				let e = new FontFace(`Aevorin Text`, `url(${new URL(`./assets/jersey-10.woff2`, document.baseURI).href})`);
				document.fonts.add(await e.load());
			} catch {}
			await Promise.all([document.fonts.load(`10px ${La}`), document.fonts.load(`bold 10px ${La}`), document.fonts.load(`13px ${kTextFont}`)]);
		} catch {}
		this.sprites = Qt(), this.toTitle(), this.last = performance.now();
		let e = (t) => {
			if (!this.alive) return;
			let n = Math.min(.05, (t - this.last) / 1e3);
			this.last = t, this.update(n), this.render(), this.input.endFrame(), this.raf = requestAnimationFrame(e);
		};
		this.raf = requestAnimationFrame(e);
	}
	resize = () => {
		let e = window.devicePixelRatio || 1, t = Math.min(window.innerWidth / 320, window.innerHeight / 192);
		if (kFsMode === `fill` && document.fullscreenElement) {
			this.canvas.style.width = `${window.innerWidth}px`, this.canvas.style.height = `${window.innerHeight}px`, this.canvas.width = Math.floor(320 * t * e), this.canvas.height = Math.floor(192 * t * e), this.k = t * e;
			return;
		}
		t >= 2 && (t = Math.floor(t)), this.canvas.style.width = `${Math.floor(320 * t)}px`, this.canvas.style.height = `${Math.floor(192 * t)}px`, this.canvas.width = Math.floor(320 * t * e), this.canvas.height = Math.floor(192 * t * e), this.k = t * e;
	};
	persist = () => {
		this.mode !== `play` || this.lock > 0 || (this.save.map = this.map.id, this.save.x = this.p.x, this.save.y = this.p.y, this.save.dir = this.p.dir, we(this.save));
	};
	toTitle() {
		this.mode = `title`, this.menu = `main`, this.menuSel = +!!ve(), this.fade = 0, this.dialogue = null, this.pages = null, this.bannerS = null, this.visionS = null, this.paused = !1, this.pauseView = `main`, this.lock = 0, this.audio.music(`title`), this.audio.ambience(`none`);
	}
	startNew() {
		this.save = _e(), this.lumaS.on = this.lumaS.follow = !1, this.mode = `play`, this.fade = 1, this.loadMap(`heldenhaus`, this.save.x, this.save.y, `down`), this.cutscene(() => ji(this));
	}
	continueGame() {
		let e = ye();
		if (!e) return this.startNew();
		this.resume(e);
	}
	setInputBlocked(e) {
		this.input.blocked = e;
	}
	resume(e) {
		this.save = e, we(e), this.paused = !1, this.dialogue = null, this.pages = null, this.bannerS = null, this.visionS = null, this.lock = 0, this.lumaS.on = this.lumaS.follow = !!e.flags.lumaJoined, this.mode = `play`, this.fade = 1, this.loadMap(e.map, e.x, e.y, e.dir), this.cutscene(async () => {
			await this.fadeIn(.6), await Mi(this);
		});
	}
	loadMap(e, t, n, r) {
		this.map = this.maps[e], this.grid = this.map.tiles.map((e) => e.split(``));
		for (let [t, n, r] of Wi(this.save, e)) this.grid[n][t] = r;
		this.lastTile = ``, this.entry = {
			x: t,
			y: n,
			dir: r
		}, Object.assign(this.p, {
			x: t,
			y: n,
			dir: r,
			attack: 0,
			kbt: 0,
			push: 0
		}), this.pickups = [], this.parts = [], ea(), this.respawnEnemies(), this.resetBlocks(), this.boss = null, this.hazards = [], this.shots = [], this.copies = [], this.lumaGather && (this.lumaGather = !1, this.lumaS.follow = !0), this.revealT = 0, this.litPath.clear(), this.glowTiles.clear(), this.npcs = Ri.filter((t) => t.map === e && !t.gone?.(this.save)).map((e) => {
			let [t, n] = e.pos(this.save);
			return {
				def: e,
				x: t * 16,
				y: n * 16,
				hx: t * 16,
				hy: n * 16,
				t: Math.random() * 3,
				path: [],
				wt: 1 + Math.random() * 2,
				wvx: 0
			};
		}), this.lumaS.on && this.lumaS.follow && (this.lumaS.x = t, this.lumaS.y = n - 8), this.audio.music(ki(e, this.save, this.map.music)), this.audio.ambience(Re(e)), this.snapCamera(), this.save.map = e, this.save.x = t, this.save.y = n, this.save.dir = r, we(this.save);
	}
	async warp(e, t, n, r) {
		await this.cutscene(async () => {
			this.sfx(`door`), await this.fadeOut(.25), this.loadMap(e, t * 16 - (Number.isInteger(t) ? 0 : 8), n * 16 - 8, r), await this.fadeIn(.25), await Mi(this);
		});
	}
	async cutscene(e) {
		this.lock++;
		try {
			await e();
		} finally {
			this.lock = Math.max(0, this.lock - 1), this.lock === 0 && this.persist();
		}
	}
	say(e, t, n = `normal`, r) {
		return n === `normal` && e === `` && (n = `system`), new Promise((i) => {
			this.dialogue = {
				speaker: e,
				pages: this.paginate(t, r ? 2 : 3),
				page: 0,
				chars: 0,
				style: n,
				options: r,
				sel: 0,
				resolve: i
			}, this.blipCount = 0;
		});
	}
	think(e) {
		return this.say(w, e, `think`);
	}
	system(e) {
		return this.say(``, e, `system`);
	}
	luma(e) {
		return this.say(`Luma`, e, `luma`);
	}
	async voice(e) {
		this.sfx(`voice`), this.glow = Math.max(this.glow, .6), await this.say(`???`, e, `voice`);
	}
	async darkVoice(e) {
		this.sfx(`darkvoice`), this.shakeT = .6, await this.say(`???`, e, `dark`);
	}
	ask(e, t, n) {
		return this.say(e, t, `normal`, n);
	}
	wait(e) {
		return new Promise((t) => setTimeout(t, e * 1e3));
	}
	fadeOut(e = .4) {
		return this.fadeTo(1, e);
	}
	fadeIn(e = .4) {
		return this.fadeTo(0, e);
	}
	fadeTo(e, t) {
		return new Promise((n) => {
			this.fadeAnim = {
				from: this.fade,
				to: e,
				t: 0,
				dur: t,
				resolve: n
			};
		});
	}
	storyPages(e) {
		return this.fade = 1, new Promise((t) => {
			this.pages = {
				list: e,
				i: 0,
				t: 0,
				resolve: t
			};
		});
	}
	banner(e, t, n) {
		return new Promise((r) => {
			this.bannerS = {
				title: e,
				sub: t,
				t: 0,
				dur: n,
				resolve: r
			};
		});
	}
	async giveItem(e, t, n) {
		this.save.items[e] = !0, this.holdItem = e, this.p.dir = `down`, this.sfx(`item`), await this.say(``, `Du erhältst: ${t}!  ${n}`, `system`), this.holdItem = null, we(this.save);
	}
	async giveFragment(e, t) {
		this.holdItem = `fragment`, this.p.dir = `down`, this.glow = 1.5, this.sfx(`fragment`), await this.say(``, `Du erhältst: ${e}!  ${t}`, `system`), this.holdItem = null, we(this.save);
	}
	async vision(e, t, n) {
		this.sfx(`vision`), this.visionS = {
			kind: e,
			t: 0,
			alpha: 0,
			target: 1
		}, await this.wait(.9);
		for (let e of t) await this.say(``, e, `system`);
		n && await n(), this.visionS.target = 0, await this.wait(.8), this.visionS = null;
	}
	setStep(e) {
		this.save.step = e, this.objFlash = 4, e > 0 && this.sfx(`progress`), we(this.save);
	}
	refreshObjective() {
		this.objFlash = 2.5, we(this.save);
	}
	addShells(e) {
		this.save.shells = Math.max(0, Math.min(999, this.save.shells + e));
	}
	heal(e) {
		this.save.hp = Math.min(this.save.maxHp, this.save.hp + e);
	}
	sfx(e) {
		this.audio.sfx(e);
	}
	music(e) {
		this.audio.music(e);
	}
	shake(e) {
		this.shakeT = e;
	}
	pendantFlicker() {
		this.glow = Math.max(this.glow, .5);
	}
	async pendantAwaken() {
		this.save.flags.pendantLit = !0, this.awakenT = 3, this.glow = 2.5, this.shakeT = .6, this.sfx(`awaken`), await this.wait(2.6);
	}
	async fragmentGlow() {
		this.holdItem = `fragment`, this.glow = 1.6, this.sfx(`fragment`), await this.wait(2), this.holdItem = null;
	}
	moveNpc(e, t) {
		let n = this.npcs.find((t) => t.def.id === e);
		return n ? new Promise((e) => {
			n.path = t.map(([e, t]) => [e * 16, t * 16]), n.done = e;
		}) : Promise.resolve();
	}
	async lumaAppear(e, t) {
		Object.assign(this.lumaS, {
			on: !0,
			follow: !1,
			x: e * 16 + 8,
			y: t * 16 + 8,
			tx: e * 16 + 8,
			ty: t * 16 + 8
		}), this.save.flags.lumaJoined = !0, this.sfx(`luma`), this.glow = 1;
		for (let e = 0; e < 24; e++) {
			let t = e / 24 * Math.PI * 2;
			this.parts.push({
				x: this.lumaS.x,
				y: this.lumaS.y,
				vx: Math.cos(t) * 50,
				vy: Math.sin(t) * 50,
				life: .8,
				max: .8,
				color: `#e8fdff`,
				size: 1,
				grav: 0
			});
		}
		await this.wait(1);
	}
	lumaMoveTo(e, t) {
		return new Promise((n) => {
			this.lumaS.follow = !1, this.lumaS.tx = e * 16 + 8, this.lumaS.ty = t * 16 + 8, this.lumaS.done = n;
		});
	}
	lumaFollow() {
		this.lumaS.on = !0, this.lumaS.follow = !0;
	}
	respawnEnemies() {
		let e = this.save;
		this.enemies = this.map.enemies.filter((t) => !(t.group && e.flags[`cleared_${t.group}`])).filter((t) => !t.steps || e.step >= t.steps[0] && e.step <= t.steps[1]).map((e) => ({
			kind: e.kind,
			group: e.group,
			hx: e.x * 16,
			hy: e.y * 16,
			x: e.x * 16,
			y: e.y * 16,
			vx: 0,
			vy: 0,
			t: Math.random(),
			hp: Ua[e.kind],
			kbx: 0,
			kby: 0,
			kbt: 0,
			flash: 0,
			dash: 0
		}));
	}
	resetBlocks() {
		this.blocks = this.map.blocks.map(([e, t]) => ({
			x: e * 16,
			y: t * 16,
			hx: e,
			hy: t,
			anim: null
		}));
	}
	startBoss(e = `root`) {
		let t = {
			kind: e,
			x: 184,
			y: 68,
			hp: Ga(e),
			phase: `roots`,
			orbs: [],
			cycle: 0,
			shield: !0,
			t: 0,
			spawn: 1.2,
			flash: 0,
			hits: 0
		};
		this.boss = t, this.hazards = [], this.shots = [], this.bossPhase(t, this.firstPhase(t)), t.spawn = 1.2, this.music(e === `origin` || e === `morvath` ? `lastboss` : `boss`), this.sfx(`boss`), this.shakeT = .8;
	}
	spawnEnemy(e, t, n, r, i = !1) {
		let a = t * 16, o = n * 16;
		this.enemies.push({
			kind: e,
			group: r,
			hx: a,
			hy: o,
			x: a,
			y: o,
			vx: 0,
			vy: 0,
			t: Math.random(),
			hp: Ua[e],
			kbx: 0,
			kby: 0,
			kbt: 0,
			flash: .3,
			dash: 0,
			dark: i
		}), this.burst(a + 8, o + 8, 14, [
			`#2a1440`,
			`#7a4fc0`,
			`#140a1e`
		], 70, .7);
	}
	groupAlive(e) {
		return this.enemies.some((t) => t.group === e && t.hp > 0);
	}
	travel(e, t, n, r) {
		this.loadMap(e, t * 16, n * 16 - 8, r);
	}
	async finale(e) {
		await this.fadeOut(1.2), this.music(`title`), await this.storyPages(e), this.persist(), we(this.save), this.toTitle();
	}
	bossActive() {
		return !!this.boss;
	}
	bossUnshield() {
		let e = this.boss;
		e && e.phase === `crystal` && e.shield && (e.shield = !1, this.sfx(`cleanse`), this.glow = .8);
	}
	teleport(e, t, n) {
		Object.assign(this.p, {
			x: e * 16,
			y: t * 16 - 8,
			dir: n,
			attack: 0,
			kbt: 0
		}), this.lastTile = ``, this.snapCamera();
	}
	revealPath(e) {
		this.revealT = e;
	}
	spawnCopies() {
		this.copies = [];
		let e = [
			[4, 4],
			[18, 4],
			[6, 8],
			[16, 8]
		], t = Math.floor(Math.random() * e.length);
		e.forEach(([e, n], r) => this.copies.push({
			x: e * 16,
			y: n * 16,
			real: r === t,
			t: Math.random() * 3
		}));
	}
	async playMelody(e) {
		for (let [t, n] of e) this.glowTiles.set(`${t},${n}`, .7), this.sfx(`note${[
			7,
			11,
			15
		].indexOf(t)}`), await this.wait(.8);
	}
	async endChapter(e = 0) {
		let t = bi[e], n = bi[e + 1];
		this.sfx(`chapter`), await this.banner(`Ende von Kapitel ${e + 1}`, t.title.replace(/^Kapitel \d+ – /, ``), 4), await this.fadeOut(1.2), this.music(`title`);
		let r = [`${t.title}\n\nabgeschlossen.`, `Belohnung: ${t.reward}\n\nErinnerungsfragmente: ${this.save.fragments} von 5`];
		t.companion && r.push(`Neue Begleiterin: ${t.companion}`), t.gift && r.push(`Besonderes Geschenk: ${t.gift}`), t.insight && r.push(`Neue Erkenntnis: ${t.insight}`);
		let i = n?.playable ? `${n.title} kannst du jetzt spielen: ${n.start ?? `Wähle „Fortsetzen“.`}` : `${n?.title ?? `Die Fortsetzung`} folgt bald.`;
		r.push(`${t.nextLabel ?? `Nächstes Ziel`}: ${t.next}\n\n${i}\n\nDanke fürs Spielen!`), await this.storyPages(r), this.persist(), we(this.save), this.toTitle();
	}
	font(e, t = !1) {
		this.ctx.font = kFontCss(e, t);
	}
	wrap(e, t, n) {
		this.font(n);
		let r = [];
		for (let n of e.split(`
`)) {
			let e = ``;
			for (let i of n.split(` `)) {
				let n = e ? `${e} ${i}` : i;
				this.ctx.measureText(n).width > t && e ? (r.push(e), e = i) : e = n;
			}
			r.push(e);
		}
		return r;
	}
	paginate(e, t) {
		let n = this.wrap(e, 286, 10), r = [];
		for (let e = 0; e < n.length; e += t) r.push(n.slice(e, e + t));
		return r.length ? r : [[``]];
	}
	text(e, t, n, r, i, a = `left`, o = !1, s = `#0b0a16`) {
		let c = this.ctx;
		this.font(r, o), c.textAlign = a, c.textBaseline = `top`;
		let d = r >= 20 || kOldFont;
		d && (e = e.replace(/f(?=[fil])/g, `f‌`));
		let l = d ? 1 : Math.max(.5, Math.round(kFontSize(r) / 13 * 2) / 2);
		if (!d && e) {
			let r = this.k || 1;
			s && kThinText(c, e, t + l, n + l, s, a, r), kThinText(c, e, t, n, i, a, r);
			return;
		}
		s && (c.fillStyle = s, c.fillText(e, t + l, n + l), d && c.fillText(e, t + .5, n + 1)), c.fillStyle = i, c.fillText(e, t, n);
	}
	update(e) {
		if (this.time += e, this.input.wasPressed(`mute`) && this.audio.toggleMute(), this.mode === `title`) return this.updateMenu();
		if (this.mode === `play`) {
			if (this.fadeAnim) {
				let t = this.fadeAnim;
				t.t += e;
				let n = Math.min(1, t.t / t.dur);
				this.fade = t.from + (t.to - t.from) * n, n >= 1 && (this.fadeAnim = null, t.resolve());
			}
			if (this.visionS) {
				let t = this.visionS;
				t.t += e, t.alpha += Math.sign(t.target - t.alpha) * Math.min(Math.abs(t.target - t.alpha), e * 1.6);
			}
			if (this.glow = Math.max(0, this.glow - e), this.awakenT = Math.max(0, this.awakenT - e), this.revealT = Math.max(0, this.revealT - e), this.shakeT = Math.max(0, this.shakeT - e), this.objFlash = Math.max(0, this.objFlash - e), this.pages) return this.updatePages(e);
			if (this.bannerS) {
				let t = this.bannerS;
				t.t += e, (t.t >= t.dur || t.t > 1 && this.input.wasPressed(`action`)) && (this.bannerS = null, t.resolve());
			} else if (this.updateLuma(e), this.dialogue) this.updateDialogue(e), this.updateWorld(e, !1);
			else {
				if (this.paused) return this.updatePause();
				this.input.wasPressed(`menu`) && this.lock === 0 ? (this.paused = !0, this.pauseSel = 0, this.pauseView = `main`, this.sfx(`select`)) : (this.updateWorld(e, this.lock === 0), Math.floor(this.time / 5) !== Math.floor((this.time - e) / 5) && this.persist());
			}
		}
	}
	mainOptions() {
		let e = [{
			id: `new`,
			label: `Neues Spiel`
		}];
		return ve() && e.push({
			id: `continue`,
			label: `Fortsetzen`
		}), e.push({
			id: `story`,
			label: `Geschichte`
		}, {
			id: `chapters`,
			label: `Kapitel`
		}, {
			id: `controls`,
			label: `Steuerung`
		}), e;
	}
	menuParas() {
		return this.menu === `chapterStory` ? bi[this.chapterSel].story ?? [] : vi;
	}
	overviewPages() {
		return this.menu === `chapterStory` && bi[this.chapterSel].tasks ? 2 : 0;
	}
	storyPagesList() {
		let e = [];
		this.menuParas().forEach((t, n) => {
			n && e.push(``), e.push(...this.wrap(t, 262, 9));
		});
		let t = [];
		for (let n = 0; n < e.length; n += 9) {
			let r = e.slice(n, n + 9);
			for (; r.length && r[0] === ``;) r.shift();
			t.push(r);
		}
		return t;
	}
	updateMenu() {
		let e = this.input, t = e.wasPressed(`up`), n = e.wasPressed(`down`), r = e.wasPressed(`action`), i = e.wasPressed(`menu`), a = (e) => {
			this.menu = e, this.sfx(`confirm`);
		};
		switch (this.menu) {
			case `main`: {
				let e = this.mainOptions();
				if (this.menuSel = Math.min(this.menuSel, e.length - 1), (t || n) && (this.menuSel = (this.menuSel + (t ? e.length - 1 : 1)) % e.length, this.sfx(`select`)), !r) return;
				let i = e[this.menuSel].id;
				(i === `new` || i === `continue`) && !kCurrentUser() ? (this.sfx(`select`), this.onNeedAccount?.()) : i === `new` ? ve() ? (this.menuSel = 1, a(`confirmNew`)) : (this.sfx(`confirm`), this.startNew()) : i === `continue` ? (this.sfx(`confirm`), this.continueGame()) : i === `story` ? (this.storyPage = 0, a(`story`)) : i === `chapters` ? (this.chapterSel = 0, this.menuSave = ye(), a(`chapters`)) : a(`controls`);
				return;
			}
			case `confirmNew`:
				(t || n) && (this.menuSel = 1 - this.menuSel, this.sfx(`select`)), i && (this.menu = `main`), r && (this.menuSel === 0 ? (this.sfx(`confirm`), this.startNew()) : (this.menu = `main`, this.menuSel = 0));
				return;
			case `story`:
			case `chapterStory`: {
				let t = this.storyPagesList().length + this.overviewPages(), n = this.menu === `story` ? `main` : `chapters`;
				e.wasPressed(`left`) && this.storyPage > 0 && (this.storyPage--, this.sfx(`select`)), (e.wasPressed(`right`) || r) && (this.storyPage < t - 1 ? (this.storyPage++, this.sfx(`select`)) : r && (this.menu = n)), i && (this.menu = n);
				return;
			}
			case `chapters`:
				(t || n) && (this.chapterSel = (this.chapterSel + (t ? bi.length - 1 : 1)) % bi.length, this.sfx(`select`)), r && bi[this.chapterSel].story ? (this.storyPage = 0, a(`chapterStory`)) : (i || r) && (this.menu = `main`);
				return;
			case `controls`:
				(i || r) && (this.menu = `main`);
				return;
		}
	}
	updatePages(e) {
		let t = this.pages;
		t.t += e, t.t > .6 && this.input.wasPressed(`action`) && (this.sfx(`blip`), t.i++, t.t = 0, t.i >= t.list.length && (this.pages = null, t.resolve()));
	}
	pauseOptions() {
		switch (this.pauseView) {
			case `settings`: return [
				...Ba.map((e) => ({
					id: `vol_${e.kind}`,
					label: e.label
				})),
				{
					id: `mute`,
					label: `Ton: ${this.audio.muted ? `aus` : `an`}`
				},
				{
					id: `back`,
					label: `Zurück`
				}
			];
			case `admin`: return [
				{
					id: `jump`,
					label: `Kapitel/Abschnitt springen`
				},
				{
					id: `god`,
					label: `Unverwundbar: ${this.god ? `an` : `aus`}`
				},
				{
					id: `items`,
					label: `Gegenstände & Fragmente …`
				},
				{
					id: `achAll`,
					label: `Achievements freischalten …`
				},
				{
					id: `achReset`,
					label: `Achievements zurücksetzen`
				},
				{
					id: `users`,
					label: `Benutzer verwalten`
				},
				{
					id: `back`,
					label: `Zurück`
				}
			];
			case `adminItems`: return [
				...kItemNames.map(([e, t]) => ({
					id: `item_${e}`,
					label: `${this.save.items[e] ? `✓` : `○`} ${t}`
				})),
				{
					id: `frag`,
					label: `Erinnerungsfragmente: ${this.save.fragments}/5`
				},
				{
					id: `heal`,
					label: `Herzen auffüllen`
				},
				{
					id: `allItems`,
					label: `Alle geben`
				},
				{
					id: `back`,
					label: `Zurück`
				}
			];
			case `adminAch`: return [
				...this.achievements().map((e, t) => ({
					id: `ach_${t}`,
					label: `${e.done ? `✓` : `○`} ${e.name}`
				})),
				{
					id: `achAllOn`,
					label: `Alle freischalten`
				},
				{
					id: `back`,
					label: `Zurück`
				}
			];
			case `adminAchReset`: return [{
				id: `yes`,
				label: `Ja`
			}, {
				id: `no`,
				label: `Nein`
			}];
			case `adminCh`: return [...bi.map((e, t) => ({
				id: `ch${t + 1}`,
				label: e.title
			})), {
				id: `back`,
				label: `Zurück`
			}];
			case `adminSec`: return [...bi[this.adminCh - 1].sections.map((e, t) => ({
				id: `sec${t + 1}`,
				label: `Abschnitt ${t + 1}: ${e}`
			})), {
				id: `back`,
				label: `Zurück`
			}];
			default: {
				let e = [
					{
						id: `resume`,
						label: `Weiterspielen`
					},
					{
						id: `settings`,
						label: `Einstellungen`
					},
					{
						id: `ach`,
						label: `Achievements (${this.achievements().filter((e) => e.done).length}/5)`
					}
				];
				return ee() && e.push({
					id: `admin`,
					label: `Admin`
				}), e.push({
					id: `quit`,
					label: `Speichern & zum Hauptmenü`
				}), e;
			}
		}
	}
	pauseGo(e, t = 0) {
		this.pauseView = e, this.pauseSel = t;
	}
	nudgeVolume(e, t) {
		let n = this.audio.volume(e);
		this.audio.setVolume(e, n + t), this.audio.volume(e) !== n && this.sfx(e === `sfx` ? `sword` : `select`);
	}
	updatePause() {
		let e = this.input;
		if (this.pauseView === `ach`) {
			(e.wasPressed(`menu`) || e.wasPressed(`action`)) && (this.pauseGo(`main`, 2), this.sfx(`select`));
			return;
		}
		let t = this.pauseOptions();
		this.pauseSel = Math.min(this.pauseSel, t.length - 1), e.wasPressed(`up`) && (this.pauseSel = (this.pauseSel + t.length - 1) % t.length), e.wasPressed(`down`) && (this.pauseSel = (this.pauseSel + 1) % t.length), (e.wasPressed(`up`) || e.wasPressed(`down`)) && this.sfx(`select`);
		let n = t[this.pauseSel].id;
		if (n.startsWith(`vol_`)) {
			let t = n.slice(4);
			e.wasPressed(`left`) && this.nudgeVolume(t, -1), e.wasPressed(`right`) && this.nudgeVolume(t, 1);
		}
		if (e.wasPressed(`menu`)) this.pauseView === `main` ? this.paused = !1 : this.pauseView === `adminSec` ? this.pauseGo(`adminCh`, this.adminCh - 1) : this.pauseView === `adminCh` ? this.pauseGo(`admin`, 0) : kAdminSubBack[this.pauseView] !== void 0 ? this.pauseGo(`admin`, kAdminSubBack[this.pauseView]) : this.pauseGo(`main`, this.pauseView === `settings` ? 1 : 3), this.sfx(`select`);
		else if (e.wasPressed(`action`) && !n.startsWith(`vol_`)) {
			if (this.sfx(`confirm`), n === `back`) this.pauseView === `adminSec` ? this.pauseGo(`adminCh`, this.adminCh - 1) : this.pauseView === `adminCh` ? this.pauseGo(`admin`, 0) : kAdminSubBack[this.pauseView] !== void 0 ? this.pauseGo(`admin`, kAdminSubBack[this.pauseView]) : this.pauseGo(`main`, this.pauseView === `settings` ? 1 : 3);
			else switch (this.pauseView) {
				case `main`:
					n === `resume` ? this.paused = !1 : n === `settings` ? this.pauseGo(`settings`) : n === `ach` ? this.pauseGo(`ach`) : n === `admin` && ee() ? this.pauseGo(`admin`) : n === `quit` && (this.persist(), this.toTitle());
					return;
				case `settings`:
					n === `mute` && this.audio.toggleMute();
					return;
				case `admin`:
					if (!ee()) return this.pauseGo(`main`);
					if (n === `jump`) this.pauseGo(`adminCh`);
					else if (n === `god`) this.god = !this.god;
					else n === `items` ? this.pauseGo(`adminItems`) : n === `achAll` ? this.pauseGo(`adminAch`) : n === `achReset` ? this.pauseGo(`adminAchReset`, 1) : n === `users` && this.onOpenUsers?.();
					return;
				case `adminItems`:
					if (!ee()) return this.pauseGo(`main`);
					if (n.startsWith(`item_`)) {
						let e = n.slice(5);
						this.save.items[e] = !this.save.items[e];
					} else if (n === `frag`) this.save.fragments = (this.save.fragments + 1) % 6;
					else if (n === `heal`) this.save.hp = this.save.maxHp;
					else if (n === `allItems`) {
						for (let [e] of kItemNames) this.save.items[e] = !0;
						this.save.fragments = 5, this.save.hp = this.save.maxHp;
					}
					we(this.save);
					return;
				case `adminAch`:
					if (!ee()) return this.pauseGo(`main`);
					n === `achAllOn` ? kAchSet(this, -1, !0) : n.startsWith(`ach_`) && (() => {
						let e = Number(n.slice(4));
						kAchSet(this, e, !this.achievements()[e].done);
					})();
					return;
				case `adminAchReset`:
					if (!ee()) return this.pauseGo(`main`);
					n === `yes` && kAchSet(this, -1, !1), this.pauseGo(`admin`, 4);
					return;
				case `adminCh`:
					this.adminCh = Number(n.slice(2)), this.pauseGo(`adminSec`);
					return;
				case `adminSec`:
					if (!ee()) return this.pauseGo(`main`);
					this.resume(k(this.adminCh, Number(n.slice(3))));
					return;
			}
		}
	}
	achievements() {
		let e = xe(), t = this.save, n = t.flags, r = (!!e.endingA || !e._reset && !!n.endingA) && (!!e.endingB || !e._reset && !!n.endingB);
		return [
			{
				name: `Alle fünf Erinnerungsfragmente`,
				hint: `Finde alle fünf Erinnerungsfragmente.`,
				done: !!e.fragments || !e._reset && t.fragments >= 5
			},
			{
				name: `Das vollständige Licht der Erinnerung`,
				hint: `Vereine die fünf Fragmente.`,
				done: !!e.light || !e._reset && !!n.fullLight
			},
			{
				name: `Die Wahrheit über ${w}s Vergangenheit`,
				hint: `Erfahre im Herzen des Archivs die ganze Wahrheit.`,
				done: !!e.truth || !e._reset && t.step >= 81
			},
			{
				name: `Zwei unterschiedliche Spielenden`,
				hint: `Erlebe beide Enden (${(e.endingA || !e._reset && n.endingA ? 1 : 0) + (e.endingB || !e._reset && n.endingB ? 1 : 0)}/2).`,
				done: r
			},
			{
				name: `Ein abgeschlossenes Abenteuer`,
				hint: `Beende die Hauptgeschichte.`,
				done: !!e.complete || !e._reset && !!n.gameComplete
			}
		];
	}
	updateDialogue(e) {
		let t = this.dialogue, n = t.pages[t.page].join(` `).length;
		if (t.chars < n) {
			let r = Math.floor(t.chars);
			t.chars = Math.min(n, t.chars + e * (t.style === `voice` || t.style === `dark` ? 28 : 48)), Math.floor(t.chars) !== r && t.style !== `system` && this.blipCount++ % 3 == 0 && this.sfx(`blip`), this.input.wasPressed(`action`) && (t.chars = n);
			return;
		}
		let r = t.page === t.pages.length - 1;
		r && t.options ? ((this.input.wasPressed(`up`) || this.input.wasPressed(`down`)) && (t.sel = (t.sel + 1) % t.options.length, this.sfx(`select`)), this.input.wasPressed(`action`) && (this.sfx(`confirm`), this.dialogue = null, t.resolve(t.sel))) : this.input.wasPressed(`action`) && (r ? (this.dialogue = null, t.resolve(0)) : (t.page++, t.chars = 0));
	}
	tileAt(e, t) {
		return e < 0 || t < 0 || e >= this.map.w || t >= this.map.h ? `` : this.grid[t][e];
	}
	setTile(e, t, n) {
		this.grid[t]?.[e] !== void 0 && (this.grid[t][e] = n);
	}
	warpAt(e, t) {
		return this.map.warps.find((n) => n.x === e && n.y === t && (!n.flag || this.save.flags[n.flag]));
	}
	solidTile(e, t) {
		let n = this.tileAt(e, t);
		return n === `` ? !0 : Ha.has(n) ? !this.warpAt(e, t) : n === `5` ? !this.save.flags.orderSolved : n === `6` ? !this.save.flags.blocksSolved : n === `7` ? !this.save.flags.klangSolved : n === `>` ? !this.save.flags.signs3 : n === `;` ? !this.save.flags.cleared_maze : sa(n);
	}
	blockAt(e, t) {
		return this.blocks.find((n) => Math.round(n.x / 16) === e && Math.round(n.y / 16) === t);
	}
	boxSolid(e, t, n, r, i = !1) {
		let a = Math.floor(e / 16), o = Math.floor((e + n - .01) / 16), s = Math.floor(t / 16), c = Math.floor((t + r - .01) / 16);
		for (let e = s; e <= c; e++) for (let t = a; t <= o; t++) if (this.solidTile(t, e)) return !0;
		for (let i of this.blocks) if (e < i.x + 16 && e + n > i.x && t < i.y + 16 && t + r > i.y) return !0;
		let l = this.boss;
		if (l && l.phase !== `dying` && e < l.x + 20 && e + n > l.x - 20 && t < l.y + 18 && t + r > l.y - 18) return !0;
		if (!i) {
			for (let i of this.npcs) if (e < i.x + 13 && e + n > i.x + 3 && t < i.y + 15 && t + r > i.y + 8) return !0;
		}
		return !1;
	}
	pbox(e = this.p.x, t = this.p.y) {
		return [
			e + 3,
			t + 8,
			10,
			7
		];
	}
	movePlayer(e, t) {
		let n = this.p, r = !1;
		if (e) {
			let [i, a, o, s] = this.pbox(n.x + e, n.y);
			this.boxSolid(i, a, o, s) ? (r = !0, t || this.nudge(`y`, e)) : n.x += e;
		}
		if (t) {
			let [i, a, o, s] = this.pbox(n.x, n.y + t);
			this.boxSolid(i, a, o, s) ? (r = !0, e || this.nudge(`x`, t)) : n.y += t;
		}
		return r;
	}
	nudge(e, t) {
		let n = this.p;
		for (let r = 1; r <= 6; r++) for (let i of [-1, 1]) {
			let [a, o, s, c] = this.pbox(n.x + (e === `x` ? i * r : t), n.y + (e === `y` ? i * r : t)), [l, u] = this.pbox(n.x + (e === `x` ? i : 0), n.y + (e === `y` ? i : 0));
			if (!this.boxSolid(a, o, s, c) && !this.boxSolid(l, u, s, c)) {
				e === `x` ? n.x += i : n.y += i;
				return;
			}
		}
	}
	updateWorld(e, t) {
		let n = this.p, r = this.input;
		n.inv = Math.max(0, n.inv - e), n.moving = !1;
		let i = !1;
		if (n.kbt > 0) n.kbt -= e, this.movePlayer(n.kbx * e, 0), this.movePlayer(0, n.kby * e);
		else if (t && n.attack <= 0) {
			let t = +!!r.isDown(`right`) - !!r.isDown(`left`), a = +!!r.isDown(`down`) - !!r.isDown(`up`);
			if (t || a) {
				let o = Va[n.dir];
				t && o[0] === t || a && o[1] === a || (n.dir = t && a ? r.heldAt(t > 0 ? `right` : `left`) > r.heldAt(a > 0 ? `down` : `up`) ? t > 0 ? `right` : `left` : a > 0 ? `down` : `up` : t ? t > 0 ? `right` : `left` : a > 0 ? `down` : `up`);
				let s = Math.hypot(t, a);
				t /= s, a /= s;
				let c = this.movePlayer(t * Ra * e, 0), l = this.movePlayer(0, a * Ra * e);
				n.moving = !0, n.walk += e, !c && !l || t && a || (i = this.tryPush(e));
			}
			r.wasPressed(`action`) && !this.tryInteract() && this.save.items.sword && (n.attack = za, this.struck = !1, this.sfx(`sword`));
		}
		i || (n.push = 0), n.moving || (n.walk = 0), n.attack > 0 && (n.attack -= e, this.swordHits());
		for (let [t, n] of this.glowTiles) n - e <= 0 ? this.glowTiles.delete(t) : this.glowTiles.set(t, n - e);
		if (t) {
			let [e, t, r, i] = this.pbox(), a = Math.floor((e + r / 2) / 16), o = Math.floor((t + i / 2) / 16);
			this.tileAt(a, o) === `%` && ca(a, o, this.time) && n.inv <= 0 && (this.hurt(n.x + 8, n.y - 6, 1), this.sfx(`root`));
			let s = Math.floor((e + r / 2) / 16), c = Math.floor((t + i / 2) / 16), l = this.warpAt(s, c);
			if (l) {
				this.warp(l.to, l.tx, l.ty, l.dir);
				return;
			}
			let u = `${s},${c}`;
			if (u !== this.lastTile) {
				this.lastTile = u, this.tileAt(s, c) === `ţ` && this.litPath.add(u);
				let e = ra(this, this.tileAt(s, c), s, c);
				if (e) {
					this.cutscene(e);
					return;
				}
			}
		}
		this.updateBlocks(e), this.updateNpcs(e), this.updateEnemies(e, t), this.updateBoss(e, t), this.updatePickups(e), this.updateParticles(e);
		let a = n.x + 8 - 160, o = n.y + 8 - 96;
		this.cam.x += (this.clampCam(a, this.map.w * 16, 320) - this.cam.x) * Math.min(1, e * 10), this.cam.y += (this.clampCam(o, this.map.h * 16, 192) - this.cam.y) * Math.min(1, e * 10);
	}
	clampCam(e, t, n) {
		return t <= n ? (t - n) / 2 : Math.max(0, Math.min(t - n, e));
	}
	snapCamera() {
		this.cam.x = this.clampCam(this.p.x + 8 - 160, this.map.w * 16, 320), this.cam.y = this.clampCam(this.p.y + 8 - 96, this.map.h * 16, 192);
	}
	tryPush(e) {
		let t = this.p, [n, r] = Va[t.dir], [i, a, o, s] = this.pbox(), c = Math.floor((i + o / 2 + n * 10) / 16), l = Math.floor((a + s / 2 + r * 10) / 16), u = this.blockAt(c, l);
		if (!u || u.anim || this.map.id === `pruefung` && this.save.flags.blocksSolved) return !1;
		if (t.push += e, t.push < .3) return !0;
		t.push = 0;
		let d = c + n, f = l + r;
		return this.solidTile(d, f) || this.blockAt(d, f) || (u.anim = {
			fx: u.x,
			fy: u.y,
			tx: d * 16,
			ty: f * 16,
			t: 0
		}, this.sfx(`push`)), !0;
	}
	updateBlocks(e) {
		for (let t of this.blocks) {
			if (!t.anim) continue;
			let n = t.anim;
			if (n.t = Math.min(1, n.t + e / .22), t.x = n.fx + (n.tx - n.fx) * n.t, t.y = n.fy + (n.ty - n.fy) * n.t, n.t >= 1 && (t.anim = null, this.tileAt(Math.round(t.x / 16), Math.round(t.y / 16)) === `4`)) {
				let e = ia(this);
				e && this.cutscene(e);
			}
		}
	}
	facingPoint() {
		let [e, t, n, r] = this.pbox(), [i, a] = Va[this.p.dir];
		return [e + n / 2 + i * 10, t + r / 2 + a * 10];
	}
	tryInteract() {
		if (this.boss) return !1;
		let [e, t] = this.facingPoint(), n = this.npcs.find((n) => e >= n.x + 1 && e < n.x + 15 && t >= n.y + 2 && t < n.y + 17);
		if (n) return this.cutscene(() => n.def.talk(this)), !0;
		let r = Math.floor(e / 16), i = Math.floor(t / 16), a = this.tileAt(r, i);
		if (a === `M`) {
			let e = this.npcs.find((e) => e.def.id === `sela`);
			if (e) return this.cutscene(() => e.def.talk(this)), !0;
		}
		return Ui(this.map.id, a) && !(Ha.has(a) && this.warpAt(r, i)) ? (this.cutscene(() => Gi(this, a, r, i)), !0) : !1;
	}
	swordBox() {
		let { x: e, y: t, dir: n } = this.p;
		return n === `up` ? [
			e + 1,
			t - 10,
			14,
			16
		] : n === `down` ? [
			e + 1,
			t + 10,
			14,
			16
		] : n === `left` ? [
			e - 12,
			t + 3,
			16,
			13
		] : [
			e + 12,
			t + 3,
			16,
			13
		];
	}
	burst(e, t, n, r, i, a, o = 0) {
		for (let s = 0; s < n; s++) this.parts.push({
			x: e,
			y: t,
			vx: (Math.random() - .5) * i,
			vy: (Math.random() - .5) * i - o,
			life: a,
			max: a,
			color: r[s % r.length],
			size: s % 3 == 0 ? 1 : 2,
			grav: 0
		});
	}
	swordHits() {
		let [e, t, n, r] = this.swordBox();
		for (let i = Math.floor(t / 16); i <= Math.floor((t + r) / 16); i++) for (let t = Math.floor(e / 16); t <= Math.floor((e + n) / 16); t++) {
			let e = this.tileAt(t, i);
			if (e === `&`) {
				this.grid[i][t] = this.map.cutTo, this.save.flags[`crack_${t}_${i}`] = !0, this.sfx(`cut`), this.sfx(`secret`), this.shakeT = .25, this.burst(t * 16 + 8, i * 16 + 8, 16, [
					`#4a5062`,
					`#6a7088`,
					`#23273a`
				], 100, .7);
				continue;
			}
			if (e === `+` && !this.struck) {
				this.struck = !0, this.glowTiles.set(`${t},${i}`, .6);
				let e = bn(this, t);
				e && this.cutscene(e);
				continue;
			}
			if (e === `ł` && !this.struck) {
				this.struck = !0, this.glowTiles.set(`${t},${i}`, .8);
				let e = _i(this, t, i);
				e && this.cutscene(e);
				continue;
			}
			if (e !== `b`) continue;
			let n = this.map.hidden[`${t},${i}`];
			this.grid[i][t] = n ?? this.map.cutTo, this.sfx(`cut`), n && this.sfx(`secret`);
			for (let e = 0; e < 10; e++) this.parts.push({
				x: t * 16 + 8,
				y: i * 16 + 8,
				vx: (Math.random() - .5) * 90,
				vy: -Math.random() * 70,
				life: .6,
				max: .6,
				color: e % 2 ? `#3f9445` : `#5cb25a`,
				size: 2,
				grav: 200
			});
			this.drop(t * 16 + 4, i * 16 + 4, .35);
		}
		for (let i of this.enemies) if (!(i.kbt > 0 || i.hp <= 0) && (i.kind !== `shadow` || this.shadowAwake()) && e < i.x + 14 && e + n > i.x + 2 && t < i.y + 15 && t + r > i.y + 4) {
			i.hp--, i.flash = .25;
			let [e, t] = Va[this.p.dir], n = i.kind === `shadow` ? 110 : 160;
			i.kbx = e * n, i.kby = t * n, i.kbt = .18, this.sfx(i.hp <= 0 ? `defeat` : `hit`), i.hp <= 0 && (i.kind === `moos` ? this.burst(i.x + 8, i.y + 10, 18, [`#bff6ff`, `#c8ff9a`], 80, 1.1, 30) : i.kind === `wisp` || i.kind === `shadow` || i.kind === `shade` ? this.burst(i.x + 8, i.y + 8, i.kind === `shadow` ? 40 : 16, [
				`#2a1440`,
				`#7a4fc0`,
				`#bff6ff`
			], i.kind === `shadow` ? 140 : 80, 1, 20) : this.burst(i.x + 8, i.y + 10, 12, [`#ffffff`, `#ffd877`], 80, .5), i.kind === `shadow` ? this.shakeT = .6 : this.drop(i.x + 4, i.y + 6, .8));
		}
		let i = this.boss;
		if (i && i.phase === `copies`) {
			for (let a of this.copies) if (e < a.x + 14 && e + n > a.x + 2 && t < a.y + 15 && t + r > a.y + 2) {
				a.real ? (i.hp--, i.flash = .45, this.sfx(`bosshit`), this.shakeT = .3, this.burst(a.x + 8, a.y + 8, 24, [
					`#c08cff`,
					`#2a1440`,
					`#ffffff`
				], 140, .8), this.bossPhase(i, i.hp <= 0 ? `dying` : `waves`)) : (this.sfx(`defeat`), this.burst(a.x + 8, a.y + 8, 14, [`#2a1440`, `#4a3060`], 90, .6), this.copies = this.copies.filter((e) => e !== a));
				break;
			}
		}
		if (i && i.phase === `crystal` && i.flash <= 0 && !(i.kind === `shadowlord` && i.shield)) {
			let a = i.x - 7, o = i.y + 4;
			e < a + 14 && e + n > a && t < o + 14 && t + r > o && (i.hp--, i.hits++, i.flash = .45, this.sfx(`bosshit`), this.shakeT = .2, this.burst(i.x, i.y + 10, 14, [
				`#c08cff`,
				`#ff5ad0`,
				`#ffffff`
			], 120, .6), i.hp <= 0 ? (i.phase = `dying`, i.t = 0, this.hazards = [], this.shots = [], this.sfx(`defeat`), this.shakeT = 1) : i.hits >= (i.kind === `origin` ? 1 : 2) && this.bossPhase(i, this.firstPhase(i)));
		}
		let a = this.enemies;
		this.enemies = this.enemies.filter((e) => e.hp > 0 || e.kbt > 0);
		for (let e of a) {
			if (!e.group || e.hp > 0 || this.save.flags[`cleared_${e.group}`] || this.enemies.some((t) => t.group === e.group && t.hp > 0)) continue;
			this.save.flags[`cleared_${e.group}`] = !0;
			let t = aa(this, e.group);
			t && this.cutscene(t);
		}
	}
	drop(e, t, n) {
		if (Math.random() > n) return;
		let r = this.save.hp < this.save.maxHp && Math.random() < .4;
		this.pickups.push({
			x: e,
			y: t,
			kind: r ? `heart` : `shell`,
			t: 0,
			z: 0,
			vz: 60
		});
	}
	updatePickups(e) {
		let [t, n, r, i] = this.pbox();
		for (let a of this.pickups) a.t += e, a.vz -= 260 * e, a.z = Math.max(0, a.z + a.vz * e), a.z === 0 && (a.vz = Math.abs(a.vz) > 30 ? -a.vz * .4 : 0), t < a.x + 8 && t + r > a.x && n < a.y + 8 && n + i > a.y - 2 && (a.t = 99, a.kind === `heart` ? (this.heal(2), this.sfx(`heart`)) : (this.addShells(1), this.sfx(`shell`)));
		this.pickups = this.pickups.filter((e) => e.t < 10);
	}
	updateParticles(e) {
		for (let t of this.parts) t.life -= e, t.x += t.vx * e, t.y += t.vy * e, t.vy += t.grav * e;
		this.parts = this.parts.filter((e) => e.life > 0);
		for (let t of this.map.decor) t.kind === `smoke` && Math.random() < e * 3 && this.parts.push({
			x: t.x * 16 + 4 + Math.random() * 4,
			y: t.y * 16,
			vx: 4 + Math.random() * 4,
			vy: -10 - Math.random() * 6,
			life: 2.5,
			max: 2.5,
			color: `#e8eaf0`,
			size: 2 + Math.random() * 2,
			grav: 0,
			soft: !0
		});
	}
	updateNpcs(e) {
		for (let t of this.npcs) {
			if (t.t += e, t.path.length) {
				let [n, r] = t.path[0], i = n - t.x, a = r - t.y, o = Math.hypot(i, a), s = 55 * e;
				o <= s ? (t.x = n, t.y = r, t.path.shift(), t.path.length || (t.hx = t.x, t.hy = t.y, t.done?.(), t.done = void 0)) : (t.x += i / o * s, t.y += a / o * s);
				continue;
			}
			if (!t.def.wander || this.dialogue) continue;
			if (t.wt -= e, t.wt <= 0) {
				t.wt = 1 + Math.random() * 2;
				let e = Math.random();
				t.wvx = e < .25 ? 20 : e < .5 ? -20 : 0;
			}
			let n = t.x + t.wvx * e, [r, i, a, o] = this.pbox(), s = r < n + 13 && r + a > n + 3 && i < t.y + 15 && i + o > t.y + 8;
			Math.abs(n - t.hx) < t.def.wander * 16 && !this.boxSolid(n + 3, t.y + 8, 10, 7, !0) && !s ? t.x = n : t.wvx = 0;
		}
	}
	updateLuma(e) {
		let t = this.lumaS;
		if (!t.on) return;
		let n = t.tx, r = t.ty;
		if (t.follow) {
			let [e] = Va[this.p.dir];
			n = this.p.x + 8 - e * 12 - 10, r = this.p.y - 6;
		}
		let i = Math.min(1, e * (t.follow ? 3 : 2.5));
		if (t.x += (n - t.x) * i, t.y += (r - t.y) * i, !t.follow && t.done && Math.hypot(n - t.x, r - t.y) < 2) {
			let e = t.done;
			t.done = null, e();
		}
		Math.random() < e * 8 && this.parts.push({
			x: t.x + (Math.random() - .5) * 6,
			y: t.y + (Math.random() - .5) * 6,
			vx: 0,
			vy: 6,
			life: .6,
			max: .6,
			color: `#e8fdff`,
			size: 1,
			grav: 0
		});
	}
	sandAt(e, t) {
		return this.tileAt(Math.floor(e / 16), Math.floor(t / 16)) === `s`;
	}
	updateEnemies(e, t) {
		let [n, r, i, a] = this.pbox();
		for (let o of this.enemies) {
			o.t += e, o.flash = Math.max(0, o.flash - e);
			let s = 0, c = 0, l = this.p.x - o.x, u = this.p.y - o.y, d = Math.hypot(l, u) || 1;
			if (o.kbt > 0) o.kbt -= e, s = o.kbx * e, c = o.kby * e;
			else if (o.kind === `moos`) {
				let n = Math.hypot(o.x - o.hx, o.y - o.hy);
				if (t && d < 80 && n < 64) {
					let e = o.t % 1.1 < .45;
					o.vx = e ? l / d * 46 : 0, o.vy = e ? u / d * 46 : 0;
				} else n > 4 ? (o.vx = (o.hx - o.x) / n * 25, o.vy = (o.hy - o.y) / n * 25) : o.vx = o.vy = 0;
				s = o.vx * e, c = o.vy * e;
			} else if (o.kind === `wisp`) t && d < 110 ? (o.vx = l / d * 30 + Math.sin(o.t * 3) * 14, o.vy = u / d * 30 + Math.cos(o.t * 3) * 14) : (o.vx = Math.sin(o.t) * 10, o.vy = Math.cos(o.t * .7) * 8), s = o.vx * e, c = o.vy * e;
			else if (o.kind === `shade`) t && d < 100 ? (o.vx = l / d * 34, o.vy = u / d * 34) : (o.vx = Math.sin(o.t * .8) * 12, o.vy = Math.cos(o.t * .6) * 12), s = o.vx * e, c = o.vy * e;
			else if (o.kind === `shadow`) t && this.shadowAwake() && (o.dash -= e, o.dash <= -2.2 ? (o.dash = .45, o.vx = l / d * 150, o.vy = u / d * 150) : o.dash <= 0 && (o.vx = l / d * 26, o.vy = u / d * 26), s = o.vx * e, c = o.vy * e);
			else {
				if (o.t > 1.2) {
					o.t = Math.random() * .6;
					let e = Math.random();
					o.vx = e < .4 ? 28 : e < .8 ? -28 : 0, o.vy = Math.random() < .3 ? Math.random() < .5 ? 16 : -16 : 0;
				}
				s = o.vx * e, c = o.vy * e;
			}
			let f = o.x + s, p = o.y + c;
			o.kind === `crab` ? this.sandAt(f + 3, p + 9) && this.sandAt(f + 12, p + 9) && this.sandAt(f + 3, p + 14) && this.sandAt(f + 12, p + 14) ? (o.x = f, o.y = p) : (o.vx = -o.vx, o.vy = -o.vy) : o.kind === `wisp` ? (o.x = f, o.y = p) : (this.boxSolid(f + 3, o.y + 8, 10, 7, !0) || (o.x = f), this.boxSolid(o.x + 3, p + 8, 10, 7, !0) || (o.y = p));
			let m = o.kind !== `shadow` || this.shadowAwake();
			t && m && o.hp > 0 && this.p.inv <= 0 && n < o.x + 13 && n + i > o.x + 3 && r < o.y + 14 && r + a > o.y + 6 && this.hurt(o.x + 8, o.y + 10, o.kind === `shadow` ? 2 : 1);
		}
	}
	bossPhase(e, t) {
		if (e.phase === `crystal` && t !== `dying` && this.save.hp < this.save.maxHp && this.pickups.push({
			x: (3 + Math.floor(Math.random() * 16)) * 16 + 4,
			y: 128,
			kind: `heart`,
			t: 0,
			z: 0,
			vz: 80
		}), e.phase === `gather` && this.lumaGather && (this.lumaGather = !1, this.lumaS.follow = !0), t === `echoes` && e.phase !== `roots` && e.cycle++, e.phase = t, e.t = 0, e.hits = 0, e.spawn = .5, e.shield = !0, this.copies = [], t === `copies` && this.spawnCopies(), t === `crystal` && this.sfx(e.kind === `root` ? `secret` : `shield`), t === `echoes`) {
			for (let [t, n, r] of [
				[
					`moos`,
					4,
					4
				],
				[
					`shade`,
					18,
					4
				],
				[
					`wisp`,
					5,
					8
				],
				[
					`moos`,
					17,
					8
				]
			].slice(0, e.cycle > 0 ? 3 : 4)) this.spawnEnemy(e.kind === `warden` && t === `moos` ? `wisp` : t, n, r, void 0, !0);
			this.sfx(`darkvoice`);
		}
		if (t === `gather`) {
			let t = [
				[3, 3],
				[19, 3],
				[3, 8],
				[19, 8],
				[7, 8],
				[15, 8],
				[6, 4],
				[16, 4]
			];
			for (let e = t.length - 1; e > 0; e--) {
				let n = Math.floor(Math.random() * (e + 1));
				[t[e], t[n]] = [t[n], t[e]];
			}
			e.orbs = t.slice(0, 3).map(([e, t]) => ({
				x: e * 16 + 8,
				y: t * 16 + 8,
				got: !1
			})), this.lumaS.on && (this.lumaGather = !0, this.lumaS.follow = !1, this.lumaS.done = null), this.sfx(`luma`);
		}
	}
	shadowAwake() {
		return this.map.id !== `pruefung` || !!this.save.flags.bossAwake;
	}
	firstPhase(e) {
		return e.kind === `root` ? `roots` : e.kind === `golem` ? `shards` : e.kind === `origin` || e.kind === `warden` ? `echoes` : `copies`;
	}
	updateBoss(e, t) {
		let n = this.boss;
		if (!n) return;
		n.t += e, n.flash = Math.max(0, n.flash - e);
		let [r, i, a, o] = this.pbox(), s = Math.floor((r + a / 2) / 16), c = Math.floor((i + o / 2) / 16);
		for (let n of this.hazards) {
			n.t += e;
			let r = n.kind === `wave` ? .97 : Ja;
			n.kind !== `safe` && n.kind !== `lightsafe` && t && n.t >= qa && n.t <= r && n.tx === s && n.ty === c && this.p.inv <= 0 && this.hurt(n.tx * 16 + 8, n.ty * 16 + 4, 1);
		}
		for (let n of this.copies) {
			n.t += e;
			let s = this.p.x - n.x, c = this.p.y - n.y, l = Math.hypot(s, c) || 1, u = n.x + s / l * 22 * e + Math.sin(n.t * 2) * 10 * e, d = n.y + c / l * 22 * e + Math.cos(n.t * 2) * 10 * e;
			this.boxSolid(u + 3, d + 8, 10, 7, !0) || (n.x = u, n.y = d), t && this.p.inv <= 0 && r < n.x + 13 && r + a > n.x + 3 && i < n.y + 15 && i + o > n.y + 8 && this.hurt(n.x + 8, n.y + 10, 1);
		}
		this.hazards = this.hazards.filter((e) => e.t < 1.35);
		for (let n of this.shots) n.t += e, n.x += n.vx * e, n.y += n.vy * e, t && this.p.inv <= 0 && n.x > r - 2 && n.x < r + a + 2 && n.y > i - 4 && n.y < i + o + 2 && (this.hurt(n.x - n.vx * .05, n.y - n.vy * .05, 1), n.t = 99);
		if (this.shots = this.shots.filter((e) => e.t < 4 && e.x > 16 && e.x < 352 && e.y > 32 && e.y < 160), n.phase === `dying`) {
			n.t > 2.2 && (this.boss = null, this.cutscene(() => gi(this)));
			return;
		}
		if (!t) return;
		n.phase !== `copies` && n.phase !== `echoes` && this.p.inv <= 0 && r < n.x + 22 && r + a > n.x - 22 && i < n.y + 20 && i + o > n.y - 20 && this.hurt(n.x, n.y, 2);
		let l = (e, t) => e >= 1 && e <= 21 && t >= 2 && t <= 9 && !(e >= 10 && e <= 12 && t <= 5), u = (e, t, n) => {
			l(e, t) && this.hazards.push({
				tx: e,
				ty: t,
				kind: n,
				t: 0
			});
		};
		if (n.spawn -= e, n.phase === `roots`) {
			if (n.spawn <= 0) {
				if (n.spawn = 1.2, Math.random() < .5) for (let e = 1; e <= 21; e++) u(e, c, `root`);
				else for (let e = 2; e <= 9; e++) u(s, e, `root`);
				setTimeout(() => this.boss && this.sfx(`root`), qa * 1e3);
			}
			n.t > 6 && this.bossPhase(n, `thorns`);
		} else if (n.phase === `thorns`) {
			if (n.spawn <= 0) {
				n.spawn = .6, u(s, c, `thorn`);
				for (let e = 0; e < 3; e++) u(s + Math.floor(Math.random() * 7) - 3, c + Math.floor(Math.random() * 5) - 2, `thorn`);
				setTimeout(() => this.boss && this.sfx(`thorn`), qa * 1e3);
			}
			n.t > 5.5 && this.bossPhase(n, `crystal`);
		} else if (n.phase === `shards`) {
			if (n.spawn <= 0) {
				n.spawn = 1.1;
				let e = Math.atan2(this.p.y + 12 - (n.y + 4), this.p.x + 8 - n.x);
				for (let t = -2; t <= 2; t++) {
					let r = e + t * .28;
					this.shots.push({
						x: n.x,
						y: n.y + 4,
						vx: Math.cos(r) * 95,
						vy: Math.sin(r) * 95,
						t: 0
					});
				}
				this.sfx(`shard`);
			}
			n.t > 6 && this.bossPhase(n, n.kind === `warden` ? `crystal` : `beams`);
		} else if (n.phase === `beams`) {
			if (n.spawn <= 0) {
				n.spawn = 2.6;
				let e = new Set();
				for (let t = 0; t < 3; t++) {
					let t = 2 + Math.floor(Math.random() * 18), n = 2 + Math.floor(Math.random() * 7);
					for (let [r, i] of [
						[0, 0],
						[1, 0],
						[0, 1],
						[1, 1]
					]) e.add(`${t + r},${n + i}`);
				}
				for (let t = 2; t <= 9; t++) for (let n = 1; n <= 21; n++) l(n, t) && this.hazards.push({
					tx: n,
					ty: t,
					kind: e.has(`${n},${t}`) ? `safe` : `beam`,
					t: -.9
				});
				setTimeout(() => this.boss && this.sfx(`beam`), 1650);
			}
			n.t > 7.5 && this.bossPhase(n, `crystal`);
		} else if (n.phase === `copies`) n.t > 14 && this.bossPhase(n, `waves`);
		else if (n.phase === `waves`) {
			if (n.spawn <= 0) {
				if (n.spawn = 1.7, Math.random() < .5) {
					let e = 2 + Math.floor(Math.random() * 7), t = Math.random() < .5;
					for (let n = 0; n < 21; n++) {
						let r = t ? 1 + n : 21 - n;
						for (let t = 2; t <= 9; t++) {
							if (!l(r, t)) continue;
							let i = t === e || t === e + 1;
							this.hazards.push({
								tx: r,
								ty: t,
								kind: i ? `safe` : `wave`,
								t: .15000000000000002 - n * .09
							});
						}
					}
				} else {
					let e = 2 + Math.floor(Math.random() * 17);
					for (let t = 0; t < 8; t++) {
						let n = 2 + t;
						for (let r = 1; r <= 21; r++) {
							if (!l(r, n)) continue;
							let i = r >= e && r <= e + 2;
							this.hazards.push({
								tx: r,
								ty: n,
								kind: i ? `safe` : `wave`,
								t: .15000000000000002 - t * .16
							});
						}
					}
				}
				this.sfx(`wave`);
			}
			n.t > 8 && this.bossPhase(n, `crystal`);
		} else if (n.phase === `echoes`) {
			let e = this.enemies.some((e) => e.dark && e.hp > 0);
			(n.t > 1.5 && !e || n.t > 28) && (this.enemies = this.enemies.filter((e) => !e.dark), this.bossPhase(n, n.kind === `warden` ? `shards` : `shift`));
		} else if (n.phase === `shift`) {
			if (n.spawn <= 0 && n.t < 9) {
				n.spawn = 3;
				let e = new Set();
				for (let t = 2; t <= 9; t++) for (let n = 1; n <= 21; n++) l(n, t) && Math.random() < .2 && e.add(`${n},${t}`);
				for (let t = 0; t < 20; t++) {
					let t = s + Math.floor(Math.random() * 5) - 2, n = c + Math.floor(Math.random() * 5) - 2;
					if (l(t, n) && (t !== s || n !== c) && !this.solidTile(t, n)) {
						e.add(`${t},${n}`);
						break;
					}
				}
				for (let t = 2; t <= 9; t++) for (let n = 1; n <= 21; n++) l(n, t) && !this.solidTile(n, t) && this.hazards.push({
					tx: n,
					ty: t,
					kind: e.has(`${n},${t}`) ? `lightsafe` : `crack`,
					t: -1.1
				});
				this.sfx(`rumble`), setTimeout(() => this.boss && this.sfx(`fall`), 1850);
			}
			n.t > 11 && this.bossPhase(n, `gather`);
		} else if (n.phase === `gather`) {
			let e = n.orbs.find((e) => !e.got);
			if (e && this.lumaGather && (this.lumaS.tx = e.x, this.lumaS.ty = e.y, Math.hypot(this.lumaS.x - e.x, this.lumaS.y - e.y) < 5 && (e.got = !0, this.sfx(`luma`), this.burst(e.x, e.y, 16, [
				`#fff2d0`,
				`#bff6ff`,
				`#ffffff`
			], 90, .7))), n.spawn <= 0) {
				n.spawn = 1.5;
				let e = Math.atan2(this.p.y + 12 - (n.y + 4), this.p.x + 8 - n.x);
				for (let t = -1; t <= 1; t++) {
					let r = e + t * .34;
					this.shots.push({
						x: n.x,
						y: n.y + 4,
						vx: Math.cos(r) * 80,
						vy: Math.sin(r) * 80,
						t: 0
					});
				}
				this.sfx(`shard`);
			}
			e || (this.shots = [], this.glow = 1, this.sfx(`awaken`), this.bossPhase(n, `crystal`));
		} else n.phase === `crystal` && n.t > (n.kind === `golem` ? 3.6 : n.kind === `shadowlord` ? 7 : n.kind === `origin` ? 5.5 : 4.5) && (n.kind === `golem` && this.sfx(`shield`), this.bossPhase(n, this.firstPhase(n)));
	}
	drawHazards() {
		let e = this.ctx;
		for (let t of this.shots) e.save(), e.translate(Math.round(t.x), Math.round(t.y)), e.rotate(t.t * 12), this.boss?.kind === `warden` ? (this.glowDot(0, 0, 6, `160, 220, 255`), e.fillStyle = `#bff6ff`, e.fillRect(-2, -2, 4, 4), e.fillStyle = `#ffffff`, e.fillRect(-1, -1, 2, 2)) : (e.fillStyle = `#4a4e56`, e.fillRect(-3, -2, 6, 4), e.fillStyle = `#9a9ea6`, e.fillRect(-2, -2, 3, 2)), e.restore();
		if (this.boss?.phase === `gather`) for (let t of this.boss.orbs) {
			if (t.got) continue;
			let n = t.y + Math.sin(this.time * 3 + t.x) * 2;
			this.glowDot(t.x, n, 12 + Math.sin(this.time * 6) * 2, `255, 240, 200`), e.fillStyle = `#fff2d0`, e.fillRect(Math.round(t.x) - 2, Math.round(n) - 2, 4, 4), e.fillStyle = `#ffffff`, e.fillRect(Math.round(t.x) - 1, Math.round(n) - 1, 2, 2);
		}
		for (let t of this.hazards) {
			let n = t.tx * 16, r = t.ty * 16;
			if (t.kind === `lightsafe`) {
				if (t.t > 1.2 || !this.inLight(t.tx, t.ty)) continue;
				e.fillStyle = `rgba(255, 230, 160, 0.25)`, e.fillRect(n + 1, r + 1, 14, 14), e.strokeStyle = `rgba(255, 220, 120, 0.95)`, e.lineWidth = 1, e.strokeRect(n + 1.5, r + 1.5, 13, 13);
				continue;
			}
			if (t.kind === `crack`) {
				if (t.t < qa) {
					let i = Math.max(0, Math.min(1, (t.t + 1.1) / 1.85));
					e.fillStyle = `rgba(10, 4, 20, ${.25 + i * .35})`, e.fillRect(n, r, 16, 16), e.fillStyle = `rgba(160, 112, 255, ${.3 + i * .5})`;
					let a = (t.tx * 7 + t.ty * 13) % 5;
					e.fillRect(n + 3 + a, r + 2, 1, Math.round(6 * i) + 2), e.fillRect(n + 3 + a, r + 8, Math.round(7 * i) + 1, 1), e.fillRect(n + 11 - a, r + 6, 1, Math.round(8 * i) + 1);
				} else e.fillStyle = `rgba(6, 2, 12, 0.95)`, e.fillRect(n, r, 16, 16), e.fillStyle = `rgba(122, 79, 192, 0.6)`, e.fillRect(n + 2, r + 2, 12, 1);
				continue;
			}
			if (t.kind === `safe`) {
				if (t.t > 1.2) continue;
				e.strokeStyle = `rgba(155, 227, 106, 0.9)`, e.lineWidth = 1, e.strokeRect(n + 1.5, r + 1.5, 13, 13);
				continue;
			}
			if (t.kind === `wave`) {
				if (t.t < .45 || t.t > .97) continue;
				t.t < qa ? (e.fillStyle = `rgba(120, 60, 180, 0.3)`, e.fillRect(n, r, 16, 16)) : (e.fillStyle = `rgba(30, 8, 50, 0.85)`, e.fillRect(n, r, 16, 16), e.fillStyle = `rgba(192, 140, 255, 0.8)`, e.fillRect(n, r + 7, 16, 2));
				continue;
			}
			if (t.kind === `beam`) {
				t.t < qa ? (e.fillStyle = `rgba(160, 112, 255, ${t.t < 0 ? .15 : .25 + .2 * Math.sin(t.t * 25)})`, e.fillRect(n, r, 16, 16)) : (e.fillStyle = `rgba(200, 160, 255, 0.75)`, e.fillRect(n, r, 16, 16), e.fillStyle = `rgba(255, 255, 255, 0.6)`, e.fillRect(n + 6, r, 4, 16));
				continue;
			}
			if (t.t < qa) {
				e.globalAlpha = .35 + .35 * Math.sin(t.t * 20), t.kind === `root` ? (e.fillStyle = `#2a1608`, e.fillRect(n + 2, r + 7, 12, 2), e.fillRect(n + 7, r + 3, 2, 10)) : (e.strokeStyle = `#a0ff80`, e.lineWidth = 1, e.beginPath(), e.ellipse(n + 8, r + 9, 6, 4, 0, 0, Math.PI * 2), e.stroke()), e.globalAlpha = 1;
				continue;
			}
			let i = Math.min(1, (t.t - qa) / .12);
			if (t.kind === `root`) for (let [t, a] of [
				[2, 12],
				[7, 15],
				[11, 10]
			]) {
				let o = Math.round(a * i);
				e.fillStyle = `#5a3a22`, e.fillRect(n + t, r + 15 - o, 3, o), e.fillStyle = `#7a5236`, e.fillRect(n + t, r + 15 - o, 1, o);
			}
			else for (let t of [
				3,
				7,
				11
			]) {
				let a = Math.round(11 * i);
				e.fillStyle = `#2f5a2a`, e.fillRect(n + t, r + 15 - a, 2, a), e.fillStyle = `#c8ff9a`, e.fillRect(n + t, r + 15 - a, 2, 1);
			}
		}
	}
	drawGolem(e) {
		let t = this.ctx, n = e.phase === `dying`, r = e.phase === `crystal`, i = Math.round(e.x), a = Math.round(e.y + (n ? e.t * 5 : 0) + Math.sin(this.time * 1.5));
		t.save(), n && (t.globalAlpha = Math.max(0, 1 - e.t / 2.2)), e.flash > 0 && Math.floor(e.flash * 20) % 2 == 0 && (t.globalAlpha *= .5), t.fillStyle = `rgba(20, 16, 30, 0.35)`, this.ellipse(i, a + 22, 24, 5);
		let o = `#6b6a4a`, s = `#4a4934`, c = `#8a8660`;
		t.fillStyle = s, t.fillRect(i - 15, a + 8, 9, 14), t.fillRect(i + 6, a + 8, 9, 14), t.fillStyle = o, t.fillRect(i - 14, a - 12, 28, 24), t.fillStyle = c, t.fillRect(i - 14, a - 12, 28, 3), t.fillStyle = `#3a4a8a`, t.fillRect(i - 10, a - 6, 2, 14), t.fillRect(i + 8, a - 6, 2, 14);
		for (let e of [-1, 1]) t.fillStyle = s, t.fillRect(i + e * 22 - 8, a - 16, 16, 14), t.fillStyle = c, t.fillRect(i + e * 22 - 8, a - 16, 16, 3), this.glowDot(i + e * 22, a - 8, 7, `160, 112, 255`), t.fillStyle = `#c08cff`, t.fillRect(i + e * 22 - 2, a - 10, 4, 4), t.fillStyle = o, t.fillRect(i + e * 22 - 5, a - 2, 10, 16), t.fillStyle = s, t.fillRect(i + e * 22 - 6, a + 12, 12, 5);
		t.fillStyle = s, t.fillRect(i - 6, a - 24, 12, 12), t.fillStyle = c, t.fillRect(i - 6, a - 24, 12, 2), this.glowDot(i, a - 18, 8, `200, 160, 255`), t.fillStyle = n ? `#bff6ff` : `#e0d0ff`, t.fillRect(i - 2, a - 19, 4, 3);
		let l = r ? .8 + Math.sin(this.time * 10) * .2 : .5;
		if (this.glowDot(i, a + 10, r ? 16 : 9, r ? `255, 90, 208` : `160, 112, 255`), t.fillStyle = e.flash > 0 ? `#ffffff` : `rgba(200, 140, 255, ${l})`, t.beginPath(), t.moveTo(i, a + 3), t.lineTo(i + 5, a + 10), t.lineTo(i, a + 17), t.lineTo(i - 5, a + 10), t.fill(), !n) {
			let n = r ? Math.max(0, 1 - e.t / 3.6) * Math.PI * 1.6 : 0;
			t.strokeStyle = `rgba(127, 232, 255, 0.85)`, t.lineWidth = 2, t.beginPath(), t.arc(i, a + 10, 10, Math.PI / 2 + n / 2, Math.PI / 2 - n / 2 + Math.PI * 2), t.stroke();
		}
		t.restore(), n || (t.fillStyle = `#1b1a2e`, t.fillRect(i - 20, a - 34, 40, 4), t.fillStyle = `#c08cff`, t.fillRect(i - 19, a - 33, Math.round(38 * e.hp / Wa), 2));
	}
	drawShadowlord(e) {
		let t = this.ctx, n = e.phase === `dying`, r = e.phase === `copies`, i = Math.round(e.x), a = Math.round(e.y + Math.sin(this.time * 1.3) * 2);
		t.save(), n ? t.globalAlpha = Math.max(0, 1 - e.t / 2.2) : r && (t.globalAlpha = .25), e.flash > 0 && Math.floor(e.flash * 20) % 2 == 0 && (t.globalAlpha *= .5), this.glowDot(i, a, 40, `90, 40, 140`);
		for (let e = 0; e < 9; e++) {
			let n = this.time * .8 + e * .7;
			t.fillStyle = e % 2 ? `rgba(20, 8, 34, 0.85)` : `rgba(40, 16, 64, 0.8)`, this.ellipse(i + Math.sin(n) * 12, a + Math.cos(n * 1.3) * 8 - 4, 14 - e % 3 * 2, 10);
		}
		t.strokeStyle = `rgba(40, 16, 64, 0.9)`, t.lineWidth = 4;
		for (let e of [-1, 1]) t.beginPath(), t.moveTo(i + e * 10, a), t.quadraticCurveTo(i + e * 26, a - 10 + Math.sin(this.time * 2) * 4, i + e * 30, a + 12), t.stroke();
		for (let e = 0; e < 6; e++) {
			let n = this.time * 1.5 + e * Math.PI / 3;
			t.fillStyle = `#bff6ff`, t.fillRect(Math.round(i + Math.cos(n) * 24), Math.round(a + Math.sin(n) * 14 - 4), 1, 1);
		}
		if (this.glowDot(i, a - 10, 10, `192, 140, 255`), t.fillStyle = `#e0c8ff`, t.fillRect(i - 5, a - 11, 3, 2), t.fillRect(i + 2, a - 11, 3, 2), e.phase === `crystal` || n) {
			let r = .8 + Math.sin(this.time * 10) * .2;
			this.glowDot(i, a + 6, 16, `255, 90, 208`), t.fillStyle = e.flash > 0 ? `#ffffff` : `rgba(220, 140, 255, ${r})`, this.ellipse(i, a + 6, 5, 5), e.shield && !n && (t.strokeStyle = `rgba(160, 112, 255, 0.9)`, t.lineWidth = 2, t.beginPath(), t.arc(i, a + 6, 10 + Math.sin(this.time * 6), 0, Math.PI * 2), t.stroke());
		}
		t.restore(), n || (t.fillStyle = `#1b1a2e`, t.fillRect(i - 20, a - 34, 40, 4), t.fillStyle = `#c08cff`, t.fillRect(i - 19, a - 33, Math.round(38 * e.hp / Wa), 2));
	}
	drawCopy(e) {
		let t = this.ctx, n = Math.round(e.x), r = Math.round(e.y);
		this.shadow(n + 8, r + 13), t.drawImage(this.sprites.heroShadow[Math.floor(e.t * 6) % 4], n, r), e.real && (t.fillStyle = `#d0a0ff`, t.fillRect(n + 6, r + 5, 1, 1), t.fillRect(n + 9, r + 5, 1, 1));
	}
	inLight(e, t) {
		if (!this.save.items.light) return !1;
		let n = (this.p.x + 8) / 16, r = (this.p.y + 12) / 16;
		return Math.hypot(e + .5 - n, t + .5 - r) <= Ka;
	}
	drawOriginShape(e, t, n, r, i, a = -1) {
		let o = this.ctx, s = this.time;
		o.save(), o.globalAlpha = n, this.glowDot(e, t - 4, 60, `150, 80, 230`), this.glowDot(e, t - 4, 34, `200, 140, 255`);
		let c = a >= 0 ? a * 30 : 0;
		for (let n = 0; n < 12; n++) {
			let r = s * .6 + n * .52, i = Math.sin(r) * 14 + Math.cos(n * 2.1) * c, a = Math.cos(r * 1.2) * 10 - 6 + Math.sin(n * 1.7) * c, l = 16 - n % 3 * 2;
			o.fillStyle = `rgba(150, 100, 220, 0.55)`, this.ellipse(e + i, t + a - 1, l + 1.5, 14.5), o.fillStyle = n % 2 ? `rgba(14, 6, 26, 0.95)` : `rgba(34, 14, 56, 0.95)`, this.ellipse(e + i, t + a, l, 13);
		}
		if (a < 0) {
			o.strokeStyle = `rgba(30, 12, 50, 0.95)`, o.lineWidth = 5;
			for (let n of [-1, 1]) o.beginPath(), o.moveTo(e + n * 14, t - 10), o.quadraticCurveTo(e + n * 34, t - 18 + Math.sin(s * 1.6) * 4, e + n * 36, t + 14), o.stroke();
			o.fillStyle = `rgba(20, 8, 36, 0.95)`, this.ellipse(e, t - 26, 10, 9), this.glowDot(e, t - 26, 10, `220, 200, 255`), o.fillStyle = `#f0e8ff`, o.fillRect(e - 5, t - 27, 3, 2), o.fillRect(e + 2, t - 27, 3, 2);
		}
		let l = [
			`#e8d0a0`,
			`#a8c8f0`,
			`#f0b0c8`,
			`#c8f0b0`,
			`#fff2d0`
		];
		for (let n = 0; n < 22; n++) {
			let r = s * (.4 + n % 4 * .15) + n * 1.9, i = 6 + n % 5 * 3 + c * 1.5, a = Math.round(e + Math.cos(r) * i), u = Math.round(t - 4 + Math.sin(r) * i * .7);
			o.fillStyle = l[n % l.length], o.fillRect(a, u, 2, 2);
		}
		if (r || i) {
			let n = .8 + Math.sin(s * 10) * .2;
			this.glowDot(e - .5, t + 11, 18, `255, 230, 160`), o.fillStyle = i ? `#ffffff` : `rgba(255, 240, 200, ${n})`, this.ellipse(e - .5, t + 11, 6, 6), o.fillStyle = `#ffffff`, o.fillRect(e - 2, t + 9, 3, 3);
		} else o.fillStyle = `#1a0a2a`, this.ellipse(e - .5, t + 11, 5, 5), o.fillStyle = `rgba(160, 112, 255, 0.6)`, o.fillRect(e - 1, t + 10, 2, 2);
		o.restore();
	}
	drawOrigin(e) {
		let t = e.phase === `dying`, n = Math.round(e.x), r = Math.round(e.y + Math.sin(this.time * 1.1) * 2), i = t ? Math.max(0, 1 - e.t / 2.2) : e.phase === `echoes` ? .45 : 1;
		if (e.flash > 0 && Math.floor(e.flash * 20) % 2 == 0 && (i *= .5), this.drawOriginShape(n, r, i, e.phase === `crystal`, e.flash > 0, t ? e.t : -1), !t) {
			let t = this.ctx, i = Ga(e.kind);
			t.fillStyle = `#1b1a2e`, t.fillRect(n - 24, r - 44, 48, 4), t.fillStyle = `#ffd27a`, t.fillRect(n - 23, r - 43, Math.round(46 * e.hp / i), 2);
			for (let e = 1; e < i; e++) t.fillStyle = `#1b1a2e`, t.fillRect(n - 23 + Math.round(46 * e / i), r - 43, 1, 2);
		}
	}
	drawWarden(e, t = !1) {
		let n = this.ctx, r = e.phase === `dying`, i = e.phase === `crystal`, a = Math.round(e.x), o = Math.round(e.y + Math.sin(this.time * 1.4) * 2);
		n.save(), r ? n.globalAlpha = Math.max(0, 1 - e.t / 2.2) : e.phase === `echoes` && (n.globalAlpha = .5), e.flash > 0 && Math.floor(e.flash * 20) % 2 == 0 && (n.globalAlpha *= .5), this.glowDot(a, o, 46, `90, 150, 220`), n.fillStyle = `rgba(20, 16, 30, 0.35)`, this.ellipse(a, o + 26, 22, 5), n.fillStyle = `#141c34`, n.beginPath(), n.moveTo(a, o - 30), n.quadraticCurveTo(a - 20, o - 8, a - 22, o + 22), n.lineTo(a + 22, o + 22), n.quadraticCurveTo(a + 20, o - 8, a, o - 30), n.fill();
		for (let e = -20; e <= 16; e += 6) n.fillRect(a + e, o + 22, 4, 2 + Math.round(Math.abs(Math.sin(this.time * 3 + e)) * 4));
		n.fillStyle = `#22305a`, n.beginPath(), n.moveTo(a, o - 30), n.quadraticCurveTo(a - 10, o - 6, a - 8, o + 22), n.lineTo(a - 3, o + 22), n.quadraticCurveTo(a - 5, o - 6, a, o - 30), n.fill(), n.fillStyle = `#05060e`, this.ellipse(a, o - 17, 7, 8), this.glowDot(a, o - 18, 9, `160, 220, 255`), n.fillStyle = `#cfefff`, n.fillRect(a - 4, o - 19, 2, 2), n.fillRect(a + 2, o - 19, 2, 2), n.strokeStyle = `#141c34`, n.lineWidth = 3;
		for (let e of [-1, 1]) n.beginPath(), n.moveTo(a + e * 10, o - 8), n.quadraticCurveTo(a + e * 18, o + 2, a + e * 6, o + 6), n.stroke();
		for (let e = 0; e < 7; e++) {
			let t = this.time * 1.2 + e * Math.PI * 2 / 7, r = a + Math.cos(t) * 32, i = o - 2 + Math.sin(t) * 16;
			this.glowDot(r, i, 6, `191, 246, 255`), n.fillStyle = `#e8fbff`, n.fillRect(Math.round(r) - 1, Math.round(i) - 1, 2, 2);
		}
		let s = i ? .8 + Math.sin(this.time * 10) * .2 : .5;
		n.fillStyle = `#5a4a2a`, n.fillRect(a - 5, o + 3, 10, 2), n.fillRect(a - 5, o + 17, 10, 2), n.fillRect(a - 1, o + 1, 2, 2), this.glowDot(a, o + 11, i ? 18 : 10, i ? `255, 230, 140` : `120, 170, 230`), n.fillStyle = e.flash > 0 ? `#ffffff` : i ? `rgba(255, 236, 170, ${s})` : `#2a3a6a`, n.fillRect(a - 4, o + 5, 8, 12), i && (n.fillStyle = `#ffffff`, n.fillRect(a - 1, o + 8, 2, 5)), n.restore(), r || t || (n.fillStyle = `#1b1a2e`, n.fillRect(a - 20, o - 44, 40, 4), n.fillStyle = `#9fe0ff`, n.fillRect(a - 19, o - 43, Math.round(38 * e.hp / Wa), 2));
	}
	drawK6Figure(e, t) {
		let n = this.ctx, r = Math.round(t + Math.sin(this.time * 1.5) * 1.5);
		n.save(), n.globalAlpha = this.k6Fig, this.glowDot(e, r, 44, `70, 40, 110`), n.fillStyle = `rgba(20, 8, 34, 0.85)`, n.beginPath(), n.moveTo(e - 12, r - 10), n.lineTo(e - 19, r + 22), n.lineTo(e - 8, r + 18), n.fill(), n.beginPath(), n.moveTo(e + 12, r - 10), n.lineTo(e + 19, r + 22), n.lineTo(e + 8, r + 18), n.fill(), n.fillStyle = `#1a1824`, n.fillRect(e - 7, r + 8, 5, 14), n.fillRect(e + 2, r + 8, 5, 14), n.fillStyle = `#2a2838`, n.fillRect(e - 10, r - 10, 20, 20), n.fillStyle = `#3e3a52`, n.fillRect(e - 10, r - 10, 20, 3), n.fillRect(e - 1, r - 7, 2, 16), n.fillStyle = `#34304a`, n.fillRect(e - 15, r - 12, 7, 7), n.fillRect(e + 8, r - 12, 7, 7), n.fillStyle = `#1f1d2c`, n.fillRect(e - 14, r - 5, 4, 14), n.fillRect(e + 10, r - 5, 4, 14), n.fillStyle = `#2a2838`, n.fillRect(e - 7, r - 24, 14, 13), n.fillStyle = `#3e3a52`, n.fillRect(e - 7, r - 24, 14, 2), n.fillStyle = `#0a0810`, n.fillRect(e - 5, r - 19, 10, 3);
		let i = .7 + Math.sin(this.time * 5) * .3;
		this.glowDot(e, r - 18, 9, `200, 220, 255`), n.fillStyle = `rgba(225, 240, 255, ${i})`, n.fillRect(e - 4, r - 19, 3, 2), n.fillRect(e + 1, r - 19, 3, 2), n.fillStyle = `#ffffff`, n.fillRect(e - 3, r - 18, 1, 1), n.fillRect(e + 3, r - 19, 1, 1), n.restore();
	}
	drawK7Tower(e, t) {
		let n = this.ctx, r = this.time, i = !!this.save.flags.k7TowerOpen, a = 128, o = (e) => 50 - (t - e) / a * 16;
		this.glowDot(e, t - a + 20, 70, i ? `255, 220, 150` : `200, 190, 255`), n.fillStyle = `#4a4068`, n.beginPath(), n.moveTo(e - 62, t), n.lineTo(e - 44, t - a), n.lineTo(e + 44, t - a), n.lineTo(e + 62, t), n.fill(), n.fillStyle = `#9a90c0`, n.beginPath(), n.moveTo(e - 50, t), n.lineTo(e - 34, t - a), n.lineTo(e + 34, t - a), n.lineTo(e + 50, t), n.fill(), n.fillStyle = `rgba(40, 30, 70, 0.35)`;
		for (let r = t - a + 6; r < t; r += 10) n.fillRect(e - o(r), r, o(r) * 2, 1);
		n.fillStyle = `rgba(255, 255, 255, 0.18)`, n.fillRect(e - 26, t - a, 6, a);
		for (let [o, s] of [[0, 40], [-18, 66], [18, 66], [0, 92]]) {
			let c = .7 + Math.sin(r * 2 + o + s) * .3;
			n.fillStyle = i ? `rgba(255, 233, 168, ${c})` : `rgba(200, 184, 255, ${c})`, n.fillRect(e + o - 3, t - s - 6, 6, 10), n.fillRect(e + o - 2, t - s - 8, 4, 2);
		}
		n.fillStyle = `#3a3058`, n.fillRect(e - 48, t - a - 10, 96, 10);
		for (let r = -40; r <= 40; r += 20) n.beginPath(), n.moveTo(r + e - 6, t - a - 10), n.lineTo(r + e, t - a - 24), n.lineTo(r + e + 6, t - a - 10), n.fill();
		let s = t - a - 30 + Math.sin(r * 1.5) * 2;
		this.glowDot(e, s, 22 + Math.sin(r * 3) * 4 + (this.glow > 0 ? 20 : 0), i || this.glow > 0 ? `255, 220, 150` : `200, 190, 255`), n.fillStyle = `#fff2d0`, this.ellipse(e, s, 5, 5), n.fillStyle = i ? `rgba(191, 246, 255, ${.75 + Math.sin(r * 4) * .2})` : `#1e1a2a`, n.fillRect(e - 15, t - 22, 30, 22), this.ellipse(e, t - 22, 15, 9), n.fillStyle = i ? `#e8fdff` : `#8a7a5a`, n.beginPath(), n.moveTo(e, t - 26), n.lineTo(e + 5, t - 19), n.lineTo(e, t - 12), n.lineTo(e - 5, t - 19), n.fill();
	}
	drawK7Crystal(e, t) {
		this.glowDot(e, t + 4, 54 + Math.sin(this.time * 2) * 6, `255, 214, 120`), this.drawBigCrystal(e, t);
	}
	drawK6Crystal(e, t) {
		if (!this.save.flags.k6Shatter) return this.drawBigCrystal(e, t);
		let n = this.ctx;
		this.glowDot(e, t + 8, 26, `160, 112, 255`);
		for (let [r, i, a, o] of [
			[-22, 10, 7, 9],
			[18, 6, 6, 11],
			[-12, 22, 5, 6],
			[14, 22, 8, 5],
			[-26, -6, 4, 7],
			[24, -4, 5, 6]
		]) n.fillStyle = `rgba(255, 236, 200, 0.85)`, n.beginPath(), n.moveTo(e + r, t + i - o), n.lineTo(e + r + a / 2, t + i), n.lineTo(e + r, t + i + 2), n.lineTo(e + r - a / 2, t + i), n.fill(), n.fillStyle = `rgba(255, 250, 235, 0.9)`, n.fillRect(e + r, t + i - o + 2, 1, o - 2);
	}
	drawK6Portal(e, t) {
		let n = this.ctx, r = this.time;
		this.glowDot(e, t, 30, `122, 79, 192`), n.fillStyle = `#0a0614`, this.ellipse(e, t, 13, 16), n.strokeStyle = `rgba(192, 140, 255, ${.6 + Math.sin(r * 4) * .3})`, n.lineWidth = 2, n.beginPath(), n.ellipse(e, t, 13, 16, 0, 0, Math.PI * 2), n.stroke();
		for (let i = 0; i < 8; i++) {
			let a = r * 2 + i * Math.PI / 4, o = 4 + (r * 6 + i * 3) % 9;
			n.fillStyle = i % 2 ? `#c08cff` : `#bff6ff`, n.fillRect(Math.round(e + Math.cos(a) * o), Math.round(t + Math.sin(a) * o * 1.2), 1, 1);
		}
	}
	drawK6City(e, t) {
		let n = this.ctx, r = t + Math.sin(this.time * .6 + e) * 3;
		if (e + 70 < this.cam.x || e - 20 > this.cam.x + 320 || r + 30 < this.cam.y || r - 60 > this.cam.y + 192) return;
		n.save(), n.globalAlpha = .45, this.glowDot(e + 24, r, 40, `150, 130, 230`), n.fillStyle = `#2a2450`, this.ellipse(e + 24, r + 4, 26, 6);
		for (let [i, a, o] of [
			[2, 18, 10],
			[13, 30, 9],
			[23, 22, 11],
			[35, 34, 8],
			[44, 14, 8]
		]) {
			n.fillStyle = `#3a3470`, n.fillRect(e + i, r - a, o, a), n.beginPath(), n.moveTo(e + i - 1, r - a), n.lineTo(e + i + o / 2, r - a - 7), n.lineTo(e + i + o + 1, r - a), n.fill(), n.fillStyle = `#ffe0a0`;
			for (let t = r - a + 4; t < r - 2; t += 7) n.fillRect(e + i + o / 2 - 1, t, 2, 2);
		}
		n.restore();
	}
	drawK6Door(e, t) {
		let n = this.ctx, r = this.save.flags, i = r.k6DoorOpen ? 5 : k6SymCount(this.save);
		r.k6DoorOpen && (this.glowDot(e, t + 10, 34, `255, 240, 210`), n.fillStyle = `rgba(255, 244, 220, 0.9)`, n.fillRect(e - 7, t + 1, 14, 15));
		for (let a = 0; a < 5; a++) {
			let o = e - 18 + a * 9, s = t + 9;
			n.fillStyle = `#1a1420`, n.fillRect(o - 2, s, 5, 5), a < i && (this.glowDot(o + .5, s + 2.5, 6 + Math.sin(this.time * 4 + a) * 1.5, `255, 220, 140`), n.fillStyle = `#ffd27a`, n.fillRect(o - 1, s + 1, 3, 3));
		}
	}
	drawBoss(e) {
		if (e.kind === `golem`) return this.drawGolem(e);
		if (e.kind === `shadowlord`) return this.drawShadowlord(e);
		if (e.kind === `origin`) return this.drawOrigin(e);
		if (e.kind === `warden`) return this.drawWarden(e);
		if (e.kind === `morvath`) return k9DrawMorvath(this, e);
		let t = this.ctx, n = e.phase === `dying`, r = e.phase === `crystal` ? 5 : 0, i = Math.round(+Math.sin(this.time * 2)), a = Math.round(e.x), o = Math.round(e.y + (n ? e.t * 6 : 0));
		t.save(), n && (t.globalAlpha = Math.max(0, 1 - e.t / 2.2)), e.flash > 0 && Math.floor(e.flash * 20) % 2 == 0 && (t.globalAlpha *= .5), t.fillStyle = `rgba(20, 16, 30, 0.35)`, this.ellipse(a, o + 22, 24, 5), t.fillStyle = `#3a2616`;
		for (let [e, n] of [
			[-19, 6],
			[13, 6],
			[-9, 5],
			[5, 5]
		]) t.fillRect(a + e, o + 6, n, 16);
		t.fillStyle = `#5a3a22`, this.ellipse(a, o + 4 + i, 23, 12), t.fillStyle = `#3a2616`;
		for (let e = -16; e <= 16; e += 6) t.fillRect(a + e, o - 4 + i, 1, 14);
		t.fillStyle = `#5f9a4a`, this.ellipse(a - 12, o - 4 + i, 6, 3), this.ellipse(a + 10, o - 6 + i, 7, 3), t.fillStyle = `#4a2e1a`, t.fillRect(a - 4, o - 18 + r, 8, 18), this.ellipse(a, o - 19 + r, 8, 6), t.fillRect(a - 3, o - 15 + r, 6, 6), t.strokeStyle = `#3a2616`, t.lineWidth = 2;
		for (let e of [-1, 1]) t.beginPath(), t.moveTo(a + e * 4, o - 23 + r), t.lineTo(a + e * 13, o - 36 + r), t.lineTo(a + e * 22, o - 40 + r), t.moveTo(a + e * 10, o - 31 + r), t.lineTo(a + e * 8, o - 42 + r), t.moveTo(a + e * 16, o - 37 + r), t.lineTo(a + e * 20, o - 48 + r), t.stroke();
		t.fillStyle = `#7fe86a`, t.fillRect(a - 21, o - 41 + r, 2, 2), t.fillRect(a + 19, o - 49 + r, 2, 2);
		let s = n ? `#bff6ff` : `#7fe8ff`;
		this.glowDot(a, o - 19 + r, 9, `127, 232, 255`), t.fillStyle = s, t.fillRect(a - 4, o - 20 + r, 2, 2), t.fillRect(a + 2, o - 20 + r, 2, 2);
		let c = e.phase === `crystal`, l = c ? .8 + Math.sin(this.time * 10) * .2 : .4;
		this.glowDot(a, o + 10, c ? 16 : 9, c ? `255, 90, 208` : `122, 79, 192`), t.fillStyle = e.flash > 0 ? `#ffffff` : c ? `rgba(220, 120, 255, ${l})` : `#3a1a5a`, t.beginPath(), t.moveTo(a, o + 3), t.lineTo(a + 5, o + 10), t.lineTo(a, o + 17), t.lineTo(a - 5, o + 10), t.fill(), t.restore(), n || (t.fillStyle = `#1b1a2e`, t.fillRect(a - 20, o - 56, 40, 4), t.fillStyle = `#c08cff`, t.fillRect(a - 19, o - 55, Math.round(38 * e.hp / Wa), 2));
	}
	hurt(e, t, n) {
		if (this.god) return;
		let r = this.p;
		this.save.hp = Math.max(0, this.save.hp - n), r.inv = 1.1;
		let i = r.x + 8 - e, a = r.y + 12 - t, o = Math.hypot(i, a) || 1;
		r.kbx = i / o * 170, r.kby = a / o * 170, r.kbt = .14, r.attack = 0, this.sfx(`hurt`), this.shakeT = .15, this.save.hp > 0 || this.cutscene(async () => {
			await this.fadeOut(.8), await this.system(`Dir wird schwarz vor Augen … Als du wieder zu dir kommst, hast du neue Kraft geschöpft.`), this.save.hp = this.save.maxHp, this.save.flags.bossAwake = !1, this.loadMap(this.map.id, this.entry.x, this.entry.y, this.entry.dir), await this.fadeIn(.8);
		});
	}
	render() {
		let e = this.ctx;
		if (this.targets = [], e.setTransform(this.k, 0, 0, this.k, 0, 0), e.imageSmoothingEnabled = !1, e.fillStyle = `#0b0a16`, e.fillRect(0, 0, 320, 192), this.mode === `title`) return this.renderMenu();
		if (this.mode !== `play`) return;
		e.save();
		let t = this.shakeT > 0 ? Math.round((Math.random() - .5) * 4) : 0, n = this.shakeT > 0 ? Math.round((Math.random() - .5) * 4) : 0, r = Math.round(this.cam.x) - t, i = Math.round(this.cam.y) - n;
		e.translate(-r, -i), this.renderWorld(r, i), e.restore(), this.map.indoor || this.renderFog(), k9Overlay(this, e), this.map.id === `elarion` && (e.fillStyle = k8Dark(this.save) ? `rgba(40, 10, 60, 0.32)` : `rgba(150, 120, 230, 0.12)`, e.fillRect(0, 0, 320, 192), this.save.step >= 121 && this.save.step <= 122 && k8DrawSign(e, this.time)), (this.map.id === `fluesterwald` || this.map.id === `namenlos`) && (e.fillStyle = `rgba(12, 28, 22, 0.28)`, e.fillRect(0, 0, 320, 192), this.renderFog());
		let a = Ai(this.map.id, this.save);
		a > 0 && this.renderDarkFog(a), (this.map.id === `herz` || this.map.id === `zeichenkammer` || this.map.id === `erinnerungsturm3` || this.map.id === `festung1`) && this.save.items.light && this.renderLight(), this.glow > 0 && (e.fillStyle = `rgba(120, 240, 255, ${Math.min(.35, this.glow * .25)})`, e.fillRect(0, 0, 320, 192)), this.visionS ? Ia(e, this.visionS.kind, this.visionS.t, Math.min(1, this.visionS.alpha)) : this.renderHud(), this.fade > 0 && (e.fillStyle = `rgba(6, 6, 14, ${this.fade})`, e.fillRect(0, 0, 320, 192)), this.pages && this.renderPages(), this.dialogue && this.renderDialogue(), this.bannerS && this.renderBanner(), this.paused && this.renderPause();
	}
	renderWorld(e, t) {
		let n = this.ctx, r = Math.max(0, Math.floor(e / 16)), i = Math.max(0, Math.floor(t / 16)), a = Math.min(this.map.w - 1, Math.floor((e + 320) / 16)), o = Math.min(this.map.h - 1, Math.floor((t + 192) / 16)), s = (e, t) => this.tileAt(e, t), c = this.save.flags, l = {
			sword: this.save.items.sword,
			gate: !!c.gateOpen,
			door: !!c.doorOpen,
			runes: !!c.pendantLit,
			trial: !!c.trialOpen,
			order: !!c.orderSolved,
			blocks: !!c.blocksSolved,
			pressed: $i(),
			signs: !!c.signs3,
			maze: !!c.cleared_maze,
			hatch: !!c.hatchOpen,
			stones: [
				`2_19`,
				`20_19`,
				`2_25`
			].every((e) => c[`klang_${e}`]),
			klang: !!c.klangSolved,
			seed: !!c.seed,
			panels: Ln(this.save),
			reveal: this.revealT > 0,
			lit: this.litPath,
			near: (e, t) => this.inLight(e, t)
		};
		for (let e = i; e <= o; e++) for (let t = r; t <= a; t++) this.tiles.draw(n, this.map, s, t, e, this.time, l);
		if (this.map.id === `dorf` && !this.save.items.pendant) {
			let e = +(Math.sin(this.time * 4) > 0);
			this.glowDot(120, 216, 8 + e * 2), n.drawImage(this.sprites.icon.pendant, 116, 212 - e);
		}
		if (this.map.id === `tempel` && this.save.step <= 34 && !this.boss) {
			let e = Math.sin(this.time * 3) * 2;
			this.glowDot(184, 82 + e, 14), n.drawImage(this.sprites.icon.fragment, 181, Math.round(78 + e));
		}
		if (this.map.id === `pruefung` && c.cleared_boss && !c.frag1) {
			let e = Math.sin(this.time * 3) * 2;
			this.glowDot(120, 34 + e, 14), n.drawImage(this.sprites.icon.fragment, 117, Math.round(30 + e));
		}
		let u = [];
		for (let e of this.map.decor) {
			e.kind === `fountain` && u.push({
				y: e.y * 16 + 30,
				f: () => this.drawFountain(e.x * 16, e.y * 16)
			}), e.kind === `ring` && u.push({
				y: e.y * 16 + 16,
				f: () => this.drawRing(e.x * 16, e.y * 16)
			}), e.kind === `machine` && u.push({
				y: e.y * 16 + 24,
				f: () => this.drawMachine(e.x * 16 + 8, e.y * 16 + 8)
			}), (e.kind === `ghosthouse` || e.kind === `ghostgarden` || e.kind === `ghostwoman`) && u.push({
				y: e.y * 16 + 30,
				f: () => this.drawGhost(e.kind, e.x * 16, e.y * 16)
			}), e.kind === `origingate` && u.push({
				y: e.y * 16 + 16,
				f: () => this.drawOriginGate(e.x * 16 + 8, e.y * 16 + 16)
			}), e.kind === `orbs` && u.push({
				y: -9999,
				f: () => this.drawOrbs(e.x * 16 + 8, e.y * 16 + 8)
			});
			let t = !!this.boss || this.map.id === `herz` && this.save.step === 83;
			e.kind === `bigcrystal` && u.push({
				y: t ? -9e3 : e.y * 16 + 26,
				f: () => this.drawBigCrystal(e.x * 16 + 8, e.y * 16 + 6)
			});
		}
		if (this.map.id === `herz`) {
			if (c.fragChamber && !c.frag5 && !this.boss) {
				let e = Math.sin(this.time * 3) * 2;
				this.glowDot(184, 100 + e, 14), n.drawImage(this.sprites.icon.fragment, 181, Math.round(97 + e));
			}
			if (this.save.step === 83 && !this.boss && u.push({
				y: 9999,
				f: () => this.drawOriginShape(184, 68, .35 + Math.sin(this.time * 2) * .1, !1, !1)
			}), c.darkOrb) {
				let e = 88 + Math.sin(this.time * 2) * 2;
				this.glowDot(136, e, 10, `120, 70, 180`), n.fillStyle = `#140a1e`, this.ellipse(136, e, 3, 3), n.fillStyle = `#7a4fc0`, n.fillRect(135, Math.round(e) - 1, 1, 1);
			}
		}
		if (k7Set.has(this.map.id)) for (let e of this.map.decor) e.kind === `k7tower` ? u.push({
			y: e.y * 16,
			f: () => this.drawK7Tower(e.x * 16, e.y * 16)
		}) : e.kind === `k7crystal` && u.push({
			y: e.y * 16 + 26,
			f: () => this.drawK7Crystal(e.x * 16 + 8, e.y * 16 + 8)
		});
		this.map.id === `elarion` && this.save.flags.k8Portal && this.save.step <= 122 && u.push({
			y: 190,
			f: () => this.drawK6Portal(320, 196)
		});
		this.map.id === `thronsaal` && u.push({
			y: 30,
			f: () => k9DrawThrone(this.ctx, this.time, this.save)
		});
		this.map.id === `festung2` && u.push({
			y: 0,
			f: () => k9DrawSparks(this)
		});
		if (k6Set.has(this.map.id)) {
			for (let e of this.map.decor) e.kind === `k6crystal` ? u.push({
				y: e.y * 16 + 26,
				f: () => this.drawK6Crystal(e.x * 16 + 8, e.y * 16 + 8)
			}) : e.kind === `k6city` ? u.push({
				y: -9999,
				f: () => this.drawK6City(e.x * 16, e.y * 16)
			}) : e.kind === `k6door` && u.push({
				y: -9e3,
				f: () => this.drawK6Door(e.x * 16 + 8, e.y * 16)
			});
			this.map.id === `heiligtum` && c.k6Portal && u.push({
				y: -8e3,
				f: () => this.drawK6Portal(184, 72)
			}), this.map.id === `heiligtum` && this.k6Fig > 0 && u.push({
				y: 9999,
				f: () => this.drawK6Figure(184, 50)
			}), this.map.id === `seelenhalle` && !this.boss && (this.save.step === 96 || this.save.step === 97) && u.push({
				y: 9999,
				f: () => this.drawWarden({
					x: 184,
					y: 68,
					phase: `idle`,
					t: 0,
					flash: 0,
					hp: Wa
				}, !0)
			}), this.map.id === `zwischenwelt` && this.save.step === 92 && this.glowDot(264, 68, 22 + Math.sin(this.time * 4) * 4, `255, 230, 160`);
		}
		this.drawHazards();
		for (let [e, t] of this.glowTiles) {
			let [n, r] = e.split(`,`).map(Number);
			this.glowDot(n * 16 + 8, r * 16 + 2, 10 + t * 16);
		}
		let d = fn(this.save, this.map.id);
		if (d) {
			let e = d[1] * 16 + 8 + Math.sin(this.time * 3) * 2;
			this.glowDot(d[0] * 16 + 8, e, 14 + Math.sin(this.time * 5) * 3, `255, 210, 140`), n.fillStyle = `#fff2d0`, this.ellipse(d[0] * 16 + 8, e, 2, 2);
		}
		let f = this.boss;
		f && u.push({
			y: f.y + 20,
			f: () => this.drawBoss(f)
		});
		for (let e of this.copies) u.push({
			y: e.y + 15,
			f: () => this.drawCopy(e)
		});
		let p = gr(this.map.id);
		p && Math.abs(this.p.x / 16 - p[0]) < 3 && this.p.y / 16 - p[1] < 4 && (n.globalAlpha = .6, n.drawImage(this.sprites.hero.down[0], p[0] * 16, p[1] * 16), n.globalAlpha = 1, this.glowDot(p[0] * 16 + 8, p[1] * 16 + 9, 6 + Math.sin(this.time * 4), `255, 200, 103`));
		for (let e of this.blocks) u.push({
			y: e.y + 15,
			f: () => this.drawBlock(e)
		});
		for (let e of this.npcs) u.push({
			y: e.y + 15,
			f: () => this.drawNpc(e)
		});
		for (let e of this.enemies) u.push({
			y: e.y + 14,
			f: () => this.drawEnemy(e)
		});
		for (let e of this.pickups) u.push({
			y: e.y + 7,
			f: () => this.drawPickup(e)
		});
		u.push({
			y: this.p.y + 15,
			f: () => this.drawPlayer()
		}), u.sort((e, t) => e.y - t.y);
		for (let e of u) e.f();
		this.lumaS.on && this.drawLuma();
		for (let e of this.parts) n.globalAlpha = Math.min(1, e.life / e.max + .2) * (e.soft ? .45 : 1), n.fillStyle = e.color, n.fillRect(Math.round(e.x), Math.round(e.y), e.size, e.size);
		n.globalAlpha = 1;
	}
	glowDot(e, t, n, r = `150, 245, 255`) {
		let i = this.ctx, a = i.createRadialGradient(e, t, 0, e, t, n);
		a.addColorStop(0, `rgba(${r}, 0.7)`), a.addColorStop(1, `rgba(${r}, 0)`), i.fillStyle = a, i.fillRect(e - n, t - n, n * 2, n * 2);
	}
	shadow(e, t, n = 10) {
		let r = this.ctx;
		r.fillStyle = `rgba(20, 16, 30, 0.28)`, r.fillRect(e - n / 2 + 1, t, n - 2, 1), r.fillRect(e - n / 2, t + 1, n, 2), r.fillRect(e - n / 2 + 1, t + 3, n - 2, 1);
	}
	ellipse(e, t, n, r) {
		let i = this.ctx;
		i.beginPath(), i.ellipse(e, t, n, r, 0, 0, Math.PI * 2), i.fill();
	}
	drawPlayer() {
		let e = this.ctx, t = this.p, n = Math.round(t.x), r = Math.round(t.y);
		if (this.shadow(n + 8, r + 13), t.inv > 0 && Math.floor(this.time * 16) % 2 == 0) return;
		let i = this.sprites.hero[t.dir], a = t.moving ? Math.floor(t.walk * 8) % 4 : 0;
		t.attack > 0 && t.dir === `up` && this.drawSword();
		let o = this.save.flags.pendantLit;
		if ((this.glow > 0 || o) && this.save.items.pendant) {
			let e = this.awakenT > 0 ? 18 : this.glow > 0 ? 9 : 4;
			this.glowDot(n + 8, r + 9, e + Math.sin(this.time * (o ? 3 : 10)) * (o && this.glow <= 0 ? .8 : 2));
		}
		if (e.drawImage(i[t.attack > 0 ? 1 : a], n, r), t.attack > 0 && t.dir !== `up` && this.drawSword(), this.awakenT > 0) for (let t = 0; t < 3; t++) {
			let i = ((3 - this.awakenT) * .9 + t * .33) % 1;
			e.save(), e.globalAlpha = (1 - i) * .8, e.strokeStyle = `#bff6ff`, e.lineWidth = 1.5, e.beginPath(), e.ellipse(n + 8, r + 9, 6 + i * 70, 4 + i * 45, 0, 0, Math.PI * 2), e.stroke(), e.restore();
		}
		if (this.holdItem) {
			let t = this.sprites.icon[this.holdItem];
			this.glowDot(n + 8, r - 6, 12), e.drawImage(t, n + 8 - Math.floor(t.width / 2), r - 10 - Math.floor(t.height / 2));
		}
	}
	drawSword() {
		let e = this.ctx, t = this.p, n = 1 - Math.max(0, t.attack) / za, r = {
			right: 0,
			down: Math.PI / 2,
			left: Math.PI,
			up: -Math.PI / 2
		}[t.dir], i = Math.min(1, n / .55), a = r - 1.7 * (1 - i) * (t.dir === `left` || t.dir === `down` ? -1 : 1);
		e.save(), e.translate(Math.round(t.x) + 8 + Va[t.dir][0] * 3, Math.round(t.y) + 10 + Va[t.dir][1] * 2), e.rotate(a), i < 1 && (e.globalAlpha = .35, e.fillStyle = `#ffffff`, e.beginPath(), e.arc(0, 0, 15, -.9, .1), e.arc(0, 0, 9, .1, -.9, !0), e.fill(), e.globalAlpha = 1), e.fillStyle = `#7a4a26`, e.fillRect(0, -1, 3, 2), e.fillStyle = `#e3a53c`, e.fillRect(3, -3, 2, 6), e.fillStyle = `#5d6577`, e.fillRect(5, -1.5, 11, 3), e.fillStyle = `#eef2f8`, e.fillRect(5, -1, 10, 2), e.fillRect(15, -.5, 2, 1), e.restore();
	}
	drawNpc(e) {
		let t = this.ctx, n = Math.round(e.x), r = Math.round(e.y);
		this.shadow(n + 8, r + 13);
		let i = e.path.length || e.wvx ? Math.floor(e.t * 8) % 2 : Math.floor(e.t * 1.6) % 2;
		if (e.def.ghost && (this.glowDot(n + 8, r + 8, 16, `170, 210, 255`), t.globalAlpha = .5 + Math.sin(this.time * 2 + e.hx) * .12), t.drawImage(this.sprites.npc[e.def.sprite], n, r - i), t.globalAlpha = 1, e.def.id === `garrik` && (t.fillStyle = `#6e4825`, t.fillRect(n + 14, r - 4, 1, 18), t.fillStyle = `#c9ced8`, t.fillRect(n + 13, r - 7, 3, 3)), e.def.news(this.save) && !this.dialogue) {
			let e = Math.floor(this.time * 4) % 2;
			t.fillStyle = `#1b1a2e`, t.fillRect(n + 6, r - 9 - e, 4, 7), t.fillStyle = `#f2c23c`, t.fillRect(n + 7, r - 8 - e, 2, 3), t.fillRect(n + 7, r - 4 - e, 2, 1);
		}
	}
	drawLuma() {
		let e = this.ctx, t = this.lumaS, n = Math.round(t.x), r = Math.round(t.y + Math.sin(this.time * 3) * 2), k = (this.k6LumaUntil ?? 0) > this.time;
		k && (e.save(), e.globalAlpha = .3 + Math.abs(Math.sin(this.time * 9)) * .55), this.glowDot(n, r, 14 + Math.sin(this.time * 5) * 2, `200, 250, 255`);
		let i = Math.abs(Math.sin(this.time * 12)) * 3;
		if (e.fillStyle = `rgba(220, 250, 255, 0.75)`, this.ellipse(n - 4, r - 1, 3, 1 + i * .5), this.ellipse(n + 4, r - 1, 3, 1 + i * .5), e.fillStyle = `#bff6ff`, this.ellipse(n, r, 2.6, 2.6), e.fillStyle = `#ffffff`, e.fillRect(n - 1, r - 1, 2, 2), k) {
			e.restore(), this.glowDot(n, r, 8, `255, 220, 140`), e.fillStyle = `#ffd27a`;
			for (let [t, i] of [
				[0, -2],
				[-1, -1],
				[1, -1],
				[-2, 0],
				[0, 0],
				[2, 0],
				[-1, 1],
				[1, 1],
				[0, 2]
			]) e.fillRect(n + t, r + i, 1, 1);
		}
	}
	drawBlock(e) {
		let t = this.ctx, n = Math.round(e.x), r = Math.round(e.y);
		t.fillStyle = `#1a1c26`, t.fillRect(n, r + 2, 16, 14), t.fillStyle = `#6a7088`, t.fillRect(n + 1, r, 14, 14), t.fillStyle = `#8a90a8`, t.fillRect(n + 1, r, 14, 2), t.fillStyle = `#4a5062`, t.fillRect(n + 1, r + 12, 14, 2), t.fillStyle = this.map.id === `pruefung` && this.save.flags.blocksSolved ? `#bff6ff` : `#3f8fa8`, t.fillRect(n + 6, r + 4, 4, 1), t.fillRect(n + 7, r + 5, 2, 4), t.fillRect(n + 5, r + 9, 6, 1);
	}
	drawEnemy(e) {
		let t = this.ctx, n = Math.round(e.x), r = Math.round(e.y);
		if (e.kind === `moos`) {
			this.shadow(n + 8, r + 13, 12);
			let i = e.vx !== 0 || e.vy !== 0, a = i ? Math.round(Math.abs(Math.sin(e.t * 7)) * 4) : 0, o = i ? a > 1 ? 0 : 1 : Math.floor(this.time * 2 + e.hx) % 2;
			e.dark && this.glowDot(n + 8, r + 8 - a, 14, `120, 60, 180`), t.drawImage(e.flash > 0 ? this.sprites.moosFlash[o] : e.dark ? this.sprites.moosDark[o] : this.sprites.moos[o], n, r - a), e.dark && (t.fillStyle = `#d0a0ff`, t.fillRect(n + 5, r + 8 - a, 1, 1), t.fillRect(n + 10, r + 8 - a, 1, 1));
			return;
		}
		if (e.kind === `crab`) {
			this.shadow(n + 8, r + 13, 12);
			let i = Math.floor(this.time * 6) % 2;
			t.drawImage(e.flash > 0 ? this.sprites.crabFlash[i] : this.sprites.crab[i], n, r);
			return;
		}
		let i = e.kind === `shadow`;
		i && !this.shadowAwake() && (t.globalAlpha = .35 + Math.sin(this.time * 2) * .15);
		let a = i ? 10 : e.kind === `shade` ? 7 : 5, o = n + 8, s = r + (i ? 6 : 8) + Math.sin(this.time * 4 + e.hx) * 1.5;
		this.shadow(o, r + 13, i ? 18 : 8), this.glowDot(o, s, a * 2.2, i ? `122, 79, 192` : `90, 40, 140`), t.fillStyle = e.flash > 0 ? `#ffffff` : `#140a1e`, this.ellipse(o, s, a, a * .95);
		for (let e = 0; e < (i ? 5 : 3); e++) {
			let n = this.time * 3 + e * 1.3, r = o + Math.sin(n) * a * .9;
			t.fillRect(Math.round(r) - 1, Math.round(s + a * .6), 2, Math.round((i ? 7 : 4) + Math.sin(n * 2) * 2));
		}
		t.fillStyle = e.flash > 0 ? `#ffffff` : `#2a1440`, this.ellipse(o - a * .3, s - a * .3, a * .4, a * .3), t.fillStyle = i ? `#ff5ad0` : `#c08cff`;
		let c = Math.round(s - (i ? 2 : 1));
		t.fillRect(Math.round(o - (i ? 4 : 2)), c, i ? 2 : 1, i ? 2 : 1), t.fillRect(Math.round(o + (i ? 2 : 1)), c, i ? 2 : 1, i ? 2 : 1), t.globalAlpha = 1, i && this.shadowAwake() && (t.fillStyle = `#1b1a2e`, t.fillRect(o - 12, r - 10, 24, 3), t.fillStyle = `#c08cff`, t.fillRect(o - 11, r - 9, Math.round(22 * e.hp / Ua.shadow), 1));
	}
	drawPickup(e) {
		if (e.t > 8 && Math.floor(e.t * 10) % 2) return;
		let t = Math.round(e.x), n = Math.round(e.y);
		this.shadow(t + 4, n + 6, 6), this.ctx.drawImage(e.kind === `heart` ? this.sprites.icon.heart : this.sprites.icon.shell, t, Math.round(n - e.z));
	}
	drawFountain(e, t) {
		let n = this.ctx, r = this.time;
		n.fillStyle = `#8c7a58`, this.ellipse(e + 16, t + 20, 15, 10), n.fillStyle = `#e1cf9f`, this.ellipse(e + 16, t + 18, 15, 10), n.fillStyle = `#b8a77f`, this.ellipse(e + 16, t + 18, 12, 7.5), n.fillStyle = `#3fa9c9`, this.ellipse(e + 16, t + 18, 11, 6.5);
		let i = r * 6 % 10;
		n.globalAlpha = 1 - i / 10, n.fillStyle = `#6fd0e6`, n.fillRect(e + 16 - i, t + 18 - i * .5, i * 2, 1), n.globalAlpha = 1, n.fillStyle = `#a8966c`, n.fillRect(e + 14, t + 6, 4, 12), n.fillStyle = `#e1cf9f`, n.fillRect(e + 15, t + 6, 1, 11), n.fillStyle = `#c9b78b`, this.ellipse(e + 16, t + 7, 6, 2.5);
		let a = t - 4 + Math.sin(r * 2) * 1.5;
		this.glowDot(e + 16, a, 14 + Math.sin(r * 3) * 2), n.fillStyle = `#2b8fb4`, this.ellipse(e + 16, a, 5.5, 5.5), n.fillStyle = `#7fe2f5`, this.ellipse(e + 16, a, 4.5, 4.5), n.fillStyle = `#e8fbff`, n.fillRect(e + 13, Math.round(a) - 3, 2, 2);
	}
	drawGhost(e, t, n) {
		let r = this.ctx, i = Math.hypot(this.p.x - t - 16, this.p.y - n - 16), a = Math.max(0, Math.min(.55, (i - 30) / 100));
		if (!(a <= .01)) {
			if (r.save(), r.globalAlpha = a * (.8 + Math.sin(this.time * 2) * .2), e === `ghosthouse`) r.fillStyle = `#c8b8f0`, r.fillRect(t, n + 14, 44, 24), r.beginPath(), r.moveTo(t - 4, n + 16), r.lineTo(t + 22, n - 2), r.lineTo(t + 48, n + 16), r.fill(), r.fillStyle = `#ffe0a0`, r.fillRect(t + 8, n + 22, 6, 6), r.fillRect(t + 30, n + 22, 6, 6), r.fillStyle = `#8a7ab8`, r.fillRect(t + 19, n + 26, 7, 12);
			else if (e === `ghostgarden`) {
				r.fillStyle = `#b8e0c0`;
				for (let e = 0; e < 5; e++) this.ellipse(t + e * 9, n + 20 + e % 2 * 4, 5, 4);
				r.fillStyle = `#f0c0e0`;
				for (let e = 0; e < 6; e++) r.fillRect(t + 2 + e * 7, n + 12 + e % 3 * 3, 2, 2);
				r.fillStyle = `#d0c0a0`, r.fillRect(t - 2, n + 30, 46, 2);
			} else r.fillStyle = `#f0e8ff`, r.beginPath(), r.moveTo(t + 5, n + 8), r.lineTo(t + 1, n + 26), r.lineTo(t + 15, n + 26), r.lineTo(t + 11, n + 8), r.fill(), this.ellipse(t + 8, n + 4, 4, 5), this.glowDot(t + 8, n + 14, 18, `230, 220, 255`);
			r.restore();
		}
	}
	drawMachine(e, t) {
		let n = this.ctx, r = this.time, i = !this.save.flags.machineSeal;
		this.glowDot(e, t, 34, `160, 112, 255`), n.fillStyle = `#2a2440`, this.ellipse(e, t + 14, 22, 8), n.strokeStyle = `#6a6090`, n.lineWidth = 3, n.beginPath(), n.ellipse(e, t, 20, 13, Math.sin(r * .5) * .2, 0, Math.PI * 2), n.stroke(), n.strokeStyle = `#4a4060`, n.lineWidth = 2, n.beginPath(), n.ellipse(e, t, 13, 20, Math.cos(r * .4) * .3, 0, Math.PI * 2), n.stroke();
		let a = t - 2 + Math.sin(r * 2) * 2;
		n.fillStyle = `#14081e`, n.beginPath(), n.moveTo(e, a - 10), n.lineTo(e + 6, a), n.lineTo(e, a + 10), n.lineTo(e - 6, a), n.fill(), n.fillStyle = `#7a3ab0`, n.fillRect(e - 1, a - 6, 2, 6), i && (n.strokeStyle = `rgba(160, 112, 255, ${.5 + Math.sin(r * 4) * .3})`, n.lineWidth = 1, n.strokeRect(e - 26, t - 22, 52, 44));
	}
	drawOriginGate(e, t) {
		let n = this.ctx, r = this.time, i = !!this.save.flags.originGate, a = i ? 4 : Math.min(4, this.save.vars.gateSlots ?? 0);
		if (i) {
			let i = n.createLinearGradient(0, t - 40, 0, t);
			i.addColorStop(0, `rgba(200, 180, 255, 0.9)`), i.addColorStop(1, `rgba(255, 240, 210, 0.95)`), n.fillStyle = i, n.fillRect(e - 17, t - 38, 34, 38);
			for (let i = 0; i < 6; i++) {
				let a = (r * .4 + i / 6) % 1;
				n.fillStyle = `#ffffff`, n.fillRect(Math.round(e - 14 + i * 11 % 28), Math.round(t - a * 36), 1, 1);
			}
			this.glowDot(e, t - 18, 36, `230, 220, 255`);
		} else n.fillStyle = `#2c2a26`, n.fillRect(e - 17, t - 38, 34, 38), n.fillStyle = `#3a362e`, n.fillRect(e - 1, t - 38, 2, 38);
		n.fillStyle = `#5e5a52`, n.fillRect(e - 30, t - 44, 13, 44), n.fillRect(e + 17, t - 44, 13, 44), n.fillRect(e - 30, t - 48, 60, 10), n.fillStyle = `#7a766c`, n.fillRect(e - 30, t - 48, 60, 2), n.fillRect(e - 30, t - 44, 2, 44), n.fillRect(e + 17, t - 44, 2, 44), n.fillStyle = `#3e3a34`;
		for (let r of [
			12,
			24,
			36
		]) n.fillRect(e - 30, t - r, 13, 1), n.fillRect(e + 17, t - r, 13, 1);
		for (let i = 0; i < 5; i++) {
			let o = e - 22 + i * 11, s = t - 45;
			n.fillStyle = `#1a1814`, n.fillRect(o - 2, s, 5, 5), i < a && (this.glowDot(o + .5, s + 2.5, 6 + Math.sin(r * 4 + i) * 1.5), n.fillStyle = `#7fe8ff`, n.fillRect(o - 1, s + 1, 3, 3));
		}
	}
	drawOrbs(e, t) {
		let n = this.ctx, r = this.time, i = [
			`255, 240, 210`,
			`200, 220, 255`,
			`255, 210, 230`,
			`210, 255, 220`,
			`230, 210, 255`
		], a = this.map.indoor ? 22 : 30;
		for (let o = 0; o < a; o++) {
			let a = o * 2.39996 + r * .05 * (o % 2 ? 1 : -1), s = 30 + o * 47 % (this.map.indoor ? 150 : 260), c = e + Math.cos(a) * s, l = t + Math.sin(a) * s * .6 + Math.sin(r * .8 + o) * 4;
			if (c < this.cam.x - 10 || c > this.cam.x + 320 + 10 || l < this.cam.y - 10 || l > this.cam.y + 192 + 10) continue;
			let u = i[o % i.length];
			this.glowDot(c, l, 6 + Math.sin(r * 2 + o) * 1.5, u), n.fillStyle = `rgba(${u}, 0.95)`, n.fillRect(Math.round(c) - 1, Math.round(l) - 1, 2, 2);
		}
	}
	drawBigCrystal(e, t) {
		let n = this.ctx, r = this.time, i = this.save.flags, a = this.map.id === `herz`, o = a && !i.darkOrb, s = t + Math.sin(r * 1.2) * 1.5;
		this.glowDot(e, s, 40, a ? o ? `160, 112, 255` : `200, 180, 255` : `255, 230, 180`), n.fillStyle = a ? `rgba(170, 150, 230, 0.9)` : `rgba(255, 236, 200, 0.92)`, n.beginPath(), n.moveTo(e, s - 26), n.lineTo(e + 18, s - 2), n.lineTo(e, s + 22), n.lineTo(e - 18, s - 2), n.fill(), n.fillStyle = a ? `rgba(220, 210, 255, 0.8)` : `rgba(255, 250, 235, 0.9)`, n.beginPath(), n.moveTo(e, s - 26), n.lineTo(e + 6, s - 2), n.lineTo(e, s + 22), n.lineTo(e - 6, s - 2), n.fill();
		for (let t = 0; t < 9; t++) {
			let i = r * (.6 + t % 3 * .2) + t * .7;
			n.fillStyle = [
				`#ffffff`,
				`#fff2d0`,
				`#c8e4ff`
			][t % 3], n.fillRect(Math.round(e + Math.cos(i) * 8), Math.round(s - 2 + Math.sin(i) * 12), 1, 1);
		}
		o && (n.strokeStyle = `#1a0a2a`, n.lineWidth = 1, n.beginPath(), n.moveTo(e - 4, s - 20), n.lineTo(e + 2, s - 10), n.lineTo(e - 3, s - 2), n.lineTo(e + 4, s + 8), n.moveTo(e + 9, s - 10), n.lineTo(e + 5, s - 2), n.moveTo(e - 12, s - 4), n.lineTo(e - 6, s + 4), n.stroke()), a && i.fragChamber && !i.frag5 && (n.fillStyle = `rgba(255, 248, 225, 0.95)`, n.fillRect(e - 4, s + 4, 8, 12));
	}
	drawRing(e, t) {
		let n = this.ctx, r = this.save.step === 17 || this.save.step === 18;
		n.fillStyle = `#4a4d57`, this.ellipse(e + 8, t + 14, 9, 4);
		let i = .6 + Math.sin(this.time * 2.4) * .25, a = r ? `255, 90, 120` : `127, 232, 255`;
		this.glowDot(e + 8, t + 2, 18 * i + 6, a), n.save(), n.strokeStyle = r ? `#ff7a9a` : `#7fe8ff`, n.lineWidth = 2, n.shadowColor = n.strokeStyle, n.shadowBlur = 6, n.beginPath(), n.ellipse(e + 8, t + 2, 6, 8, 0, 0, Math.PI * 2), n.stroke(), n.restore();
	}
	renderFog() {
		let e = this.ctx;
		for (let t = 0; t < 5; t++) {
			let n = (t * 97 + this.time * (6 + t * 2) - this.cam.x * .3) % 480 - 80, r = 20 + t * 38 + Math.sin(this.time * .3 + t) * 6, i = e.createRadialGradient(n, r, 0, n, r, 70);
			i.addColorStop(0, `rgba(235, 240, 248, 0.10)`), i.addColorStop(1, `rgba(235, 240, 248, 0)`), e.fillStyle = i, e.fillRect(n - 70, r - 70, 140, 140);
		}
	}
	renderDarkFog(e) {
		let t = this.ctx;
		t.fillStyle = `rgba(16, 6, 30, ${.58 * e})`, t.fillRect(0, 0, 320, 192);
		for (let n = 0; n < 10; n++) {
			let r = ((n * 71 - this.time * (8 + n * 3) - this.cam.x * .4) % 520 + 320 + 200) % 520 - 100, i = 10 + n * 28 + Math.sin(this.time * .5 + n) * 10, a = t.createRadialGradient(r, i, 0, r, i, 80);
			a.addColorStop(0, `rgba(6, 2, 14, ${.7 * e})`), a.addColorStop(1, `rgba(10, 4, 20, 0)`), t.fillStyle = a, t.fillRect(r - 80, i - 80, 160, 160);
		}
		let n = this.p.x + 8 - this.cam.x, r = this.p.y + 8 - this.cam.y, i = t.createRadialGradient(n, r, 10, n, r, 60);
		i.addColorStop(0, `rgba(191, 246, 255, ${.14 * e})`), i.addColorStop(1, `rgba(191, 246, 255, 0)`), t.fillStyle = i, t.fillRect(n - 70, r - 70, 140, 140);
	}
	renderLight() {
		let e = this.ctx, t = this.p.x + 8 - this.cam.x, n = this.p.y + 12 - this.cam.y, r = Ka * 16, i = e.createRadialGradient(t, n, r * .55, t, n, r * 1.15);
		i.addColorStop(0, `rgba(8, 4, 18, 0)`), i.addColorStop(1, `rgba(8, 4, 18, 0.5)`), e.fillStyle = i, e.fillRect(0, 0, 320, 192);
		let a = e.createRadialGradient(t, n, 4, t, n, r);
		a.addColorStop(0, `rgba(255, 230, 160, 0.12)`), a.addColorStop(1, `rgba(255, 230, 160, 0)`), e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
	}
	renderHud() {
		let e = this.ctx, t = this.save;
		for (let n = 0; n < t.maxHp / 2; n++) {
			let r = 5 + n * 9;
			e.drawImage(this.sprites.icon.heartEmpty, r, 5);
			let i = Math.max(0, Math.min(2, t.hp - n * 2));
			i === 2 ? e.drawImage(this.sprites.icon.heart, r, 5) : i === 1 && e.drawImage(this.sprites.icon.heart, 0, 0, 4, 7, r, 5, 4, 7);
		}
		let n = 6;
		for (let r of [
			`sword`,
			`pendant`,
			`key`,
			`planks`,
			`woodkey`,
			`seed`,
			`light`,
			`hstone`
		]) {
			if (!t.items[r]) continue;
			let i = this.sprites.icon[r];
			e.fillStyle = `rgba(11, 10, 22, 0.55)`, e.fillRect(n - 2, 15, 13, 12), r === `pendant` && t.flags.pendantLit && this.glowDot(n + 4.5, 21, 8 + Math.sin(this.time * 3) * 1.5), e.drawImage(i, n + Math.floor((9 - i.width) / 2), 16 + Math.floor((10 - i.height) / 2)), n += 15;
		}
		if (e.drawImage(this.sprites.icon.shell, 286, 5), this.text(String(t.shells).padStart(3, `0`), 296, 4, 8, `#ffffff`), t.step >= 11) for (let n = 0; n < 5; n++) {
			let r = 276 + n * 8;
			e.drawImage(n < t.fragments ? this.sprites.icon.fragment : this.sprites.icon.fragmentEmpty, r, 15);
		}
		if (!this.dialogue && !this.bannerS && this.fade < .5) {
			let n = Oi(t);
			this.font(7);
			let r = this.wrap(n, 128, 7).slice(0, 3), i = Math.min(142, Math.max(...r.map((t) => e.measureText(t).width)) + 12), a = this.objFlash > 0 && Math.floor(this.objFlash * 4) % 2 == 0, o = 202;
			e.fillStyle = a ? `rgba(227, 165, 60, 0.9)` : `rgba(11, 10, 22, 0.66)`, e.fillRect(o - i / 2, 4, i, 4 + r.length * 10), r.forEach((e, t) => this.text(e, o, 5.5 + t * 10, 7, a ? `#1b1a2e` : `#f3e6c4`, `center`, !1, a ? `` : `#0b0a16`));
		}
	}
	box(e, t, n, r, i = `#e3a53c`) {
		let a = this.ctx;
		a.fillStyle = `rgba(14, 14, 32, 0.92)`, a.fillRect(e, t, n, r), a.fillStyle = i, a.fillRect(e, t, n, 1), a.fillRect(e, t + r - 1, n, 1), a.fillRect(e, t, 1, r), a.fillRect(e + n - 1, t, 1, r), a.fillStyle = `rgba(255,255,255,0.08)`, a.fillRect(e + 2, t + 2, n - 4, 1);
	}
	renderDialogue() {
		let e = this.dialogue, t = this.fade < .5 && !this.visionS && this.p.y - this.cam.y > 192 * .55, n = t ? 22 : 136, r = {
			normal: `#e3a53c`,
			think: `#e3a53c`,
			voice: `#7fe8ff`,
			dark: `#c0406a`,
			luma: `#bff6ff`,
			system: `#9a93b8`
		}, i = {
			normal: `#ffffff`,
			think: `#d9d2ff`,
			voice: `#bff6ff`,
			dark: `#ffb0c8`,
			luma: `#e8fdff`,
			system: `#ffe9a8`
		}, a = r[e.style];
		if (this.box(10, n, 300, 50, a), e.speaker && e.style !== `system`) {
			this.font(8, !0);
			let t = this.ctx.measureText(e.speaker).width + 12;
			this.box(16, n - 9, t, 13, a);
			let r = e.style === `voice` || e.style === `luma` ? `#a8f4ff` : e.style === `dark` ? `#ff7a9a` : `#f2c23c`;
			this.font(8, !0);
			let i = this.ctx.measureText(`H`), o = i.actualBoundingBoxAscent, c = i.actualBoundingBoxDescent;
			this.text(e.speaker, 16 + t / 2, n - 9 + (13 - o - c) / 2 + o, 8, r, `center`, !0);
		}
		let o = Math.floor(e.chars), s = e.pages[e.page];
		if (s.forEach((t, r) => {
			let a = t.slice(0, Math.max(0, o));
			o -= t.length + 1;
			let s = e.style === `voice` || e.style === `dark` ? Math.sin(this.time * 3 + r) * .6 : 0;
			this.text(a, 17, n + 6 + r * 13.5 + s, 10, i[e.style]);
		}), !(e.chars < s.join(` `).length)) {
			if (e.page === e.pages.length - 1 && e.options) {
				this.font(8);
				let r = Math.max(...e.options.map((e) => this.ctx.measureText(`▶ ` + e).width)), i = Math.min(292, Math.max(92, Math.ceil(r) + 14)), a = 320 - i - 14, o = t ? n + 50 + 4 : n - e.options.length * 12 - 10;
				this.box(a, o, i, e.options.length * 12 + 6), e.options.forEach((t, n) => {
					this.text((n === e.sel ? `▶ ` : `   `) + t, a + 6, o + 4 + n * 12, 8, n === e.sel ? `#f2c23c` : `#ffffff`), this.clickTarget(a + 2, o + 2 + n * 12, i - 4, 12, () => e.sel = n);
				});
			} else Math.floor(this.time * 3) % 2 == 0 && this.text(`▼`, 298, n + 50 - 11, 7, a, `left`, !1, ``);
		}
	}
	renderPages() {
		let e = this.pages, t = this.ctx;
		t.fillStyle = `#06060e`, t.fillRect(0, 0, 320, 192), t.globalAlpha = Math.min(1, e.t / .6);
		let n = this.wrap(e.list[e.i] ?? ``, 262, 11), r = 96 - n.length * 15 / 2;
		n.forEach((e, t) => this.text(e, 160, r + t * 15, 11, `#e8e2f6`, `center`)), t.globalAlpha = 1, e.t > .6 && Math.floor(this.time * 2) % 2 == 0 && this.text(`▼`, 160, 172, 7, `#7fe8ff`, `center`, !1, ``);
	}
	renderBanner() {
		let e = this.bannerS, t = this.ctx;
		t.globalAlpha = Math.max(0, Math.min(1, e.t / .6, (e.dur - e.t) / .6)), t.fillStyle = `rgba(6, 6, 14, 0.75)`, t.fillRect(0, 66, 320, 60), t.fillStyle = `#e3a53c`, t.fillRect(40, 70, 240, 1), t.fillRect(40, 121, 240, 1), this.text(e.title, 160, 76, 16, `#f2c23c`, `center`, !0), this.text(e.sub, 160, 100, 10, `#bff6ff`, `center`), t.globalAlpha = 1;
	}
	renderPause() {
		let e = this.ctx;
		if (e.fillStyle = `rgba(6, 6, 14, 0.7)`, e.fillRect(0, 0, 320, 192), this.pauseView === `ach`) return this.renderAchievements();
		if (this.pauseView === `settings`) return this.renderSettings();
		if (this.pauseView !== `main`) return this.renderAdmin();
		this.box(50, 24, 220, 146), this.text(`Pause`, 160, 32, 12, `#f2c23c`, `center`, !0), this.text(bi[hi(this.save.step)].title, 160, 48, 7, `#bff6ff`, `center`), this.text(Si(this.save), 160, 57, 7, `#bff6ff`, `center`);
		let t = this.pauseOptions();
		t.forEach((e, t) => {
			let n = t === this.pauseSel ? `#f2c23c` : e.id === `admin` ? `#ff9ad8` : `#ffffff`;
			this.text((t === this.pauseSel ? `▶ ` : `   `) + e.label, 84, 70 + t * 13, 9, n), this.clickTarget(80, 69 + t * 13, 170, 13, () => this.pauseSel = t);
		});
		let n = 76 + t.length * 13;
		[
			`Laufen: Pfeiltasten / WASD`,
			`Aktion: Leertaste / E / Enter`,
			`Menü: Esc  ·  Ton: M`
		].forEach((e, t) => this.text(e, 160, n + t * 10, 7, `#9a93b8`, `center`));
	}
	renderSettings() {
		this.box(30, 14, 260, 164), this.text(`Einstellungen`, 160, 20, 11, `#f2c23c`, `center`, !0), this.text(`Sounds`, 160, 35, 8, `#bff6ff`, `center`);
		let e = this.pauseOptions();
		e.forEach((e, t) => {
			let n = 50 + t * 16, r = t === this.pauseSel;
			if (this.text((r ? `▶ ` : `   `) + e.label, 40, n, 8, r ? `#f2c23c` : `#ffffff`), this.clickTarget(36, n - 2, 120, 14, () => this.pauseSel = t), !e.id.startsWith(`vol_`)) return;
			let i = e.id.slice(4), a = this.audio.volume(i);
			this.text(`◀`, 160, n, 8, r ? `#f2c23c` : `#9a93b8`), this.clickTarget(157, n - 2, 12, 14, () => {
				this.pauseSel = t, this.nudgeVolume(i, -1);
			});
			for (let e = 0; e < 10; e++) this.ctx.fillStyle = e < a ? r ? `#f2c23c` : `#bff6ff` : `#2a2840`, this.ctx.fillRect(172 + e * 7, n + 1, 5, 8), this.clickTarget(172 + e * 7 - 1, n - 2, 7, 14, () => {
				this.pauseSel = t, this.audio.setVolume(i, e + 1), this.sfx(i === `sfx` ? `sword` : `select`);
			});
			this.text(`▶`, 244, n, 8, r ? `#f2c23c` : `#9a93b8`), this.clickTarget(241, n - 2, 12, 14, () => {
				this.pauseSel = t, this.nudgeVolume(i, 1);
			}), this.text(`${a * 10}%`, 280, n, 7, `#e8e2f6`, `right`);
		});
		let t = e[this.pauseSel]?.id ?? ``, n = Ba.find((e) => `vol_${e.kind}` === t);
		this.text(n ? n.hint : `M schaltet den Ton jederzeit an oder aus.`, 160, 150, 7, `#9a93b8`, `center`), this.text(`▲ ▼ wählen · ◀ ▶ Lautstärke · Esc zurück`, 160, 162, 7, `#9a93b8`, `center`);
	}
	renderAdmin() {
		this.box(26, 14, 268, 164, `#ff9ad8`);
		let e = {
			admin: `Admin`,
			adminCh: `Kapitel wählen`,
			adminSec: `Kapitel ${this.adminCh} – Abschnitt wählen`,
			adminItems: `Gegenstände & Fragmente`,
			adminAch: `Achievements freischalten`,
			adminAchReset: `Achievements zurücksetzen`
		}[this.pauseView] ?? `Admin`;
		this.text(e, 160, 20, 11, `#ff9ad8`, `center`, !0);
		let t = b()?.username ?? ``, n = 48;
		this.pauseView === `admin` && this.text(`Angemeldet als ${t} (Sysadmin)`, 160, 34, 7, `#bff6ff`, `center`), this.pauseView === `adminAchReset` && (this.text(`Möchtest du alle Achievements zurücksetzen?`, 160, 44, 8, `#ffffff`, `center`), n = 66);
		let r = this.pauseOptions(), i = 7, a = Math.max(0, Math.min(this.pauseSel - 3, r.length - i));
		r.slice(a, a + i).forEach((e, t) => {
			let r = a + t, o = n + t * 14, s = r === this.pauseSel, c = this.wrap(e.label, 232, 8)[0];
			this.text((s ? `▶ ` : `   `) + c, 36, o, 8, s ? `#f2c23c` : `#ffffff`), this.clickTarget(32, o - 2, 256, 14, () => this.pauseSel = r);
		}), a > 0 && (this.text(`▲`, 278, n, 7, `#ff9ad8`, `center`), this.clickTarget(270, n - 2, 16, 14, () => this.pauseSel = Math.max(0, this.pauseSel - 1))), a + i < r.length && (this.text(`▼`, 278, n + (i - 1) * 14, 7, `#ff9ad8`, `center`), this.clickTarget(270, n + (i - 1) * 14 - 2, 16, 14, () => this.pauseSel = Math.min(r.length - 1, this.pauseSel + 1))), this.god && this.text(`Unverwundbarkeit ist aktiv.`, 160, 152, 7, `#9be36a`, `center`), this.text(`▲ ▼ wählen · Aktion ausführen · Esc zurück`, 160, 164, 7, `#9a93b8`, `center`);
	}
	renderAchievements() {
		this.box(24, 14, 272, 164), this.text(`Achievements`, 160, 20, 11, `#f2c23c`, `center`, !0), this.achievements().forEach((e, t) => {
			let n = 38 + t * 25;
			e.done && this.glowDot(42, n + 5, 9, `255, 220, 140`), this.text(e.done ? `✓` : `·`, 42, n, 10, e.done ? `#9be36a` : `#5a5470`, `center`, !0), this.text(e.name, 54, n, 9, e.done ? `#ffffff` : `#7a7490`, `left`, e.done), this.text(e.done ? `Freigeschaltet` : e.hint, 54, n + 11, 7, e.done ? `#9be36a` : `#9a93b8`);
		}), this.text(`Esc / Aktion: zurück`, 160, 168, 7, `#9a93b8`, `center`), this.clickTarget(24, 14, 272, 164, () => {});
	}
	renderMenu() {
		switch (this.renderTitleArt(this.menu !== `main` && this.menu !== `confirmNew`), this.menu) {
			case `main`:
			case `confirmNew`: {
				let e = this.menu === `main` ? this.mainOptions().map((e) => e.label) : [`Ja, neu beginnen`, `Nein, zurück`], t = e.length * 12 + 8, n = Math.min(112, 174 - t);
				this.box(100, n, 120, t), this.menu === `confirmNew` && this.text(`Alter Spielstand wird überschrieben!`, 160, n - 11, 7, `#ffb0c8`, `center`), e.forEach((e, t) => {
					this.text((t === this.menuSel ? `▶ ` : `   `) + e, 112, n + 4 + t * 12, 9, t === this.menuSel ? `#f2c23c` : `#ffffff`), this.clickTarget(102, n + 3 + t * 12, 116, 12, () => this.menuSel = t);
				}), this.text(`Originalspiel · Grafik, Musik & Story eigens erstellt`, 160, 182, 6, `#9aa6ad`, `center`);
				return;
			}
			case `story`:
			case `chapterStory`: {
				let e = this.storyPagesList(), t = e.length + this.overviewPages(), n = this.storyPage - e.length, r = bi[this.chapterSel];
				this.box(14, 10, 292, 172);
				let i = this.menu === `story` ? `Die Geschichte` : `Kapitel ${this.chapterSel + 1} – ${n < 0 ? `Geschichte` : n === 0 ? `Spielübersicht` : `Abschluss`}`;
				this.text(i, 160, 16, 11, `#f2c23c`, `center`, !0), n < 0 ? e[this.storyPage].forEach((e, t) => this.text(e, 29, 34 + t * 13, 9, `#e8e2f6`)) : n === 0 ? this.renderOverview(r) : this.renderChapterResult(r), this.text(`Seite ${this.storyPage + 1}/${t}`, 296, 170, 7, `#9a93b8`, `right`), this.text(`◀ ▶ blättern · Esc zurück`, 24, 170, 7, `#9a93b8`);
				return;
			}
			case `chapters`: {
				this.box(10, 10, 300, 172), this.text(`Kapitel`, 160, 16, 11, `#f2c23c`, `center`, !0);
				let e = this.menuSave;
				bi.forEach((t, n) => {
					let r = n === this.chapterSel, i = !!e?.flags[`chapter${n + 1}Done`], a = r ? `#f2c23c` : t.playable ? `#ffffff` : `#7a7490`;
					this.text(`${r ? `▶` : ` `} Kapitel ${n + 1}${i ? ` ✓` : ``}`, 18, 36 + n * Math.min(15, 106 / Math.max(1, bi.length - 1)), 9, a);
				});
				let t = bi[this.chapterSel], n = 34;
				this.ctx.fillStyle = `rgba(227,165,60,0.4)`, this.ctx.fillRect(94, 32, 1, 136), this.wrap(t.title.replace(/^Kapitel \d+ – /, ``), 200, 10).forEach((e) => {
					this.text(e, 100, n, 10, `#bff6ff`, `left`, !0), n += 13;
				}), n += 3, this.wrap(t.desc, 200, 8).forEach((e) => {
					this.text(e, 100, n, 8, `#e8e2f6`), n += 11;
				}), n += 5, t.sections.length ? t.sections.forEach((t, r) => {
					let i = !!e && Ci(e, this.chapterSel, r + 1);
					this.text(`${i ? `✓` : `○`} ${r + 1}. ${t}`, 100, n, 7, i ? `#9be36a` : `#c8c2d8`), n += 10;
				}) : this.text(`Noch nicht verfügbar – folgt bald.`, 100, n, 8, `#9a93b8`), t.story && Math.floor(this.time * 2) % 2 == 0 && this.text(`▶ Enter / A: Geschichte & Übersicht`, 100, 168, 7, `#f2c23c`), this.text(`▲ ▼ wählen`, 18, 158, 7, `#9a93b8`), this.text(`Esc zurück`, 18, 168, 7, `#9a93b8`);
				return;
			}
			case `controls`:
				this.box(40, 20, 240, 152), this.text(`Steuerung`, 160, 26, 11, `#f2c23c`, `center`, !0), [
					[`Laufen`, `Pfeiltasten / WASD`],
					[`Sprechen, Untersuchen`, `Leertaste / E / Enter`],
					[`Schwert schwingen`, `Leertaste / E / Enter`],
					[`Steinblock schieben`, `dagegen laufen`],
					[`Menü / Zurück`, `Esc`],
					[`Ton an/aus`, `M`],
					[`Handy`, `Steuerkreuz, A und Menü`]
				].forEach(([e, t], n) => {
					this.text(e, 56, 46 + n * 15, 8, `#bff6ff`), this.text(t, 264, 46 + n * 15, 8, `#ffffff`, `right`);
				}), this.text(`Esc zurück`, 160, 158, 7, `#9a93b8`, `center`);
				return;
		}
	}
	renderOverview(e) {
		let t = this.menuSave, n = (e.tasks ?? []).map((e) => this.wrap(e, 250, 8)).some((e) => e.length > 1);
		e.sections.forEach((r, i) => {
			let a = n ? 30 + i * 28 : 33 + i * 25, o = !!t && Ci(t, this.chapterSel, i + 1);
			this.text(`${i + 1}. ${r}`, 29, a, 9, o ? `#9be36a` : `#f2c23c`, `left`, !0), o && this.text(`✓`, 290, a, 9, `#9be36a`, `right`), n ? this.wrap(e.tasks?.[i] ?? ``, 252, 7).slice(0, 2).forEach((e, t) => this.text(e, 41, a + 10 + t * 8.5, 7, `#e8e2f6`)) : this.text(e.tasks?.[i] ?? ``, 41, a + 11, 8, `#e8e2f6`);
		});
	}
	renderChapterResult(e) {
		let t = this.ctx, n = [
			[
				`reward`,
				`Belohnung`,
				e.reward
			],
			[
				`companion`,
				`Neue Begleiterin`,
				e.companion
			],
			[
				`gift`,
				`Besonderes Geschenk`,
				e.gift
			],
			[
				`insight`,
				`Neue Erkenntnis`,
				e.insight
			],
			[
				`next`,
				e.nextLabel ?? `Nächstes Ziel`,
				e.next
			]
		].filter((e) => e[2]), r = n.length > 3 ? 32 : 40;
		n.forEach(([e, n, i], a) => {
			let o = 36 + a * r, s = o + 9;
			e === `reward` ? (this.glowDot(42, s, 11), t.drawImage(this.sprites.icon.fragment, 39, s - 3)) : e === `gift` && this.chapterSel === 4 ? (this.glowDot(42, s, 12, `255, 220, 140`), t.drawImage(this.sprites.icon.light, 38, s - 4)) : e === `gift` ? (this.glowDot(42, s, 12, `120, 230, 160`), t.drawImage(this.sprites.icon.seed, 38, s - 5)) : e === `insight` ? (this.glowDot(42, s, 12, `255, 240, 210`), t.fillStyle = `#fff2d0`, this.ellipse(42, s, 3, 3)) : e === `companion` ? (this.glowDot(42, s, 12, `200, 250, 255`), t.fillStyle = `rgba(220, 250, 255, 0.75)`, this.ellipse(38, s - 1, 3, 1.5 + Math.abs(Math.sin(this.time * 12))), this.ellipse(46, s - 1, 3, 1.5 + Math.abs(Math.sin(this.time * 12))), t.fillStyle = `#bff6ff`, this.ellipse(42, s, 2.6, 2.6)) : (t.fillStyle = `#6e4825`, t.fillRect(41, s + 3, 2, 4), t.fillStyle = `#2f7d3b`, t.beginPath(), t.moveTo(42, s - 8), t.lineTo(49, s + 4), t.lineTo(35, s + 4), t.fill()), this.text(n, 60, o, 9, `#f2c23c`, `left`, !0), this.wrap(i ?? ``, 220, 8).forEach((e, t) => this.text(e, 60, o + 12 + t * 10, 8, `#e8e2f6`));
		});
	}
	renderTitleArt(e) {
		let t = this.ctx, n = this.time, r = t.createLinearGradient(0, 0, 0, 110);
		r.addColorStop(0, `#47525f`), r.addColorStop(1, `#9aa6ad`), t.fillStyle = r, t.fillRect(0, 0, 320, 110), t.fillStyle = `#56636c`, t.beginPath(), t.moveTo(0, 70), t.quadraticCurveTo(60, 38, 130, 62), t.quadraticCurveTo(160, 72, 190, 92), t.lineTo(0, 100), t.fill();
		let i = t.createLinearGradient(0, 88, 0, 192);
		i.addColorStop(0, `#6f8590`), i.addColorStop(1, `#2b3f4b`), t.fillStyle = i, t.fillRect(0, 88, 320, 104), t.fillStyle = `rgba(230, 240, 245, 0.55)`;
		for (let e = 0; e < 26; e++) t.fillRect(Math.round((e * 71 + n * (4 + e % 3 * 3)) % 360 - 20), 96 + e * 37 % 90, 6 + e % 4 * 3, 1);
		t.fillStyle = `#3b444c`, this.ellipse(232, 90, 16, 4);
		let a = .75 + Math.sin(n * 2) * .2;
		this.glowDot(232, 78, 30, `127, 232, 255`), t.save(), t.globalAlpha = a, t.strokeStyle = `#8ff0ff`, t.lineWidth = 2.2, t.shadowColor = `#7fe8ff`, t.shadowBlur = 10, t.beginPath(), t.ellipse(232, 78, 8, 10, 0, 0, Math.PI * 2), t.stroke(), t.restore(), t.fillStyle = `#2f3b33`, t.beginPath(), t.moveTo(0, 118), t.lineTo(40, 112), t.lineTo(120, 114), t.lineTo(170, 120), t.lineTo(200, 140), t.lineTo(214, 192), t.lineTo(0, 192), t.fill(), t.fillStyle = `#414a45`, t.beginPath(), t.moveTo(170, 120), t.lineTo(200, 140), t.lineTo(214, 192), t.lineTo(186, 192), t.lineTo(176, 150), t.fill(), t.fillStyle = `#6d726c`, t.fillRect(150, 98, 7, 22), t.fillRect(162, 104, 5, 16), t.fillRect(12, 90, 6, 24), [
			[
				26,
				104,
				24
			],
			[
				52,
				100,
				22
			],
			[
				76,
				104,
				26
			],
			[
				104,
				106,
				20
			],
			[
				124,
				110,
				18
			]
		].forEach(([e, r, i], a) => {
			t.fillStyle = `#4a3a2a`, t.fillRect(e, r, i, 14), t.fillStyle = `#2e2a28`, t.beginPath(), t.moveTo(e - 3, r + 1), t.lineTo(e + i / 2, r - 10), t.lineTo(e + i + 3, r + 1), t.fill(), t.fillStyle = `rgba(255, 200, 103, ${.75 + Math.sin(n * 7 + a * 2) * .15})`, t.fillRect(e + 4, r + 5, 3, 3), t.fillRect(e + i - 8, r + 5, 3, 3);
			for (let i = 0; i < 4; i++) {
				let o = (n * .4 + i * .25 + a * .13) % 1;
				t.fillStyle = `rgba(225, 230, 235, ${.35 * (1 - o)})`, this.ellipse(e + 5 + o * 10, r - 10 - o * 26, 2 + o * 5, 1.5 + o * 3);
			}
		}), t.fillStyle = `#3a2c20`, t.fillRect(20, 118, 120, 2);
		for (let e = 22; e < 140; e += 6) t.fillRect(e, 114, 1, 5);
		for (let e = 0; e < 6; e++) {
			let r = (e * 83 + n * (5 + e)) % 460 - 70, i = 60 + e * 20, a = t.createRadialGradient(r, i, 0, r, i, 60);
			a.addColorStop(0, `rgba(230, 236, 242, 0.22)`), a.addColorStop(1, `rgba(230, 236, 242, 0)`), t.fillStyle = a, t.fillRect(r - 60, i - 60, 120, 120);
		}
		if (e) {
			t.fillStyle = `rgba(6, 6, 14, 0.55)`, t.fillRect(0, 0, 320, 192);
			return;
		}
		let o = t.createLinearGradient(0, 8, 0, 64);
		o.addColorStop(0, `rgba(8,10,18,0)`), o.addColorStop(.5, `rgba(8,10,18,0.45)`), o.addColorStop(1, `rgba(8,10,18,0)`), t.fillStyle = o, t.fillRect(0, 8, 320, 56), this.text(`AEVORIN`, 161, 15, 28, `#3a2412`, `center`, !0, ``), this.text(`AEVORIN`, 160, 14, 28, `#f1c766`, `center`, !0, `#1b1a2e`), (kOldFont = !0, this.text(`Jenseits von Erinnerungen`, 160, 46, 10, `#bff6ff`, `center`, !1, `#1b1a2e`), kOldFont = !1);
	}
};
function Xa() {
	return typeof window < `u` && (window.matchMedia(`(pointer: coarse)`).matches || `ontouchstart` in window);
}
function Za() {
	let e = (0, l.useRef)(null), t = (0, l.useRef)(null), [n] = (0, l.useState)(Xa), [r, i] = (0, l.useState)(null);
	(0, l.useEffect)(() => {
		let n = new Ya(e.current);
		return t.current = n, i(n), () => {
			n.destroy(), t.current = null, i(null);
		};
	}, []);
	let a = (e) => ({
		onPointerDown: (n) => {
			n.preventDefault(), n.currentTarget.setPointerCapture(n.pointerId), t.current?.press(e, !0);
		},
		onPointerUp: () => t.current?.press(e, !1),
		onPointerCancel: () => t.current?.press(e, !1),
		onContextMenu: (e) => e.preventDefault()
	});
	return (0, C.jsxs)(`main`, {
		className: `stage`,
		children: [
			(0, C.jsx)(`canvas`, {
				ref: e,
				className: `screen`,
				"aria-label": `Aevorin – Jenseits von Erinnerungen`
			}),
			(0, C.jsx)(ce, { game: r }),
			!n && (0, C.jsx)(me, {}),
			n && (0, C.jsxs)(`div`, {
				className: `touch`,
				children: [(0, C.jsxs)(`div`, {
					className: `dpad`,
					children: [
						(0, C.jsx)(`button`, {
							className: `up`,
							...a(`up`),
							"aria-label": `Hoch`,
							children: `▲`
						}),
						(0, C.jsx)(`button`, {
							className: `left`,
							...a(`left`),
							"aria-label": `Links`,
							children: `◀`
						}),
						(0, C.jsx)(`button`, {
							className: `right`,
							...a(`right`),
							"aria-label": `Rechts`,
							children: `▶`
						}),
						(0, C.jsx)(`button`, {
							className: `down`,
							...a(`down`),
							"aria-label": `Runter`,
							children: `▼`
						})
					]
				}), (0, C.jsxs)(`div`, {
					className: `buttons`,
					children: [
						(0, C.jsx)(me, { compact: !0 }),
						(0, C.jsx)(`button`, {
							className: `menu`,
							...a(`menu`),
							children: `Menü`
						}),
						(0, C.jsx)(`button`, {
							className: `act`,
							...a(`action`),
							children: `A`
						})
					]
				})]
			})
		]
	});
}
(0, u.createRoot)(document.getElementById(`root`)).render((0, C.jsx)(l.StrictMode, { children: (0, C.jsx)(Za, {}) }));

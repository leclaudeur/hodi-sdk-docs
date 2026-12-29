import { A as p, C as w, D as ee, E as ie, F as i, I as a, L as o, M as s, N as c, O as l, P as u, S as d, T as f, _ as e, a as m, b as h, c as g, d as _, f as v, g as y, h as b, i as x, j as S, k as C, l as t, m as n, p as T, r as te, s as ne, t as re, u as r, v as ae, w as oe, x as se, y as E } from "./play-DxHb-CmC.js";
import { i as ce, n as le, r as ue, t as de } from "./play-JBiGfYiS.js";
// node_modules/scheduler/cjs/scheduler.production.js
var fe = /* @__PURE__ */ ue(((e) => {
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
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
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
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, ne());
			else {
				var t = n(l);
				t !== null && ae(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function te() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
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
								u !== null && ae(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? ne() : S = !1;
			}
		}
	}
	var ne;
	if (typeof y == "function") ne = function() {
		y(te);
	};
	else if (typeof MessageChannel < "u") {
		var re = new MessageChannel(), ie = re.port2;
		re.port1.onmessage = te, ne = function() {
			ie.postMessage(null);
		};
	} else ne = function() {
		_(te, 0);
	};
	function ae(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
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
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ae(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ne()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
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
})), 
// node_modules/scheduler/index.js
pe = /* @__PURE__ */ ue(((e, t) => {
	t.exports = fe();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
me = /* @__PURE__ */ ue(((e) => {
	var t = pe(), n = le(), r = de();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		for (var t = e, n = t; n && !n.alternate;) (t = n).flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = l(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function u(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && u(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function d(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function f(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function p(e) {
		var t = [null, null], n = d(e);
		return n === null || m(t, e, n.child, { foundSelf: !1 }), t;
	}
	function m(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && m(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function h(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var g = null, _ = null;
	function v(e, t, n) {
		return e === n || e === t && (g = e, !0);
	}
	function y(e, t, n) {
		return e === n ? (_ = e, !1) : e === t && (_ !== null && (g = e), !0);
	}
	function b(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function x(e, t, n) {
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
	var S = Object.assign, C = Symbol.for("react.element"), w = Symbol.for("react.transitional.element"), ee = Symbol.for("react.portal"), T = Symbol.for("react.fragment"), te = Symbol.for("react.strict_mode"), ne = Symbol.for("react.profiler"), re = Symbol.for("react.consumer"), ie = Symbol.for("react.context"), ae = Symbol.for("react.forward_ref"), oe = Symbol.for("react.suspense"), se = Symbol.for("react.suspense_list"), E = Symbol.for("react.memo"), ce = Symbol.for("react.lazy"), ue = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), me = Symbol.for("react.memo_cache_sentinel"), he = Symbol.for("react.view_transition"), ge = Symbol.for("react.recoverable"), _e = Symbol.iterator;
	function ve(e) {
		return typeof e != "object" || !e ? null : typeof (e = _e && e[_e] || e["@@iterator"]) == "function" ? e : null;
	}
	var ye = Symbol.for("react.client.reference");
	function be(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ye ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case T: return "Fragment";
			case ne: return "Profiler";
			case te: return "StrictMode";
			case oe: return "Suspense";
			case se: return "SuspenseList";
			case ue: return "Activity";
			case he: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ee: return "Portal";
			case ie: return e.displayName || "Context";
			case re: return (e._context.displayName || "Context") + ".Consumer";
			case ae:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case E: return (t = e.displayName || null) === null ? be(e.type) || "Memo" : t;
			case ce:
				t = e._payload, e = e._init;
				try {
					return be(e(t));
				} catch {}
		}
		return null;
	}
	var xe = Array.isArray, D = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Se = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Ce = [], we = -1;
	function Te(e) {
		return { current: e };
	}
	function k(e) {
		0 > we || (e.current = Ce[we], Ce[we] = null, we--);
	}
	function A(e, t) {
		we++, Ce[we] = e.current, e.current = t;
	}
	var Ee = Te(null), et = Te(null), tt = Te(null), nt = Te(null);
	function rt(e, t) {
		switch (A(tt, t), A(et, e), A(Ee, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? g6(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = g6(t), e = _6(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		k(Ee), A(Ee, e);
	}
	function it() {
		k(Ee), k(et), k(tt);
	}
	function at(e) {
		var t = e.memoizedState;
		t !== null && (Cx._currentValue = t.memoizedState, A(nt, e)), t = Ee.current;
		var n = _6(t, e.type);
		t !== n && (A(et, e), A(Ee, n));
	}
	function ot(e) {
		et.current === e && (k(Ee), k(et)), nt.current === e && (k(nt), Cx._currentValue = Se);
	}
	var st, ct;
	function lt(e) {
		if (st === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			st = t && t[1] || "", ct = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + st + e + ct;
	}
	var ut = !1;
	function dt(e, t) {
		if (!e || ut) return "";
		ut = !0;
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
						} }), typeof Reflect == "object" && Reflect.construct) {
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
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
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
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			ut = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? lt(n) : "";
	}
	function ft(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return lt(e.type);
			case 16: return lt("Lazy");
			case 13: return e.child !== t && t !== null ? lt("Suspense Fallback") : lt("Suspense");
			case 19: return lt("SuspenseList");
			case 0:
			case 15: return dt(e.type, !1);
			case 11: return dt(e.type.render, !1);
			case 1: return dt(e.type, !0);
			case 31: return lt("Activity");
			case 30: return lt("ViewTransition");
			default: return "";
		}
	}
	function pt(e) {
		try {
			var t = "", n = null;
			do
				t += ft(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var mt = Object.prototype.hasOwnProperty, ht = t.unstable_scheduleCallback, gt = t.unstable_cancelCallback, _t = t.unstable_shouldYield, vt = t.unstable_requestPaint, yt = t.unstable_now, bt = t.unstable_getCurrentPriorityLevel, xt = t.unstable_ImmediatePriority, St = t.unstable_UserBlockingPriority, Ct = t.unstable_NormalPriority, wt = t.unstable_LowPriority, Tt = t.unstable_IdlePriority, Et = t.log, en = t.unstable_setDisableYieldValue, tn = null, nn = null;
	function rn(e) {
		if (typeof Et == "function" && en(e), nn && typeof nn.setStrictMode == "function") try {
			nn.setStrictMode(tn, e);
		} catch {}
	}
	var an = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (on(e) / sn | 0) | 0;
	}, on = Math.log, sn = Math.LN2, cn = 256, ln = 262144, un = 4194304;
	function dn(e) {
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
	function fn(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = dn(n)) : i = dn(o) : i = dn(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = dn(n)) : i = dn(o) : i = dn(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function pn(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function mn(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - an(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function hn(e, t) {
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
	function gn() {
		var e = un;
		return !((un <<= 1) & 62914560) && (un = 4194304), e;
	}
	function _n(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function vn(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function yn(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - an(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function bn(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - an(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function xn(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : Sn(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Sn(e) {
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
	function Cn(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function wn() {
		var e = O.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : u5(e.type) : e;
	}
	function Tn(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var En = Math.random().toString(36).slice(2), er = "__reactFiber$" + En, tr = "__reactProps$" + En, nr = "__reactContainer$" + En, rr = "__reactEvents$" + En, ir = "__reactListeners$" + En, ar = "__reactHandles$" + En, or = "__reactResources$" + En, sr = "__reactMarker$" + En, cr = "__reactLoad$" + En;
	function lr(e) {
		delete e[er], delete e[tr], delete e[ir], delete e[ar];
	}
	function ur(e) {
		var t;
		if (t = e[er]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[nr] || n[er]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = m8(e); e !== null;) {
					if (n = e[er]) return n;
					e = m8(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function j(e) {
		if (e = e[er] || e[nr]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function dr(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function fr(e) {
		var t = e[or];
		return t ||= e[or] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function pr(e) {
		e[sr] = !0;
	}
	function mr(e) {
		e[cr] = void 0;
	}
	var hr = /* @__PURE__ */ new Set(), gr = {};
	function _r(e, t) {
		vr(e, t), vr(e + "Capture", t);
	}
	function vr(e, t) {
		for (gr[e] = t, e = 0; e < t.length; e++) hr.add(t[e]);
	}
	var yr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), br = {}, xr = {}, M = !1;
	function Sr() {
		var e = M;
		return M = !1, e;
	}
	function Cr(e, t, n) {
		if (mt.call(xr, t) || !mt.call(br, t) && (yr.test(t) ? xr[t] = !0 : (br[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function wr(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function Tr(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function Er(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function ei(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ti(e) {
		if (!e._valueTracker) {
			var t = ei(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function ni(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = ei(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	var ri = /[\n"\\]/g;
	function ii(e) {
		return e.replace(ri, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function ai(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Er(t)) : e.value !== "" + Er(t) && (e.value = "" + Er(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : si(e, Er(n)) : o === "number" && e.value == t ? si(e, Er(e.value)) : si(e, Er(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Er(s) : e.removeAttribute("name");
	}
	function oi(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				ti(e);
				return;
			}
			n = n == null ? "" : "" + Er(n), t = t == null ? n : "" + Er(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), ti(e);
	}
	function si(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function ci(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Er(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function li(e, t, n) {
		t != null && ((t = "" + Er(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + Er(n);
	}
	function ui(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (xe(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = Er(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), ti(e);
	}
	function di(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var fi = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function pi(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || fi.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function mi(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", M = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (pi(e, a, r), M = !0);
		} else for (var o in t) t.hasOwnProperty(o) && pi(e, o, t[o]);
	}
	function hi(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var gi = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), _i = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function vi(e) {
		return _i.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function yi() {}
	var bi = null;
	function xi(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Si = null, Ci = null;
	function wi(e) {
		var t = j(e);
		if (t && (e = t.stateNode)) {
			var n = e[tr] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (ai(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + ii("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[tr] || null;
								if (!a) throw Error(i(90));
								ai(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && ni(r);
					}
					break;
				case "textarea":
					li(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && ci(e, !!n.multiple, t, !1);
			}
		}
	}
	var Ti = !1;
	function Ei(e, t, n) {
		if (Ti) return e(t, n);
		Ti = !0;
		try {
			return e(t);
		} finally {
			if (Ti = !1, (Si !== null || Ci !== null) && (T2(), Si && (t = Si, e = Ci, Ci = Si = null, wi(t), e))) for (t = 0; t < e.length; t++) wi(e[t]);
		}
	}
	function ea(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[tr] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var ta = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, na = !1;
	if (ta) try {
		var ra = {};
		Object.defineProperty(ra, "passive", { get: function() {
			na = !0;
		} }), window.addEventListener("test", ra, ra), window.removeEventListener("test", ra, ra);
	} catch {
		na = !1;
	}
	var ia = null, aa = null, oa = null;
	function sa() {
		if (oa) return oa;
		var e, t = aa, n = t.length, r, i = "value" in ia ? ia.value : ia.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return oa = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ca(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function la() {
		return !0;
	}
	function ua() {
		return !1;
	}
	function da(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? la : ua, this.isPropagationStopped = ua, this;
		}
		return S(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = la);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = la);
			},
			persist: function() {},
			isPersistent: la
		}), t;
	}
	var fa = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, pa = da(fa), ma = S({}, fa, {
		view: 0,
		detail: 0
	}), ha = da(ma), ga, _a, va, ya = S({}, ma, {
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
		getModifierState: ro,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== va && (va && e.type === "mousemove" ? (ga = e.screenX - va.screenX, _a = e.screenY - va.screenY) : _a = ga = 0, va = e), ga);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : _a;
		}
	}), ba = da(ya), xa = da(S({}, ya, { dataTransfer: 0 })), Sa = da(S({}, ma, { relatedTarget: 0 })), Ca = da(S({}, fa, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), wa = da(S({}, fa, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Ta = da(S({}, fa, { data: 0 })), Ea = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, eo = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, to = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function no(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = to[e]) ? !!t[e] : !1;
	}
	function ro() {
		return no;
	}
	var io = da(S({}, ma, {
		key: function(e) {
			if (e.key) {
				var t = Ea[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ca(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? eo[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: ro,
		charCode: function(e) {
			return e.type === "keypress" ? ca(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ca(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), ao = da(S({}, ya, {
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
	})), oo = da(S({}, fa, { submitter: 0 })), so = da(S({}, ma, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: ro
	})), co = da(S({}, fa, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), lo = da(S({}, ya, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), uo = da(S({}, fa, {
		newState: 0,
		oldState: 0,
		source: 0
	})), fo = [
		9,
		13,
		27,
		32
	], po = ta && "CompositionEvent" in window, mo = null;
	ta && "documentMode" in document && (mo = document.documentMode);
	var ho = ta && "TextEvent" in window && !mo, go = ta && (!po || mo && 8 < mo && 11 >= mo), _o = " ", vo = !1;
	function yo(e, t) {
		switch (e) {
			case "keyup": return fo.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function bo(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var xo = !1, So = {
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
	function Co(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!So[e.type] : t === "textarea";
	}
	function wo(e, t, n, r) {
		Si ? Ci ? Ci.push(r) : Ci = [r] : Si = r, t = t6(t, "onChange"), 0 < t.length && (n = new pa("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var To = null, Eo = null;
	function es(e) {
		x3(e, 0);
	}
	function ts(e) {
		if (ni(dr(e))) return e;
	}
	function ns(e, t) {
		if (e === "change") return t;
	}
	var rs = !1;
	if (ta) {
		var is;
		if (ta) {
			var as = "oninput" in document;
			if (!as) {
				var os = document.createElement("div");
				os.setAttribute("oninput", "return;"), as = typeof os.oninput == "function";
			}
			is = as;
		} else is = !1;
		rs = is && (!document.documentMode || 9 < document.documentMode);
	}
	function ss() {
		To && (To.detachEvent("onpropertychange", cs), Eo = To = null);
	}
	function cs(e) {
		if (e.propertyName === "value" && ts(Eo)) {
			var t = [];
			wo(t, Eo, e, xi(e)), Ei(es, t);
		}
	}
	function ls(e, t, n) {
		e === "focusin" ? (ss(), To = t, Eo = n, To.attachEvent("onpropertychange", cs)) : e === "focusout" && ss();
	}
	function us(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ts(Eo);
	}
	function ds(e, t) {
		if (e === "click") return ts(t);
	}
	function fs(e, t) {
		if (e === "input" || e === "change") return ts(t);
	}
	var ps = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function ms(e, t) {
		if (ps(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!mt.call(t, i) || !ps(e[i], t[i])) return !1;
		}
		return !0;
	}
	function hs(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function gs(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function _s(e, t) {
		var n = gs(e);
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
			n = gs(n);
		}
	}
	function vs(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ys(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = hs(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = hs(e.document);
		}
		return t;
	}
	function bs(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var xs = ta && "documentMode" in document && 11 >= document.documentMode, Ss = null, Cs = null, ws = null, Ts = !1;
	function Es(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Ts || Ss == null || Ss !== hs(r) || (r = Ss, "selectionStart" in r && bs(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ws && ms(ws, r) || (ws = r, r = t6(Cs, "onSelect"), 0 < r.length && (t = new pa("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Ss)));
	}
	function ec(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var tc = {
		animationend: ec("Animation", "AnimationEnd"),
		animationiteration: ec("Animation", "AnimationIteration"),
		animationstart: ec("Animation", "AnimationStart"),
		transitionrun: ec("Transition", "TransitionRun"),
		transitionstart: ec("Transition", "TransitionStart"),
		transitioncancel: ec("Transition", "TransitionCancel"),
		transitionend: ec("Transition", "TransitionEnd")
	}, nc = {}, rc = {};
	ta && (rc = document.createElement("div").style, "AnimationEvent" in window || (delete tc.animationend.animation, delete tc.animationiteration.animation, delete tc.animationstart.animation), "TransitionEvent" in window || delete tc.transitionend.transition);
	function ic(e) {
		if (nc[e]) return nc[e];
		if (!tc[e]) return e;
		var t = tc[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in rc) return nc[e] = t[n];
		return e;
	}
	var ac = ic("animationend"), oc = ic("animationiteration"), sc = ic("animationstart"), cc = ic("transitionrun"), lc = ic("transitionstart"), uc = ic("transitioncancel"), dc = ic("transitionend"), fc = /* @__PURE__ */ new Map(), pc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	pc.push("scrollEnd");
	function mc(e, t) {
		fc.set(e, t), _r(t, [e]);
	}
	var hc = 0;
	function gc(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = o2.identifierPrefix;
		var n = hc++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function _c(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = m2;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function N(e, t) {
		return e = _c(e), (t = _c(t)) == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var vc = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, yc = [], bc = 0, xc = 0;
	function Sc() {
		for (var e = bc, t = xc = bc = 0; t < e;) {
			var n = yc[t];
			yc[t++] = null;
			var r = yc[t];
			yc[t++] = null;
			var i = yc[t];
			yc[t++] = null;
			var a = yc[t];
			if (yc[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ec(n, i, a);
		}
	}
	function Cc(e, t, n, r) {
		yc[bc++] = e, yc[bc++] = t, yc[bc++] = n, yc[bc++] = r, xc |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function wc(e, t, n, r) {
		return Cc(e, t, n, r), el(e);
	}
	function Tc(e, t) {
		return Cc(e, null, null, t), el(e);
	}
	function Ec(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - an(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function el(e) {
		if (50 < h2) throw h2 = 0, g2 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var tl = {};
	function nl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function rl(e, t, n, r) {
		return new nl(e, t, n, r);
	}
	function il(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function al(e, t) {
		var n = e.alternate;
		return n === null ? (n = rl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0x47f00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function ol(e, t) {
		e.flags &= 0x47f00002;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function P(e, t, n, r, a, o) {
		var s = 0;
		if (typeof (r = e) == "function") il(r) && (s = 1);
		else if (typeof r == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, Ee.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (r) {
			case ue: return e = rl(31, n, t, a), e.elementType = ue, e.lanes = o, e;
			case T: return sl(n.children, a, o, t);
			case te:
				s = 8, a |= 24;
				break;
			case ne: return e = rl(12, n, t, a | 2), e.elementType = ne, e.lanes = o, e;
			case oe: return e = rl(13, n, t, a), e.elementType = oe, e.lanes = o, e;
			case se: return e = rl(19, n, t, a), e.elementType = se, e.lanes = o, e;
			case fe:
			case he: return e = a | 32, e = rl(30, n, t, e), e.elementType = he, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ie:
						s = 10;
						break e;
					case re:
						s = 9;
						break e;
					case ae:
						s = 11;
						break e;
					case E:
						s = 14;
						break e;
					case ce:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = rl(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function sl(e, t, n, r) {
		return e = rl(7, e, r, t), e.lanes = n, e;
	}
	function cl(e, t, n) {
		return e = rl(6, e, null, t), e.lanes = n, e;
	}
	function F(e) {
		var t = rl(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function ll(e, t, n) {
		return t = rl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var ul = /* @__PURE__ */ new WeakMap();
	function dl(e, t) {
		if (typeof e == "object" && e) {
			var n = ul.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: pt(t)
			}, ul.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: pt(t)
		};
	}
	var fl = [], pl = 0, ml = null, hl = 0, gl = [], _l = 0, vl = null, yl = 1, bl = "";
	function xl(e, t) {
		fl[pl++] = hl, fl[pl++] = ml, ml = e, hl = t;
	}
	function Sl(e, t, n) {
		gl[_l++] = yl, gl[_l++] = bl, gl[_l++] = vl, vl = e;
		var r = yl;
		e = bl;
		var i = 32 - an(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - an(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, yl = 1 << 32 - an(t) + i | n << i | r, bl = a + e;
		} else yl = 1 << a | n << i | r, bl = e;
	}
	function Cl(e) {
		e.return !== null && (xl(e, 1), Sl(e, 1, 0));
	}
	function wl(e) {
		for (; e === ml;) ml = fl[--pl], fl[pl] = null, hl = fl[--pl], fl[pl] = null;
		for (; e === vl;) vl = gl[--_l], gl[_l] = null, bl = gl[--_l], gl[_l] = null, yl = gl[--_l], gl[_l] = null;
	}
	function Tl(e, t) {
		gl[_l++] = yl, gl[_l++] = bl, gl[_l++] = vl, yl = t.id, bl = t.overflow, vl = e;
	}
	var I = null, L = null, R = !1, El = null, eu = !1, tu = Error(i(519));
	function nu(e) {
		throw cu(dl(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), tu;
	}
	function ru(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[er] = e, t[tr] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < y3.length; n++) Q(y3[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), oi(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), ui(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || s6(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = yi), t = !0) : t = !1, t || nu(e, !0);
	}
	function iu(e) {
		for (I = e.return; I;) switch (I.tag) {
			case 5:
			case 31:
			case 13:
				eu = !1;
				return;
			case 27:
			case 3:
				eu = !0;
				return;
			default: I = I.return;
		}
	}
	function au(e) {
		if (e !== I) return !1;
		if (!R) return iu(e), R = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || y6(e.type, e.memoizedProps)), n = !n), n && L && nu(e), iu(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			L = p8(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			L = p8(e);
		} else t === 27 ? (t = L, eb(e.type) ? (e = f8, f8 = null, L = e) : L = t) : L = I ? d8(e.stateNode.nextSibling) : null;
		return !0;
	}
	function ou() {
		L = I = null, R = !1;
	}
	function su() {
		var e = El;
		return e !== null && (Ey === null ? Ey = e : Ey.push.apply(Ey, e), El = null), e;
	}
	function cu(e) {
		El === null ? El = [e] : El.push(e);
	}
	var lu = Te(null), uu = null, du = null;
	function fu(e, t, n) {
		A(lu, t._currentValue), t._currentValue = n;
	}
	function pu(e) {
		e._currentValue = lu.current, k(lu);
	}
	function mu(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function hu(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), mu(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), mu(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, (s = a.alternate) !== null && (s.lanes |= n), mu(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function gu(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					ps(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === nt.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Cx] : e.push(Cx));
			}
			a = a.return;
		}
		return e !== null && hu(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function _u(e) {
		for (e = e.firstContext; e !== null;) {
			if (!ps(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function vu(e) {
		uu = e, du = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function yu(e) {
		return xu(uu, e);
	}
	function bu(e, t) {
		return uu === null && vu(e), xu(e, t);
	}
	function xu(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, du === null) {
			if (e === null) throw Error(i(308));
			du = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else du = du.next = t;
		return n;
	}
	var Su = typeof AbortController < "u" ? AbortController : function() {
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
	}, Cu = t.unstable_scheduleCallback, wu = t.unstable_NormalPriority, Tu = {
		$$typeof: ie,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Eu() {
		return {
			controller: new Su(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ed(e) {
		e.refCount--, e.refCount === 0 && Cu(wu, function() {
			e.controller.abort();
		});
	}
	function td(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var nd = null, rd = null, id = 0, ad = 0, od = null;
	function sd() {
		if (--id === 0 && (nd = null, rd !== null)) {
			od !== null && (od.status = "fulfilled");
			var e = rd;
			rd = null, ad = 0, od = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function cd(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var ld = D.S;
	D.S = function(e, t) {
		if (n2 = yt(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (rd === null) {
				var n = rd = [];
				id = 0, ad = h3(), od = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return id++, t.then(sd, sd), t;
		}(e, t), nd !== null) for (var n = n3; n !== null;) td(n, nd), n = n.next;
		if ((n = e.types) !== null) {
			for (var r = n3; r !== null;) td(r, n), r = r.next;
			if (ad !== 0) {
				(r = nd) === null && (r = nd = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		ld !== null && ld(e, t);
	};
	var ud = Te(null);
	function dd() {
		var e = ud.current;
		return e === null ? K.pooledCache : e;
	}
	function fd(e, t) {
		t === null ? A(ud, ud.current) : A(ud, t.pool);
	}
	function pd() {
		var e = dd();
		return e === null ? null : {
			parent: Tu._currentValue,
			pool: e
		};
	}
	var z = Error(i(460)), md = Error(i(474)), hd = Error(i(542)), gd = { then: function() {} };
	function _d(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function vd(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(yi, yi), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Sd(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(yi, yi);
				else {
					if ((e = K) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Sd(e), e;
				}
				throw bd = t, z;
		}
	}
	function yd(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (bd = e, z) : e;
		}
	}
	var bd = null;
	function xd() {
		if (bd === null) throw Error(i(459));
		var e = bd;
		return bd = null, e;
	}
	function Sd(e) {
		if (e === z || e === hd) throw Error(i(483));
	}
	var Cd = null, wd = 0;
	function Td(e) {
		var t = wd;
		return wd += 1, Cd === null && (Cd = []), vd(Cd, e, t);
	}
	function Ed(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ef(e, t) {
		throw t.$$typeof === C ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function tf(e) {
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
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = al(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null ? (t.flags |= 0x8000002, n) : (r = r.index) < n ? (t.flags |= 2, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 0x8000002), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? cl(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === T ? (e = d(e, t, n.props.children, r, n.key), Ed(e, n), e) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ce && yd(i) === t.type) ? a(t, n.props) : P(n.type, n.key, n.props, null, e.mode, r), Ed(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? ll(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? sl(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = cl("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case w: return n = P(t.type, t.key, t.props, null, e.mode, n), Ed(n, t), n.return = e, n;
					case ee: return t = ll(t, e.mode, n), t.return = e, t;
					case ce: return t = yd(t), f(e, t, n);
				}
				if (xe(t) || ve(t)) return t = sl(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Td(t), n);
				if (t.$$typeof === ie) return f(e, bu(e, t), n);
				ef(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case w: return n.key === i ? l(e, t, n, r) : null;
					case ee: return n.key === i ? u(e, t, n, r) : null;
					case ce: return n = yd(n), p(e, t, n, r);
				}
				if (xe(n) || ve(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Td(n), r);
				if (n.$$typeof === ie) return p(e, t, bu(e, n), r);
				ef(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case w: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case ee: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ce: return r = yd(r), m(e, t, n, r, i);
				}
				if (xe(r) || ve(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, Td(r), i);
				if (r.$$typeof === ie) return m(e, t, n, bu(t, r), i);
				ef(t, r);
			}
			return null;
		}
		function h(c, l, u, d) {
			if (typeof u == "object" && u && u.type === T && u.key === null && u.props.ref === void 0 && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case w:
						e: {
							for (var g = u.key; l !== null;) {
								if (l.key === g) {
									if ((g = u.type) === T) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), Ed(d, u), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === g || typeof g == "object" && g && g.$$typeof === ce && yd(g) === l.type) {
										n(c, l.sibling), d = a(l, u.props), Ed(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = u.type === T ? sl(u.props.children, c.mode, d, u.key) : P(u.type, u.key, u.props, null, c.mode, d), Ed(d, u), d.return = c, c = d;
						}
						return s(c);
					case ee:
						e: {
							for (g = u.key; l !== null;) {
								if (l.key === g) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = ll(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case ce: return u = yd(u), h(c, l, u, d);
				}
				if (xe(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
						d.index > h ? (g = d, d = null) : g = d.sibling;
						var _ = p(i, d, s[h], c);
						if (_ === null) {
							d === null && (d = g);
							break;
						}
						e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
					}
					if (h === s.length) return n(i, d), R && xl(i, h), l;
					if (d === null) {
						for (; h < s.length; h++) (d = f(i, s[h], c)) !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
						return R && xl(i, h), l;
					}
					for (d = r(d); h < s.length; h++) (g = m(d, i, h, s[h], c)) !== null && (e && (_ = g.alternate) !== null && d.delete(_.key === null ? h : _.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), R && xl(i, h), l;
				}(c, l, u, d);
				if (ve(u)) {
					if (typeof (g = ve(u)) != "function") throw Error(i(150));
					return u = g.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
							h.index > g ? (_ = h, h = null) : _ = h.sibling;
							var y = p(a, h, v.value, l);
							if (y === null) {
								h === null && (h = _);
								break;
							}
							e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
						}
						if (v.done) return n(a, h), R && xl(a, g), u;
						if (h === null) {
							for (; !v.done; g++, v = c.next()) (v = f(a, v.value, l)) !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
							return R && xl(a, g), u;
						}
						for (h = r(h); !v.done; g++, v = c.next()) (v = m(h, a, g, v.value, l)) !== null && (e && (_ = v.alternate) !== null && h.delete(_.key === null ? g : _.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
						return e && h.forEach(function(e) {
							return t(a, e);
						}), R && xl(a, g), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return h(c, l, Td(u), d);
				if (u.$$typeof === ie) return h(c, l, bu(c, u), d);
				ef(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = cl(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				wd = 0;
				var i = h(e, t, n, r);
				return Cd = null, i;
			} catch (t) {
				if (t === z || t === hd) throw t;
				var a = rl(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var nf = tf(!0), rf = tf(!1), af = !1;
	function of(e) {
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
	function sf(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function cf(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function lf(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, G & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = el(e), Ec(e, null, n), t;
		}
		return Cc(e, r, t, n), el(e);
	}
	function uf(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, bn(e, n);
		}
	}
	function df(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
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
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var ff = !1;
	function pf() {
		if (ff) {
			var e = od;
			if (e !== null) throw e;
		}
	}
	function mf(e, t, n, r) {
		ff = !1;
		var i = e.updateQueue;
		af = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, (s = u.lastBaseUpdate) !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (J & f) === f : (r & f) === f) {
					f !== 0 && f === ad && (ff = !0), u !== null && (u = u.next = {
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
								if (typeof (m = h.payload) == "function") {
									d = m.call(g, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, (f = typeof m == "function" ? m.call(g, d, f) : m) == null) break e;
								d = S({}, d, f);
								break e;
							case 2: af = !0;
						}
					}
					(f = s.callback) !== null && (e.flags |= 64, p && (e.flags |= 8192), (p = i.callbacks) === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), by |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function hf(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function gf(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) hf(n[e], t);
	}
	var _f = Te(null), vf = Te(0);
	function yf(e, t) {
		e = vy, A(vf, e), A(_f, t), vy = e | t.baseLanes;
	}
	function bf() {
		A(vf, vy), A(_f, _f.current);
	}
	function xf() {
		vy = vf.current, k(_f), k(vf);
	}
	var Sf = Te(null), Cf = null;
	function wf(e) {
		var t = e.alternate;
		A(np, np.current & 1), A(Sf, e), Cf === null && (t === null || _f.current !== null || t.memoizedState !== null) && (Cf = e);
	}
	function Tf(e) {
		A(np, np.current), A(Sf, e), Cf === null && (Cf = e);
	}
	function Ef(e) {
		e.tag === 22 ? (A(np, np.current), A(Sf, e), Cf === null && (Cf = e)) : ep();
	}
	function ep() {
		A(np, np.current), A(Sf, Sf.current);
	}
	function tp(e) {
		k(Sf), Cf === e && (Cf = null), k(np);
	}
	var np = Te(0);
	function rp(e, t) {
		A(Sf, Sf.current), A(np, t);
	}
	function ip(e) {
		k(np), k(Sf), Cf === e && (Cf = null);
	}
	function ap(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || c8(n) || l8(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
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
	var op = 0, B = null, V = null, sp = null, cp = !1, lp = !1, up = !1, dp = 0, fp = 0, pp = null, mp = 0;
	function hp() {
		throw Error(i(321));
	}
	function gp(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ps(e[n], t[n])) return !1;
		return !0;
	}
	function _p(e, t, n, r, i, a) {
		return op = a, B = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? og : sg, up = !1, a = n(r, i), up = !1, lp && (a = yp(t, n, r, i)), vp(e), a;
	}
	function vp(e) {
		D.H = ag;
		var t = V !== null && V.next !== null;
		if (op = 0, sp = V = B = null, cp = !1, fp = 0, pp = null, t) throw Error(i(300));
		e === null || wg || (e = e.dependencies) !== null && _u(e) && (wg = !0);
	}
	function yp(e, t, n, r) {
		B = e;
		var a = 0;
		do {
			if (lp && (pp = null), fp = 0, lp = !1, 25 <= a) throw Error(i(301));
			if (a += 1, sp = V = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			D.H = cg, o = t(n, r);
		} while (lp);
		return o;
	}
	function bp() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? em(t) : t, e = e.useState()[0], (V === null ? null : V.memoizedState) !== e && (B.flags |= 1024), t;
	}
	function xp() {
		var e = dp !== 0;
		return dp = 0, e;
	}
	function Sp(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Cp(e) {
		if (cp) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			cp = !1;
		}
		op = 0, sp = V = B = null, lp = !1, fp = dp = 0, pp = null;
	}
	function wp() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return sp === null ? B.memoizedState = sp = e : sp = sp.next = e, sp;
	}
	function Tp() {
		if (V === null) {
			var e = B.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = V.next;
		var t = sp === null ? B.memoizedState : sp.next;
		if (t !== null) sp = t, V = e;
		else {
			if (e === null) throw B.alternate === null ? Error(i(467)) : Error(i(310));
			V = e, e = {
				memoizedState: V.memoizedState,
				baseState: V.baseState,
				baseQueue: V.baseQueue,
				queue: V.queue,
				next: null
			}, sp === null ? B.memoizedState = sp = e : sp = sp.next = e;
		}
		return sp;
	}
	function Ep() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function em(e) {
		var t = fp;
		return fp += 1, pp === null && (pp = []), e = vd(pp, e, t), t = B, (sp === null ? t.memoizedState : sp.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? og : sg), e;
	}
	function tm(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return em(e);
			if (e.$$typeof === ge) return;
			if (e.$$typeof === ie) return yu(e);
		}
		throw Error(i(438, String(e)));
	}
	function nm(e) {
		var t = null, n = B.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = B.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Ep(), B.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = me;
		return t.index++, n;
	}
	function rm(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function im(e) {
		return am(Tp(), V, e);
	}
	function am(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (op & f) === f : (J & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ad && (d = !0);
					else if ((op & p) === p) {
						u = u.next, p === ad && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, B.lanes |= p, by |= p;
					f = u.action, up && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, B.lanes |= f, by |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !ps(o, e.memoizedState) && (wg = !0, d && (n = od) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function om(e) {
		var t = Tp(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			ps(o, t.memoizedState) || (wg = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function sm(e, t, n) {
		var r = B, a = Tp(), o = R;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !ps((V || a).memoizedState, n);
		if (s && (a.memoizedState = n, wg = !0), a = a.queue, ah(um.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || sp !== null && !!(sp.memoizedState.tag & 1), eh(e ? 9 : 8, { destroy: void 0 }, lm.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, K === null) throw Error(i(349));
			o || op & 127 || cm(r, t, n);
		}
		return n;
	}
	function cm(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = B.updateQueue) === null ? (t = Ep(), B.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function lm(e, t, n, r) {
		t.value = n, t.getSnapshot = r, dm(t) && fm(e);
	}
	function um(e, t, n) {
		return n(function() {
			dm(t) && fm(e);
		});
	}
	function dm(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ps(e, n);
		} catch {
			return !0;
		}
	}
	function fm(e) {
		var t = Tc(e, 2);
		t !== null && b2(t, e, 2);
	}
	function pm(e) {
		var t = wp();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), up) {
				rn(!0);
				try {
					n();
				} finally {
					rn(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: rm,
			lastRenderedState: e
		}, t;
	}
	function mm(e, t, n, r) {
		return e.baseState = n, am(e, V, typeof r == "function" ? r : rm);
	}
	function hm(e, t, n, r, a) {
		if (ng(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			D.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, gm(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function gm(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			o.types = a === null ? null : a.types, D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), _m(e, t, s);
			} catch (n) {
				ym(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), _m(e, t, a);
		} catch (n) {
			ym(e, t, n);
		}
	}
	function _m(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			vm(e, t, n);
		}, function(n) {
			return ym(e, t, n);
		}) : vm(e, t, n);
	}
	function vm(e, t, n) {
		t.status = "fulfilled", t.value = n, bm(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, gm(e, n)));
	}
	function ym(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, bm(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function bm(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function xm(e, t) {
		return t;
	}
	function Sm(e, t) {
		if (R) {
			var n = K.formState;
			if (n !== null) {
				e: {
					var r = B;
					if (R) {
						if (L) {
							t: {
								for (var i = L, a = eu; i.nodeType !== 8;) if (!a || (i = d8(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								L = d8(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						nu(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = wp(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: xm,
			lastRenderedState: t
		}, n.queue = r, n = Eh.bind(null, B, r), r.dispatch = n, r = pm(!1), a = tg.bind(null, B, !1, r.queue), r = wp(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = hm.bind(null, B, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Cm(e) {
		return wm(Tp(), V, e);
	}
	function wm(e, t, n) {
		if (t = am(e, t, xm)[0], e = im(rm)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = em(t);
		} catch (e) {
			throw e === z ? hd : e;
		}
		else r = t;
		t = Tp();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (B.flags |= 2048, eh(9, { destroy: void 0 }, Tm.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Tm(e, t) {
		e.action = t;
	}
	function Em(e) {
		var t = Tp(), n = V;
		if (n !== null) return wm(t, n, e);
		Tp(), t = t.memoizedState, n = Tp();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function eh(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = B.updateQueue) === null && (t = Ep(), B.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function th() {
		return Tp().memoizedState;
	}
	function nh(e, t, n, r) {
		var i = wp();
		B.flags |= e, i.memoizedState = eh(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function rh(e, t, n, r) {
		var i = Tp();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		V !== null && r !== null && gp(r, V.memoizedState.deps) ? i.memoizedState = eh(t, a, n, r) : (B.flags |= e, i.memoizedState = eh(1 | t, a, n, r));
	}
	function ih(e, t) {
		nh(8390656, 8, e, t);
	}
	function ah(e, t) {
		rh(2048, 8, e, t);
	}
	function oh(e) {
		var t = Tp().memoizedState;
		return function(e) {
			B.flags |= 4;
			var t = B.updateQueue;
			if (t === null) t = Ep(), B.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (G & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function sh(e, t) {
		return rh(4, 2, e, t);
	}
	function ch(e, t) {
		return rh(4, 4, e, t);
	}
	function lh(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function uh(e, t, n) {
		n = n == null ? null : n.concat([e]), rh(4, 4, lh.bind(null, t, e), n);
	}
	function dh() {}
	function fh(e, t) {
		var n = Tp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && gp(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ph(e, t) {
		var n = Tp();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && gp(t, r[1])) return r[0];
		if (r = e(), up) {
			rn(!0);
			try {
				e();
			} finally {
				rn(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function mh(e, t, n) {
		return n === void 0 || op & 0x40000000 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = v2(), B.lanes |= e, by |= e, n);
	}
	function hh(e, t, n, r) {
		return ps(n, t) ? n : _f.current === null ? !(op & 106) || op & 0x40000000 && !(J & 261930) ? (wg = !0, e.memoizedState = n) : (e = v2(), B.lanes |= e, by |= e, t) : (e = mh(e, n, r), ps(e, t) || (wg = !0), e);
	}
	function gh(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		s.types = o === null ? null : o.types, D.T = s, tg(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? eg(e, t, cd(c, r), _2(e)) : eg(e, t, r, _2(e));
		} catch (n) {
			eg(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, _2());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function _h() {}
	function vh(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		gh(e, yh(e).queue, t, Se, n === null ? _h : function() {
			return bh(e), n(r);
		});
	}
	function yh(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: Se,
			baseState: Se,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: rm,
				lastRenderedState: Se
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
				lastRenderedReducer: rm,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function bh(e) {
		var t = yh(e);
		t.next === null && (t = e.alternate.memoizedState), eg(e, t.next.queue, {}, _2());
	}
	function xh() {
		return yu(Cx);
	}
	function Sh() {
		return Tp().memoizedState;
	}
	function Ch() {
		return Tp().memoizedState;
	}
	function wh(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = _2();
					e = cf(n);
					var r = lf(t, e, n);
					r !== null && (b2(r, t, n), uf(r, t, n)), t = { cache: Eu() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Th(e, t, n) {
		var r = _2();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ng(e) ? rg(t, n) : (n = wc(e, t, n, r)) !== null && (b2(n, e, r), ig(n, t, r));
	}
	function Eh(e, t, n) {
		eg(e, t, n, _2());
	}
	function eg(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (ng(e)) rg(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ps(s, o)) return Cc(e, t, i, 0), K === null && Sc(), !1;
			} catch {}
			if ((n = wc(e, t, i, r)) !== null) return b2(n, e, r), ig(n, t, r), !0;
		}
		return !1;
	}
	function tg(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: h3(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, ng(e)) {
			if (t) throw Error(i(479));
		} else (t = wc(e, n, r, 2)) !== null && b2(t, e, 2);
	}
	function ng(e) {
		var t = e.alternate;
		return e === B || t !== null && t === B;
	}
	function rg(e, t) {
		lp = cp = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function ig(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, bn(e, n);
		}
	}
	var ag = {
		readContext: yu,
		use: tm,
		useCallback: hp,
		useContext: hp,
		useEffect: hp,
		useImperativeHandle: hp,
		useLayoutEffect: hp,
		useInsertionEffect: hp,
		useMemo: hp,
		useReducer: hp,
		useRef: hp,
		useState: hp,
		useDebugValue: hp,
		useDeferredValue: hp,
		useTransition: hp,
		useSyncExternalStore: hp,
		useId: hp,
		useHostTransitionStatus: hp,
		useFormState: hp,
		useActionState: hp,
		useOptimistic: hp,
		useMemoCache: hp,
		useCacheRefresh: hp,
		useEffectEvent: hp
	}, og = {
		readContext: yu,
		use: tm,
		useCallback: function(e, t) {
			return wp().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: yu,
		useEffect: ih,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), nh(4194308, 4, lh.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return nh(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			nh(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = wp();
			t = t === void 0 ? null : t;
			var r = e();
			if (up) {
				rn(!0);
				try {
					e();
				} finally {
					rn(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = wp();
			if (n !== void 0) {
				var i = n(t);
				if (up) {
					rn(!0);
					try {
						n(t);
					} finally {
						rn(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Th.bind(null, B, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = wp();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = pm(e);
			var t = e.queue, n = Eh.bind(null, B, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: dh,
		useDeferredValue: function(e, t) {
			return mh(wp(), e, t);
		},
		useTransition: function() {
			var e = pm(!1);
			return e = gh.bind(null, B, e.queue, !0, !1), wp().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = B, a = wp();
			if (R) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), K === null) throw Error(i(349));
				J & 127 || cm(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ih(um.bind(null, r, o, e), [e]), r.flags |= 2048, eh(9, { destroy: void 0 }, lm.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = wp(), t = K.identifierPrefix;
			if (R) {
				var n = bl, r = yl;
				n = (r & ~(1 << 32 - an(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = dp++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = mp++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: xh,
		useFormState: Sm,
		useActionState: Sm,
		useOptimistic: function(e) {
			var t = wp();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = tg.bind(null, B, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: nm,
		useCacheRefresh: function() {
			return wp().memoizedState = wh.bind(null, B);
		},
		useEffectEvent: function(e) {
			var t = wp(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (G & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, sg = {
		readContext: yu,
		use: tm,
		useCallback: fh,
		useContext: yu,
		useEffect: ah,
		useImperativeHandle: uh,
		useInsertionEffect: sh,
		useLayoutEffect: ch,
		useMemo: ph,
		useReducer: im,
		useRef: th,
		useState: function() {
			return im(rm);
		},
		useDebugValue: dh,
		useDeferredValue: function(e, t) {
			return hh(Tp(), V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = im(rm)[0], t = Tp().memoizedState;
			return [typeof e == "boolean" ? e : em(e), t];
		},
		useSyncExternalStore: sm,
		useId: Sh,
		useHostTransitionStatus: xh,
		useFormState: Cm,
		useActionState: Cm,
		useOptimistic: function(e, t) {
			return mm(Tp(), V, e, t);
		},
		useMemoCache: nm,
		useCacheRefresh: Ch,
		useEffectEvent: oh
	}, cg = {
		readContext: yu,
		use: tm,
		useCallback: fh,
		useContext: yu,
		useEffect: ah,
		useImperativeHandle: uh,
		useInsertionEffect: sh,
		useLayoutEffect: ch,
		useMemo: ph,
		useReducer: om,
		useRef: th,
		useState: function() {
			return om(rm);
		},
		useDebugValue: dh,
		useDeferredValue: function(e, t) {
			var n = Tp();
			return V === null ? mh(n, e, t) : hh(n, V.memoizedState, e, t);
		},
		useTransition: function() {
			var e = om(rm)[0], t = Tp().memoizedState;
			return [typeof e == "boolean" ? e : em(e), t];
		},
		useSyncExternalStore: sm,
		useId: Sh,
		useHostTransitionStatus: xh,
		useFormState: Em,
		useActionState: Em,
		useOptimistic: function(e, t) {
			var n = Tp();
			return V === null ? (n.baseState = e, [e, n.queue.dispatch]) : mm(n, V, e, t);
		},
		useMemoCache: nm,
		useCacheRefresh: Ch,
		useEffectEvent: oh
	};
	function lg(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : S({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var ug = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = cf(r);
			i.payload = t, n != null && (i.callback = n), (t = lf(e, i, r)) !== null && (b2(t, e, r), uf(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = _2(), i = cf(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = lf(e, i, r)) !== null && (b2(t, e, r), uf(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = _2(), r = cf(n);
			r.tag = 2, t != null && (r.callback = t), (t = lf(e, r, n)) !== null && (b2(t, e, n), uf(t, e, n));
		}
	};
	function dg(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !ms(n, r) || !ms(i, a) : !0;
	}
	function fg(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ug.enqueueReplaceState(t, t.state, null);
	}
	function pg(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = S({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function mg(e) {
		vc(e);
	}
	function hg(e) {
		console.error(e);
	}
	function gg(e) {
		vc(e);
	}
	function _g(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function vg(e, t, n) {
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
	function yg(e, t, n) {
		return n = cf(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			_g(e, t);
		}, n;
	}
	function bg(e) {
		return e = cf(e), e.tag = 3, e;
	}
	function xg(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				vg(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			vg(t, n, r), typeof i != "function" && (a2 === null ? a2 = /* @__PURE__ */ new Set([this]) : a2.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Sg(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && gu(t, n, a, !0), (n = Sf.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Cf === null ? a4() : n.alternate === null && yy === 0 && (yy = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === gd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), w4(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === gd ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), w4(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return w4(e, r, a), a4(), !1;
		}
		if (R) return (t = Sf.current) === null ? (r !== tu && (t = Error(i(423), { cause: r }), cu(dl(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = dl(r, n), a = yg(e.stateNode, r, a), df(e, a), yy !== 4 && (yy = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== tu && (e = Error(i(422), { cause: r }), cu(dl(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = dl(o, n), Ty === null ? Ty = [o] : Ty.push(o), yy !== 4 && (yy = 2), t === null) return !0;
		r = dl(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = yg(n.stateNode, r, e), df(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (a2 === null || !a2.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = bg(a), xg(a, e, n, r), df(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Cg = Error(i(461)), wg = !1;
	function Tg(e, t, n, r) {
		t.child = e === null ? rf(t, null, n, r) : nf(t, e.child, n, r);
	}
	function Eg(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return vu(t), r = _p(e, t, n, o, a, i), s = xp(), e !== null && !wg ? (Sp(e, t, i), E_(e, t, i)) : (R && s && Cl(t), t.flags |= 1, Tg(e, t, r, i), t.child);
	}
	function e_(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !il(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, t_(e, t, a, r, i)) : (e = P(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !e1(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? ms : n, n(o, r) && e.ref === t.ref) return E_(e, t, i);
		}
		return t.flags |= 1, e = al(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function t_(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (ms(a, r) && e.ref === t.ref) {
				if (wg = !1, t.pendingProps = r = a, e1(e, i)) e.flags & 131072 && (wg = !0);
				else return t.lanes = e.lanes, E_(e, t, i);
			}
		}
		return l_(e, t, n, r, i);
	}
	function n_(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return i_(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && fd(t, a === null ? null : a.cachePool), a === null ? bf() : yf(t, a), Ef(t);
			else return r = t.lanes = 536870912, i_(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && fd(t, null), bf(), ep()) : (fd(t, a.cachePool), yf(t, a), ep(), t.memoizedState = null);
		return Tg(e, t, i, n), t.child;
	}
	function r_(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function i_(e, t, n, r, i) {
		var a = dd();
		return a = a === null ? null : {
			parent: Tu._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && fd(t, null), bf(), Ef(t), e !== null && gu(e, t, r, !0), t.childLanes = i, null;
	}
	function a_(e, t) {
		return t = v_({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function o_(e, t, n) {
		return nf(t, e.child, null, n), e = a_(t, t.pendingProps), e.flags |= 2, tp(t), t.memoizedState = null, e;
	}
	function s_(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (R) {
				if (r.mode === "hidden") return e = a_(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, r_(null, e);
				if (Tf(t), (e = L) ? (e = s8(e, eu), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: vl === null ? null : {
						id: yl,
						overflow: bl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = F(e), n.return = t, t.child = n, I = t, L = null)) : e = null, e === null) throw nu(t);
				return t.lanes = 536870912, null;
			}
			return a_(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Tf(t), a) {
				if (t.flags & 256) t.flags &= -257, t = o_(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (wg || gu(e, t, n, !1), a = (n & e.childLanes) !== 0, wg || a) {
				if (_f.current === null) {
					if ((r = K) !== null && (s = xn(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, Tc(e, s), b2(r, e, s), Cg;
					a4();
				}
				t = o_(e, t, n);
			} else e = o.treeContext, L = d8(s.nextSibling), I = t, R = !0, El = null, eu = !1, e !== null && Tl(t, e), t = a_(t, r), t.flags |= 0x8001000;
			return t;
		}
		return e = al(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function c_(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function l_(e, t, n, r, i) {
		return vu(t), n = _p(e, t, n, r, void 0, i), r = xp(), e !== null && !wg ? (Sp(e, t, i), E_(e, t, i)) : (R && r && Cl(t), t.flags |= 1, Tg(e, t, n, i), t.child);
	}
	function u_(e, t, n, r, i, a) {
		return vu(t), t.updateQueue = null, n = yp(t, r, n, i), vp(e), r = xp(), e !== null && !wg ? (Sp(e, t, a), E_(e, t, a)) : (R && r && Cl(t), t.flags |= 1, Tg(e, t, n, a), t.child);
	}
	function d_(e, t, n, r, i) {
		if (vu(t), t.stateNode === null) {
			var a = tl, o = n.contextType;
			typeof o == "object" && o && (a = yu(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = ug, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, of(t), o = n.contextType, a.context = typeof o == "object" && o ? yu(o) : tl, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (lg(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && ug.enqueueReplaceState(a, a.state, null), mf(t, r, a, i), pf(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = pg(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = tl, typeof u == "object" && u && (o = yu(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && fg(t, a, r, o), af = !1;
			var f = t.memoizedState;
			a.state = f, mf(t, r, a, i), pf(), l = t.memoizedState, s || f !== l || af ? (typeof d == "function" && (lg(t, n, d, r), l = t.memoizedState), (c = af || dg(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, sf(e, t), o = t.memoizedProps, u = pg(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = tl, typeof l == "object" && l && (c = yu(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && fg(t, a, r, c), af = !1, f = t.memoizedState, a.state = f, mf(t, r, a, i), pf();
			var p = t.memoizedState;
			o !== d || f !== p || af || e !== null && e.dependencies !== null && _u(e.dependencies) ? (typeof s == "function" && (lg(t, n, s, r), p = t.memoizedState), (u = af || dg(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && _u(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, c_(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = nf(t, e.child, null, i), t.child = nf(t, null, n, i)) : Tg(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = E_(e, t, i), e;
	}
	function f_(e, t, n, r) {
		return ou(), t.flags |= 256, Tg(e, t, n, r), t.child;
	}
	var p_ = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function m_(e) {
		return {
			baseLanes: e,
			cachePool: pd()
		};
	}
	function h_(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Cy), e;
	}
	function g_(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(np.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (R) {
				if (a ? wf(t) : ep(), (e = L) ? (e = s8(e, eu), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: vl === null ? null : {
						id: yl,
						overflow: bl
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = F(e), n.return = t, t.child = n, I = t, L = null)) : e = null, e === null) throw nu(t);
				return t.lanes = l8(e) ? 32 : 536870912, null;
			}
			return o = r.children, r = r.fallback, a ? (ep(), a = t.mode, o = v_({
				mode: "hidden",
				children: o
			}, a), r = sl(r, a, n, null), o.return = t, r.return = t, o.sibling = r, t.child = o, r = t.child, r.memoizedState = m_(n), r.childLanes = h_(e, s, n), t.memoizedState = p_, r_(null, r)) : (wf(t), __(t, o));
		}
		var c = e.memoizedState;
		if (c !== null) {
			var l = c.dehydrated;
			if (l !== null) return function(e, t, n, r, a, o, s, c) {
				if (n) return t.flags & 256 ? (wf(t), t.flags &= -257, y_(e, t, c)) : t.memoizedState === null ? (ep(), o = a.fallback, s = t.mode, a = v_({
					mode: "visible",
					children: a.children
				}, s), o = sl(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, nf(t, e.child, null, c), a = t.child, a.memoizedState = m_(c), a.childLanes = h_(e, r, c), t.memoizedState = p_, r_(null, a)) : (ep(), t.child = e.child, t.flags |= 128, null);
				if (wf(t), l8(o)) {
					if (r = o.nextSibling && o.nextSibling.dataset) var l = r.dgst;
					return (r = l) !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, cu({
						value: a,
						source: null,
						stack: null
					})), y_(e, t, c);
				}
				if (wg || gu(e, t, c, !1), r = (c & e.childLanes) !== 0, wg || r) {
					if (_f.current !== null) return y_(e, t, c);
					if ((r = K) !== null && (a = xn(r, c)) !== 0 && a !== s.retryLane) throw s.retryLane = a, Tc(e, a), b2(r, e, a), Cg;
					return c8(o) || a4(), y_(e, t, c);
				}
				return c8(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, L = d8(o.nextSibling), I = t, R = !0, El = null, eu = !1, e !== null && Tl(t, e), t = __(t, a.children), t.flags |= 0x8001000, t);
			}(e, t, o, s, r, l, c, n);
		}
		return a ? (ep(), a = r.fallback, o = t.mode, c = e.child, l = c.sibling, r = al(c, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = c.subtreeFlags & 0x47f00000, l === null ? (a = sl(a, o, n, null), a.flags |= 2) : a = al(l, a), a.return = t, r.return = t, r.sibling = a, t.child = r, r_(null, r), r = t.child, (a = e.child.memoizedState) === null ? a = m_(n) : ((o = a.cachePool) === null ? o = pd() : (c = Tu._currentValue, o = o.parent === c ? o : {
			parent: c,
			pool: c
		}), a = {
			baseLanes: a.baseLanes | n,
			cachePool: o
		}), r.memoizedState = a, r.childLanes = h_(e, s, n), t.memoizedState = p_, r_(e.child, r)) : (wf(t), n = e.child, e = n.sibling, n = al(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function __(e, t) {
		return t = v_({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function v_(e, t) {
		return e = rl(22, e, null, t), e.lanes = 0, e;
	}
	function y_(e, t, n) {
		return nf(t, e.child, null, n), e = __(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function b_(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), mu(e.return, t, n);
	}
	function x_(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && ap(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function S_(e, t, n, r, i, a) {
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
	function C_(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function w_(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = np.current;
		if (t.flags & 128) return rp(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, rp(t, o), i === "backwards" && e !== null ? (C_(e), Tg(e, t, r, n), C_(e)) : Tg(e, t, r, n), r = R ? hl : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && b_(e, n, t);
			else if (e.tag === 19) b_(e, n, t);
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
			case "backwards":
				(n = x_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, C_(t)), S_(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && ap(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				S_(t, !0, n, null, a, r);
				break;
			case "together":
				S_(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: (n = x_(t.child)) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), S_(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function T_(e, t, n) {
		var r = t.pendingProps;
		return fu(t, t.type, r.value), Tg(e, t, r.children, n), t.child;
	}
	function E_(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), by |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (gu(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = al(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = al(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function e1(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && _u(e));
	}
	function t1(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) wg = !0;
			else {
				if (!e1(e, n) && !(t.flags & 128)) return wg = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							rt(t, t.stateNode.containerInfo), fu(t, Tu, e.memoizedState.cache), ou();
							break;
						case 27:
						case 5:
							at(t);
							break;
						case 4:
							rt(t, t.stateNode.containerInfo);
							break;
						case 10:
							fu(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, Tf(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) {
								if (r.dehydrated !== null) return wf(t), t.flags |= 128, null;
								r = gu(e, t, n, !1);
								var i = t.child.childLanes;
								return r || (n & i) !== 0 ? g_(e, t, n) : (wf(t), (e = E_(e, t, n)) === null ? null : e.sibling);
							}
							wf(t);
							break;
						case 19:
							if (t.flags & 128) return w_(e, t, n);
							if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (gu(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return w_(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), rp(t, np.current), r) break;
							return null;
						case 22: return t.lanes = 0, n_(e, t, n, t.pendingProps);
						case 24: fu(t, Tu, e.memoizedState.cache);
					}
					return E_(e, t, n);
				}(e, t, n);
				wg = !!(e.flags & 131072);
			}
		} else wg = !1, R && t.flags & 1048576 && Sl(t, hl, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = yd(t.elementType), t.type = e, typeof e == "function") il(e) ? (r = pg(e, r), t.tag = 1, t = d_(null, t, e, r, n)) : (t.tag = 0, t = l_(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === ae) {
								t.tag = 11, t = Eg(null, t, e, r, n);
								break e;
							}
							if (a === E) {
								t.tag = 14, t = e_(null, t, e, r, n);
								break e;
							}
							if (a === ie) {
								t.tag = 10, t.type = e, t = T_(null, t, n);
								break e;
							}
						}
						throw t = be(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return l_(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = pg(r, t.pendingProps), d_(e, t, r, a, n);
			case 3:
				e: {
					if (rt(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, sf(e, t), mf(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, fu(t, Tu, r), r !== o.cache && hu(t, [Tu], n, !0), pf(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = f_(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = dl(Error(i(424)), t), cu(a), t = f_(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, L = d8(e.firstChild), I = t, R = !0, El = null, eu = !0, n = rf(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 0x8001000, n = n.sibling;
					} else {
						if (ou(), r === a) {
							t = E_(e, t, n);
							break e;
						}
						Tg(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return c_(e, t), e === null ? (n = w8(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : R || (t.stateNode = v6(t.type, t.pendingProps, tt.current, t)) : t.memoizedState = w8(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return at(t), e === null && R && (r = t.stateNode = h8(t.type, t.pendingProps, tt.current), I = t, eu = !0, a = L, eb(t.type) ? (f8 = a, L = d8(r.firstChild)) : L = a), Tg(e, t, t.pendingProps.children, n), c_(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && R && ((a = r = L) && ((r = a8(r, t.type, t.pendingProps, eu)) === null ? a = !1 : (t.stateNode = r, I = t, L = d8(r.firstChild), eu = !1, a = !0)), a || nu(t)), at(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, y6(a, o) ? r = null : s !== null && y6(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = _p(e, t, bp, null, null, n), Cx._currentValue = a), c_(e, t), Tg(e, t, r, n), t.child;
			case 6: return e === null && R && ((e = n = L) && ((n = o8(n, t.pendingProps, eu)) === null ? e = !1 : (t.stateNode = n, I = t, L = null, e = !0)), e || nu(t)), null;
			case 13: return g_(e, t, n);
			case 4: return rt(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = nf(t, null, r, n) : Tg(e, t, r, n), t.child;
			case 11: return Eg(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, c_(e, t), Tg(e, t, r, n), t.child;
			case 8:
			case 12: return Tg(e, t, t.pendingProps.children, n), t.child;
			case 10: return T_(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, vu(t), a = yu(a), r = r(a), t.flags |= 1, Tg(e, t, r, n), t.child;
			case 14: return e_(e, t, t.type, t.pendingProps, n);
			case 15: return t_(e, t, t.type, t.pendingProps, n);
			case 19: return w_(e, t, n);
			case 31: return s_(e, t, n);
			case 22: return n_(e, t, n, t.pendingProps);
			case 24: return vu(t), r = yu(Tu), e === null ? ((a = dd()) === null && (a = K, o = Eu(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, of(t), fu(t, Tu, a)) : ((e.lanes & n) !== 0 && (sf(e, t), mf(t, null, null, n), pf()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, fu(t, Tu, r), r !== a.cache && hu(t, [Tu], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), fu(t, Tu, r))), Tg(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), (r = t.pendingProps).name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : R && Cl(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : c_(e, t), Tg(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function n1(e) {
		e.flags |= 4;
	}
	function r1(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? dx(t, r) : dx(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (n4()) e.flags |= 8192;
				else throw bd = gd, md;
			}
		} else e.flags &= -16777217;
	}
	function i1(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !fx(t)) {
			if (n4()) e.flags |= 8192;
			else throw bd = gd, md;
		}
	}
	function a1(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : gn(), e.lanes |= t, wy |= t);
	}
	function o1(e, t) {
		if (!R) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function H(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0x47f00000, r |= i.flags & 0x47f00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function s1(e, t, n) {
		var r = t.pendingProps;
		switch (wl(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return H(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), pu(Tu), it(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (au(t) ? n1(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, su())), H(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (n1(t), o === null ? (H(t), r1(t, a, null, r, n)) : (H(t), i1(t, o))) : o ? o === e.memoizedState ? (H(t), t.flags &= -16777217) : (n1(t), H(t), i1(t, o)) : ((e = e.memoizedProps) !== r && n1(t), H(t), r1(t, a, e, r, n)), null;
			case 27:
				if (ot(t), n = tt.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return H(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ee.current, au(t) ? ru(t, e) : (e = h8(a, r, n), t.stateNode = e, n1(t));
				}
				return H(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (ot(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return H(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ee.current, au(t)) ru(t, o);
					else {
						var s = h6(tt.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[er] = t, o[tr] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, l6(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && n1(t);
					}
				}
				return H(t), t.subtreeFlags &= -33554433, r1(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && n1(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = tt.current, au(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = I) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[er] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || s6(e.nodeValue, n))) || nu(t, !0);
					} else e = h6(e).createTextNode(r), e[er] = t, t.stateNode = e;
				}
				return H(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = au(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[er] = t;
						} else ou(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						H(t), e = !1;
					} else n = su(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (tp(t), t) : (tp(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return H(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = au(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[er] = t;
						} else ou(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						H(t), a = !1;
					} else a = su(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (tp(t), t) : (tp(t), null);
				}
				return tp(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), a1(t, t.updateQueue), H(t), null);
			case 4: return it(), e === null && w3(t.stateNode.containerInfo), t.flags |= 67108864, H(t), null;
			case 10: return pu(t.type), H(t), null;
			case 19:
				if (ip(t), (r = t.memoizedState) === null) return H(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) o1(r, !1);
					else {
						if (yy !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = ap(e)) !== null) {
								for (t.flags |= 128, o1(r, !1), e = o.updateQueue, t.updateQueue = e, a1(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ol(n, e), n = n.sibling;
								return rp(t, np.current & 1 | 2), R && xl(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && yt() > r2 && (t.flags |= 128, a = !0, o1(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = ap(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, a1(t, e), o1(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !R) return H(t), null;
						} else 2 * yt() - r.renderingStartTime > r2 && n !== 536870912 && (t.flags |= 128, a = !0, o1(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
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
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = yt(), e.sibling = null, o = np.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || R ? rp(t, o) : (n = o, A(Sf, t), A(np, n), Cf === null && (Cf = t)), R && xl(t, r.treeForkCount), e;
				}
				return H(t), null;
			case 22:
			case 23: return tp(t), xf(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (H(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : H(t), (n = t.updateQueue) !== null && a1(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && k(ud), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), pu(Tu), H(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, H(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function c1(e, t) {
		switch (wl(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return pu(Tu), it(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ot(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (tp(t), t.alternate === null) throw Error(i(340));
					ou();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (tp(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					ou();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return ip(t), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, (e = t.memoizedState) !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return it(), null;
			case 10: return pu(t.type), null;
			case 22:
			case 23: return tp(t), xf(), e !== null && k(ud), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return pu(Tu), null;
			default: return null;
		}
	}
	function l1(e, t) {
		switch (wl(t), t.tag) {
			case 3:
				pu(Tu), it();
				break;
			case 26:
			case 27:
			case 5:
				ot(t);
				break;
			case 4:
				it();
				break;
			case 31:
				t.memoizedState !== null && tp(t);
				break;
			case 13:
				tp(t);
				break;
			case 19:
				ip(t);
				break;
			case 10:
				pu(t.type);
				break;
			case 22:
			case 23:
				tp(t), xf(), e !== null && k(ud);
				break;
			case 24: pu(Tu);
		}
	}
	function u1(e, t) {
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
	function d1(e, t, n) {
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
	function f1(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				gf(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function p1(e, t, n) {
		n.props = pg(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function m1(e, t) {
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
						var i = e.stateNode, a = gc(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = db(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new fb(e);
							u(e.child, !1, e8, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function h1(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function g1(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) n8(e.stateNode, t[n]);
	}
	function _1(e) {
		for (var t = e.return; t !== null && (b1(t) && n8(e.stateNode, t.stateNode), !y1(t));) t = t.return;
	}
	function v1(e) {
		for (var t = e.return; t !== null && (b1(t) && r8(e.stateNode, t.stateNode), !y1(t));) t = t.return;
	}
	function y1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function b1(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function x1(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function S1(e, t, n) {
		try {
			var r = e.stateNode;
			d6(r, e.type, n, t), r[tr] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function C1(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && eb(e.type) || e.tag === 4;
	}
	function w1(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || C1(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && eb(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function T1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(i), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = yi)), g1(e, r), M = !0;
		else if (i !== 4 && (i === 27 && (g1(e, r), r = null, eb(e.type) && (n = e.stateNode, t = null)), (e = e.child) !== null)) for (T1(e, t, n, r), e = e.sibling; e !== null;) T1(e, t, n, r), e = e.sibling;
	}
	function E1(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), g1(e, r), M = !0;
		else if (i !== 4 && (i === 27 && (g1(e, r), r = null, eb(e.type) && (n = e.stateNode)), (e = e.child) !== null)) for (E1(e, t, n, r), e = e.sibling; e !== null;) E1(e, t, n, r), e = e.sibling;
	}
	function e0(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			l6(t, r, n), t[er] = e, t[tr] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var t0 = !1, n0 = null;
	function r0(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (t0 = !0);
	}
	var i0 = null;
	function a0() {
		var e = i0;
		return i0 = null, e;
	}
	var o0 = 0;
	function s0(e, t, n, r, i) {
		return o0 = 0, c0(e.child, t, n, r, i);
	}
	function c0(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = ob(o);
					r.push(s), s.view && (a = !0);
				} else a || ob(o).view && (a = !0);
				t0 = !0, rb(o, o0 === 0 ? t : t + "_" + o0, n), o0++;
			} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || c0(e.child, t, n, r, i) && (a = !0);
			e = e.sibling;
		}
		return a;
	}
	function l0(e, t) {
		for (; e !== null;) e.tag === 5 ? ib(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || l0(e.child, t), e = e.sibling;
	}
	function u0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (u0(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				(t = N(t.default, t.share)) !== "none" && (s0(e, n, t, null, !1) || l0(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function d0(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = gc(r, n), a = N(r.default, n.paired ? r.share : r.enter);
			a === "none" ? u0(e) : s0(e, i, a, null, !1) ? (u0(e), n.paired || t || y2(e, r.onEnter)) : l0(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) d0(e, t), e = e.sibling;
		else u0(e);
	}
	function f0(e) {
		if (n0 !== null && n0.size !== 0) {
			var t = n0;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = N(n.default, n.share);
								if (a !== "none" && (s0(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, y2(e, n.onShare)) : l0(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					f0(e);
				}
				e = e.sibling;
			}
		}
	}
	function p0(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = gc(t, e.stateNode), r = n0 === null ? void 0 : n0.get(n), i = N(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (s0(e, n, i, null, !1) ? r === void 0 ? y2(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, n0.delete(n), y2(e, t.onShare)) : l0(e.child, !1)), n0 !== null && f0(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) p0(e), e = e.sibling;
		else n0 !== null && f0(e);
	}
	function m0(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = gc(t, e.stateNode);
				t = N(t.default, t.update), e.flags &= -5, t !== "none" && s0(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && m0(e);
			e = e.sibling;
		}
	}
	function h0(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, l0(e.child, !1));
				}
				h0(e);
			}
			e = e.sibling;
		}
	}
	function g0(e) {
		if (e.tag === 30) e.stateNode.paired = null, l0(e.child, !1), h0(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) g0(e), e = e.sibling;
		else h0(e);
	}
	function _0(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? l0(e.child, !1) : e.subtreeFlags & 33554432 && _0(e), e = e.sibling;
	}
	function v0(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && o0 < a.length) {
					var l = a[o0], u = ob(c);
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
				e.flags & 4 && rb(c, o0 === 0 ? n : n + "_" + o0, i), s && e.flags & 4 || (i0 === null && (i0 = []), i0.push(c, o0 === 0 ? r : r + "_" + o0, t.memoizedProps)), o0++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : v0(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function y0(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = gc(n, r), a = N(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(sb);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				o0 = 0, i = v0(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || y2(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && y0(e, t);
			e = e.sibling;
		}
	}
	var b0 = !1, U = !1, x0 = !1, S0 = !1, C0 = typeof WeakSet == "function" ? WeakSet : Set, w0 = null, T0 = !1, E0 = !1, ev = !1, tv = !1;
	function nv(e, t, n) {
		if (e = e.containerInfo, p6 = r5, e = ys(e), bs(e)) {
			if ("selectionStart" in e) var r = {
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
		for (m6 = {
			focusedElem: e,
			selectionRange: r
		}, r5 = !1, n = (n & 335544064) === n, w0 = t, t = n ? 9270 : 1024; w0 !== null;) {
			if (e = w0, n && (r = e.deletions) !== null) for (a = 0; a < r.length; a++) n && p0(r[a]);
			if (e.alternate === null && e.flags & 2) n && r0(e), rv(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && p0(r), rv(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && r0(e), rv(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, w0 = r) : (n && m0(e), rv(n));
			}
		}
		n0 = null;
	}
	function rv(e) {
		for (; w0 !== null;) {
			var t = w0, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = pg(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							Z(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, (n = r.nodeType) === 9) i8(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								i8(r);
								break;
							default: r.textContent = "";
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
					n && r !== null && (n = gc(r.memoizedProps, r.stateNode), a = t.memoizedProps, (a = N(a.default, a.update)) !== "none" && s0(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if ((r = t.sibling) !== null) {
				r.return = t.return, w0 = r;
				break;
			}
			w0 = t.return;
		}
	}
	function iv(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Sv(e, n), r & 4 && u1(5, n);
				break;
			case 1:
				if (Sv(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = pg(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && f1(n), r & 512 && m1(n, n.return);
				break;
			case 3:
				if (Sv(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						gf(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && e0(n);
			case 26:
			case 5:
				Sv(e, n), t === null && r & 4 && x1(n), r & 512 && m1(n, n.return);
				break;
			case 12:
				Sv(e, n);
				break;
			case 31:
				Sv(e, n), r & 4 && fv(e, n);
				break;
			case 13:
				Sv(e, n), r & 4 && pv(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = e3.bind(null, n), u8(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || b0)) {
					var a = t !== null && t.memoizedState !== null || U;
					t = b0, i = U, b0 = r, (U = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), wv(e, n, r)) : Sv(e, n), b0 = t, U = i;
				}
				break;
			case 30:
				Sv(e, n), r & 512 && m1(n, n.return);
				break;
			case 7: r & 512 && m1(n, n.return);
			default: Sv(e, n);
		}
	}
	function av(e, t) {
		for (e = e.child; e !== null;) ov(e, t), e = e.sibling;
	}
	function ov(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					Z(e, e.return, t);
				}
				sv(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, M = !0;
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? nb(s, !0) : nb(e.stateNode, !1);
				} catch (t) {
					Z(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && av(e, t);
				break;
			default: av(e, t);
		}
	}
	function sv(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			e: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						ov(n, r);
						break e;
					case 22:
						n.memoizedState === null && sv(n, r);
						break e;
					default: sv(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function cv(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, cv(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && lr(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var W = null, lv = !1;
	function uv(e, t, n) {
		for (n = n.child; n !== null;) dv(e, t, n), n = n.sibling;
	}
	function dv(e, t, n) {
		if (nn && typeof nn.onCommitFiberUnmount == "function") try {
			nn.onCommitFiberUnmount(tn, n);
		} catch {}
		switch (n.tag) {
			case 26:
				U || h1(n, t), uv(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !U && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				U || h1(n, t), v1(n);
				var r = W, i = lv;
				eb(n.type) && (W = n.stateNode, lv = !1), uv(e, t, n), g8(n.stateNode, n.type, n.memoizedProps), W = r, lv = i;
				break;
			case 5: U || h1(n, t), v1(n);
			case 6:
				if (n.tag === 6 && v1(n), r = W, i = lv, W = null, uv(e, t, n), W = r, lv = i, W !== null) {
					if (lv) try {
						(W.nodeType === 9 ? W.body : W.nodeName === "HTML" ? W.ownerDocument.body : W).removeChild(n.stateNode), M = !0;
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						W.removeChild(n.stateNode), M = !0;
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				W !== null && (lv ? (e = W, tb(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), t7(e)) : tb(W, n.stateNode));
				break;
			case 4:
				r = W, i = lv, W = n.stateNode.containerInfo, lv = !0, uv(e, t, n), W = r, lv = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				d1(2, n, t), U || d1(4, n, t), uv(e, t, n);
				break;
			case 1:
				U || (h1(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && p1(n, t, r)), uv(e, t, n);
				break;
			case 21:
				uv(e, t, n);
				break;
			case 22:
				U = (r = U) || n.memoizedState !== null, uv(e, t, n), U = r;
				break;
			case 30:
				h1(n, t), uv(e, t, n);
				break;
			case 7:
				U || h1(n, t), uv(e, t, n);
				break;
			default: uv(e, t, n);
		}
	}
	function fv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				t7(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function pv(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			t7(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function mv(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new C0()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new C0()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = t3.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function hv(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			e: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (eb(l.type)) {
							W = l.stateNode, lv = !1;
							break e;
						}
						break;
					case 5:
						W = l.stateNode, lv = !1;
						break e;
					case 3:
					case 4:
						W = l.stateNode.containerInfo, lv = !0;
						break e;
				}
				l = l.return;
			}
			if (W === null) throw Error(i(160));
			dv(s, c, o), W = null, lv = !1, (s = o.alternate) !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) _v(t, e, n), t = t.sibling;
	}
	var gv = null;
	function _v(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, (r = r === null ? null : r.events) !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				hv(t, e, n), vv(e), a & 4 && (d1(3, e, e.return), u1(3, e), d1(5, e, e.return));
				break;
			case 1:
				hv(t, e, n), vv(e), a & 512 && (U || r === null || h1(r, r.return)), a & 64 && b0 && (e = e.updateQueue) !== null && (t = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t));
				break;
			case 26:
				if (o = gv, hv(t, e, n), vv(e), a & 512 && (U || r === null || h1(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (b0) e.stateNode = v6(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									e: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										t: switch (t) {
											case "title":
												(!(r = a.getElementsByTagName("title")[0]) || r[sr] || r[er] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), l6(r, t, n), r[er] = e, pr(r), t = r;
												break e;
											case "link":
												if (o = lx("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = lx("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if ((r = o[s]).getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break t;
													}
												}
												r = a.createElement(t), l6(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[er] = e, pr(r), t = r;
									}
									e.stateNode = t;
								}
							} else b0 || ux(o, e.type, e.stateNode);
						} else e.stateNode = ix(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && S1(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode) === null || U || t.parentNode.removeChild(t) : a.count--, n === null ? b0 || ux(o, e.type, e.stateNode) : ix(o, n, e.memoizedProps));
				}
				break;
			case 27:
				hv(t, e, n), vv(e), a & 512 && (U || r === null || h1(r, r.return)), r !== null && a & 4 && S1(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = x0, x0 = !1, hv(t, e, n), x0 = o, vv(e), a & 512 && (U || r === null || h1(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						di(t, ""), M = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, S1(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (S0 = !0);
				break;
			case 6:
				if (hv(t, e, n), vv(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, M = !0;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (M = !1, cx = null, o = gv, gv = b8(t.containerInfo), hv(t, e, n), gv = o, vv(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					t7(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				S0 && (S0 = !1, yv(e)), M = !1;
				break;
			case 4:
				a = x0, x0 = b0, r = Sr(), o = gv, gv = b8(e.stateNode.containerInfo), hv(t, e, n), vv(e), gv = o, M && E0 && (ev = !0), M = r, x0 = a;
				break;
			case 12:
				hv(t, e, n), vv(e);
				break;
			case 31:
				hv(t, e, n), vv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 13:
				hv(t, e, n), vv(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (t2 = yt()), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = b0, l = U, u = x0;
				b0 = c || o, x0 = u || o, U = l || s, hv(t, e, n), U = l, x0 = u, b0 = c, vv(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || b0 || U || (t = s || U, n = b0, r = U, b0 = o || b0, U = t, Cv(e, 2), b0 = n, U = r), !o && x0 || av(e, o)), a & 4 && (t = e.updateQueue) !== null && (n = t.retryQueue) !== null && (t.retryQueue = null, mv(e, n));
				break;
			case 19:
				hv(t, e, n), vv(e), a & 4 && (t = e.updateQueue) !== null && (e.updateQueue = null, mv(e, t));
				break;
			case 30:
				a & 512 && (U || r === null || h1(r, r.return)), a = Sr(), o = E0, s = (n & 335544064) === n, c = e.memoizedProps, E0 = s && N(c.default, c.update) !== "none", hv(t, e, n), vv(e), s && r !== null && M && (e.flags |= 4), E0 = o, M = a;
				break;
			case 21: break;
			case 7: a & 512 && (U || r === null || h1(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: hv(t, e, n), vv(e);
		}
	}
	function vv(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (C1(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (b1(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (y1(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						E1(e, w1(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (di(l, ""), n.flags &= -33), E1(e, w1(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						T1(e, w1(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function yv(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			yv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, r5 = !0, t.reset(), r5 = !1), e = e.sibling;
		}
	}
	function bv(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) xv(t, e), t = t.sibling;
		else y0(t, !1);
	}
	function xv(e, t) {
		var n = e.alternate;
		if (n === null) d0(e, !1);
		else switch (e.tag) {
			case 3:
				if (tv = T0 = !1, a0(), bv(t, e), !T0 && !ev) {
					if ((e = i0) !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						ib(n, e[r + 2]), (n = n.ownerDocument.documentElement) !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, (e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), tv = !0;
				}
				i0 = null;
				break;
			case 5:
				bv(t, e);
				break;
			case 4:
				r = T0, T0 = !1, bv(t, e), T0 && (ev = !0), T0 = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? bv(t, e) : d0(e, !1));
				break;
			case 30:
				r = T0, i = a0(), T0 = !1, bv(t, e), T0 && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = gc(a, o), o = gc(n.memoizedProps, o);
				var s = N(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, o0 = 0, t = v0(e, n, t, o, s, a, !0), o0 !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (y2(e, e.memoizedProps.onUpdate), i0 = i) : i !== null && (i.push.apply(i, i0), i0 = i), T0 = e.flags & 32 ? !0 : r;
				break;
			default: bv(t, e);
		}
	}
	function Sv(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) iv(e, t.alternate, t), t = t.sibling;
	}
	function Cv(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					d1(4, n, n.return), Cv(n, r);
					break;
				case 1:
					h1(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && p1(n, n.return, i), Cv(n, r);
					break;
				case 27: r & 2 && g8(n.stateNode, n.type, n.memoizedProps);
				case 5:
					h1(n, n.return), n.tag !== 5 && n.tag !== 27 || v1(n), Cv(n, r);
					break;
				case 6:
					v1(n);
					break;
				case 26:
					h1(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || U || i.parentNode.removeChild(i), Cv(n, r);
					break;
				case 22:
					n.memoizedState === null && Cv(n, r);
					break;
				case 30:
					h1(n, n.return), Cv(n, r);
					break;
				case 7: h1(n, n.return);
				default: Cv(n, r);
			}
			e = e.sibling;
		}
	}
	function wv(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					wv(i, a, n), u1(4, a);
					break;
				case 1:
					if (wv(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) hf(l[i], c);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					s && o & 64 && f1(a), m1(a, a.return);
					break;
				case 27: n & 2 && e0(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || _1(a), wv(i, a, n), s && r === null && o & 4 && x1(a), m1(a, a.return);
					break;
				case 6:
					_1(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || b0 || ux(b8(c.ownerDocument), a.type, c), wv(i, a, n), s && r === null && o & 4 && x1(a), m1(a, a.return);
					break;
				case 12:
					wv(i, a, n);
					break;
				case 31:
					wv(i, a, n), s && o & 4 && fv(i, a);
					break;
				case 13:
					wv(i, a, n), s && o & 4 && pv(i, a);
					break;
				case 22:
					a.memoizedState === null && wv(i, a, n), m1(a, a.return);
					break;
				case 30:
					wv(i, a, n), m1(a, a.return);
					break;
				case 7: m1(a, a.return);
				default: wv(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Tv(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ed(n));
	}
	function Ev(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && ed(e));
	}
	function ey(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ty(e, t, n, r), t = t.sibling;
		else i && _0(t);
	}
	function ty(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && g0(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				ey(e, t, n, r), a & 2048 && u1(9, t);
				break;
			case 1:
				ey(e, t, n, r);
				break;
			case 3:
				ey(e, t, n, r), i && tv && (e = e.containerInfo, (e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), (e = e.ownerDocument.documentElement) !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== a && (t.refCount++, a != null && ed(a)));
				break;
			case 12:
				if (a & 2048) {
					ey(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else ey(e, t, n, r);
				break;
			case 31:
			case 13:
				ey(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && g0(t), o._visibility & 2 ? ey(e, t, n, r) : (o._visibility |= 2, ny(e, t, n, r, !!(t.subtreeFlags & 10256)))) : (i && s !== null && s.memoizedState === null && g0(s), o._visibility & 2 ? ey(e, t, n, r) : ry(e, t)), a & 2048 && Tv(s, t);
				break;
			case 24:
				ey(e, t, n, r), a & 2048 && Ev(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate) !== null && (l0(a.child, !0), l0(t.child, !0)), ey(e, t, n, r);
				break;
			default: ey(e, t, n, r);
		}
	}
	function ny(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					ny(a, o, s, c, i), u1(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, ny(a, o, s, c, i)) : u._visibility & 2 ? ny(a, o, s, c, i) : ry(a, o), i && l & 2048 && Tv(o.alternate, o);
					break;
				case 24:
					ny(a, o, s, c, i), i && l & 2048 && Ev(o.alternate, o);
					break;
				default: ny(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function ry(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					ry(n, r), i & 2048 && Tv(r.alternate, r);
					break;
				case 24:
					ry(n, r), i & 2048 && Ev(r.alternate, r);
					break;
				default: ry(n, r);
			}
			t = t.sibling;
		}
	}
	var iy = 8192;
	function ay(e, t, n) {
		if (e.subtreeFlags & iy) for (e = e.child; e !== null;) oy(e, t, n), e = e.sibling;
	}
	function oy(e, t, n) {
		switch (e.tag) {
			case 26:
				ay(e, t, n), e.flags & iy && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && mx(n, e)) : hx(n, gv, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				ay(e, t, n), e.flags & iy && (e = e.stateNode, (t & 335544128) === t && mx(n, e));
				break;
			case 3:
			case 4:
				var r = gv;
				gv = b8(e.stateNode.containerInfo), ay(e, t, n), gv = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = iy, iy = 16777216, ay(e, t, n), iy = r) : ay(e, t, n));
				break;
			case 30:
				if ((e.flags & iy) !== 0 && (r = e.memoizedProps.name) != null && r !== "auto") {
					var i = e.stateNode;
					i.paired = null, n0 === null && (n0 = /* @__PURE__ */ new Map()), n0.set(r, i);
				}
				ay(e, t, n);
				break;
			default: ay(e, t, n);
		}
	}
	function sy(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function cy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, dy(r, e);
			}
			sy(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ly(e), e = e.sibling;
	}
	function ly(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				cy(e), e.flags & 2048 && d1(9, e, e.return);
				break;
			case 3:
			case 12:
				cy(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, uy(e)) : cy(e);
				break;
			default: cy(e);
		}
	}
	function uy(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				w0 = r, dy(r, e);
			}
			sy(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					d1(8, t, t.return), uy(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, uy(t));
					break;
				default: uy(t);
			}
			e = e.sibling;
		}
	}
	function dy(e, t) {
		for (; w0 !== null;) {
			var n = w0;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					d1(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ed(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, w0 = r;
			else for (n = e; w0 !== null;) {
				r = w0;
				var i = r.sibling, a = r.return;
				if (cv(r), r === n) {
					w0 = null;
					break;
				}
				if (i !== null) {
					i.return = a, w0 = i;
					break;
				}
				w0 = a;
			}
		}
	}
	var fy = {
		getCacheForType: function(e) {
			var t = yu(Tu), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return yu(Tu).controller.signal;
		}
	}, py = typeof WeakMap == "function" ? WeakMap : Map, G = 0, K = null, q = null, J = 0, Y = 0, my = null, hy = !1, gy = !1, _y = !1, vy = 0, yy = 0, by = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = null, Ey = null, e2 = !1, t2 = 0, n2 = 0, r2 = 1e400, i2 = null, a2 = null, X = 0, o2 = null, s2 = null, c2 = 0, l2 = 0, u2 = null, d2 = null, f2 = null, p2 = null, m2 = null, h2 = 0, g2 = null;
	function _2() {
		return G & 2 && J !== 0 ? J & -J : D.T === null ? wn() : h3();
	}
	function v2() {
		if (Cy === 0) {
			if (!(J & 536870912) || R) {
				var e = ln;
				!((ln <<= 1) & 3932160) && (ln = 262144), Cy = e;
			} else Cy = 536870912;
		}
		return (e = Sf.current) !== null && (e.flags |= 32), Cy;
	}
	function y2(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = db(gc(e.memoizedProps, n))), p2 === null && (p2 = []), p2.push(t.bind(null, r));
		}
	}
	function b2(e, t, n) {
		(e === K && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (e4(e, 0), w2(e, J, Cy, !1)), vn(e, n), G & 2 && e === K || (e === K && (!(G & 2) && (xy |= n), yy === 4 && w2(e, J, Cy, !1)), c3(e));
	}
	function x2(e, t, n) {
		if (G & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || pn(e, t), a = r ? function(e, t) {
			var n = G;
			G |= 2;
			var r = r4(), a = i4();
			K !== e || J !== t ? (i2 = null, r2 = yt() + 500, e4(e, t)) : gy = pn(e, t);
			e: do
				try {
					if (Y !== 0 && q !== null) {
						t = q;
						var o = my;
						t: switch (Y) {
							case 1:
								Y = 0, my = null, d4(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (_d(o)) {
									Y = 0, my = null, u4(t);
									break;
								}
								t = function() {
									Y !== 2 && Y !== 9 || K !== e || (Y = 7), c3(e);
								}, o.then(t, t);
								break e;
							case 3:
								Y = 7;
								break e;
							case 4:
								Y = 5;
								break e;
							case 7:
								_d(o) ? (Y = 0, my = null, u4(t)) : (Y = 0, my = null, d4(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (q.tag) {
									case 26: s = q.memoizedState;
									case 5:
									case 27:
										var c = q;
										if (s ? fx(s) : c.stateNode.complete) {
											Y = 0, my = null;
											var l = c.sibling;
											if (l !== null) q = l;
											else {
												var u = c.return;
												u === null ? q = null : (q = u, f4(u));
											}
											break t;
										}
								}
								Y = 0, my = null, d4(e, t, o, 5);
								break;
							case 6:
								Y = 0, my = null, d4(e, t, o, 6);
								break;
							case 8:
								E2(), yy = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					c4();
					break;
				} catch (t) {
					t4(e, t);
				}
			while (1);
			return du = uu = null, D.H = r, D.A = a, G = n, q === null ? (K = null, J = 0, Sc(), yy) : 0;
		}(e, t) : o4(e, t, !0), o = r;
		do {
			if (a === 0) {
				gy && !r && w2(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !C2(n)) a = o4(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = Ty;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (e4(c, s).flags |= 256), (s = o4(c, s, !1)) !== 2 && s !== 6) {
								if (_y && !l) {
									c.errorRecoveryDisabledLanes |= o, xy |= o, a = 4;
									break e;
								}
								o = Ey, Ey = a, o !== null && (Ey === null ? Ey = o : Ey.push.apply(Ey, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					e4(e, 0), w2(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
						case 6:
							w2(r, t, Cy, !hy);
							break e;
						case 2:
							Ey = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = t2 + 300 - yt(), 10 < a)) {
						if (w2(r, t, Cy, !hy), fn(r, 0, !0) !== 0) break e;
						c2 = t, r.timeoutHandle = x6(S2.bind(null, r, n, Ey, i2, e2, t, Cy, xy, wy, hy, o, "Throttled", -0, 0), a);
						break e;
					}
					S2(r, n, Ey, i2, e2, t, Cy, xy, wy, hy, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		c3(e);
	}
	function S2(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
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
			unsuspend: yi
		}, n0 = null, oy(t, a, d), h && (m = d, h = e.containerInfo, (h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition) != null && (m.count++, m.waitingForViewTransition = !0, m = vx.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? t2 - yt() : (a & 4194048) === a ? n2 - yt() : 0, (m = function(e, t) {
			return e.stylesheets && e.count === 0 && xx(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
				var r = setTimeout(function() {
					if (e.stylesheets && xx(e, e.stylesheets), e.unsuspend) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, 6e4 + t);
				0 < e.imgBytes && gx === 0 && (gx = 62500 * function() {
					if (typeof performance.getEntriesByType == "function") {
						for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
							var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
							if (a && s && f6(o)) {
								for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
									var c = n[r], l = c.startTime;
									if (l > s) break;
									var u = c.transferSize, d = c.initiatorType;
									u && f6(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
								}
								if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
							}
						}
						if (0 < e) return t / e / 1e6;
					}
					return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
				}());
				var i = setTimeout(function() {
					if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && xx(e, e.stylesheets), e.unsuspend)) {
						var t = e.unsuspend;
						e.unsuspend = null, t();
					}
				}, (e.imgBytes > gx ? 50 : 800) + t);
				return e.unsuspend = n, function() {
					e.unsuspend = null, clearTimeout(r), clearTimeout(i);
				};
			} : null;
		}(d, m)) !== null) ? (c2 = a, e.cancelPendingCommit = m(m4.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), w2(e, a, o, !l)) : m4(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function C2(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!ps(a(), i)) return !1;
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
	function w2(e, t, n, r) {
		t = mn(e, t), t &= ~Sy, t &= ~xy, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - an(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && yn(e, n, t);
	}
	function T2() {
		return G & 6 ? !0 : (l3(0, !1), !1);
	}
	function E2() {
		if (q !== null) {
			if (Y === 0) var e = q.return;
			else e = q, du = uu = null, Cp(e), Cd = null, wd = 0, e = q;
			for (; e !== null;) l1(e.alternate, e), e = e.return;
			q = null;
		}
	}
	function e4(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, S6(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), c2 = 0, E2(), K = e, q = n = al(e.current, null), J = t, Y = 0, my = null, hy = !1, gy = pn(e, t), _y = !1, wy = Cy = Sy = xy = by = yy = 0, Ey = Ty = null, e2 = !1, vy = mn(e, t), Sc(), n;
	}
	function t4(e, t) {
		B = null, D.H = ag, t === z || t === hd ? (t = xd(), Y = 3) : t === md ? (t = xd(), Y = 4) : Y = t === Cg ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, my = t, q === null && (yy = 1, _g(e, dl(t, e.current)));
	}
	function n4() {
		var e = Sf.current;
		return e === null ? !0 : (J & 4194048) === J ? Cf === null : (J & 62914560) === J || J & 536870912 ? e === Cf : !1;
	}
	function r4() {
		var e = D.H;
		return D.H = ag, e === null ? ag : e;
	}
	function i4() {
		var e = D.A;
		return D.A = fy, e;
	}
	function a4() {
		yy = 4, hy || (J & 4194048) !== J && Sf.current !== null || (gy = !0), !(by & 0x7ffffff) && !(xy & 0x7ffffff) || K === null || w2(K, J, Cy, !1);
	}
	function o4(e, t, n) {
		var r = G;
		G |= 2;
		var i = r4(), a = i4();
		(K !== e || J !== t) && (i2 = null, e4(e, t)), t = !1;
		var o = yy;
		e: do
			try {
				if (Y !== 0 && q !== null) {
					var s = q, c = my;
					switch (Y) {
						case 8:
							E2(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							Sf.current === null && (t = !0);
							var l = Y;
							if (Y = 0, my = null, d4(e, s, c, l), n && gy) {
								o = 0;
								break e;
							}
							break;
						default: l = Y, Y = 0, my = null, d4(e, s, c, l);
					}
				}
				s4(), o = yy;
				break;
			} catch (t) {
				t4(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, du = uu = null, G = r, D.H = i, D.A = a, q === null && (K = null, J = 0, Sc()), o;
	}
	function s4() {
		for (; q !== null;) l4(q);
	}
	function c4() {
		for (; q !== null && !_t();) l4(q);
	}
	function l4(e) {
		var t = t1(e.alternate, e, vy);
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : q = t;
	}
	function u4(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = u_(n, t, t.pendingProps, t.type, void 0, J);
				break;
			case 11:
				t = u_(n, t, t.pendingProps, t.type.render, t.ref, J);
				break;
			case 5:
				Cp(t);
				var r = t;
				r === I && (R ? (iu(r), r.tag === 5 && r.stateNode != null && (L = r.stateNode)) : (iu(r), R = !0));
			default: l1(n, t), t = q = ol(t, vy), t = t1(n, t, vy);
		}
		e.memoizedProps = e.pendingProps, t === null ? f4(e) : q = t;
	}
	function d4(e, t, n, r) {
		du = uu = null, Cp(t), Cd = null, wd = 0;
		var i = t.return;
		try {
			if (Sg(e, i, t, n, J)) {
				yy = 1, _g(e, dl(n, e.current)), q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw q = i, t;
			yy = 1, _g(e, dl(n, e.current)), q = null;
			return;
		}
		t.flags & 32768 ? (R || r === 1 ? e = !0 : gy || J & 536870912 ? e = !1 : (hy = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Sf.current) !== null && r.tag === 13 && (r.flags |= 16384)), p4(t, e)) : f4(t);
	}
	function f4(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				p4(t, hy);
				return;
			}
			e = t.return;
			var n = s1(t.alternate, t, vy);
			if (n !== null) {
				q = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				q = t;
				return;
			}
			q = t = e;
		} while (t !== null);
		yy === 0 && (yy = 5);
	}
	function p4(e, t) {
		do {
			var n = c1(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, q = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				q = e;
				return;
			}
			q = e = n;
		} while (e !== null);
		yy = 6, q = null;
	}
	function m4(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			x4();
		while (X !== 0);
		if (G & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === K && (q = K = null, J = 0), s2 = t, o2 = e, c2 = n, u2 = a, d2 = r, function(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (l2 = s, s |= xc, function(e, t, n, r, i, a) {
					var o = e.pendingLanes;
					e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
					var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
					for (n = o & ~n; 0 < n;) {
						var u = 31 - an(n), d = 1 << u;
						s[u] = 0, c[u] = -1;
						var f = l[u];
						if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
							var p = f[u];
							p !== null && (p.lane &= -536870913);
						}
						n &= ~d;
					}
					r !== 0 && yn(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
				}(e, n, s, r, i, a), p2 = null, (n & 335544064) === n ? (m2 = function(e) {
					var t = e.transitionTypes;
					return e.transitionTypes = null, t;
				}(e), r = 10262) : (m2 = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
					return ht(e, t);
				}(Ct, function() {
					return S4(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), t0 = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = D.T, D.T = null, i = O.p, O.p = 2, a = G, G |= 4;
					try {
						nv(e, t, n);
					} finally {
						G = a, O.p = i, D.T = r;
					}
				}
				X = 1, t0 ? f2 = function(e, t, n, r, i, a, o, s, c) {
					var l = t.nodeType === 9 ? t : t.ownerDocument;
					try {
						var u = l.startViewTransition({
							update: function() {
								var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
								r();
								var s = [];
								if (o === "loaded" && (cb(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
									var f = c[d];
									if (!f.complete) {
										var p = f.getBoundingClientRect();
										if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
											if ((u += px(f)) > gx) {
												s.length = o;
												break;
											}
											f = new Promise(lb.bind(f)), s.push(f);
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
								if (i != null && i.startsWith("::view-transition")) {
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
										delete u.width, delete u.height, u.transform === "none" && delete u.transform;
									}
									s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), (s = getComputedStyle(r.target, r.pseudoElement)).width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
								}
							}
							o();
						}, function(e) {
							l.__reactViewTransition === u && (l.__reactViewTransition = null);
							try {
								if (typeof e == "object" && e) switch (e.name) {
									case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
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
				}(o, e.containerInfo, m2, _4, v4, g4, y4, S4, h4, null, null) : (_4(), v4(), y4());
			}(e, t, n, s, c, l, f);
		}
	}
	function h4(e) {
		X !== 0 && (0, o2.onRecoverableError)(e, { componentStack: null });
	}
	function g4() {
		X === 3 && (X = 0, xv(s2, o2), X = 4);
	}
	function _4() {
		if (X === 1) {
			X = 0;
			var e = o2, t = s2, n = c2, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null;
				var i = O.p;
				O.p = 2;
				var a = G;
				G |= 4;
				try {
					E0 = ev = !1, _v(t, e, n), n = m6;
					var o = ys(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && vs(s.ownerDocument.documentElement, s)) {
						if (c !== null && bs(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = _s(s, h), v = _s(s, g);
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
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					r5 = !!p6, m6 = p6 = null;
				} finally {
					G = a, O.p = i, D.T = r;
				}
			}
			e.current = t, X = 2;
		}
	}
	function v4() {
		if (X === 2) {
			X = 0;
			var e = o2, t = s2, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = G;
				G |= 4;
				try {
					iv(e, t.alternate, t);
				} finally {
					G = i, O.p = r, D.T = n;
				}
			}
			X = 3;
		}
	}
	function y4() {
		if (X === 4 || X === 3) {
			X = 0;
			var e = f2;
			f2 = null, vt();
			var t = o2, n = s2, r = c2, i = d2, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? X = 5 : (X = 0, s2 = o2 = null, b4(t, t.pendingLanes)), (a = t.pendingLanes) === 0 && (a2 = null), Cn(r), n = n.stateNode, nn && typeof nn.onCommitFiberRoot == "function") try {
				nn.onCommitFiberRoot(tn, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = D.T, a = O.p, O.p = 2, D.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					D.T = n, O.p = a;
				}
			}
			if (i = p2, o = m2, m2 = null, i !== null && (p2 = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) (n = (0, i[c])(o)) !== void 0 && e.finished.finally(n);
			c2 & 3 && x4(), c3(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === g2 ? h2++ : (h2 = 0, g2 = t) : (h2 = 0, g2 = null), l3(0, !1);
		}
	}
	function b4(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, ed(t));
	}
	function x4() {
		return f2 !== null && (f2.skipTransition(), f2 = null), _4(), v4(), y4(), S4();
	}
	function S4() {
		if (X !== 5) return !1;
		var e = o2, t = l2;
		l2 = 0;
		var n = Cn(c2), r = D.T, a = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = u2, u2 = null;
			var o = o2, s = c2;
			if (X = 0, s2 = o2 = null, c2 = 0, G & 6) throw Error(i(331));
			var c = G;
			if (G |= 4, ly(o.current), ty(o, o.current, s, n), G = c, l3(0, !1), nn && typeof nn.onPostCommitFiberRoot == "function") try {
				nn.onPostCommitFiberRoot(tn, o);
			} catch {}
			return !0;
		} finally {
			O.p = a, D.T = r, b4(e, t);
		}
	}
	function C4(e, t, n) {
		t = dl(n, t), t = yg(e.stateNode, t, 2), (e = lf(e, t, 2)) !== null && (vn(e, 2), c3(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) C4(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				C4(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (a2 === null || !a2.has(r))) {
					e = dl(n, e), n = bg(2), (r = lf(t, n, 2)) !== null && (xg(n, r, t, e), vn(r, 2), c3(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function w4(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new py();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (_y = !0, i.add(n), e = T4.bind(null, e, t, n), t.then(e, e));
	}
	function T4(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, K === e && (J & n) === n && (yy === 4 || yy === 3 && (J & 62914560) === J && 300 > yt() - t2 ? G & 2 ? Sy |= n : e4(e, 0) : Sy |= n, wy === J && (wy = 0)), c3(e);
	}
	function E4(e, t) {
		t === 0 && (t = gn()), (e = Tc(e, t)) !== null && (vn(e, t), c3(e));
	}
	function e3(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), E4(e, n);
	}
	function t3(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), E4(e, n);
	}
	var n3 = null, r3 = null, i3 = !1, a3 = !1, o3 = !1, s3 = 0;
	function c3(e) {
		e !== r3 && e.next === null && (r3 === null ? n3 = r3 = e : r3 = r3.next = e), a3 = !0, i3 || (i3 = !0, T6(function() {
			G & 6 ? ht(xt, u3) : d3();
		}));
	}
	function l3(e, t) {
		if (!o3 && a3) {
			o3 = !0;
			do
				for (var n = !1, r = n3; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - an(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, m3(r, a));
						} else a = J, !((a = fn(r, r === K ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || pn(r, a) || (n = !0, m3(r, a));
					}
					r = r.next;
				}
			while (n);
			o3 = !1;
		}
	}
	function u3() {
		d3();
	}
	function d3() {
		a3 = i3 = !1;
		var e = 0;
		s3 !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== b6 && (b6 = e, !0) : (b6 = null, !1);
		}() && (e = s3);
		for (var t = yt(), n = null, r = n3; r !== null;) {
			var i = r.next, a = f3(r, t);
			a === 0 ? (r.next = null, n === null ? n3 = i : n.next = i, i === null && (r3 = n)) : (n = r, (e !== 0 || a & 3) && (a3 = !0)), r = i;
		}
		X !== 0 && X !== 5 || l3(e, !1), s3 !== 0 && (s3 = 0);
	}
	function f3(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - an(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = hn(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = K, n = J, n = fn(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && gt(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || pn(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && gt(r), Cn(n)) {
				case 2:
				case 8:
					n = St;
					break;
				case 32:
					n = Ct;
					break;
				case 268435456:
					n = Tt;
					break;
				default: n = Ct;
			}
			return r = p3.bind(null, e), n = ht(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && gt(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function p3(e, t) {
		if (X !== 0 && X !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (x4() && e.callbackNode !== n) return null;
		var r = J;
		return (r = fn(e, e === K ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (x2(e, r, t), f3(e, yt()), e.callbackNode != null && e.callbackNode === n ? p3.bind(null, e) : null);
	}
	function m3(e, t) {
		if (x4()) return null;
		x2(e, t, !0);
	}
	function h3() {
		if (s3 === 0) {
			var e = ad;
			e === 0 && (e = cn, !((cn <<= 1) & 261888) && (cn = 256)), s3 = e;
		}
		return s3;
	}
	function g3(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : vi(e);
	}
	for (var _3 = 0; _3 < pc.length; _3++) {
		var v3 = pc[_3];
		mc(v3.toLowerCase(), "on" + (v3[0].toUpperCase() + v3.slice(1)));
	}
	mc(ac, "onAnimationEnd"), mc(oc, "onAnimationIteration"), mc(sc, "onAnimationStart"), mc("dblclick", "onDoubleClick"), mc("focusin", "onFocus"), mc("focusout", "onBlur"), mc(cc, "onTransitionRun"), mc(lc, "onTransitionStart"), mc(uc, "onTransitionCancel"), mc(dc, "onTransitionEnd"), vr("onMouseEnter", ["mouseout", "mouseover"]), vr("onMouseLeave", ["mouseout", "mouseover"]), vr("onPointerEnter", ["pointerout", "pointerover"]), vr("onPointerLeave", ["pointerout", "pointerover"]), _r("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), _r("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), _r("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), _r("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), _r("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), _r("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var y3 = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), b3 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(y3));
	function x3(e, t) {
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
						vc(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						vc(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[rr];
		n === void 0 && (n = t[rr] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (T3(t, e, 2, !1), n.add(r));
	}
	function S3(e, t, n) {
		var r = 0;
		t && (r |= 4), T3(n, e, r, t);
	}
	var C3 = "_reactListening" + Math.random().toString(36).slice(2);
	function w3(e) {
		if (!e[C3]) {
			e[C3] = !0, hr.forEach(function(t) {
				t !== "selectionchange" && (b3.has(t) || S3(t, !1, e), S3(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[C3] || (t[C3] = !0, S3("selectionchange", !1, t));
		}
	}
	function T3(e, t, n, r) {
		switch (u5(t)) {
			case 2:
				var i = i5;
				break;
			case 8:
				i = a5;
				break;
			default: i = o5;
		}
		n = i.bind(null, t, n, e), i = void 0, !na || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function E3(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = ur(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Ei(function() {
			var r = o, i = xi(n), s = [];
			e: {
				var c = fc.get(e);
				if (c !== void 0) {
					var l = pa, u = e;
					switch (e) {
						case "keypress": if (ca(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = io;
							break;
						case "focusin":
							u = "focus", l = Sa;
							break;
						case "focusout":
							u = "blur", l = Sa;
							break;
						case "beforeblur":
						case "afterblur":
							l = Sa;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = ba;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = xa;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = so;
							break;
						case ac:
						case oc:
						case sc:
							l = Ca;
							break;
						case dc:
							l = co;
							break;
						case "scroll":
						case "scrollend":
							l = ha;
							break;
						case "wheel":
							l = lo;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = wa;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = ao;
							break;
						case "submit":
							l = oo;
							break;
						case "toggle":
						case "beforetoggle": l = uo;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = ea(m, p)) != null && d.push(e6(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== bi && (u = n.relatedTarget || n.fromElement) && (ur(u) || u[nr])) break e;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, (l = l ? ur(l) : null) !== null && (f = a(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = ba, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = ao, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : dr(c), h = l == null ? u : dr(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, ur(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? x(c, l, n6) : null, c !== null && r6(s, u, c, d, !1), l !== null && f !== null && r6(s, f, l, d, !0)));
				}
				e: {
					if (c = r ? dr(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var _ = ns;
					else if (Co(c)) {
						if (rs) _ = fs;
						else {
							_ = us;
							var v = ls;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && hi(r.elementType) && (_ = ns) : _ = ds;
					if (_ &&= _(e, r)) {
						wo(s, _, n, i);
						break e;
					}
					v && v(e, c, r);
				}
				switch (v = r ? dr(r) : window, e) {
					case "focusin":
						(Co(v) || v.contentEditable === "true") && (Ss = v, Cs = r, ws = null);
						break;
					case "focusout":
						ws = Cs = Ss = null;
						break;
					case "mousedown":
						Ts = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Ts = !1, Es(s, n, i);
						break;
					case "selectionchange": if (xs) break;
					case "keydown":
					case "keyup": Es(s, n, i);
				}
				var y;
				if (po) e: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break e;
						case "compositionend":
							b = "onCompositionEnd";
							break e;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break e;
					}
					b = void 0;
				}
				else xo ? yo(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (go && n.locale !== "ko" && (xo || b !== "onCompositionStart" ? b === "onCompositionEnd" && xo && (y = sa()) : (ia = i, aa = "value" in ia ? ia.value : ia.textContent, xo = !0)), v = t6(r, b), 0 < v.length && (b = new Ta(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), (y || (y = bo(n)) !== null) && (b.data = y))), (y = ho ? function(e, t) {
					switch (e) {
						case "compositionend": return bo(t);
						case "keypress": return t.which === 32 ? (vo = !0, _o) : null;
						case "textInput": return (e = t.data) === _o && vo ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (xo) return e === "compositionend" || !po && yo(e, t) ? (e = sa(), oa = aa = ia = null, xo = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return go && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (b = t6(r, "onBeforeInput"), 0 < b.length && (v = new Ta("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = g3((i[tr] || null).action), o = r.submitter;
						o && (t = (t = o[tr] || null) ? g3(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new pa("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (s3 !== 0) {
											var e = new FormData(i, o);
											vh(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), vh(n, {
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
				}(s, e, r, n, i);
			}
			x3(s, t);
		});
	}
	function e6(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function t6(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = ea(e, n)) != null && r.unshift(e6(e, i, a)), (i = ea(e, t)) != null && r.push(e6(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function n6(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function r6(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = ea(n, a)) != null && o.unshift(e6(n, l, c)) : i || (l = ea(n, a)) != null && o.push(e6(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var i6 = /\r\n?/g, a6 = /\u0000|\uFFFD/g;
	function o6(e) {
		return (typeof e == "string" ? e : "" + e).replace(i6, "\n").replace(a6, "");
	}
	function s6(e, t) {
		return t = o6(t), o6(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || di(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && di(e, "" + r);
				else return;
				break;
			case "className":
				wr(e, "class", r);
				break;
			case "tabIndex":
				wr(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				wr(e, n, r);
				break;
			case "style":
				mi(e, r, o);
				return;
			case "data": if (t !== "object") {
				wr(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = vi(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = vi(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = yi);
				return;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = vi(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Cr(e, "popover", r);
				break;
			case "xlinkActuate":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Tr(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Tr(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Tr(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Tr(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Cr(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = gi.get(n) || n, Cr(e, n, r);
			else return;
		}
		M = !0;
	}
	function c6(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				mi(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") di(e, r);
				else if (typeof r == "number" || typeof r == "bigint") di(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				return;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = yi);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": return;
			default:
				if (!gr.hasOwnProperty(n)) e: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[tr] || null, typeof (t = t == null ? null : t[n]) == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break e;
					}
					M = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Cr(e, n, r);
				}
				return;
		}
		M = !0;
	}
	function l6(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				oi(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && ci(e, !!r, n, !0) : ci(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				ui(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : $(e, t, l, r, n, null));
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < y3.length; r++) Q(y3[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (hi(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && c6(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && $(e, t, c, r, n, null);
	}
	var u6 = {};
	function d6(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (M = !0), o = m;
							break;
						case "name":
							m !== f && (M = !0), a = m;
							break;
						case "checked":
							m !== f && (M = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (M = !0), d = m;
							break;
						case "value":
							m !== f && (M = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (M = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				ai(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (M = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (M = !0), c = o;
						break;
					case "multiple": o !== l && (M = !0), s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? ci(e, !!n, n ? [] : "", !1) : ci(e, !!n, t, !0)) : ci(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (M = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (M = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				li(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : $(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? (p !== m && (M = !0), e.selected = p && typeof p != "function" && typeof p != "symbol") : $(e, t, l, p, r, m));
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (hi(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && c6(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || c6(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function f6(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var p6 = null, m6 = null;
	function h6(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function g6(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function _6(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function v6(e, t, n, r) {
		return n = h6(n).createElement(e), n[er] = r, n[tr] = t, l6(n, e, t), pr(n), n;
	}
	function y6(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var b6 = null, x6 = typeof setTimeout == "function" ? setTimeout : void 0, S6 = typeof clearTimeout == "function" ? clearTimeout : void 0, C6 = typeof Promise == "function" ? Promise : void 0, w6 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : x6, T6 = typeof queueMicrotask == "function" ? queueMicrotask : C6 === void 0 ? x6 : function(e) {
		return C6.resolve(null).then(e).catch(E6);
	};
	function E6(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function eb(e) {
		return e === "head";
	}
	function tb(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), t7(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") _8(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, _8(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[sr] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && _8(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		t7(t);
	}
	function nb(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function rb(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), (n = getComputedStyle(e)).display === "inline") {
			if ((t = e.getClientRects()).length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function ib(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, (n = t.margin) == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function ab(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function ob(e) {
		return ab(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function sb(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return ab(t, n, e);
	}
	function cb(e) {
		return e.documentElement.clientHeight;
	}
	function lb(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function ub(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	function db(e) {
		return {
			name: e,
			group: new ub("group", e),
			imagePair: new ub("image-pair", e),
			old: new ub("old", e),
			new: new ub("new", e)
		};
	}
	function fb(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	function pb(e, t, n, r) {
		return h(e).addEventListener(t, n, r), !1;
	}
	function mb(e, t, n, r) {
		return h(e).removeEventListener(t, n, r), !1;
	}
	function hb(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function gb(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function _b(e, t, n, r) {
		if (e.length === 0) return -1;
		r = gb(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && gb(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	function vb(e, t) {
		return e.tag !== 6 && (e = h(e), function(e, t) {
			function n() {
				r = !0;
			}
			if (e.ownerDocument.activeElement === e) return !0;
			var r = !1;
			try {
				e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
			} finally {
				e.ownerDocument.removeEventListener("focus", n, !0);
			}
			return r;
		}(e, t));
	}
	function yb(e, t) {
		return t.push(e), !1;
	}
	function bb(e, t) {
		return e.tag === 6 ? !1 : (e = h(e)) === t || e.contains(t) ? (t.blur(), !0) : !1;
	}
	function xb(e, t) {
		return e.tag === 6 || (e = h(e), t.observe(e)), !1;
	}
	ub.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : S({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, ub.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, ub.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	}, fb.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null) !== null && r.aborted)) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (_b(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = hb(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), u(this._fragmentFiber.child, !1, pb, e, s, r);
			}
			this._eventListeners = a;
		}
	}, fb.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = _b(r, e, t, n)) !== -1) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = hb(i.optionsOrUseCapture), u(this._fragmentFiber.child, !1, mb, e, n, i), r.splice(t, 1), a !== null && a();
		}
	}, fb.prototype.dispatchEvent = function(e) {
		var t = d(this._fragmentFiber);
		if (t === null) return !0;
		t = h(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, hb(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, fb.prototype.focus = function(e) {
		u(this._fragmentFiber.child, !0, vb, e, void 0, void 0);
	}, fb.prototype.focusLast = function(e) {
		var t = [];
		u(this._fragmentFiber.child, !0, yb, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !vb(t[n], e); n--);
	}, fb.prototype.blur = function() {
		var e = d(this._fragmentFiber);
		e !== null && (e = h(e), (e = h6(e).activeElement) !== null && u(this._fragmentFiber.child, !1, bb, e, void 0, void 0));
	}, fb.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), u(this._fragmentFiber.child, !1, xb, e, void 0, void 0);
	}, fb.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), u(this._fragmentFiber.child, !1, Sb, e, void 0, void 0);
			for (var n = t = 0; n < Cb.length; n++) {
				var r = Cb[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Cb[t++] = r;
			}
			Cb.length = t;
		}
	};
	function Sb(e, t) {
		return e.tag === 6 || (e = h(e), t.unobserve(e)), !1;
	}
	var Cb = [], wb = !1;
	function Tb(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = h(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	function Eb(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	fb.prototype.getClientRects = function() {
		var e = [];
		return u(this._fragmentFiber.child, !1, Tb, e, void 0, void 0), e;
	}, fb.prototype.getRootNode = function(e) {
		var t = d(this._fragmentFiber);
		return t === null ? this : h(t).getRootNode(e);
	}, fb.prototype.compareDocumentPosition = function(e) {
		var t = d(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		u(this._fragmentFiber.child, !1, yb, n, void 0, void 0);
		var r = h(t);
		if (n.length === 0) {
			if (n = r, f(this._fragmentFiber)) {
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
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n = p(t)[1]) === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = h(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = h(n[0]), i = h(n[n.length - 1]);
		var a = f(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, (t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o) & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || function(e, t, n, r, i) {
			var a = ur(i);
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
					for (a = t, t = d(t); a !== null;) {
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
			return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && ((t = x(n, a, b)) === null ? t = !1 : (u(t, !0, v, a, n), a = g, g = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && ((t = x(r, a, b)) === null ? t = !1 : (u(t, !0, y, a, r), a = g, _ = g = null, t = a !== null)), t) : !1;
		}(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	}, fb.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		u(this._fragmentFiber.child, !1, yb, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = p(this._fragmentFiber);
			if ((r = n ? r[1] || r[0] || d(this._fragmentFiber) : r[0] || r[1]) === null) return;
			if (r.tag === 6) {
				e = h(r), Eb(e, n);
				return;
			}
			if ((r = h(r)).nodeType !== 9) {
				if (r.nodeType === 11) {
					(n = "host" in r ? r.host : null) !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = h(a), Eb(a, n)) : h(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function e8(e, t) {
		return e = h(e), t8(e, t), !1;
	}
	function t8(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function n8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Cb.length; i++) {
				var a = Cb[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Cb[r++] = a);
			}
			Cb.length = r, n.observe(e);
		}), t8(e, t));
	}
	function r8(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, hb(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && ((n = t._observers) !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? function(e, t, n) {
				Cb.push({
					fragmentInstance: e,
					observer: t,
					instance: n
				}), wb || (wb = !0, function(e) {
					w6(function() {
						w6(function(t) {
							return e(t);
						});
					});
				}(function() {
					wb = !1;
					var e = Cb;
					Cb = [];
					for (var t = 0; t < e.length; t++) {
						var n = e[t];
						n.observer.unobserve(n.instance);
					}
				}));
			}(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function i8(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					i8(n), lr(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function a8(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[sr]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = d8(e.nextSibling)) === null) break;
		}
		return null;
	}
	function o8(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function s8(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = d8(e.nextSibling)) === null) return null;
		return e;
	}
	function c8(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function l8(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function u8(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function d8(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var f8 = null;
	function p8(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return d8(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function m8(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function h8(e, t, n) {
		switch (t = h6(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function g8(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && $(e, t, r, null, u6, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yi && (e.onclick = null), lr(e);
	}
	function _8(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		lr(e);
	}
	var v8 = /* @__PURE__ */ new Map(), y8 = /* @__PURE__ */ new Set();
	function b8(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var x8 = O.d;
	O.d = {
		f: function() {
			var e = x8.f(), t = T2();
			return e || t;
		},
		r: function(e) {
			var t = j(e);
			t !== null && t.tag === 5 && t.type === "form" ? bh(t) : x8.r(e);
		},
		D: function(e) {
			x8.D(e), C8("dns-prefetch", e, null);
		},
		C: function(e, t) {
			x8.C(e, t), C8("preconnect", e, t);
		},
		L: function(e, t, n) {
			x8.L(e, t, n);
			var r = S8;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + ii(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + ii(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + ii(n.imageSizes) + "\"]")) : i += "[href=\"" + ii(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = T8(e);
						break;
					case "script": a = nx(e);
				}
				if (!(v8.has(a) || (e = S({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), v8.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(E8(a)) || t === "script" && r.querySelector(rx(a))))) {
					var o = r.createElement("link");
					l6(o, "link", e), t === "style" && (o[cr] = !0, o.onload = o.onerror = function() {
						mr(o);
					}), pr(o), r.head.appendChild(o);
				}
			}
		},
		m: function(e, t) {
			x8.m(e, t);
			var n = S8;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + ii(r) + "\"][href=\"" + ii(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = nx(e);
				}
				if (!v8.has(a) && (e = S({
					rel: "modulepreload",
					href: e
				}, t), v8.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(rx(a))) return;
					}
					r = n.createElement("link"), l6(r, "link", e), pr(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			x8.X(e, t);
			var n = S8;
			if (n && e) {
				var r = fr(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = S({
					src: e,
					async: !0
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), pr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			x8.S(e, t, n);
			var r = S8;
			if (r && e) {
				var i = fr(r).hoistableStyles, a = T8(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(E8(a))) s.loading = 5;
					else {
						e = S({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = v8.get(a)) && ox(e, n);
						var c = o = r.createElement("link");
						pr(c), l6(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, ax(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			x8.M(e, t);
			var n = S8;
			if (n && e) {
				var r = fr(n).hoistableScripts, i = nx(e), a = r.get(i);
				a || ((a = n.querySelector(rx(i))) || (e = S({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = v8.get(i)) && sx(e, t), a = n.createElement("script"), pr(a), l6(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var S8 = typeof document > "u" ? null : document;
	function C8(e, t, n) {
		var r = S8;
		if (r && typeof t == "string" && t) {
			var i = ii(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), y8.has(i) || (y8.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), l6(t, "link", e), pr(t), r.head.appendChild(t)));
		}
	}
	function w8(e, t, n, r) {
		var a = (a = tt.current) ? b8(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = T8(n.href), t = fr(a).hoistableStyles, (r = t.get(n)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = T8(n.href);
					var o = fr(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(E8(e))) ? o._p || (s.instance = o, s.state.loading = 5) : ((o = v8.get(e)) || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, v8.set(e, o)), tx(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = nx(n), t = fr(a).hoistableScripts, (r = t.get(n)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function T8(e) {
		return "href=\"" + ii(e) + "\"";
	}
	function E8(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function ex(e) {
		return S({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function tx(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[cr]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[cr] = !0, t.onload = t.onerror = mr.bind(null, t), l6(t, "link", n), pr(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function nx(e) {
		return "[src=\"" + ii(e) + "\"]";
	}
	function rx(e) {
		return "script[async]" + e;
	}
	function ix(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + ii(n.href) + "\"]");
				if (r) return t.instance = r, pr(r), r;
				var a = S({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), pr(r), l6(r, "style", a), ax(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = T8(n.href);
				var o = e.querySelector(E8(a));
				if (o) return t.state.loading |= 4, t.instance = o, pr(o), o;
				r = ex(n), (a = v8.get(a)) && ox(r, a), o = (e.ownerDocument || e).createElement("link"), pr(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), l6(o, "link", r), t.state.loading |= 4, ax(o, n.precedence, e), t.instance = o;
			case "script": return o = nx(n.src), (a = e.querySelector(rx(o))) ? (t.instance = a, pr(a), a) : (r = n, (a = v8.get(o)) && (r = S({}, n), sx(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), pr(a), l6(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, ax(r, n.precedence, e));
		return t.instance;
	}
	function ax(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function ox(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function sx(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var cx = null;
	function lx(e, t, n) {
		if (cx === null) {
			var r = /* @__PURE__ */ new Map(), i = cx = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = cx, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[sr] || a[er] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function ux(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function dx(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function fx(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function px(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function mx(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += px(t), e.suspenseyImages.push(t)), e = yx.bind(e), t.decode().then(e, e));
	}
	function hx(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = T8(r.href), a = t.querySelector(E8(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = vx.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, pr(a);
					return;
				}
				a = t.ownerDocument || t, r = ex(r), (i = v8.get(i)) && ox(r, i), a = a.createElement("link"), pr(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), l6(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = vx.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var gx = 0;
	function _x(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) xx(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function vx() {
		this.count--, _x(this);
	}
	function yx() {
		this.imgCount--, _x(this);
	}
	var bx = null;
	function xx(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, bx = /* @__PURE__ */ new Map(), t.forEach(Sx, e), bx = null, vx.call(e));
	}
	function Sx(e, t) {
		if (!(t.state.loading & 4)) {
			var n = bx.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), bx.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = vx.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var Cx = {
		$$typeof: ie,
		Provider: null,
		Consumer: null,
		_currentValue: Se,
		_currentValue2: Se,
		_threadCount: 0
	};
	function wx(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = _n(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _n(0), this.hiddenUpdates = _n(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function Tx(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = tl : tl;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = cf(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = lf(e, r, t)) !== null && (b2(n, e, t), uf(n, e, t));
	}
	function Ex(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function e5(e, t) {
		Ex(e, t), (e = e.alternate) && Ex(e, t);
	}
	function t5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Tc(e, 67108864);
			t !== null && b2(t, e, 67108864), e5(e, 67108864);
		}
	}
	function n5(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = _2();
			t = Sn(t);
			var n = Tc(e, t);
			n !== null && b2(n, e, t), e5(e, t);
		}
	}
	var r5 = !0;
	function i5(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, o5(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function a5(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, o5(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function o5(e, t, n, r) {
		if (r5) {
			var i = s5(r);
			if (i === null) E3(e, t, r, c5, n), y5(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return f5 = b5(f5, e, t, n, r, i), !0;
					case "dragenter": return p5 = b5(p5, e, t, n, r, i), !0;
					case "mouseover": return m5 = b5(m5, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return h5.set(a, b5(h5.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, g5.set(a, b5(g5.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (y5(e, r), t & 4 && -1 < v5.indexOf(e)) {
				for (; i !== null;) {
					var a = j(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = dn(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - an(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									c3(a), !(G & 6) && (r2 = yt() + 500, l3(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = Tc(a, 2)) !== null && b2(s, a, 2), T2(), e5(a, 2);
					}
					if ((a = s5(r)) === null && E3(e, t, r, c5, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else E3(e, t, r, null, n);
		}
	}
	function s5(e) {
		return e = xi(e), l5(e);
	}
	var c5 = null;
	function l5(e) {
		if (c5 = null, (e = ur(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return c5 = e, null;
	}
	function u5(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (bt()) {
				case xt: return 2;
				case St: return 8;
				case Ct:
				case wt: return 32;
				case Tt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var d5 = !1, f5 = null, p5 = null, m5 = null, h5 = /* @__PURE__ */ new Map(), g5 = /* @__PURE__ */ new Map(), _5 = [], v5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function y5(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				f5 = null;
				break;
			case "dragenter":
			case "dragleave":
				p5 = null;
				break;
			case "mouseover":
			case "mouseout":
				m5 = null;
				break;
			case "pointerover":
			case "pointerout":
				h5.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": g5.delete(t.pointerId);
		}
	}
	function b5(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = j(t)) !== null && t5(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function x5(e) {
		var t = ur(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, Tn(e.priority, function() {
							n5(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, Tn(e.priority, function() {
							n5(n);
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
	function S5(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = s5(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				bi = r, n.target.dispatchEvent(r), bi = null;
			} else return (t = j(n)) !== null && t5(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function C5(e, t, n) {
		S5(e) && n.delete(t);
	}
	function w5() {
		d5 = !1, f5 !== null && S5(f5) && (f5 = null), p5 !== null && S5(p5) && (p5 = null), m5 !== null && S5(m5) && (m5 = null), h5.forEach(C5), g5.forEach(C5);
	}
	function T5(e, n) {
		e.blockedOn === n && (e.blockedOn = null, d5 || (d5 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, w5)));
	}
	var E5 = null;
	function e7(e) {
		E5 !== e && (E5 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			E5 === e && (E5 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (l5(r || n) === null) continue;
					break;
				}
				var a = j(n);
				a !== null && (e.splice(t, 3), t -= 3, vh(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function t7(e) {
		function t(t) {
			return T5(t, e);
		}
		f5 !== null && T5(f5, e), p5 !== null && T5(p5, e), m5 !== null && T5(m5, e), h5.forEach(t), g5.forEach(t);
		for (var n = 0; n < _5.length; n++) {
			var r = _5[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < _5.length && (n = _5[0]).blockedOn === null;) x5(n), n.blockedOn === null && _5.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[tr] || null;
			if (typeof a == "function") o || e7(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[tr] || null) s = o.formAction;
					else if (l5(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), e7(n);
			}
		}
	}
	function n7() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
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
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function r7(e) {
		this._internalRoot = e;
	}
	function i7(e) {
		this._internalRoot = e;
	}
	i7.prototype.render = r7.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		Tx(t.current, _2(), e, t, null, null);
	}, i7.prototype.unmount = r7.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tx(e.current, 2, null, e, null, null), T2(), t[nr] = null;
		}
	}, i7.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = wn();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < _5.length && t !== 0 && t < _5[n].priority; n++);
			_5.splice(n, 0, e), n === 0 && x5(e);
		}
	};
	var a7 = n.version;
	if (a7 !== "19.3.1") throw Error(i(527, a7, "19.3.1"));
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : l(e), e = e === null ? null : e.stateNode;
	};
	var o7 = {
		bundleType: 0,
		version: "19.3.1",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.3.1"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var s7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!s7.isDisabled && s7.supportsFiber) try {
			tn = s7.inject(o7), nn = s7;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = mg, o = hg, s = gg;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new wx(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = rl(3, null, null, t), e.current = a, a.stateNode = e, t = Eu(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, of(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, n7), e[nr] = t.current, w3(e), new r7(t);
	};
})), 
// node_modules/react-dom/client.js
he = /* @__PURE__ */ ue(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = me();
})), 
// node_modules/html-parse-stringify/dist/esm/html-parse-stringify.js
ge = {
	area: !0,
	base: !0,
	br: !0,
	col: !0,
	embed: !0,
	hr: !0,
	img: !0,
	input: !0,
	link: !0,
	meta: !0,
	param: !0,
	source: !0,
	track: !0,
	wbr: !0,
	"!doctype": !0,
	"!DOCTYPE": !0
}, _e = /\s([^'"/\s><]+?)[\s/>]|([^\s=]+)=\s?("[^"]*"|'[^']*')/g;
function ve(e) {
	let t = {
		type: "tag",
		name: "",
		voidElement: !1,
		attrs: {},
		children: []
	}, n = e.match(/<\/?([^\s]+?)[/\s>]/);
	if (n && (t.name = n[1], (ge[n[1]] || e.charAt(e.length - 2) === "/") && (t.voidElement = !0), t.name.startsWith("!--"))) {
		let t = e.indexOf("-->");
		return {
			type: "comment",
			comment: t === -1 ? "" : e.slice(4, t)
		};
	}
	let r = new RegExp(_e), i = null;
	for (; (i = r.exec(e)) !== null;) if (i[0].trim()) {
		if (i[1]) {
			let e = i[1].trim(), n = [e, null], a = e.indexOf("=");
			a > -1 && (n = [e.slice(0, a), e.slice(a + 1)]), t.attrs[n[0]] = n[1], r.lastIndex--;
		} else i[2] && (t.attrs[i[2]] = i[3].trim().substring(1, i[3].length - 1));
	}
	return t;
}
var ye = /<!--[\s\S]*?-->|<[a-zA-Z0-9\-!/](?:"[^"]*"|'[^']*'|[^'">])*>/g, be = /<\/?([^\s]+?)[/\s>]/, xe = /^\s*$/, D = /^(script|style)$/i, O = Object.create(null);
function Se(e) {
	e.forEach(function(e) {
		if (e.type === "text") e.content = e.content.split("\0").join("<");
		else if (e.type === "comment") e.comment = e.comment.split("\0").join("<");
		else {
			for (let t in e.attrs) {
				let n = e.attrs[t];
				typeof n == "string" && n.indexOf("\0") > -1 && (e.attrs[t] = n.split("\0").join("<"));
			}
			e.children.length && Se(e.children);
		}
	});
}
function Ce(e) {
	let t = [];
	for (let n in e) e[n] === null ? t.push(n) : t.push(n + "=\"" + String(e[n]).replace(/"/g, "&quot;") + "\"");
	return t.length ? " " + t.join(" ") : "";
}
function we(e, t) {
	switch (t.type) {
		case "text": return e + t.content;
		case "tag": {
			let n = t.voidElement && t.name.toLowerCase() !== "!doctype" ? "/>" : ">";
			return e += "<" + t.name + (t.attrs ? Ce(t.attrs) : "") + n, t.voidElement ? e : e + t.children.reduce(we, "") + "</" + t.name + ">";
		}
		case "comment": return e += "<!--" + t.comment + "-->";
	}
}
var Te = {
	parse: function(e, t) {
		let n = t && t.components || O, r = t && t.allowedTags, i = !1;
		if (r) {
			let t = typeof r == "function" ? r : function(e) {
				return r.indexOf(e) > -1;
			}, n = "", a = 0, o;
			for (ye.lastIndex = 0; o = ye.exec(e);) {
				let r = o[0];
				n += e.slice(a, o.index);
				let s = r.match(be);
				r.startsWith("<!--") || s && t(s[1]) ? (n += r, a = o.index + r.length) : (i = !0, n += "\0", a = o.index + 1, ye.lastIndex = a);
			}
			e = n + e.slice(a);
		}
		let a = [], o = [], s, c = -1, l = !1, u = 0, d;
		if (e.indexOf("<") !== 0) {
			let t = e.indexOf("<");
			a.push({
				type: "text",
				content: t === -1 ? e : e.substring(0, t)
			});
		}
		let f = [], p;
		for (; p = ye.exec(e);) f.push(p);
		return f.forEach(function(e, t) {
			let n = e[0];
			if (!n || n.startsWith("<!--")) return;
			let r = 0, i = 0, a = -1, o = null;
			for (let e = 0; e < n.length; e++) {
				let t = n.charAt(e);
				o ? t === o && (o = null) : t === "\"" || t === "'" ? o = t : t === "<" ? ++r === 2 && (a = e) : t === ">" && i++;
			}
			let s = a > -1 && /[a-zA-Z0-9\-!/]/.test(n.charAt(a + 1));
			if (r > i && s) {
				let e = n.substring(0, a), r = n.substring(e.length);
				f[t][0] = r, f[t].index += e.length;
			}
		}), f.forEach(function(t, r) {
			let i = t[0];
			if (!i) return;
			let p = t.index;
			if (p < u) return;
			if (l) {
				if (i !== "</" + s.name + ">") return;
				l = !1;
			}
			let m = i.charAt(1) !== "/", h = i.startsWith("<!--"), g = p + i.length, _ = e.charAt(g), v = f[r + 1], y, b;
			if (_ === "<" && v) {
				let t = e.substring(g, v.index);
				y = t.split("<").length > t.split(">").length;
			}
			if (h) {
				let t = ve(i);
				if (c < 0) return a.push(t), a;
				(b = o[c]).children.push(t);
				let n = e.slice(g, v ? v.index : void 0);
				return n.length > 0 && b.children.push({
					type: "text",
					content: n
				}), a;
			}
			if (m) {
				c++, s = ve(i), s.type === "tag" && n[s.name] && (s.type = "component", l = !0);
				let t = !1;
				if (!l && !s.voidElement && D.test(s.name)) {
					t = !0, d ||= e.toLowerCase();
					let n = d.indexOf("</" + s.name.toLowerCase() + ">", g), r = n === -1 ? e.length : n, i = e.slice(g, r);
					i && s.children.push({
						type: "text",
						content: i
					}), u = r;
				}
				!s.voidElement && !l && !t && _ && _ !== "<" && s.children.push({
					type: "text",
					content: e.slice(g, v ? v.index : void 0)
				}), c === 0 && a.push(s), (b = o[c - 1]) && b.children.push(s), o[c] = s;
			}
			if ((!m || s.voidElement) && (c > -1 && (s.voidElement || s.name === i.slice(2, -1)) && (c--, s = c === -1 ? a : o[c]), !l && (_ !== "<" || y) && _)) {
				b = c === -1 ? a : o[c].children;
				let t = v ? v.index : -1, n = e.slice(g, t === -1 ? void 0 : t);
				xe.test(n) && (n = " "), (t > -1 && c + b.length >= 0 || n !== " ") && b.push({
					type: "text",
					content: n
				});
			}
		}), i && Se(a), a;
	},
	stringify: function(e) {
		return e.reduce(function(e, t) {
			return e + we("", t);
		}, "");
	}
}, 
// node_modules/react-i18next/dist/es/TransWithoutContext.js
k = /* @__PURE__ */ ce(le()), A = /* @__PURE__ */ ce(le(), 1), Ee = (e, t) => {
	if (!e) return !1;
	let n = e.props?.children ?? e.children;
	return t ? n.length > 0 : !!n;
}, et = (e) => {
	if (!e) return [];
	let t = e.props?.children ?? e.children;
	return e.props?.i18nIsDynamicList ? tt(t) : t;
}, tt = (e) => Array.isArray(e) ? e : [e], nt = (e, t) => {
	let n = { ...t };
	return n.props = {
		...t.props,
		...e.props
	}, n;
}, rt = (e) => {
	let t = {};
	if (!e) return t;
	let n = (e) => {
		tt(e).forEach((e) => {
			c(e) || (Ee(e) ? n(et(e)) : s(e) && !k.isValidElement(e) && Object.assign(t, e));
		});
	};
	return n(e), t;
}, it = (e, t, n, r) => {
	if (!e) return "";
	let i = "", a = tt(e), o = t?.transSupportBasicHtmlNodes ? t.transKeepBasicHtmlNodesFor ?? [] : [];
	return a.forEach((e, a) => {
		if (c(e)) i += `${e}`;
		else if (k.isValidElement(e)) {
			let { props: s, type: l } = e, u = Object.keys(s).length, d = o.indexOf(l) > -1, f = s.children;
			if (!f && d && !u) {
				i += `<${l}/>`;
				return;
			}
			if (!f && (!d || u) || s.i18nIsDynamicList) {
				i += `<${a}></${a}>`;
				return;
			}
			if (d && u <= 1) {
				let e = c(f) ? f : it(f, t, n, r);
				i += `<${l}>${e}</${l}>`;
				return;
			}
			let p = it(f, t, n, r);
			i += `<${a}>${p}</${a}>`;
		} else if (e === null) u(n, "TRANS_NULL_VALUE", "Passed in a null value as child", { i18nKey: r });
		else if (s(e)) {
			let { format: t, ...a } = e, o = Object.keys(a);
			if (o.length === 1) {
				let e = t ? `${o[0]}, ${t}` : o[0];
				i += `{{${e}}}`;
				return;
			}
			if (!o.length && Object.keys(e).length === 1 && "format" in e) {
				i += "{{format}}";
				return;
			}
			u(n, "TRANS_INVALID_OBJ", "Invalid child - Object should only have keys {{ value, format }} (format is optional).", {
				i18nKey: r,
				child: e
			});
		} else u(n, "TRANS_INVALID_VAR", "Passed in a variable like {number} - pass variables for interpolation as full objects like {{number}}.", {
			i18nKey: r,
			child: e
		});
	}), i;
}, at = (e, t, n, r, i, a, o, u) => {
	if (n === "") return [];
	let d = i.transKeepBasicHtmlNodesFor || [], f = n && new RegExp(d.map((e) => `<${e}`).join("|")).test(n), p = typeof i.unescape == "function" ? i.unescape : l().unescape;
	if (!e && !t && !f && !o) return [u && c(n) ? p(n) : n];
	let m = o || u, h = t ?? {}, g = (e) => {
		tt(e).forEach((e) => {
			c(e) || (Ee(e) ? g(et(e)) : s(e) && !k.isValidElement(e) && Object.assign(h, e));
		});
	};
	g(e);
	let _ = Object.keys(h), v = Te.parse(`<0>${n}</0>`, { allowedTags: (e) => /^\d+$/.test(e) || d.indexOf(e) > -1 || _.indexOf(e) > -1 }), y = {
		...h,
		...a
	}, b = (e, t, n) => {
		let r = et(e), i = S(r, t.children, n);
		return ((e) => tt(e).every(k.isValidElement))(r) && i.length === 0 || e.props?.i18nIsDynamicList ? r : i;
	}, x = (e, t, n, r, i) => {
		e.dummy ? (e.children = t, n.push(k.cloneElement(e, { key: r }, i ? void 0 : t))) : n.push(...k.Children.map([e], (e) => {
			if (e.type === k.Fragment || e.props?.i18nIsDynamicList !== void 0) {
				let n = { key: r };
				return e && e.props && Object.keys(e.props).forEach((t) => {
					t !== "children" && t !== "i18nIsDynamicList" && (n[t] = e.props[t]);
				}), k.createElement(e.type, n, i ? null : t);
			}
			let n = { key: r };
			return e && e.props && Object.keys(e.props).forEach((t) => {
				t !== "ref" && t !== "children" && (n[t] = e.props[t]);
			}), k.cloneElement(e, n, i ? null : t);
		}));
	}, S = (e, n, a) => {
		let o = tt(e), l = tt(n), u = {};
		return l.reduce((e, n, l) => {
			let h = n.children?.[0]?.content && r.services.interpolator.interpolate(n.children[0].content, y, r.language), g = m && h ? p(h) : h;
			if (n.type === "tag") {
				let p = o[parseInt(n.name, 10)];
				!p && t && (p = t[n.name]), a.length === 1 && !p && s(a[0]) && (p = a[0][n.name]), p ||= {};
				let h = { ...n.attrs };
				m && Object.keys(h).forEach((e) => {
					let t = h[e];
					c(t) && (h[e] = C(t));
				});
				let _ = Object.keys(h).length === 0 ? p : nt({ props: h }, p), v = k.isValidElement(_), w = v && Ee(n, !0) && !n.voidElement, ee = f && s(_) && _.dummy && !v, T = s(t) && Object.hasOwnProperty.call(t, n.name);
				if (c(_)) {
					let t = r.services.interpolator.interpolate(_, y, r.language);
					e.push(t);
				} else if (Ee(_) || w) {
					let t = b(_, n, a);
					x(_, t, e, l);
				} else if (ee) {
					let t = S(o, n.children, a);
					x(_, t, e, l);
				} else if (Number.isNaN(parseFloat(n.name))) {
					if (T) {
						let t = b(_, n, a);
						x(_, t, e, l, n.voidElement);
					} else if (i.transSupportBasicHtmlNodes && d.indexOf(n.name) > -1) {
						if (n.voidElement) e.push(k.createElement(n.name, { key: `${n.name}-${l}` }));
						else {
							let t = u[n.name] || 0;
							u[n.name] = t + 1;
							let r, i = 0;
							for (let e = 0; e < o.length; e += 1) {
								let a = o[e];
								if (k.isValidElement(a) && a.type === n.name) {
									if (i === t) {
										r = a;
										break;
									}
									i += 1;
								}
							}
							let s = r ? tt(et(r)) : o, c = S(s, n.children, a);
							e.push(k.createElement(n.name, { key: `${n.name}-${l}` }, c));
						}
					} else if (n.voidElement) e.push(`<${n.name} />`);
					else {
						let t = S(o, n.children, a);
						e.push(`<${n.name}>${t}</${n.name}>`);
					}
				} else if (s(_) && !v) {
					let t = n.children[0] ? g : null;
					t && e.push(t);
				} else x(_, g, e, l, n.children.length !== 1 || !g);
			} else if (n.type === "text") {
				let t = i.transWrapTextNodes, a = m ? p(r.services.interpolator.interpolate(n.content, y, r.language)) : r.services.interpolator.interpolate(n.content, y, r.language);
				t ? e.push(k.createElement(t, { key: `${n.name}-${l}` }, a)) : e.push(a);
			}
			return e;
		}, []);
	};
	return et(S([{
		dummy: !0,
		children: e || []
	}], v, tt(e || []))[0]);
}, ot = (e, t, n) => {
	let r = e.key || t, i = k.cloneElement(e, { key: r });
	return !i.props || !i.props.children || n.indexOf(`${t}/>`) < 0 && n.indexOf(`${t} />`) < 0 ? i : k.createElement(function() {
		return k.createElement(k.Fragment, null, i);
	}, { key: r });
}, st = (e, t) => {
	let n = {};
	return Object.keys(e).forEach((r) => {
		Object.assign(n, { [r]: ot(e[r], r, t) });
	}), n;
}, ct = (e, t, n, r) => e ? Array.isArray(e) ? ((e, t) => e.map((e, n) => ot(e, n, t)))(e, t) : s(e) ? st(e, t) : (i(n, "TRANS_INVALID_COMPONENTS", "<Trans /> \"components\" prop expects an object or array", { i18nKey: r }), null) : null, lt = (e) => !s(e) || Array.isArray(e) ? !1 : Object.keys(e).reduce((e, t) => e && Number.isNaN(Number.parseFloat(t)), !0);
function ut({ children: e, count: t, parent: n, i18nKey: r, context: a, tOptions: s = {}, values: u, defaults: d, components: f, ns: m, i18n: h, t: g, shouldUnescape: _, ...v }) {
	let y = h || ee();
	if (!y) return i(y, "NO_I18NEXT_INSTANCE", "Trans: You need to pass in an i18next instance using initReactI18next or by passing it via props or context. In monorepo setups, make sure there is only one instance of react-i18next.", { i18nKey: r }), e;
	let b = g || y.t.bind(y) || ((e) => e), x = {
		...l(),
		...y.options?.react
	}, C = m || (b.ns ? void 0 : y.options?.defaultNS || "translation");
	c(C) && (C = [C]);
	let { transDefaultProps: w } = x, T = w?.tOptions ? {
		...w.tOptions,
		...s
	} : s, te = _ ?? w?.shouldUnescape, ne = w?.values ? {
		...w.values,
		...u
	} : u, re = w?.components ? {
		...w.components,
		...f
	} : f, ie = it(e, x, y, r), ae = Array.isArray(r) ? r[r.length - 1] : r, oe = d || T?.defaultValue || ie || x.transEmptyNodeValue || (typeof ae == "function" ? o(ae) : ae), { hashTransKey: se } = x, E = r || (se ? se(ie || oe) : ie || oe);
	u = y.options?.interpolation?.defaultVariables ? {
		...y.options.interpolation.defaultVariables,
		...ne
	} : ne;
	let ce = rt(e);
	ce && typeof ce.count == "number" && t === void 0 && (t = ce.count), t === void 0 && (t = T?.count);
	let le = u || t !== void 0 && !y.options?.interpolation?.alwaysFormat || !e, ue = S(y), de = le && (ue ? !ue.options?.escapeVariables : (T.interpolation?.escapeValue ?? y.options?.interpolation?.escapeValue) === !1), fe = le ? T.interpolation : { interpolation: {
		...T.interpolation,
		prefix: "#$?",
		suffix: "?$#"
	} };
	de && !ue && (fe = { interpolation: {
		...T.interpolation,
		escapeValue: !0
	} });
	let pe = {
		...y.options?.interpolation,
		...T.interpolation
	}, me = pe.escape || y.services?.interpolator?.escape, he = Object.keys(ce).map((e) => `${pe.prefix ?? "{{"}${e}${pe.suffix ?? "}}"}`), ge = le && !ue && he.length > 0 && pe.skipOnVariables !== !1 && !T.missingInterpolationHandler && !y.options?.missingInterpolationHandler && typeof me == "function" && he.every((e) => me(e) === e), _e = de && ue ? p : (e) => e, ve = {
		..._e(T),
		context: a || T.context,
		count: t,
		..._e(u),
		...ge && { missingInterpolationHandler: (e, t, n) => n && Object.prototype.hasOwnProperty.call(n, t[1].trim()) ? "" : t[0] },
		...fe,
		defaultValue: oe,
		ns: C
	}, ye = E ? b(E, ve) : oe;
	ye === E && oe && (ye = oe);
	let be = ct(re, ye, y, r), xe = be || e, D = null;
	lt(be) ? (D = be, xe = e) : be && !Array.isArray(be) && (D = be, xe = void 0);
	let O = at(xe, D, ye, y, x, ve, te, de), Se = n ?? x.defaultTransParent;
	return Se ? k.createElement(Se, v, O) : O;
}
// node_modules/react-i18next/dist/es/Trans.js
function dt({ children: e, count: t, parent: n, i18nKey: r, context: i, tOptions: a = {}, values: o, defaults: s, components: c, ns: l, i18n: u, t: d, shouldUnescape: f, ...p }) {
	let { i18n: m, defaultNS: h } = k.useContext(ie) || {}, g = u || m || ee(), _ = d || g?.t.bind(g);
	return ut({
		children: e,
		count: t,
		parent: n,
		i18nKey: r,
		context: i,
		tOptions: a,
		values: o,
		defaults: s,
		components: c,
		ns: l || (_?.ns ? void 0 : h || g?.options?.defaultNS),
		i18n: g,
		t: d,
		shouldUnescape: f,
		...p
	});
}
// web/src/plugins/scope.ts
var ft = /* @__PURE__ */ ce(de(), 1), pt = he(), mt = A.createContext(null), 
// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
ht = {
	name: "arrow-left",
	size: 24,
	node: [["path", {
		d: "m12 19-7-7 7-7",
		key: "1l729n"
	}], ["path", {
		d: "M19 12H5",
		key: "x3x0zl"
	}]]
};
ht.node;
var gt = E(ht), 
// node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
_t = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
_t.node;
var vt = E(_t), 
// node_modules/lucide-react/dist/esm/icons/bell.mjs
yt = {
	name: "bell",
	size: 24,
	node: [["path", {
		d: "M10.268 21a2 2 0 0 0 3.464 0",
		key: "vwvbt9"
	}], ["path", {
		d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
		key: "11g9vi"
	}]]
};
yt.node;
var bt = E(yt), 
// node_modules/lucide-react/dist/esm/icons/bookmark.mjs
xt = {
	name: "bookmark",
	size: 24,
	node: [["path", {
		d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
		key: "oz39mx"
	}]]
};
xt.node;
var St = E(xt), 
// node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
Ct = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
Ct.node;
var wt = E(Ct), 
// node_modules/lucide-react/dist/esm/icons/circle-check.mjs
Tt = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "m16 9-5.5 5.5L8 12",
		key: "xofnsj"
	}]],
	aliases: ["check-circle-2"]
};
Tt.node;
var Et = E(Tt), 
// node_modules/lucide-react/dist/esm/icons/download.mjs
en = {
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
};
en.node;
var tn = E(en), 
// node_modules/lucide-react/dist/esm/icons/external-link.mjs
nn = {
	name: "external-link",
	size: 24,
	node: [
		["path", {
			d: "M15 3h6v6",
			key: "1q9fwt"
		}],
		["path", {
			d: "M10 14 21 3",
			key: "gplh6r"
		}],
		["path", {
			d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
			key: "a6xqqp"
		}]
	]
};
nn.node;
var rn = E(nn), 
// node_modules/lucide-react/dist/esm/icons/eye-off.mjs
an = {
	name: "eye-off",
	size: 24,
	node: [
		["path", {
			d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
			key: "sschsj"
		}],
		["path", {
			d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
			key: "151rxh"
		}],
		["path", {
			d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
			key: "13bj9a"
		}],
		["path", {
			d: "m2 2 20 20",
			key: "1ooewy"
		}]
	]
};
an.node;
var on = E(an), 
// node_modules/lucide-react/dist/esm/icons/eye.mjs
sn = {
	name: "eye",
	size: 24,
	node: [["path", {
		d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
		key: "1nclc0"
	}], ["circle", {
		cx: "12",
		cy: "12",
		r: "3",
		key: "1v7zrd"
	}]]
};
sn.node;
var cn = E(sn), 
// node_modules/lucide-react/dist/esm/icons/flag.mjs
ln = {
	name: "flag",
	size: 24,
	node: [["path", {
		d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
		key: "1jaruq"
	}]]
};
ln.node;
var un = E(ln), 
// node_modules/lucide-react/dist/esm/icons/hand.mjs
dn = {
	name: "hand",
	size: 24,
	node: [
		["path", {
			d: "M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2",
			key: "9oxfbm"
		}],
		["path", {
			d: "M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2",
			key: "xd57qx"
		}],
		["path", {
			d: "M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8",
			key: "1ej2ej"
		}],
		["path", {
			d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
			key: "1s1gnw"
		}]
	]
};
dn.node;
var fn = E(dn), 
// node_modules/lucide-react/dist/esm/icons/inbox.mjs
pn = {
	name: "inbox",
	size: 24,
	node: [["polyline", {
		points: "22 12 16 12 14 15 10 15 8 12 2 12",
		key: "o97t9d"
	}], ["path", {
		d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11",
		key: "1gpv7n"
	}]]
};
pn.node;
var mn = E(pn), 
// node_modules/lucide-react/dist/esm/icons/loader-circle.mjs
hn = {
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
};
hn.node;
var gn = E(hn), 
// node_modules/lucide-react/dist/esm/icons/lock.mjs
_n = {
	name: "lock",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "11",
		x: "3",
		y: "11",
		rx: "2",
		ry: "2",
		key: "1w4ew1"
	}], ["path", {
		d: "M7 11V7a5 5 0 0 1 10 0v4",
		key: "fwvmzm"
	}]]
};
_n.node;
var vn = E(_n), 
// node_modules/lucide-react/dist/esm/icons/mail.mjs
yn = {
	name: "mail",
	size: 24,
	node: [["path", {
		d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
		key: "132q7q"
	}], ["rect", {
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2",
		key: "izxlao"
	}]]
};
yn.node;
var bn = E(yn), 
// node_modules/lucide-react/dist/esm/icons/minus.mjs
xn = {
	name: "minus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}]]
};
xn.node;
var Sn = E(xn), 
// node_modules/lucide-react/dist/esm/icons/pencil.mjs
Cn = {
	name: "pencil",
	size: 24,
	node: [["path", {
		d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "1a8usu"
	}], ["path", {
		d: "m15 5 4 4",
		key: "1mk7zo"
	}]]
};
Cn.node;
var wn = E(Cn), 
// node_modules/lucide-react/dist/esm/icons/plus.mjs
Tn = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
Tn.node;
var En = E(Tn), 
// node_modules/lucide-react/dist/esm/icons/search.mjs
er = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
er.node;
var tr = E(er), 
// node_modules/lucide-react/dist/esm/icons/trash.mjs
nr = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
nr.node;
var rr = E(nr), 
// node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
ir = {
	name: "triangle-exclamation-point",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle", "triangle-alert"]
};
ir.node;
var ar = E(ir), 
// node_modules/lucide-react/dist/esm/icons/trophy.mjs
or = {
	name: "trophy",
	size: 24,
	node: [
		["path", {
			d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",
			key: "pwuv1l"
		}],
		["path", {
			d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",
			key: "1y54w1"
		}],
		["path", {
			d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",
			key: "e30mpu"
		}],
		["path", {
			d: "M4 22h16",
			key: "57wxv0"
		}],
		["path", {
			d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
			key: "1mhfuq"
		}],
		["path", {
			d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",
			key: "i0yafy"
		}]
	]
};
or.node;
var sr = E(or), 
// node_modules/lucide-react/dist/esm/icons/x.mjs
cr = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
cr.node;
var lr = E(cr), ur = {
	button: "_button_1sker_3",
	withIcon: "_withIcon_1sker_26",
	wide: "_wide_1sker_35",
	compact: "_compact_1sker_39",
	neutral: "_neutral_1sker_73",
	primary: "_primary_1sker_79",
	danger: "_danger_1sker_85",
	ai: "_ai_1sker_91",
	glass: "_glass_1sker_97",
	busy: "_busy_1sker_142",
	spin: "_spin_1sker_156"
}, 
// web/src/ui/Button.tsx
j = /* @__PURE__ */ ce(n(), 1), dr = ({ children: e, look: t = "neutral", icon: n, busy: r = !1, wide: i = !1, compact: a = !1, href: o, external: s = !1, className: c = "", disabled: l, ...u }) => {
	let d = [
		ur.button,
		ur[t],
		n || r ? ur.withIcon : "",
		i ? ur.wide : "",
		a ? ur.compact : "",
		c
	].join(" "), f = /* @__PURE__ */ j.jsxs(j.Fragment, { children: [r ? /* @__PURE__ */ j.jsx(gn, {
		size: a ? 14 : 16,
		className: ur.busy,
		"aria-hidden": "true"
	}) : n && /* @__PURE__ */ j.jsx(n, {
		size: a ? 14 : 16,
		"aria-hidden": "true"
	}), e] });
	return o ? /* @__PURE__ */ j.jsx("a", {
		className: d,
		href: o,
		"aria-label": u["aria-label"],
		"aria-current": u["aria-current"],
		...s ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		children: f
	}) : /* @__PURE__ */ j.jsx("button", {
		type: "button",
		className: d,
		disabled: l || r,
		"aria-busy": r || void 0,
		...u,
		children: f
	});
}, fr = {
	chip: "_chip_136hn_1",
	capsule: "_capsule_136hn_19",
	row: "_row_136hn_26",
	success: "_success_136hn_34",
	warning: "_warning_136hn_41",
	danger: "_danger_136hn_48",
	accent: "_accent_136hn_55"
}, 
// web/src/ui/Chip.tsx
pr = ({ children: e, label: t, title: n, tone: r, size: i }) => /* @__PURE__ */ j.jsx("span", {
	className: `${fr.chip} ${r ? fr[r] : ""} ${i ? fr[i] : ""}`,
	"aria-label": t,
	title: n,
	children: e
}), mr = { row: "_row_10ahh_2" }, 
// web/src/ui/MoreRow.tsx
hr = ({ label: e, onClick: t }) => /* @__PURE__ */ j.jsxs("button", {
	type: "button",
	className: mr.row,
	onClick: t,
	children: [/* @__PURE__ */ j.jsx("span", { children: e }), /* @__PURE__ */ j.jsx(wt, {
		size: 16,
		"aria-hidden": "true"
	})]
}), gr = {
	button: "_button_rwhyb_1",
	default: "_default_rwhyb_27",
	size28: "_size28_rwhyb_32",
	card: "_card_rwhyb_37",
	size34: "_size34_rwhyb_41",
	size38: "_size38_rwhyb_46",
	size44: "_size44_rwhyb_51",
	danger: "_danger_rwhyb_57",
	primary: "_primary_rwhyb_74",
	on: "_on_rwhyb_91",
	glass: "_glass_rwhyb_102",
	ai: "_ai_rwhyb_112",
	image: "_image_rwhyb_123",
	busy: "_busy_rwhyb_131",
	spin: "_spin_rwhyb_145"
};
gr.card;
var _r = ({ icon: e, label: t, variant: n = "default", size: r = 34, filled: i = !1, busy: a = !1, href: o, external: s = !1, className: c = "", ...l }) => {
	let u = [
		gr.button,
		gr[n],
		gr[`size${r}`],
		c
	].join(" "), d = /* @__PURE__ */ j.jsx(e, {
		size: r === 28 ? 14 : r === 44 ? 18 : 16,
		fill: i ? "currentColor" : "none",
		className: a ? gr.busy : void 0,
		"aria-hidden": "true"
	});
	return o ? /* @__PURE__ */ j.jsx("a", {
		className: u,
		href: o,
		"aria-label": t,
		title: t,
		...s ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		children: d
	}) : /* @__PURE__ */ j.jsx("button", {
		type: "button",
		className: u,
		"aria-label": t,
		title: t,
		"aria-busy": a || void 0,
		...l,
		children: d
	});
}, vr = {
	group: "_group_srhka_1",
	wide: "_wide_srhka_11",
	option: "_option_srhka_15"
}, 
// web/src/ui/Segmented.tsx
yr = ({ label: e, value: t, options: n, onChange: r, wide: i = !1 }) => /* @__PURE__ */ j.jsx("div", {
	className: `${vr.group} ${i ? vr.wide : ""}`,
	role: "radiogroup",
	"aria-label": e,
	children: n.map((e) => /* @__PURE__ */ j.jsx("button", {
		type: "button",
		role: "radio",
		"aria-checked": e.value === t,
		"aria-label": typeof e.label == "string" ? void 0 : e.title,
		title: e.title,
		className: vr.option,
		onClick: () => r(e.value),
		children: e.label
	}, e.value))
}), 
// web/src/ui/SparkleIcon.tsx
br = ({ size: e = 16 }) => /* @__PURE__ */ j.jsx("svg", {
	width: e,
	height: e,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "2",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": "true",
	children: /* @__PURE__ */ j.jsx("path", { d: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" })
}), xr = {
	field: "_field_639t3_1",
	clearable: "_clearable_639t3_47",
	clear: "_clear_639t3_47"
}, 
// web/src/ui/TextField.tsx
M = ({ icon: e, type: t = "text", onClear: n, ...r }) => /* @__PURE__ */ j.jsxs("label", {
	className: `${xr.field} ${n ? xr.clearable : ""}`,
	"data-field": !0,
	children: [
		/* @__PURE__ */ j.jsx(e, {
			size: 16,
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ j.jsx("input", {
			type: t,
			...r
		}),
		n && r.value !== "" && /* @__PURE__ */ j.jsx("button", {
			type: "button",
			className: xr.clear,
			"aria-label": "Effacer",
			onClick: n,
			children: /* @__PURE__ */ j.jsx(lr, {
				size: 14,
				"aria-hidden": "true"
			})
		})
	]
}), Sr = {
	toggle: "_toggle_1uvf5_1",
	knob: "_knob_1uvf5_16"
}, 
// web/src/ui/Toggle.tsx
Cr = ({ checked: e, label: t, disabled: n = !1, onChange: r }) => /* @__PURE__ */ j.jsx("button", {
	type: "button",
	role: "switch",
	className: Sr.toggle,
	"aria-checked": e,
	"aria-label": t,
	disabled: n,
	onClick: () => r(!e),
	children: /* @__PURE__ */ j.jsx("span", { className: Sr.knob })
}), wr = {
	reader: "_reader_1jkyn_3",
	bar: "_bar_1jkyn_11",
	barInner: "_barInner_1jkyn_24",
	across: "_across_1jkyn_39",
	progress: "_progress_1jkyn_45",
	scrolled: "_scrolled_1jkyn_51",
	barSource: "_barSource_1jkyn_67",
	barSourceName: "_barSourceName_1jkyn_76",
	barStart: "_barStart_1jkyn_86",
	backRow: "_backRow_1jkyn_94",
	barTitle: "_barTitle_1jkyn_98",
	barTitleText: "_barTitleText_1jkyn_107",
	actions: "_actions_1jkyn_131",
	desktop: "_desktop_1jkyn_146",
	progressFill: "_progressFill_1jkyn_155",
	header: "_header_1jkyn_166",
	title: "_title_1jkyn_177",
	byline: "_byline_1jkyn_186",
	bylineSource: "_bylineSource_1jkyn_195",
	bylineAuthor: "_bylineAuthor_1jkyn_199",
	dateRow: "_dateRow_1jkyn_203",
	body: "_body_1jkyn_219",
	content: "_content_1jkyn_228",
	summary: "_summary_1jkyn_552",
	covered: "_covered_1jkyn_561",
	sectionLabel: "_sectionLabel_1jkyn_565",
	rule: "_rule_1jkyn_577",
	coveredList: "_coveredList_1jkyn_583",
	after: "_after_1jkyn_591",
	attribution: "_attribution_1jkyn_601",
	attributionLinks: "_attributionLinks_1jkyn_633",
	seeOn: "_seeOn_1jkyn_641",
	reply: "_reply_1jkyn_680",
	next: "_next_1jkyn_692",
	player: "_player_1jkyn_719",
	playerWait: "_playerWait_1jkyn_752",
	skeleton: "_skeleton_1jkyn_765",
	skeletonBar: "_skeletonBar_1jkyn_770",
	skeletonSource: "_skeletonSource_1jkyn_780",
	skeletonHeader: "_skeletonHeader_1jkyn_786",
	skeletonLines: "_skeletonLines_1jkyn_797",
	shareNote: "_shareNote_1jkyn_815",
	phone: "_phone_1jkyn_831",
	fade: "_fade_1jkyn_916",
	fabs: "_fabs_1jkyn_927",
	aiFab: "_aiFab_1jkyn_942",
	backButton: "_backButton_1jkyn_958"
}, 
// web/src/views/reader/ReaderButton.tsx
Tr = ({ children: e, icon: t, onClick: n, label: r }) => /* @__PURE__ */ j.jsxs("button", {
	type: "button",
	className: wr.seeOn,
	onClick: n,
	"aria-label": r,
	children: [t, e]
}), Er = {
	logo: "_logo_1x1sj_3",
	preRelease: "_preRelease_1x1sj_13",
	centred: "_centred_1x1sj_20",
	mark: "_mark_1x1sj_30",
	word: "_word_1x1sj_36",
	dot: "_dot_1x1sj_40",
	breathing: "_breathing_1x1sj_46",
	breathe: "_breathe_1x1sj_57"
}, 
// web/src/ui/Logo.tsx
ei = "M949.8 255.2L951.4 257.0L953.5 258.6L955.8 259.8L958.2 260.5L960.8 260.8L963.3 260.6L965.7 260.0L968.0 258.9L969.9 257.6L971.7 255.8L979.7 245.2L989.1 234.0L995.8 226.7L1002.7 219.9L1010.0 213.1L1019.3 205.2L1027.1 199.2L1037.0 192.2L1045.4 186.8L1056.0 180.7L1066.8 175.1L1075.9 170.9L1087.2 166.3L1098.7 162.3L1108.2 159.4L1120.1 156.3L1129.7 154.3L1141.7 152.4L1151.5 151.2L1161.3 150.4L1171.1 150.0L1180.9 150.0L1190.8 150.4L1202.8 151.4L1212.7 152.7L1224.8 154.8L1234.4 156.9L1246.1 160.0L1255.6 163.0L1267.0 167.2L1276.2 171.0L1286.4 175.7L1288.6 176.4L1291.1 176.8L1293.7 176.7L1296.2 176.2L1298.5 175.2L1301.4 173.1L1303.7 170.4L1305.3 167.2L1305.9 163.7L1306.0 13.8L1306.2 11.6L1306.7 9.6L1307.6 7.6L1308.7 5.8L1310.9 3.4L1313.5 1.6L1316.6 0.4L1319.8 0.0L1412.5 0.0L1415.1 0.3L1417.6 1.2L1419.9 2.4L1422.0 4.2L1423.7 6.3L1425.0 8.7L1425.8 11.4L1426.0 14.0L1426.0 483.9L1425.6 498.6L1424.5 511.0L1422.9 523.0L1421.2 532.8L1419.1 542.4L1416.0 554.1L1413.0 563.6L1409.7 572.9L1405.1 584.1L1400.9 593.1L1396.5 601.9L1390.5 612.4L1385.2 620.9L1379.7 629.0L1372.4 638.7L1366.1 646.4L1359.6 653.7L1351.1 662.4L1342.0 670.9L1330.7 680.4L1319.0 689.0L1308.7 695.9L1296.1 703.3L1285.1 709.0L1271.8 714.9L1260.2 719.4L1246.3 723.9L1234.3 727.1L1219.9 730.1L1205.5 732.3L1193.1 733.4L1178.4 734.0L1163.8 733.7L1151.5 732.8L1139.3 731.3L1124.9 728.7L1112.8 725.9L1101.0 722.5L1087.3 717.7L1075.8 713.0L1064.7 707.8L1051.8 701.0L1041.2 694.5L1029.0 686.2L1017.5 677.3L1008.1 669.2L999.2 660.7L989.2 650.1L981.3 640.8L972.0 628.6L970.0 626.5L967.7 624.9L965.0 623.8L962.3 623.3L959.4 623.3L957.1 623.7L955.0 624.6L952.9 625.8L951.1 627.3L939.3 642.5L929.6 653.6L919.2 664.2L913.9 669.3L906.6 675.6L896.9 683.4L884.9 691.9L872.5 699.6L861.6 705.6L848.4 712.1L834.8 717.7L820.9 722.5L813.8 724.6L804.5 727.1L789.9 730.1L775.3 732.3L760.7 733.6L746.0 734.0L733.7 733.7L721.5 732.8L709.3 731.3L697.2 729.2L685.2 726.5L673.4 723.2L661.7 719.4L650.3 715.0L639.1 710.0L628.1 704.5L617.4 698.4L607.1 691.8L597.0 684.8L587.4 677.2L578.1 669.2L567.6 659.1L560.7 651.9L552.7 642.6L545.2 632.9L538.1 622.9L531.5 612.5L525.5 601.8L520.0 590.9L515.0 579.6L510.6 568.2L506.8 556.5L503.5 544.7L500.8 532.9L499.1 523.1L497.5 510.9L496.4 498.7L496.0 486.4L496.0 400.1L496.4 385.4L497.5 373.0L499.1 360.9L501.3 348.8L504.1 336.8L506.1 329.7L509.0 320.5L514.1 306.6L520.0 293.1L523.3 286.5L527.8 277.9L535.5 265.2L543.8 253.0L548.2 247.1L554.3 239.6L564.1 228.5L574.4 218.2L583.7 209.9L595.1 200.6L607.0 192.2L617.5 185.5L630.4 178.4L643.5 172.0L654.9 167.2L668.7 162.3L680.5 158.7L694.9 155.3L709.2 152.7L721.5 151.2L736.2 150.2L750.8 150.0L763.2 150.6L777.7 152.0L790.0 153.9L804.4 156.9L818.5 160.7L830.3 164.6L844.0 170.0L857.2 176.1L868.2 181.9L880.7 189.4L891.0 196.3L902.7 205.2L913.8 214.7L922.8 223.3L932.9 234.0L942.3 245.2ZM1305.9 395.0L1305.3 386.1L1304.0 377.3L1302.4 369.6L1300.0 361.0L1297.1 352.7L1293.6 344.5L1289.5 336.6L1285.5 329.9L1280.5 322.7L1274.9 315.7L1268.9 309.1L1263.3 303.7L1256.5 297.9L1249.4 292.7L1241.8 287.9L1234.0 283.7L1226.9 280.4L1218.6 277.2L1210.1 274.5L1201.5 272.5L1192.7 271.1L1184.9 270.3L1176.1 270.0L1167.2 270.3L1158.3 271.2L1150.6 272.5L1142.1 274.5L1133.5 277.1L1126.2 279.9L1118.1 283.6L1110.3 287.8L1102.7 292.6L1097.5 296.4L1091.7 301.1L1086.8 305.4L1081.5 310.7L1077.2 315.5L1073.1 320.5L1068.7 326.6L1065.2 332.1L1061.4 338.6L1058.5 344.4L1055.9 350.3L1053.2 357.3L1051.3 363.4L1049.6 369.7L1048.0 377.0L1047.1 383.5L1046.2 392.2L1046.0 400.0L1046.0 485.3L1046.3 492.8L1047.0 500.4L1048.2 508.0L1049.9 515.5L1052.0 523.0L1054.5 530.2L1057.4 537.3L1060.8 544.2L1064.5 550.8L1068.6 557.3L1072.4 562.5L1076.3 567.5L1080.5 572.2L1085.0 576.8L1089.7 581.2L1094.5 585.3L1099.6 589.2L1104.8 592.8L1110.3 596.2L1115.9 599.2L1121.6 602.1L1127.4 604.6L1133.4 606.8L1139.5 608.8L1145.7 610.4L1151.9 611.7L1158.2 612.8L1164.5 613.5L1170.9 613.9L1177.3 614.0L1183.7 613.8L1190.0 613.2L1196.3 612.4L1202.6 611.2L1208.8 609.8L1215.0 608.0L1221.0 606.0L1226.9 603.6L1232.7 601.0L1238.4 598.0L1243.9 594.8L1249.3 591.4L1254.4 587.7L1258.4 584.6L1262.4 581.2L1266.9 576.9L1270.6 573.2L1274.8 568.5L1281.2 560.4L1284.7 555.3L1287.5 550.8L1290.6 545.4L1292.9 540.9L1297.1 531.4L1299.2 525.5L1300.8 520.5L1302.7 513.1L1304.2 505.6L1305.2 498.0L1305.9 489.2ZM875.9 396.3L875.4 387.4L874.2 378.5L872.4 369.8L870.4 362.3L867.5 353.8L864.1 345.7L860.1 337.7L856.2 331.0L851.2 323.6L845.8 316.6L839.8 310.0L833.4 303.8L827.5 298.7L820.3 293.3L812.9 288.6L805.1 284.2L797.0 280.4L789.8 277.6L781.3 274.9L772.7 272.8L765.1 271.4L756.2 270.4L747.3 270.0L738.3 270.2L729.6 271.0L720.8 272.5L712.1 274.5L703.5 277.1L696.2 279.9L688.1 283.6L680.3 287.8L672.8 292.6L667.5 296.4L661.7 301.1L656.8 305.4L652.3 309.9L647.2 315.5L643.1 320.5L638.7 326.6L635.2 332.0L632.0 337.6L629.0 343.3L625.9 350.1L623.6 356.2L621.6 362.3L619.6 369.5L618.3 375.9L617.1 383.3L616.3 391.1L616.0 400.0L616.0 485.3L616.3 492.8L617.0 500.4L618.2 508.0L619.9 515.5L621.9 522.8L624.4 530.1L627.4 537.1L630.7 544.0L634.4 550.7L638.6 557.2L642.3 562.4L646.2 567.4L650.4 572.1L654.9 576.7L659.5 581.1L664.4 585.2L669.5 589.1L674.7 592.7L680.2 596.1L685.7 599.2L691.5 602.0L697.3 604.5L703.3 606.8L709.4 608.7L715.5 610.4L721.8 611.7L728.1 612.8L734.4 613.5L740.8 613.9L747.1 614.0L753.5 613.8L759.9 613.3L766.2 612.4L772.5 611.3L778.7 609.8L784.8 608.1L790.9 606.0L796.8 603.7L802.6 601.0L808.3 598.1L813.8 594.9L819.2 591.4L823.4 588.4L828.4 584.6L836.1 577.7L840.5 573.3L844.0 569.4L848.0 564.6L851.2 560.4L854.7 555.3L857.5 550.8L860.0 546.4L862.9 540.9L865.1 536.1L867.5 530.3L870.8 520.5L872.7 513.1L874.4 504.5L875.4 496.9L875.9 489.2ZM0.0 13.7L0.3 11.2L1.0 8.7L2.2 6.5L3.7 4.5L5.6 2.8L7.7 1.5L10.1 0.6L12.5 0.1L106.2 0.0L108.2 0.2L109.9 0.6L111.7 1.2L113.3 2.0L115.9 4.1L118.0 6.8L119.3 9.8L120.0 13.0L120.0 151.2L120.4 154.1L121.4 156.8L122.8 159.2L124.7 161.3L127.2 163.0L129.8 164.2L132.7 164.7L135.7 164.7L138.3 164.1L148.5 160.6L156.7 158.1L166.8 155.5L175.2 153.7L185.6 152.0L195.9 150.8L204.5 150.3L215.0 150.0L223.5 150.2L231.9 150.7L240.3 151.5L250.6 153.0L259.1 154.6L267.3 156.5L275.4 158.7L283.5 161.2L293.3 164.8L301.2 168.0L310.6 172.4L318.2 176.4L327.3 181.6L334.5 186.3L343.0 192.3L349.8 197.5L357.7 204.2L364.0 210.0L371.4 217.4L377.1 223.8L383.8 231.8L389.0 238.7L394.9 247.2L399.4 254.5L405.6 265.6L408.5 271.2L411.9 278.8L416.7 290.6L420.8 302.6L424.1 314.8L426.7 327.2L428.5 339.8L429.2 346.1L429.7 354.4L430.0 364.9L430.0 708.2L429.5 711.8L428.2 714.9L426.0 717.8L423.2 720.0L420.0 721.4L418.2 721.8L416.3 722.0L323.2 722.0L321.3 721.7L319.6 721.3L317.8 720.6L316.1 719.6L314.6 718.4L313.4 717.1L312.2 715.6L311.3 713.9L310.3 711.0L310.0 708.0L310.0 364.1L309.4 354.8L308.8 350.1L307.8 344.8L305.9 337.4L303.1 329.5L299.7 322.0L296.0 315.4L291.4 308.5L286.6 302.6L280.9 296.6L275.3 291.6L268.7 286.6L262.2 282.6L254.9 278.8L247.1 275.6L239.9 273.3L231.8 271.5L224.3 270.5L216.1 270.0L208.5 270.2L200.3 271.2L192.0 272.8L184.7 274.9L177.0 277.9L169.5 281.6L162.3 285.9L156.2 290.4L149.9 295.8L144.1 301.8L139.2 307.7L134.5 314.6L130.4 321.8L126.9 329.4L124.4 336.5L122.2 344.6L121.3 349.2L120.6 354.6L120.0 364.1L120.0 708.0L119.7 711.1L118.6 714.1L117.7 715.7L116.5 717.3L115.1 718.6L113.6 719.8L111.8 720.8L110.0 721.4L108.1 721.8L106.2 722.0L13.1 722.0L9.8 721.4L6.7 720.0L4.1 717.9L2.0 715.2L1.1 713.5L0.5 711.7L0.1 709.8L0.0 708.0ZM1525.9 452.0L1523.3 451.7L1520.6 450.9L1518.2 449.6L1516.2 448.0L1514.4 445.9L1513.2 443.6L1512.4 441.1L1512.0 438.4L1512.0 14.0L1512.3 11.1L1512.9 9.0L1513.9 7.0L1515.2 5.1L1516.7 3.5L1518.5 2.2L1520.4 1.2L1522.5 0.5L1524.6 0.1L1618.0 0.0L1620.9 0.3L1623.1 1.0L1625.2 2.0L1627.1 3.4L1628.7 5.0L1630.1 6.9L1631.1 9.0L1631.7 11.3L1632.0 13.6L1632.0 438.0L1631.7 440.9L1631.1 443.0L1630.1 445.0L1628.9 446.8L1627.4 448.4L1625.7 449.7L1623.7 450.8L1621.7 451.5L1619.5 451.9Z", ti = !1, ni = ({ size: e = 34, className: t = "", breathing: n = !1, centred: r = !1 }) => {
	let { t: i } = f();
	return /* @__PURE__ */ j.jsxs("span", {
		className: `${Er.logo} ${r ? Er.centred : ""} ${t}`,
		style: {
			fontSize: e,
			"--logo-size": `${e}px`
		},
		children: [/* @__PURE__ */ j.jsxs("svg", {
			className: Er.mark,
			viewBox: "0 0 1646 734",
			role: "img",
			"aria-label": "Hodi",
			children: [/* @__PURE__ */ j.jsx("path", {
				className: Er.word,
				d: ei,
				fillRule: "evenodd"
			}), /* @__PURE__ */ j.jsx("circle", {
				className: `${Er.dot} ${n ? Er.breathing : ""}`,
				cx: "1572",
				cy: "648",
				r: "74"
			})]
		}), ti]
	});
}, ri = {
	header: "_header_gt6ws_1",
	sticky: "_sticky_gt6ws_6",
	overPicture: "_overPicture_gt6ws_26",
	clear: "_clear_gt6ws_33",
	row: "_row_gt6ws_40",
	title: "_title_gt6ws_53",
	titleGroup: "_titleGroup_gt6ws_64",
	logo: "_logo_gt6ws_82",
	space: "_space_gt6ws_90",
	meta: "_meta_gt6ws_95",
	line: "_line_gt6ws_107"
}, 
// web/src/ui/PhoneHeader.tsx
ii = ({ logo: e }) => {
	let { t } = f();
	return typeof e == "string" ? /* @__PURE__ */ j.jsx("a", {
		className: ri.logo,
		href: e,
		"aria-label": t("nav.home"),
		children: /* @__PURE__ */ j.jsx(ni, {})
	}) : e ? /* @__PURE__ */ j.jsx("span", {
		className: ri.logo,
		children: /* @__PURE__ */ j.jsx(ni, {})
	}) : null;
}, ai = ({ title: e, help: t }) => {
	if (!e) return /* @__PURE__ */ j.jsx("span", { className: ri.space });
	let n = /* @__PURE__ */ j.jsx("h1", {
		className: `${ri.title} ${typeof e == "string" ? "screen-title" : ""}`,
		children: e
	});
	return t ? /* @__PURE__ */ j.jsxs("span", {
		className: ri.titleGroup,
		children: [n, t]
	}) : n;
}, oi = ({ back: e, logo: t = !1, title: n, help: r, meta: i, actions: a, sticky: o = !1, line: s = !1, overPicture: c = !1, clear: l = !1, className: u }) => {
	let d = [
		ri.header,
		(o || c) && ri.sticky,
		c && ri.overPicture,
		c && l && ri.clear,
		u
	];
	return /* @__PURE__ */ j.jsxs("header", {
		className: d.filter(Boolean).join(" "),
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: ri.row,
			children: [
				e,
				/* @__PURE__ */ j.jsx(ii, { logo: t }),
				/* @__PURE__ */ j.jsx(ai, {
					title: n,
					help: r
				}),
				i && /* @__PURE__ */ j.jsx("span", {
					className: ri.meta,
					children: i
				}),
				a
			]
		}), !(c && l) && s && (s === !0 ? /* @__PURE__ */ j.jsx("div", {
			className: ri.line,
			"aria-hidden": "true"
		}) : s)]
	});
}, 
// web/src/views/MobilePage.tsx
si = A.createContext(null), ci = ({ children: e }) => {
	let t = A.use(si);
	return t ? ft.createPortal(e, t) : null;
}, li = {
	page: "_page_hrnfj_3",
	phonePage: "_phonePage_hrnfj_14",
	widePage: "_widePage_hrnfj_40",
	aside: "_aside_hrnfj_50",
	header: "_header_hrnfj_58",
	title: "_title_hrnfj_66",
	intro: "_intro_hrnfj_73",
	label: "_label_hrnfj_81",
	card: "_card_hrnfj_91",
	row: "_row_hrnfj_101",
	choice: "_choice_hrnfj_138",
	rowActions: "_rowActions_hrnfj_139",
	stackedRow: "_stackedRow_hrnfj_150",
	rowText: "_rowText_hrnfj_154",
	rowLabel: "_rowLabel_hrnfj_170",
	rowTitle: "_rowTitle_hrnfj_175",
	rowHint: "_rowHint_hrnfj_182",
	rowValue: "_rowValue_hrnfj_187",
	figure: "_figure_hrnfj_196",
	dim: "_dim_hrnfj_209",
	note: "_note_hrnfj_213",
	mono: "_mono_hrnfj_219",
	tile: "_tile_hrnfj_229",
	quietRow: "_quietRow_hrnfj_244",
	emptyCard: "_emptyCard_hrnfj_250",
	emptyTile: "_emptyTile_hrnfj_255",
	rustTile: "_rustTile_hrnfj_261",
	fieldRow: "_fieldRow_hrnfj_268",
	choiceRow: "_choiceRow_hrnfj_286"
}, 
// web/src/ui/rich.tsx
ui = /<(b|i)>([^<]*)<\/\1>/g, di = (e) => {
	if (typeof e != "string" || !e.includes("<")) return e;
	let t = [], n = 0;
	for (let r of e.matchAll(ui)) {
		t.push(e.slice(n, r.index));
		let i = r[1] === "b" ? "strong" : "em";
		t.push(/* @__PURE__ */ j.jsx(i, { children: r[2] }, r.index)), n = r.index + r[0].length;
	}
	return t.push(e.slice(n)), /* @__PURE__ */ j.jsx(A.Fragment, { children: t });
}, 
// web/src/views/settings/SectionPage.tsx
fi = ({ title: e, intro: t, aside: n, layout: r, wide: i = !1, children: a }) => {
	let o = T(), s = [
		li.page,
		r === "phone" ? li.phonePage : "",
		i ? li.widePage : ""
	].join(" ");
	return /* @__PURE__ */ j.jsxs("div", {
		className: s,
		"data-section-page": !0,
		children: [
			r === "phone" && !o && n && /* @__PURE__ */ j.jsx(ci, { children: n }),
			(r === "desktop" || t) && /* @__PURE__ */ j.jsxs("div", {
				className: li.header,
				children: [/* @__PURE__ */ j.jsxs("div", { children: [r === "desktop" && /* @__PURE__ */ j.jsx("h1", {
					className: `${li.title} screen-title`,
					children: e
				}), t && /* @__PURE__ */ j.jsx("p", {
					className: li.intro,
					children: di(t)
				})] }), r === "desktop" && n]
			}),
			r === "phone" && o && n && /* @__PURE__ */ j.jsx("div", {
				className: li.aside,
				children: n
			}),
			a
		]
	});
}, 
// web/src/views/settings/SettingsCard.tsx
pi = ({ label: e, children: t }) => /* @__PURE__ */ j.jsxs(j.Fragment, { children: [e && /* @__PURE__ */ j.jsx("h2", {
	className: li.label,
	children: e
}), /* @__PURE__ */ j.jsx("div", {
	className: li.card,
	children: t
})] }), 
// web/src/views/settings/SettingRow.tsx
mi = ({ label: e, ariaLabel: t, icon: n, look: r = "neutral", onClick: i, disabled: a, busy: o, href: s, external: c }) => T() ? /* @__PURE__ */ j.jsx(_r, {
	icon: n,
	label: t ?? e,
	variant: r === "neutral" ? "default" : r,
	size: 38,
	onClick: i,
	disabled: a,
	busy: o,
	href: s,
	external: c
}) : /* @__PURE__ */ j.jsx(dr, {
	look: r,
	icon: n,
	"aria-label": t,
	onClick: i,
	disabled: a,
	busy: o,
	href: s,
	external: c,
	children: e
}), hi = ({ label: e, value: t, hint: n, lead: r, action: i, choice: a, as: o = "div", className: s = "", children: c }) => /* @__PURE__ */ j.jsxs(o, {
	className: `${li.row} ${a ? li.choiceRow : ""} ${s}`,
	children: [
		r,
		/* @__PURE__ */ j.jsxs("span", {
			className: li.rowText,
			children: [/* @__PURE__ */ j.jsx("span", {
				className: li.rowLabel,
				children: e
			}), t === void 0 ? n !== void 0 && /* @__PURE__ */ j.jsx("span", {
				className: li.rowHint,
				children: n
			}) : /* @__PURE__ */ j.jsx("span", {
				className: li.rowValue,
				children: t
			})]
		}),
		c,
		i && (Array.isArray(i) ? /* @__PURE__ */ j.jsx("span", {
			className: li.rowActions,
			children: i.map((e) => /* @__PURE__ */ j.jsx(mi, { ...e }, e.label))
		}) : /* @__PURE__ */ j.jsx(mi, { ...i })),
		a && /* @__PURE__ */ j.jsx("span", {
			className: li.choice,
			children: a
		})
	]
}), gi = {
	page: "_page_1sd5u_2",
	head: "_head_1sd5u_11",
	board: "_board_1sd5u_18",
	plugins: "_plugins_1sd5u_19",
	kpis: "_kpis_1sd5u_29",
	card: "_card_1sd5u_36",
	kpi: "_kpi_1sd5u_29",
	label: "_label_1sd5u_73",
	kpiLine: "_kpiLine_1sd5u_88",
	figure: "_figure_1sd5u_96",
	spark: "_spark_1sd5u_110",
	cardHead: "_cardHead_1sd5u_115",
	cardTitle: "_cardTitle_1sd5u_123",
	count: "_count_1sd5u_128",
	activity: "_activity_1sd5u_136",
	side: "_side_1sd5u_140",
	third: "_third_1sd5u_147",
	narrow: "_narrow_1sd5u_148",
	slot: "_slot_1sd5u_153",
	pluginCard: "_pluginCard_1sd5u_159",
	wide: "_wide_1sd5u_163",
	full: "_full_1sd5u_167",
	legend: "_legend_1sd5u_171",
	lineKey: "_lineKey_1sd5u_188",
	dashKey: "_dashKey_1sd5u_195",
	chart: "_chart_1sd5u_201",
	tick: "_tick_1sd5u_206",
	cursor: "_cursor_1sd5u_214",
	periods: "_periods_1sd5u_220",
	dates: "_dates_1sd5u_228"
}, 
// web/src/plugins/OverviewCard.tsx
_i = ({ title: e, count: t, aside: n, children: r }) => /* @__PURE__ */ j.jsxs("section", {
	className: `${gi.card} ${gi.pluginCard}`,
	"aria-label": e,
	children: [/* @__PURE__ */ j.jsxs("div", {
		className: gi.cardHead,
		children: [/* @__PURE__ */ j.jsxs("h2", {
			className: gi.cardTitle,
			children: [e, t !== void 0 && /* @__PURE__ */ j.jsx("span", {
				className: gi.count,
				children: t.toLocaleString()
			})]
		}), n]
	}), r]
}), vi = { copyright: "_copyright_1nuhb_2" }, 
// web/src/ui/Copyright.tsx
yi = ({ className: e = "" }) => {
	let { t } = f();
	return /* @__PURE__ */ j.jsxs("p", {
		className: `${vi.copyright} ${e}`,
		children: [
			"© ",
			(/* @__PURE__ */ new Date()).getFullYear(),
			" Hodi · ",
			t("common.licence")
		]
	});
}, bi = { actions: "_actions_1ddev_3" }, 
// web/src/ui/DialogActions.tsx
xi = ({ className: e = "", children: t }) => /* @__PURE__ */ j.jsx("div", {
	className: `${bi.actions} ${e}`,
	children: t
}), 
// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
Si = Math.min, Ci = Math.max, wi = Math.round, Ti = Math.floor, Ei = (e) => ({
	x: e,
	y: e
}), ea = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function ta(e, t, n) {
	return Ci(e, Si(t, n));
}
function na(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function ra(e) {
	return e.split("-")[0];
}
function ia(e) {
	return e.split("-")[1];
}
function aa(e) {
	return e === "x" ? "y" : "x";
}
function oa(e) {
	return e === "y" ? "height" : "width";
}
function sa(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function ca(e) {
	return aa(sa(e));
}
function la(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
function ua(e) {
	let t = ra(e);
	return ea[t] + e.slice(t.length);
}
function da(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function fa(e, t, n) {
	let { reference: r, floating: i } = e, a = sa(t), o = ca(t), s = oa(a), c = oa(o), l = ra(t), u = ia(t), d = r[c] / 2 - i[c] / 2;
	return {
		[a]: l === "top" || l === "left" ? r[a] - i[s] : r[a] + r[s],
		[o]: r[o] + r[c] / 2 - i[c] / 2 + (u ? d * (u === "end" ? 1 : -1) * (n && a === "y" ? -1 : 1) : 0)
	};
}
async function pa(e, t) {
	var n, r;
	t === void 0 && (t = {});
	let { x: i, y: a, platform: o, rects: s, elements: c, strategy: l } = e, { boundary: u = "clippingAncestors", rootBoundary: d = "viewport", elementContext: f = "floating", altBoundary: p = !1, padding: m = 0 } = na(t, e), h = typeof (r = m) == "number" ? {
		top: r,
		right: r,
		bottom: r,
		left: r
	} : (n = r, {
		top: n.top ?? 0,
		right: n.right ?? 0,
		bottom: n.bottom ?? 0,
		left: n.left ?? 0
	}), g = c[p ? f === "floating" ? "reference" : "floating" : f], _ = da(await o.getClippingRect({
		element: await (o.isElement == null ? void 0 : o.isElement(g)) ?? !0 ? g : g.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(c.floating)),
		boundary: u,
		rootBoundary: d,
		strategy: l
	})), v = f === "floating" ? {
		x: i,
		y: a,
		width: s.floating.width,
		height: s.floating.height
	} : s.reference, y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(c.floating)), b = da(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: c,
		rect: v,
		offsetParent: y,
		strategy: l
	}) : v), x = v.width ? b.width / v.width : 0, S = v.height ? b.height / v.height : 0, C = await (o.isElement == null ? void 0 : o.isElement(y)) && await (o.getScale == null ? void 0 : o.getScale(y)) || {
		x: x || S || 1,
		y: S || x || 1
	};
	return {
		top: (_.top - b.top + h.top) / C.y,
		bottom: (b.bottom - _.bottom + h.bottom) / C.y,
		left: (_.left - b.left + h.left) / C.x,
		right: (b.right - _.right + h.right) / C.x
	};
}
var ma = 50, ha = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: pa
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = fa(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < ma && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = fa(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, ga = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n, r, i;
			let { placement: a, middlewareData: o, rects: s, initialPlacement: c, platform: l, elements: u } = t, { mainAxis: d = !0, crossAxis: f = !0, fallbackPlacements: p, fallbackStrategy: m = "bestFit", fallbackAxisSideDirection: h = "none", flipAlignment: g = !0, ..._ } = na(e, t);
			if ((i = o.arrow) != null && i.alignmentOffset) return {};
			let v = ra(a), y = sa(c), b = ra(c) === c, x = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)), S = p || (b || !g ? [ua(c)] : (n = c, r = ua(n), [
				la(n),
				r,
				la(r)
			])), C = h !== "none";
			!p && C && S.push(...function(e, t, n, r) {
				let i = ia(e), a = function(e, t, n) {
					return sa(e) === "y" ? t === !!n ? ["right", "left"] : ["left", "right"] : t ? ["top", "bottom"] : ["bottom", "top"];
				}(e, n === "start", r);
				return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(la)))), a;
			}(c, g, h, x));
			let w = [c, ...S], ee = await l.detectOverflow(t, _), T = [], te = o.flip?.overflows || [];
			if (d && T.push(ee[v]), f) {
				let e = function(e, t, n) {
					n === void 0 && (n = !1);
					let r = ia(e), i = ca(e), a = oa(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
					return t.reference[a] > t.floating[a] && (o = ua(o)), [o, ua(o)];
				}(a, s, x);
				T.push(ee[e[0]], ee[e[1]]);
			}
			if (te = [...te, {
				placement: a,
				overflows: T
			}], !T.every((e) => e <= 0)) {
				let e = (o.flip?.index || 0) + 1, t = w[e];
				if (t && (f !== "alignment" || y === sa(t) || te.every((e) => sa(e.placement) !== y || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: te
					},
					reset: { placement: t }
				};
				let n = te.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (n || (m === "bestFit" ? n = te.filter((e) => {
					let t = sa(e.placement);
					return !C || t === y || t === "y";
				}).map((e) => [e.placement, e.overflows.reduce((e, t) => e + (t > 0 ? t : 0), 0)]).sort((e, t) => e[1] - t[1])[0]?.[0] : m === "initialPlacement" && (n = c)), a !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, _a = /*#__PURE__*/ new Set(["left", "top"]);
async function va(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = ra(n), s = ia(n), c = sa(n) === "y", l = _a.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = na(t, e), f, p = 0, m;
	return typeof d == "number" ? f = d : (f = d.mainAxis || 0, p = d.crossAxis || 0, m = d.alignmentAxis), s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var ya = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await va(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, ba = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = na(e, t), u = await a.detectOverflow(t, l), d = sa(i), f = aa(d), p = t[f], m = t[d], h = (e, t) => ta(t + u[e === "y" ? "top" : "left"], t, t - u[e === "y" ? "bottom" : "right"]);
			o && (p = h(f, p)), s && (m = h(d, m));
			let g = c.fn({
				...t,
				[f]: p,
				[d]: m
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[f]: o,
						[d]: s
					}
				}
			};
		}
	};
}, xa = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = na(e, t), c = await i.detectOverflow(t, s), l = ra(n), u = ia(n), d = sa(n) === "y", { width: f, height: p } = r.floating, m, h;
			d ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Si(p - c[m], g), y = Si(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * Ci(c.left, c.right) : S = p - 2 * Ci(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Sa() {
	return typeof window < "u";
}
function Ca(e) {
	return Ea(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function wa(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ta(e) {
	return ((Ea(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function Ea(e) {
	return Sa() ? e instanceof Node || e instanceof wa(e).Node : !1;
}
function eo(e) {
	return Sa() ? e instanceof Element || e instanceof wa(e).Element : !1;
}
function to(e) {
	return Sa() ? e instanceof HTMLElement || e instanceof wa(e).HTMLElement : !1;
}
function no(e) {
	return !Sa() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof wa(e).ShadowRoot;
}
function ro(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = ho(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function io(e) {
	return /^(table|td|th)$/.test(Ca(e));
}
var ao = [":popover-open", ":modal"];
function oo(e) {
	if (typeof e.matches != "function") return !1;
	for (let t = 0; t < ao.length;) try {
		if (e.matches(ao[t])) return !0;
		t++;
	} catch {
		ao.splice(t, 1);
	}
	return !1;
}
var so = /transform|translate|scale|rotate|perspective|filter/, co = /paint|layout|strict|content/, lo = (e) => !!e && e !== "none", uo;
function fo(e) {
	let t = eo(e) ? ho(e) : e;
	return lo(t.transform) || lo(t.translate) || lo(t.scale) || lo(t.rotate) || lo(t.perspective) || !po() && (lo(t.backdropFilter) || lo(t.filter)) || so.test(t.willChange || "") || co.test(t.contain || "");
}
function po() {
	return uo ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function mo(e) {
	return /^(html|body|#document)$/.test(Ca(e));
}
function ho(e) {
	return wa(e).getComputedStyle(e);
}
function go(e) {
	return eo(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function _o(e) {
	if (Ca(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || no(e) && e.host || Ta(e);
	return no(t) ? t.host : t;
}
function vo(e) {
	let t = _o(e);
	return mo(t) ? (e.ownerDocument || e).body || Ta(e) : to(t) && ro(t) ? t : vo(t);
}
function yo(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = vo(e), i = r === e.ownerDocument?.body || r === Ta(e), a = wa(r);
	if (i) {
		let e = bo(a);
		return t.concat(a, a.visualViewport || [], r && ro(r) ? r : [], e && n ? yo(e) : []);
	}
	return t.concat(r, yo(r, [], n));
}
function bo(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function xo(e) {
	let t = ho(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = to(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = wi(n) !== a || wi(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function So(e) {
	return eo(e) ? e : e.contextElement;
}
function Co(e) {
	let t = So(e);
	if (!to(t)) return Ei(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = xo(t), o = (a ? wi(n.width) : n.width) / r, s = (a ? wi(n.height) : n.height) / i;
	return {
		x: o && Number.isFinite(o) ? o : 1,
		y: s && Number.isFinite(s) ? s : 1
	};
}
var wo = /*#__PURE__*/ Ei(0);
function To(e) {
	let t = wa(e);
	return !po() || !t.visualViewport ? wo : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Eo(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = So(e), o = t && (!r || eo(r)) ? Co(r || e) : Ei(1), s = function(e, t, n) {
		return t === void 0 && (t = !1), !!n && t && n === wa(e);
	}(a, n, r) ? To(a) : Ei(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = wa(a), t = eo(r) ? wa(r) : r, n = e, i = bo(n);
		for (; i && t !== n;) {
			let e = Co(i), t = i.getBoundingClientRect(), r = ho(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = wa(i), i = bo(n);
		}
	}
	return da({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function es(e) {
	return e.currentCSSZoom || 1;
}
function ts(e, t) {
	return t === void 0 && (t = e.getBoundingClientRect()), t.left + e.scrollLeft;
}
function ns(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ts(e, n),
		y: n.top + t.scrollTop
	};
}
function rs(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = function(e, t, n) {
		n === void 0 && (n = "viewport");
		let r = n === "layoutViewport", i = wa(e), a = Ta(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
		if (o) {
			let e = !po() || t === "fixed";
			r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
		}
		let d = ts(a, a.getBoundingClientRect()), f = i.document.compatMode === "BackCompat" ? s - a.clientWidth : a.clientWidth - a.offsetWidth * es(a);
		if (d <= 0 && f > 0 && f / es(a.ownerDocument.body || a) <= 25) {
			let e = ho(a).scrollbarGutter;
			e && e !== "auto" && (s -= f);
		}
		return {
			width: s,
			height: c,
			x: l,
			y: u
		};
	}(e, n, t);
	else if (t === "document") r = function(e) {
		let t = go(e), n = e.ownerDocument.body || e, r = Ci(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Ci(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + ts(e), o = -t.scrollTop;
		return ho(n).direction === "rtl" && (a += Ci(e.clientWidth, n.clientWidth) - r), {
			width: r,
			height: i,
			x: a,
			y: o
		};
	}(Ta(e));
	else if (eo(t)) r = function(e, t) {
		let n = Eo(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Co(e);
		return {
			width: e.clientWidth * a.x,
			height: e.clientHeight * a.y,
			x: i * a.x,
			y: r * a.y
		};
	}(t, n);
	else {
		let n = To(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return da(r);
}
function is(e) {
	return ho(e).position === "static";
}
function as(e, t) {
	if (!to(e) || ho(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return Ta(e) === n && (n = n.ownerDocument.body), n;
}
function os(e, t) {
	let n = wa(e);
	if (oo(e)) return n;
	if (!to(e)) {
		let t = _o(e);
		for (; t && !mo(t);) {
			if (eo(t) && !is(t)) return t;
			t = _o(t);
		}
		return n;
	}
	let r = as(e, t);
	for (; r && io(r) && is(r);) r = as(r, t);
	return r && mo(r) && is(r) && !fo(r) ? n : r || function(e) {
		let t = _o(e);
		for (; to(t) && !mo(t);) {
			if (fo(t)) return t;
			if (oo(t)) return null;
			t = _o(t);
		}
		return null;
	}(e) || n;
}
var ss = {
	convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
		let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = Ta(r);
		if (r === o) return n;
		let s = {
			scrollLeft: 0,
			scrollTop: 0
		}, c = Ei(1), l = 0, u = 0, d = to(r);
		if ((d || !a) && ((Ca(r) !== "body" || ro(o)) && (s = go(r)), d)) {
			let e = Eo(r);
			c = Co(r), l = e.x + r.clientLeft * c.x, u = e.y + r.clientTop * c.y;
		}
		let f = !d && !a ? ns(o, s) : Ei(0);
		return !eo(r) && t && (c = Ei(es(t.floating))), {
			width: n.width * c.x,
			height: n.height * c.y,
			x: n.x * c.x - s.scrollLeft * (d ? c.x : 1) + l + f.x,
			y: n.y * c.y - s.scrollTop * (d ? c.y : 1) + u + f.y
		};
	},
	getDocumentElement: Ta,
	getClippingRect: function(e) {
		let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? oo(t) ? [] : function(e, t) {
			let n = t.get(e);
			if (n) return n;
			let r = yo(e, [], !1).filter((e) => eo(e) && !mo(e)), i = null, a = ho(e).position === "fixed", o = a ? _o(e) : e;
			for (; eo(o) && !mo(o);) {
				let e = ho(o), t = fo(o), n = i ? i.position : a ? "fixed" : "";
				if (!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, oo(o)) {
					let e = yo(o, [], !1);
					r = r.filter((t) => !e.includes(t));
					break;
				}
				o = _o(o);
			}
			return t.set(e, r), r;
		}(t, this._c) : [].concat(n), r], o = rs(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
		for (let e = 1; e < a.length; e++) {
			let n = rs(t, a[e], i);
			s = Ci(n.top, s), c = Si(n.right, c), l = Si(n.bottom, l), u = Ci(n.left, u);
		}
		return {
			width: c - u,
			height: l - s,
			x: u,
			y: s
		};
	},
	getOffsetParent: os,
	getElementRects: async function(e) {
		let t = this.getOffsetParent || os, n = await (0, this.getDimensions)(e.floating);
		return {
			reference: function(e, t, n, r) {
				let i = to(t), a = Ta(t), o = n === "fixed", s = Eo(e, !0, o, t), c = {
					scrollLeft: 0,
					scrollTop: 0
				}, l = 0, u = 0;
				if ((i || !o) && ((Ca(t) !== "body" || ro(a)) && (c = go(t)), i)) {
					let e = Eo(t, !0, o, t);
					l = e.x + t.clientLeft, u = e.y + t.clientTop;
				}
				i || (l = ts(a));
				let d = !i && !o ? ns(a, c) : Ei(0), f = eo(t) ? 1 : es(r);
				return {
					x: (s.left + c.scrollLeft - l - d.x) / f,
					y: (s.top + c.scrollTop - u - d.y) / f,
					width: s.width / f,
					height: s.height / f
				};
			}(e.reference, await t(e.floating), e.strategy, e.floating),
			floating: {
				x: 0,
				y: 0,
				width: n.width,
				height: n.height
			}
		};
	},
	getClientRects: function(e) {
		return e.getClientRects ? Array.from(e.getClientRects()) : [];
	},
	getDimensions: function(e) {
		let { width: t, height: n } = xo(e);
		return {
			width: t,
			height: n
		};
	},
	getScale: Co,
	isElement: eo,
	isRTL: function(e) {
		return ho(e).direction === "rtl";
	}
};
function cs(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ls(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = So(e), u = i || a ? [...l ? yo(l) : [], ...t ? yo(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? function(e, t, n) {
		let r = null, i, a = Ta(e);
		function o() {
			var e;
			clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
		}
		function s(n, c) {
			n === void 0 && (n = !1), c === void 0 && (c = 1), o();
			let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
			if (n || t(), !f || !p) return;
			let m = Ti(d), h = Ti(a.clientWidth - (u + f)), g = Ti(a.clientHeight - (d + p)), _ = Ti(u), v = {
				rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
				threshold: ta(0, c, 1) || 1
			}, y = !0;
			function b(t) {
				let n = t[0].intersectionRatio;
				if (!cs(l, e.getBoundingClientRect())) return s();
				if (n !== c) {
					if (!y) return s();
					n ? s(!1, n) : i = setTimeout(() => {
						s(!1, 1e-7);
					}, 1e3);
				}
				y = !1;
			}
			try {
				r = new IntersectionObserver(b, {
					...v,
					root: a.ownerDocument
				});
			} catch {
				r = new IntersectionObserver(b, v);
			}
			r.observe(e);
		}
		let c = wa(e), l = () => s(n);
		return c.addEventListener("resize", l), s(!0), () => {
			c.removeEventListener("resize", l), o();
		};
	}(l, n, a) : null, f = -1, p = null, m = -1, h = -1, g = !1;
	o && (p = new ResizeObserver((e) => {
		let r = !1, i = !1;
		e.forEach((e) => {
			let { target: n, contentRect: a } = e;
			if (n !== t) {
				r = !0, i = !0;
				return;
			}
			g && (g = !1, r = !0);
			let { width: o, height: s } = a;
			(o !== m || s !== h) && (r = !0), m = o, h = s;
		}), r && (p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		}), g = i), n());
	}), l && !c && p.observe(l), t && p.observe(t));
	let _, v = null, y = !1;
	function b() {
		let t = Eo(e);
		v && !cs(v, t) && n(), v = t, y || (_ = requestAnimationFrame(b));
	}
	return c && b(), n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && (y = !0, cancelAnimationFrame(_));
	};
}
var us = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...ss,
		...i.platform,
		_c: r
	};
	return ha(e, t, {
		...i,
		platform: a
	});
}, 
// node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
ds = typeof document < "u" ? A.useLayoutEffect : function() {};
function fs(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if ((n = e.length) !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!fs(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), (n = i.length) !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !fs(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function ps(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ms(e, t) {
	let n = ps(e);
	return Math.round(t * n) / n;
}
var hs = { ...A }.useInsertionEffect || ((e) => e());
function gs(e) {
	let t = A.useRef(e);
	return hs(() => {
		t.current = e;
	}), t;
}
var _s = (e) => (t, n) => ({
	...e(t),
	options: [t, n]
}), vs = /* #__PURE__ */ _s(ya), ys = /* #__PURE__ */ _s(ba), bs = /* #__PURE__ */ _s(ga), xs = /* #__PURE__ */ _s(xa), 
// web/src/lib/floating.ts
Ss = 8, Cs = 120, ws = (e, { placement: t = "bottom-start", stretch: n = !1, maxHeight: r, gap: i = 6, cross: a = 0, anchor: o } = {}) => {
	let { refs: s, floatingStyles: c, isPositioned: l } = function(e) {
		e === void 0 && (e = {});
		let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = A.useState({
			x: 0,
			y: 0,
			strategy: n,
			placement: t,
			middlewareData: {},
			isPositioned: !1
		}), [f, p] = A.useState(r);
		fs(f, r) || p(r);
		let [m, h] = A.useState(null), [g, _] = A.useState(null), v = A.useCallback((e) => {
			e !== S.current && (S.current = e, h(e));
		}, []), y = A.useCallback((e) => {
			e !== C.current && (C.current = e, _(e));
		}, []), b = a || m, x = o || g, S = A.useRef(null), C = A.useRef(null), w = A.useRef(u), ee = c != null, T = gs(c), te = gs({
			placement: t,
			strategy: n,
			middleware: f,
			...i && { platform: i },
			open: l
		}), ne = A.useCallback(() => {
			S.current && C.current && us(S.current, C.current, te.current).then((e) => {
				let t = {
					...e,
					isPositioned: te.current.open !== !1
				};
				re.current && !fs(w.current, t) && (w.current = t, ft.flushSync(() => {
					d(t);
				}));
			});
		}, [te]);
		ds(() => {
			l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d((e) => ({
				...e,
				isPositioned: !1
			})));
		}, [l]);
		let re = A.useRef(!1);
		ds(() => (re.current = !0, () => {
			re.current = !1;
		}), []);
		let ie = A.useRef(!1);
		ds(() => {
			if (b && (S.current = b), x && (C.current = x), b && x) {
				if (ie.current = !0, T.current) return T.current(b, x, ne);
				ne();
			}
		}, [
			b,
			x,
			ne,
			T,
			ee
		]), ds(() => {
			b && x && !ie.current && ne(), ie.current = !1;
		}, [
			b,
			x,
			ne,
			ee,
			t,
			n,
			f
		]);
		let ae = A.useMemo(() => ({
			reference: S,
			floating: C,
			setReference: v,
			setFloating: y
		}), [v, y]), oe = A.useMemo(() => ({
			reference: b,
			floating: x
		}), [b, x]), se = A.useMemo(() => {
			let e = {
				position: n,
				left: 0,
				top: 0
			};
			if (!oe.floating) return e;
			let t = ms(oe.floating, u.x), r = ms(oe.floating, u.y);
			return s ? {
				...e,
				transform: "translate(" + t + "px, " + r + "px)",
				...ps(oe.floating) >= 1.5 && { willChange: "transform" }
			} : {
				position: n,
				left: t,
				top: r
			};
		}, [
			n,
			s,
			oe.floating,
			u.x,
			u.y
		]);
		return A.useMemo(() => ({
			...u,
			update: ne,
			refs: ae,
			elements: oe,
			floatingStyles: se
		}), [
			u,
			ne,
			ae,
			oe,
			se
		]);
	}({
		open: e,
		placement: t,
		strategy: "fixed",
		transform: !1,
		whileElementsMounted: ls,
		middleware: [
			vs({
				mainAxis: i,
				crossAxis: a
			}),
			bs({ padding: Ss }),
			xs({
				padding: Ss,
				apply({ availableHeight: e, rects: t, elements: i }) {
					let a = window.innerHeight - 16, o = Math.min(a, Math.max(Cs, e));
					i.floating.style.maxHeight = `${r ? Math.min(r, o) : o}px`, n && (i.floating.style.width = `${t.reference.width}px`);
				}
			}),
			ys({
				padding: Ss,
				crossAxis: !0
			})
		]
	}), { setFloating: u, setReference: d } = s;
	return {
		attach: A.useCallback((e) => {
			if (u(e), !e) return;
			let t = e.parentElement;
			t && d(o ? o(t) : t), e.matches(":popover-open") || e.showPopover?.();
		}, [
			u,
			d,
			o
		]),
		style: {
			...c,
			visibility: l ? void 0 : "hidden"
		}
	};
}, 
// web/docs-demo/remove-scroll.tsx
Ts = ({ children: e, ref: t }) => A.cloneElement(e, { ref: t }), Es = () => {}, ec = {
	dialog: "_dialog_m14ky_6 _panel_14j7l_3",
	covered: "_covered_m14ky_35",
	stacked: "_stacked_m14ky_41",
	"card-in": "_card-in_m14ky_154",
	compact: "_compact_m14ky_69",
	wide: "_wide_m14ky_73",
	header: "_header_m14ky_78 _band_14j7l_14",
	lead: "_lead_m14ky_94",
	withBack: "_withBack_m14ky_102",
	title: "_title_m14ky_107 _title_14j7l_20",
	body: "_body_m14ky_116",
	intro: "_intro_m14ky_133 _intro_14j7l_29"
}, 
// web/src/ui/Dialog.tsx
tc = "input:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"hidden\"]):not([type=\"range\"]):not([type=\"file\"]):not(:disabled), textarea:not(:disabled)", nc = (e, t, n, r) => {
	A.useEffect(() => {
		let n = e.current;
		if (n) {
			if (t && !n.open) {
				n.showModal(), re();
				let e = _() ? n.querySelector(tc) : null;
				e ? e.focus() : n.focus();
			}
			!t && n.open && n.close();
		}
	}, [
		e,
		t,
		n
	]), A.useEffect(() => () => void 0, [n]), A.useEffect(() => {
		let n = e.current;
		t && !r && n?.open && !n.matches(":modal") && (n.removeAttribute("open"), n.showModal());
	});
}, rc = ({ open: e, onClose: t, size: n = "compact", title: r, onBack: i, labelledBy: a, describedBy: o, intro: s, className: c = "", children: l }) => {
	let { t: u } = f(), d = A.useRef(null), p = A.useId(), m = A.useId(), h = A.useId(), { covered: g, hasPrevious: _ } = {
		covered: !1,
		hasPrevious: !1
	}, v = T();
	return nc(d, e, h, g), /* @__PURE__ */ j.jsx(Ts, {
		enabled: e,
		ref: d,
		forwardProps: !0,
		allowPinchZoom: !0,
		removeScrollBar: !1,
		children: /* @__PURE__ */ j.jsxs("dialog", {
			className: `${ec.dialog} ${ec[n]} ${_ ? ec.stacked : ""} ${g ? ec.covered : ""} ${c}`,
			"aria-labelledby": r ? p : a,
			"aria-describedby": o ?? (s ? m : void 0),
			tabIndex: -1,
			onClose: (e) => {
				e.target === d.current && t();
			},
			onClick: (e) => e.target === d.current && void 0,
			children: [e && r && /* @__PURE__ */ j.jsxs("div", {
				className: `${ec.header} ${i || _ ? ec.withBack : ""}`,
				children: [/* @__PURE__ */ j.jsxs("span", {
					className: ec.lead,
					children: [(i || _) && /* @__PURE__ */ j.jsx(_r, {
						icon: gt,
						label: u("common.back"),
						size: v ? 44 : 34,
						onClick: i ?? (() => d.current?.close())
					}), /* @__PURE__ */ j.jsx("h2", {
						id: p,
						className: ec.title,
						children: r
					})]
				}), /* @__PURE__ */ j.jsx(_r, {
					icon: lr,
					label: u("common.close"),
					size: v ? 44 : 34,
					onClick: Es
				})]
			}), e && /* @__PURE__ */ j.jsxs("div", {
				className: ec.body,
				children: [s && /* @__PURE__ */ j.jsx("p", {
					id: m,
					className: ec.intro,
					children: di(s)
				}), l]
			})]
		})
	});
}, ic = {
	wrapper: "_wrapper_4yvgh_3",
	button: "_button_4yvgh_16",
	seen: "_seen_4yvgh_53",
	bubble: "_bubble_4yvgh_72",
	rise: "_rise_4yvgh_140",
	title: "_title_4yvgh_97",
	text: "_text_4yvgh_104",
	dialog: "_dialog_4yvgh_119"
}, 
// web/src/ui/HelpButton.tsx
ac = "hodi:help-seen", oc = () => {
	try {
		let e = JSON.parse(localStorage.getItem(ac) ?? "[]");
		return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
	} catch {
		return [];
	}
}, sc = (e) => {
	try {
		localStorage.setItem(ac, JSON.stringify([.../* @__PURE__ */ new Set([...oc(), e])]));
	} catch {}
}, cc = ({ id: e, title: t, layout: n, children: r }) => {
	let { t: i } = f(), [a, o] = A.useState(!1), [s, c] = A.useState(() => oc().includes(e)), l = A.useRef(null), u = A.useId(), { attach: d, style: p } = ws(a && n === "desktop", {
		gap: 10,
		cross: -12
	});
	return A.useEffect(() => {
		if (!a || n !== "desktop") return;
		let e = (e) => {
			(e instanceof KeyboardEvent ? e.key === "Escape" : !l.current?.contains(e.target)) && o(!1);
		};
		return document.addEventListener("pointerdown", e), document.addEventListener("keydown", e), () => {
			document.removeEventListener("pointerdown", e), document.removeEventListener("keydown", e);
		};
	}, [a, n]), /* @__PURE__ */ j.jsxs("span", {
		ref: l,
		className: ic.wrapper,
		"data-help": !0,
		children: [/* @__PURE__ */ j.jsx("button", {
			type: "button",
			className: `${ic.button} ${s ? ic.seen : ""}`,
			"aria-label": i("common.help", { title: t }),
			"aria-expanded": n === "desktop" ? a : void 0,
			"aria-controls": n === "desktop" && a ? u : void 0,
			onClick: () => {
				o(!a), s || (sc(e), c(!0));
			},
			children: /* @__PURE__ */ j.jsx(y, { "aria-hidden": "true" })
		}), n === "desktop" ? a && /* @__PURE__ */ j.jsxs("div", {
			ref: d,
			popover: "manual",
			style: p,
			id: u,
			className: ic.bubble,
			role: "dialog",
			"aria-label": t,
			children: [/* @__PURE__ */ j.jsx("strong", {
				className: ic.title,
				children: t
			}), /* @__PURE__ */ j.jsx("div", {
				className: ic.text,
				children: r
			})]
		}) : a && /* @__PURE__ */ j.jsxs(rc, {
			open: !0,
			onClose: () => o(!1),
			title: t,
			className: ic.dialog,
			children: [/* @__PURE__ */ j.jsx("div", {
				className: ic.text,
				children: r
			}), /* @__PURE__ */ j.jsx(xi, { children: /* @__PURE__ */ j.jsx(dr, {
				look: "primary",
				onClick: () => o(!1),
				children: i("common.gotIt")
			}) })]
		})]
	});
}, lc = {
	host: "_host_r9cdy_3",
	glows: "_glows_r9cdy_10",
	orbit: "_orbit_r9cdy_98"
}, 
// web/src/ui/PageGlows.tsx
uc = () => /* @__PURE__ */ j.jsxs("div", {
	className: lc.glows,
	"aria-hidden": "true",
	children: [
		/* @__PURE__ */ j.jsx("i", {}),
		/* @__PURE__ */ j.jsx("i", {}),
		/* @__PURE__ */ j.jsx("i", {}),
		/* @__PURE__ */ j.jsx("i", {}),
		/* @__PURE__ */ j.jsx("i", {})
	]
}), dc = {
	round: "_round_llzqd_1",
	corner: "_corner_llzqd_29"
}, 
// web/src/ui/LanguageRound.tsx
fc = () => {
	let e = w(), t = oe.find((t) => t !== e) ?? e;
	return /* @__PURE__ */ j.jsx("button", {
		type: "button",
		className: dc.round,
		lang: t,
		"aria-label": h[t],
		title: h[t],
		onClick: () => se(t),
		children: t.toUpperCase()
	});
}, pc = {
	page: "_page_b710t_3 _host_r9cdy_3",
	top: "_top_b710t_14",
	main: "_main_b710t_20",
	form: "_form_b710t_31 _panel_14j7l_3",
	header: "_header_b710t_50 _band_14j7l_14",
	stepper: "_stepper_b710t_65",
	bars: "_bars_b710t_71",
	done: "_done_b710t_84",
	count: "_count_b710t_88",
	titleRow: "_titleRow_b710t_96",
	title: "_title_b710t_96 _title_14j7l_20",
	intro: "_intro_b710t_117 _intro_14j7l_29",
	profileForm: "_profileForm_b710t_122",
	spacer: "_spacer_b710t_147",
	copyright: "_copyright_b710t_152",
	actions: "_actions_b710t_183",
	memberRow: "_memberRow_b710t_203",
	memberName: "_memberName_b710t_213",
	three: "_three_b710t_220"
}, 
// web/src/pages/SetupParts.tsx
mc = ({ children: e }) => /* @__PURE__ */ j.jsxs("div", {
	className: pc.page,
	children: [
		/* @__PURE__ */ j.jsx(uc, {}),
		/* @__PURE__ */ j.jsxs("div", {
			className: pc.top,
			children: [/* @__PURE__ */ j.jsx(ni, { size: 34 }), /* @__PURE__ */ j.jsx(fc, {})]
		}),
		/* @__PURE__ */ j.jsx("main", {
			className: pc.main,
			children: e
		}),
		/* @__PURE__ */ j.jsx("footer", { children: /* @__PURE__ */ j.jsx(yi, { className: pc.copyright }) })
	]
}), hc = ({ step: e = 0, total: t = 0, title: n, intro: r, help: i }) => {
	let a = v();
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [/* @__PURE__ */ j.jsxs("header", {
		className: pc.header,
		children: [e > 0 && t > 0 && /* @__PURE__ */ j.jsxs("div", {
			className: pc.stepper,
			children: [/* @__PURE__ */ j.jsx("div", {
				className: pc.bars,
				"aria-hidden": "true",
				children: Array.from({ length: t }, (t, n) => /* @__PURE__ */ j.jsx("span", { className: n < e ? pc.done : void 0 }, n))
			}), /* @__PURE__ */ j.jsxs("span", {
				className: pc.count,
				children: [
					e,
					" / ",
					t
				]
			})]
		}), /* @__PURE__ */ j.jsxs("div", {
			className: pc.titleRow,
			children: [/* @__PURE__ */ j.jsx("h1", {
				className: pc.title,
				children: n
			}), i && /* @__PURE__ */ j.jsx(cc, {
				id: i.id,
				title: i.title,
				layout: a ? "desktop" : "phone",
				children: i.body
			})]
		})]
	}), /* @__PURE__ */ j.jsx("p", {
		className: pc.intro,
		children: di(r)
	})] });
}, gc = ({ onBack: e, start: t, children: n }) => {
	let { t: r } = f(), i = t != null;
	return /* @__PURE__ */ j.jsxs(xi, {
		className: `${pc.actions} ${i ? pc.three : ""}`,
		children: [
			e && (i ? /* @__PURE__ */ j.jsx(_r, {
				icon: gt,
				label: r("common.back"),
				size: 44,
				onClick: e
			}) : /* @__PURE__ */ j.jsx(dr, {
				icon: gt,
				onClick: e,
				children: r("common.back")
			})),
			t,
			/* @__PURE__ */ j.jsx("span", { className: pc.spacer }),
			n
		]
	});
}, 
// web/src/plugins/StepPage.tsx
_c = ({ step: e, total: t, title: n, intro: r, onSubmit: i, onBack: a, start: o, actions: s, children: c }) => {
	let l = /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		/* @__PURE__ */ j.jsx(hc, {
			step: e,
			total: t,
			title: n,
			intro: r
		}),
		c,
		/* @__PURE__ */ j.jsx(gc, {
			onBack: a,
			start: o,
			children: s
		})
	] });
	return /* @__PURE__ */ j.jsx(mc, { children: i ? /* @__PURE__ */ j.jsx("form", {
		className: pc.form,
		onSubmit: (e) => {
			e.preventDefault(), i?.();
		},
		children: l
	}) : /* @__PURE__ */ j.jsx("div", {
		className: pc.form,
		children: l
	}) });
}, N = {
	page: "_page_9ukev_3",
	header: "_header_9ukev_12",
	content: "_content_9ukev_19",
	title: "_title_9ukev_27",
	grid: "_grid_9ukev_34",
	tile: "_tile_9ukev_42",
	avatar: "_avatar_9ukev_54",
	opening: "_opening_9ukev_90",
	pulse: "_pulse_9ukev_295",
	add: "_add_9ukev_100",
	round: "_round_9ukev_112",
	intro: "_intro_9ukev_128",
	name: "_name_9ukev_136",
	wideGrid: "_wideGrid_9ukev_148",
	wideTile: "_wideTile_9ukev_152",
	fullName: "_fullName_9ukev_156",
	error: "_error_9ukev_163",
	actions: "_actions_9ukev_170",
	formBox: "_formBox_9ukev_190",
	lock: "_lock_9ukev_201",
	pinBox: "_pinBox_9ukev_216",
	password: "_password_9ukev_226",
	unlockActions: "_unlockActions_9ukev_231",
	pill: "_pill_9ukev_238",
	primary: "_primary_9ukev_263",
	ways: "_ways_9ukev_282",
	single: "_single_9ukev_293"
}, vc = {
	status: "_status_f57mt_2",
	mark: "_mark_f57mt_12",
	info: "_info_f57mt_23",
	success: "_success_f57mt_31",
	error: "_error_f57mt_35"
}, 
// web/src/ui/StatusLine.tsx
yc = {
	info: b,
	success: Et,
	error: e
}, bc = ({ tone: e, children: t, className: n = "" }) => {
	let r = yc[e];
	return /* @__PURE__ */ j.jsxs("p", {
		className: `${vc.status} ${vc[e]} ${n}`,
		role: e === "error" ? "alert" : "status",
		children: [/* @__PURE__ */ j.jsx("span", {
			className: vc.mark,
			children: /* @__PURE__ */ j.jsx(r, {
				size: 16,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ j.jsx("span", { children: t })]
	});
}, 
// web/src/plugins/TilesPage.tsx
xc = ({ title: e, intro: t, tiles: n, opening: r = null, error: i, onBack: a, actions: o }) => {
	let { t: s } = f();
	return /* @__PURE__ */ j.jsxs("main", {
		className: N.page,
		children: [
			/* @__PURE__ */ j.jsx(oi, {
				logo: !0,
				className: N.header
			}),
			/* @__PURE__ */ j.jsxs("div", {
				className: N.content,
				children: [
					/* @__PURE__ */ j.jsx("h1", {
						className: N.title,
						children: e
					}),
					t && /* @__PURE__ */ j.jsx("p", {
						className: N.intro,
						children: di(t)
					}),
					/* @__PURE__ */ j.jsx("ul", {
						className: `${N.grid} ${N.wideGrid}`,
						"aria-busy": r !== null,
						children: n.map(({ key: e, label: t, icon: n, onClick: i }) => /* @__PURE__ */ j.jsx("li", { children: /* @__PURE__ */ j.jsxs("button", {
							type: "button",
							className: `${N.tile} ${N.wideTile}`,
							onClick: i,
							disabled: r !== null,
							children: [/* @__PURE__ */ j.jsx("span", {
								className: `${N.avatar} ${r === e ? N.opening : ""}`,
								children: /* @__PURE__ */ j.jsx("span", {
									className: N.round,
									"aria-hidden": "true",
									children: n ? /* @__PURE__ */ j.jsx(n, { size: 36 }) : t.trim().charAt(0).toUpperCase()
								})
							}), /* @__PURE__ */ j.jsx("span", {
								className: `${N.name} ${N.fullName}`,
								children: t
							})]
						}) }, e))
					}),
					i && /* @__PURE__ */ j.jsx(bc, {
						tone: "error",
						className: N.error,
						children: i
					}),
					(a || o) && /* @__PURE__ */ j.jsxs("div", {
						className: N.actions,
						children: [a && /* @__PURE__ */ j.jsx(dr, {
							icon: gt,
							onClick: a,
							children: s("common.back")
						}), o]
					})
				]
			}),
			/* @__PURE__ */ j.jsx(yi, {})
		]
	});
}, 
// web/src/plugins/SetupActions.tsx
Sc = A.createContext(null), Cc = ({ start: e, children: t }) => {
	let n = A.use(Sc);
	return /* @__PURE__ */ j.jsx(gc, {
		onBack: n ?? void 0,
		start: e,
		children: t
	});
}, 
// web/docs-demo/controls.ts
wc = (e, t) => ({
	fr: e,
	en: t
}), Tc = (e, t, n) => {
	let r = t.map((e) => typeof e == "string" ? [e, e] : e);
	return {
		kind: "seg",
		key: e,
		options: r,
		value: n ?? r[0][0]
	};
}, 
// web/docs-demo/kinds-fields.ts
Ec = {
	email: wc("Cette adresse e-mail ne semble pas valide.", "This e-mail address doesn’t look right."),
	password: wc("Ce mot de passe n’est pas le bon.", "That password is not the right one.")
};
Tc("icon", [
	"Mail",
	"Search",
	"Hand"
]), Tc("length", ["6", "8"]), Tc("state", [
	"idle",
	"wrong",
	"right"
]), Tc("align", ["start", "center"]);
var el = [
	["morning", wc("Matin", "Morning")],
	["noon", wc("Midi", "Noon")],
	["evening", wc("Soir", "Evening")]
], tl = (e) => el.map(([t, n]) => ({
	value: t,
	label: typeof n == "string" ? n : n[e]
}));
Tc("value", [...el.map(([e, t]) => [e, t])]);
var nl = [
	["cut", wc("Texte coupé", "Text cut off")],
	["images", wc("Images manquantes", "Missing pictures")],
	["ads", wc("Publicités", "Ads")],
	["language", wc("Mauvaise langue", "Wrong language")]
], 
// web/docs-demo/week-chart.tsx
rl = [
	12,
	18,
	9,
	22,
	16,
	27,
	24
], il = {
	fr: [
		"L",
		"M",
		"M",
		"J",
		"V",
		"S",
		"D"
	],
	en: [
		"M",
		"T",
		"W",
		"T",
		"F",
		"S",
		"S"
	]
}, al = ({ lang: e }) => /* @__PURE__ */ j.jsx("div", {
	className: "week-chart",
	role: "img",
	"aria-label": rl.join(", "),
	children: rl.map((t, n) => /* @__PURE__ */ j.jsxs("div", {
		className: `week-day${n === rl.length - 1 ? " today" : ""}`,
		children: [/* @__PURE__ */ j.jsx("span", {
			className: "week-bar",
			title: String(t)
		}), /* @__PURE__ */ j.jsx("span", {
			className: "week-label",
			children: il[e][n]
		})]
	}, n))
}), 
// web/docs-demo/draw-buttons.tsx
ol = () => {}, P = (e) => (t, n) => e === "en" ? n : t, sl = {
	Check: ae,
	Download: tn,
	Trash2: rr,
	Plus: En,
	Pencil: wn,
	Bookmark: St,
	Flag: un
}, cl = (e) => sl[e], F = (e, t) => String(e[t] ?? ""), ll = (e, t) => /* @__PURE__ */ j.jsx(hi, {
	label: t,
	value: P(e)("Salut", "Hi"),
	action: {
		label: P(e)("Changer", "Change"),
		icon: wn,
		onClick: ol
	}
}), ul = (e, t) => {
	let n = P(t);
	if (e.action === "one") return {
		label: n("Changer", "Change"),
		icon: wn,
		onClick: ol
	};
	if (e.action === "two") return [{
		label: n("Exporter", "Export"),
		icon: tn,
		onClick: ol
	}, {
		label: n("Vider", "Clear"),
		icon: rr,
		look: "danger",
		onClick: ol
	}];
}, dl = {
	button: (e) => /* @__PURE__ */ j.jsx(dr, {
		look: F(e, "look"),
		icon: cl(e.icon),
		compact: e.compact === !0,
		busy: e.busy === !0,
		wide: e.wide === !0,
		children: F(e, "label") || " "
	}),
	roundbutton: (e) => /* @__PURE__ */ j.jsx(_r, {
		icon: cl(e.icon) ?? wn,
		label: F(e, "label"),
		size: Number(e.size),
		variant: F(e, "variant"),
		filled: e.filled === !0
	}),
	aibutton: (e) => /* @__PURE__ */ j.jsx(dr, {
		look: "ai",
		icon: br,
		compact: e.compact === !0,
		wide: e.wide === !0,
		disabled: e.disabled === !0,
		children: F(e, "label") || " "
	}),
	readerbutton: (e, t, n) => {
		let r = cl(e.icon);
		return /* @__PURE__ */ j.jsx(Tr, {
			icon: r ? /* @__PURE__ */ j.jsx(r, { size: 12 }) : void 0,
			onClick: () => n?.("done", e.done !== !0),
			done: e.done === !0,
			children: F(e, "label") || " "
		});
	},
	sectionpage: (e, t) => /* @__PURE__ */ j.jsx(fi, {
		title: F(e, "title"),
		intro: F(e, "intro") || void 0,
		layout: F(e, "layout"),
		aside: e.aside === !0 ? /* @__PURE__ */ j.jsx(pr, {
			tone: "success",
			children: P(t)("Actif", "Active")
		}) : void 0,
		children: /* @__PURE__ */ j.jsx(pi, { children: ll(t, P(t)("Salutation", "Greeting")) })
	}),
	settingscard: (e, t) => /* @__PURE__ */ j.jsx(pi, {
		label: F(e, "label") || void 0,
		children: ll(t, P(t)("Texte", "Text"))
	}),
	settingrow: (e, t, n) => /* @__PURE__ */ j.jsx(pi, { children: /* @__PURE__ */ j.jsx(hi, {
		label: F(e, "label"),
		value: F(e, "value") || void 0,
		hint: F(e, "hint") || void 0,
		action: ul(e, t),
		choice: e.choice === !0 ? /* @__PURE__ */ j.jsx(yr, {
			label: "Moment",
			value: String(e.moment ?? "morning"),
			options: tl(t),
			onChange: (e) => n?.("moment", e)
		}) : void 0,
		children: e.toggle === !0 && /* @__PURE__ */ j.jsx(Cr, {
			checked: e.on !== !1,
			label: F(e, "label"),
			onChange: (e) => n?.("on", e)
		})
	}) }),
	morerow: (e, t) => /* @__PURE__ */ j.jsxs(pi, { children: [/* @__PURE__ */ j.jsx(hi, {
		label: "Anna",
		value: P(t)("Salut !", "Hi!")
	}), /* @__PURE__ */ j.jsx(hr, {
		label: F(e, "label"),
		onClick: ol
	})] }),
	overviewcard: (e, t) => /* @__PURE__ */ j.jsx(_i, {
		title: F(e, "title"),
		count: e.count === !0 ? 128 : void 0,
		aside: e.aside === !0 ? /* @__PURE__ */ j.jsx(pr, {
			tone: "success",
			children: P(t)("+12 cette semaine", "+12 this week")
		}) : void 0,
		children: e.chart === !0 && /* @__PURE__ */ j.jsx(al, { lang: t })
	}),
	steppage: (e, t, n) => {
		let r = P(t);
		return /* @__PURE__ */ j.jsxs(_c, {
			step: e.progress === !0 ? 2 : void 0,
			total: e.progress === !0 ? 3 : void 0,
			title: F(e, "title") || " ",
			intro: F(e, "intro"),
			onBack: e.back === !0 ? ol : void 0,
			start: e.later === !0 ? /* @__PURE__ */ j.jsx(dr, { children: r("Plus tard", "Later") }) : void 0,
			actions: /* @__PURE__ */ j.jsxs(dr, {
				look: "primary",
				children: [r("Continuer", "Continue"), /* @__PURE__ */ j.jsx(vt, {
					size: 16,
					"aria-hidden": "true"
				})]
			}),
			children: [e.body === "field" && /* @__PURE__ */ j.jsx(M, {
				icon: fn,
				"aria-label": r("Prénom", "First name"),
				placeholder: "Anna"
			}), e.body === "toggle" && /* @__PURE__ */ j.jsx(Cr, {
				checked: e.on !== !1,
				label: r("Saluer le matin", "Say hello in the morning"),
				onChange: (e) => n?.("on", e)
			})]
		});
	},
	tilespage: (e, t) => /* @__PURE__ */ j.jsx(xc, {
		title: F(e, "title"),
		intro: F(e, "intro") || void 0,
		tiles: [{
			key: "a",
			label: P(t)("Sport", "Sport"),
			icon: sr,
			onClick: ol
		}, {
			key: "b",
			label: P(t)("Cuisine", "Cooking"),
			onClick: ol
		}],
		opening: e.opening === !0 ? "a" : null,
		error: e.error === !0 ? P(t)("Ce thème ne s’ouvre pas.", "This topic does not open.") : null,
		onBack: e.back === !0 ? ol : void 0
	}),
	setupactions: (e, t) => /* @__PURE__ */ j.jsx(Cc, {
		start: e.later === !0 ? /* @__PURE__ */ j.jsx(dr, { children: P(t)("Plus tard", "Later") }) : void 0,
		children: /* @__PURE__ */ j.jsx(dr, {
			look: "primary",
			children: F(e, "label") || " "
		})
	})
}, fl = {
	row: "_row_5g1oe_4",
	check: "_check_5g1oe_18",
	on: "_on_5g1oe_31",
	label: "_label_5g1oe_37",
	underField: "_underField_5g1oe_48"
}, 
// web/src/ui/Checkbox.tsx
pl = ({ checked: e, onChange: t, children: n, disabled: r = !1, underField: i = !1 }) => /* @__PURE__ */ j.jsxs("button", {
	type: "button",
	role: "checkbox",
	"aria-checked": e,
	disabled: r,
	className: `${fl.row} ${i ? fl.underField : ""}`,
	onClick: () => t(!e),
	children: [/* @__PURE__ */ j.jsx("span", {
		className: `${fl.check} ${e ? fl.on : ""}`,
		"aria-hidden": "true",
		children: e && /* @__PURE__ */ j.jsx(ae, {
			size: 12,
			strokeWidth: 3
		})
	}), /* @__PURE__ */ j.jsx("span", {
		className: fl.label,
		children: n
	})]
}), 
// shared/word-match.ts
ml = (e) => e.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase(), hl = {
	wrap: "_wrap_o7rtx_1",
	field: "_field_o7rtx_6",
	tag: "_tag_o7rtx_40",
	options: "_options_o7rtx_68",
	open: "_open_o7rtx_145",
	option: "_option_o7rtx_68",
	optionIcon: "_optionIcon_o7rtx_128"
}, 
// web/src/ui/ChoiceField.tsx
gl = 300, _l = ({ choices: e, selected: t, onChange: n, max: r = 1e400 }) => {
	let [i, a] = A.useState(""), [o, s] = A.useState(!1), [c, l] = A.useState(0), u = A.useId(), d = t.length >= r, f = d ? [] : e.filter((e) => !t.includes(e.id) && ml(e.label).includes(ml(i.trim()))), p = o && f.length > 0, { attach: m, style: h } = ws(p, {
		stretch: !0,
		maxHeight: gl
	}), g = (e) => {
		n([...t, e]), a(""), l(0);
	};
	return {
		query: i,
		type: (e) => {
			a(e), l(0), s(!0);
		},
		setOpen: s,
		active: c,
		listId: u,
		full: d,
		offered: f,
		shown: p,
		attach: m,
		floatingStyle: h,
		pick: g,
		handleKey: (e) => {
			if (e.key === "ArrowDown" || e.key === "ArrowUp") {
				e.preventDefault(), s(!0);
				let t = e.key === "ArrowDown" ? 1 : -1;
				l((e) => f.length ? (e + t + f.length) % f.length : 0);
			} else if (e.key === "Enter") {
				e.preventDefault();
				let t = f[c] ?? f[0];
				p && t && g(t.id);
			} else e.key === "Escape" && p ? (e.preventDefault(), s(!1)) : e.key === "Backspace" && i === "" && t.length > 0 && n(t.slice(0, -1));
		}
	};
}, vl = ({ offered: e, active: t, listId: n, label: r, attach: i, style: a, pick: o }) => /* @__PURE__ */ j.jsx("ul", {
	ref: i,
	popover: "manual",
	style: a,
	id: n,
	role: "listbox",
	className: hl.options,
	"aria-label": r,
	children: e.map((e, r) => /* @__PURE__ */ j.jsxs("li", {
		id: `${n}-${e.id}`,
		role: "option",
		"aria-selected": r === t,
		className: hl.option,
		"data-topic": e.topic,
		onMouseDown: (e) => e.preventDefault(),
		onClick: () => o(e.id),
		children: [e.icon && /* @__PURE__ */ j.jsx("span", {
			className: hl.optionIcon,
			children: e.icon
		}), e.label]
	}, e.id))
}), yl = (e) => {
	let { choices: t, selected: n, onChange: r, label: i, placeholder: a, morePlaceholder: o, disabled: s = !1 } = e, { t: c } = f(), l = _l(e), { listId: u, shown: d, offered: p, active: m, attach: h, floatingStyle: g, pick: _ } = l, v = n.flatMap((e) => t.filter((t) => t.id === e));
	return /* @__PURE__ */ j.jsxs("div", {
		className: hl.wrap,
		children: [/* @__PURE__ */ j.jsxs("div", {
			className: hl.field,
			"aria-disabled": s || void 0,
			children: [v.map((e) => /* @__PURE__ */ j.jsxs("button", {
				type: "button",
				className: hl.tag,
				"data-topic": e.topic,
				disabled: s,
				"aria-label": c("choiceField.remove", { name: e.label }),
				onClick: () => r(n.filter((t) => t !== e.id)),
				children: [
					e.icon,
					e.label,
					/* @__PURE__ */ j.jsx(lr, {
						size: 12,
						"aria-hidden": "true"
					})
				]
			}, e.id)), !l.full && /* @__PURE__ */ j.jsx("input", {
				type: "text",
				role: "combobox",
				"aria-label": i,
				"aria-expanded": d,
				"aria-controls": u,
				"aria-autocomplete": "list",
				"aria-activedescendant": d ? `${u}-${p[m]?.id}` : void 0,
				value: l.query,
				placeholder: n.length ? o ?? a : a,
				disabled: s,
				onChange: (e) => l.type(e.target.value),
				onClick: () => l.setOpen(!0),
				onBlur: () => window.setTimeout(() => l.setOpen(!1), 150),
				onKeyDown: l.handleKey,
				autoComplete: "off",
				maxLength: 40
			})]
		}), d && /* @__PURE__ */ j.jsx(vl, {
			offered: p,
			active: m,
			listId: u,
			label: i,
			attach: h,
			style: g,
			pick: _
		})]
	});
}, bl = {
	wrap: "_wrap_1fmje_1",
	compact: "_compact_1fmje_19",
	state: "_state_1fmje_26",
	icon: "_icon_1fmje_34",
	danger: "_danger_1fmje_53",
	title: "_title_1fmje_57",
	text: "_text_1fmje_65",
	actions: "_actions_1fmje_72"
}, 
// web/src/ui/EmptyState.tsx
xl = ({ icon: e, title: t, children: n, actions: r, tone: i = "default", compact: a = !1 }) => /* @__PURE__ */ j.jsx("div", {
	className: `${bl.wrap} ${a ? bl.compact : ""}`,
	"data-empty-state": !0,
	children: /* @__PURE__ */ j.jsxs("div", {
		className: bl.state,
		role: i === "danger" ? "alert" : void 0,
		children: [
			/* @__PURE__ */ j.jsx("span", {
				className: `${bl.icon} ${bl[i]}`,
				"aria-hidden": "true",
				children: e
			}),
			/* @__PURE__ */ j.jsx("h2", {
				className: bl.title,
				children: t
			}),
			n && /* @__PURE__ */ j.jsx("p", {
				className: bl.text,
				children: n
			}),
			r && /* @__PURE__ */ j.jsx("div", {
				className: bl.actions,
				children: r
			})
		]
	})
}), Sl = {
	chip: "_chip_1v7ik_2",
	selected: "_selected_1v7ik_30"
}, 
// web/src/ui/FilterChip.tsx
Cl = ({ selected: e, onClick: t, href: n, count: r, icon: i, disabled: a = !1, children: o }) => {
	let s = `${Sl.chip} ${e ? Sl.selected : ""}`, c = /* @__PURE__ */ j.jsxs(j.Fragment, { children: [
		i && /* @__PURE__ */ j.jsx(i, {
			size: 14,
			"aria-hidden": "true"
		}),
		o,
		r !== void 0 && ` · ${r}`
	] });
	return n ? /* @__PURE__ */ j.jsx("a", {
		className: s,
		href: n,
		"aria-current": e ? "page" : void 0,
		children: c
	}) : /* @__PURE__ */ j.jsx("button", {
		type: "button",
		className: s,
		"aria-pressed": e,
		disabled: a,
		onClick: t,
		children: c
	});
}, wl = {
	notice: "_notice_1ajl1_3",
	info: "_info_1ajl1_15",
	warning: "_warning_1ajl1_23",
	error: "_error_1ajl1_31",
	success: "_success_1ajl1_39",
	linked: "_linked_1ajl1_47",
	cover: "_cover_1ajl1_56",
	main: "_main_1ajl1_62",
	side: "_side_1ajl1_66",
	mark: "_mark_1ajl1_71",
	title: "_title_1ajl1_91",
	text: "_text_1ajl1_100",
	roundAction: "_roundAction_1ajl1_129",
	wideAction: "_wideAction_1ajl1_147"
}, 
// web/src/ui/Notice.tsx
Tl = ({ title: e, icon: t, tone: n = "info", action: r, side: i, href: a, children: o }) => /* @__PURE__ */ j.jsxs("aside", {
	className: `${wl.notice} ${wl[n]} ${a ? wl.linked : ""}`,
	children: [
		a && /* @__PURE__ */ j.jsx("a", {
			className: wl.cover,
			href: a,
			target: "_blank",
			rel: "noopener noreferrer",
			tabIndex: -1,
			"aria-hidden": "true"
		}),
		/* @__PURE__ */ j.jsx("span", {
			className: wl.mark,
			"aria-hidden": "true",
			children: /* @__PURE__ */ j.jsx(t, { size: 20 })
		}),
		/* @__PURE__ */ j.jsxs("div", {
			className: wl.main,
			children: [/* @__PURE__ */ j.jsx("h3", {
				className: wl.title,
				children: e
			}), /* @__PURE__ */ j.jsx("div", {
				className: wl.text,
				children: o
			})]
		}),
		r && /* @__PURE__ */ j.jsxs("div", {
			className: wl.side,
			children: [/* @__PURE__ */ j.jsx(dr, {
				className: wl.wideAction,
				icon: r.icon,
				onClick: r.onClick,
				href: r.href,
				children: r.label
			}), /* @__PURE__ */ j.jsx(_r, {
				className: wl.roundAction,
				icon: r.icon,
				label: r.label,
				size: 38,
				onClick: r.onClick,
				href: r.href
			})]
		}),
		i && /* @__PURE__ */ j.jsx("div", {
			className: wl.side,
			children: i
		})
	]
}), I = {
	field: "_field_1uck6_1",
	invalid: "_invalid_1uck6_19",
	input: "_input_1uck6_26",
	eye: "_eye_1uck6_60"
}, 
// web/src/ui/PasswordField.tsx
L = ({ icon: e = vn, invalid: t = !1, lead: n, className: r = "", ...i }) => {
	let { t: a } = f(), [o, s] = A.useState(!1);
	return /* @__PURE__ */ j.jsxs("div", {
		className: `${I.field} ${t ? I.invalid : ""} ${r}`,
		"data-field": !0,
		children: [
			n ?? /* @__PURE__ */ j.jsx(e, {
				size: 16,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ j.jsx("input", {
				className: I.input,
				type: o ? "text" : "password",
				maxLength: 256,
				"aria-invalid": t,
				...i
			}),
			/* @__PURE__ */ j.jsx("button", {
				type: "button",
				className: I.eye,
				onClick: () => s(!o),
				"aria-label": a(o ? "password.hide" : "password.show"),
				"aria-pressed": o,
				children: o ? /* @__PURE__ */ j.jsx(on, {
					size: 16,
					"aria-hidden": "true"
				}) : /* @__PURE__ */ j.jsx(cn, {
					size: 16,
					"aria-hidden": "true"
				})
			})
		]
	});
};
navigator.onLine;
// web/src/plugins/registry.ts
var R = ({ plugins: e, web: t }, n) => e.filter((e) => e.enabled && !e.error).flatMap((e) => {
	let r = t.get(e.id)?.[n];
	return r == null ? [] : [{
		id: e.id,
		value: r
	}];
}), El = {
	ready: !1,
	plugins: [],
	web: /* @__PURE__ */ new Map()
}, eu = /* @__PURE__ */ new Set(), tu = (e) => (eu.add(e), () => eu.delete(e));
r.plugins.loadTimeout;
// web/src/api/http.ts
var nu = class extends Error {
	status;
	code;
	retryAfterSeconds;
	refusal;
	constructor(e, t, n, r = null) {
		super(`Request failed with status ${e}${t ? ` (${t})` : ""}`), this.status = e, this.code = t, this.retryAfterSeconds = n, this.refusal = r;
	}
}, ru = {
	preferences: "hodi:preferences",
	saved: "hodi:saved",
	read: "hodi:read",
	readings: "hodi:reading-stats"
};
r.app.userStateRefreshAfter, r.myData.readMax;
var iu = (e) => {
	try {
		let t = localStorage.getItem(e);
		return t === null ? void 0 : JSON.parse(t);
	} catch {}
}, au = (e) => Array.isArray(e) ? e : [];
(() => {
	let e = iu(ru.preferences), t = au(iu(ru.saved)), n = au(iu(ru.read)).filter((e) => typeof e == "string"), r = au(iu(ru.readings));
	return e === void 0 && t.length === 0 && n.length === 0 && r.length === 0 ? null : {
		revision: 0,
		preferences: typeof e == "object" && e ? e : null,
		saved: t.filter((e) => typeof e?.item?.id == "string"),
		read: [...n].reverse(),
		readings: r.map((e) => ({
			...e,
			topicId: e.topicId ?? null
		}))
	};
})(), iu("hodi:user-state"), iu("hodi:user-outbox"), r.ai.questionMaxLength, r.profiles.nameMaxLength;
// web/src/api/setup.ts
var ou = r.passwords.minLength;
r.young.dailyMinutesMin, r.young.dailyMinutesMax, r.young.dailyMinutesStep, r.young.explainPerDayMax, r.young.pendingRequests;
// web/src/lib/password-strength.ts
var su = (e) => [
	d("password.levels.tooShort"),
	d("password.levels.weak"),
	d("password.levels.fair"),
	d("password.levels.strong"),
	d("password.levels.excellent")
][e] ?? "", cu = null, lu = null, uu = {
	straightRow: "keyboard",
	keyPattern: "keyboard",
	simpleRepeat: "repeat",
	extendedRepeat: "repeat",
	sequences: "repeat",
	recentYears: "dates",
	dates: "dates",
	topTen: "common",
	topHundred: "common",
	common: "common",
	similarToCommon: "common",
	pwned: "common",
	wordByItself: "word",
	namesByThemselves: "word",
	commonNames: "word",
	userInputs: "word"
}, du = (e, t) => {
	let n = e ? uu[e] : void 0;
	return n ? d(`password.tips.${n}`) : d("password.another", { level: t });
}, fu = (e) => {
	if (e.length < ou) {
		let t = ou - e.length;
		return {
			score: 0,
			label: su(0),
			hint: e.length === 0 ? d("password.minimum", { count: ou }) : d("password.missing", { count: t })
		};
	}
	if (!cu) return {
		score: 1,
		label: su(1),
		hint: d("password.another", { level: su(2) })
	};
	let { score: t, feedback: n } = cu.check(e), r = Math.max(1, t);
	return {
		score: r,
		label: su(r),
		hint: r === 4 ? null : du(n.warning, su(r + 1))
	};
}, pu = (e) => {
	let [t, n] = A.useState(cu !== null);
	return A.useEffect(() => {
		t || (lu ??= Promise.all([
			import("./play-DQ0ZKWeC.js"),
			import("./play-CHByi1oY.js"),
			import("./play-0BKNFfUv.js"),
			import("./play-Db2gQN4k.js")
		]).then(([{ ZxcvbnFactory: e }, t, n, r]) => {
			cu = new e({
				dictionary: {
					...t.dictionary,
					...n.dictionary,
					...r.dictionary
				},
				graphs: t.adjacencyGraphs
			});
		})).then(() => n(!0));
	}, [t]), fu(e);
}, mu = {
	ring: "_ring_tbgm5_3",
	weak: "_weak_tbgm5_12",
	fair: "_fair_tbgm5_16",
	strong: "_strong_tbgm5_20",
	track: "_track_tbgm5_24",
	arc: "_arc_tbgm5_32",
	hint: "_hint_tbgm5_44",
	level: "_level_tbgm5_57"
}, 
// web/src/ui/PasswordGauge.tsx
hu = [
	"weak",
	"weak",
	"fair",
	"strong",
	"strong"
], gu = 10, _u = 2 * Math.PI * gu, vu = ({ password: e }) => {
	let { t } = f(), { score: n, label: r } = pu(e), i = n === 0 ? Math.min(1, e.length / ou) / 4 : n / 4;
	return /* @__PURE__ */ j.jsx("span", {
		className: `${mu.ring} ${e ? mu[hu[n]] : ""}`,
		role: "meter",
		"aria-label": t("password.gauge"),
		"aria-valuemin": 0,
		"aria-valuemax": 4,
		"aria-valuenow": n,
		"aria-valuetext": r,
		title: e ? r : void 0,
		children: /* @__PURE__ */ j.jsxs("svg", {
			width: "16",
			height: "16",
			viewBox: "0 0 24 24",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ j.jsx("circle", {
				className: mu.track,
				cx: "12",
				cy: "12",
				r: gu
			}), /* @__PURE__ */ j.jsx("circle", {
				className: mu.arc,
				cx: "12",
				cy: "12",
				r: gu,
				strokeDasharray: _u,
				strokeDashoffset: _u * (1 - i)
			})]
		})
	});
}, yu = ({ password: e }) => {
	let { score: t, label: n, hint: r } = pu(e);
	return !e || t >= 3 ? null : /* @__PURE__ */ j.jsxs("p", {
		className: `${mu.hint} ${mu[hu[t]]}`,
		children: [/* @__PURE__ */ j.jsx("span", {
			className: mu.level,
			children: n
		}), r && ` · ${r}`]
	});
}, bu = {
	field: "_field_174ep_3",
	start: "_start_174ep_11",
	label: "_label_174ep_15",
	boxes: "_boxes_174ep_23",
	group: "_group_174ep_34",
	dash: "_dash_174ep_41",
	input: "_input_174ep_50",
	box: "_box_174ep_23",
	filled: "_filled_174ep_86",
	shown: "_shown_174ep_95",
	wrong: "_wrong_174ep_106",
	next: "_next_174ep_111",
	caret: "_caret_174ep_179",
	shake: "_shake_174ep_179",
	right: "_right_174ep_139"
}, 
// web/src/ui/PinField.tsx
xu = ({ from: e, to: t, value: n, length: r, masked: i }) => /* @__PURE__ */ j.jsx("span", {
	className: bu.group,
	children: Array.from({ length: t - e }, (t, a) => {
		let o = e + a;
		return /* @__PURE__ */ j.jsx("span", {
			className: `${bu.box} ${o < n.length ? bu.filled : ""} ${o === Math.min(n.length, r - 1) ? bu.next : ""}`,
			"aria-hidden": "true",
			children: i ? null : n[o]
		}, o);
	})
}), Su = ({ label: e, labelHidden: t = !1, value: n, onChange: r, onComplete: i, state: a = "idle", disabled: o = !1, align: s = "center", autoFocus: c, length: l, masked: u = !0, characters: d }) => {
	let f = A.useRef(null);
	A.useEffect(() => {
		!o && c && f.current?.focus();
	}, [o, c]);
	let p = Math.ceil(l / 2);
	return /* @__PURE__ */ j.jsxs("label", {
		className: `${bu.field} ${bu[a]} ${s === "start" ? bu.start : ""} ${u ? "" : bu.shown}`,
		children: [/* @__PURE__ */ j.jsx("span", {
			className: t ? "visually-hidden" : bu.label,
			children: e
		}), /* @__PURE__ */ j.jsxs("span", {
			className: bu.boxes,
			children: [
				/* @__PURE__ */ j.jsx("input", {
					ref: f,
					className: bu.input,
					type: "text",
					inputMode: d ? "text" : "numeric",
					pattern: d ? void 0 : "[0-9]*",
					autoCapitalize: d ? "characters" : "off",
					maxLength: d ? void 0 : l,
					autoComplete: "off",
					autoCorrect: "off",
					spellCheck: !1,
					"data-1p-ignore": "",
					"data-lpignore": "true",
					"data-bwignore": "",
					"data-form-type": "other",
					autoFocus: c,
					disabled: o,
					"aria-invalid": a === "wrong" || void 0,
					value: n,
					onChange: (e) => {
						let t = e.target.value, n = (d ? (t.toUpperCase().match(d) ?? []).join("") : t.replace(/\D/g, "")).slice(0, l);
						r(n), n.length === l && i?.(n);
					},
					onSelect: (e) => {
						let t = e.currentTarget.value.length;
						e.currentTarget.setSelectionRange(t, t);
					}
				}),
				/* @__PURE__ */ j.jsx(xu, {
					from: 0,
					to: p,
					value: n,
					length: l,
					masked: u
				}),
				/* @__PURE__ */ j.jsx("span", {
					className: bu.dash,
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ j.jsx(xu, {
					from: p,
					to: l,
					value: n,
					length: l,
					masked: u
				})
			]
		})]
	});
}, Cu = {
	avatar: "_avatar_1fhyd_1",
	size18: "_size18_1fhyd_27",
	size20: "_size20_1fhyd_34",
	size22: "_size22_1fhyd_41",
	size26: "_size26_1fhyd_49",
	size44: "_size44_1fhyd_57"
}, wu = /* @__PURE__ */ new Set(), Tu = ({ sourceId: e, sourceName: t, size: n = 18 }) => {
	let [r, i] = A.useState(() => !e || wu.has(e));
	return /* @__PURE__ */ j.jsx("span", {
		className: `${Cu.avatar} ${Cu[`size${n}`]}`,
		"aria-hidden": "true",
		children: r ? t.replace(/^the\s+/i, "").split(/[\s_-]+/).filter((e) => /[\p{L}\p{N}]/u.test(e)).slice(0, 2).map((e) => [...e][0]).join("").toUpperCase() : /* @__PURE__ */ j.jsx("img", {
			src: ((e) => `/api/sources/${encodeURIComponent(e)}/icon`)(e),
			alt: "",
			width: n,
			height: n,
			loading: "lazy",
			decoding: "async",
			onError: () => {
				wu.add(e), i(!0);
			}
		})
	});
}, 
// web/src/lib/typed-number.ts
Eu = (e, t, n) => {
	let r = e.replace(/\D/g, "");
	return r ? Math.min(n, Math.max(t, Number(r))) : null;
}, ed = {
	stepper: "_stepper_zjisd_2",
	value: "_value_zjisd_15",
	input: "_input_zjisd_24"
}, 
// web/src/ui/StepperInput.tsx
td = ({ label: e, value: t, min: n, max: r, onChange: i }) => {
	let [a, o] = A.useState(null), s = a ?? String(t), c = (e) => {
		let t = ((e, t) => e.replace(/\D/g, "").slice(0, String(t).length))(e, r);
		o(t);
		let a = Eu(t, n, r);
		a !== null && String(a) === t && i(a);
	}, l = () => {
		let e = Eu(s, n, r) ?? t;
		o(null), e !== t && i(e);
	};
	return /* @__PURE__ */ j.jsx("input", {
		className: `${ed.value} ${ed.input}`,
		"aria-label": e,
		inputMode: "numeric",
		value: s,
		onFocus: (e) => {
			o(String(t)), e.currentTarget.select();
		},
		onChange: (e) => c(e.target.value),
		onBlur: l,
		onKeyDown: (e) => {
			if (e.key !== "Enter") return;
			let t = Eu(s, n, r);
			(t === null || String(t) !== s) && (e.preventDefault(), l());
		}
	});
}, 
// web/src/ui/Stepper.tsx
nd = 400, rd = 150, id = 4, ad = ({ label: e, lessLabel: t, moreLabel: n, value: r, min: i, max: a, step: o, fastSteps: s = [], children: c, editable: l = !1, onChange: u }) => {
	let d = A.useRef(r);
	A.useEffect(() => {
		d.current = r;
	}, [r]);
	let f = A.useRef({ count: 0 }), p = A.useRef(void 0), m = () => {
		window.clearTimeout(p.current), window.clearInterval(p.current), p.current = void 0;
	};
	A.useEffect(() => m, []);
	let h = (e, t = !1) => {
		f.current = { count: t ? f.current.count + 1 : 1 };
		let n = [o, ...s], r = n[Math.min(n.length - 1, Math.floor((f.current.count - 1) / id))] ?? o, c = d.current, l = e > 0 ? (Math.floor(c / r) + 1) * r : (Math.ceil(c / r) - 1) * r, p = Math.min(a, Math.max(i, l));
		return d.current = p, u(p), p > i && p < a;
	}, g = (e, t) => {
		e.button === 0 && (m(), h(t) && (p.current = window.setTimeout(() => {
			p.current = window.setInterval(() => {
				h(t, !0) || m();
			}, rd);
		}, nd)));
	}, _ = (e, t) => {
		e.detail === 0 && h(t);
	}, v = (e) => /* @__PURE__ */ j.jsx(_r, {
		icon: e > 0 ? En : Sn,
		label: e > 0 ? n : t,
		size: 34,
		disabled: e > 0 ? r >= a : r <= i,
		onPointerDown: (t) => g(t, e),
		onPointerUp: () => m(),
		onPointerLeave: () => m(),
		onPointerCancel: () => m(),
		onClick: (t) => _(t, e),
		onContextMenu: (e) => e.preventDefault()
	});
	return /* @__PURE__ */ j.jsxs("div", {
		className: ed.stepper,
		role: "group",
		"aria-label": e,
		children: [
			v(-1),
			l ? /* @__PURE__ */ j.jsx(td, {
				label: e,
				value: r,
				min: i,
				max: a,
				onChange: u
			}) : /* @__PURE__ */ j.jsx("output", {
				className: ed.value,
				"aria-live": "polite",
				children: c
			}),
			v(1)
		]
	});
}, 
// web/src/plugins/PluginSlot.tsx
od = class extends A.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	componentDidCatch(e) {
		console.error(`Plugin ${this.props.id} failed:`, e);
	}
	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}, sd = ({ id: e, component: t, props: n, fallback: r = null }) => /* @__PURE__ */ j.jsx(mt.Provider, {
	value: e,
	children: /* @__PURE__ */ j.jsx(od, {
		id: e,
		fallback: r,
		children: /* @__PURE__ */ j.jsx(t, { ...n })
	})
}), 
// web/src/plugins/Slots.tsx
cd = /^(?:\/(?!\/)|#|https:\/\/)/, ld = ({ id: e, consent: t }) => {
	let { text: n, links: r } = typeof t == "string" ? {
		text: t,
		links: {}
	} : t, i = Object.fromEntries(Object.entries(r).map(([e, t]) => [e, cd.test(t) ? /* @__PURE__ */ j.jsx("a", {
		href: t,
		target: "_blank",
		rel: "noreferrer",
		onClick: (e) => e.stopPropagation()
	}) : /* @__PURE__ */ j.jsx("span", {})]));
	return /* @__PURE__ */ j.jsxs(j.Fragment, { children: [" ", /* @__PURE__ */ j.jsx(dt, {
		ns: ((e) => `plugin.${e}`)(e),
		i18nKey: n,
		components: i
	})] });
}, ud = () => /* @__PURE__ */ j.jsx(j.Fragment, { children: R(A.useSyncExternalStore(tu, () => El), "ageConsent").map(({ id: e, value: t }) => /* @__PURE__ */ j.jsx(sd, {
	id: e,
	component: ld,
	props: {
		id: e,
		consent: t
	}
}, e)) }), 
// web/src/plugins/AgeCheckbox.tsx
dd = ({ checked: e, onChange: t }) => {
	let { t: n } = f();
	return /* @__PURE__ */ j.jsxs(pl, {
		checked: e,
		onChange: t,
		underField: !0,
		children: [n("join.age"), /* @__PURE__ */ j.jsx(ud, {})]
	});
}, fd = {
	field: "_field_ccak1_3",
	fieldLabel: "_fieldLabel_ccak1_9",
	fieldRow: "_fieldRow_ccak1_17",
	keyField: "_keyField_ccak1_29",
	keyWhere: "_keyWhere_ccak1_35",
	keysLink: "_keysLink_ccak1_41",
	form: "_form_ccak1_56"
}, 
// web/docs-demo/draw-fields.tsx
pd = {
	Mail: bn,
	Search: tr,
	Hand: fn
}, z = (e, t) => String(e[t] ?? ""), md = {
	textfield: (e, t, n) => /* @__PURE__ */ j.jsxs("div", {
		className: fd.field,
		children: [/* @__PURE__ */ j.jsx(M, {
			icon: pd[z(e, "icon")] ?? bn,
			"aria-label": z(e, "label"),
			placeholder: z(e, "placeholder"),
			value: String(e.email ?? (e.clear === !0 ? P(t)("bonjour", "hello") : "")),
			onChange: (e) => n?.("email", e.target.value),
			onClear: e.clear === !0 ? () => n?.("email", "") : void 0,
			"aria-invalid": e.invalid === !0
		}), e.invalid === !0 && /* @__PURE__ */ j.jsx(bc, {
			tone: "error",
			children: Ec.email[t]
		})]
	}),
	passwordfield: (e, t, n) => /* @__PURE__ */ j.jsxs("div", {
		className: fd.field,
		children: [/* @__PURE__ */ j.jsx(L, {
			"aria-label": z(e, "label"),
			value: z(e, "password"),
			onChange: (e) => n?.("password", e.target.value),
			invalid: e.invalid === !0,
			lead: e.ring === !0 ? /* @__PURE__ */ j.jsx(vu, { password: z(e, "password") }) : void 0
		}), e.invalid === !0 ? /* @__PURE__ */ j.jsx(bc, {
			tone: "error",
			children: Ec.password[t]
		}) : /* @__PURE__ */ j.jsx(yu, { password: z(e, "password") })]
	}),
	pinfield: (e, t, n) => /* @__PURE__ */ j.jsx(Su, {
		label: z(e, "label"),
		value: String(e.code ?? "482"),
		onChange: (e) => n?.("code", e),
		length: Number(e.length),
		state: z(e, "state"),
		align: z(e, "align"),
		masked: e.masked === !0,
		disabled: e.disabled === !0
	}),
	toggle: (e, t, n) => /* @__PURE__ */ j.jsx(Cr, {
		checked: e.checked === !0,
		label: z(e, "label"),
		onChange: (e) => n?.("checked", e),
		disabled: e.disabled === !0
	}),
	checkbox: (e, t, n) => {
		let r = /* @__PURE__ */ j.jsx(pl, {
			checked: e.checked === !0,
			onChange: (e) => n?.("checked", e),
			disabled: e.disabled === !0,
			underField: e.under === !0,
			children: z(e, "label")
		});
		return e.under === !0 ? /* @__PURE__ */ j.jsxs("div", {
			className: fd.field,
			children: [/* @__PURE__ */ j.jsx(M, {
				icon: bn,
				"aria-label": "E-mail",
				placeholder: P(t)("toi@exemple.be", "you@example.com")
			}), r]
		}) : r;
	},
	choicefield: (e, t, n) => /* @__PURE__ */ j.jsx(yl, {
		choices: ((e) => nl.map(([t, n]) => ({
			id: t,
			label: typeof n == "string" ? n : n[e]
		})))(t),
		selected: String(e.picked ?? "cut").split(",").filter(Boolean),
		onChange: (e) => n?.("picked", e.join(",")),
		label: z(e, "label"),
		placeholder: z(e, "placeholder"),
		morePlaceholder: z(e, "more") || void 0,
		disabled: e.disabled === !0
	}),
	agecheckbox: (e, t, n) => /* @__PURE__ */ j.jsx(dd, {
		checked: e.checked === !0,
		onChange: (e) => n?.("checked", e)
	}),
	segmented: (e, t, n) => /* @__PURE__ */ j.jsx(yr, {
		label: z(e, "label"),
		value: z(e, "value"),
		options: tl(t),
		onChange: (e) => n?.("value", e),
		wide: e.wide === !0
	}),
	stepper: (e, t, n) => {
		let r = Number(e.count ?? 7);
		return /* @__PURE__ */ j.jsx(ad, {
			label: z(e, "label"),
			lessLabel: P(t)("Un jour de moins", "One day fewer"),
			moreLabel: P(t)("Un jour de plus", "One day more"),
			value: r,
			min: 1,
			max: 365,
			step: 1,
			fastSteps: [7, 30],
			editable: e.editable === !0,
			onChange: (e) => n?.("count", String(e)),
			children: P(t)(`${r} jours`, `${r} days`)
		});
	},
	statusline: (e) => /* @__PURE__ */ j.jsx(bc, {
		tone: z(e, "tone"),
		children: z(e, "message")
	}),
	notice: (e, t) => /* @__PURE__ */ j.jsx(Tl, {
		title: z(e, "title"),
		icon: b,
		tone: z(e, "tone"),
		action: e.action === !0 ? {
			label: P(t)("Voir", "See"),
			icon: rn,
			onClick: ol
		} : void 0,
		children: z(e, "body")
	}),
	emptystate: (e, t) => /* @__PURE__ */ j.jsx(xl, {
		icon: /* @__PURE__ */ j.jsx(mn, { size: 28 }),
		title: z(e, "title"),
		tone: z(e, "tone"),
		compact: e.compact === !0,
		actions: e.actions === !0 ? /* @__PURE__ */ j.jsx(dr, { children: P(t)("Ajouter", "Add") }) : void 0,
		children: z(e, "body") || void 0
	}),
	chip: (e) => /* @__PURE__ */ j.jsx(pr, {
		tone: e.tone === "none" ? void 0 : z(e, "tone"),
		size: z(e, "size"),
		children: z(e, "label") || " "
	}),
	filterchip: (e, t, n) => /* @__PURE__ */ j.jsx(Cl, {
		selected: e.selected === !0,
		count: e.count === !0 ? 12 : void 0,
		icon: e.icon === !0 ? bt : void 0,
		disabled: e.disabled === !0,
		onClick: () => n?.("selected", e.selected !== !0),
		children: z(e, "label") || " "
	}),
	sourceavatar: (e) => /* @__PURE__ */ j.jsx(Tu, {
		sourceId: "",
		sourceName: z(e, "name") || " ",
		size: Number(e.size)
	})
}, 
// web/docs-demo/confirm.ts
hd = null, gd = /* @__PURE__ */ new Set(), _d = (e) => (gd.add(e), () => gd.delete(e)), vd = (e) => {
	hd = e, gd.forEach((e) => e());
}, yd = () => {}, 
// web/src/lib/two-factor.ts
bd = !1, xd = /* @__PURE__ */ new Set(), Sd = () => bd, Cd = (e) => (xd.add(e), () => xd.delete(e)), wd = {
	message: "_message_10olp_3",
	form: "_form_10olp_14"
}, Td = {
	fields: "_fields_1u0ni_2",
	field: "_field_1u0ni_2",
	label: "_label_1u0ni_15"
}, 
// web/src/ui/ProofFields.tsx
Ed = (e) => {
	let { askPassword: t, askCode: n, error: r, password: i, code: a, onPassword: o, onCode: s, focusCode: c = !t } = e, { t: l } = f();
	return /* @__PURE__ */ j.jsxs("div", {
		className: Td.fields,
		children: [t && /* @__PURE__ */ j.jsxs("label", {
			className: Td.field,
			children: [/* @__PURE__ */ j.jsx("span", {
				className: Td.label,
				children: l("confirm.proof.password")
			}), /* @__PURE__ */ j.jsx(L, {
				"aria-label": l("confirm.proof.password"),
				autoComplete: "current-password",
				autoFocus: !c,
				required: !0,
				invalid: r === "wrongPassword",
				value: i,
				onChange: (e) => o(e.target.value)
			})]
		}), n && /* @__PURE__ */ j.jsx(Su, {
			label: l("confirm.proof.code"),
			length: 6,
			masked: !1,
			align: "start",
			autoFocus: c,
			state: r === "wrongCode" ? "wrong" : "idle",
			value: a,
			onChange: s
		})]
	});
}, ef = {
	status: "_status_fyx6o_2",
	mark: "_mark_fyx6o_16",
	text: "_text_fyx6o_24",
	error: "_error_fyx6o_29",
	success: "_success_fyx6o_35",
	warning: "_warning_fyx6o_41",
	info: "_info_fyx6o_47"
}, 
// web/src/ui/FormStatus.tsx
tf = {
	info: b,
	success: Et,
	warning: ar,
	error: e
}, nf = ({ tone: e, children: t, className: n = "" }) => {
	let r = tf[e];
	return /* @__PURE__ */ j.jsxs("div", {
		className: `${ef.status} ${ef[e]} ${n}`,
		role: e === "error" ? "alert" : "status",
		children: [/* @__PURE__ */ j.jsx("span", {
			className: ef.mark,
			children: /* @__PURE__ */ j.jsx(r, {
				size: 18,
				"aria-hidden": "true"
			})
		}), /* @__PURE__ */ j.jsx("span", {
			className: ef.text,
			children: t
		})]
	});
}, 
// web/src/ui/ConfirmDialog.tsx
rf = () => {
	let e = A.useSyncExternalStore(_d, () => hd);
	return /* @__PURE__ */ j.jsx(rc, {
		open: e !== null,
		onClose: yd,
		title: e?.title,
		describedBy: "confirm-message",
		children: e && /* @__PURE__ */ j.jsx(of, { confirmation: e }, e.title)
	});
}, af = /* @__PURE__ */ new Map([["invalid_password", "wrongPassword"], ["invalid_code", "wrongCode"]]), of = ({ confirmation: e }) => {
	let { t } = f(), [n, r] = A.useState(""), [i, a] = A.useState(""), [o, s] = A.useState(!1), [c, l] = A.useState(null), { proof: u } = e, d = A.useSyncExternalStore(Cd, Sd), p = u !== void 0 && u.noPassword !== !0 && u.codeOnly !== !0, m = u !== void 0 && (d || u.codeOnly === !0), h = async (t) => {
		if (t.preventDefault(), !u) e.onConfirm({
			password: "",
			code: ""
		});
		else {
			s(!0), l(null);
			try {
				await e.onConfirm({
					password: n,
					code: i
				});
			} catch (e) {
				let t = e instanceof nu ? e.code : null;
				l(af.get(t) ?? "failed"), s(!1);
			}
		}
	};
	return /* @__PURE__ */ j.jsxs("form", {
		className: wd.form,
		onSubmit: (e) => void h(e),
		children: [
			/* @__PURE__ */ j.jsx("p", {
				id: "confirm-message",
				className: wd.message,
				children: di(e.message)
			}),
			u && /* @__PURE__ */ j.jsx(Ed, {
				askPassword: p,
				askCode: m,
				error: c,
				password: n,
				code: i,
				onPassword: r,
				onCode: (e) => {
					a(e), c === "wrongCode" && l(null);
				}
			}),
			c && /* @__PURE__ */ j.jsx(nf, {
				tone: "error",
				children: t(`confirm.proof.${c}`)
			}),
			/* @__PURE__ */ j.jsxs(xi, { children: [/* @__PURE__ */ j.jsx(dr, {
				type: "button",
				onClick: yd,
				children: t("common.cancel")
			}), /* @__PURE__ */ j.jsx(dr, {
				type: "submit",
				look: e.look ?? "danger",
				busy: o,
				disabled: p && !n || m && i.length !== 6,
				children: e.label
			})] })
		]
	});
}, 
// web/src/ui/Toaster.tsx
sf = A.lazy(t), cf = () => ne() && /* @__PURE__ */ j.jsx(A.Suspense, { children: /* @__PURE__ */ j.jsx(sf, {}) }), 
// web/docs-demo/draw-modals.tsx
lf = (e, t) => String(e[t] ?? ""), uf = {
	dialog: (e, t) => {
		let n = P(t);
		return /* @__PURE__ */ j.jsxs(rc, {
			open: !0,
			onClose: ol,
			size: lf(e, "size"),
			title: lf(e, "title") || void 0,
			intro: lf(e, "intro") || void 0,
			onBack: e.back === !0 ? ol : void 0,
			children: [/* @__PURE__ */ j.jsx(M, {
				icon: fn,
				"aria-label": n("Salutation", "Greeting"),
				placeholder: n("Coucou", "Hey")
			}), /* @__PURE__ */ j.jsxs(xi, { children: [/* @__PURE__ */ j.jsx(dr, { children: n("Annuler", "Cancel") }), /* @__PURE__ */ j.jsx(dr, {
				look: "primary",
				children: n("Enregistrer", "Save")
			})] })]
		});
	},
	asktoconfirm: () => /* @__PURE__ */ j.jsx(rf, {}),
	toasts: () => /* @__PURE__ */ j.jsx(cf, {})
}, df = {
	asktoconfirm: (e) => vd({
		title: lf(e, "title"),
		message: lf(e, "message"),
		label: lf(e, "label") || " ",
		look: lf(e, "look"),
		onConfirm: ol
	}),
	toasts: (e) => {
		g().then(({ toast: t }) => {
			for (let e of [
				"success",
				"error",
				"info"
			]) {
				let n = t[e];
				"kept" in n || (t[e] = Object.assign((...[e, t]) => n(e, {
					...t,
					id: "demo",
					duration: 1e400
				}), { kept: !0 }));
			}
			e.error === !0 ? x(lf(e, "message")) : e.saved === !0 ? m() : te(lf(e, "message"));
		});
	}
}, 
// web/docs-demo/draw.tsx
ff = {
	...dl,
	...md,
	...uf
}, 
// web/docs-demo/play.tsx
pf = (e) => e.getRootNode() instanceof ShadowRoot, { showModal: mf } = HTMLDialogElement.prototype;
HTMLDialogElement.prototype.showModal = function() {
	pf(this) ? this.setAttribute("open", "") : mf.call(this);
};
var { showPopover: hf } = HTMLElement.prototype;
HTMLElement.prototype.showPopover = function() {
	pf(this) ? this.removeAttribute("popover") : hf.call(this);
};
var gf = /* @__PURE__ */ new WeakMap(), _f = (e) => a.language === e ? Promise.resolve() : new Promise((t) => {
	let n = (r) => {
		r === e && (a.off("languageChanged", n), t());
	};
	a.on("languageChanged", n);
});
window.HodiPlay = {
	draw: (e, t, n, r, i) => {
		se(r);
		let a = gf.get(t);
		a || gf.set(t, a = pt.createRoot(t));
		let o = a;
		ft.flushSync(() => o.render(/* @__PURE__ */ j.jsx(mt.Provider, {
			value: "hello-world",
			children: ff[e]?.(n, r, i)
		})));
		let s = df[e];
		s && _f(r).then(() => ft.flushSync(() => s(n, r)));
	},
	ready: (e) => (se(e), _f(e))
};

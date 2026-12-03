var cg = Object.defineProperty;
var sg = (h, n, s) => n in h ? cg(h, n, { enumerable: !0, configurable: !0, writable: !0, value: s }) : h[n] = s;
var ha = (h, n, s) => sg(h, typeof n != "symbol" ? n + "" : n, s);
function fg(h) {
  return h && h.__esModule && Object.prototype.hasOwnProperty.call(h, "default") ? h.default : h;
}
var yo = { exports: {} }, ct = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U1;
function rg() {
  if (U1) return ct;
  U1 = 1;
  var h = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), f = Symbol.for("react.profiler"), r = Symbol.for("react.consumer"), m = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), z = Symbol.for("react.view_transition"), x = Symbol.iterator;
  function N(T) {
    return T === null || typeof T != "object" ? null : (T = x && T[x] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var b = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, B = Object.assign, G = {};
  function Q(T, q, at) {
    this.props = T, this.context = q, this.refs = G, this.updater = at || b;
  }
  Q.prototype.isReactComponent = {}, Q.prototype.setState = function(T, q) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, q, "setState");
  }, Q.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function X() {
  }
  X.prototype = Q.prototype;
  function K(T, q, at) {
    this.props = T, this.context = q, this.refs = G, this.updater = at || b;
  }
  var L = K.prototype = new X();
  L.constructor = K, B(L, Q.prototype), L.isPureReactComponent = !0;
  var k = Array.isArray;
  function U() {
  }
  var j = { H: null, A: null, T: null, S: null }, V = Object.prototype.hasOwnProperty;
  function I(T, q, at) {
    var lt = at.ref;
    return {
      $$typeof: h,
      type: T,
      key: q,
      ref: lt !== void 0 ? lt : null,
      props: at
    };
  }
  function mt(T, q) {
    return I(T.type, q, T.props);
  }
  function ft(T) {
    return typeof T == "object" && T !== null && T.$$typeof === h;
  }
  function ht(T) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(at) {
      return q[at];
    });
  }
  var Tt = /\/+/g;
  function st(T, q) {
    return typeof T == "object" && T !== null && T.key != null ? ht("" + T.key) : q.toString(36);
  }
  function Y(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(U, U) : (T.status = "pending", T.then(
          function(q) {
            T.status === "pending" && (T.status = "fulfilled", T.value = q);
          },
          function(q) {
            T.status === "pending" && (T.status = "rejected", T.reason = q);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function Z(T, q, at, lt, At) {
    var xt = typeof T;
    (xt === "undefined" || xt === "boolean") && (T = null);
    var Ot = !1;
    if (T === null) Ot = !0;
    else
      switch (xt) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case h:
            case n:
              Ot = !0;
              break;
            case y:
              return Ot = T._init, Z(
                Ot(T._payload),
                q,
                at,
                lt,
                At
              );
          }
      }
    if (Ot)
      return At = At(T), Ot = lt === "" ? "." + st(T, 0) : lt, k(At) ? (at = "", Ot != null && (at = Ot.replace(Tt, "$&/") + "/"), Z(At, q, at, "", function(qa) {
        return qa;
      })) : At != null && (ft(At) && (At = mt(
        At,
        at + (At.key == null || T && T.key === At.key ? "" : ("" + At.key).replace(
          Tt,
          "$&/"
        ) + "/") + Ot
      )), q.push(At)), 1;
    Ot = 0;
    var P = lt === "" ? "." : lt + ":";
    if (k(T))
      for (var ut = 0; ut < T.length; ut++)
        lt = T[ut], xt = P + st(lt, ut), Ot += Z(
          lt,
          q,
          at,
          xt,
          At
        );
    else if (ut = N(T), typeof ut == "function")
      for (T = ut.call(T), ut = 0; !(lt = T.next()).done; )
        lt = lt.value, xt = P + st(lt, ut++), Ot += Z(
          lt,
          q,
          at,
          xt,
          At
        );
    else if (xt === "object") {
      if (typeof T.then == "function")
        return Z(
          Y(T),
          q,
          at,
          lt,
          At
        );
      throw q = String(T), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function F(T, q, at) {
    if (T == null) return T;
    var lt = [], At = 0;
    return Z(T, lt, "", "", function(xt) {
      return q.call(at, xt, At++);
    }), lt;
  }
  function et(T) {
    if (T._status === -1) {
      var q = T._result, at = q();
      at.then(
        function(lt) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = lt, at.status === void 0 && (at.status = "fulfilled", at.value = lt));
        },
        function(lt) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = lt, at.status === void 0 && (at.status = "rejected", at.reason = lt));
        }
      ), T._status === -1 && (T._status = 0, T._result = at);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var nt = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function bt(T) {
    var q = j.T, at = {};
    at.types = q !== null ? q.types : null, j.T = at;
    try {
      var lt = T(), At = j.S;
      At !== null && At(at, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(U, nt);
    } catch (xt) {
      nt(xt);
    } finally {
      q !== null && at.types !== null && (q.types = at.types), j.T = q;
    }
  }
  function Yt(T) {
    var q = j.T;
    if (q !== null) {
      var at = q.types;
      at === null ? q.types = [T] : at.indexOf(T) === -1 && at.push(T);
    } else bt(Yt.bind(null, T));
  }
  var _t = {
    map: F,
    forEach: function(T, q, at) {
      F(
        T,
        function() {
          q.apply(this, arguments);
        },
        at
      );
    },
    count: function(T) {
      var q = 0;
      return F(T, function() {
        q++;
      }), q;
    },
    toArray: function(T) {
      return F(T, function(q) {
        return q;
      }) || [];
    },
    only: function(T) {
      if (!ft(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return ct.Activity = v, ct.Children = _t, ct.Component = Q, ct.Fragment = s, ct.Profiler = f, ct.PureComponent = K, ct.StrictMode = c, ct.Suspense = p, ct.ViewTransition = z, ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, ct.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return j.H.useMemoCache(T);
    }
  }, ct.addTransitionType = Yt, ct.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, ct.cacheSignal = function() {
    return null;
  }, ct.cloneElement = function(T, q, at) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var lt = B({}, T.props), At = T.key;
    if (q != null)
      for (xt in q.key !== void 0 && (At = "" + q.key), q)
        !V.call(q, xt) || xt === "key" || xt === "__self" || xt === "__source" || xt === "ref" && q.ref === void 0 || (lt[xt] = q[xt]);
    var xt = arguments.length - 2;
    if (xt === 1) lt.children = at;
    else if (1 < xt) {
      for (var Ot = Array(xt), P = 0; P < xt; P++)
        Ot[P] = arguments[P + 2];
      lt.children = Ot;
    }
    return I(T.type, At, lt);
  }, ct.createContext = function(T) {
    return T = {
      $$typeof: m,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: r,
      _context: T
    }, T;
  }, ct.createElement = function(T, q, at) {
    var lt, At = {}, xt = null;
    if (q != null)
      for (lt in q.key !== void 0 && (xt = "" + q.key), q)
        V.call(q, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (At[lt] = q[lt]);
    var Ot = arguments.length - 2;
    if (Ot === 1) At.children = at;
    else if (1 < Ot) {
      for (var P = Array(Ot), ut = 0; ut < Ot; ut++)
        P[ut] = arguments[ut + 2];
      At.children = P;
    }
    if (T && T.defaultProps)
      for (lt in Ot = T.defaultProps, Ot)
        At[lt] === void 0 && (At[lt] = Ot[lt]);
    return I(T, xt, At);
  }, ct.createRef = function() {
    return { current: null };
  }, ct.forwardRef = function(T) {
    return { $$typeof: d, render: T };
  }, ct.isValidElement = ft, ct.lazy = function(T) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: T },
      _init: et
    };
  }, ct.memo = function(T, q) {
    return {
      $$typeof: g,
      type: T,
      compare: q === void 0 ? null : q
    };
  }, ct.startTransition = bt, ct.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, ct.use = function(T) {
    return j.H.use(T);
  }, ct.useActionState = function(T, q, at) {
    return j.H.useActionState(T, q, at);
  }, ct.useCallback = function(T, q) {
    return j.H.useCallback(T, q);
  }, ct.useContext = function(T) {
    return j.H.useContext(T);
  }, ct.useDebugValue = function() {
  }, ct.useDeferredValue = function(T, q) {
    return j.H.useDeferredValue(T, q);
  }, ct.useEffect = function(T, q) {
    return j.H.useEffect(T, q);
  }, ct.useEffectEvent = function(T) {
    return j.H.useEffectEvent(T);
  }, ct.useId = function() {
    return j.H.useId();
  }, ct.useImperativeHandle = function(T, q, at) {
    return j.H.useImperativeHandle(T, q, at);
  }, ct.useInsertionEffect = function(T, q) {
    return j.H.useInsertionEffect(T, q);
  }, ct.useLayoutEffect = function(T, q) {
    return j.H.useLayoutEffect(T, q);
  }, ct.useMemo = function(T, q) {
    return j.H.useMemo(T, q);
  }, ct.useOptimistic = function(T, q) {
    return j.H.useOptimistic(T, q);
  }, ct.useReducer = function(T, q, at) {
    return j.H.useReducer(T, q, at);
  }, ct.useRef = function(T) {
    return j.H.useRef(T);
  }, ct.useState = function(T) {
    return j.H.useState(T);
  }, ct.useSyncExternalStore = function(T, q, at) {
    return j.H.useSyncExternalStore(
      T,
      q,
      at
    );
  }, ct.useTransition = function() {
    return j.H.useTransition();
  }, ct.version = "19.3.1", ct;
}
var w1;
function Ko() {
  return w1 || (w1 = 1, yo.exports = rg()), yo.exports;
}
var le = Ko();
const og = /* @__PURE__ */ fg(le);
var go = { exports: {} }, Su = {}, vo = { exports: {} }, So = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var H1;
function mg() {
  return H1 || (H1 = 1, (function(h) {
    function n(Y, Z) {
      var F = Y.length;
      Y.push(Z);
      t: for (; 0 < F; ) {
        var et = F - 1 >>> 1, nt = Y[et];
        if (0 < f(nt, Z))
          Y[et] = Z, Y[F] = nt, F = et;
        else break t;
      }
    }
    function s(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function c(Y) {
      if (Y.length === 0) return null;
      var Z = Y[0], F = Y.pop();
      if (F !== Z) {
        Y[0] = F;
        t: for (var et = 0, nt = Y.length, bt = nt >>> 1; et < bt; ) {
          var Yt = 2 * (et + 1) - 1, _t = Y[Yt], T = Yt + 1, q = Y[T];
          if (0 > f(_t, F))
            T < nt && 0 > f(q, _t) ? (Y[et] = q, Y[T] = F, et = T) : (Y[et] = _t, Y[Yt] = F, et = Yt);
          else if (T < nt && 0 > f(q, F))
            Y[et] = q, Y[T] = F, et = T;
          else break t;
        }
      }
      return Z;
    }
    function f(Y, Z) {
      var F = Y.sortIndex - Z.sortIndex;
      return F !== 0 ? F : Y.id - Z.id;
    }
    if (h.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var r = performance;
      h.unstable_now = function() {
        return r.now();
      };
    } else {
      var m = Date, d = m.now();
      h.unstable_now = function() {
        return m.now() - d;
      };
    }
    var p = [], g = [], y = 1, v = null, z = 3, x = !1, N = !1, b = !1, B = !1, G = typeof setTimeout == "function" ? setTimeout : null, Q = typeof clearTimeout == "function" ? clearTimeout : null, X = typeof setImmediate < "u" ? setImmediate : null;
    function K(Y) {
      for (var Z = s(g); Z !== null; ) {
        if (Z.callback === null) c(g);
        else if (Z.startTime <= Y)
          c(g), Z.sortIndex = Z.expirationTime, n(p, Z);
        else break;
        Z = s(g);
      }
    }
    function L(Y) {
      if (b = !1, K(Y), !N)
        if (s(p) !== null)
          N = !0, k || (k = !0, ft());
        else {
          var Z = s(g);
          Z !== null && st(L, Z.startTime - Y);
        }
    }
    var k = !1, U = -1, j = 5, V = -1;
    function I() {
      return B ? !0 : !(h.unstable_now() - V < j);
    }
    function mt() {
      if (B = !1, k) {
        var Y = h.unstable_now();
        V = Y;
        var Z = !0;
        try {
          t: {
            N = !1, b && (b = !1, Q(U), U = -1), x = !0;
            var F = z;
            try {
              e: {
                for (K(Y), v = s(p); v !== null && !(v.expirationTime > Y && I()); ) {
                  var et = v.callback;
                  if (typeof et == "function") {
                    v.callback = null, z = v.priorityLevel;
                    var nt = et(
                      v.expirationTime <= Y
                    );
                    if (Y = h.unstable_now(), typeof nt == "function") {
                      v.callback = nt, K(Y), Z = !0;
                      break e;
                    }
                    v === s(p) && c(p), K(Y);
                  } else c(p);
                  v = s(p);
                }
                if (v !== null) Z = !0;
                else {
                  var bt = s(g);
                  bt !== null && st(
                    L,
                    bt.startTime - Y
                  ), Z = !1;
                }
              }
              break t;
            } finally {
              v = null, z = F, x = !1;
            }
            Z = void 0;
          }
        } finally {
          Z ? ft() : k = !1;
        }
      }
    }
    var ft;
    if (typeof X == "function")
      ft = function() {
        X(mt);
      };
    else if (typeof MessageChannel < "u") {
      var ht = new MessageChannel(), Tt = ht.port2;
      ht.port1.onmessage = mt, ft = function() {
        Tt.postMessage(null);
      };
    } else
      ft = function() {
        G(mt, 0);
      };
    function st(Y, Z) {
      U = G(function() {
        Y(h.unstable_now());
      }, Z);
    }
    h.unstable_IdlePriority = 5, h.unstable_ImmediatePriority = 1, h.unstable_LowPriority = 4, h.unstable_NormalPriority = 3, h.unstable_Profiling = null, h.unstable_UserBlockingPriority = 2, h.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, h.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, h.unstable_getCurrentPriorityLevel = function() {
      return z;
    }, h.unstable_next = function(Y) {
      switch (z) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = z;
      }
      var F = z;
      z = Z;
      try {
        return Y();
      } finally {
        z = F;
      }
    }, h.unstable_requestPaint = function() {
      B = !0;
    }, h.unstable_runWithPriority = function(Y, Z) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var F = z;
      z = Y;
      try {
        return Z();
      } finally {
        z = F;
      }
    }, h.unstable_scheduleCallback = function(Y, Z, F) {
      var et = h.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? et + F : et) : F = et, Y) {
        case 1:
          var nt = -1;
          break;
        case 2:
          nt = 250;
          break;
        case 5:
          nt = 1073741823;
          break;
        case 4:
          nt = 1e4;
          break;
        default:
          nt = 5e3;
      }
      return nt = F + nt, Y = {
        id: y++,
        callback: Z,
        priorityLevel: Y,
        startTime: F,
        expirationTime: nt,
        sortIndex: -1
      }, F > et ? (Y.sortIndex = F, n(g, Y), s(p) === null && Y === s(g) && (b ? (Q(U), U = -1) : b = !0, st(L, F - et))) : (Y.sortIndex = nt, n(p, Y), N || x || (N = !0, k || (k = !0, ft()))), Y;
    }, h.unstable_shouldYield = I, h.unstable_wrapCallback = function(Y) {
      var Z = z;
      return function() {
        var F = z;
        z = Z;
        try {
          return Y.apply(this, arguments);
        } finally {
          z = F;
        }
      };
    };
  })(So)), So;
}
var Q1;
function dg() {
  return Q1 || (Q1 = 1, vo.exports = mg()), vo.exports;
}
var To = { exports: {} }, ve = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Y1;
function hg() {
  if (Y1) return ve;
  Y1 = 1;
  var h = Ko();
  function n(y) {
    var v = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var z = 2; z < arguments.length; z++)
        v += "&args[]=" + encodeURIComponent(arguments[z]);
    }
    return "Minified React error #" + y + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var c = {
    d: {
      f: s,
      r: function() {
        throw Error(n(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, f = Symbol.for("react.portal"), r = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function d(y, v, z) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: x == null ? null : x === m ? m : "" + x,
      children: y,
      containerInfo: v,
      implementation: z
    };
  }
  var p = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, v) {
    if (y === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return ve.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, ve.browser = function(y) {
    return { $$typeof: r, _reason: y };
  }, ve.createPortal = function(y, v) {
    var z = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(n(299));
    return d(y, v, null, z);
  }, ve.flushSync = function(y) {
    var v = p.T, z = c.p;
    try {
      if (p.T = null, c.p = 2, y) return y();
    } finally {
      p.T = v, c.p = z, c.d.f();
    }
  }, ve.preconnect = function(y, v) {
    typeof y == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, c.d.C(y, v));
  }, ve.prefetchDNS = function(y) {
    typeof y == "string" && c.d.D(y);
  }, ve.preinit = function(y, v) {
    if (typeof y == "string" && v && typeof v.as == "string") {
      var z = v.as, x = g(z, v.crossOrigin), N = typeof v.integrity == "string" ? v.integrity : void 0, b = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      z === "style" ? c.d.S(
        y,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: x,
          integrity: N,
          fetchPriority: b
        }
      ) : z === "script" && c.d.X(y, {
        crossOrigin: x,
        integrity: N,
        fetchPriority: b,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, ve.preinitModule = function(y, v) {
    if (typeof y == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var z = g(
            v.as,
            v.crossOrigin
          );
          c.d.M(y, {
            crossOrigin: z,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && c.d.M(y);
  }, ve.preload = function(y, v) {
    if (typeof y == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var z = v.as, x = g(z, v.crossOrigin);
      c.d.L(y, z, {
        crossOrigin: x,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, ve.preloadModule = function(y, v) {
    if (typeof y == "string")
      if (v) {
        var z = g(v.as, v.crossOrigin);
        c.d.m(y, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: z,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else c.d.m(y);
  }, ve.requestFormReset = function(y) {
    c.d.r(y);
  }, ve.unstable_batchedUpdates = function(y, v) {
    return y(v);
  }, ve.useFormState = function(y, v, z) {
    return p.H.useFormState(y, v, z);
  }, ve.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, ve.version = "19.3.1", ve;
}
var L1;
function _g() {
  if (L1) return To.exports;
  L1 = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (n) {
        console.error(n);
      }
  }
  return h(), To.exports = hg(), To.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var G1;
function pg() {
  if (G1) return Su;
  G1 = 1;
  var h = dg(), n = Ko(), s = _g();
  function c(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function r(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function m(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function d(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function p(t) {
    if (r(t) !== t)
      throw Error(c(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = r(t), e === null) throw Error(c(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var i = a.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (l = i.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === a) return p(i), t;
          if (u === l) return p(i), e;
          u = u.sibling;
        }
        throw Error(c(188));
      }
      if (a.return !== l.return) a = i, l = u;
      else {
        for (var o = !1, _ = i.child; _; ) {
          if (_ === a) {
            o = !0, a = i, l = u;
            break;
          }
          if (_ === l) {
            o = !0, l = i, a = u;
            break;
          }
          _ = _.sibling;
        }
        if (!o) {
          for (_ = u.child; _; ) {
            if (_ === a) {
              o = !0, a = u, l = i;
              break;
            }
            if (_ === l) {
              o = !0, l = u, a = i;
              break;
            }
            _ = _.sibling;
          }
          if (!o) throw Error(c(189));
        }
      }
      if (a.alternate !== l) throw Error(c(190));
    }
    if (a.tag !== 3) throw Error(c(188));
    return a.stateNode.current === a ? t : e;
  }
  function y(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = y(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, a, l, i, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, i, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        a,
        l,
        i,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function z(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function x(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function N(t) {
    var e = [null, null], a = z(t);
    return a === null || b(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function b(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && b(
        t,
        e,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function B(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var G = null, Q = null;
  function X(t, e, a) {
    return t === a ? !0 : t === e ? (G = t, !0) : !1;
  }
  function K(t, e, a) {
    return t === a ? (Q = t, !1) : t === e ? (Q !== null && (G = t), !0) : !1;
  }
  function L(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function k(t, e, a) {
    for (var l = 0, i = t; i; i = a(i)) l++;
    i = 0;
    for (var u = e; u; u = a(u)) i++;
    for (; 0 < l - i; ) t = a(t), l--;
    for (; 0 < i - l; ) e = a(e), i--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var U = Object.assign, j = Symbol.for("react.element"), V = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), mt = Symbol.for("react.fragment"), ft = Symbol.for("react.strict_mode"), ht = Symbol.for("react.profiler"), Tt = Symbol.for("react.consumer"), st = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), et = Symbol.for("react.memo"), nt = Symbol.for("react.lazy"), bt = Symbol.for("react.activity"), Yt = Symbol.for("react.legacy_hidden"), _t = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), at = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var At = Symbol.for("react.client.reference");
  function xt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === At ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case mt:
        return "Fragment";
      case ht:
        return "Profiler";
      case ft:
        return "StrictMode";
      case Z:
        return "Suspense";
      case F:
        return "SuspenseList";
      case bt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case I:
          return "Portal";
        case st:
          return t.displayName || "Context";
        case Tt:
          return (t._context.displayName || "Context") + ".Consumer";
        case Y:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case et:
          return e = t.displayName || null, e !== null ? e : xt(t.type) || "Memo";
        case nt:
          e = t._payload, t = t._init;
          try {
            return xt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, P = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ut = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, qa = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Us = [], An = -1;
  function Aa(t) {
    return { current: t };
  }
  function me(t) {
    0 > An || (t.current = Us[An], Us[An] = null, An--);
  }
  function Lt(t, e) {
    An++, Us[An] = t.current, t.current = e;
  }
  var Ea = Aa(null), xi = Aa(null), cl = Aa(null), qu = Aa(null);
  function ju(t, e) {
    switch (Lt(cl, e), Lt(xi, t), Lt(Ea, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Vh(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Vh(e), t = Xh(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    me(Ea), Lt(Ea, t);
  }
  function En() {
    me(Ea), me(xi), me(cl);
  }
  function ws(t) {
    var e = t.memoizedState;
    e !== null && (mi._currentValue = e.memoizedState, Lt(qu, t)), e = Ea.current;
    var a = Xh(e, t.type);
    e !== a && (Lt(xi, t), Lt(Ea, a));
  }
  function Vu(t) {
    xi.current === t && (me(Ea), me(xi)), qu.current === t && (me(qu), mi._currentValue = qa);
  }
  var Hs, r0;
  function sl(t) {
    if (Hs === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        Hs = e && e[1] || "", r0 = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Hs + t + r0;
  }
  var Qs = !1;
  function Ys(t, e) {
    if (!t || Qs) return "";
    Qs = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var H = function() {
                throw Error();
              };
              if (Object.defineProperty(H.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(H, []);
                } catch (J) {
                  var E = J;
                }
                Reflect.construct(t, [], H);
              } else {
                try {
                  H.call();
                } catch (J) {
                  E = J;
                }
                H = !1;
                try {
                  var M = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), H = !0, new t();
                } finally {
                  H && (M !== void 0 ? Object.defineProperty(t.prototype, "props", M) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (J) {
                E = J;
              }
              (H = t()) && typeof H.catch == "function" && H.catch(function() {
              });
            }
          } catch (J) {
            if (J && E && typeof J.stack == "string")
              return [J.stack, E.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = l.DetermineComponentFrameRoot(), o = u[0], _ = u[1];
      if (o && _) {
        var S = o.split(`
`), O = _.split(`
`);
        for (i = l = 0; l < S.length && !S[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; i < O.length && !O[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (l === S.length || i === O.length)
          for (l = S.length - 1, i = O.length - 1; 1 <= l && 0 <= i && S[l] !== O[i]; )
            i--;
        for (; 1 <= l && 0 <= i; l--, i--)
          if (S[l] !== O[i]) {
            if (l !== 1 || i !== 1)
              do
                if (l--, i--, 0 > i || S[l] !== O[i]) {
                  var D = `
` + S[l].replace(" at new ", " at ");
                  return t.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", t.displayName)), D;
                }
              while (1 <= l && 0 <= i);
            break;
          }
      }
    } finally {
      Qs = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? sl(a) : "";
  }
  function op(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return sl(t.type);
      case 16:
        return sl("Lazy");
      case 13:
        return t.child !== e && e !== null ? sl("Suspense Fallback") : sl("Suspense");
      case 19:
        return sl("SuspenseList");
      case 0:
      case 15:
        return Ys(t.type, !1);
      case 11:
        return Ys(t.type.render, !1);
      case 1:
        return Ys(t.type, !0);
      case 31:
        return sl("Activity");
      case 30:
        return sl("ViewTransition");
      default:
        return "";
    }
  }
  function o0(t) {
    try {
      var e = "", a = null;
      do
        e += op(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var Ls = Object.prototype.hasOwnProperty, Gs = h.unstable_scheduleCallback, qs = h.unstable_cancelCallback, mp = h.unstable_shouldYield, dp = h.unstable_requestPaint, qe = h.unstable_now, hp = h.unstable_getCurrentPriorityLevel, m0 = h.unstable_ImmediatePriority, d0 = h.unstable_UserBlockingPriority, Xu = h.unstable_NormalPriority, _p = h.unstable_LowPriority, h0 = h.unstable_IdlePriority, pp = h.log, yp = h.unstable_setDisableYieldValue, Ci = null, je = null;
  function fl(t) {
    if (typeof pp == "function" && yp(t), je && typeof je.setStrictMode == "function")
      try {
        je.setStrictMode(Ci, t);
      } catch {
      }
  }
  var Ve = Math.clz32 ? Math.clz32 : Sp, gp = Math.log, vp = Math.LN2;
  function Sp(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (gp(t) / vp | 0) | 0;
  }
  var Ku = 256, Zu = 262144, Fu = 4194304;
  function Kl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Ju(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var i = 0, u = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var _ = l & 134217727;
    return _ !== 0 ? (l = _ & ~u, l !== 0 ? i = Kl(l) : (o &= _, o !== 0 ? i = Kl(o) : a || (a = _ & ~t, a !== 0 && (i = Kl(a))))) : (_ = l & ~u, _ !== 0 ? i = Kl(_) : o !== 0 ? i = Kl(o) : a || (a = l & ~t, a !== 0 && (i = Kl(a)))), i === 0 ? 0 : e !== 0 && e !== i && (e & u) === 0 && (u = i & -i, a = e & -e, u >= a || u === 32 && (a & 4194048) !== 0) ? e : i;
  }
  function Oi(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function _0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - Ve(a), i = 1 << l;
        e |= t[l], a &= ~i;
      }
    return e;
  }
  function Tp(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function p0() {
    var t = Fu;
    return Fu <<= 1, (Fu & 62914560) === 0 && (Fu = 4194304), t;
  }
  function js(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function Ri(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function bp(t, e, a, l, i, u) {
    var o = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var _ = t.entanglements, S = t.expirationTimes, O = t.hiddenUpdates;
    for (a = o & ~a; 0 < a; ) {
      var D = 31 - Ve(a), H = 1 << D;
      _[D] = 0, S[D] = -1;
      var E = O[D];
      if (E !== null)
        for (O[D] = null, D = 0; D < E.length; D++) {
          var M = E[D];
          M !== null && (M.lane &= -536870913);
        }
      a &= ~H;
    }
    l !== 0 && y0(t, l, 0), u !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(o & ~e));
  }
  function y0(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - Ve(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function g0(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - Ve(a), i = 1 << l;
      i & e | t[l] & e && (t[l] |= e), a &= ~i;
    }
  }
  function v0(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : Vs(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function Vs(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Xs(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function S0() {
    var t = ut.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : C1(t.type));
  }
  function T0(t, e) {
    var a = ut.p;
    try {
      return ut.p = t, e();
    } finally {
      ut.p = a;
    }
  }
  var ja = Math.random().toString(36).slice(2), de = "__reactFiber$" + ja, Re = "__reactProps$" + ja, xn = "__reactContainer$" + ja, b0 = "__reactEvents$" + ja, zp = "__reactListeners$" + ja, Ap = "__reactHandles$" + ja, z0 = "__reactResources$" + ja, Mi = "__reactMarker$" + ja, ku = "__reactLoad$" + ja;
  function Wu(t) {
    delete t[de], delete t[Re], delete t[zp], delete t[Ap];
  }
  function Zl(t) {
    var e;
    if (e = t[de]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[xn] || a[de]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = c1(t); t !== null; ) {
            if (a = t[de]) return a;
            t = c1(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function Cn(t) {
    if (t = t[de] || t[xn]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Bi(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(c(33));
  }
  function On(t) {
    var e = t[z0];
    return e || (e = t[z0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ue(t) {
    t[Mi] = !0;
  }
  function A0(t) {
    t[ku] = void 0;
  }
  var E0 = /* @__PURE__ */ new Set(), x0 = {};
  function Fl(t, e) {
    Rn(t, e), Rn(t + "Capture", e);
  }
  function Rn(t, e) {
    for (x0[t] = e, t = 0; t < e.length; t++)
      E0.add(e[t]);
  }
  var Ep = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), C0 = {}, O0 = {};
  function xp(t) {
    return Ls.call(O0, t) ? !0 : Ls.call(C0, t) ? !1 : Ep.test(t) ? O0[t] = !0 : (C0[t] = !0, !1);
  }
  var Ct = !1;
  function R0() {
    var t = Ct;
    return Ct = !1, t;
  }
  function $u(t, e, a) {
    if (xp(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, a);
      }
  }
  function Iu(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, a);
    }
  }
  function Va(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, l);
    }
  }
  function Xe(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function M0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Cp(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var i = l.get, u = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(o) {
          a = "" + o, u.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(o) {
          a = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ks(t) {
    if (!t._valueTracker) {
      var e = M0(t) ? "checked" : "value";
      t._valueTracker = Cp(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function B0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = M0(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var Op = /[\n"\\]/g;
  function ia(t) {
    return t.replace(
      Op,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Zs(t, e, a, l, i, u, o, _) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Xe(e)) : t.value !== "" + Xe(e) && (t.value = "" + Xe(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Fs(t, Xe(t.value)) : Fs(t, Xe(e)) : a != null ? Fs(t, Xe(a)) : l != null && t.removeAttribute("value"), i == null && u != null && (t.defaultChecked = !!u), i != null && (t.checked = i && typeof i != "function" && typeof i != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? t.name = "" + Xe(_) : t.removeAttribute("name");
  }
  function D0(t, e, a, l, i, u, o, _) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Ks(t);
        return;
      }
      a = a != null ? "" + Xe(a) : "", e = e != null ? "" + Xe(e) : a, _ || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? i, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = _ ? t.checked : !!l, t.defaultChecked = !!l, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Ks(t);
  }
  function Fs(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Mn(t, e, a, l) {
    if (t = t.options, e) {
      e = {};
      for (var i = 0; i < a.length; i++)
        e["$" + a[i]] = !0;
      for (a = 0; a < t.length; a++)
        i = e.hasOwnProperty("$" + t[a].value), t[a].selected !== i && (t[a].selected = i), i && l && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + Xe(a), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === a) {
          t[i].selected = !0, l && (t[i].defaultSelected = !0);
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function N0(t, e, a) {
    if (e != null && (e = "" + Xe(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + Xe(a) : "";
  }
  function U0(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(c(92));
        if (Ot(l)) {
          if (1 < l.length) throw Error(c(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = Xe(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), Ks(t);
  }
  function Bn(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Rp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function w0(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Rp.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function H0(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(c(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", Ct = !0);
      for (var i in e)
        l = e[i], e.hasOwnProperty(i) && a[i] !== l && (w0(t, i, l), Ct = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && w0(t, u, e[u]);
  }
  function Js(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Mp = /* @__PURE__ */ new Map([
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
  ]), Bp = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Pu(t) {
    return Bp.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function xa() {
  }
  var ks = null;
  function Ws(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Dn = null, Nn = null;
  function Q0(t) {
    var e = Cn(t);
    if (e && (t = e.stateNode)) {
      var a = t[Re] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Zs(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + ia(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var i = l[Re] || null;
                if (!i) throw Error(c(90));
                Zs(
                  l,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (e = 0; e < a.length; e++)
              l = a[e], l.form === t.form && B0(l);
          }
          break t;
        case "textarea":
          N0(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Mn(t, !!a.multiple, e, !1);
      }
    }
  }
  var $s = !1;
  function Y0(t, e, a) {
    if ($s) return t(e, a);
    $s = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if ($s = !1, (Dn !== null || Nn !== null) && (Pc(), Dn && (e = Dn, t = Nn, Nn = Dn = null, Q0(e), t)))
        for (e = 0; e < t.length; e++) Q0(t[e]);
    }
  }
  function Di(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[Re] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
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
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        c(231, e, typeof a)
      );
    return a;
  }
  var Xa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Is = !1;
  if (Xa)
    try {
      var Ni = {};
      Object.defineProperty(Ni, "passive", {
        get: function() {
          Is = !0;
        }
      }), window.addEventListener("test", Ni, Ni), window.removeEventListener("test", Ni, Ni);
    } catch {
      Is = !1;
    }
  var rl = null, Ps = null, tc = null;
  function L0() {
    if (tc) return tc;
    var t, e = Ps, a = e.length, l, i = "value" in rl ? rl.value : rl.textContent, u = i.length;
    for (t = 0; t < a && e[t] === i[t]; t++) ;
    var o = a - t;
    for (l = 1; l <= o && e[a - l] === i[u - l]; l++) ;
    return tc = i.slice(t, 1 < l ? 1 - l : void 0);
  }
  function ec(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ac() {
    return !0;
  }
  function G0() {
    return !1;
  }
  function Ee(t) {
    function e(a, l, i, u, o) {
      this._reactName = a, this._targetInst = i, this.type = l, this.nativeEvent = u, this.target = o, this.currentTarget = null;
      for (var _ in t)
        t.hasOwnProperty(_) && (a = t[_], this[_] = a ? a(u) : u[_]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ac : G0, this.isPropagationStopped = G0, this;
    }
    return U(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ac);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ac);
      },
      persist: function() {
      },
      isPersistent: ac
    }), e;
  }
  var ol = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, lc = Ee(ol), Ui = U({}, ol, { view: 0, detail: 0 }), Dp = Ee(Ui), tf, ef, wi, nc = U({}, Ui, {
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
    getModifierState: lf,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== wi && (wi && t.type === "mousemove" ? (tf = t.screenX - wi.screenX, ef = t.screenY - wi.screenY) : ef = tf = 0, wi = t), tf);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ef;
    }
  }), q0 = Ee(nc), Np = U({}, nc, { dataTransfer: 0 }), Up = Ee(Np), wp = U({}, Ui, { relatedTarget: 0 }), af = Ee(wp), Hp = U({}, ol, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qp = Ee(Hp), Yp = U({}, ol, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Lp = Ee(Yp), Gp = U({}, ol, { data: 0 }), j0 = Ee(Gp), qp = {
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
  }, jp = {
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
  }, Vp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Xp(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Vp[t]) ? !!e[t] : !1;
  }
  function lf() {
    return Xp;
  }
  var Kp = U({}, Ui, {
    key: function(t) {
      if (t.key) {
        var e = qp[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = ec(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? jp[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: lf,
    charCode: function(t) {
      return t.type === "keypress" ? ec(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? ec(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Zp = Ee(Kp), Fp = U({}, nc, {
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
  }), V0 = Ee(Fp), Jp = U({}, ol, { submitter: 0 }), kp = Ee(Jp), Wp = U({}, Ui, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: lf
  }), $p = Ee(Wp), Ip = U({}, ol, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Pp = Ee(Ip), ty = U({}, nc, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ey = Ee(ty), ay = U({}, ol, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ly = Ee(ay), ny = [9, 13, 27, 32], nf = Xa && "CompositionEvent" in window, Hi = null;
  Xa && "documentMode" in document && (Hi = document.documentMode);
  var iy = Xa && "TextEvent" in window && !Hi, X0 = Xa && (!nf || Hi && 8 < Hi && 11 >= Hi), K0 = " ", Z0 = !1;
  function F0(t, e) {
    switch (t) {
      case "keyup":
        return ny.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function J0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Un = !1;
  function uy(t, e) {
    switch (t) {
      case "compositionend":
        return J0(e);
      case "keypress":
        return e.which !== 32 ? null : (Z0 = !0, K0);
      case "textInput":
        return t = e.data, t === K0 && Z0 ? null : t;
      default:
        return null;
    }
  }
  function cy(t, e) {
    if (Un)
      return t === "compositionend" || !nf && F0(t, e) ? (t = L0(), tc = Ps = rl = null, Un = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return X0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var sy = {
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
  function k0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!sy[t.type] : e === "textarea";
  }
  function W0(t, e, a, l) {
    Dn ? Nn ? Nn.push(l) : Nn = [l] : Dn = l, e = is(e, "onChange"), 0 < e.length && (a = new lc(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var Qi = null, Yi = null;
  function fy(t) {
    Qh(t, 0);
  }
  function ic(t) {
    var e = Bi(t);
    if (B0(e)) return t;
  }
  function $0(t, e) {
    if (t === "change") return e;
  }
  var I0 = !1;
  if (Xa) {
    var uf;
    if (Xa) {
      var cf = "oninput" in document;
      if (!cf) {
        var P0 = document.createElement("div");
        P0.setAttribute("oninput", "return;"), cf = typeof P0.oninput == "function";
      }
      uf = cf;
    } else uf = !1;
    I0 = uf && (!document.documentMode || 9 < document.documentMode);
  }
  function tm() {
    Qi && (Qi.detachEvent("onpropertychange", em), Yi = Qi = null);
  }
  function em(t) {
    if (t.propertyName === "value" && ic(Yi)) {
      var e = [];
      W0(
        e,
        Yi,
        t,
        Ws(t)
      ), Y0(fy, e);
    }
  }
  function ry(t, e, a) {
    t === "focusin" ? (tm(), Qi = e, Yi = a, Qi.attachEvent("onpropertychange", em)) : t === "focusout" && tm();
  }
  function oy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ic(Yi);
  }
  function my(t, e) {
    if (t === "click") return ic(e);
  }
  function dy(t, e) {
    if (t === "input" || t === "change")
      return ic(e);
  }
  function hy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ke = typeof Object.is == "function" ? Object.is : hy;
  function Li(t, e) {
    if (Ke(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var i = a[l];
      if (!Ls.call(e, i) || !Ke(t[i], e[i]))
        return !1;
    }
    return !0;
  }
  function sf(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function am(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function lm(t, e) {
    var a = am(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= e && l >= e)
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = am(a);
    }
  }
  function nm(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? nm(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function im(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = sf(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = sf(t.document);
    }
    return e;
  }
  function ff(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var _y = Xa && "documentMode" in document && 11 >= document.documentMode, wn = null, rf = null, Gi = null, of = !1;
  function um(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    of || wn == null || wn !== sf(l) || (l = wn, "selectionStart" in l && ff(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), Gi && Li(Gi, l) || (Gi = l, l = is(rf, "onSelect"), 0 < l.length && (e = new lc(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = wn)));
  }
  function Jl(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Hn = {
    animationend: Jl("Animation", "AnimationEnd"),
    animationiteration: Jl("Animation", "AnimationIteration"),
    animationstart: Jl("Animation", "AnimationStart"),
    transitionrun: Jl("Transition", "TransitionRun"),
    transitionstart: Jl("Transition", "TransitionStart"),
    transitioncancel: Jl("Transition", "TransitionCancel"),
    transitionend: Jl("Transition", "TransitionEnd")
  }, mf = {}, cm = {};
  Xa && (cm = document.createElement("div").style, "AnimationEvent" in window || (delete Hn.animationend.animation, delete Hn.animationiteration.animation, delete Hn.animationstart.animation), "TransitionEvent" in window || delete Hn.transitionend.transition);
  function kl(t) {
    if (mf[t]) return mf[t];
    if (!Hn[t]) return t;
    var e = Hn[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in cm)
        return mf[t] = e[a];
    return t;
  }
  var sm = kl("animationend"), fm = kl("animationiteration"), rm = kl("animationstart"), py = kl("transitionrun"), yy = kl("transitionstart"), gy = kl("transitioncancel"), om = kl("transitionend"), mm = /* @__PURE__ */ new Map(), df = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  df.push("scrollEnd");
  function ga(t, e) {
    mm.set(t, e), Fl(e, [t]);
  }
  var vy = 0;
  function Ka(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ba.identifierPrefix;
    var a = vy++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function dm(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = ai;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = t[a[l]];
        if (i != null) {
          if (i === "none") return "none";
          e = e == null ? i : e + (" " + i);
        }
      }
    return e ?? t.default;
  }
  function Za(t, e) {
    return t = dm(t), e = dm(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var uc = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, ua = [], Qn = 0, hf = 0;
  function cc() {
    for (var t = Qn, e = hf = Qn = 0; e < t; ) {
      var a = ua[e];
      ua[e++] = null;
      var l = ua[e];
      ua[e++] = null;
      var i = ua[e];
      ua[e++] = null;
      var u = ua[e];
      if (ua[e++] = null, l !== null && i !== null) {
        var o = l.pending;
        o === null ? i.next = i : (i.next = o.next, o.next = i), l.pending = i;
      }
      u !== 0 && hm(a, i, u);
    }
  }
  function sc(t, e, a, l) {
    ua[Qn++] = t, ua[Qn++] = e, ua[Qn++] = a, ua[Qn++] = l, hf |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function _f(t, e, a, l) {
    return sc(t, e, a, l), fc(t);
  }
  function Wl(t, e) {
    return sc(t, null, null, e), fc(t);
  }
  function hm(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var i = !1, u = t.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (i = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, i && e !== null && (i = 31 - Ve(a), t = u.hiddenUpdates, l = t[i], l === null ? t[i] = [e] : l.push(e), e.lane = a | 536870912), u) : null;
  }
  function fc(t) {
    if (50 < su)
      throw su = 0, Ic = null, Error(c(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Yn = {};
  function Sy(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Me(t, e, a, l) {
    return new Sy(t, e, a, l);
  }
  function pf(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Fa(t, e) {
    var a = t.alternate;
    return a === null ? (a = Me(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function _m(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function rc(t, e, a, l, i, u) {
    var o = 0;
    if (l = t, typeof l == "function") pf(l) && (o = 1);
    else if (typeof l == "string")
      o = J3(
        t,
        a,
        Ea.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case bt:
          return t = Me(31, a, e, i), t.elementType = bt, t.lanes = u, t;
        case mt:
          return $l(a.children, i, u, e);
        case ft:
          o = 8, i |= 24;
          break;
        case ht:
          return t = Me(12, a, e, i | 2), t.elementType = ht, t.lanes = u, t;
        case Z:
          return t = Me(13, a, e, i), t.elementType = Z, t.lanes = u, t;
        case F:
          return t = Me(19, a, e, i), t.elementType = F, t.lanes = u, t;
        case Yt:
        case T:
          return t = i | 32, t = Me(30, a, e, t), t.elementType = T, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case st:
                o = 10;
                break t;
              case Tt:
                o = 9;
                break t;
              case Y:
                o = 11;
                break t;
              case et:
                o = 14;
                break t;
              case nt:
                o = 16, l = null;
                break t;
            }
          o = 29, a = Error(
            c(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = Me(o, a, e, i), e.elementType = t, e.type = l, e.lanes = u, e;
  }
  function $l(t, e, a, l) {
    return t = Me(7, t, l, e), t.lanes = a, t;
  }
  function yf(t, e, a) {
    return t = Me(6, t, null, e), t.lanes = a, t;
  }
  function pm(t) {
    var e = Me(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function gf(t, e, a) {
    return e = Me(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var ym = /* @__PURE__ */ new WeakMap();
  function ca(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = ym.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: o0(e)
      }, ym.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: o0(e)
    };
  }
  var Ln = [], Gn = 0, oc = null, qi = 0, sa = [], fa = 0, ml = null, Ca = 1, Oa = "";
  function Ja(t, e) {
    Ln[Gn++] = qi, Ln[Gn++] = oc, oc = t, qi = e;
  }
  function gm(t, e, a) {
    sa[fa++] = Ca, sa[fa++] = Oa, sa[fa++] = ml, ml = t;
    var l = Ca;
    t = Oa;
    var i = 32 - Ve(l) - 1;
    l &= ~(1 << i), a += 1;
    var u = 32 - Ve(e) + i;
    if (30 < u) {
      var o = i - i % 5;
      u = (l & (1 << o) - 1).toString(32), l >>= o, i -= o, Ca = 1 << 32 - Ve(e) + i | a << i | l, Oa = u + t;
    } else
      Ca = 1 << u | a << i | l, Oa = t;
  }
  function mc(t) {
    t.return !== null && (Ja(t, 1), gm(t, 1, 0));
  }
  function vf(t) {
    for (; t === oc; )
      oc = Ln[--Gn], Ln[Gn] = null, qi = Ln[--Gn], Ln[Gn] = null;
    for (; t === ml; )
      ml = sa[--fa], sa[fa] = null, Oa = sa[--fa], sa[fa] = null, Ca = sa[--fa], sa[fa] = null;
  }
  function vm(t, e) {
    sa[fa++] = Ca, sa[fa++] = Oa, sa[fa++] = ml, Ca = e.id, Oa = e.overflow, ml = t;
  }
  var ce = null, Gt = null, dt = !1, dl = null, ra = !1, Sf = Error(c(519));
  function hl(t) {
    var e = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ji(ca(e, t)), Sf;
  }
  function Sm(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[de] = t, e[Re] = l, a) {
      case "dialog":
        yt("cancel", e), yt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        yt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ru.length; a++)
          yt(ru[a], e);
        break;
      case "source":
        yt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        yt("error", e), yt("load", e);
        break;
      case "details":
        yt("toggle", e);
        break;
      case "input":
        yt("invalid", e), D0(
          e,
          l.value,
          l.defaultValue,
          l.checked,
          l.defaultChecked,
          l.type,
          l.name,
          !0
        );
        break;
      case "select":
        yt("invalid", e);
        break;
      case "textarea":
        yt("invalid", e), U0(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || qh(e.textContent, a) ? (l.popover != null && (yt("beforetoggle", e), yt("toggle", e)), l.onScroll != null && yt("scroll", e), l.onScrollEnd != null && yt("scrollend", e), l.onClick != null && (e.onclick = xa), e = !0) : e = !1, e || hl(t, !0);
  }
  function dc(t) {
    for (ce = t.return; ce; )
      switch (ce.tag) {
        case 5:
        case 31:
        case 13:
          ra = !1;
          return;
        case 27:
        case 3:
          ra = !0;
          return;
        default:
          ce = ce.return;
      }
  }
  function qn(t) {
    if (t !== ce) return !1;
    if (!dt) return dc(t), dt = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || Wr(t.type, t.memoizedProps)), a = !a), a && Gt && hl(t), dc(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Gt = u1(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(317));
      Gt = u1(t);
    } else
      e === 27 ? (e = Gt, Ml(t.type) ? (t = io, io = null, Gt = t) : Gt = e) : Gt = ce ? ma(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Il() {
    Gt = ce = null, dt = !1;
  }
  function Tf() {
    var t = dl;
    return t !== null && (Ne === null ? Ne = t : Ne.push.apply(
      Ne,
      t
    ), dl = null), t;
  }
  function ji(t) {
    dl === null ? dl = [t] : dl.push(t);
  }
  var bf = Aa(null), Pl = null, ka = null;
  function _l(t, e, a) {
    Lt(bf, e._currentValue), e._currentValue = a;
  }
  function Wa(t) {
    t._currentValue = bf.current, me(bf);
  }
  function hc(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function zf(t, e, a, l) {
    var i = t.child;
    for (i !== null && (i.return = t); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var o = i.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var _ = u;
          u = i;
          for (var S = 0; S < e.length; S++)
            if (_.context === e[S]) {
              u.lanes |= a, _ = u.alternate, _ !== null && (_.lanes |= a), hc(
                u.return,
                a,
                t
              ), l || (o = null);
              break t;
            }
          u = _.next;
        }
      } else if (i.tag === 18) {
        if (o = i.return, o === null) throw Error(c(341));
        o.lanes |= a, u = o.alternate, u !== null && (u.lanes |= a), hc(o, a, t), o = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= a, o = i.alternate, o !== null && (o.lanes |= a), hc(
          i.return,
          a,
          t
        ), o = i.child, o = o !== null ? o.sibling : null) : o = i.child;
      if (o !== null) o.return = i;
      else
        for (o = i; o !== null; ) {
          if (o === t) {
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
  function tn(t, e, a, l) {
    t = null;
    for (var i = e, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var o = i.alternate;
        if (o === null) throw Error(c(387));
        if (o = o.memoizedProps, o !== null) {
          var _ = i.type;
          Ke(i.pendingProps.value, o.value) || (t !== null ? t.push(_) : t = [_]);
        }
      } else if (i === qu.current) {
        if (o = i.alternate, o === null) throw Error(c(387));
        o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(mi) : t = [mi]);
      }
      i = i.return;
    }
    return t !== null && zf(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function _c(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ke(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function en(t) {
    Pl = t, ka = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function he(t) {
    return Tm(Pl, t);
  }
  function pc(t, e) {
    return Pl === null && en(t), Tm(t, e);
  }
  function Tm(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, ka === null) {
      if (t === null) throw Error(c(308));
      ka = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else ka = ka.next = e;
    return a;
  }
  var Ty = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, by = h.unstable_scheduleCallback, zy = h.unstable_NormalPriority, Pt = {
    $$typeof: st,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Af() {
    return {
      controller: new Ty(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Vi(t) {
    t.refCount--, t.refCount === 0 && by(zy, function() {
      t.controller.abort();
    });
  }
  function bm(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Xi = null;
  function Ay(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ki = null, Ef = 0, an = 0, jn = null;
  function Ey(t, e) {
    if (Ki === null) {
      var a = Ki = [];
      Ef = 0, an = qr(), jn = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Ef++, e.then(zm, zm), e;
  }
  function zm() {
    if (--Ef === 0 && (Xi = null, Ki !== null)) {
      jn !== null && (jn.status = "fulfilled");
      var t = Ki;
      Ki = null, an = 0, jn = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function xy(t, e) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        a.push(i);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var i = 0; i < a.length; i++) (0, a[i])(e);
      },
      function(i) {
        for (l.status = "rejected", l.reason = i, i = 0; i < a.length; i++)
          (0, a[i])(void 0);
      }
    ), l;
  }
  var Am = P.S;
  P.S = function(t, e) {
    if (ph = qe(), typeof e == "object" && e !== null && typeof e.then == "function" && Ey(t, e), Xi !== null)
      for (var a = ui; a !== null; )
        bm(a, Xi), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = ui; l !== null; )
        bm(l, a), l = l.next;
      if (an !== 0) {
        l = Xi, l === null && (l = Xi = []);
        for (var i = 0; i < a.length; i++) {
          var u = a[i];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    Am !== null && Am(t, e);
  };
  var ln = Aa(null);
  function xf() {
    var t = ln.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function yc(t, e) {
    e === null ? Lt(ln, ln.current) : Lt(ln, e.pool);
  }
  function Em() {
    var t = xf();
    return t === null ? null : { parent: Pt._currentValue, pool: t };
  }
  var Vn = Error(c(460)), Cf = Error(c(474)), gc = Error(c(542)), vc = { then: function() {
  } };
  function xm(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Cm(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(xa, xa), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Rm(t), t === void 0 && !("reason" in e) ? Error(c(600)) : t;
      default:
        if (typeof e.status == "string") e.then(xa, xa);
        else {
          if (t = Ht, t !== null && 100 < t.shellSuspendCounter)
            throw Error(c(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var i = e;
                i.status = "fulfilled", i.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var i = e;
                i.status = "rejected", i.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Rm(t), t;
        }
        throw un = e, Vn;
    }
  }
  function nn(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (un = a, Vn) : a;
    }
  }
  var un = null;
  function Om() {
    if (un === null) throw Error(c(459));
    var t = un;
    return un = null, t;
  }
  function Rm(t) {
    if (t === Vn || t === gc)
      throw Error(c(483));
  }
  var Xn = null, Zi = 0;
  function Sc(t) {
    var e = Zi;
    return Zi += 1, Xn === null && (Xn = []), Cm(Xn, t, e);
  }
  function pl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Tc(t, e) {
    throw e.$$typeof === j ? Error(c(525)) : (t = Object.prototype.toString.call(e), Error(
      c(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Mm(t) {
    function e(C, A) {
      if (t) {
        var R = C.deletions;
        R === null ? (C.deletions = [A], C.flags |= 16) : R.push(A);
      }
    }
    function a(C, A) {
      if (!t) return null;
      for (; A !== null; )
        e(C, A), A = A.sibling;
      return null;
    }
    function l(C) {
      for (var A = /* @__PURE__ */ new Map(); C !== null; )
        C.key === null ? A.set(C.index, C) : A.set(C.key, C), C = C.sibling;
      return A;
    }
    function i(C, A) {
      return C = Fa(C, A), C.index = 0, C.sibling = null, C;
    }
    function u(C, A, R) {
      return C.index = R, t ? (R = C.alternate, R !== null ? (R = R.index, R < A ? (C.flags |= 2, A) : R) : (C.flags |= 134217730, A)) : (C.flags |= 1048576, A);
    }
    function o(C) {
      return t && C.alternate === null && (C.flags |= 134217730), C;
    }
    function _(C, A, R, w) {
      return A === null || A.tag !== 6 ? (A = yf(R, C.mode, w), A.return = C, A) : (A = i(A, R), A.return = C, A);
    }
    function S(C, A, R, w) {
      var W = R.type;
      return W === mt ? (C = D(
        C,
        A,
        R.props.children,
        w,
        R.key
      ), pl(C, R), C) : A !== null && (A.elementType === W || typeof W == "object" && W !== null && W.$$typeof === nt && nn(W) === A.type) ? (A = i(A, R.props), pl(A, R), A.return = C, A) : (A = rc(
        R.type,
        R.key,
        R.props,
        null,
        C.mode,
        w
      ), pl(A, R), A.return = C, A);
    }
    function O(C, A, R, w) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== R.containerInfo || A.stateNode.implementation !== R.implementation ? (A = gf(R, C.mode, w), A.return = C, A) : (A = i(A, R.children || []), A.return = C, A);
    }
    function D(C, A, R, w, W) {
      return A === null || A.tag !== 7 ? (A = $l(
        R,
        C.mode,
        w,
        W
      ), A.return = C, A) : (A = i(A, R), A.return = C, A);
    }
    function H(C, A, R) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = yf(
          "" + A,
          C.mode,
          R
        ), A.return = C, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case V:
            return R = rc(
              A.type,
              A.key,
              A.props,
              null,
              C.mode,
              R
            ), pl(R, A), R.return = C, R;
          case I:
            return A = gf(
              A,
              C.mode,
              R
            ), A.return = C, A;
          case nt:
            return A = nn(A), H(C, A, R);
        }
        if (Ot(A) || lt(A))
          return A = $l(
            A,
            C.mode,
            R,
            null
          ), A.return = C, A;
        if (typeof A.then == "function")
          return H(C, Sc(A), R);
        if (A.$$typeof === st)
          return H(
            C,
            pc(C, A),
            R
          );
        Tc(C, A);
      }
      return null;
    }
    function E(C, A, R, w) {
      var W = A !== null ? A.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return W !== null ? null : _(C, A, "" + R, w);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            return R.key === W ? S(C, A, R, w) : null;
          case I:
            return R.key === W ? O(C, A, R, w) : null;
          case nt:
            return R = nn(R), E(C, A, R, w);
        }
        if (Ot(R) || lt(R))
          return W !== null ? null : D(C, A, R, w, null);
        if (typeof R.then == "function")
          return E(
            C,
            A,
            Sc(R),
            w
          );
        if (R.$$typeof === st)
          return E(
            C,
            A,
            pc(C, R),
            w
          );
        Tc(C, R);
      }
      return null;
    }
    function M(C, A, R, w, W) {
      if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint")
        return C = C.get(R) || null, _(A, C, "" + w, W);
      if (typeof w == "object" && w !== null) {
        switch (w.$$typeof) {
          case V:
            return C = C.get(
              w.key === null ? R : w.key
            ) || null, S(A, C, w, W);
          case I:
            return C = C.get(
              w.key === null ? R : w.key
            ) || null, O(A, C, w, W);
          case nt:
            return w = nn(w), M(
              C,
              A,
              R,
              w,
              W
            );
        }
        if (Ot(w) || lt(w))
          return C = C.get(R) || null, D(A, C, w, W, null);
        if (typeof w.then == "function")
          return M(
            C,
            A,
            R,
            Sc(w),
            W
          );
        if (w.$$typeof === st)
          return M(
            C,
            A,
            R,
            pc(A, w),
            W
          );
        Tc(A, w);
      }
      return null;
    }
    function J(C, A, R, w) {
      for (var W = null, vt = null, tt = A, it = A = 0, ae = null; tt !== null && it < R.length; it++) {
        tt.index > it ? (ae = tt, tt = null) : ae = tt.sibling;
        var zt = E(
          C,
          tt,
          R[it],
          w
        );
        if (zt === null) {
          tt === null && (tt = ae);
          break;
        }
        t && tt && zt.alternate === null && e(C, tt), A = u(zt, A, it), vt === null ? W = zt : vt.sibling = zt, vt = zt, tt = ae;
      }
      if (it === R.length)
        return a(C, tt), dt && Ja(C, it), W;
      if (tt === null) {
        for (; it < R.length; it++)
          tt = H(C, R[it], w), tt !== null && (A = u(
            tt,
            A,
            it
          ), vt === null ? W = tt : vt.sibling = tt, vt = tt);
        return dt && Ja(C, it), W;
      }
      for (tt = l(tt); it < R.length; it++)
        ae = M(
          tt,
          C,
          it,
          R[it],
          w
        ), ae !== null && (t && (zt = ae.alternate, zt !== null && tt.delete(zt.key === null ? it : zt.key)), A = u(
          ae,
          A,
          it
        ), vt === null ? W = ae : vt.sibling = ae, vt = ae);
      return t && tt.forEach(function(wl) {
        return e(C, wl);
      }), dt && Ja(C, it), W;
    }
    function $(C, A, R, w) {
      if (R == null) throw Error(c(151));
      for (var W = null, vt = null, tt = A, it = A = 0, ae = null, zt = R.next(); tt !== null && !zt.done; it++, zt = R.next()) {
        tt.index > it ? (ae = tt, tt = null) : ae = tt.sibling;
        var wl = E(C, tt, zt.value, w);
        if (wl === null) {
          tt === null && (tt = ae);
          break;
        }
        t && tt && wl.alternate === null && e(C, tt), A = u(wl, A, it), vt === null ? W = wl : vt.sibling = wl, vt = wl, tt = ae;
      }
      if (zt.done)
        return a(C, tt), dt && Ja(C, it), W;
      if (tt === null) {
        for (; !zt.done; it++, zt = R.next())
          zt = H(C, zt.value, w), zt !== null && (A = u(zt, A, it), vt === null ? W = zt : vt.sibling = zt, vt = zt);
        return dt && Ja(C, it), W;
      }
      for (tt = l(tt); !zt.done; it++, zt = R.next())
        zt = M(tt, C, it, zt.value, w), zt !== null && (t && (ae = zt.alternate, ae !== null && tt.delete(
          ae.key === null ? it : ae.key
        )), A = u(zt, A, it), vt === null ? W = zt : vt.sibling = zt, vt = zt);
      return t && tt.forEach(function(ug) {
        return e(C, ug);
      }), dt && Ja(C, it), W;
    }
    function ot(C, A, R, w) {
      if (typeof R == "object" && R !== null && R.type === mt && R.key === null && R.props.ref === void 0 && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case V:
            t: {
              for (var W = R.key; A !== null; ) {
                if (A.key === W) {
                  if (W = R.type, W === mt) {
                    if (A.tag === 7) {
                      a(
                        C,
                        A.sibling
                      ), w = i(
                        A,
                        R.props.children
                      ), pl(w, R), w.return = C, C = w;
                      break t;
                    }
                  } else if (A.elementType === W || typeof W == "object" && W !== null && W.$$typeof === nt && nn(W) === A.type) {
                    a(
                      C,
                      A.sibling
                    ), w = i(A, R.props), pl(w, R), w.return = C, C = w;
                    break t;
                  }
                  a(C, A);
                  break;
                } else e(C, A);
                A = A.sibling;
              }
              R.type === mt ? (w = $l(
                R.props.children,
                C.mode,
                w,
                R.key
              ), pl(w, R), w.return = C, C = w) : (w = rc(
                R.type,
                R.key,
                R.props,
                null,
                C.mode,
                w
              ), pl(w, R), w.return = C, C = w);
            }
            return o(C);
          case I:
            t: {
              for (W = R.key; A !== null; ) {
                if (A.key === W)
                  if (A.tag === 4 && A.stateNode.containerInfo === R.containerInfo && A.stateNode.implementation === R.implementation) {
                    a(
                      C,
                      A.sibling
                    ), w = i(A, R.children || []), w.return = C, C = w;
                    break t;
                  } else {
                    a(C, A);
                    break;
                  }
                else e(C, A);
                A = A.sibling;
              }
              w = gf(R, C.mode, w), w.return = C, C = w;
            }
            return o(C);
          case nt:
            return R = nn(R), ot(
              C,
              A,
              R,
              w
            );
        }
        if (Ot(R))
          return J(
            C,
            A,
            R,
            w
          );
        if (lt(R)) {
          if (W = lt(R), typeof W != "function") throw Error(c(150));
          return R = W.call(R), $(
            C,
            A,
            R,
            w
          );
        }
        if (typeof R.then == "function")
          return ot(
            C,
            A,
            Sc(R),
            w
          );
        if (R.$$typeof === st)
          return ot(
            C,
            A,
            pc(C, R),
            w
          );
        Tc(C, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, A !== null && A.tag === 6 ? (a(C, A.sibling), w = i(A, R), w.return = C, C = w) : (a(C, A), w = yf(R, C.mode, w), w.return = C, C = w), o(C)) : a(C, A);
    }
    return function(C, A, R, w) {
      try {
        Zi = 0;
        var W = ot(
          C,
          A,
          R,
          w
        );
        return Xn = null, W;
      } catch (tt) {
        if (tt === Vn || tt === gc) throw tt;
        var vt = Me(29, tt, null, C.mode);
        return vt.lanes = w, vt.return = C, vt;
      } finally {
      }
    };
  }
  var cn = Mm(!0), Bm = Mm(!1), yl = !1;
  function Of(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rf(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function gl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function vl(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (Rt & 2) !== 0) {
      var i = l.pending;
      return i === null ? e.next = e : (e.next = i.next, i.next = e), l.pending = e, e = fc(t), hm(t, null, a), e;
    }
    return sc(t, l, e, a), fc(t);
  }
  function Fi(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, g0(t, a);
    }
  }
  function Mf(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var i = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var o = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = o : u = u.next = o, a = a.next;
        } while (a !== null);
        u === null ? i = u = e : u = u.next = e;
      } else i = u = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var Bf = !1;
  function Ji() {
    if (Bf) {
      var t = jn;
      if (t !== null) throw t;
    }
  }
  function ki(t, e, a, l) {
    Bf = !1;
    var i = t.updateQueue;
    yl = !1;
    var u = i.firstBaseUpdate, o = i.lastBaseUpdate, _ = i.shared.pending;
    if (_ !== null) {
      i.shared.pending = null;
      var S = _, O = S.next;
      S.next = null, o === null ? u = O : o.next = O, o = S;
      var D = t.alternate;
      D !== null && (D = D.updateQueue, _ = D.lastBaseUpdate, _ !== o && (_ === null ? D.firstBaseUpdate = O : _.next = O, D.lastBaseUpdate = S));
    }
    if (u !== null) {
      var H = i.baseState;
      o = 0, D = O = S = null, _ = u;
      do {
        var E = _.lane & -536870913, M = E !== _.lane;
        if (M ? (gt & E) === E : (l & E) === E) {
          E !== 0 && E === an && (Bf = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          t: {
            var J = t, $ = _;
            E = e;
            var ot = a;
            switch ($.tag) {
              case 1:
                if (J = $.payload, typeof J == "function") {
                  H = J.call(ot, H, E);
                  break t;
                }
                H = J;
                break t;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = $.payload, E = typeof J == "function" ? J.call(ot, H, E) : J, E == null) break t;
                H = U({}, H, E);
                break t;
              case 2:
                yl = !0;
            }
          }
          E = _.callback, E !== null && (t.flags |= 64, M && (t.flags |= 8192), M = i.callbacks, M === null ? i.callbacks = [E] : M.push(E));
        } else
          M = {
            lane: E,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, D === null ? (O = D = M, S = H) : D = D.next = M, o |= E;
        if (_ = _.next, _ === null) {
          if (_ = i.shared.pending, _ === null)
            break;
          M = _, _ = M.next, M.next = null, i.lastBaseUpdate = M, i.shared.pending = null;
        }
      } while (!0);
      D === null && (S = H), i.baseState = S, i.firstBaseUpdate = O, i.lastBaseUpdate = D, u === null && (i.shared.lanes = 0), xl |= o, t.lanes = o, t.memoizedState = H;
    }
  }
  function Dm(t, e) {
    if (typeof t != "function")
      throw Error(c(191, t));
    t.call(e);
  }
  function Nm(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        Dm(a[t], e);
  }
  var Sl = Aa(null), bc = Aa(0);
  function Um(t, e) {
    t = el, Lt(bc, t), Lt(Sl, e), el = t | e.baseLanes;
  }
  function Df() {
    Lt(bc, el), Lt(Sl, Sl.current);
  }
  function Nf() {
    el = bc.current, me(Sl), me(bc);
  }
  var _e = Aa(null), be = null;
  function Tl(t) {
    var e = t.alternate;
    Lt(pe, pe.current & 1), Lt(_e, t), be === null && (e === null || Sl.current !== null || e.memoizedState !== null) && (be = t);
  }
  function Uf(t) {
    Lt(pe, pe.current), Lt(_e, t), be === null && (be = t);
  }
  function wm(t) {
    t.tag === 22 ? (Lt(pe, pe.current), Lt(_e, t), be === null && (be = t)) : bl();
  }
  function bl() {
    Lt(pe, pe.current), Lt(_e, _e.current);
  }
  function Ze(t) {
    me(_e), be === t && (be = null), me(pe);
  }
  var pe = Aa(0);
  function Wi(t, e) {
    Lt(_e, _e.current), Lt(pe, e);
  }
  function wf(t) {
    me(pe), me(_e), be === t && (be = null);
  }
  function zc(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || lo(a) || no(a)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var $a = 0, rt = null, Ut = null, te = null, Ac = !1, Kn = !1, sn = !1, Ec = 0, $i = 0, Zn = null, Cy = 0;
  function Jt() {
    throw Error(c(321));
  }
  function Hf(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Ke(t[a], e[a])) return !1;
    return !0;
  }
  function Qf(t, e, a, l, i, u) {
    return $a = u, rt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? gd : vd, sn = !1, u = a(l, i), sn = !1, Kn && (u = Qm(
      e,
      a,
      l,
      i
    )), Hm(t), u;
  }
  function Hm(t) {
    P.H = Dc;
    var e = Ut !== null && Ut.next !== null;
    if ($a = 0, te = Ut = rt = null, Ac = !1, $i = 0, Zn = null, e) throw Error(c(300));
    t === null || ee || (t = t.dependencies, t !== null && _c(t) && (ee = !0));
  }
  function Qm(t, e, a, l) {
    rt = t;
    var i = 0;
    do {
      if (Kn && (Zn = null), $i = 0, Kn = !1, 25 <= i) throw Error(c(301));
      if (i += 1, te = Ut = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      P.H = wy, u = e(a, l);
    } while (Kn);
    return u;
  }
  function Oy() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Ii(e) : e, t = t.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== t && (rt.flags |= 1024), e;
  }
  function Yf() {
    var t = Ec !== 0;
    return Ec = 0, t;
  }
  function Lf(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function Gf(t) {
    if (Ac) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Ac = !1;
    }
    $a = 0, te = Ut = rt = null, Kn = !1, $i = Ec = 0, Zn = null;
  }
  function xe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return te === null ? rt.memoizedState = te = t : te = te.next = t, te;
  }
  function $t() {
    if (Ut === null) {
      var t = rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ut.next;
    var e = te === null ? rt.memoizedState : te.next;
    if (e !== null)
      te = e, Ut = t;
    else {
      if (t === null)
        throw rt.alternate === null ? Error(c(467)) : Error(c(310));
      Ut = t, t = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, te === null ? rt.memoizedState = te = t : te = te.next = t;
    }
    return te;
  }
  function xc() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ii(t) {
    var e = $i;
    return $i += 1, Zn === null && (Zn = []), t = Cm(Zn, t, e), e = rt, (te === null ? e.memoizedState : te.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? gd : vd), t;
  }
  function Cc(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ii(t);
      if (t.$$typeof === q) return;
      if (t.$$typeof === st) return he(t);
    }
    throw Error(c(438, String(t)));
  }
  function qf(t) {
    var e = null, a = rt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = rt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = xc(), rt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = _t;
    return e.index++, a;
  }
  function Ia(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Oc(t) {
    var e = $t();
    return jf(e, Ut, t);
  }
  function jf(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = a;
    var i = t.baseQueue, u = l.pending;
    if (u !== null) {
      if (i !== null) {
        var o = i.next;
        i.next = u.next, u.next = o;
      }
      e.baseQueue = i = u, l.pending = null;
    }
    if (u = t.baseState, i === null) t.memoizedState = u;
    else {
      e = i.next;
      var _ = o = null, S = null, O = e, D = !1;
      do {
        var H = O.lane & -536870913;
        if (H !== O.lane ? (gt & H) === H : ($a & H) === H) {
          var E = O.revertLane;
          if (E === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), H === an && (D = !0);
          else if (($a & E) === E) {
            O = O.next, E === an && (D = !0);
            continue;
          } else
            H = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, S === null ? (_ = S = H, o = u) : S = S.next = H, rt.lanes |= E, xl |= E;
          H = O.action, sn && a(u, H), u = O.hasEagerState ? O.eagerState : a(u, H);
        } else
          E = {
            lane: H,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, S === null ? (_ = S = E, o = u) : S = S.next = E, rt.lanes |= H, xl |= H;
        O = O.next;
      } while (O !== null && O !== e);
      if (S === null ? o = u : S.next = _, !Ke(u, t.memoizedState) && (ee = !0, D && (a = jn, a !== null)))
        throw a;
      t.memoizedState = u, t.baseState = o, t.baseQueue = S, l.lastRenderedState = u;
    }
    return i === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function Vf(t) {
    var e = $t(), a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, i = a.pending, u = e.memoizedState;
    if (i !== null) {
      a.pending = null;
      var o = i = i.next;
      do
        u = t(u, o.action), o = o.next;
      while (o !== i);
      Ke(u, e.memoizedState) || (ee = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function Ym(t, e, a) {
    var l = rt, i = $t(), u = dt;
    if (u) {
      if (a === void 0) throw Error(c(407));
      a = a();
    } else a = e();
    var o = !Ke(
      (Ut || i).memoizedState,
      a
    );
    if (o && (i.memoizedState = a, ee = !0), i = i.queue, Zf(qm.bind(null, l, i, t), [
      t
    ]), t = i.getSnapshot !== e || o || te !== null && (te.memoizedState.tag & 1) !== 0, Fn(
      t ? 9 : 8,
      { destroy: void 0 },
      Gm.bind(null, l, i, a, e),
      null
    ), t) {
      if (l.flags |= 2048, Ht === null) throw Error(c(349));
      u || ($a & 127) !== 0 || Lm(l, e, a);
    }
    return a;
  }
  function Lm(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = rt.updateQueue, e === null ? (e = xc(), rt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function Gm(t, e, a, l) {
    e.value = a, e.getSnapshot = l, jm(e) && Vm(t);
  }
  function qm(t, e, a) {
    return a(function() {
      jm(e) && Vm(t);
    });
  }
  function jm(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Ke(t, a);
    } catch {
      return !0;
    }
  }
  function Vm(t) {
    var e = Wl(t, 2);
    e !== null && Ue(e, t, 2);
  }
  function Xf(t) {
    var e = xe();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), sn) {
        fl(!0);
        try {
          a();
        } finally {
          fl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ia,
      lastRenderedState: t
    }, e;
  }
  function Xm(t, e, a, l) {
    return t.baseState = a, jf(
      t,
      Ut,
      typeof l == "function" ? l : Ia
    );
  }
  function Ry(t, e, a, l, i) {
    if (Bc(t)) throw Error(c(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          u.listeners.push(o);
        }
      };
      P.T !== null ? a(!0) : u.isTransition = !1, l(u), a = e.pending, a === null ? (u.next = e.pending = u, Km(e, u)) : (u.next = a.next, e.pending = a.next = u);
    }
  }
  function Km(t, e) {
    var a = e.action, l = e.payload, i = t.state;
    if (e.isTransition) {
      var u = P.T, o = {};
      o.types = u !== null ? u.types : null, P.T = o;
      try {
        var _ = a(i, l), S = P.S;
        S !== null && S(o, _), Zm(t, e, _);
      } catch (O) {
        Kf(t, e, O);
      } finally {
        u !== null && o.types !== null && (u.types = o.types), P.T = u;
      }
    } else
      try {
        u = a(i, l), Zm(t, e, u);
      } catch (O) {
        Kf(t, e, O);
      }
  }
  function Zm(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Fm(t, e, l);
      },
      function(l) {
        return Kf(t, e, l);
      }
    ) : Fm(t, e, a);
  }
  function Fm(t, e, a) {
    e.status = "fulfilled", e.value = a, Jm(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Km(t, a)));
  }
  function Kf(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, Jm(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function Jm(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function km(t, e) {
    return e;
  }
  function Wm(t, e) {
    if (dt) {
      var a = Ht.formState;
      if (a !== null) {
        t: {
          var l = rt;
          if (dt) {
            if (Gt) {
              e: {
                for (var i = Gt, u = ra; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break e;
                  }
                  if (i = ma(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break e;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                Gt = ma(
                  i.nextSibling
                ), l = i.data === "F!";
                break t;
              }
            }
            hl(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return a = xe(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: km,
      lastRenderedState: e
    }, a.queue = l, a = _d.bind(
      null,
      rt,
      l
    ), l.dispatch = a, l = Xf(!1), u = $f.bind(
      null,
      rt,
      !1,
      l.queue
    ), l = xe(), i = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = i, a = Ry.bind(
      null,
      rt,
      i,
      u,
      a
    ), i.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function $m(t) {
    var e = $t();
    return Im(e, Ut, t);
  }
  function Im(t, e, a) {
    if (e = jf(
      t,
      e,
      km
    )[0], t = Oc(Ia)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Ii(e);
      } catch (o) {
        throw o === Vn ? gc : o;
      }
    else l = e;
    e = $t();
    var i = e.queue, u = i.dispatch;
    return a !== e.memoizedState && (rt.flags |= 2048, Fn(
      9,
      { destroy: void 0 },
      My.bind(null, i, a),
      null
    )), [l, u, t];
  }
  function My(t, e) {
    t.action = e;
  }
  function Pm(t) {
    var e = $t(), a = Ut;
    if (a !== null)
      return Im(e, a, t);
    $t(), e = e.memoizedState, a = $t();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function Fn(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = rt.updateQueue, e === null && (e = xc(), rt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function td() {
    return $t().memoizedState;
  }
  function Rc(t, e, a, l) {
    var i = xe();
    rt.flags |= t, i.memoizedState = Fn(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function Mc(t, e, a, l) {
    var i = $t();
    l = l === void 0 ? null : l;
    var u = i.memoizedState.inst;
    Ut !== null && l !== null && Hf(l, Ut.memoizedState.deps) ? i.memoizedState = Fn(e, u, a, l) : (rt.flags |= t, i.memoizedState = Fn(
      1 | e,
      u,
      a,
      l
    ));
  }
  function ed(t, e) {
    Rc(8390656, 8, t, e);
  }
  function Zf(t, e) {
    Mc(2048, 8, t, e);
  }
  function By(t) {
    rt.flags |= 4;
    var e = rt.updateQueue;
    if (e === null)
      e = xc(), rt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function ad(t) {
    var e = $t().memoizedState;
    return By({ ref: e, nextImpl: t }), function() {
      if ((Rt & 2) !== 0) throw Error(c(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function ld(t, e) {
    return Mc(4, 2, t, e);
  }
  function nd(t, e) {
    return Mc(4, 4, t, e);
  }
  function id(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function ud(t, e, a) {
    a = a != null ? a.concat([t]) : null, Mc(4, 4, id.bind(null, e, t), a);
  }
  function Ff() {
  }
  function cd(t, e) {
    var a = $t();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && Hf(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function sd(t, e) {
    var a = $t();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && Hf(e, l[1]))
      return l[0];
    if (l = t(), sn) {
      fl(!0);
      try {
        t();
      } finally {
        fl(!1);
      }
    }
    return a.memoizedState = [l, e], l;
  }
  function Jf(t, e, a) {
    return a === void 0 || ($a & 1073741824) !== 0 && (gt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = gh(), rt.lanes |= t, xl |= t, a);
  }
  function fd(t, e, a, l) {
    return Ke(a, e) ? a : Sl.current !== null ? (t = Jf(t, a, l), Ke(t, e) || (ee = !0), t) : ($a & 106) === 0 || ($a & 1073741824) !== 0 && (gt & 261930) === 0 ? (ee = !0, t.memoizedState = a) : (t = gh(), rt.lanes |= t, xl |= t, e);
  }
  function rd(t, e, a, l, i) {
    var u = ut.p;
    ut.p = u !== 0 && 8 > u ? u : 8;
    var o = P.T, _ = {};
    _.types = o !== null ? o.types : null, P.T = _, $f(t, !1, e, a);
    try {
      var S = i(), O = P.S;
      if (O !== null && O(_, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var D = xy(
          S,
          l
        );
        Pi(
          t,
          e,
          D,
          We(t)
        );
      } else
        Pi(
          t,
          e,
          l,
          We(t)
        );
    } catch (H) {
      Pi(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: H },
        We()
      );
    } finally {
      ut.p = u, o !== null && _.types !== null && (o.types = _.types), P.T = o;
    }
  }
  function Dy() {
  }
  function kf(t, e, a, l) {
    if (t.tag !== 5) throw Error(c(476));
    var i = od(t).queue;
    rd(
      t,
      i,
      e,
      qa,
      a === null ? Dy : function() {
        return md(t), a(l);
      }
    );
  }
  function od(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: qa,
      baseState: qa,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ia,
        lastRenderedState: qa
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ia,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function md(t) {
    var e = od(t);
    e.next === null && (e = t.alternate.memoizedState), Pi(
      t,
      e.next.queue,
      {},
      We()
    );
  }
  function Wf() {
    return he(mi);
  }
  function dd() {
    return $t().memoizedState;
  }
  function hd() {
    return $t().memoizedState;
  }
  function Ny(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = We();
          t = gl(a);
          var l = vl(e, t, a);
          l !== null && (Ue(l, e, a), Fi(l, e, a)), e = { cache: Af() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Uy(t, e, a) {
    var l = We();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Bc(t) ? pd(e, a) : (a = _f(t, e, a, l), a !== null && (Ue(a, t, l), yd(a, e, l)));
  }
  function _d(t, e, a) {
    var l = We();
    Pi(t, e, a, l);
  }
  function Pi(t, e, a, l) {
    var i = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Bc(t)) pd(e, i);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var o = e.lastRenderedState, _ = u(o, a);
          if (i.hasEagerState = !0, i.eagerState = _, Ke(_, o))
            return sc(t, e, i, 0), Ht === null && cc(), !1;
        } catch {
        } finally {
        }
      if (a = _f(t, e, i, l), a !== null)
        return Ue(a, t, l), yd(a, e, l), !0;
    }
    return !1;
  }
  function $f(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: qr(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Bc(t)) {
      if (e) throw Error(c(479));
    } else
      e = _f(
        t,
        a,
        l,
        2
      ), e !== null && Ue(e, t, 2);
  }
  function Bc(t) {
    var e = t.alternate;
    return t === rt || e !== null && e === rt;
  }
  function pd(t, e) {
    Kn = Ac = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function yd(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, g0(t, a);
    }
  }
  var Dc = {
    readContext: he,
    use: Cc,
    useCallback: Jt,
    useContext: Jt,
    useEffect: Jt,
    useImperativeHandle: Jt,
    useLayoutEffect: Jt,
    useInsertionEffect: Jt,
    useMemo: Jt,
    useReducer: Jt,
    useRef: Jt,
    useState: Jt,
    useDebugValue: Jt,
    useDeferredValue: Jt,
    useTransition: Jt,
    useSyncExternalStore: Jt,
    useId: Jt,
    useHostTransitionStatus: Jt,
    useFormState: Jt,
    useActionState: Jt,
    useOptimistic: Jt,
    useMemoCache: Jt,
    useCacheRefresh: Jt,
    useEffectEvent: Jt
  }, gd = {
    readContext: he,
    use: Cc,
    useCallback: function(t, e) {
      return xe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: he,
    useEffect: ed,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, Rc(
        4194308,
        4,
        id.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return Rc(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Rc(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = xe();
      e = e === void 0 ? null : e;
      var l = t();
      if (sn) {
        fl(!0);
        try {
          t();
        } finally {
          fl(!1);
        }
      }
      return a.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, a) {
      var l = xe();
      if (a !== void 0) {
        var i = a(e);
        if (sn) {
          fl(!0);
          try {
            a(e);
          } finally {
            fl(!1);
          }
        }
      } else i = e;
      return l.memoizedState = l.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, l.queue = t, t = t.dispatch = Uy.bind(
        null,
        rt,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = xe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Xf(t);
      var e = t.queue, a = _d.bind(null, rt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: Ff,
    useDeferredValue: function(t, e) {
      var a = xe();
      return Jf(a, t, e);
    },
    useTransition: function() {
      var t = Xf(!1);
      return t = rd.bind(
        null,
        rt,
        t.queue,
        !0,
        !1
      ), xe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = rt, i = xe();
      if (dt) {
        if (a === void 0)
          throw Error(c(407));
        a = a();
      } else {
        if (a = e(), Ht === null)
          throw Error(c(349));
        (gt & 127) !== 0 || Lm(l, e, a);
      }
      i.memoizedState = a;
      var u = { value: a, getSnapshot: e };
      return i.queue = u, ed(qm.bind(null, l, u, t), [
        t
      ]), l.flags |= 2048, Fn(
        9,
        { destroy: void 0 },
        Gm.bind(
          null,
          l,
          u,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = xe(), e = Ht.identifierPrefix;
      if (dt) {
        var a = Oa, l = Ca;
        a = (l & ~(1 << 32 - Ve(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = Ec++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = Cy++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Wf,
    useFormState: Wm,
    useActionState: Wm,
    useOptimistic: function(t) {
      var e = xe();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = $f.bind(
        null,
        rt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: qf,
    useCacheRefresh: function() {
      return xe().memoizedState = Ny.bind(
        null,
        rt
      );
    },
    useEffectEvent: function(t) {
      var e = xe(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((Rt & 2) !== 0)
          throw Error(c(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, vd = {
    readContext: he,
    use: Cc,
    useCallback: cd,
    useContext: he,
    useEffect: Zf,
    useImperativeHandle: ud,
    useInsertionEffect: ld,
    useLayoutEffect: nd,
    useMemo: sd,
    useReducer: Oc,
    useRef: td,
    useState: function() {
      return Oc(Ia);
    },
    useDebugValue: Ff,
    useDeferredValue: function(t, e) {
      var a = $t();
      return fd(
        a,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Oc(Ia)[0], e = $t().memoizedState;
      return [
        typeof t == "boolean" ? t : Ii(t),
        e
      ];
    },
    useSyncExternalStore: Ym,
    useId: dd,
    useHostTransitionStatus: Wf,
    useFormState: $m,
    useActionState: $m,
    useOptimistic: function(t, e) {
      var a = $t();
      return Xm(a, Ut, t, e);
    },
    useMemoCache: qf,
    useCacheRefresh: hd,
    useEffectEvent: ad
  }, wy = {
    readContext: he,
    use: Cc,
    useCallback: cd,
    useContext: he,
    useEffect: Zf,
    useImperativeHandle: ud,
    useInsertionEffect: ld,
    useLayoutEffect: nd,
    useMemo: sd,
    useReducer: Vf,
    useRef: td,
    useState: function() {
      return Vf(Ia);
    },
    useDebugValue: Ff,
    useDeferredValue: function(t, e) {
      var a = $t();
      return Ut === null ? Jf(a, t, e) : fd(
        a,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Vf(Ia)[0], e = $t().memoizedState;
      return [
        typeof t == "boolean" ? t : Ii(t),
        e
      ];
    },
    useSyncExternalStore: Ym,
    useId: dd,
    useHostTransitionStatus: Wf,
    useFormState: Pm,
    useActionState: Pm,
    useOptimistic: function(t, e) {
      var a = $t();
      return Ut !== null ? Xm(a, Ut, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: qf,
    useCacheRefresh: hd,
    useEffectEvent: ad
  };
  function If(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : U({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var Pf = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = We(), i = gl(l);
      i.payload = e, a != null && (i.callback = a), e = vl(t, i, l), e !== null && (Ue(e, t, l), Fi(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = We(), i = gl(l);
      i.tag = 1, i.payload = e, a != null && (i.callback = a), e = vl(t, i, l), e !== null && (Ue(e, t, l), Fi(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = We(), l = gl(a);
      l.tag = 2, e != null && (l.callback = e), e = vl(t, l, a), e !== null && (Ue(e, t, a), Fi(e, t, a));
    }
  };
  function Sd(t, e, a, l, i, u, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, u, o) : e.prototype && e.prototype.isPureReactComponent ? !Li(a, l) || !Li(i, u) : !0;
  }
  function Td(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && Pf.enqueueReplaceState(e, e.state, null);
  }
  function fn(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = U({}, a));
      for (var i in t)
        a[i] === void 0 && (a[i] = t[i]);
    }
    return a;
  }
  function bd(t) {
    uc(t);
  }
  function zd(t) {
    console.error(t);
  }
  function Ad(t) {
    uc(t);
  }
  function Nc(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function Ed(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function tr(t, e, a) {
    return a = gl(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      Nc(t, e);
    }, a;
  }
  function xd(t) {
    return t = gl(t), t.tag = 3, t;
  }
  function Cd(t, e, a, l) {
    var i = a.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = l.value;
      t.payload = function() {
        return i(u);
      }, t.callback = function() {
        Ed(e, a, l);
      };
    }
    var o = a.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      Ed(e, a, l), typeof i != "function" && (Cl === null ? Cl = /* @__PURE__ */ new Set([this]) : Cl.add(this));
      var _ = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function Hy(t, e, a, l, i) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && tn(
        e,
        a,
        i,
        !0
      ), a = _e.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return be === null ? ts() : a.alternate === null && kt === 0 && (kt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = i, l === vc ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), Yr(t, l, i)), !1;
          case 22:
            return a.flags |= 65536, l === vc ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), Yr(t, l, i)), !1;
        }
        throw Error(c(435, a.tag));
      }
      return Yr(t, l, i), ts(), !1;
    }
    if (dt)
      return e = _e.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, l !== Sf && (t = Error(c(422), { cause: l }), ji(ca(t, a)))) : (l !== Sf && (e = Error(c(423), {
        cause: l
      }), ji(
        ca(e, a)
      )), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, l = ca(l, a), i = tr(
        t.stateNode,
        l,
        i
      ), Mf(t, i), kt !== 4 && (kt = 2)), !1;
    var u = Error(c(520), { cause: l });
    if (u = ca(u, a), cu === null ? cu = [u] : cu.push(u), kt !== 4 && (kt = 2), e === null) return !0;
    l = ca(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = i & -i, a.lanes |= t, t = tr(a.stateNode, l, t), Mf(a, t), !1;
        case 1:
          if (e = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Cl === null || !Cl.has(u))))
            return a.flags |= 65536, i &= -i, a.lanes |= i, i = xd(i), Cd(
              i,
              t,
              a,
              l
            ), Mf(a, i), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var er = Error(c(461)), ee = !1;
  function ie(t, e, a, l) {
    e.child = t === null ? Bm(e, null, a, l) : cn(
      e,
      t.child,
      a,
      l
    );
  }
  function Od(t, e, a, l, i) {
    a = a.render;
    var u = e.ref;
    if ("ref" in l) {
      var o = {};
      for (var _ in l)
        _ !== "ref" && (o[_] = l[_]);
    } else o = l;
    return en(e), l = Qf(
      t,
      e,
      a,
      o,
      u,
      i
    ), _ = Yf(), t !== null && !ee ? (Lf(t, e, i), Pa(t, e, i)) : (dt && _ && mc(e), e.flags |= 1, ie(t, e, l, i), e.child);
  }
  function Rd(t, e, a, l, i) {
    if (t === null) {
      var u = a.type;
      return typeof u == "function" && !pf(u) && u.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = u, Md(
        t,
        e,
        u,
        l,
        i
      )) : (t = rc(
        a.type,
        null,
        l,
        e,
        e.mode,
        i
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !fr(t, i)) {
      var o = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Li, a(o, l) && t.ref === e.ref)
        return Pa(t, e, i);
    }
    return e.flags |= 1, t = Fa(u, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Md(t, e, a, l, i) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Li(u, l) && t.ref === e.ref)
        if (ee = !1, e.pendingProps = l = u, fr(t, i))
          (t.flags & 131072) !== 0 && (ee = !0);
        else
          return e.lanes = t.lanes, Pa(t, e, i);
    }
    return ar(
      t,
      e,
      a,
      l,
      i
    );
  }
  function Bd(t, e, a, l) {
    var i = l.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, i = 0; l !== null; )
            i = i | l.lanes | l.childLanes, l = l.sibling;
          l = i & ~u;
        } else l = 0, e.child = null;
        return Dd(
          t,
          e,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && yc(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Um(e, u) : Df(), wm(e);
      else
        return l = e.lanes = 536870912, Dd(
          t,
          e,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (yc(e, u.cachePool), Um(e, u), bl(), e.memoizedState = null) : (t !== null && yc(e, null), Df(), bl());
    return ie(t, e, i, a), e.child;
  }
  function tu(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Dd(t, e, a, l, i) {
    var u = xf();
    return u = u === null ? null : { parent: Pt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, t !== null && yc(e, null), Df(), wm(e), t !== null && tn(t, e, l, !0), e.childLanes = i, null;
  }
  function Uc(t, e) {
    return e = wc(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Nd(t, e, a) {
    return cn(e, t.child, null, a), t = Uc(e, e.pendingProps), t.flags |= 2, Ze(e), e.memoizedState = null, t;
  }
  function Qy(t, e, a) {
    var l = e.pendingProps, i = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (dt) {
        if (l.mode === "hidden")
          return t = Uc(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, tu(null, t);
        if (Uf(e), (t = Gt) ? (t = i1(
          t,
          ra
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ml !== null ? { id: Ca, overflow: Oa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = pm(t), a.return = e, e.child = a, ce = e, Gt = null)) : t = null, t === null) throw hl(e);
        return e.lanes = 536870912, null;
      }
      return Uc(e, l);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var o = u.dehydrated;
      if (Uf(e), i)
        if (e.flags & 256)
          e.flags &= -257, e = Nd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(c(558));
      else if (ee || tn(t, e, a, !1), i = (a & t.childLanes) !== 0, ee || i) {
        if (Sl.current === null) {
          if (l = Ht, l !== null && (o = v0(l, a), o !== 0 && o !== u.retryLane))
            throw u.retryLane = o, Wl(t, o), Ue(l, t, o), er;
          ts();
        }
        e = Nd(
          t,
          e,
          a
        );
      } else
        t = u.treeContext, Gt = ma(o.nextSibling), ce = e, dt = !0, dl = null, ra = !1, t !== null && vm(e, t), e = Uc(e, l), e.flags |= 134221824;
      return e;
    }
    return t = Fa(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Jn(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(c(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function ar(t, e, a, l, i) {
    return en(e), a = Qf(
      t,
      e,
      a,
      l,
      void 0,
      i
    ), l = Yf(), t !== null && !ee ? (Lf(t, e, i), Pa(t, e, i)) : (dt && l && mc(e), e.flags |= 1, ie(t, e, a, i), e.child);
  }
  function Ud(t, e, a, l, i, u) {
    return en(e), e.updateQueue = null, a = Qm(
      e,
      l,
      a,
      i
    ), Hm(t), l = Yf(), t !== null && !ee ? (Lf(t, e, u), Pa(t, e, u)) : (dt && l && mc(e), e.flags |= 1, ie(t, e, a, u), e.child);
  }
  function wd(t, e, a, l, i) {
    if (en(e), e.stateNode === null) {
      var u = Yn, o = a.contextType;
      typeof o == "object" && o !== null && (u = he(o)), u = new a(l, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Pf, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = l, u.state = e.memoizedState, u.refs = {}, Of(e), o = a.contextType, u.context = typeof o == "object" && o !== null ? he(o) : Yn, u.state = e.memoizedState, o = a.getDerivedStateFromProps, typeof o == "function" && (If(
        e,
        a,
        o,
        l
      ), u.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (o = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), o !== u.state && Pf.enqueueReplaceState(u, u.state, null), ki(e, l, u, i), Ji(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      u = e.stateNode;
      var _ = e.memoizedProps, S = fn(a, _);
      u.props = S;
      var O = u.context, D = a.contextType;
      o = Yn, typeof D == "object" && D !== null && (o = he(D));
      var H = a.getDerivedStateFromProps;
      D = typeof H == "function" || typeof u.getSnapshotBeforeUpdate == "function", _ = e.pendingProps !== _, D || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (_ || O !== o) && Td(
        e,
        u,
        l,
        o
      ), yl = !1;
      var E = e.memoizedState;
      u.state = E, ki(e, l, u, i), Ji(), O = e.memoizedState, _ || E !== O || yl ? (typeof H == "function" && (If(
        e,
        a,
        H,
        l
      ), O = e.memoizedState), (S = yl || Sd(
        e,
        a,
        S,
        l,
        E,
        O,
        o
      )) ? (D || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = O), u.props = l, u.state = O, u.context = o, l = S) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      u = e.stateNode, Rf(t, e), o = e.memoizedProps, D = fn(a, o), u.props = D, H = e.pendingProps, E = u.context, O = a.contextType, S = Yn, typeof O == "object" && O !== null && (S = he(O)), _ = a.getDerivedStateFromProps, (O = typeof _ == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== H || E !== S) && Td(
        e,
        u,
        l,
        S
      ), yl = !1, E = e.memoizedState, u.state = E, ki(e, l, u, i), Ji();
      var M = e.memoizedState;
      o !== H || E !== M || yl || t !== null && t.dependencies !== null && _c(t.dependencies) ? (typeof _ == "function" && (If(
        e,
        a,
        _,
        l
      ), M = e.memoizedState), (D = yl || Sd(
        e,
        a,
        D,
        l,
        E,
        M,
        S
      ) || t !== null && t.dependencies !== null && _c(t.dependencies)) ? (O || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, M, S), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        M,
        S
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = M), u.props = l, u.state = M, u.context = S, l = D) : (typeof u.componentDidUpdate != "function" || o === t.memoizedProps && E === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && E === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return u = l, Jn(t, e), l = (e.flags & 128) !== 0, u || l ? (u = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && l ? (e.child = cn(
      e,
      t.child,
      null,
      i
    ), e.child = cn(
      e,
      null,
      a,
      i
    )) : ie(t, e, a, i), e.memoizedState = u.state, t = e.child) : t = Pa(
      t,
      e,
      i
    ), t;
  }
  function Hd(t, e, a, l) {
    return Il(), e.flags |= 256, ie(t, e, a, l), e.child;
  }
  var lr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function nr(t) {
    return { baseLanes: t, cachePool: Em() };
  }
  function ir(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= ke), t;
  }
  function Qd(t, e, a) {
    var l = e.pendingProps, i = !1, u = (e.flags & 128) !== 0, o;
    if ((o = u) || (o = t !== null && t.memoizedState === null ? !1 : (pe.current & 2) !== 0), o && (i = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (dt) {
        if (i ? Tl(e) : bl(), (t = Gt) ? (t = i1(
          t,
          ra
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: ml !== null ? { id: Ca, overflow: Oa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = pm(t), a.return = e, e.child = a, ce = e, Gt = null)) : t = null, t === null) throw hl(e);
        return no(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, i ? (bl(), i = e.mode, u = wc(
        { mode: "hidden", children: u },
        i
      ), l = $l(
        l,
        i,
        a,
        null
      ), u.return = e, l.return = e, u.sibling = l, e.child = u, l = e.child, l.memoizedState = nr(a), l.childLanes = ir(
        t,
        o,
        a
      ), e.memoizedState = lr, tu(null, l)) : (Tl(e), ur(e, u));
    }
    var _ = t.memoizedState;
    if (_ !== null) {
      var S = _.dehydrated;
      if (S !== null)
        return Yy(
          t,
          e,
          u,
          o,
          l,
          S,
          _,
          a
        );
    }
    return i ? (bl(), i = l.fallback, u = e.mode, _ = t.child, S = _.sibling, l = Fa(_, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = _.subtreeFlags & 1206910976, S !== null ? i = Fa(S, i) : (i = $l(
      i,
      u,
      a,
      null
    ), i.flags |= 2), i.return = e, l.return = e, l.sibling = i, e.child = l, tu(null, l), l = e.child, i = t.child.memoizedState, i === null ? i = nr(a) : (u = i.cachePool, u !== null ? (_ = Pt._currentValue, u = u.parent !== _ ? { parent: _, pool: _ } : u) : u = Em(), i = {
      baseLanes: i.baseLanes | a,
      cachePool: u
    }), l.memoizedState = i, l.childLanes = ir(
      t,
      o,
      a
    ), e.memoizedState = lr, tu(t.child, l)) : (Tl(e), a = t.child, t = a.sibling, a = Fa(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function ur(t, e) {
    return e = wc(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function wc(t, e) {
    return t = Me(22, t, null, e), t.lanes = 0, t;
  }
  function Hc(t, e, a) {
    return cn(e, t.child, null, a), t = ur(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Yy(t, e, a, l, i, u, o, _) {
    if (a)
      return e.flags & 256 ? (Tl(e), e.flags &= -257, Hc(
        t,
        e,
        _
      )) : e.memoizedState !== null ? (bl(), e.child = t.child, e.flags |= 128, null) : (bl(), u = i.fallback, o = e.mode, i = wc(
        { mode: "visible", children: i.children },
        o
      ), u = $l(
        u,
        o,
        _,
        null
      ), u.flags |= 2, i.return = e, u.return = e, i.sibling = u, e.child = i, cn(e, t.child, null, _), i = e.child, i.memoizedState = nr(_), i.childLanes = ir(
        t,
        l,
        _
      ), e.memoizedState = lr, tu(null, i));
    if (Tl(e), no(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var S = l.dgst;
      return l = S, l !== "" && (i = Error(c(419)), i.stack = "", i.digest = l, ji({ value: i, source: null, stack: null })), Hc(
        t,
        e,
        _
      );
    }
    if (ee || tn(t, e, _, !1), l = (_ & t.childLanes) !== 0, ee || l) {
      if (Sl.current !== null)
        return Hc(
          t,
          e,
          _
        );
      if (l = Ht, l !== null && (i = v0(
        l,
        _
      ), i !== 0 && i !== o.retryLane))
        throw o.retryLane = i, Wl(t, i), Ue(l, t, i), er;
      return lo(u) || ts(), Hc(
        t,
        e,
        _
      );
    }
    return lo(u) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, Gt = ma(u.nextSibling), ce = e, dt = !0, dl = null, ra = !1, t !== null && vm(e, t), e = ur(
      e,
      i.children
    ), e.flags |= 134221824, e);
  }
  function Yd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), hc(t.return, e, a);
  }
  function Ld(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && zc(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Qc(t, e, a, l, i, u) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: i,
      treeForkCount: u
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = l, o.tail = a, o.tailMode = i, o.treeForkCount = u);
  }
  function cr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function sr(t, e, a) {
    var l = e.pendingProps, i = l.revealOrder, u = l.tail;
    l = l.children;
    var o = pe.current;
    if (e.flags & 128)
      return Wi(e, o), null;
    var _ = (o & 2) !== 0;
    if (_ ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Wi(e, o), i === "backwards" && t !== null ? (cr(t), ie(t, e, l, a), cr(t)) : ie(t, e, l, a), l = dt ? qi : 0, !_ && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Yd(t, a, e);
        else if (t.tag === 19)
          Yd(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (i) {
      case "backwards":
        a = Ld(e.child), a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null, cr(e)), Qc(
          e,
          !0,
          i,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, i = e.child, e.child = null; i !== null; ) {
          if (t = i.alternate, t !== null && zc(t) === null) {
            e.child = i;
            break;
          }
          t = i.sibling, i.sibling = a, a = i, i = t;
        }
        Qc(
          e,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        Qc(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        a = Ld(e.child), a === null ? (i = e.child, e.child = null) : (i = a.sibling, a.sibling = null), Qc(
          e,
          !1,
          i,
          a,
          u,
          l
        );
    }
    return e.child;
  }
  function Gd(t, e, a) {
    var l = e.pendingProps;
    return _l(e, e.type, l.value), ie(t, e, l.children, a), e.child;
  }
  function Pa(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), xl |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (tn(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(c(153));
    if (e.child !== null) {
      for (t = e.child, a = Fa(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = Fa(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function fr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && _c(t)));
  }
  function Ly(t, e, a) {
    switch (e.tag) {
      case 3:
        ju(e, e.stateNode.containerInfo), _l(e, Pt, t.memoizedState.cache), Il();
        break;
      case 27:
      case 5:
        ws(e);
        break;
      case 4:
        ju(e, e.stateNode.containerInfo);
        break;
      case 10:
        _l(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Uf(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return Tl(e), e.flags |= 128, null;
          l = tn(
            t,
            e,
            a,
            !1
          );
          var i = e.child.childLanes;
          return l || (a & i) !== 0 ? Qd(t, e, a) : (Tl(e), t = Pa(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        Tl(e);
        break;
      case 19:
        if (e.flags & 128)
          return sr(
            t,
            e,
            a
          );
        if (i = (t.flags & 128) !== 0, l = (a & e.childLanes) !== 0, l || (tn(
          t,
          e,
          a,
          !1
        ), l = (a & e.childLanes) !== 0), i) {
          if (l)
            return sr(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Wi(e, pe.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, Bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        _l(e, Pt, t.memoizedState.cache);
    }
    return Pa(t, e, a);
  }
  function qd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ee = !0;
      else {
        if (!fr(t, a) && (e.flags & 128) === 0)
          return ee = !1, Ly(
            t,
            e,
            a
          );
        ee = (t.flags & 131072) !== 0;
      }
    else
      ee = !1, dt && (e.flags & 1048576) !== 0 && gm(e, qi, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = nn(e.elementType), e.type = t, typeof t == "function")
            pf(t) ? (l = fn(t, l), e.tag = 1, e = wd(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = ar(
              null,
              e,
              t,
              l,
              a
            ));
          else {
            if (t != null) {
              var i = t.$$typeof;
              if (i === Y) {
                e.tag = 11, e = Od(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (i === et) {
                e.tag = 14, e = Rd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (i === st) {
                e.tag = 10, e.type = t, e = Gd(
                  null,
                  e,
                  a
                );
                break t;
              }
            }
            throw e = xt(t) || t, Error(c(306, e, ""));
          }
        }
        return e;
      case 0:
        return ar(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return l = e.type, i = fn(
          l,
          e.pendingProps
        ), wd(
          t,
          e,
          l,
          i,
          a
        );
      case 3:
        t: {
          if (ju(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(c(387));
          l = e.pendingProps;
          var u = e.memoizedState;
          i = u.element, Rf(t, e), ki(e, l, null, a);
          var o = e.memoizedState;
          if (l = o.cache, _l(e, Pt, l), l !== u.cache && zf(
            e,
            [Pt],
            a,
            !0
          ), Ji(), l = o.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Hd(
                t,
                e,
                l,
                a
              );
              break t;
            } else if (l !== i) {
              i = ca(
                Error(c(424)),
                e
              ), ji(i), e = Hd(
                t,
                e,
                l,
                a
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Gt = ma(t.firstChild), ce = e, dt = !0, dl = null, ra = !0, a = Bm(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (Il(), l === i) {
              e = Pa(
                t,
                e,
                a
              );
              break t;
            }
            ie(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Jn(t, e), t === null ? (a = m1(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : dt || (e.stateNode = Kh(
          e.type,
          e.pendingProps,
          cl.current,
          e
        )) : e.memoizedState = m1(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ws(e), t === null && dt && (l = e.stateNode = s1(
          e.type,
          e.pendingProps,
          cl.current
        ), ce = e, ra = !0, i = Gt, Ml(e.type) ? (io = i, Gt = ma(l.firstChild)) : Gt = i), ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), Jn(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && dt && ((i = l = Gt) && (l = N3(
          l,
          e.type,
          e.pendingProps,
          ra
        ), l !== null ? (e.stateNode = l, ce = e, Gt = ma(l.firstChild), ra = !1, i = !0) : i = !1), i || hl(e)), ws(e), i = e.type, u = e.pendingProps, o = t !== null ? t.memoizedProps : null, l = u.children, Wr(i, u) ? l = null : o !== null && Wr(i, o) && (e.flags |= 32), e.memoizedState !== null && (i = Qf(
          t,
          e,
          Oy,
          null,
          null,
          a
        ), mi._currentValue = i), Jn(t, e), ie(t, e, l, a), e.child;
      case 6:
        return t === null && dt && ((t = a = Gt) && (a = U3(
          a,
          e.pendingProps,
          ra
        ), a !== null ? (e.stateNode = a, ce = e, Gt = null, t = !0) : t = !1), t || hl(e)), null;
      case 13:
        return Qd(t, e, a);
      case 4:
        return ju(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = cn(
          e,
          null,
          l,
          a
        ) : ie(t, e, l, a), e.child;
      case 11:
        return Od(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, Jn(t, e), ie(t, e, l, a), e.child;
      case 8:
        return ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return Gd(t, e, a);
      case 9:
        return i = e.type._context, l = e.pendingProps.children, en(e), i = he(i), l = l(i), e.flags |= 1, ie(t, e, l, a), e.child;
      case 14:
        return Rd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return Md(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return sr(t, e, a);
      case 31:
        return Qy(t, e, a);
      case 22:
        return Bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return en(e), l = he(Pt), t === null ? (i = xf(), i === null && (i = Ht, u = Af(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= a), i = u), e.memoizedState = { parent: l, cache: i }, Of(e), _l(e, Pt, i)) : ((t.lanes & a) !== 0 && (Rf(t, e), ki(e, null, null, a), Ji()), i = t.memoizedState, u = e.memoizedState, i.parent !== l ? (i = { parent: l, cache: l }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), _l(e, Pt, l)) : (l = u.cache, _l(e, Pt, l), l !== i.cache && zf(
          e,
          [Pt],
          a,
          !0
        ))), ie(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : dt && mc(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : Jn(t, e), ie(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(c(156, e.tag));
  }
  function tl(t) {
    t.flags |= 4;
  }
  function rr(t, e, a, l, i) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = a === null ? p1(e, l) : p1(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (t.flags |= 16777216, (i & 335544128) === i)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (bh()) t.flags |= 8192;
        else
          throw un = vc, Cf;
    } else t.flags &= -16777217;
  }
  function jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !y1(e))
      if (bh()) t.flags |= 8192;
      else
        throw un = vc, Cf;
  }
  function Yc(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? p0() : 536870912, t.lanes |= e, Pn |= e);
  }
  function eu(t, e) {
    if (!dt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var i = t.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags & 1206910976, l |= i.flags & 1206910976, i.return = t, i = i.sibling;
    else
      for (i = t.child; i !== null; )
        a |= i.lanes | i.childLanes, l |= i.subtreeFlags, l |= i.flags, i.return = t, i = i.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function Gy(t, e, a) {
    var l = e.pendingProps;
    switch (vf(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qt(e), null;
      case 1:
        return qt(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Wa(Pt), En(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (qn(e) ? tl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Tf())), qt(e), null;
      case 26:
        var i = e.type, u = e.memoizedState;
        return t === null ? (tl(e), u !== null ? (qt(e), jd(e, u)) : (qt(e), rr(
          e,
          i,
          null,
          l,
          a
        ))) : u ? u !== t.memoizedState ? (tl(e), qt(e), jd(e, u)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && tl(e), qt(e), rr(
          e,
          i,
          t,
          l,
          a
        )), null;
      case 27:
        if (Vu(e), a = cl.current, i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && tl(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ea.current, qn(e) ? Sm(e) : (t = s1(i, l, a), e.stateNode = t, tl(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Vu(e), i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && tl(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(c(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Ea.current, qn(e))
            Sm(e);
          else {
            var o = mu(
              cl.current
            );
            switch (u) {
              case 1:
                u = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    u = o.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof l.is == "string" ? o.createElement("select", {
                      is: l.is
                    }) : o.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? o.createElement(i, { is: l.is }) : o.createElement(i);
                }
            }
            u[de] = e, u[Re] = l;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                u.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === e) break t;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === e)
                  break t;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            e.stateNode = u;
            t: switch (ge(u, i, l), i) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && tl(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, rr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && tl(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(c(166));
          if (t = cl.current, qn(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, i = ce, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  l = i.memoizedProps;
              }
            t[de] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || qh(t.nodeValue, a)), t || hl(e, !0);
          } else
            t = mu(t).createTextNode(
              l
            ), t[de] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = qn(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(c(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(c(557));
              t[de] = e;
            } else
              Il(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            a = Tf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (Ze(e), e) : (Ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(c(558));
        }
        return qt(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (i = qn(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!i) throw Error(c(318));
              if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(c(317));
              i[de] = e;
            } else
              Il(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), i = !1;
          } else
            i = Tf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return e.flags & 256 ? (Ze(e), e) : (Ze(e), null);
        }
        return Ze(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, i = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (i = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== i && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Yc(e, e.updateQueue), qt(e), null);
      case 4:
        return En(), t === null && Kr(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return Wa(e.type), qt(e), null;
      case 19:
        if (wf(e), l = e.memoizedState, l === null) return qt(e), null;
        if (i = (e.flags & 128) !== 0, u = l.rendering, u === null)
          if (i) eu(l, !1);
          else {
            if (kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = zc(t), u !== null) {
                  for (e.flags |= 128, eu(l, !1), t = u.updateQueue, e.updateQueue = t, Yc(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    _m(a, t), a = a.sibling;
                  return Wi(
                    e,
                    pe.current & 1 | 2
                  ), dt && Ja(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && qe() > Wc && (e.flags |= 128, i = !0, eu(l, !1), e.lanes = 4194304);
          }
        else {
          if (!i)
            if (t = zc(u), t !== null) {
              if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, Yc(e, t), eu(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !dt)
                return qt(e), null;
            } else
              2 * qe() - l.renderingStartTime > Wc && a !== 536870912 && (e.flags |= 128, i = !0, eu(l, !1), e.lanes = 4194304);
          l.isBackwards ? (u.sibling = e.child, e.child = u) : (t = l.last, t !== null ? t.sibling = u : e.child = u, l.last = u);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (a = t; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = qe(), t.sibling = null, u = pe.current, u = i ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || dt ? Wi(e, u) : (a = u, Lt(_e, e), Lt(pe, a), be === null && (be = e)), dt && Ja(e, l.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return Ze(e), Nf(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), a = e.updateQueue, a !== null && Yc(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && me(ln), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Wa(Pt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(c(156, e.tag));
  }
  function qy(t, e) {
    switch (vf(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Wa(Pt), En(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Vu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ze(e), e.alternate === null)
            throw Error(c(340));
          Il();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ze(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(c(340));
          Il();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return wf(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return En(), null;
      case 10:
        return Wa(e.type), null;
      case 22:
      case 23:
        return Ze(e), Nf(), t !== null && me(ln), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Wa(Pt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(t, e) {
    switch (vf(e), e.tag) {
      case 3:
        Wa(Pt), En();
        break;
      case 26:
      case 27:
      case 5:
        Vu(e);
        break;
      case 4:
        En();
        break;
      case 31:
        e.memoizedState !== null && Ze(e);
        break;
      case 13:
        Ze(e);
        break;
      case 19:
        wf(e);
        break;
      case 10:
        Wa(e.type);
        break;
      case 22:
      case 23:
        Ze(e), Nf(), t !== null && me(ln);
        break;
      case 24:
        Wa(Pt);
    }
  }
  function au(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var u = a.create, o = a.inst;
            l = u(), o.destroy = l;
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (_) {
      Dt(e, e.return, _);
    }
  }
  function zl(t, e, a) {
    try {
      var l = e.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            var o = l.inst, _ = o.destroy;
            if (_ !== void 0) {
              o.destroy = void 0, i = e;
              var S = a, O = _;
              try {
                O();
              } catch (D) {
                Dt(
                  i,
                  S,
                  D
                );
              }
            }
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (D) {
      Dt(e, e.return, D);
    }
  }
  function Xd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        Nm(e, a);
      } catch (l) {
        Dt(t, t.return, l);
      }
    }
  }
  function Kd(t, e, a) {
    a.props = fn(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Dt(t, e, l);
    }
  }
  function Ra(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var i = t.stateNode, u = Ka(t.memoizedProps, i);
            (i.ref === null || i.ref.name !== u) && (i.ref = Ih(u)), l = i.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new $e(t);
              v(
                t.child,
                !1,
                B3,
                o,
                void 0,
                void 0
              ), t.stateNode = o;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (_) {
      Dt(t, e, _);
    }
  }
  function ye(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (i) {
          Dt(t, e, i);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (i) {
          Dt(t, e, i);
        }
      else a.current = null;
  }
  function Lc(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        n1(
          t.stateNode,
          e[a]
        );
  }
  function Zd(t) {
    for (var e = t.return; e !== null && (mr(e) && n1(t.stateNode, e.stateNode), !or(e)); )
      e = e.return;
  }
  function lu(t) {
    for (var e = t.return; e !== null && (mr(e) && D3(t.stateNode, e.stateNode), !or(e)); )
      e = e.return;
  }
  function or(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function mr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function dr(t) {
    var e = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (i) {
      Dt(t, t.return, i);
    }
  }
  function hr(t, e, a) {
    try {
      var l = t.stateNode;
      d3(l, t.type, a, e), l[Re] = e;
    } catch (i) {
      Dt(t, t.return, i);
    }
  }
  function Fd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ml(t.type) || t.tag === 4;
  }
  function _r(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Fd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ml(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function pr(t, e, a, l) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(i, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(i), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = xa)), Lc(t, l), Ct = !0;
    else if (i !== 4 && (i === 27 && (Lc(t, l), l = null, Ml(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (pr(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        pr(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Gc(t, e, a, l) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? a.insertBefore(i, e) : a.appendChild(i), Lc(t, l), Ct = !0;
    else if (i !== 4 && (i === 27 && (Lc(t, l), l = null, Ml(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (Gc(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Gc(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Jd(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, i = e.attributes; i.length; )
        e.removeAttributeNode(i[0]);
      ge(e, l, a), e[de] = t, e[Re] = a;
    } catch (u) {
      Dt(t, t.return, u);
    }
  }
  var qc = !1, Fe = null;
  function kd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (qc = !0);
  }
  var Ma = null;
  function Wd() {
    var t = Ma;
    return Ma = null, t;
  }
  var Be = 0;
  function kn(t, e, a, l, i) {
    return Be = 0, $d(
      t.child,
      e,
      a,
      l,
      i
    );
  }
  function $d(t, e, a, l, i) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (l !== null) {
          var _ = Pr(o);
          l.push(_), _.view && (u = !0);
        } else
          u || Pr(o).view && (u = !0);
        qc = !0, Wh(
          o,
          Be === 0 ? e : e + "_" + Be,
          a
        ), Be++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i || $d(
        t.child,
        e,
        a,
        l,
        i
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function Ba(t, e) {
    for (; t !== null; )
      t.tag === 5 ? $h(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ba(
        t.child,
        e
      )), t = t.sibling;
  }
  function jc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (jc(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(c(544));
          var a = e.name;
          e = Za(e.default, e.share), e !== "none" && (kn(
            t,
            a,
            e,
            null,
            !1
          ) || Ba(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function yr(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, i = Ka(l, a), u = Za(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? kn(t, i, u, null, !1) ? (jc(t), a.paired || e || li(t, l.onEnter)) : Ba(t.child, !1) : jc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        yr(t, e), t = t.sibling;
    else jc(t);
  }
  function gr(t) {
    if (Fe !== null && Fe.size !== 0) {
      var e = Fe;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var i = e.get(l);
                if (i !== void 0) {
                  var u = Za(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && (kn(
                    t,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, i.paired = u, u.paired = i, li(t, a.onShare)) : Ba(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            gr(t);
          }
          t = t.sibling;
        }
    }
  }
  function vr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = Ka(e, t.stateNode), l = Fe !== null ? Fe.get(a) : void 0, i = Za(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      i !== "none" && (kn(t, a, i, null, !1) ? l !== void 0 ? (i = t.stateNode, l.paired = i, i.paired = l, Fe.delete(a), li(t, e.onShare)) : li(t, e.onExit) : Ba(t.child, !1)), Fe !== null && gr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        vr(t), t = t.sibling;
    else
      Fe !== null && gr(t);
  }
  function Id(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = Ka(e, t.stateNode);
        e = Za(e.default, e.update), t.flags &= -5, e !== "none" && kn(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Id(t);
      t = t.sibling;
    }
  }
  function Sr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Ba(t.child, !1));
          }
          Sr(t);
        }
        t = t.sibling;
      }
  }
  function Vc(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ba(t.child, !1), Sr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vc(t), t = t.sibling;
    else Sr(t);
  }
  function Pd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ba(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Pd(t), t = t.sibling;
  }
  function Tr(t, e, a, l, i, u, o) {
    for (var _ = !1; e !== null; ) {
      if (e.tag === 5) {
        var S = e.stateNode;
        if (u !== null && Be < u.length) {
          var O = u[Be], D = Pr(S);
          (O.view || D.view) && (_ = !0);
          var H;
          if (H = (t.flags & 4) === 0)
            if (D.clip) H = !0;
            else {
              H = O.rect;
              var E = D.rect;
              H = H.y !== E.y || H.x !== E.x || H.height !== E.height || H.width !== E.width;
            }
          H && (t.flags |= 4), D.abs ? D = !O.abs : (O = O.rect, D = D.rect, D = O.height !== D.height || O.width !== D.width), D && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Wh(
          S,
          Be === 0 ? a : a + "_" + Be,
          i
        ), _ && (t.flags & 4) !== 0 || (Ma === null && (Ma = []), Ma.push(
          S,
          Be === 0 ? l : l + "_" + Be,
          e.memoizedProps
        )), Be++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : Tr(
        t,
        e.child,
        a,
        l,
        i,
        u,
        o
      ) && (_ = !0));
      e = e.sibling;
    }
    return _;
  }
  function th(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, i = Ka(a, l), u = Za(a.default, a.update), o;
        o = t.memoizedState, t.memoizedState = null, l = t;
        var _ = t.child;
        Be = 0, i = Tr(
          l,
          _,
          i,
          i,
          u,
          o,
          !1
        ), (t.flags & 4) !== 0 && i && li(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && th(t);
      t = t.sibling;
    }
  }
  var se = !1, Mt = !1, Da = !1, br = !1, eh = typeof WeakSet == "function" ? WeakSet : Set, fe = null, Na = !1, nu = !1, Xc = !1, zr = !1;
  function jy(t, e, a) {
    if (t = t.containerInfo, Jr = di, t = im(t), ff(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var i = l.getSelection && l.getSelection();
          if (i && i.rangeCount !== 0) {
            l = i.anchorNode;
            var u = i.anchorOffset, o = i.focusNode;
            i = i.focusOffset;
            try {
              l.nodeType, o.nodeType;
            } catch {
              l = null;
              break t;
            }
            var _ = 0, S = -1, O = -1, D = 0, H = 0, E = t, M = null;
            e: for (; ; ) {
              for (var J; E !== l || u !== 0 && E.nodeType !== 3 || (S = _ + u), E !== o || i !== 0 && E.nodeType !== 3 || (O = _ + i), E.nodeType === 3 && (_ += E.nodeValue.length), (J = E.firstChild) !== null; )
                M = E, E = J;
              for (; ; ) {
                if (E === t) break e;
                if (M === l && ++D === u && (S = _), M === o && ++H === i && (O = _), (J = E.nextSibling) !== null) break;
                E = M, M = E.parentNode;
              }
              E = J;
            }
            l = S === -1 || O === -1 ? null : { start: S, end: O };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (kr = { focusedElem: t, selectionRange: l }, di = !1, a = (a & 335544064) === a, fe = e, e = a ? 9270 : 1024; fe !== null; ) {
      if (t = fe, a && (l = t.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && vr(l[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && kd(t), Kc(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && vr(l), Kc(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && kd(t), Kc(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, fe = l) : (a && Id(t), Kc(a));
      }
    }
    Fe = null;
  }
  function Kc(t) {
    for (; fe !== null; ) {
      var e = fe, a = t, l = e.alternate, i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && l !== null) {
            a = void 0, i = l.memoizedProps, l = l.memoizedState;
            var u = e.stateNode;
            try {
              var o = fn(
                e.type,
                i
              );
              a = u.getSnapshotBeforeUpdate(
                o,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = a;
            } catch (_) {
              Dt(e, e.return, _);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, a = l.nodeType, a === 9)
              ao(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ao(l);
                  break;
                default:
                  l.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          a && l !== null && (a = Ka(
            l.memoizedProps,
            l.stateNode
          ), i = e.memoizedProps, i = Za(i.default, i.update), i !== "none" && kn(
            l,
            a,
            i,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(c(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, fe = l;
        break;
      }
      fe = e.return;
    }
  }
  function ah(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        Ua(t, a), l & 4 && au(5, a);
        break;
      case 1:
        if (Ua(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Dt(a, a.return, o);
            }
          else {
            var i = fn(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                i,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Dt(
                a,
                a.return,
                o
              );
            }
          }
        l & 64 && Xd(a), l & 512 && Ra(a, a.return);
        break;
      case 3:
        if (Ua(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            Nm(t, e);
          } catch (o) {
            Dt(a, a.return, o);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Jd(a);
      case 26:
      case 5:
        Ua(t, a), e === null && l & 4 && dr(a), l & 512 && Ra(a, a.return);
        break;
      case 12:
        Ua(t, a);
        break;
      case 31:
        Ua(t, a), l & 4 && uh(t, a);
        break;
      case 13:
        Ua(t, a), l & 4 && ch(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = t3.bind(
          null,
          a
        ), w3(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || se, !l) {
          var u = e !== null && e.memoizedState !== null || Mt;
          e = se, i = Mt, se = l, (Mt = u) && !i ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Ta(
            t,
            a,
            l
          )) : Ua(t, a), se = e, Mt = i;
        }
        break;
      case 30:
        Ua(t, a), l & 512 && Ra(a, a.return);
        break;
      case 7:
        l & 512 && Ra(a, a.return);
      default:
        Ua(t, a);
    }
  }
  function Ar(t, e) {
    for (t = t.child; t !== null; )
      lh(t, e), t = t.sibling;
  }
  function lh(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (e) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var i = t.stateNode, u = t.memoizedProps.style, o = u != null && u.hasOwnProperty("display") ? u.display : null;
            i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (S) {
          Dt(t, t.return, S);
        }
        Er(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ct = !0;
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 18:
        try {
          var _ = t.stateNode;
          e ? kh(_, !0) : kh(t.stateNode, !1);
        } catch (S) {
          Dt(t, t.return, S);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Ar(t, e);
        break;
      default:
        Ar(t, e);
    }
  }
  function Er(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              lh(a, l);
              break t;
            case 22:
              a.memoizedState === null && Er(a, l);
              break t;
            default:
              Er(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function nh(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, nh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Wu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var jt = null, De = !1;
  function va(t, e, a) {
    for (a = a.child; a !== null; )
      ih(t, e, a), a = a.sibling;
  }
  function ih(t, e, a) {
    if (je && typeof je.onCommitFiberUnmount == "function")
      try {
        je.onCommitFiberUnmount(Ci, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        Mt || ye(a, e), va(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !Mt && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        Mt || ye(a, e), lu(a);
        var l = jt, i = De;
        Ml(a.type) && (jt = a.stateNode, De = !1), va(
          t,
          e,
          a
        ), f1(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), jt = l, De = i;
        break;
      case 5:
        Mt || ye(a, e), lu(a);
      case 6:
        if (a.tag === 6 && lu(a), l = jt, i = De, jt = null, va(
          t,
          e,
          a
        ), jt = l, De = i, jt !== null)
          if (De)
            try {
              (jt.nodeType === 9 ? jt.body : jt.nodeName === "HTML" ? jt.ownerDocument.body : jt).removeChild(a.stateNode), Ct = !0;
            } catch (u) {
              Dt(
                a,
                e,
                u
              );
            }
          else
            try {
              jt.removeChild(a.stateNode), Ct = !0;
            } catch (u) {
              Dt(
                a,
                e,
                u
              );
            }
        break;
      case 18:
        jt !== null && (De ? (t = jt, Jh(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), hi(t)) : Jh(jt, a.stateNode));
        break;
      case 4:
        l = jt, i = De, jt = a.stateNode.containerInfo, De = !0, va(
          t,
          e,
          a
        ), jt = l, De = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        zl(2, a, e), Mt || zl(4, a, e), va(
          t,
          e,
          a
        );
        break;
      case 1:
        Mt || (ye(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Kd(
          a,
          e,
          l
        )), va(
          t,
          e,
          a
        );
        break;
      case 21:
        va(
          t,
          e,
          a
        );
        break;
      case 22:
        Mt = (l = Mt) || a.memoizedState !== null, va(
          t,
          e,
          a
        ), Mt = l;
        break;
      case 30:
        ye(a, e), va(
          t,
          e,
          a
        );
        break;
      case 7:
        Mt || ye(a, e), va(
          t,
          e,
          a
        );
        break;
      default:
        va(
          t,
          e,
          a
        );
    }
  }
  function uh(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hi(t);
      } catch (a) {
        Dt(e, e.return, a);
      }
    }
  }
  function ch(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hi(t);
      } catch (a) {
        Dt(e, e.return, a);
      }
  }
  function Vy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new eh()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new eh()), e;
      default:
        throw Error(c(435, t.tag));
    }
  }
  function Zc(t, e) {
    var a = Vy(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var i = e3.bind(null, t, l);
        l.then(i, i);
      }
    });
  }
  function Ce(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i], o = t, _ = e, S = _;
        t: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Ml(S.type)) {
                jt = S.stateNode, De = !1;
                break t;
              }
              break;
            case 5:
              jt = S.stateNode, De = !1;
              break t;
            case 3:
            case 4:
              jt = S.stateNode.containerInfo, De = !0;
              break t;
          }
          S = S.return;
        }
        if (jt === null) throw Error(c(160));
        ih(o, _, u), jt = null, De = !1, o = u.alternate, o !== null && (o.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        sh(e, t, a), e = e.sibling;
  }
  var Sa = null;
  function sh(t, e, a) {
    var l = t.alternate, i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var o = l[u];
            o.ref.impl = o.nextImpl;
          }
        Ce(e, t, a), Oe(t), i & 4 && (zl(3, t, t.return), au(3, t), zl(5, t, t.return));
        break;
      case 1:
        Ce(e, t, a), Oe(t), i & 512 && (Mt || l === null || ye(l, l.return)), i & 64 && se && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (u = Sa, Ce(e, t, a), Oe(t), i & 512 && (Mt || l === null || ye(l, l.return)), i & 4)
          if (i = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (se)
                  t.stateNode = Kh(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, a = t.memoizedProps, i = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        l = i.getElementsByTagName("title")[0], (!l || l[Mi] || l[de] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = i.createElement(e), i.head.insertBefore(
                          l,
                          i.querySelector("head > title")
                        )), ge(l, e, a), l[de] = t, ue(l), e = l;
                        break t;
                      case "link":
                        if (u = _1(
                          "link",
                          "href",
                          i
                        ).get(e + (a.href || ""))) {
                          for (o = 0; o < u.length; o++)
                            if (l = u[o], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        l = i.createElement(e), ge(l, e, a), i.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = _1(
                          "meta",
                          "content",
                          i
                        ).get(e + (a.content || ""))) {
                          for (o = 0; o < u.length; o++)
                            if (l = u[o], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              u.splice(o, 1);
                              break e;
                            }
                        }
                        l = i.createElement(e), ge(l, e, a), i.head.appendChild(l);
                        break;
                      default:
                        throw Error(c(468, e));
                    }
                    l[de] = t, ue(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                se || fo(u, t.type, t.stateNode);
            else
              t.stateNode = h1(
                u,
                a,
                t.memoizedProps
              );
          else
            i !== a ? (i === null ? (e = l.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : i.count--, a === null ? se || fo(u, t.type, t.stateNode) : h1(u, a, t.memoizedProps)) : a === null && t.stateNode !== null && hr(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        Ce(e, t, a), Oe(t), i & 512 && (Mt || l === null || ye(l, l.return)), l !== null && i & 4 && hr(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = Da, Da = !1, Ce(e, t, a), Da = u, Oe(t), i & 512 && (Mt || l === null || ye(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Bn(e, ""), Ct = !0;
          } catch (D) {
            Dt(t, t.return, D);
          }
        }
        i & 4 && t.stateNode != null && (e = t.memoizedProps, hr(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), i & 1024 && (br = !0);
        break;
      case 6:
        if (Ce(e, t, a), Oe(t), i & 4) {
          if (t.stateNode === null)
            throw Error(c(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, Ct = !0;
          } catch (D) {
            Dt(t, t.return, D);
          }
        }
        break;
      case 3:
        if (Ct = !1, cs = null, u = Sa, Sa = du(e.containerInfo), Ce(e, t, a), Sa = u, Oe(t), i & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            hi(e.containerInfo);
          } catch (D) {
            Dt(t, t.return, D);
          }
        br && (br = !1, fh(t)), Ct = !1;
        break;
      case 4:
        i = Da, Da = se, l = R0(), u = Sa, Sa = du(
          t.stateNode.containerInfo
        ), Ce(e, t, a), Oe(t), Sa = u, Ct && nu && (Xc = !0), Ct = l, Da = i;
        break;
      case 12:
        Ce(e, t, a), Oe(t);
        break;
      case 31:
        Ce(e, t, a), Oe(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Zc(t, e)));
        break;
      case 13:
        Ce(e, t, a), Oe(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (kc = qe()), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Zc(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, o = l !== null && l.memoizedState !== null;
        var _ = se, S = Mt, O = Da;
        se = _ || u, Da = O || u, Mt = S || o, Ce(e, t, a), Mt = S, Da = O, se = _, Oe(t), i & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || l === null || o || se || Mt || (e = o || Mt, a = se, l = Mt, se = u || se, Mt = e, Al(t, 2), se = a, Mt = l), !u && Da || Ar(t, u)), i & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, Zc(t, a))));
        break;
      case 19:
        Ce(e, t, a), Oe(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Zc(t, e)));
        break;
      case 30:
        i & 512 && (Mt || l === null || ye(l, l.return)), i = R0(), u = nu, o = (a & 335544064) === a, _ = t.memoizedProps, nu = o && Za(
          _.default,
          _.update
        ) !== "none", Ce(e, t, a), Oe(t), o && l !== null && Ct && (t.flags |= 4), nu = u, Ct = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Mt || l === null || ye(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        Ce(e, t, a), Oe(t);
    }
  }
  function Oe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (Fd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var i = t.return; i !== null; ) {
          if (mr(i)) {
            var u = i.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (or(i)) break;
          i = i.return;
        }
        var o = l;
        if (a == null) throw Error(c(160));
        switch (a.tag) {
          case 27:
            var _ = a.stateNode, S = _r(t);
            Gc(
              t,
              S,
              _,
              o
            );
            break;
          case 5:
            var O = a.stateNode;
            a.flags & 32 && (Bn(O, ""), a.flags &= -33);
            var D = _r(t);
            Gc(
              t,
              D,
              O,
              o
            );
            break;
          case 3:
          case 4:
            var H = a.stateNode.containerInfo, E = _r(t);
            pr(
              t,
              E,
              H,
              o
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (M) {
        Dt(t, t.return, M);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function fh(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        fh(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, di = !0, e.reset(), di = !1), t = t.sibling;
      }
  }
  function Wn(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        rh(e, t), e = e.sibling;
    else th(e);
  }
  function rh(t, e) {
    var a = t.alternate;
    if (a === null) yr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (zr = Na = !1, Wd(), Wn(e, t), !Na && !Xc) {
            if (t = Ma, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var i = t[l + 1];
                $h(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), zr = !0;
          }
          Ma = null;
          break;
        case 5:
          Wn(e, t);
          break;
        case 4:
          l = Na, Na = !1, Wn(e, t), Na && (Xc = !0), Na = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? yr(t, !1) : Wn(e, t));
          break;
        case 30:
          l = Na, i = Wd(), Na = !1, Wn(e, t), Na && (t.flags |= 4);
          var u = t.memoizedProps, o = t.stateNode;
          e = Ka(u, o), o = Ka(a.memoizedProps, o);
          var _ = Za(u.default, u.update);
          _ === "none" ? e = !1 : (u = a.memoizedState, a.memoizedState = null, a = t.child, Be = 0, e = Tr(
            t,
            a,
            e,
            o,
            _,
            u,
            !0
          ), Be !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (li(
            t,
            t.memoizedProps.onUpdate
          ), Ma = i) : i !== null && (i.push.apply(i, Ma), Ma = i), Na = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Wn(e, t);
      }
  }
  function Ua(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        ah(t, e.alternate, e), e = e.sibling;
  }
  function Al(t, e) {
    for (t = t.child; t !== null; ) {
      var a = t, l = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          zl(4, a, a.return), Al(
            a,
            l
          );
          break;
        case 1:
          ye(a, a.return);
          var i = a.stateNode;
          typeof i.componentWillUnmount == "function" && Kd(
            a,
            a.return,
            i
          ), Al(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && f1(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          ye(a, a.return), a.tag !== 5 && a.tag !== 27 || lu(a), Al(
            a,
            l
          );
          break;
        case 6:
          lu(a);
          break;
        case 26:
          ye(a, a.return), i = a.stateNode, a.memoizedState !== null || i === null || Mt || i.parentNode.removeChild(i), Al(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && Al(
            a,
            l
          );
          break;
        case 30:
          ye(a, a.return), Al(
            a,
            l
          );
          break;
        case 7:
          ye(a, a.return);
        default:
          Al(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ta(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, i = t, u = e, o = u.flags, _ = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ta(
            i,
            u,
            a
          ), au(4, u);
          break;
        case 1:
          if (Ta(
            i,
            u,
            a
          ), l = u, i = l.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (D) {
              Dt(l, l.return, D);
            }
          if (l = u, i = l.updateQueue, i !== null) {
            var S = l.stateNode;
            try {
              var O = i.shared.hiddenCallbacks;
              if (O !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < O.length; i++)
                  Dm(O[i], S);
            } catch (D) {
              Dt(l, l.return, D);
            }
          }
          _ && o & 64 && Xd(u), Ra(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && Jd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Zd(u), Ta(
            i,
            u,
            a
          ), _ && l === null && o & 4 && dr(u), Ra(u, u.return);
          break;
        case 6:
          Zd(u);
          break;
        case 26:
          S = u.stateNode, u.memoizedState !== null || S === null || se || fo(
            du(S.ownerDocument),
            u.type,
            S
          ), Ta(
            i,
            u,
            a
          ), _ && l === null && o & 4 && dr(u), Ra(u, u.return);
          break;
        case 12:
          Ta(
            i,
            u,
            a
          );
          break;
        case 31:
          Ta(
            i,
            u,
            a
          ), _ && o & 4 && uh(i, u);
          break;
        case 13:
          Ta(
            i,
            u,
            a
          ), _ && o & 4 && ch(i, u);
          break;
        case 22:
          u.memoizedState === null && Ta(
            i,
            u,
            a
          ), Ra(u, u.return);
          break;
        case 30:
          Ta(
            i,
            u,
            a
          ), Ra(u, u.return);
          break;
        case 7:
          Ra(u, u.return);
        default:
          Ta(
            i,
            u,
            a
          );
      }
      e = e.sibling;
    }
  }
  function xr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Vi(a));
  }
  function Cr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Vi(t));
  }
  function oa(t, e, a, l) {
    var i = (a & 335544064) === a;
    if (e.subtreeFlags & (i ? 10262 : 10256))
      for (e = e.child; e !== null; )
        oh(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else i && Pd(e);
  }
  function oh(t, e, a, l) {
    var i = (a & 335544064) === a;
    i && e.alternate === null && e.return !== null && e.return.alternate !== null && Vc(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        oa(
          t,
          e,
          a,
          l
        ), u & 2048 && au(9, e);
        break;
      case 1:
        oa(
          t,
          e,
          a,
          l
        );
        break;
      case 3:
        oa(
          t,
          e,
          a,
          l
        ), i && zr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Vi(u)));
        break;
      case 12:
        if (u & 2048) {
          oa(
            t,
            e,
            a,
            l
          ), u = e.stateNode;
          try {
            var o = e.memoizedProps, _ = o.id, S = o.onPostCommit;
            typeof S == "function" && S(
              _,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Dt(e, e.return, O);
          }
        } else
          oa(
            t,
            e,
            a,
            l
          );
        break;
      case 31:
        oa(
          t,
          e,
          a,
          l
        );
        break;
      case 13:
        oa(
          t,
          e,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, _ = e.alternate, e.memoizedState !== null ? (i && _ !== null && _.memoizedState === null && Vc(_), o._visibility & 2 ? oa(
          t,
          e,
          a,
          l
        ) : iu(
          t,
          e
        )) : (i && _ !== null && _.memoizedState !== null && Vc(e), o._visibility & 2 ? oa(
          t,
          e,
          a,
          l
        ) : (o._visibility |= 2, $n(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && xr(_, e);
        break;
      case 24:
        oa(
          t,
          e,
          a,
          l
        ), u & 2048 && Cr(e.alternate, e);
        break;
      case 30:
        i && (u = e.alternate, u !== null && (Ba(u.child, !0), Ba(e.child, !0))), oa(
          t,
          e,
          a,
          l
        );
        break;
      default:
        oa(
          t,
          e,
          a,
          l
        );
    }
  }
  function $n(t, e, a, l, i) {
    for (i = i && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, o = e, _ = a, S = l, O = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          $n(
            u,
            o,
            _,
            S,
            i
          ), au(8, o);
          break;
        case 23:
          break;
        case 22:
          var D = o.stateNode;
          o.memoizedState !== null ? D._visibility & 2 ? $n(
            u,
            o,
            _,
            S,
            i
          ) : iu(
            u,
            o
          ) : (D._visibility |= 2, $n(
            u,
            o,
            _,
            S,
            i
          )), i && O & 2048 && xr(
            o.alternate,
            o
          );
          break;
        case 24:
          $n(
            u,
            o,
            _,
            S,
            i
          ), i && O & 2048 && Cr(o.alternate, o);
          break;
        default:
          $n(
            u,
            o,
            _,
            S,
            i
          );
      }
      e = e.sibling;
    }
  }
  function iu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, l = e, i = l.flags;
        switch (l.tag) {
          case 22:
            iu(a, l), i & 2048 && xr(
              l.alternate,
              l
            );
            break;
          case 24:
            iu(a, l), i & 2048 && Cr(l.alternate, l);
            break;
          default:
            iu(a, l);
        }
        e = e.sibling;
      }
  }
  var rn = 8192;
  function on(t, e, a) {
    if (t.subtreeFlags & rn)
      for (t = t.child; t !== null; )
        mh(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function mh(t, e, a) {
    switch (t.tag) {
      case 26:
        on(
          t,
          e,
          a
        ), t.flags & rn && (t.memoizedState !== null ? k3(
          a,
          Sa,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && v1(a, t)));
        break;
      case 5:
        on(
          t,
          e,
          a
        ), t.flags & rn && (t = t.stateNode, (e & 335544128) === e && v1(a, t));
        break;
      case 3:
      case 4:
        var l = Sa;
        Sa = du(t.stateNode.containerInfo), on(
          t,
          e,
          a
        ), Sa = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = rn, rn = 16777216, on(
          t,
          e,
          a
        ), rn = l) : on(
          t,
          e,
          a
        ));
        break;
      case 30:
        if ((t.flags & rn) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var i = t.stateNode;
          i.paired = null, Fe === null && (Fe = /* @__PURE__ */ new Map()), Fe.set(l, i);
        }
        on(
          t,
          e,
          a
        );
        break;
      default:
        on(
          t,
          e,
          a
        );
    }
  }
  function dh(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function uu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          fe = l, _h(
            l,
            t
          );
        }
      dh(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        hh(t), t = t.sibling;
  }
  function hh(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        uu(t), t.flags & 2048 && zl(9, t, t.return);
        break;
      case 3:
        uu(t);
        break;
      case 12:
        uu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Fc(t)) : uu(t);
        break;
      default:
        uu(t);
    }
  }
  function Fc(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          fe = l, _h(
            l,
            t
          );
        }
      dh(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, e, e.return), Fc(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, Fc(e));
          break;
        default:
          Fc(e);
      }
      t = t.sibling;
    }
  }
  function _h(t, e) {
    for (; fe !== null; ) {
      var a = fe;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Vi(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, fe = l;
      else
        t: for (a = t; fe !== null; ) {
          l = fe;
          var i = l.sibling, u = l.return;
          if (nh(l), l === a) {
            fe = null;
            break t;
          }
          if (i !== null) {
            i.return = u, fe = i;
            break t;
          }
          fe = u;
        }
    }
  }
  var Xy = {
    getCacheForType: function(t) {
      var e = he(Pt), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return he(Pt).controller.signal;
    }
  }, Ky = typeof WeakMap == "function" ? WeakMap : Map, Rt = 0, Ht = null, pt = null, gt = 0, Bt = 0, Je = null, El = !1, In = !1, Or = !1, el = 0, kt = 0, xl = 0, mn = 0, Jc = 0, ke = 0, Pn = 0, cu = null, Ne = null, Rr = !1, kc = 0, ph = 0, Wc = 1 / 0, $c = null, Cl = null, Xt = 0, ba = null, dn = null, wa = 0, Mr = 0, Br = null, yh = null, ti = null, ei = null, ai = null, su = 0, Ic = null;
  function We() {
    return (Rt & 2) !== 0 && gt !== 0 ? gt & -gt : P.T !== null ? qr() : S0();
  }
  function gh() {
    if (ke === 0)
      if ((gt & 536870912) === 0 || dt) {
        var t = Zu;
        Zu <<= 1, (Zu & 3932160) === 0 && (Zu = 262144), ke = t;
      } else ke = 536870912;
    return t = _e.current, t !== null && (t.flags |= 32), ke;
  }
  function li(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = Ih(
        Ka(t.memoizedProps, a)
      )), ei === null && (ei = []), ei.push(e.bind(null, l));
    }
  }
  function Ue(t, e, a) {
    (t === Ht && (Bt === 2 || Bt === 9) || t.cancelPendingCommit !== null) && (ni(t, 0), Ol(
      t,
      gt,
      ke,
      !1
    )), Ri(t, a), ((Rt & 2) === 0 || t !== Ht) && (t === Ht && ((Rt & 2) === 0 && (mn |= a), kt === 4 && Ol(
      t,
      gt,
      ke,
      !1
    )), Ha(t));
  }
  function vh(t, e, a) {
    if ((Rt & 6) !== 0) throw Error(c(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Oi(t, e), i = l ? Jy(t, e) : Nr(t, e, !0), u = l;
    do {
      if (i === 0) {
        In && !l && Ol(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, u && !Zy(a)) {
          i = Nr(t, e, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var _ = t;
              i = cu;
              var S = _.current.memoizedState.isDehydrated;
              if (S && (ni(_, o).flags |= 256), o = Nr(
                _,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Or && !S) {
                  _.errorRecoveryDisabledLanes |= u, mn |= u, i = 4;
                  break t;
                }
                u = Ne, Ne = i, u !== null && (Ne === null ? Ne = u : Ne.push.apply(
                  Ne,
                  u
                ));
              }
              i = o;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          ni(t, 0), Ol(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, u = i, u) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Ol(
                l,
                e,
                ke,
                !El
              );
              break t;
            case 2:
              Ne = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((e & 62914560) === e && (i = kc + 300 - qe(), 10 < i)) {
            if (Ol(
              l,
              e,
              ke,
              !El
            ), Ju(l, 0, !0) !== 0) break t;
            wa = e, l.timeoutHandle = Ir(
              Sh.bind(
                null,
                l,
                a,
                Ne,
                $c,
                Rr,
                e,
                ke,
                mn,
                Pn,
                El,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break t;
          }
          Sh(
            l,
            a,
            Ne,
            $c,
            Rr,
            e,
            ke,
            mn,
            Pn,
            El,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Ha(t);
  }
  function Sh(t, e, a, l, i, u, o, _, S, O, D, H, E, M) {
    t.timeoutHandle = -1;
    var J = e.subtreeFlags, $ = (u & 335544064) === u;
    if (H = null, ($ || J & 8192 || (J & 16785408) === 16785408) && (H = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: xa
    }, Fe = null, mh(
      e,
      u,
      H
    ), $ && (J = H, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (J.count++, J.waitingForViewTransition = !0, J = pu.bind(J), $.finished.then(J, J))), J = (u & 62914560) === u ? kc - qe() : (u & 4194048) === u ? ph - qe() : 0, J = W3(
      H,
      J
    ), J !== null)) {
      wa = u, t.cancelPendingCommit = J(
        Oh.bind(
          null,
          t,
          e,
          u,
          a,
          l,
          i,
          o,
          _,
          S,
          O,
          D,
          H,
          null,
          E,
          M
        )
      ), Ol(t, u, o, !O);
      return;
    }
    Oh(
      t,
      e,
      u,
      a,
      l,
      i,
      o,
      _,
      S,
      O,
      D,
      H
    );
  }
  function Zy(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var i = a[l], u = i.getSnapshot;
          i = i.value;
          try {
            if (!Ke(u(), i)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Ol(t, e, a, l) {
    e = _0(t, e), e &= ~Jc, e &= ~mn, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var i = e; 0 < i; ) {
      var u = 31 - Ve(i), o = 1 << u;
      l[u] = -1, i &= ~o;
    }
    a !== 0 && y0(t, a, e);
  }
  function Pc() {
    return (Rt & 6) === 0 ? (fu(0), !1) : !0;
  }
  function Dr() {
    if (pt !== null) {
      if (Bt === 0)
        var t = pt.return;
      else
        t = pt, ka = Pl = null, Gf(t), Xn = null, Zi = 0, t = pt;
      for (; t !== null; )
        Vd(t.alternate, t), t = t.return;
      pt = null;
    }
  }
  function ni(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, p3(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), wa = 0, Dr(), Ht = t, pt = a = Fa(t.current, null), gt = e, Bt = 0, Je = null, El = !1, In = Oi(t, e), Or = !1, Pn = ke = Jc = mn = xl = kt = 0, Ne = cu = null, Rr = !1, el = _0(t, e), cc(), a;
  }
  function Th(t, e) {
    rt = null, P.H = Dc, e === Vn || e === gc ? (e = Om(), Bt = 3) : e === Cf ? (e = Om(), Bt = 4) : Bt = e === er ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Je = e, pt === null && (kt = 1, Nc(
      t,
      ca(e, t.current)
    ));
  }
  function bh() {
    var t = _e.current;
    return t === null ? !0 : (gt & 4194048) === gt ? be === null : (gt & 62914560) === gt || (gt & 536870912) !== 0 ? t === be : !1;
  }
  function zh() {
    var t = P.H;
    return P.H = Dc, t === null ? Dc : t;
  }
  function Ah() {
    var t = P.A;
    return P.A = Xy, t;
  }
  function ts() {
    kt = 4, El || (gt & 4194048) !== gt && _e.current !== null || (In = !0), (xl & 134217727) === 0 && (mn & 134217727) === 0 || Ht === null || Ol(
      Ht,
      gt,
      ke,
      !1
    );
  }
  function Nr(t, e, a) {
    var l = Rt;
    Rt |= 2;
    var i = zh(), u = Ah();
    (Ht !== t || gt !== e) && ($c = null, ni(t, e)), e = !1;
    var o = kt;
    t: do
      try {
        if (Bt !== 0 && pt !== null) {
          var _ = pt, S = Je;
          switch (Bt) {
            case 8:
              Dr(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              _e.current === null && (e = !0);
              var O = Bt;
              if (Bt = 0, Je = null, ii(t, _, S, O), a && In) {
                o = 0;
                break t;
              }
              break;
            default:
              O = Bt, Bt = 0, Je = null, ii(t, _, S, O);
          }
        }
        Fy(), o = kt;
        break;
      } catch (D) {
        Th(t, D);
      }
    while (!0);
    return e && t.shellSuspendCounter++, ka = Pl = null, Rt = l, P.H = i, P.A = u, pt === null && (Ht = null, gt = 0, cc()), o;
  }
  function Fy() {
    for (; pt !== null; ) Eh(pt);
  }
  function Jy(t, e) {
    var a = Rt;
    Rt |= 2;
    var l = zh(), i = Ah();
    Ht !== t || gt !== e ? ($c = null, Wc = qe() + 500, ni(t, e)) : In = Oi(
      t,
      e
    );
    t: do
      try {
        if (Bt !== 0 && pt !== null) {
          e = pt;
          var u = Je;
          e: switch (Bt) {
            case 1:
              Bt = 0, Je = null, ii(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (xm(u)) {
                Bt = 0, Je = null, xh(e);
                break;
              }
              e = function() {
                Bt !== 2 && Bt !== 9 || Ht !== t || (Bt = 7), Ha(t);
              }, u.then(e, e);
              break t;
            case 3:
              Bt = 7;
              break t;
            case 4:
              Bt = 5;
              break t;
            case 7:
              xm(u) ? (Bt = 0, Je = null, xh(e)) : (Bt = 0, Je = null, ii(t, e, u, 7));
              break;
            case 5:
              var o = null;
              switch (pt.tag) {
                case 26:
                  o = pt.memoizedState;
                case 5:
                case 27:
                  var _ = pt;
                  if (o ? y1(o) : _.stateNode.complete) {
                    Bt = 0, Je = null;
                    var S = _.sibling;
                    if (S !== null) pt = S;
                    else {
                      var O = _.return;
                      O !== null ? (pt = O, es(O)) : pt = null;
                    }
                    break e;
                  }
              }
              Bt = 0, Je = null, ii(t, e, u, 5);
              break;
            case 6:
              Bt = 0, Je = null, ii(t, e, u, 6);
              break;
            case 8:
              Dr(), kt = 6;
              break t;
            default:
              throw Error(c(462));
          }
        }
        ky();
        break;
      } catch (D) {
        Th(t, D);
      }
    while (!0);
    return ka = Pl = null, P.H = l, P.A = i, Rt = a, pt !== null ? 0 : (Ht = null, gt = 0, cc(), kt);
  }
  function ky() {
    for (; pt !== null && !mp(); )
      Eh(pt);
  }
  function Eh(t) {
    var e = qd(t.alternate, t, el);
    t.memoizedProps = t.pendingProps, e === null ? es(t) : pt = e;
  }
  function xh(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Ud(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          gt
        );
        break;
      case 11:
        e = Ud(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          gt
        );
        break;
      case 5:
        Gf(e);
        var l = e;
        l === ce && (dt ? (dc(l), l.tag === 5 && l.stateNode != null && (Gt = l.stateNode)) : (dc(l), dt = !0));
      default:
        Vd(a, e), e = pt = _m(e, el), e = qd(a, e, el);
    }
    t.memoizedProps = t.pendingProps, e === null ? es(t) : pt = e;
  }
  function ii(t, e, a, l) {
    ka = Pl = null, Gf(e), Xn = null, Zi = 0;
    var i = e.return;
    try {
      if (Hy(
        t,
        i,
        e,
        a,
        gt
      )) {
        kt = 1, Nc(
          t,
          ca(a, t.current)
        ), pt = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw pt = i, u;
      kt = 1, Nc(
        t,
        ca(a, t.current)
      ), pt = null;
      return;
    }
    e.flags & 32768 ? (dt || l === 1 ? t = !0 : In || (gt & 536870912) !== 0 ? t = !1 : (El = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = _e.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Ch(e, t)) : es(e);
  }
  function es(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Ch(
          e,
          El
        );
        return;
      }
      t = e.return;
      var a = Gy(
        e.alternate,
        e,
        el
      );
      if (a !== null) {
        pt = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        pt = e;
        return;
      }
      pt = e = t;
    } while (e !== null);
    kt === 0 && (kt = 5);
  }
  function Ch(t, e) {
    do {
      var a = qy(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, pt = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        pt = t;
        return;
      }
      pt = t = a;
    } while (t !== null);
    kt = 6, pt = null;
  }
  function Oh(t, e, a, l, i, u, o, _, S, O, D, H) {
    t.cancelPendingCommit = null;
    do
      as();
    while (Xt !== 0);
    if ((Rt & 6) !== 0) throw Error(c(327));
    if (e !== null) {
      if (e === t.current) throw Error(c(177));
      t === Ht && (pt = Ht = null, gt = 0), dn = e, ba = t, wa = a, Br = i, yh = l, Wy(
        t,
        e,
        a,
        o,
        _,
        S,
        H
      );
    }
  }
  function Wy(t, e, a, l, i, u, o) {
    var _ = e.lanes | e.childLanes;
    if (Mr = _, _ |= hf, bp(
      t,
      a,
      _,
      l,
      i,
      u
    ), ei = null, (a & 335544064) === a ? (ai = Ay(t), l = 10262) : (ai = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, a3(Xu, function() {
      return Qr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), qc = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = P.T, P.T = null, i = ut.p, ut.p = 2, u = Rt, Rt |= 4;
      try {
        jy(t, e, a);
      } finally {
        Rt = u, ut.p = i, P.T = l;
      }
    }
    Xt = 1, qc ? ti = b3(
      o,
      t.containerInfo,
      ai,
      Ur,
      wr,
      Iy,
      Hr,
      Qr,
      $y
    ) : (Ur(), wr(), Hr());
  }
  function $y(t) {
    if (Xt !== 0) {
      var e = ba.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Iy() {
    Xt === 3 && (Xt = 0, rh(dn, ba), Xt = 4);
  }
  function Ur() {
    if (Xt === 1) {
      Xt = 0;
      var t = ba, e = dn, a = wa, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = P.T, P.T = null;
        var i = ut.p;
        ut.p = 2;
        var u = Rt;
        Rt |= 4;
        try {
          nu = Xc = !1, sh(e, t, a), a = kr;
          var o = im(t.containerInfo), _ = a.focusedElem, S = a.selectionRange;
          if (o !== _ && _ && _.ownerDocument && nm(
            _.ownerDocument.documentElement,
            _
          )) {
            if (S !== null && ff(_)) {
              var O = S.start, D = S.end;
              if (D === void 0 && (D = O), "selectionStart" in _)
                _.selectionStart = O, _.selectionEnd = Math.min(
                  D,
                  _.value.length
                );
              else {
                var H = _.ownerDocument || document, E = H && H.defaultView || window;
                if (E.getSelection) {
                  var M = E.getSelection(), J = _.textContent.length, $ = Math.min(S.start, J), ot = S.end === void 0 ? $ : Math.min(S.end, J);
                  !M.extend && $ > ot && (o = ot, ot = $, $ = o);
                  var C = lm(
                    _,
                    $
                  ), A = lm(
                    _,
                    ot
                  );
                  if (C && A && (M.rangeCount !== 1 || M.anchorNode !== C.node || M.anchorOffset !== C.offset || M.focusNode !== A.node || M.focusOffset !== A.offset)) {
                    var R = H.createRange();
                    R.setStart(C.node, C.offset), M.removeAllRanges(), $ > ot ? (M.addRange(R), M.extend(A.node, A.offset)) : (R.setEnd(A.node, A.offset), M.addRange(R));
                  }
                }
              }
            }
            for (H = [], M = _; M = M.parentNode; )
              M.nodeType === 1 && H.push({
                element: M,
                left: M.scrollLeft,
                top: M.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < H.length; _++) {
              var w = H[_];
              w.element.scrollLeft = w.left, w.element.scrollTop = w.top;
            }
          }
          di = !!Jr, kr = Jr = null;
        } finally {
          Rt = u, ut.p = i, P.T = l;
        }
      }
      t.current = e, Xt = 2;
    }
  }
  function wr() {
    if (Xt === 2) {
      Xt = 0;
      var t = ba, e = dn, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = P.T, P.T = null;
        var l = ut.p;
        ut.p = 2;
        var i = Rt;
        Rt |= 4;
        try {
          ah(t, e.alternate, e);
        } finally {
          Rt = i, ut.p = l, P.T = a;
        }
      }
      Xt = 3;
    }
  }
  function Hr() {
    if (Xt === 4 || Xt === 3) {
      Xt = 0;
      var t = ti;
      ti = null, dp();
      var e = ba, a = dn, l = wa, i = yh, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? Xt = 5 : (Xt = 0, dn = ba = null, Rh(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Cl = null), Xs(l), a = a.stateNode, je && typeof je.onCommitFiberRoot == "function")
        try {
          je.onCommitFiberRoot(
            Ci,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        a = P.T, u = ut.p, ut.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, _ = 0; _ < i.length; _++) {
            var S = i[_];
            o(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          P.T = a, ut.p = u;
        }
      }
      if (i = ei, o = ai, ai = null, i !== null && (ei = null, o === null && (o = []), t !== null))
        for (S = 0; S < i.length; S++)
          a = (0, i[S])(
            o
          ), a !== void 0 && t.finished.finally(a);
      (wa & 3) !== 0 && as(), Ha(e), u = e.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? e === Ic ? su++ : (su = 0, Ic = e) : (su = 0, Ic = null), fu(0);
    }
  }
  function Rh(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Vi(e)));
  }
  function as() {
    return ti !== null && (ti.skipTransition(), ti = null), Ur(), wr(), Hr(), Qr();
  }
  function Qr() {
    if (Xt !== 5) return !1;
    var t = ba, e = Mr;
    Mr = 0;
    var a = Xs(wa), l = P.T, i = ut.p;
    try {
      ut.p = 32 > a ? 32 : a, P.T = null, a = Br, Br = null;
      var u = ba, o = wa;
      if (Xt = 0, dn = ba = null, wa = 0, (Rt & 6) !== 0) throw Error(c(331));
      var _ = Rt;
      if (Rt |= 4, hh(u.current), oh(
        u,
        u.current,
        o,
        a
      ), Rt = _, fu(0, !1), je && typeof je.onPostCommitFiberRoot == "function")
        try {
          je.onPostCommitFiberRoot(Ci, u);
        } catch {
        }
      return !0;
    } finally {
      ut.p = i, P.T = l, Rh(t, e);
    }
  }
  function Mh(t, e, a) {
    e = ca(a, e), e = tr(t.stateNode, e, 2), t = vl(t, e, 2), t !== null && (Ri(t, 2), Ha(t));
  }
  function Dt(t, e, a) {
    if (t.tag === 3)
      Mh(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Mh(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Cl === null || !Cl.has(l))) {
            t = ca(a, t), a = xd(2), l = vl(e, a, 2), l !== null && (Cd(
              a,
              l,
              e,
              t
            ), Ri(l, 2), Ha(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function Yr(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Ky();
      var i = /* @__PURE__ */ new Set();
      l.set(e, i);
    } else
      i = l.get(e), i === void 0 && (i = /* @__PURE__ */ new Set(), l.set(e, i));
    i.has(a) || (Or = !0, i.add(a), t = Py.bind(null, t, e, a), e.then(t, t));
  }
  function Py(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Ht === t && (gt & a) === a && ((kt === 4 || kt === 3 && (gt & 62914560) === gt && 300 > qe() - kc) && (Rt & 2) === 0 ? ni(t, 0) : Jc |= a, Pn === gt && (Pn = 0)), Ha(t);
  }
  function Bh(t, e) {
    e === 0 && (e = p0()), t = Wl(t, e), t !== null && (Ri(t, e), Ha(t));
  }
  function t3(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), Bh(t, a);
  }
  function e3(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, i = t.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    l !== null && l.delete(e), Bh(t, a);
  }
  function a3(t, e) {
    return Gs(t, e);
  }
  var ui = null, ci = null, Lr = !1, ls = !1, Gr = !1, Rl = 0;
  function Ha(t) {
    t !== ci && t.next === null && (ci === null ? ui = ci = t : ci = ci.next = t), ls = !0, Lr || (Lr = !0, n3());
  }
  function fu(t, e) {
    if (!Gr && ls) {
      Gr = !0;
      do
        for (var a = !1, l = ui; l !== null; ) {
          if (t !== 0) {
            var i = l.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var o = l.suspendedLanes, _ = l.pingedLanes;
              u = (1 << 31 - Ve(42 | t) + 1) - 1, u &= i & ~(o & ~_), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, wh(l, u));
          } else
            u = gt, u = Ju(
              l,
              l === Ht ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || Oi(l, u) || (a = !0, wh(l, u));
          l = l.next;
        }
      while (a);
      Gr = !1;
    }
  }
  function l3() {
    Dh();
  }
  function Dh() {
    ls = Lr = !1;
    var t = 0;
    Rl !== 0 && _3() && (t = Rl);
    for (var e = qe(), a = null, l = ui; l !== null; ) {
      var i = l.next, u = Nh(l, e);
      u === 0 ? (l.next = null, a === null ? ui = i : a.next = i, i === null && (ci = a)) : (a = l, (t !== 0 || (u & 3) !== 0) && (ls = !0)), l = i;
    }
    Xt !== 0 && Xt !== 5 || fu(t), Rl !== 0 && (Rl = 0);
  }
  function Nh(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, i = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var o = 31 - Ve(u), _ = 1 << o, S = i[o];
      S === -1 ? ((_ & a) === 0 || (_ & l) !== 0) && (i[o] = Tp(_, e)) : S <= e && (t.expiredLanes |= _), u &= ~_;
    }
    if (e = Ht, a = gt, a = Ju(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (Bt === 2 || Bt === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && qs(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || Oi(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && qs(l), Xs(a)) {
        case 2:
        case 8:
          a = d0;
          break;
        case 32:
          a = Xu;
          break;
        case 268435456:
          a = h0;
          break;
        default:
          a = Xu;
      }
      return l = Uh.bind(null, t), a = Gs(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && qs(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Uh(t, e) {
    if (Xt !== 0 && Xt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (as() && t.callbackNode !== a)
      return null;
    var l = gt;
    return l = Ju(
      t,
      t === Ht ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (vh(t, l, e), Nh(t, qe()), t.callbackNode != null && t.callbackNode === a ? Uh.bind(null, t) : null);
  }
  function wh(t, e) {
    if (as()) return null;
    vh(t, e, !0);
  }
  function n3() {
    y3(function() {
      (Rt & 6) !== 0 ? Gs(
        m0,
        l3
      ) : Dh();
    });
  }
  function qr() {
    if (Rl === 0) {
      var t = an;
      t === 0 && (t = Ku, Ku <<= 1, (Ku & 261888) === 0 && (Ku = 256)), Rl = t;
    }
    return Rl;
  }
  function Hh(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Pu(t);
  }
  function i3(t, e, a, l, i) {
    if (e === "submit" && a && a.stateNode === i) {
      var u = Hh(
        (i[Re] || null).action
      ), o = l.submitter;
      o && (e = (e = o[Re] || null) ? Hh(e.formAction) : o.getAttribute("formAction"), e !== null && (u = e, o = null));
      var _ = new lc(
        "action",
        "action",
        null,
        l,
        i
      );
      t.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Rl !== 0) {
                  var S = new FormData(i, o);
                  kf(
                    a,
                    {
                      pending: !0,
                      data: S,
                      method: i.method,
                      action: u
                    },
                    null,
                    S
                  );
                }
              } else
                typeof u == "function" && (_.preventDefault(), S = new FormData(i, o), kf(
                  a,
                  {
                    pending: !0,
                    data: S,
                    method: i.method,
                    action: u
                  },
                  u,
                  S
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var jr = 0; jr < df.length; jr++) {
    var Vr = df[jr], u3 = Vr.toLowerCase(), c3 = Vr[0].toUpperCase() + Vr.slice(1);
    ga(
      u3,
      "on" + c3
    );
  }
  ga(sm, "onAnimationEnd"), ga(fm, "onAnimationIteration"), ga(rm, "onAnimationStart"), ga("dblclick", "onDoubleClick"), ga("focusin", "onFocus"), ga("focusout", "onBlur"), ga(py, "onTransitionRun"), ga(yy, "onTransitionStart"), ga(gy, "onTransitionCancel"), ga(om, "onTransitionEnd"), Rn("onMouseEnter", ["mouseout", "mouseover"]), Rn("onMouseLeave", ["mouseout", "mouseover"]), Rn("onPointerEnter", ["pointerout", "pointerover"]), Rn("onPointerLeave", ["pointerout", "pointerover"]), Fl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Fl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Fl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Fl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Fl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Fl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ru = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), s3 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ru)
  );
  function Qh(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], i = l.event;
      l = l.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var o = l.length - 1; 0 <= o; o--) {
            var _ = l[o], S = _.instance, O = _.currentTarget;
            if (_ = _.listener, S !== u && i.isPropagationStopped())
              break t;
            u = _, i.currentTarget = O;
            try {
              u(i);
            } catch (D) {
              uc(D);
            }
            i.currentTarget = null, u = S;
          }
        else
          for (o = 0; o < l.length; o++) {
            if (_ = l[o], S = _.instance, O = _.currentTarget, _ = _.listener, S !== u && i.isPropagationStopped())
              break t;
            u = _, i.currentTarget = O;
            try {
              u(i);
            } catch (D) {
              uc(D);
            }
            i.currentTarget = null, u = S;
          }
      }
    }
  }
  function yt(t, e) {
    var a = e[b0];
    a === void 0 && (a = e[b0] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (Yh(e, t, 2, !1), a.add(l));
  }
  function Xr(t, e, a) {
    var l = 0;
    e && (l |= 4), Yh(
      a,
      t,
      l,
      e
    );
  }
  var ns = "_reactListening" + Math.random().toString(36).slice(2);
  function Kr(t) {
    if (!t[ns]) {
      t[ns] = !0, E0.forEach(function(a) {
        a !== "selectionchange" && (s3.has(a) || Xr(a, !1, t), Xr(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[ns] || (e[ns] = !0, Xr("selectionchange", !1, e));
    }
  }
  function Yh(t, e, a, l) {
    switch (C1(e)) {
      case 2:
        var i = tg;
        break;
      case 8:
        i = eg;
        break;
      default:
        i = oo;
    }
    a = i.bind(
      null,
      e,
      a,
      t
    ), i = void 0, !Is || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), l ? i !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: i
    }) : t.addEventListener(e, a, !0) : i !== void 0 ? t.addEventListener(e, a, {
      passive: i
    }) : t.addEventListener(e, a, !1);
  }
  function Zr(t, e, a, l, i) {
    var u = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var o = l.tag;
        if (o === 3 || o === 4) {
          var _ = l.stateNode.containerInfo;
          if (_ === i) break;
          if (o === 4)
            for (o = l.return; o !== null; ) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === i)
                return;
              o = o.return;
            }
          for (; _ !== null; ) {
            if (o = Zl(_), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              l = u = o;
              continue t;
            }
            _ = _.parentNode;
          }
        }
        l = l.return;
      }
    Y0(function() {
      var O = u, D = Ws(a), H = [];
      t: {
        var E = mm.get(t);
        if (E !== void 0) {
          var M = lc, J = t;
          switch (t) {
            case "keypress":
              if (ec(a) === 0) break t;
            case "keydown":
            case "keyup":
              M = Zp;
              break;
            case "focusin":
              J = "focus", M = af;
              break;
            case "focusout":
              J = "blur", M = af;
              break;
            case "beforeblur":
            case "afterblur":
              M = af;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = q0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = Up;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = $p;
              break;
            case sm:
            case fm:
            case rm:
              M = Qp;
              break;
            case om:
              M = Pp;
              break;
            case "scroll":
            case "scrollend":
              M = Dp;
              break;
            case "wheel":
              M = ey;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = Lp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = V0;
              break;
            case "submit":
              M = kp;
              break;
            case "toggle":
            case "beforetoggle":
              M = ly;
          }
          var $ = (e & 4) !== 0, ot = !$ && (t === "scroll" || t === "scrollend"), C = $ ? E !== null ? E + "Capture" : null : E;
          $ = [];
          for (var A = O, R; A !== null; ) {
            var w = A;
            if (R = w.stateNode, w = w.tag, w !== 5 && w !== 26 && w !== 27 || R === null || C === null || (w = Di(A, C), w != null && $.push(
              ou(A, w, R)
            )), ot) break;
            A = A.return;
          }
          0 < $.length && (E = new M(
            E,
            J,
            null,
            a,
            D
          ), H.push({ event: E, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (M = t === "mouseover" || t === "pointerover", E = t === "mouseout" || t === "pointerout", M && a !== ks && (J = a.relatedTarget || a.fromElement) && (Zl(J) || J[xn]))
            break t;
          (E || M) && (J = D.window === D ? D : (M = D.ownerDocument) ? M.defaultView || M.parentWindow : window, E ? (M = a.relatedTarget || a.toElement, E = O, M = M ? Zl(M) : null, M !== null && (ot = r(M), $ = M.tag, M !== ot || $ !== 5 && $ !== 27 && $ !== 6) && (M = null)) : (E = null, M = O), E !== M && ($ = q0, w = "onMouseLeave", C = "onMouseEnter", A = "mouse", (t === "pointerout" || t === "pointerover") && ($ = V0, w = "onPointerLeave", C = "onPointerEnter", A = "pointer"), ot = E == null ? J : Bi(E), R = M == null ? J : Bi(M), J = new $(
            w,
            A + "leave",
            E,
            a,
            D
          ), J.target = ot, J.relatedTarget = R, w = null, Zl(D) === O && ($ = new $(
            C,
            A + "enter",
            M,
            a,
            D
          ), $.target = R, $.relatedTarget = ot, w = $), ot = w, $ = E && M ? k(
            E,
            M,
            f3
          ) : null, E !== null && Lh(
            H,
            J,
            E,
            $,
            !1
          ), M !== null && ot !== null && Lh(
            H,
            ot,
            M,
            $,
            !0
          )));
        }
        t: {
          if (E = O ? Bi(O) : window, M = E.nodeName && E.nodeName.toLowerCase(), M === "select" || M === "input" && E.type === "file")
            var W = $0;
          else if (k0(E))
            if (I0)
              W = dy;
            else {
              W = oy;
              var vt = ry;
            }
          else
            M = E.nodeName, !M || M.toLowerCase() !== "input" || E.type !== "checkbox" && E.type !== "radio" ? O && Js(O.elementType) && (W = $0) : W = my;
          if (W && (W = W(t, O))) {
            W0(
              H,
              W,
              a,
              D
            );
            break t;
          }
          vt && vt(t, E, O);
        }
        switch (vt = O ? Bi(O) : window, t) {
          case "focusin":
            (k0(vt) || vt.contentEditable === "true") && (wn = vt, rf = O, Gi = null);
            break;
          case "focusout":
            Gi = rf = wn = null;
            break;
          case "mousedown":
            of = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            of = !1, um(H, a, D);
            break;
          case "selectionchange":
            if (_y) break;
          case "keydown":
          case "keyup":
            um(H, a, D);
        }
        var tt;
        if (nf)
          t: {
            switch (t) {
              case "compositionstart":
                var it = "onCompositionStart";
                break t;
              case "compositionend":
                it = "onCompositionEnd";
                break t;
              case "compositionupdate":
                it = "onCompositionUpdate";
                break t;
            }
            it = void 0;
          }
        else
          Un ? F0(t, a) && (it = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (it = "onCompositionStart");
        it && (X0 && a.locale !== "ko" && (Un || it !== "onCompositionStart" ? it === "onCompositionEnd" && Un && (tt = L0()) : (rl = D, Ps = "value" in rl ? rl.value : rl.textContent, Un = !0)), vt = is(O, it), 0 < vt.length && (it = new j0(
          it,
          t,
          null,
          a,
          D
        ), H.push({ event: it, listeners: vt }), tt ? it.data = tt : (tt = J0(a), tt !== null && (it.data = tt)))), (tt = iy ? uy(t, a) : cy(t, a)) && (it = is(O, "onBeforeInput"), 0 < it.length && (vt = new j0(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          D
        ), H.push({
          event: vt,
          listeners: it
        }), vt.data = tt)), i3(
          H,
          t,
          O,
          a,
          D
        );
      }
      Qh(H, e);
    });
  }
  function ou(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function is(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var i = t, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Di(t, a), i != null && l.unshift(
        ou(t, i, u)
      ), i = Di(t, e), i != null && l.push(
        ou(t, i, u)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function f3(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Lh(t, e, a, l, i) {
    for (var u = e._reactName, o = []; a !== null && a !== l; ) {
      var _ = a, S = _.alternate, O = _.stateNode;
      if (_ = _.tag, S !== null && S === l) break;
      _ !== 5 && _ !== 26 && _ !== 27 || O === null || (S = O, i ? (O = Di(a, u), O != null && o.unshift(
        ou(a, O, S)
      )) : i || (O = Di(a, u), O != null && o.push(
        ou(a, O, S)
      ))), a = a.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var r3 = /\r\n?/g, o3 = /\u0000|\uFFFD/g;
  function Gh(t) {
    return (typeof t == "string" ? t : "" + t).replace(r3, `
`).replace(o3, "");
  }
  function qh(t, e) {
    return e = Gh(e), Gh(t) === e;
  }
  function Nt(t, e, a, l, i, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Bn(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Bn(t, "" + l);
        else return;
        break;
      case "className":
        Iu(t, "class", l);
        break;
      case "tabIndex":
        Iu(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Iu(t, a, l);
        break;
      case "style":
        H0(t, l, u);
        return;
      case "data":
        if (e !== "object") {
          Iu(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Pu(l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (a === "formAction" ? (e !== "input" && Nt(t, e, "name", i.name, i, null), Nt(
            t,
            e,
            "formEncType",
            i.formEncType,
            i,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            i.formMethod,
            i,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (Nt(t, e, "encType", i.encType, i, null), Nt(t, e, "method", i.method, i, null), Nt(t, e, "target", i.target, i, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Pu(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = xa);
        return;
      case "onScroll":
        l != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && yt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(c(60));
            (u != null ? u.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        a = Pu(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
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
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        yt("beforetoggle", t), yt("toggle", t), $u(t, "popover", l);
        break;
      case "xlinkActuate":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        Va(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        Va(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        Va(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        Va(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        $u(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Mp.get(a) || a, $u(t, a, l);
        else return;
    }
    Ct = !0;
  }
  function Fr(t, e, a, l, i, u) {
    switch (a) {
      case "style":
        H0(t, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(c(61));
          if (a = l.__html, a != null) {
            if (i.children != null) throw Error(c(60));
            (u != null ? u.__html : void 0) !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Bn(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Bn(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && yt("scroll", t);
        return;
      case "onScrollEnd":
        l != null && yt("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = xa);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!x0.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (i = a.endsWith("Capture"), u = a.slice(2, i ? a.length - 7 : void 0), e = t[Re] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(u, e, i), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(u, l, i);
              break t;
            }
            Ct = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : $u(t, a, l);
          }
        return;
    }
    Ct = !0;
  }
  function ge(t, e, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        yt("error", t), yt("load", t);
        var l = !1, i = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var o = a[u];
            if (o != null)
              switch (u) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, e));
                default:
                  Nt(t, e, u, o, a, null);
              }
          }
        i && Nt(t, e, "srcSet", a.srcSet, a, null), l && Nt(t, e, "src", a.src, a, null);
        return;
      case "input":
        yt("invalid", t);
        var _ = u = o = i = null, S = null, O = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var D = a[l];
            if (D != null)
              switch (l) {
                case "name":
                  i = D;
                  break;
                case "type":
                  o = D;
                  break;
                case "checked":
                  S = D;
                  break;
                case "defaultChecked":
                  O = D;
                  break;
                case "value":
                  u = D;
                  break;
                case "defaultValue":
                  _ = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(c(137, e));
                  break;
                default:
                  Nt(t, e, l, D, a, null);
              }
          }
        D0(
          t,
          u,
          _,
          S,
          O,
          o,
          i,
          !1
        );
        return;
      case "select":
        yt("invalid", t), l = o = u = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (_ = a[i], _ != null))
            switch (i) {
              case "value":
                u = _;
                break;
              case "defaultValue":
                o = _;
                break;
              case "multiple":
                l = _;
              default:
                Nt(t, e, i, _, a, null);
            }
        e = u, a = o, t.multiple = !!l, e != null ? Mn(t, !!l, e, !1) : a != null && Mn(t, !!l, a, !0);
        return;
      case "textarea":
        yt("invalid", t), u = i = l = null;
        for (o in a)
          if (a.hasOwnProperty(o) && (_ = a[o], _ != null))
            switch (o) {
              case "value":
                l = _;
                break;
              case "defaultValue":
                i = _;
                break;
              case "children":
                u = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(c(91));
                break;
              default:
                Nt(t, e, o, _, a, null);
            }
        U0(t, l, i, u);
        return;
      case "option":
        for (S in a)
          if (a.hasOwnProperty(S) && (l = a[S], l != null))
            switch (S) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                Nt(t, e, S, l, a, null);
            }
        return;
      case "dialog":
        yt("beforetoggle", t), yt("toggle", t), yt("cancel", t), yt("close", t);
        break;
      case "iframe":
      case "object":
        yt("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ru.length; l++)
          yt(ru[l], t);
        break;
      case "image":
        yt("error", t), yt("load", t);
        break;
      case "details":
        yt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        yt("error", t), yt("load", t);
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
        for (O in a)
          if (a.hasOwnProperty(O) && (l = a[O], l != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, e));
              default:
                Nt(t, e, O, l, a, null);
            }
        return;
      default:
        if (Js(e)) {
          for (D in a)
            a.hasOwnProperty(D) && (l = a[D], l !== void 0 && Fr(
              t,
              e,
              D,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (_ in a)
      a.hasOwnProperty(_) && (l = a[_], l != null && Nt(t, e, _, l, a, null));
  }
  var m3 = {};
  function d3(t, e, a, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var i = null, u = null, o = null, _ = null, S = null, O = null, D = null;
        for (M in a) {
          var H = a[M];
          if (a.hasOwnProperty(M) && H != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = H;
              default:
                l.hasOwnProperty(M) || Nt(t, e, M, null, l, H);
            }
        }
        for (var E in l) {
          var M = l[E];
          if (H = a[E], l.hasOwnProperty(E) && (M != null || H != null))
            switch (E) {
              case "type":
                M !== H && (Ct = !0), u = M;
                break;
              case "name":
                M !== H && (Ct = !0), i = M;
                break;
              case "checked":
                M !== H && (Ct = !0), O = M;
                break;
              case "defaultChecked":
                M !== H && (Ct = !0), D = M;
                break;
              case "value":
                M !== H && (Ct = !0), o = M;
                break;
              case "defaultValue":
                M !== H && (Ct = !0), _ = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, e));
                break;
              default:
                M !== H && Nt(
                  t,
                  e,
                  E,
                  M,
                  l,
                  H
                );
            }
        }
        Zs(
          t,
          o,
          _,
          S,
          O,
          D,
          u,
          i
        );
        return;
      case "select":
        M = o = _ = E = null;
        for (u in a)
          if (S = a[u], a.hasOwnProperty(u) && S != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                M = S;
              default:
                l.hasOwnProperty(u) || Nt(
                  t,
                  e,
                  u,
                  null,
                  l,
                  S
                );
            }
        for (i in l)
          if (u = l[i], S = a[i], l.hasOwnProperty(i) && (u != null || S != null))
            switch (i) {
              case "value":
                u !== S && (Ct = !0), E = u;
                break;
              case "defaultValue":
                u !== S && (Ct = !0), _ = u;
                break;
              case "multiple":
                u !== S && (Ct = !0), o = u;
              default:
                u !== S && Nt(
                  t,
                  e,
                  i,
                  u,
                  l,
                  S
                );
            }
        e = _, a = o, l = M, E != null ? Mn(t, !!a, E, !1) : !!l != !!a && (e != null ? Mn(t, !!a, e, !0) : Mn(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        M = E = null;
        for (_ in a)
          if (i = a[_], a.hasOwnProperty(_) && i != null && !l.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, _, null, l, i);
            }
        for (o in l)
          if (i = l[o], u = a[o], l.hasOwnProperty(o) && (i != null || u != null))
            switch (o) {
              case "value":
                i !== u && (Ct = !0), E = i;
                break;
              case "defaultValue":
                i !== u && (Ct = !0), M = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(c(91));
                break;
              default:
                i !== u && Nt(t, e, o, i, l, u);
            }
        N0(t, E, M);
        return;
      case "option":
        for (var J in a)
          if (E = a[J], a.hasOwnProperty(J) && E != null && !l.hasOwnProperty(J))
            switch (J) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Nt(
                  t,
                  e,
                  J,
                  null,
                  l,
                  E
                );
            }
        for (S in l)
          if (E = l[S], M = a[S], l.hasOwnProperty(S) && E !== M && (E != null || M != null))
            switch (S) {
              case "selected":
                E !== M && (Ct = !0), t.selected = E && typeof E != "function" && typeof E != "symbol";
                break;
              default:
                Nt(
                  t,
                  e,
                  S,
                  E,
                  l,
                  M
                );
            }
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
        for (var $ in a)
          E = a[$], a.hasOwnProperty($) && E != null && !l.hasOwnProperty($) && Nt(t, e, $, null, l, E);
        for (O in l)
          if (E = l[O], M = a[O], l.hasOwnProperty(O) && E !== M && (E != null || M != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(c(137, e));
                break;
              default:
                Nt(
                  t,
                  e,
                  O,
                  E,
                  l,
                  M
                );
            }
        return;
      default:
        if (Js(e)) {
          for (var ot in a)
            E = a[ot], a.hasOwnProperty(ot) && E !== void 0 && !l.hasOwnProperty(ot) && Fr(
              t,
              e,
              ot,
              void 0,
              l,
              E
            );
          for (D in l)
            E = l[D], M = a[D], !l.hasOwnProperty(D) || E === M || E === void 0 && M === void 0 || Fr(
              t,
              e,
              D,
              E,
              l,
              M
            );
          return;
        }
    }
    for (var C in a)
      E = a[C], a.hasOwnProperty(C) && E != null && !l.hasOwnProperty(C) && Nt(t, e, C, null, l, E);
    for (H in l)
      E = l[H], M = a[H], !l.hasOwnProperty(H) || E === M || E == null && M == null || Nt(t, e, H, E, l, M);
  }
  function jh(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function h3() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var i = a[l], u = i.transferSize, o = i.initiatorType, _ = i.duration;
        if (u && _ && jh(o)) {
          for (o = 0, _ = i.responseEnd, l += 1; l < a.length; l++) {
            var S = a[l], O = S.startTime;
            if (O > _) break;
            var D = S.transferSize, H = S.initiatorType;
            D && jh(H) && (S = S.responseEnd, o += D * (S < _ ? 1 : (_ - O) / (S - O)));
          }
          if (--l, e += 8 * (u + o) / (i.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Jr = null, kr = null;
  function mu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Vh(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Xh(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function Kh(t, e, a, l) {
    return a = mu(
      a
    ).createElement(t), a[de] = l, a[Re] = e, ge(a, t, e), ue(a), a;
  }
  function Wr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var $r = null;
  function _3() {
    var t = window.event;
    return t && t.type === "popstate" ? t === $r ? !1 : ($r = t, !0) : ($r = null, !1);
  }
  var Ir = typeof setTimeout == "function" ? setTimeout : void 0, p3 = typeof clearTimeout == "function" ? clearTimeout : void 0, Zh = typeof Promise == "function" ? Promise : void 0, Fh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ir, y3 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zh < "u" ? function(t) {
    return Zh.resolve(null).then(t).catch(g3);
  } : Ir;
  function g3(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ml(t) {
    return t === "head";
  }
  function Jh(t, e) {
    var a = e, l = 0;
    do {
      var i = a.nextSibling;
      if (t.removeChild(a), i && i.nodeType === 8)
        if (a = i.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(i), hi(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          uo(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, uo(a);
          for (var u = a.firstChild; u; ) {
            var o = u.nextSibling, _ = u.nodeName;
            u[Mi] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = o;
          }
        } else
          a === "body" && uo(t.ownerDocument.body);
      a = i;
    } while (a);
    hi(e);
  }
  function kh(t, e) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function Wh(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var i = l = 0; i < e.length; i++) {
          var u = e[i];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function $h(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function v3(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function Pr(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return v3(e, a, t);
  }
  function S3(t) {
    return t.documentElement.clientHeight;
  }
  function T3(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function b3(t, e, a, l, i, u, o, _, S) {
    var O = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var D = O.startViewTransition({
        update: function() {
          var E = O.defaultView, M = E.navigation && E.navigation.transition, J = O.fonts.status;
          l();
          var $ = [];
          if (J === "loaded" && (S3(O), O.fonts.status === "loading" && $.push(O.fonts.ready)), J = $.length, t !== null)
            for (var ot = t.suspenseyImages, C = 0, A = 0; A < ot.length; A++) {
              var R = ot[A];
              if (!R.complete) {
                var w = R.getBoundingClientRect();
                if (0 < w.bottom && 0 < w.right && w.top < E.innerHeight && w.left < E.innerWidth) {
                  if (C += g1(R), C > ss) {
                    $.length = J;
                    break;
                  }
                  R = new Promise(
                    T3.bind(R)
                  ), $.push(R);
                }
              }
            }
          if (0 < $.length)
            return E = Promise.race([
              Promise.all($),
              new Promise(function(W) {
                return setTimeout(W, 500);
              })
            ]).then(i, i), (M ? Promise.allSettled([M.finished, E]) : E).then(u, u);
          if (i(), M)
            return M.finished.then(
              u,
              u
            );
          u();
        },
        types: a
      });
      O.__reactViewTransition = D;
      var H = [];
      return D.ready.then(
        function() {
          for (var E = O.documentElement.getAnimations({
            subtree: !0
          }), M = 0; M < E.length; M++) {
            var J = E[M], $ = J.effect, ot = $.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              H.push(J), J = $.getKeyframes();
              for (var C = ot = void 0, A = !0, R = 0; R < J.length; R++) {
                var w = J[R], W = w.width;
                if (ot === void 0) ot = W;
                else if (ot !== W) {
                  A = !1;
                  break;
                }
                if (W = w.height, C === void 0) C = W;
                else if (C !== W) {
                  A = !1;
                  break;
                }
                delete w.width, delete w.height, w.transform === "none" && delete w.transform;
              }
              A && ot !== void 0 && C !== void 0 && ($.setKeyframes(J), A = getComputedStyle(
                $.target,
                $.pseudoElement
              ), A.width !== ot || A.height !== C) && (A = J[0], A.width = ot, A.height = C, A = J[J.length - 1], A.width = ot, A.height = C, $.setKeyframes(J));
            }
          }
          o();
        },
        function(E) {
          O.__reactViewTransition === D && (O.__reactViewTransition = null);
          try {
            if (typeof E == "object" && E !== null)
              switch (E.name) {
                case "InvalidStateError":
                  (E.message === "View transition was skipped because document visibility state is hidden." || E.message === "Skipping view transition because document visibility state has become hidden." || E.message === "Skipping view transition because viewport size changed." || E.message === "Transition was aborted because of invalid state") && (E = null);
              }
            E !== null && S(E);
          } finally {
            l(), i(), o();
          }
        }
      ), D.finished.finally(function() {
        for (var E = 0; E < H.length; E++)
          H[E].cancel();
        O.__reactViewTransition === D && (O.__reactViewTransition = null), _();
      }), D;
    } catch {
      return l(), i(), o(), null;
    }
  }
  function hn(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  hn.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : U({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, hn.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], i = 0; i < a.length; i++) {
      var u = a[i].effect;
      u !== null && u.target === t && u.pseudoElement === e && l.push(a[i]);
    }
    return l;
  }, hn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ih(t) {
    return {
      name: t,
      group: new hn("group", t),
      imagePair: new hn("image-pair", t),
      old: new hn("old", t),
      new: new hn("new", t)
    };
  }
  function $e(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  $e.prototype.addEventListener = function(t, e, a) {
    var l = null, i = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (t1(u, t, e, a) === -1) {
        var o = this, _ = e;
        a != null && typeof a != "boolean" && a.once === !0 && (_ = function(S) {
          o.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, S) : e.handleEvent(S);
        }), l !== null && (i = o.removeEventListener.bind(
          o,
          t,
          e,
          a
        ), l.addEventListener("abort", i, { once: !0 }), i = l.removeEventListener.bind(l, "abort", i)), l = si(a), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: _,
          cleanup: i
        }), v(
          this._fragmentFiber.child,
          !1,
          z3,
          t,
          _,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function z3(t, e, a, l) {
    return B(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  $e.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = t1(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var i = l[e];
      a = i.attachedListener;
      var u = i.cleanup;
      i = si(i.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        A3,
        t,
        a,
        i
      ), l.splice(e, 1), u !== null && u();
    }
  };
  function A3(t, e, a, l) {
    return B(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function si(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Ph(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function t1(t, e, a, l) {
    if (t.length === 0) return -1;
    l = Ph(l);
    for (var i = 0; i < t.length; i++) {
      var u = t[i];
      if (u.type === e && u.listener === a && Ph(u.optionsOrUseCapture) === l)
        return i;
    }
    return -1;
  }
  $e.prototype.dispatchEvent = function(t) {
    var e = z(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = B(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var i = 0; i < a.length; i++) {
          var u = a[i];
          l.addEventListener(
            u.type,
            u.attachedListener,
            si(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (i = 0; i < a.length; i++)
          u = a[i], l.removeEventListener(
            u.type,
            u.attachedListener,
            si(u.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, $e.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      e1,
      t,
      void 0,
      void 0
    );
  };
  function e1(t, e) {
    return t.tag === 6 ? !1 : (t = B(t), H3(t, e));
  }
  $e.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      to,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !e1(e[a], t); a--) ;
  };
  function to(t, e) {
    return e.push(t), !1;
  }
  $e.prototype.blur = function() {
    var t = z(
      this._fragmentFiber
    );
    t !== null && (t = B(t), t = mu(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      E3,
      t,
      void 0,
      void 0
    ));
  };
  function E3(t, e) {
    return t.tag === 6 ? !1 : (t = B(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  $e.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      x3,
      t,
      void 0,
      void 0
    );
  };
  function x3(t, e) {
    return t.tag === 6 || (t = B(t), e.observe(t)), !1;
  }
  $e.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        C3,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < za.length; a++) {
        var l = za[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : za[e++] = l;
      }
      za.length = e;
    }
  };
  function C3(t, e) {
    return t.tag === 6 || (t = B(t), e.unobserve(t)), !1;
  }
  var za = [], eo = !1;
  function O3(t, e, a) {
    za.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), eo || (eo = !0, Q3(function() {
      eo = !1;
      var l = za;
      za = [];
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  $e.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      R3,
      t,
      void 0,
      void 0
    ), t;
  };
  function R3(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = B(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  $e.prototype.getRootNode = function(t) {
    var e = z(
      this._fragmentFiber
    );
    return e === null ? this : B(e).getRootNode(t);
  }, $e.prototype.compareDocumentPosition = function(t) {
    var e = z(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    v(
      this._fragmentFiber.child,
      !1,
      to,
      a,
      void 0,
      void 0
    );
    var l = B(e);
    if (a.length === 0) {
      if (a = l, x(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (a = e);
      }
      e = this._fragmentFiber;
      var i = l = a.compareDocumentPosition(t);
      return a === t ? i = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = N(e)[1], a === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (t = B(a).compareDocumentPosition(
        t
      ), i = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = B(a[0]), i = B(a[a.length - 1]);
    var u = x(this._fragmentFiber) ? e.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), _ = i.compareDocumentPosition(t), S = o & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = l && u && o & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || u && i === t || S || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !u && i === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || M3(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function M3(t, e, a, l, i) {
    var u = Zl(i);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              a = !0;
              break t;
            }
            u = u.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = i.ownerDocument, i === u || i === u.documentElement || i === u.body;
      t: {
        for (u = e, e = z(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === a) && (e = k(
      a,
      u,
      L
    ), e === null ? e = !1 : (v(
      e,
      !0,
      X,
      u,
      a
    ), u = G, G = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === l) && (e = k(
      l,
      u,
      L
    ), e === null ? e = !1 : (v(
      e,
      !0,
      K,
      u,
      l
    ), u = G, Q = G = null, e = u !== null)), e) : !1;
  }
  function a1(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  $e.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(c(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      to,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = N(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || z(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = B(l), a1(t, a);
        return;
      }
      if (l = B(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var i = e[l];
      i.tag === 6 ? (i = B(i), a1(i, a)) : B(i).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function B3(t, e) {
    return t = B(t), l1(t, e), !1;
  }
  function l1(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function n1(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l];
        t.addEventListener(
          i.type,
          i.attachedListener,
          si(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(u) {
      for (var o = 0, _ = 0; _ < za.length; _++) {
        var S = za[_];
        (S.fragmentInstance !== e || S.observer !== u || S.instance !== t) && (za[o++] = S);
      }
      za.length = o, u.observe(t);
    }), l1(t, e));
  }
  function D3(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l];
        t.removeEventListener(
          i.type,
          i.attachedListener,
          si(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? O3(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function ao(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ao(a), Wu(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function N3(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var i = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[Mi])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || t.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || t.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (i.src == null ? null : i.src) || t.getAttribute("type") !== (i.type == null ? null : i.type) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = ma(t.nextSibling), t === null) break;
    }
    return null;
  }
  function U3(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = ma(t.nextSibling), t === null)) return null;
    return t;
  }
  function i1(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = ma(t.nextSibling), t === null)) return null;
    return t;
  }
  function lo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function no(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function w3(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function ma(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var io = null;
  function u1(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return ma(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function c1(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function H3(t, e) {
    function a() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function Q3(t) {
    Fh(function() {
      Fh(function(e) {
        return t(e);
      });
    });
  }
  function s1(t, e, a) {
    switch (e = mu(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(c(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(c(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function f1(t, e, a) {
    for (var l in a) {
      var i = a[l];
      a.hasOwnProperty(l) && i != null && Nt(t, e, l, null, m3, i);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === xa && (t.onclick = null), Wu(t);
  }
  function uo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Wu(t);
  }
  var da = /* @__PURE__ */ new Map(), r1 = /* @__PURE__ */ new Set();
  function du(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var al = ut.d;
  ut.d = {
    f: Y3,
    r: L3,
    D: G3,
    C: q3,
    L: j3,
    m: V3,
    X: K3,
    S: X3,
    M: Z3
  };
  function Y3() {
    var t = al.f(), e = Pc();
    return t || e;
  }
  function L3(t) {
    var e = Cn(t);
    e !== null && e.tag === 5 && e.type === "form" ? md(e) : al.r(t);
  }
  var fi = typeof document > "u" ? null : document;
  function o1(t, e, a) {
    var l = fi;
    if (l && typeof e == "string" && e) {
      var i = ia(e);
      i = 'link[rel="' + t + '"][href="' + i + '"]', typeof a == "string" && (i += '[crossorigin="' + a + '"]'), r1.has(i) || (r1.add(i), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(i) === null && (e = l.createElement("link"), ge(e, "link", t), ue(e), l.head.appendChild(e)));
    }
  }
  function G3(t) {
    al.D(t), o1("dns-prefetch", t, null);
  }
  function q3(t, e) {
    al.C(t, e), o1("preconnect", t, e);
  }
  function j3(t, e, a) {
    al.L(t, e, a);
    var l = fi;
    if (l && t && e) {
      var i = 'link[rel="preload"][as="' + ia(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (i += '[imagesrcset="' + ia(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (i += '[imagesizes="' + ia(
        a.imageSizes
      ) + '"]')) : i += '[href="' + ia(t) + '"]';
      var u = i;
      switch (e) {
        case "style":
          u = ri(t);
          break;
        case "script":
          u = oi(t);
      }
      if (!(da.has(u) || (t = U(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), da.set(u, t), l.querySelector(i) !== null || e === "style" && l.querySelector(hu(u)) || e === "script" && l.querySelector(_u(u))))) {
        var o = l.createElement("link");
        ge(o, "link", t), e === "style" && (o[ku] = !0, o.onload = o.onerror = function() {
          A0(o);
        }), ue(o), l.head.appendChild(o);
      }
    }
  }
  function V3(t, e) {
    al.m(t, e);
    var a = fi;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", i = 'link[rel="modulepreload"][as="' + ia(l) + '"][href="' + ia(t) + '"]', u = i;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = oi(t);
      }
      if (!da.has(u) && (t = U({ rel: "modulepreload", href: t }, e), da.set(u, t), a.querySelector(i) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(_u(u)))
              return;
        }
        l = a.createElement("link"), ge(l, "link", t), ue(l), a.head.appendChild(l);
      }
    }
  }
  function X3(t, e, a) {
    al.S(t, e, a);
    var l = fi;
    if (l && t) {
      var i = On(l).hoistableStyles, u = ri(t);
      e = e || "default";
      var o = i.get(u);
      if (!o) {
        var _ = { loading: 0, preload: null };
        if (o = l.querySelector(
          hu(u)
        ))
          _.loading = 5;
        else {
          t = U(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = da.get(u)) && co(t, a);
          var S = o = l.createElement("link");
          ue(S), ge(S, "link", t), S._p = new Promise(function(O, D) {
            S.onload = O, S.onerror = D;
          }), S.addEventListener("load", function() {
            _.loading |= 1;
          }), S.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, us(o, e, l);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: _
        }, i.set(u, o);
      }
    }
  }
  function K3(t, e) {
    al.X(t, e);
    var a = fi;
    if (a && t) {
      var l = On(a).hoistableScripts, i = oi(t), u = l.get(i);
      u || (u = a.querySelector(_u(i)), u || (t = U({ src: t, async: !0 }, e), (e = da.get(i)) && so(t, e), u = a.createElement("script"), ue(u), ge(u, "link", t), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function Z3(t, e) {
    al.M(t, e);
    var a = fi;
    if (a && t) {
      var l = On(a).hoistableScripts, i = oi(t), u = l.get(i);
      u || (u = a.querySelector(_u(i)), u || (t = U({ src: t, async: !0, type: "module" }, e), (e = da.get(i)) && so(t, e), u = a.createElement("script"), ue(u), ge(u, "link", t), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(i, u));
    }
  }
  function m1(t, e, a, l) {
    var i = (i = cl.current) ? du(i) : null;
    if (!i) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = ri(a.href), e = On(
          i
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = ri(a.href);
          var u = On(
            i
          ).hoistableStyles, o = u.get(t);
          if (o || (i = i.ownerDocument || i, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, o), (u = i.querySelector(
            hu(t)
          )) ? u._p || (o.instance = u, o.state.loading = 5) : (u = da.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, da.set(t, u)), F3(
            i,
            t,
            u,
            o.state
          ))), e && l === null)
            throw Error(c(528, ""));
          return o;
        }
        if (e && l !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = oi(a), e = On(
          i
        ).hoistableScripts, l = e.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, t));
    }
  }
  function ri(t) {
    return 'href="' + ia(t) + '"';
  }
  function hu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function d1(t) {
    return U({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function F3(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ku] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ku] = !0, e.onload = e.onerror = A0.bind(null, e), ge(e, "link", a), ue(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function oi(t) {
    return '[src="' + ia(t) + '"]';
  }
  function _u(t) {
    return "script[async]" + t;
  }
  function h1(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + ia(a.href) + '"]'
          );
          if (l)
            return e.instance = l, ue(l), l;
          var i = U({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), ue(l), ge(l, "style", i), us(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          i = ri(a.href);
          var u = t.querySelector(
            hu(i)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, ue(u), u;
          l = d1(a), (i = da.get(i)) && co(l, i), u = (t.ownerDocument || t).createElement("link"), ue(u);
          var o = u;
          return o._p = new Promise(function(_, S) {
            o.onload = _, o.onerror = S;
          }), ge(u, "link", l), e.state.loading |= 4, us(u, a.precedence, t), e.instance = u;
        case "script":
          return u = oi(a.src), (i = t.querySelector(
            _u(u)
          )) ? (e.instance = i, ue(i), i) : (l = a, (i = da.get(u)) && (l = U({}, a), so(l, i)), t = t.ownerDocument || t, i = t.createElement("script"), ue(i), ge(i, "link", l), t.head.appendChild(i), e.instance = i);
        case "void":
          return null;
        default:
          throw Error(c(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, us(l, a.precedence, t));
    return e.instance;
  }
  function us(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = l.length ? l[l.length - 1] : null, u = i, o = 0; o < l.length; o++) {
      var _ = l[o];
      if (_.dataset.precedence === e) u = _;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function co(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function so(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var cs = null;
  function _1(t, e, a) {
    if (cs === null) {
      var l = /* @__PURE__ */ new Map(), i = cs = /* @__PURE__ */ new Map();
      i.set(a, l);
    } else
      i = cs, l = i.get(a), l || (l = /* @__PURE__ */ new Map(), i.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), i = 0; i < a.length; i++) {
      var u = a[i];
      if (!(u[Mi] || u[de] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = u.getAttribute(e) || "";
        o = t + o;
        var _ = l.get(o);
        _ ? _.push(u) : l.set(o, [u]);
      }
    }
    return l;
  }
  function fo(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function J3(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function p1(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function y1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function g1(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function v1(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += g1(e), t.suspenseyImages.push(e)), t = $3.bind(t), e.decode().then(t, t));
  }
  function k3(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var i = ri(l.href), u = e.querySelector(
          hu(i)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = pu.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = u, ue(u);
          return;
        }
        u = e.ownerDocument || e, l = d1(l), (i = da.get(i)) && co(l, i), u = u.createElement("link"), ue(u);
        var o = u;
        o._p = new Promise(function(_, S) {
          o.onload = _, o.onerror = S;
        }), ge(u, "link", l), a.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = pu.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var ss = 0;
  function W3(t, e) {
    return t.stylesheets && t.count === 0 && rs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && rs(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ss === 0 && (ss = 62500 * h3());
      var i = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && rs(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > ss ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(i);
      };
    } : null;
  }
  function S1(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) rs(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function pu() {
    this.count--, S1(this);
  }
  function $3() {
    this.imgCount--, S1(this);
  }
  var fs = null;
  function rs(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, fs = /* @__PURE__ */ new Map(), e.forEach(I3, t), fs = null, pu.call(t));
  }
  function I3(t, e) {
    if (!(e.state.loading & 4)) {
      var a = fs.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), fs.set(t, a);
        for (var i = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var o = i[u];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (a.set(o.dataset.precedence, o), l = o);
        }
        l && a.set(null, l);
      }
      i = e.instance, o = i.getAttribute("data-precedence"), u = a.get(o) || l, u === l && a.set(null, i), a.set(o, i), this.count++, l = pu.bind(this), i.addEventListener("load", l), i.addEventListener("error", l), u ? u.parentNode.insertBefore(i, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mi = {
    $$typeof: st,
    Provider: null,
    Consumer: null,
    _currentValue: qa,
    _currentValue2: qa,
    _threadCount: 0
  };
  function P3(t, e, a, l, i, u, o, _, S) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = js(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = js(0), this.hiddenUpdates = js(null), this.identifierPrefix = l, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function T1(t, e, a, l, i, u, o, _, S, O, D, H) {
    return t = new P3(
      t,
      e,
      a,
      o,
      S,
      O,
      D,
      H,
      _
    ), e = 1, u === !0 && (e |= 24), u = Me(3, null, null, e), t.current = u, u.stateNode = t, e = Af(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, Of(u), t;
  }
  function b1(t) {
    return t ? (t = Yn, t) : Yn;
  }
  function z1(t, e, a, l, i, u) {
    i = b1(i), l.context === null ? l.context = i : l.pendingContext = i, l = gl(e), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = vl(t, l, e), a !== null && (Ue(a, t, e), Fi(a, t, e));
  }
  function A1(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function ro(t, e) {
    A1(t, e), (t = t.alternate) && A1(t, e);
  }
  function E1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Wl(t, 67108864);
      e !== null && Ue(e, t, 67108864), ro(t, 67108864);
    }
  }
  function x1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = We();
      e = Vs(e);
      var a = Wl(t, e);
      a !== null && Ue(a, t, e), ro(t, e);
    }
  }
  var di = !0;
  function tg(t, e, a, l) {
    var i = P.T;
    P.T = null;
    var u = ut.p;
    try {
      ut.p = 2, oo(t, e, a, l);
    } finally {
      ut.p = u, P.T = i;
    }
  }
  function eg(t, e, a, l) {
    var i = P.T;
    P.T = null;
    var u = ut.p;
    try {
      ut.p = 8, oo(t, e, a, l);
    } finally {
      ut.p = u, P.T = i;
    }
  }
  function oo(t, e, a, l) {
    if (di) {
      var i = mo(l);
      if (i === null)
        Zr(
          t,
          e,
          l,
          os,
          a
        ), O1(t, l);
      else if (lg(
        i,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (O1(t, l), e & 4 && -1 < ag.indexOf(t)) {
        for (; i !== null; ) {
          var u = Cn(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var o = Kl(u.pendingLanes);
                  if (o !== 0) {
                    var _ = u;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - Ve(o);
                      _.entanglements[1] |= S, o &= ~S;
                    }
                    Ha(u), (Rt & 6) === 0 && (Wc = qe() + 500, fu(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = Wl(u, 2), _ !== null && Ue(_, u, 2), Pc(), ro(u, 2);
            }
          if (u = mo(l), u === null && Zr(
            t,
            e,
            l,
            os,
            a
          ), u === i) break;
          i = u;
        }
        i !== null && l.stopPropagation();
      } else
        Zr(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function mo(t) {
    return t = Ws(t), ho(t);
  }
  var os = null;
  function ho(t) {
    if (os = null, t = Zl(t), t !== null) {
      var e = r(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = m(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return os = t, null;
  }
  function C1(t) {
    switch (t) {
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
      case "selectstart":
        return 2;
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
      case "pointerleave":
        return 8;
      case "message":
        switch (hp()) {
          case m0:
            return 2;
          case d0:
            return 8;
          case Xu:
          case _p:
            return 32;
          case h0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _o = !1, Bl = null, Dl = null, Nl = null, yu = /* @__PURE__ */ new Map(), gu = /* @__PURE__ */ new Map(), Ul = [], ag = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function O1(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Bl = null;
        break;
      case "dragenter":
      case "dragleave":
        Dl = null;
        break;
      case "mouseover":
      case "mouseout":
        Nl = null;
        break;
      case "pointerover":
      case "pointerout":
        yu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gu.delete(e.pointerId);
    }
  }
  function vu(t, e, a, l, i, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [i]
    }, e !== null && (e = Cn(e), e !== null && E1(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t);
  }
  function lg(t, e, a, l, i) {
    switch (e) {
      case "focusin":
        return Bl = vu(
          Bl,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "dragenter":
        return Dl = vu(
          Dl,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "mouseover":
        return Nl = vu(
          Nl,
          t,
          e,
          a,
          l,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return yu.set(
          u,
          vu(
            yu.get(u) || null,
            t,
            e,
            a,
            l,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, gu.set(
          u,
          vu(
            gu.get(u) || null,
            t,
            e,
            a,
            l,
            i
          )
        ), !0;
    }
    return !1;
  }
  function R1(t) {
    var e = Zl(t.target);
    if (e !== null) {
      var a = r(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = m(a), e !== null) {
            t.blockedOn = e, T0(t.priority, function() {
              x1(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(a), e !== null) {
            t.blockedOn = e, T0(t.priority, function() {
              x1(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ms(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = mo(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        ks = l, a.target.dispatchEvent(l), ks = null;
      } else
        return e = Cn(a), e !== null && E1(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function M1(t, e, a) {
    ms(t) && a.delete(e);
  }
  function ng() {
    _o = !1, Bl !== null && ms(Bl) && (Bl = null), Dl !== null && ms(Dl) && (Dl = null), Nl !== null && ms(Nl) && (Nl = null), yu.forEach(M1), gu.forEach(M1);
  }
  function ds(t, e) {
    t.blockedOn === e && (t.blockedOn = null, _o || (_o = !0, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      ng
    )));
  }
  var hs = null;
  function B1(t) {
    hs !== t && (hs = t, h.unstable_scheduleCallback(
      h.unstable_NormalPriority,
      function() {
        hs === t && (hs = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], i = t[e + 2];
          if (typeof l != "function") {
            if (ho(l || a) === null)
              continue;
            break;
          }
          var u = Cn(a);
          u !== null && (t.splice(e, 3), e -= 3, kf(
            u,
            {
              pending: !0,
              data: i,
              method: a.method,
              action: l
            },
            l,
            i
          ));
        }
      }
    ));
  }
  function hi(t) {
    function e(S) {
      return ds(S, t);
    }
    Bl !== null && ds(Bl, t), Dl !== null && ds(Dl, t), Nl !== null && ds(Nl, t), yu.forEach(e), gu.forEach(e);
    for (var a = 0; a < Ul.length; a++) {
      var l = Ul[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Ul.length && (a = Ul[0], a.blockedOn === null); )
      R1(a), a.blockedOn === null && Ul.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var i = a[l], u = a[l + 1], o = i[Re] || null;
        if (typeof u == "function")
          o || B1(a);
        else if (o) {
          var _ = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, o = u[Re] || null)
              _ = o.formAction;
            else if (ho(i) !== null) continue;
          } else _ = o.action;
          typeof _ == "function" ? a[l + 1] = _ : (a.splice(l, 3), l -= 3), B1(a);
        }
      }
  }
  function D1() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(o) {
            return i = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      i !== null && (i(), i = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var l = !1, i = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), i !== null && (i(), i = null);
      };
    }
  }
  function po(t) {
    this._internalRoot = t;
  }
  _s.prototype.render = po.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(c(409));
    var a = e.current, l = We();
    z1(a, l, t, e, null, null);
  }, _s.prototype.unmount = po.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      z1(t.current, 2, null, t, null, null), Pc(), e[xn] = null;
    }
  };
  function _s(t) {
    this._internalRoot = t;
  }
  _s.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = S0();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < Ul.length && e !== 0 && e < Ul[a].priority; a++) ;
      Ul.splice(a, 0, t), a === 0 && R1(t);
    }
  };
  var N1 = n.version;
  if (N1 !== "19.3.1")
    throw Error(
      c(
        527,
        N1,
        "19.3.1"
      )
    );
  ut.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(c(188)) : (t = Object.keys(t).join(","), Error(c(268, t)));
    return t = g(e), t = t !== null ? y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ig = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ps = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ps.isDisabled && ps.supportsFiber)
      try {
        Ci = ps.inject(
          ig
        ), je = ps;
      } catch {
      }
  }
  return Su.createRoot = function(t, e) {
    if (!f(t)) throw Error(c(299));
    var a = !1, l = "", i = bd, u = zd, o = Ad;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = T1(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      i,
      u,
      o,
      D1
    ), t[xn] = e.current, Kr(t), new po(e);
  }, Su.hydrateRoot = function(t, e, a) {
    if (!f(t)) throw Error(c(299));
    var l = !1, i = "", u = bd, o = zd, _ = Ad, S = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (i = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (o = a.onCaughtError), a.onRecoverableError !== void 0 && (_ = a.onRecoverableError), a.formState !== void 0 && (S = a.formState)), e = T1(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      i,
      S,
      u,
      o,
      _,
      D1
    ), e.context = b1(null), a = e.current, l = We(), l = Vs(l), i = gl(l), i.callback = null, vl(a, i, l), a = l, e.current.lanes = a, Ri(e, a), Ha(e), t[xn] = e.current, Kr(t), new _s(e);
  }, Su.version = "19.3.1", Su;
}
var q1;
function yg() {
  if (q1) return go.exports;
  q1 = 1;
  function h() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h);
      } catch (n) {
        console.error(n);
      }
  }
  return h(), go.exports = pg(), go.exports;
}
var gg = yg(), bo = { exports: {} }, Tu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var j1;
function vg() {
  if (j1) return Tu;
  j1 = 1;
  var h = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
  function s(c, f, r) {
    var m = null;
    if (r !== void 0 && (m = "" + r), f.key !== void 0 && (m = "" + f.key), "key" in f) {
      r = {};
      for (var d in f)
        d !== "key" && (r[d] = f[d]);
    } else r = f;
    return f = r.ref, {
      $$typeof: h,
      type: c,
      key: m,
      ref: f !== void 0 ? f : null,
      props: r
    };
  }
  return Tu.Fragment = n, Tu.jsx = s, Tu.jsxs = s, Tu;
}
var V1;
function Sg() {
  return V1 || (V1 = 1, bo.exports = vg()), bo.exports;
}
var Et = Sg();
function ll(h) {
  if (h === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return h;
}
function __(h, n) {
  h.prototype = Object.create(n.prototype), h.prototype.constructor = h, h.__proto__ = n;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var aa = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Bu = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Zo, Te, Vt, pa = 1e8, wt = 1 / pa, Do = Math.PI * 2, Tg = Do / 4, bg = 0, p_ = Math.sqrt, zg = Math.cos, Ag = Math.sin, oe = function(n) {
  return typeof n == "string";
}, Wt = function(n) {
  return typeof n == "function";
}, il = function(n) {
  return typeof n == "number";
}, Fo = function(n) {
  return typeof n > "u";
}, Ga = function(n) {
  return typeof n == "object";
}, He = function(n) {
  return n !== !1;
}, Jo = function() {
  return typeof window < "u";
}, ys = function(n) {
  return Wt(n) || oe(n);
}, y_ = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ae = Array.isArray, Eg = /random\([^)]+\)/g, xg = /,\s*/g, X1 = /(?:-?\.?\d|\.)+/gi, g_ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, pi = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, zo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, v_ = /[+-]=-?[.\d]+/, Cg = /[^,'"\[\]\s]+/gi, Og = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Zt, Qa, No, ko, la = {}, bs = {}, S_, T_ = function(n) {
  return (bs = Ti(n, la)) && Ge;
}, Wo = function(n, s) {
  return console.warn("Invalid property", n, "set to", s, "Missing plugin? gsap.registerPlugin()");
}, Du = function(n, s) {
  return !s && console.warn(n);
}, b_ = function(n, s) {
  return n && (la[n] = s) && bs && (bs[n] = s) || la;
}, Nu = function() {
  return 0;
}, Rg = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, vs = {
  suppressEvents: !0,
  kill: !1
}, Mg = {
  suppressEvents: !0
}, $o = {}, Ll = [], Uo = {}, z_, Ie = {}, Ao = {}, K1 = 30, Ss = [], Io = "", Po = function(n) {
  var s = n[0], c, f;
  if (Ga(s) || Wt(s) || (n = [n]), !(c = (s._gsap || {}).harness)) {
    for (f = Ss.length; f-- && !Ss[f].targetTest(s); )
      ;
    c = Ss[f];
  }
  for (f = n.length; f--; )
    n[f] && (n[f]._gsap || (n[f]._gsap = new K_(n[f], c))) || n.splice(f, 1);
  return n;
}, vn = function(n) {
  return n._gsap || Po(ya(n))[0]._gsap;
}, A_ = function(n, s, c) {
  return (c = n[s]) && Wt(c) ? n[s]() : Fo(c) && n.getAttribute && n.getAttribute(s) || c;
}, Qe = function(n, s) {
  return (n = n.split(",")).forEach(s) || n;
}, It = function(n) {
  return Math.round(n * 1e5) / 1e5 || 0;
}, Kt = function(n) {
  return Math.round(n * 1e7) / 1e7 || 0;
}, gi = function(n, s) {
  var c = s.charAt(0), f = parseFloat(s.substr(2));
  return n = parseFloat(n), c === "+" ? n + f : c === "-" ? n - f : c === "*" ? n * f : n / f;
}, Bg = function(n, s) {
  for (var c = s.length, f = 0; n.indexOf(s[f]) < 0 && ++f < c; )
    ;
  return f < c;
}, zs = function() {
  var n = Ll.length, s = Ll.slice(0), c, f;
  for (Uo = {}, Ll.length = 0, c = 0; c < n; c++)
    f = s[c], f && f._lazy && (f.render(f._lazy[0], f._lazy[1], !0)._lazy = 0);
}, t0 = function(n) {
  return !!(n._initted || n._startAt || n.add);
}, E_ = function(n, s, c, f) {
  Ll.length && !Te && zs(), n.render(s, c, !!(Te && s < 0 && t0(n))), Ll.length && !Te && zs();
}, x_ = function(n) {
  var s = parseFloat(n);
  return (s || s === 0) && (n + "").match(Cg).length < 2 ? s : oe(n) ? n.trim() : n;
}, C_ = function(n) {
  return n;
}, na = function(n, s) {
  for (var c in s)
    c in n || (n[c] = s[c]);
  return n;
}, Dg = function(n) {
  return function(s, c) {
    for (var f in c)
      f in s || f === "duration" && n || f === "ease" || (s[f] = c[f]);
  };
}, Ti = function(n, s) {
  for (var c in s)
    n[c] = s[c];
  return n;
}, Z1 = function h(n, s) {
  for (var c in s)
    c !== "__proto__" && c !== "constructor" && c !== "prototype" && (n[c] = Ga(s[c]) ? h(n[c] || (n[c] = {}), s[c]) : s[c]);
  return n;
}, As = function(n, s) {
  var c = {}, f;
  for (f in n)
    f in s || (c[f] = n[f]);
  return c;
}, Cu = function(n) {
  var s = n.parent || Zt, c = n.keyframes ? Dg(Ae(n.keyframes)) : na;
  if (He(n.inherit))
    for (; s; )
      c(n, s.vars.defaults), s = s.parent || s._dp;
  return n;
}, Ng = function(n, s) {
  for (var c = n.length, f = c === s.length; f && c-- && n[c] === s[c]; )
    ;
  return c < 0;
}, O_ = function(n, s, c, f, r) {
  var m = n[f], d;
  if (r)
    for (d = s[r]; m && m[r] > d; )
      m = m._prev;
  return m ? (s._next = m._next, m._next = s) : (s._next = n[c], n[c] = s), s._next ? s._next._prev = s : n[f] = s, s._prev = m, s.parent = s._dp = n, s;
}, Bs = function(n, s, c, f) {
  c === void 0 && (c = "_first"), f === void 0 && (f = "_last");
  var r = s._prev, m = s._next;
  r ? r._next = m : n[c] === s && (n[c] = m), m ? m._prev = r : n[f] === s && (n[f] = r), s._next = s._prev = s.parent = null;
}, ql = function(n, s) {
  n.parent && (!s || n.parent.autoRemoveChildren) && n.parent.remove && n.parent.remove(n), n._act = 0;
}, Sn = function(n, s) {
  if (n && (!s || s._end > n._dur || s._start < 0))
    for (var c = n; c; )
      c._dirty = 1, c = c.parent;
  return n;
}, Ug = function(n) {
  for (var s = n.parent; s && s.parent; )
    s._dirty = 1, s.totalDuration(), s = s.parent;
  return n;
}, wo = function(n, s, c, f) {
  return n._startAt && (Te ? n._startAt.revert(vs) : n.vars.immediateRender && !n.vars.autoRevert || n._startAt.render(s, !0, f));
}, wg = function h(n) {
  return !n || n._ts && h(n.parent);
}, F1 = function(n) {
  return n._repeat ? bi(n._tTime, n = n.duration() + n._rDelay) * n : 0;
}, bi = function(n, s) {
  var c = Math.floor(n = Kt(n / s));
  return n && c === n ? c - 1 : c;
}, Es = function(n, s) {
  return (n - s._start) * s._ts + (s._ts >= 0 ? 0 : s._dirty ? s.totalDuration() : s._tDur);
}, Ds = function(n) {
  return n._end = Kt(n._start + (n._tDur / Math.abs(n._ts || n._rts || wt) || 0));
}, Ns = function(n, s) {
  var c = n._dp;
  return c && c.smoothChildTiming && n._ts && (n._start = Kt(c._time - (n._ts > 0 ? s / n._ts : ((n._dirty ? n.totalDuration() : n._tDur) - s) / -n._ts)), Ds(n), c._dirty || Sn(c, n)), n;
}, R_ = function(n, s) {
  var c;
  if ((s._time || !s._dur && s._initted || s._start < n._time && (s._dur || !s.add)) && (c = Es(n.rawTime(), s), (!s._dur || Gu(0, s.totalDuration(), c) - s._tTime > wt) && s.render(c, !0)), Sn(n, s)._dp && n._initted && n._time >= n._dur && n._ts) {
    if (n._dur < n.duration())
      for (c = n; c._dp; )
        c.rawTime() >= 0 && c.totalTime(c._tTime), c = c._dp;
    n._zTime = -wt;
  }
}, Ya = function(n, s, c, f) {
  return s.parent && ql(s), s._start = Kt((il(c) ? c : !c && xs(s) && (!n._last || n._last._start >= n._time) ? n._last ? n._last._start : n._time : c || n !== Zt ? _a(n, c, s) : n._time) + s._delay), s._end = Kt(s._start + (s.totalDuration() / Math.abs(s.timeScale()) || 0)), O_(n, s, "_first", "_last", n._sort ? "_start" : 0), xs(s) || (n._recent = s), f || R_(n, s), n._ts < 0 && Ns(n, n._tTime), n;
}, M_ = function(n, s) {
  return (la.ScrollTrigger || Wo("scrollTrigger", s)) && la.ScrollTrigger.create(s, n);
}, B_ = function(n, s, c, f, r) {
  if (a0(n, s, r), !n._initted)
    return 1;
  if (!c && n._pt && !Te && (n._dur && n.vars.lazy !== !1 || !n._dur && n.vars.lazy) && z_ !== Pe.frame)
    return Ll.push(n), n._lazy = [r, f], 1;
}, Hg = function h(n) {
  var s = n.parent;
  return s && s._ts && s._initted && !s._lock && (s.rawTime() < 0 || h(s));
}, xs = function(n) {
  var s = n.data;
  return s === "isFromStart" || s === "isStart";
}, Qg = function(n, s, c, f) {
  var r = n.ratio, m = s < 0 || !s && (!n._start && Hg(n) && !(!n._initted && xs(n)) || (n._ts < 0 || n._dp._ts < 0) && !xs(n)) ? 0 : 1, d = n._rDelay, p = 0, g, y, v;
  if (d && n._repeat && (p = Gu(0, n._tDur, s), y = bi(p, d), n._yoyo && y & 1 && (m = 1 - m), y !== bi(n._tTime, d) && (r = 1 - m, n.vars.repeatRefresh && n._initted && n.invalidate())), m !== r || Te || f || n._zTime === wt || !s && n._zTime) {
    if (!n._initted && B_(n, s, f, c, p))
      return;
    for (v = n._zTime, n._zTime = s || (c ? wt : 0), c || (c = s && !v), n.ratio = m, n._from && (m = 1 - m), n._time = 0, n._tTime = p, g = n._pt; g; )
      g.r(m, g.d), g = g._next;
    s < 0 && wo(n, s, c, !0), n._onUpdate && !c && ta(n, "onUpdate"), p && n._repeat && !c && n.parent && ta(n, "onRepeat"), (s >= n._tDur || s < 0) && n.ratio === m && (m && ql(n, 1), !c && !Te && (ta(n, m ? "onComplete" : "onReverseComplete", !0), n._prom && n._prom()));
  } else n._zTime || (n._zTime = s);
}, Yg = function(n, s, c) {
  var f;
  if (c > s)
    for (f = n._first; f && f._start <= c; ) {
      if (f.data === "isPause" && f._start > s)
        return f;
      f = f._next;
    }
  else
    for (f = n._last; f && f._start >= c; ) {
      if (f.data === "isPause" && f._start < s)
        return f;
      f = f._prev;
    }
}, zi = function(n, s, c, f) {
  var r = n._repeat, m = Kt(s) || 0, d = n._tTime / n._tDur;
  return d && !f && (n._time *= m / n._dur), n._dur = m, n._tDur = r ? r < 0 ? 1e10 : Kt(m * (r + 1) + n._rDelay * r) : m, d > 0 && !f && Ns(n, n._tTime = n._tDur * d), n.parent && Ds(n), c || Sn(n.parent, n), n;
}, J1 = function(n) {
  return n instanceof we ? Sn(n) : zi(n, n._dur);
}, Lg = {
  _start: 0,
  endTime: Nu,
  totalDuration: Nu
}, _a = function h(n, s, c) {
  var f = n.labels, r = n._recent || Lg, m = n.duration() >= pa ? r.endTime(!1) : n._dur, d, p, g;
  return oe(s) && (isNaN(s) || s in f) ? (p = s.charAt(0), g = s.substr(-1) === "%", d = s.indexOf("="), p === "<" || p === ">" ? (d >= 0 && (s = s.replace(/=/, "")), (p === "<" ? r._start : r.endTime(r._repeat >= 0)) + (parseFloat(s.substr(1)) || 0) * (g ? (d < 0 ? r : c).totalDuration() / 100 : 1)) : d < 0 ? (s in f || (f[s] = m), f[s]) : (p = parseFloat(s.charAt(d - 1) + s.substr(d + 1)), g && c && (p = p / 100 * (Ae(c) ? c[0] : c).totalDuration()), d > 1 ? h(n, s.substr(0, d - 1), c) + p : m + p)) : s == null ? m : +s;
}, Ou = function(n, s, c) {
  var f = il(s[1]), r = (f ? 2 : 1) + (n < 2 ? 0 : 1), m = s[r], d, p;
  if (f && (m.duration = s[1]), m.parent = c, n) {
    for (d = m, p = c; p && !("immediateRender" in d); )
      d = p.vars.defaults || {}, p = He(p.vars.inherit) && p.parent;
    m.immediateRender = He(d.immediateRender), n < 2 ? m.runBackwards = 1 : m.startAt = s[r - 1];
  }
  return new ne(s[0], m, s[r + 1]);
}, Xl = function(n, s) {
  return n || n === 0 ? s(n) : s;
}, Gu = function(n, s, c) {
  return c < n ? n : c > s ? s : c;
}, ze = function(n, s) {
  return !oe(n) || !(s = Og.exec(n)) ? "" : s[1];
}, Gg = function(n, s, c) {
  return Xl(c, function(f) {
    return Gu(n, s, f);
  });
}, Ho = [].slice, D_ = function(n, s) {
  return n && Ga(n) && "length" in n && (!s && !n.length || n.length - 1 in n && Ga(n[0])) && !n.nodeType && n !== Qa;
}, qg = function(n, s, c) {
  return c === void 0 && (c = []), n.forEach(function(f) {
    var r;
    return oe(f) && !s || D_(f, 1) ? (r = c).push.apply(r, ya(f)) : c.push(f);
  }) || c;
}, ya = function(n, s, c) {
  return Vt && !s && Vt.selector ? Vt.selector(n) : oe(n) && !c && (No || !Ai()) ? Ho.call((s || ko).querySelectorAll(n), 0) : Ae(n) ? qg(n, c) : D_(n) ? Ho.call(n, 0) : n ? [n] : [];
}, Qo = function(n) {
  return n = ya(n)[0] || Du("Invalid scope") || {}, function(s) {
    var c = n.current || n.nativeElement || n;
    return ya(s, c.querySelectorAll ? c : c === n ? Du("Invalid scope") || ko.createElement("div") : n);
  };
}, N_ = function(n) {
  return n.sort(function() {
    return 0.5 - Math.random();
  });
}, U_ = function(n) {
  if (Wt(n))
    return n;
  var s = Ga(n) ? n : {
    each: n
  }, c = Tn(s.ease), f = s.from || 0, r = parseFloat(s.base) || 0, m = {}, d = f > 0 && f < 1, p = isNaN(f) || d, g = s.axis, y = f, v = f;
  return oe(f) ? y = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[f] || 0 : !d && p && (y = f[0], v = f[1]), function(z, x, N) {
    var b = (N || s).length, B = m[b], G, Q, X, K, L, k, U, j, V;
    if (!B) {
      if (V = s.grid === "auto" ? 0 : (s.grid || [1, pa])[1], !V) {
        for (U = -pa; U < (U = N[V++].getBoundingClientRect().left) && V < b; )
          ;
        V < b && V--;
      }
      for (B = m[b] = [], G = p ? Math.min(V, b) * y - 0.5 : f % V, Q = V === pa ? 0 : p ? b * v / V - 0.5 : f / V | 0, U = 0, j = pa, k = 0; k < b; k++)
        X = k % V - G, K = Q - (k / V | 0), B[k] = L = g ? Math.abs(g === "y" ? K : X) : p_(X * X + K * K), L > U && (U = L), L < j && (j = L);
      f === "random" && N_(B), B.max = U - j, B.min = j, B.v = b = (parseFloat(s.amount) || parseFloat(s.each) * (V > b ? b - 1 : g ? g === "y" ? b / V : V : Math.max(V, b / V)) || 0) * (f === "edges" ? -1 : 1), B.b = b < 0 ? r - b : r, B.u = ze(s.amount || s.each) || 0, c = c && b < 0 ? t4(c) : c;
    }
    return b = (B[z] - B.min) / B.max || 0, Kt(B.b + (c ? c(b) : b) * B.v) + B.u;
  };
}, Yo = function(n) {
  var s = Math.pow(10, ((n + "").split(".")[1] || "").length);
  return function(c) {
    var f = Kt(Math.round(parseFloat(c) / n) * n * s);
    return (f - f % 1) / s + (il(c) ? 0 : ze(c));
  };
}, w_ = function(n, s) {
  var c = Ae(n), f, r;
  return !c && Ga(n) && (f = c = n.radius || pa, n.values ? (n = ya(n.values), (r = !il(n[0])) && (f *= f)) : n = Yo(n.increment)), Xl(s, c ? Wt(n) ? function(m) {
    return r = n(m), Math.abs(r - m) <= f ? r : m;
  } : function(m) {
    for (var d = parseFloat(r ? m.x : m), p = parseFloat(r ? m.y : 0), g = pa, y = 0, v = n.length, z, x; v--; )
      r ? (z = n[v].x - d, x = n[v].y - p, z = z * z + x * x) : z = Math.abs(n[v] - d), z < g && (g = z, y = v);
    return y = !f || g <= f ? n[y] : m, r || y === m || il(m) ? y : y + ze(m);
  } : Yo(n));
}, H_ = function(n, s, c, f) {
  return Xl(Ae(n) ? !s : c === !0 ? !!(c = 0) : !f, function() {
    return Ae(n) ? n[~~(Math.random() * n.length)] : (c = c || 1e-5) && (f = c < 1 ? Math.pow(10, (c + "").length - 2) : 1) && Math.floor(Math.round((n - c / 2 + Math.random() * (s - n + c * 0.99)) / c) * c * f) / f;
  });
}, jg = function() {
  for (var n = arguments.length, s = new Array(n), c = 0; c < n; c++)
    s[c] = arguments[c];
  return function(f) {
    return s.reduce(function(r, m) {
      return m(r);
    }, f);
  };
}, Vg = function(n, s) {
  return function(c) {
    return n(parseFloat(c)) + (s || ze(c));
  };
}, Xg = function(n, s, c) {
  return Y_(n, s, 0, 1, c);
}, Q_ = function(n, s, c) {
  return Xl(c, function(f) {
    return n[~~s(f)];
  });
}, Kg = function h(n, s, c) {
  var f = s - n;
  return Ae(n) ? Q_(n, h(0, n.length), s) : Xl(c, function(r) {
    return (f + (r - n) % f) % f + n;
  });
}, Zg = function h(n, s, c) {
  var f = s - n, r = f * 2;
  return Ae(n) ? Q_(n, h(0, n.length - 1), s) : Xl(c, function(m) {
    return m = (r + (m - n) % r) % r || 0, n + (m > f ? r - m : m);
  });
}, Uu = function(n) {
  return n.replace(Eg, function(s) {
    var c = s.indexOf("[") + 1, f = s.substring(c || 7, c ? s.indexOf("]") : s.length - 1).split(xg);
    return H_(c ? f : +f[0], c ? 0 : +f[1], +f[2] || 1e-5);
  });
}, Y_ = function(n, s, c, f, r) {
  var m = s - n, d = f - c;
  return Xl(r, function(p) {
    return c + ((p - n) / m * d || 0);
  });
}, Fg = function h(n, s, c, f) {
  var r = isNaN(n + s) ? 0 : function(x) {
    return (1 - x) * n + x * s;
  };
  if (!r) {
    var m = oe(n), d = {}, p, g, y, v, z;
    if (c === !0 && (f = 1) && (c = null), m)
      n = {
        p: n
      }, s = {
        p: s
      };
    else if (Ae(n) && !Ae(s)) {
      for (y = [], v = n.length, z = v - 2, g = 1; g < v; g++)
        y.push(h(n[g - 1], n[g]));
      v--, r = function(N) {
        N *= v;
        var b = Math.min(z, ~~N);
        return y[b](N - b);
      }, c = s;
    } else f || (n = Ti(Ae(n) ? [] : {}, n));
    if (!y) {
      for (p in s)
        e0.call(d, n, p, "get", s[p]);
      r = function(N) {
        return i0(N, d) || (m ? n.p : n);
      };
    }
  }
  return Xl(c, r);
}, k1 = function(n, s, c) {
  var f = n.labels, r = pa, m, d, p;
  for (m in f)
    d = f[m] - s, d < 0 == !!c && d && r > (d = Math.abs(d)) && (p = m, r = d);
  return p;
}, ta = function(n, s, c) {
  var f = n.vars, r = f[s], m = Vt, d = n._ctx, p, g, y;
  if (r)
    return p = f[s + "Params"], g = f.callbackScope || n, c && Ll.length && zs(), d && (Vt = d), y = p ? r.apply(g, p) : r.call(g), Vt = m, y;
}, Au = function(n) {
  return ql(n), n.scrollTrigger && n.scrollTrigger.kill(!!Te), n.progress() < 1 && ta(n, "onInterrupt"), n;
}, yi, L_ = [], G_ = function(n) {
  if (n)
    if (n = !n.name && n.default || n, Jo() || n.headless) {
      var s = n.name, c = Wt(n), f = s && !c && n.init ? function() {
        this._props = [];
      } : n, r = {
        init: Nu,
        render: i0,
        add: e0,
        kill: r4,
        modifier: f4,
        rawVars: 0
      }, m = {
        targetTest: 0,
        get: 0,
        getSetter: n0,
        aliases: {},
        register: 0
      };
      if (Ai(), n !== f) {
        if (Ie[s])
          return;
        na(f, na(As(n, r), m)), Ti(f.prototype, Ti(r, As(n, m))), Ie[f.prop = s] = f, n.targetTest && (Ss.push(f), $o[s] = 1), s = (s === "css" ? "CSS" : s.charAt(0).toUpperCase() + s.substr(1)) + "Plugin";
      }
      b_(s, f), n.register && n.register(Ge, f, Ye);
    } else
      L_.push(n);
}, Qt = 255, Eu = {
  aqua: [0, Qt, Qt],
  lime: [0, Qt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Qt],
  navy: [0, 0, 128],
  white: [Qt, Qt, Qt],
  olive: [128, 128, 0],
  yellow: [Qt, Qt, 0],
  orange: [Qt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Qt, 0, 0],
  pink: [Qt, 192, 203],
  cyan: [0, Qt, Qt],
  transparent: [Qt, Qt, Qt, 0]
}, Eo = function(n, s, c) {
  return n += n < 0 ? 1 : n > 1 ? -1 : 0, (n * 6 < 1 ? s + (c - s) * n * 6 : n < 0.5 ? c : n * 3 < 2 ? s + (c - s) * (2 / 3 - n) * 6 : s) * Qt + 0.5 | 0;
}, q_ = function(n, s, c) {
  var f = n ? il(n) ? [n >> 16, n >> 8 & Qt, n & Qt] : 0 : Eu.black, r, m, d, p, g, y, v, z, x, N;
  if (!f) {
    if (n.substr(-1) === "," && (n = n.substr(0, n.length - 1)), Eu[n])
      f = Eu[n];
    else if (n.charAt(0) === "#") {
      if (n.length < 6 && (r = n.charAt(1), m = n.charAt(2), d = n.charAt(3), n = "#" + r + r + m + m + d + d + (n.length === 5 ? n.charAt(4) + n.charAt(4) : "")), n.length === 9)
        return f = parseInt(n.substr(1, 6), 16), [f >> 16, f >> 8 & Qt, f & Qt, parseInt(n.substr(7), 16) / 255];
      n = parseInt(n.substr(1), 16), f = [n >> 16, n >> 8 & Qt, n & Qt];
    } else if (n.substr(0, 3) === "hsl") {
      if (f = N = n.match(X1), !s)
        p = +f[0] % 360 / 360, g = +f[1] / 100, y = +f[2] / 100, m = y <= 0.5 ? y * (g + 1) : y + g - y * g, r = y * 2 - m, f.length > 3 && (f[3] *= 1), f[0] = Eo(p + 1 / 3, r, m), f[1] = Eo(p, r, m), f[2] = Eo(p - 1 / 3, r, m);
      else if (~n.indexOf("="))
        return f = n.match(g_), c && f.length < 4 && (f[3] = 1), f;
    } else
      f = n.match(X1) || Eu.transparent;
    f = f.map(Number);
  }
  return s && !N && (r = f[0] / Qt, m = f[1] / Qt, d = f[2] / Qt, v = Math.max(r, m, d), z = Math.min(r, m, d), y = (v + z) / 2, v === z ? p = g = 0 : (x = v - z, g = y > 0.5 ? x / (2 - v - z) : x / (v + z), p = v === r ? (m - d) / x + (m < d ? 6 : 0) : v === m ? (d - r) / x + 2 : (r - m) / x + 4, p *= 60), f[0] = ~~(p + 0.5), f[1] = ~~(g * 100 + 0.5), f[2] = ~~(y * 100 + 0.5)), c && f.length < 4 && (f[3] = 1), f;
}, j_ = function(n) {
  var s = [], c = [], f = -1;
  return n.split(Gl).forEach(function(r) {
    var m = r.match(pi) || [];
    s.push.apply(s, m), c.push(f += m.length + 1);
  }), s.c = c, s;
}, W1 = function(n, s, c) {
  var f = "", r = (n + f).match(Gl), m = s ? "hsla(" : "rgba(", d = 0, p, g, y, v;
  if (!r)
    return n;
  if (r = r.map(function(z) {
    return (z = q_(z, s, 1)) && m + (s ? z[0] + "," + z[1] + "%," + z[2] + "%," + z[3] : z.join(",")) + ")";
  }), c && (y = j_(n), p = c.c, p.join(f) !== y.c.join(f)))
    for (g = n.replace(Gl, "1").split(pi), v = g.length - 1; d < v; d++)
      f += g[d] + (~p.indexOf(d) ? r.shift() || m + "0,0,0,0)" : (y.length ? y : r.length ? r : c).shift());
  if (!g)
    for (g = n.split(Gl), v = g.length - 1; d < v; d++)
      f += g[d] + r[d];
  return f + g[v];
}, Gl = (function() {
  var h = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", n;
  for (n in Eu)
    h += "|" + n + "\\b";
  return new RegExp(h + ")", "gi");
})(), Jg = /hsl[a]?\(/, V_ = function(n) {
  var s = n.join(" "), c;
  if (Gl.lastIndex = 0, Gl.test(s))
    return c = Jg.test(s), n[1] = W1(n[1], c), n[0] = W1(n[0], c, j_(n[1])), !0;
}, wu, Pe = (function() {
  var h = Date.now, n = 500, s = 33, c = h(), f = c, r = 1e3 / 240, m = r, d = [], p, g, y, v, z, x, N = function b(B) {
    var G = h() - f, Q = B === !0, X, K, L, k;
    if ((G > n || G < 0) && (c += G - s), f += G, L = f - c, X = L - m, (X > 0 || Q) && (k = ++v.frame, z = L - v.time * 1e3, v.time = L = L / 1e3, m += X + (X >= r ? 0 : r - X), K = 1), Q || (p = g(b)), K)
      for (x = 0; x < d.length; x++)
        d[x](L, z, k, B);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      N(!0);
    },
    deltaRatio: function(B) {
      return z / (1e3 / (B || 60));
    },
    wake: function() {
      S_ && (!No && Jo() && (Qa = No = window, ko = Qa.document || {}, la.gsap = Ge, (Qa.gsapVersions || (Qa.gsapVersions = [])).push(Ge.version), T_(bs || Qa.GreenSockGlobals || !Qa.gsap && Qa || {}), L_.forEach(G_)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, p && v.sleep(), g = y || function(B) {
        return setTimeout(B, m - v.time * 1e3 + 1 | 0);
      }, wu = 1, N(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(p), wu = 0, g = Nu;
    },
    lagSmoothing: function(B, G) {
      n = B || 1 / 0, s = Math.min(G || 33, n);
    },
    fps: function(B) {
      r = 1e3 / (B || 240), m = v.time * 1e3 + r;
    },
    add: function(B, G, Q) {
      var X = G ? function(K, L, k, U) {
        B(K, L, k, U), v.remove(X);
      } : B;
      return v.remove(B), d[Q ? "unshift" : "push"](X), Ai(), X;
    },
    remove: function(B, G) {
      ~(G = d.indexOf(B)) && d.splice(G, 1) && x >= G && x--;
    },
    _listeners: d
  }, v;
})(), Ai = function() {
  return !wu && Pe.wake();
}, St = {}, kg = /^[\d.\-M][\d.\-,\s]/, Wg = /["']/g, $g = function(n) {
  for (var s = {}, c = n.substr(1, n.length - 3).split(":"), f = c[0], r = 1, m = c.length, d, p, g; r < m; r++)
    p = c[r], d = r !== m - 1 ? p.lastIndexOf(",") : p.length, g = p.substr(0, d), s[f] = isNaN(g) ? g.replace(Wg, "").trim() : +g, f = p.substr(d + 1).trim();
  return s;
}, Ig = function(n) {
  var s = n.indexOf("(") + 1, c = n.indexOf(")"), f = n.indexOf("(", s);
  return n.substring(s, ~f && f < c ? n.indexOf(")", c + 1) : c);
}, Pg = function(n) {
  var s = (n + "").split("("), c = St[s[0]];
  return c && s.length > 1 && c.config ? c.config.apply(null, ~n.indexOf("{") ? [$g(s[1])] : Ig(n).split(",").map(x_)) : St._CE && kg.test(n) ? St._CE("", n) : c;
}, t4 = function(n) {
  return function(s) {
    return 1 - n(1 - s);
  };
}, Tn = function(n, s) {
  return n && (Wt(n) ? n : St[n] || Pg(n)) || s;
}, zn = function(n, s, c, f) {
  c === void 0 && (c = function(p) {
    return 1 - s(1 - p);
  }), f === void 0 && (f = function(p) {
    return p < 0.5 ? s(p * 2) / 2 : 1 - s((1 - p) * 2) / 2;
  });
  var r = {
    easeIn: s,
    easeOut: c,
    easeInOut: f
  }, m;
  return Qe(n, function(d) {
    St[d] = la[d] = r, St[m = d.toLowerCase()] = c;
    for (var p in r)
      St[m + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = St[d + "." + p] = r[p];
  }), r;
}, X_ = function(n) {
  return function(s) {
    return s < 0.5 ? (1 - n(1 - s * 2)) / 2 : 0.5 + n((s - 0.5) * 2) / 2;
  };
}, xo = function h(n, s, c) {
  var f = s >= 1 ? s : 1, r = (c || (n ? 0.3 : 0.45)) / (s < 1 ? s : 1), m = r / Do * (Math.asin(1 / f) || 0), d = function(y) {
    return y === 1 ? 1 : f * Math.pow(2, -10 * y) * Ag((y - m) * r) + 1;
  }, p = n === "out" ? d : n === "in" ? function(g) {
    return 1 - d(1 - g);
  } : X_(d);
  return r = Do / r, p.config = function(g, y) {
    return h(n, g, y);
  }, p;
}, Co = function h(n, s) {
  s === void 0 && (s = 1.70158);
  var c = function(m) {
    return m ? --m * m * ((s + 1) * m + s) + 1 : 0;
  }, f = n === "out" ? c : n === "in" ? function(r) {
    return 1 - c(1 - r);
  } : X_(c);
  return f.config = function(r) {
    return h(n, r);
  }, f;
};
Qe("Linear,Quad,Cubic,Quart,Quint,Strong", function(h, n) {
  var s = n < 5 ? n + 1 : n;
  zn(h + ",Power" + (s - 1), n ? function(c) {
    return Math.pow(c, s);
  } : function(c) {
    return c;
  }, function(c) {
    return 1 - Math.pow(1 - c, s);
  }, function(c) {
    return c < 0.5 ? Math.pow(c * 2, s) / 2 : 1 - Math.pow((1 - c) * 2, s) / 2;
  });
});
St.Linear.easeNone = St.none = St.Linear.easeIn;
zn("Elastic", xo("in"), xo("out"), xo());
(function(h, n) {
  var s = 1 / n, c = 2 * s, f = 2.5 * s, r = function(d) {
    return d < s ? h * d * d : d < c ? h * Math.pow(d - 1.5 / n, 2) + 0.75 : d < f ? h * (d -= 2.25 / n) * d + 0.9375 : h * Math.pow(d - 2.625 / n, 2) + 0.984375;
  };
  zn("Bounce", function(m) {
    return 1 - r(1 - m);
  }, r);
})(7.5625, 2.75);
zn("Expo", function(h) {
  return Math.pow(2, 10 * (h - 1)) * h + h * h * h * h * h * h * (1 - h);
});
zn("Circ", function(h) {
  return -(p_(1 - h * h) - 1);
});
zn("Sine", function(h) {
  return h === 1 ? 1 : -zg(h * Tg) + 1;
});
zn("Back", Co("in"), Co("out"), Co());
St.SteppedEase = St.steps = la.SteppedEase = {
  config: function(n, s) {
    n === void 0 && (n = 1);
    var c = 1 / n, f = n + (s ? 0 : 1), r = s ? 1 : 0, m = 1 - wt;
    return function(d) {
      return ((f * Gu(0, m, d) | 0) + r) * c;
    };
  }
};
Bu.ease = St["quad.out"];
Qe("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(h) {
  return Io += h + "," + h + "Params,";
});
var K_ = function(n, s) {
  this.id = bg++, n._gsap = this, this.target = n, this.harness = s, this.get = s ? s.get : A_, this.set = s ? s.getSetter : n0;
}, Hu = /* @__PURE__ */ (function() {
  function h(s) {
    this.vars = s, this._delay = +s.delay || 0, (this._repeat = s.repeat === 1 / 0 ? -2 : s.repeat || 0) && (this._rDelay = s.repeatDelay || 0, this._yoyo = !!s.yoyo || !!s.yoyoEase), this._ts = 1, zi(this, +s.duration, 1, 1), this.data = s.data, Vt && (this._ctx = Vt, Vt.data.push(this)), wu || Pe.wake();
  }
  var n = h.prototype;
  return n.delay = function(c) {
    return c || c === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + c - this._delay), this._delay = c, this) : this._delay;
  }, n.duration = function(c) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? c + (c + this._rDelay) * this._repeat : c) : this.totalDuration() && this._dur;
  }, n.totalDuration = function(c) {
    return arguments.length ? (this._dirty = 0, zi(this, this._repeat < 0 ? c : (c - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, n.totalTime = function(c, f) {
    if (Ai(), !arguments.length)
      return this._tTime;
    var r = this._dp;
    if (r && r.smoothChildTiming && this._ts) {
      for (Ns(this, c), !r._dp || r.parent || R_(r, this); r && r.parent; )
        r.parent._time !== r._start + (r._ts >= 0 ? r._tTime / r._ts : (r.totalDuration() - r._tTime) / -r._ts) && r.totalTime(r._tTime, !0), r = r.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && c < this._tDur || this._ts < 0 && c > 0 || !this._tDur && !c) && Ya(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== c || !this._dur && !f || this._initted && Math.abs(this._zTime) === wt || !this._initted && this._dur && c || !c && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = c), E_(this, c, f)), this;
  }, n.time = function(c, f) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), c + F1(this)) % (this._dur + this._rDelay) || (c ? this._dur : 0), f) : this._time;
  }, n.totalProgress = function(c, f) {
    return arguments.length ? this.totalTime(this.totalDuration() * c, f) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, n.progress = function(c, f) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - c : c) + F1(this), f) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, n.iteration = function(c, f) {
    var r = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (c - 1) * r, f) : this._repeat ? bi(this._tTime, r) + 1 : 1;
  }, n.timeScale = function(c, f) {
    if (!arguments.length)
      return this._rts === -wt ? 0 : this._rts;
    if (this._rts === c)
      return this;
    var r = this.parent && this._ts ? Es(this.parent._time, this) : this._tTime, m = this._rts < 0;
    this._rts = +c || 0, this._ts = this._ps || c === -wt ? 0 : this._rts;
    var d = this.totalDuration();
    return (m !== this._rts < 0 || r > 0 && r < d) && this.totalTime(Gu(-Math.abs(this._delay), d, r), f !== !1), Ds(this), Ug(this);
  }, n.paused = function(c) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== c)
      if (this._ps = c, c)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Ai(), this._ts = this._rts;
        var f = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, r = this.progress() === 1 && Math.abs(this._zTime) !== wt, m;
        if (r)
          for (this._tTime -= wt, m = this._first; m; ) {
            if (!m._dur && m._zTime < 0 && m._ts && m._start <= f + wt) {
              r = !1;
              break;
            }
            m = m._next;
          }
        this.totalTime(f, r);
      }
    return this;
  }, n.startTime = function(c) {
    if (arguments.length) {
      this._start = Kt(c);
      var f = this.parent || this._dp;
      return f && (f._sort || !this.parent) && Ya(f, this, this._start - this._delay), this;
    }
    return this._start;
  }, n.endTime = function(c) {
    return this._start + (He(c) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, n.rawTime = function(c) {
    var f = this.parent || this._dp;
    return f ? c && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Es(f.rawTime(c), this) : this._tTime : this._tTime;
  }, n.revert = function(c) {
    c === void 0 && (c = Mg);
    var f = Te;
    return Te = c, t0(this) && (this.timeline && this.timeline.revert(c), this.totalTime(-0.01, c.suppressEvents)), this.data !== "nested" && c.kill !== !1 && this.kill(), Te = f, this;
  }, n.globalTime = function(c) {
    for (var f = this, r = arguments.length ? c : f.rawTime(); f; )
      r = f._start + r / (Math.abs(f._ts) || 1), f = f._dp;
    return !this.parent && this._sat ? this._sat.globalTime(c) : r;
  }, n.repeat = function(c) {
    return arguments.length ? (this._repeat = c === 1 / 0 ? -2 : c, J1(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, n.repeatDelay = function(c) {
    if (arguments.length) {
      var f = this._time;
      return this._rDelay = c, J1(this), f ? this.time(f) : this;
    }
    return this._rDelay;
  }, n.yoyo = function(c) {
    return arguments.length ? (this._yoyo = c, this) : this._yoyo;
  }, n.seek = function(c, f) {
    return this.totalTime(_a(this, c), He(f));
  }, n.restart = function(c, f) {
    return this.play().totalTime(c ? -this._delay : 0, He(f)), this._dur || (this._zTime = -wt), this;
  }, n.play = function(c, f) {
    return c != null && this.seek(c, f), this.reversed(!1).paused(!1);
  }, n.reverse = function(c, f) {
    return c != null && this.seek(c || this.totalDuration(), f), this.reversed(!0).paused(!1);
  }, n.pause = function(c, f) {
    return c != null && this.seek(c, f), this.paused(!0);
  }, n.resume = function() {
    return this.paused(!1);
  }, n.reversed = function(c) {
    return arguments.length ? (!!c !== this.reversed() && this.timeScale(-this._rts || (c ? -wt : 0)), this) : this._rts < 0;
  }, n.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -wt, this;
  }, n.isActive = function() {
    var c = this.parent || this._dp, f = this._start, r;
    return !!(!c || this._ts && this._initted && c.isActive() && (r = c.rawTime(!0)) >= f && r < this.endTime(!0) - wt);
  }, n.eventCallback = function(c, f, r) {
    var m = this.vars;
    return arguments.length > 1 ? (f ? (m[c] = f, r && (m[c + "Params"] = r), c === "onUpdate" && (this._onUpdate = f)) : delete m[c], this) : m[c];
  }, n.then = function(c) {
    var f = this, r = f._prom;
    return new Promise(function(m) {
      var d = Wt(c) ? c : C_, p = function() {
        var y = f.then;
        f.then = null, r && r(), Wt(d) && (d = d(f)) && (d.then || d === f) && (f.then = y), m(d), f.then = y;
      };
      f._initted && f.totalProgress() === 1 && f._ts >= 0 || !f._tTime && f._ts < 0 ? p() : f._prom = p;
    });
  }, n.kill = function() {
    Au(this);
  }, h;
})();
na(Hu.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -wt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var we = /* @__PURE__ */ (function(h) {
  __(n, h);
  function n(c, f) {
    var r;
    return c === void 0 && (c = {}), r = h.call(this, c) || this, r.labels = {}, r.smoothChildTiming = !!c.smoothChildTiming, r.autoRemoveChildren = !!c.autoRemoveChildren, r._sort = He(c.sortChildren), Zt && Ya(c.parent || Zt, ll(r), f), c.reversed && r.reverse(), c.paused && r.paused(!0), c.scrollTrigger && M_(ll(r), c.scrollTrigger), r;
  }
  var s = n.prototype;
  return s.to = function(f, r, m) {
    return Ou(0, arguments, this), this;
  }, s.from = function(f, r, m) {
    return Ou(1, arguments, this), this;
  }, s.fromTo = function(f, r, m, d) {
    return Ou(2, arguments, this), this;
  }, s.set = function(f, r, m) {
    return r.duration = 0, r.parent = this, Cu(r).repeatDelay || (r.repeat = 0), r.immediateRender = !!r.immediateRender, new ne(f, r, _a(this, m), 1), this;
  }, s.call = function(f, r, m) {
    return Ya(this, ne.delayedCall(0, f, r), m);
  }, s.staggerTo = function(f, r, m, d, p, g, y) {
    return m.duration = r, m.stagger = m.stagger || d, m.onComplete = g, m.onCompleteParams = y, m.parent = this, new ne(f, m, _a(this, p)), this;
  }, s.staggerFrom = function(f, r, m, d, p, g, y) {
    return m.runBackwards = 1, Cu(m).immediateRender = He(m.immediateRender), this.staggerTo(f, r, m, d, p, g, y);
  }, s.staggerFromTo = function(f, r, m, d, p, g, y, v) {
    return d.startAt = m, Cu(d).immediateRender = He(d.immediateRender), this.staggerTo(f, r, d, p, g, y, v);
  }, s.render = function(f, r, m) {
    var d = this._time, p = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = f <= 0 ? 0 : Kt(f), v = this._zTime < 0 != f < 0 && (this._initted || !g), z, x, N, b, B, G, Q, X, K, L, k, U;
    if (this !== Zt && y > p && f >= 0 && (y = p), y !== this._tTime || m || v) {
      if (d !== this._time && g && (y += this._time - d, f += this._time - d), z = y, K = this._start, X = this._ts, G = !X, v && (g || (d = this._zTime), (f || !r) && (this._zTime = f)), this._repeat) {
        if (k = this._yoyo, B = g + this._rDelay, this._repeat < -1 && f < 0)
          return this.totalTime(B * 100 + f, r, m);
        if (z = Kt(y % B), y === p ? (b = this._repeat, z = g) : (L = Kt(y / B), b = ~~L, b && b === L && (z = g, b--), z > g && (z = g)), L = bi(this._tTime, B), !d && this._tTime && L !== b && this._tTime - L * B - this._dur <= 0 && (L = b), k && b & 1 && (z = g - z, U = 1), b !== L && !this._lock) {
          var j = k && L & 1, V = j === (k && b & 1);
          if (b < L && (j = !j), d = j ? 0 : y % g ? g : y, this._lock = 1, this.render(d || (U ? 0 : Kt(b * B)), r, !g)._lock = 0, this._tTime = y, !r && this.parent && ta(this, "onRepeat"), this.vars.repeatRefresh && !U && (this.invalidate()._lock = 1, L = b), d && d !== this._time || G !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, p = this._tDur, V && (this._lock = 2, d = j ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !U && this.invalidate()), this._lock = 0, !this._ts && !G)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (Q = Yg(this, Kt(d), Kt(z)), Q && (y -= z - (z = Q._start))), this._tTime = y, this._time = z, this._act = !!X, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = f, d = 0), !d && y && g && !r && !L && (ta(this, "onStart"), this._tTime !== y))
        return this;
      if (z >= d && f >= 0)
        for (x = this._first; x; ) {
          if (N = x._next, (x._act || z >= x._start) && x._ts && Q !== x) {
            if (x.parent !== this)
              return this.render(f, r, m);
            if (x.render(x._ts > 0 ? (z - x._start) * x._ts : (x._dirty ? x.totalDuration() : x._tDur) + (z - x._start) * x._ts, r, m), z !== this._time || !this._ts && !G) {
              Q = 0, N && (y += this._zTime = -wt);
              break;
            }
          }
          x = N;
        }
      else {
        x = this._last;
        for (var I = f < 0 ? f : z; x; ) {
          if (N = x._prev, (x._act || I <= x._end) && x._ts && Q !== x) {
            if (x.parent !== this)
              return this.render(f, r, m);
            if (x.render(x._ts > 0 ? (I - x._start) * x._ts : (x._dirty ? x.totalDuration() : x._tDur) + (I - x._start) * x._ts, r, m || Te && t0(x)), z !== this._time || !this._ts && !G) {
              Q = 0, N && (y += this._zTime = I ? -wt : wt);
              break;
            }
          }
          x = N;
        }
      }
      if (Q && !r && (this.pause(), Q.render(z >= d ? 0 : -wt)._zTime = z >= d ? 1 : -1, this._ts))
        return this._start = K, Ds(this), this.render(f, r, m);
      this._onUpdate && !r && ta(this, "onUpdate", !0), (y === p && this._tTime >= this.totalDuration() || !y && d) && (K === this._start || Math.abs(X) !== Math.abs(this._ts)) && (this._lock || ((f || !g) && (y === p && this._ts > 0 || !y && this._ts < 0) && ql(this, 1), !r && !(f < 0 && !d) && (y || d || !p) && (ta(this, y === p && f >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < p && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, s.add = function(f, r) {
    var m = this;
    if (il(r) || (r = _a(this, r, f)), !(f instanceof Hu)) {
      if (Ae(f))
        return f.forEach(function(d) {
          return m.add(d, r);
        }), this;
      if (oe(f))
        return this.addLabel(f, r);
      if (Wt(f))
        f = ne.delayedCall(0, f);
      else
        return this;
    }
    return this !== f ? Ya(this, f, r) : this;
  }, s.getChildren = function(f, r, m, d) {
    f === void 0 && (f = !0), r === void 0 && (r = !0), m === void 0 && (m = !0), d === void 0 && (d = -pa);
    for (var p = [], g = this._first; g; )
      g._start >= d && (g instanceof ne ? r && p.push(g) : (m && p.push(g), f && p.push.apply(p, g.getChildren(!0, r, m)))), g = g._next;
    return p;
  }, s.getById = function(f) {
    for (var r = this.getChildren(1, 1, 1), m = r.length; m--; )
      if (r[m].vars.id === f)
        return r[m];
  }, s.remove = function(f) {
    return oe(f) ? this.removeLabel(f) : Wt(f) ? this.killTweensOf(f) : (f.parent === this && Bs(this, f), f === this._recent && (this._recent = this._last), Sn(this));
  }, s.totalTime = function(f, r) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Kt(Pe.time - (this._ts > 0 ? f / this._ts : (this.totalDuration() - f) / -this._ts))), h.prototype.totalTime.call(this, f, r), this._forcing = 0, this) : this._tTime;
  }, s.addLabel = function(f, r) {
    return this.labels[f] = _a(this, r), this;
  }, s.removeLabel = function(f) {
    return delete this.labels[f], this;
  }, s.addPause = function(f, r, m) {
    var d = ne.delayedCall(0, r || Nu, m);
    return d.data = "isPause", this._hasPause = 1, Ya(this, d, _a(this, f));
  }, s.removePause = function(f) {
    var r = this._first;
    for (f = _a(this, f); r; )
      r._start === f && r.data === "isPause" && ql(r), r = r._next;
  }, s.killTweensOf = function(f, r, m) {
    for (var d = this.getTweensOf(f, m), p = d.length; p--; )
      Hl !== d[p] && d[p].kill(f, r);
    return this;
  }, s.getTweensOf = function(f, r) {
    for (var m = [], d = ya(f), p = this._first, g = il(r), y; p; )
      p instanceof ne ? Bg(p._targets, d) && (g ? (!Hl || p._initted && p._ts) && p.globalTime(0) <= r && p.globalTime(p.totalDuration()) > r : !r || p.isActive()) && m.push(p) : (y = p.getTweensOf(d, r)).length && m.push.apply(m, y), p = p._next;
    return m;
  }, s.tweenTo = function(f, r) {
    r = r || {};
    var m = this, d = _a(m, f), p = r, g = p.startAt, y = p.onStart, v = p.onStartParams, z = p.immediateRender, x, N = ne.to(m, na({
      ease: r.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: r.duration || Math.abs((d - (g && "time" in g ? g.time : m._time)) / m.timeScale()) || wt,
      onStart: function() {
        if (m.pause(), !x) {
          var B = r.duration || Math.abs((d - (g && "time" in g ? g.time : m._time)) / m.timeScale());
          N._dur !== B && zi(N, B, 0, 1).render(N._time, !0, !0), x = 1;
        }
        y && y.apply(N, v || []);
      }
    }, r));
    return z ? N.render(0) : N;
  }, s.tweenFromTo = function(f, r, m) {
    return this.tweenTo(r, na({
      startAt: {
        time: _a(this, f)
      }
    }, m));
  }, s.recent = function() {
    return this._recent;
  }, s.nextLabel = function(f) {
    return f === void 0 && (f = this._time), k1(this, _a(this, f));
  }, s.previousLabel = function(f) {
    return f === void 0 && (f = this._time), k1(this, _a(this, f), 1);
  }, s.currentLabel = function(f) {
    return arguments.length ? this.seek(f, !0) : this.previousLabel(this._time + wt);
  }, s.shiftChildren = function(f, r, m) {
    m === void 0 && (m = 0);
    var d = this._first, p = this.labels, g;
    for (f = Kt(f); d; )
      d._start >= m && (d._start += f, d._end += f), d = d._next;
    if (r)
      for (g in p)
        p[g] >= m && (p[g] += f);
    return Sn(this);
  }, s.invalidate = function(f) {
    var r = this._first;
    for (this._lock = 0; r; )
      r.invalidate(f), r = r._next;
    return h.prototype.invalidate.call(this, f);
  }, s.clear = function(f) {
    f === void 0 && (f = !0);
    for (var r = this._first, m; r; )
      m = r._next, this.remove(r), r = m;
    return this._dp && (this._time = this._tTime = this._pTime = 0), f && (this.labels = {}), Sn(this);
  }, s.totalDuration = function(f) {
    var r = 0, m = this, d = m._last, p = pa, g, y, v;
    if (arguments.length)
      return m.timeScale((m._repeat < 0 ? m.duration() : m.totalDuration()) / (m.reversed() ? -f : f));
    if (m._dirty) {
      for (v = m.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), y = d._start, y > p && m._sort && d._ts && !m._lock ? (m._lock = 1, Ya(m, d, y - d._delay, 1)._lock = 0) : p = y, y < 0 && d._ts && (r -= y, (!v && !m._dp || v && v.smoothChildTiming) && (m._start += Kt(y / m._ts), m._time -= y, m._tTime -= y), m.shiftChildren(-y, !1, -1 / 0), p = 0), d._end > r && d._ts && (r = d._end), d = g;
      zi(m, m === Zt && m._time > r ? m._time : r, 1, 1), m._dirty = 0;
    }
    return m._tDur;
  }, n.updateRoot = function(f) {
    if (Zt._ts && (E_(Zt, Es(f, Zt)), z_ = Pe.frame), Pe.frame >= K1) {
      K1 += aa.autoSleep || 120;
      var r = Zt._first;
      if ((!r || !r._ts) && aa.autoSleep && Pe._listeners.length < 2) {
        for (; r && !r._ts; )
          r = r._next;
        r || Pe.sleep();
      }
    }
  }, n;
})(Hu);
na(we.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var e4 = function(n, s, c, f, r, m, d) {
  var p = new Ye(this._pt, n, s, 0, 1, W_, null, r), g = 0, y = 0, v, z, x, N, b, B, G, Q;
  for (p.b = c, p.e = f, c += "", f += "", (G = ~f.indexOf("random(")) && (f = Uu(f)), m && (Q = [c, f], m(Q, n, s), c = Q[0], f = Q[1]), z = c.match(zo) || []; v = zo.exec(f); )
    N = v[0], b = f.substring(g, v.index), x ? x = (x + 1) % 5 : b.substr(-5) === "rgba(" && (x = 1), N !== z[y++] && (B = parseFloat(z[y - 1]) || 0, p._pt = {
      _next: p._pt,
      p: b || y === 1 ? b : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: B,
      c: N.charAt(1) === "=" ? gi(B, N) - B : parseFloat(N) - B,
      m: x && x < 4 ? Math.round : 0
    }, g = zo.lastIndex);
  return p.c = g < f.length ? f.substring(g, f.length) : "", p.fp = d, (v_.test(f) || G) && (p.e = 0), this._pt = p, p;
}, e0 = function(n, s, c, f, r, m, d, p, g, y) {
  Wt(f) && (f = f(r || 0, n, m));
  var v = n[s], z = c !== "get" ? c : Wt(v) ? g ? n[s.indexOf("set") || !Wt(n["get" + s.substr(3)]) ? s : "get" + s.substr(3)](g) : n[s]() : v, x = Wt(v) ? g ? u4 : J_ : l0, N;
  if (oe(f) && (~f.indexOf("random(") && (f = Uu(f)), f.charAt(1) === "=" && (N = gi(z, f) + (ze(z) || 0), (N || N === 0) && (f = N))), !y || z !== f || Lo)
    return !isNaN(z * f) && f !== "" ? (N = new Ye(this._pt, n, s, +z || 0, f - (z || 0), typeof v == "boolean" ? s4 : k_, 0, x), g && (N.fp = g), d && N.modifier(d, this, n), this._pt = N) : (!v && !(s in n) && Wo(s, f), e4.call(this, n, s, z, f, x, p || aa.stringFilter, g));
}, a4 = function(n, s, c, f, r) {
  if (Wt(n) && (n = Ru(n, r, s, c, f)), !Ga(n) || n.style && n.nodeType || Ae(n) || y_(n))
    return oe(n) ? Ru(n, r, s, c, f) : n;
  var m = {}, d;
  for (d in n)
    m[d] = Ru(n[d], r, s, c, f);
  return m;
}, Z_ = function(n, s, c, f, r, m) {
  var d, p, g, y;
  if (Ie[n] && (d = new Ie[n]()).init(r, d.rawVars ? s[n] : a4(s[n], f, r, m, c), c, f, m) !== !1 && (c._pt = p = new Ye(c._pt, r, n, 0, 1, d.render, d, 0, d.priority), c !== yi))
    for (g = c._ptLookup[c._targets.indexOf(r)], y = d._props.length; y--; )
      g[d._props[y]] = p;
  return d;
}, Hl, Lo, a0 = function h(n, s, c) {
  var f = n.vars, r = f.ease, m = f.startAt, d = f.immediateRender, p = f.lazy, g = f.onUpdate, y = f.runBackwards, v = f.yoyoEase, z = f.keyframes, x = f.autoRevert, N = n._dur, b = n._startAt, B = n._targets, G = n.parent, Q = G && G.data === "nested" ? G.vars.targets : B, X = n._overwrite === "auto" && !Zo, K = n.timeline, L = f.easeReverse || v, k, U, j, V, I, mt, ft, ht, Tt, st, Y, Z, F;
  if (K && (!z || !r) && (r = "none"), n._ease = Tn(r, Bu.ease), n._rEase = L && (Tn(L) || n._ease), n._from = !K && !!f.runBackwards, n._from && (n.ratio = 1), !K || z && !f.stagger) {
    if (ht = B[0] ? vn(B[0]).harness : 0, Z = ht && f[ht.prop], k = As(f, $o), b && (b._zTime < 0 && b.progress(1), s < 0 && y && d && !x ? b.render(-1, !0) : b.revert(y && N ? vs : Rg), b._lazy = 0), m) {
      if (ql(n._startAt = ne.set(B, na({
        data: "isStart",
        overwrite: !1,
        parent: G,
        immediateRender: !0,
        lazy: !b && He(p),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return ta(n, "onUpdate");
        },
        stagger: 0
      }, m))), n._startAt._dp = 0, n._startAt._sat = n, s < 0 && (Te || !d && !x) && n._startAt.revert(vs), d && N && s <= 0 && c <= 0) {
        s && (n._zTime = s);
        return;
      }
    } else if (y && N && !b) {
      if (s && (d = !1), j = na({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !b && He(p),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: G
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, k), Z && (j[ht.prop] = Z), ql(n._startAt = ne.set(B, j)), n._startAt._dp = 0, n._startAt._sat = n, s < 0 && (Te ? n._startAt.revert(vs) : n._startAt.render(-1, !0)), n._zTime = s, !d)
        h(n._startAt, wt, wt);
      else if (!s)
        return;
    }
    for (n._pt = n._ptCache = 0, p = N && He(p) || p && !N, U = 0; U < B.length; U++) {
      if (I = B[U], ft = I._gsap || Po(B)[U]._gsap, n._ptLookup[U] = st = {}, Uo[ft.id] && Ll.length && zs(), Y = Q === B ? U : Q.indexOf(I), ht && (Tt = new ht()).init(I, Z || k, n, Y, Q) !== !1 && (n._pt = V = new Ye(n._pt, I, Tt.name, 0, 1, Tt.render, Tt, 0, Tt.priority), Tt._props.forEach(function(et) {
        st[et] = V;
      }), Tt.priority && (mt = 1)), !ht || Z)
        for (j in k)
          Ie[j] && (Tt = Z_(j, k, n, Y, I, Q)) ? Tt.priority && (mt = 1) : st[j] = V = e0.call(n, I, j, "get", k[j], Y, Q, 0, f.stringFilter);
      n._op && n._op[U] && n.kill(I, n._op[U]), X && n._pt && (Hl = n, Zt.killTweensOf(I, st, n.globalTime(s)), F = !n.parent, Hl = 0), n._pt && p && (Uo[ft.id] = 1);
    }
    mt && $_(n), n._onInit && n._onInit(n);
  }
  n._onUpdate = g, n._initted = (!n._op || n._pt) && !F, z && s <= 0 && K.render(pa, !0, !0);
}, l4 = function(n, s, c, f, r, m, d, p) {
  var g = (n._pt && n._ptCache || (n._ptCache = {}))[s], y, v, z, x;
  if (!g)
    for (g = n._ptCache[s] = [], z = n._ptLookup, x = n._targets.length; x--; ) {
      if (y = z[x][s], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== s && y.fp !== s; )
          y = y._next;
      if (!y)
        return Lo = 1, n.vars[s] = "+=0", a0(n, d), Lo = 0, p ? Du(s + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (x = g.length; x--; )
    v = g[x], y = v._pt || v, y.s = (f || f === 0) && !r ? f : y.s + (f || 0) + m * y.c, y.c = c - y.s, v.e && (v.e = It(c) + ze(v.e)), v.b && (v.b = y.s + ze(v.b));
}, n4 = function(n, s) {
  var c = n[0] ? vn(n[0]).harness : 0, f = c && c.aliases, r, m, d, p;
  if (!f)
    return s;
  r = Ti({}, s);
  for (m in f)
    if (m in r)
      for (p = f[m].split(","), d = p.length; d--; )
        r[p[d]] = r[m];
  return r;
}, i4 = function(n, s, c, f) {
  var r = s.ease || f || "power1.inOut", m, d;
  if (Ae(s))
    d = c[n] || (c[n] = []), s.forEach(function(p, g) {
      return d.push({
        t: g / (s.length - 1) * 100,
        v: p,
        e: r
      });
    });
  else
    for (m in s)
      d = c[m] || (c[m] = []), m === "ease" || d.push({
        t: parseFloat(n),
        v: s[m],
        e: r
      });
}, Ru = function(n, s, c, f, r) {
  return Wt(n) ? n.call(s, c, f, r) : oe(n) && ~n.indexOf("random(") ? Uu(n) : n;
}, Cs = Io + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", F_ = {};
Qe(Cs + ",id,stagger,delay,duration,paused,scrollTrigger", function(h) {
  return F_[h] = 1;
});
Cs = Cs.split(",");
var ne = /* @__PURE__ */ (function(h) {
  __(n, h);
  function n(c, f, r, m) {
    var d;
    typeof f == "number" && (r.duration = f, f = r, r = null), d = h.call(this, m ? f : Cu(f)) || this;
    var p = d.vars, g = p.duration, y = p.delay, v = p.immediateRender, z = p.stagger, x = p.overwrite, N = p.keyframes, b = p.defaults, B = p.scrollTrigger, G = f.parent || Zt, Q = (Ae(c) || y_(c) ? il(c[0]) : "length" in f) ? [c] : ya(c), X, K, L, k, U, j, V, I;
    if (d._targets = Q.length ? Po(Q) : Du("GSAP target " + c + " not found. https://gsap.com", !aa.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = x, N || z || ys(g) || ys(y)) {
      f = d.vars;
      var mt = f.easeReverse || f.yoyoEase;
      if (X = d.timeline = new we({
        data: "nested",
        defaults: b || {},
        targets: G && G.data === "nested" ? G.vars.targets : Q
      }), X.kill(), X.parent = X._dp = ll(d), X._start = 0, z || ys(g) || ys(y)) {
        if (k = Q.length, V = z && U_(z), Ga(z))
          for (U in z)
            ~Cs.indexOf(U) && (I || (I = {}), I[U] = z[U]);
        for (K = 0; K < k; K++)
          L = As(f, F_), L.stagger = 0, mt && (L.easeReverse = mt), I && Ti(L, I), j = Q[K], L.duration = +Ru(g, ll(d), K, j, Q), L.delay = (+Ru(y, ll(d), K, j, Q) || 0) - d._delay, !z && k === 1 && L.delay && (d._delay = y = L.delay, d._start += y, L.delay = 0), X.to(j, L, V ? V(K, j, Q) : 0), X._ease = St.none;
        X.duration() ? g = y = 0 : d.timeline = 0;
      } else if (N) {
        Cu(na(X.vars.defaults, {
          ease: "none"
        })), X._ease = Tn(N.ease || f.ease || "none");
        var ft = 0, ht, Tt, st;
        if (Ae(N))
          N.forEach(function(Y) {
            return X.to(Q, Y, ">");
          }), X.duration();
        else {
          L = {};
          for (U in N)
            U === "ease" || U === "easeEach" || i4(U, N[U], L, N.easeEach);
          for (U in L)
            for (ht = L[U].sort(function(Y, Z) {
              return Y.t - Z.t;
            }), ft = 0, K = 0; K < ht.length; K++)
              Tt = ht[K], st = {
                ease: Tt.e,
                duration: (Tt.t - (K ? ht[K - 1].t : 0)) / 100 * g
              }, st[U] = Tt.v, X.to(Q, st, ft), ft += st.duration;
          X.duration() < g && X.to({}, {
            duration: g - X.duration()
          });
        }
      }
      g || d.duration(g = X.duration());
    } else
      d.timeline = 0;
    return x === !0 && !Zo && (Hl = ll(d), Zt.killTweensOf(Q), Hl = 0), Ya(G, ll(d), r), f.reversed && d.reverse(), f.paused && d.paused(!0), (v || !g && !N && d._start === Kt(G._time) && He(v) && wg(ll(d)) && G.data !== "nested") && (d._tTime = -wt, d.render(Math.max(0, -y) || 0)), B && M_(ll(d), B), d;
  }
  var s = n.prototype;
  return s.render = function(f, r, m) {
    var d = this._time, p = this._tDur, g = this._dur, y = f < 0, v = f > p - wt && !y ? p : f < wt ? 0 : f, z, x, N, b, B, G, Q, X;
    if (!g)
      Qg(this, f, r, m);
    else if (v !== this._tTime || !f || m || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (z = v, X = this.timeline, this._repeat) {
        if (b = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(b * 100 + f, r, m);
        if (z = Kt(v % b), v === p ? (N = this._repeat, z = g) : (B = Kt(v / b), N = ~~B, N && N === B ? (z = g, N--) : z > g && (z = g)), G = this._yoyo && N & 1, G && (z = g - z), B = bi(this._tTime, b), z === d && !m && this._initted && N === B)
          return this._tTime = v, this;
        N !== B && this.vars.repeatRefresh && !G && !this._lock && z !== b && this._initted && (this._lock = m = 1, this.render(Kt(b * N), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (B_(this, y ? f : z, m, r, v))
          return this._tTime = 0, this;
        if (d !== this._time && !(m && this.vars.repeatRefresh && N !== B))
          return this;
        if (g !== this._dur)
          return this.render(f, r, m);
      }
      if (this._rEase) {
        var K = z < d;
        if (K !== this._inv) {
          var L = K ? d : g - d;
          this._inv = K, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = L ? (K ? -1 : 1) / L : 0, this._invScale = K ? -this.ratio : 1 - this.ratio, this._invEase = K ? this._rEase : this._ease;
        }
        this.ratio = Q = this._invRatio + this._invScale * this._invEase((z - this._invTime) * this._invRecip);
      } else
        this.ratio = Q = this._ease(z / g);
      if (this._from && (this.ratio = Q = 1 - Q), this._tTime = v, this._time = z, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && v && !r && !B && (ta(this, "onStart"), this._tTime !== v))
        return this;
      for (x = this._pt; x; )
        x.r(Q, x.d), x = x._next;
      X && X.render(f < 0 ? f : X._dur * X._ease(z / this._dur), r, m) || this._startAt && (this._zTime = f), this._onUpdate && !r && (y && wo(this, f, r, m), ta(this, "onUpdate")), this._repeat && N !== B && this.vars.onRepeat && !r && this.parent && ta(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (y && !this._onUpdate && wo(this, f, !0, !0), (f || !g) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && ql(this, 1), !r && !(y && !d) && (v || d || G) && (ta(this, v === p ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < p && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, s.targets = function() {
    return this._targets;
  }, s.invalidate = function(f) {
    return (!f || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(f), h.prototype.invalidate.call(this, f);
  }, s.resetTo = function(f, r, m, d, p) {
    wu || Pe.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || a0(this, g), y = this._ease(g / this._dur), l4(this, f, r, m, d, y, g, p) ? this.resetTo(f, r, m, d, 1) : (Ns(this, 0), this.parent || O_(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, s.kill = function(f, r) {
    if (r === void 0 && (r = "all"), !f && (!r || r === "all"))
      return this._lazy = this._pt = 0, this.parent ? Au(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Te), this;
    if (this.timeline) {
      var m = this.timeline.totalDuration();
      return this.timeline.killTweensOf(f, r, Hl && Hl.vars.overwrite !== !0)._first || Au(this), this.parent && m !== this.timeline.totalDuration() && zi(this, this._dur * this.timeline._tDur / m, 0, 1), this;
    }
    var d = this._targets, p = f ? ya(f) : d, g = this._ptLookup, y = this._pt, v, z, x, N, b, B, G;
    if ((!r || r === "all") && Ng(d, p))
      return r === "all" && (this._pt = 0), Au(this);
    for (v = this._op = this._op || [], r !== "all" && (oe(r) && (b = {}, Qe(r, function(Q) {
      return b[Q] = 1;
    }), r = b), r = n4(d, r)), G = d.length; G--; )
      if (~p.indexOf(d[G])) {
        z = g[G], r === "all" ? (v[G] = r, N = z, x = {}) : (x = v[G] = v[G] || {}, N = r);
        for (b in N)
          B = z && z[b], B && ((!("kill" in B.d) || B.d.kill(b) === !0) && Bs(this, B, "_pt"), delete z[b]), x !== "all" && (x[b] = 1);
      }
    return this._initted && !this._pt && y && Au(this), this;
  }, n.to = function(f, r) {
    return new n(f, r, arguments[2]);
  }, n.from = function(f, r) {
    return Ou(1, arguments);
  }, n.delayedCall = function(f, r, m, d) {
    return new n(r, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: f,
      onComplete: r,
      onReverseComplete: r,
      onCompleteParams: m,
      onReverseCompleteParams: m,
      callbackScope: d
    });
  }, n.fromTo = function(f, r, m) {
    return Ou(2, arguments);
  }, n.set = function(f, r) {
    return r.duration = 0, r.repeatDelay || (r.repeat = 0), new n(f, r);
  }, n.killTweensOf = function(f, r, m) {
    return Zt.killTweensOf(f, r, m);
  }, n;
})(Hu);
na(ne.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Qe("staggerTo,staggerFrom,staggerFromTo", function(h) {
  ne[h] = function() {
    var n = new we(), s = Ho.call(arguments, 0);
    return s.splice(h === "staggerFromTo" ? 5 : 4, 0, 0), n[h].apply(n, s);
  };
});
var l0 = function(n, s, c) {
  return n[s] = c;
}, J_ = function(n, s, c) {
  return n[s](c);
}, u4 = function(n, s, c, f) {
  return n[s](f.fp, c);
}, c4 = function(n, s, c) {
  return n.setAttribute(s, c);
}, n0 = function(n, s) {
  return Wt(n[s]) ? J_ : Fo(n[s]) && n.setAttribute ? c4 : l0;
}, k_ = function(n, s) {
  return s.set(s.t, s.p, Math.round((s.s + s.c * n) * 1e6) / 1e6, s);
}, s4 = function(n, s) {
  return s.set(s.t, s.p, !!(s.s + s.c * n), s);
}, W_ = function(n, s) {
  var c = s._pt, f = "";
  if (!n && s.b)
    f = s.b;
  else if (n === 1 && s.e)
    f = s.e;
  else {
    for (; c; )
      f = c.p + (c.m ? c.m(c.s + c.c * n) : Math.round((c.s + c.c * n) * 1e4) / 1e4) + f, c = c._next;
    f += s.c;
  }
  s.set(s.t, s.p, f, s);
}, i0 = function(n, s) {
  for (var c = s._pt; c; )
    c.r(n, c.d), c = c._next;
}, f4 = function(n, s, c, f) {
  for (var r = this._pt, m; r; )
    m = r._next, r.p === f && r.modifier(n, s, c), r = m;
}, r4 = function(n) {
  for (var s = this._pt, c, f; s; )
    f = s._next, s.p === n && !s.op || s.op === n ? Bs(this, s, "_pt") : s.dep || (c = 1), s = f;
  return !c;
}, o4 = function(n, s, c, f) {
  f.mSet(n, s, f.m.call(f.tween, c, f.mt), f);
}, $_ = function(n) {
  for (var s = n._pt, c, f, r, m; s; ) {
    for (c = s._next, f = r; f && f.pr > s.pr; )
      f = f._next;
    (s._prev = f ? f._prev : m) ? s._prev._next = s : r = s, (s._next = f) ? f._prev = s : m = s, s = c;
  }
  n._pt = r;
}, Ye = /* @__PURE__ */ (function() {
  function h(s, c, f, r, m, d, p, g, y) {
    this.t = c, this.s = r, this.c = m, this.p = f, this.r = d || k_, this.d = p || this, this.set = g || l0, this.pr = y || 0, this._next = s, s && (s._prev = this);
  }
  var n = h.prototype;
  return n.modifier = function(c, f, r) {
    this.mSet = this.mSet || this.set, this.set = o4, this.m = c, this.mt = r, this.tween = f;
  }, h;
})();
Qe(Io + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(h) {
  return $o[h] = 1;
});
la.TweenMax = la.TweenLite = ne;
la.TimelineLite = la.TimelineMax = we;
Zt = new we({
  sortChildren: !1,
  defaults: Bu,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
aa.stringFilter = V_;
var bn = [], Ts = {}, m4 = [], $1 = 0, d4 = 0, Oo = function(n) {
  return (Ts[n] || m4).map(function(s) {
    return s();
  });
}, Qu = function() {
  var n = Date.now(), s = [];
  n - $1 > 2 && (Oo("matchMediaInit"), bn.forEach(function(c) {
    var f = c.queries, r = c.conditions, m, d, p, g;
    for (d in f)
      m = Qa.matchMedia(f[d]).matches, m && (p = 1), m !== r[d] && (r[d] = m, g = 1);
    g && (c.revert(), p && s.push(c));
  }), Oo("matchMediaRevert"), s.forEach(function(c) {
    return c.onMatch(c, function(f) {
      return c.add(null, f);
    });
  }), $1 = n, Oo("matchMedia"));
}, I_ = /* @__PURE__ */ (function() {
  function h(s, c) {
    this.selector = c && Qo(c), this.data = [], this._r = [], this.isReverted = !1, this.id = d4++, s && this.add(s);
  }
  var n = h.prototype;
  return n.add = function(c, f, r) {
    Wt(c) && (r = f, f = c, c = Wt);
    var m = this, d = function() {
      var g = Vt, y = m.selector, v;
      return g && g !== m && g.data.push(m), r && (m.selector = Qo(r)), Vt = m, v = f.apply(m, arguments), Wt(v) && m._r.push(v), Vt = g, m.selector = y, m.isReverted = !1, v;
    };
    return m.last = d, c === Wt ? d(m, function(p) {
      return m.add(null, p);
    }) : c ? m[c] = d : d;
  }, n.ignore = function(c) {
    var f = Vt;
    Vt = null, c(this), Vt = f;
  }, n.getTweens = function() {
    var c = [];
    return this.data.forEach(function(f) {
      return f instanceof h ? c.push.apply(c, f.getTweens()) : f instanceof ne && !(f.parent && f.parent.data === "nested") && c.push(f);
    }), c;
  }, n.clear = function() {
    this._r.length = this.data.length = 0;
  }, n.kill = function(c, f) {
    var r = this;
    if (c ? (function() {
      for (var d = r.getTweens(), p = r.data.length, g; p--; )
        g = r.data[p], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(y) {
          return d.splice(d.indexOf(y), 1);
        }));
      for (d.map(function(y) {
        return {
          g: y._dur || y._delay || y._sat && !y._sat.vars.immediateRender ? y.globalTime(0) : -1 / 0,
          t: y
        };
      }).sort(function(y, v) {
        return v.g - y.g || -1 / 0;
      }).forEach(function(y) {
        return y.t.revert(c);
      }), p = r.data.length; p--; )
        g = r.data[p], g instanceof we ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof ne) && g.revert && g.revert(c);
      r._r.forEach(function(y) {
        return y(c, r);
      }), r.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), f) {
      for (var m = bn.length; m--; )
        bn[m].id === this.id && bn.splice(m, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Qu) : d.removeEventListener("change", Qu);
      }), this._mqs = null;
    }
  }, n.revert = function(c) {
    this.kill(c || {});
  }, h;
})(), h4 = /* @__PURE__ */ (function() {
  function h(s) {
    this.contexts = [], this.scope = s, Vt && Vt.data.push(this);
  }
  var n = h.prototype;
  return n.add = function(c, f, r) {
    Ga(c) || (c = {
      matches: c
    });
    var m = new I_(0, r || this.scope), d = m.conditions = {}, p, g, y;
    Vt && !m.selector && (m.selector = Vt.selector), this.contexts.push(m), f = m.add("onMatch", f), m.queries = c;
    for (g in c)
      g === "all" ? y = 1 : (p = Qa.matchMedia(c[g]), p && (bn.indexOf(m) < 0 && bn.push(m), (d[g] = p.matches) && (y = 1), p.addListener ? p.addListener(Qu) : p.addEventListener("change", Qu), (m._mqs || (m._mqs = [])).push(p)));
    return y && f(m, function(v) {
      return m.add(null, v);
    }), this;
  }, n.revert = function(c) {
    this.kill(c || {});
  }, n.kill = function(c) {
    this.contexts.forEach(function(f) {
      return f.kill(c, !0);
    });
  }, h;
})(), Os = {
  registerPlugin: function() {
    for (var n = arguments.length, s = new Array(n), c = 0; c < n; c++)
      s[c] = arguments[c];
    s.forEach(function(f) {
      return G_(f);
    });
  },
  timeline: function(n) {
    return new we(n);
  },
  getTweensOf: function(n, s) {
    return Zt.getTweensOf(n, s);
  },
  getProperty: function(n, s, c, f) {
    oe(n) && (n = ya(n)[0]);
    var r = vn(n || {}).get, m = c ? C_ : x_;
    return c === "native" && (c = ""), n && (s ? m((Ie[s] && Ie[s].get || r)(n, s, c, f)) : function(d, p, g) {
      return m((Ie[d] && Ie[d].get || r)(n, d, p, g));
    });
  },
  quickSetter: function(n, s, c) {
    if (n = ya(n), n.length > 1) {
      var f = n.map(function(y) {
        return Ge.quickSetter(y, s, c);
      }), r = f.length;
      return function(y) {
        for (var v = r; v--; )
          f[v](y);
      };
    }
    n = n[0] || {};
    var m = Ie[s], d = vn(n), p = d.harness && (d.harness.aliases || {})[s] || s, g = m ? function(y) {
      var v = new m();
      yi._pt = 0, v.init(n, c ? y + c : y, yi, 0, [n]), v.render(1, v), yi._pt && i0(1, yi);
    } : d.set(n, p);
    return m ? g : function(y) {
      return g(n, p, c ? y + c : y, d, 1);
    };
  },
  quickTo: function(n, s, c) {
    var f, r = Ge.to(n, na((f = {}, f[s] = "+=0.1", f.paused = !0, f.stagger = 0, f), c || {})), m = function(p, g, y) {
      return r.resetTo(s, p, g, y);
    };
    return m.tween = r, m;
  },
  isTweening: function(n) {
    return Zt.getTweensOf(n, !0).length > 0;
  },
  defaults: function(n) {
    return n && n.ease && (n.ease = Tn(n.ease, Bu.ease)), Z1(Bu, n || {});
  },
  config: function(n) {
    return Z1(aa, n || {});
  },
  registerEffect: function(n) {
    var s = n.name, c = n.effect, f = n.plugins, r = n.defaults, m = n.extendTimeline;
    (f || "").split(",").forEach(function(d) {
      return d && !Ie[d] && !la[d] && Du(s + " effect requires " + d + " plugin.");
    }), Ao[s] = function(d, p, g) {
      return c(ya(d), na(p || {}, r), g);
    }, m && (we.prototype[s] = function(d, p, g) {
      return this.add(Ao[s](d, Ga(p) ? p : (g = p) && {}, this), g);
    });
  },
  registerEase: function(n, s) {
    St[n] = Tn(s);
  },
  parseEase: function(n, s) {
    return arguments.length ? Tn(n, s) : St;
  },
  getById: function(n) {
    return Zt.getById(n);
  },
  exportRoot: function(n, s) {
    n === void 0 && (n = {});
    var c = new we(n), f, r;
    for (c.smoothChildTiming = He(n.smoothChildTiming), Zt.remove(c), c._dp = 0, c._time = c._tTime = Zt._time, f = Zt._first; f; )
      r = f._next, (s || !(!f._dur && f instanceof ne && f.vars.onComplete === f._targets[0])) && Ya(c, f, f._start - f._delay), f = r;
    return Ya(Zt, c, 0), c;
  },
  context: function(n, s) {
    return n ? new I_(n, s) : Vt;
  },
  matchMedia: function(n) {
    return new h4(n);
  },
  matchMediaRefresh: function() {
    return bn.forEach(function(n) {
      var s = n.conditions, c, f;
      for (f in s)
        s[f] && (s[f] = !1, c = 1);
      c && n.revert();
    }) || Qu();
  },
  addEventListener: function(n, s) {
    var c = Ts[n] || (Ts[n] = []);
    ~c.indexOf(s) || c.push(s);
  },
  removeEventListener: function(n, s) {
    var c = Ts[n], f = c && c.indexOf(s);
    f >= 0 && c.splice(f, 1);
  },
  utils: {
    wrap: Kg,
    wrapYoyo: Zg,
    distribute: U_,
    random: H_,
    snap: w_,
    normalize: Xg,
    getUnit: ze,
    clamp: Gg,
    splitColor: q_,
    toArray: ya,
    selector: Qo,
    mapRange: Y_,
    pipe: jg,
    unitize: Vg,
    interpolate: Fg,
    shuffle: N_
  },
  install: T_,
  effects: Ao,
  ticker: Pe,
  updateRoot: we.updateRoot,
  plugins: Ie,
  globalTimeline: Zt,
  core: {
    PropTween: Ye,
    globals: b_,
    Tween: ne,
    Timeline: we,
    Animation: Hu,
    getCache: vn,
    _removeLinkedListItem: Bs,
    reverting: function() {
      return Te;
    },
    context: function(n) {
      return n && Vt && (Vt.data.push(n), n._ctx = Vt), Vt;
    },
    suppressOverwrites: function(n) {
      return Zo = n;
    }
  }
};
Qe("to,from,fromTo,delayedCall,set,killTweensOf", function(h) {
  return Os[h] = ne[h];
});
Pe.add(we.updateRoot);
yi = Os.to({}, {
  duration: 0
});
var _4 = function(n, s) {
  for (var c = n._pt; c && c.p !== s && c.op !== s && c.fp !== s; )
    c = c._next;
  return c;
}, p4 = function(n, s) {
  var c = n._targets, f, r, m;
  for (f in s)
    for (r = c.length; r--; )
      m = n._ptLookup[r][f], m && (m = m.d) && (m._pt && (m = _4(m, f)), m && m.modifier && m.modifier(s[f], n, c[r], f));
}, Ro = function(n, s) {
  return {
    name: n,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(f, r, m) {
      m._onInit = function(d) {
        var p, g;
        if (oe(r) && (p = {}, Qe(r, function(y) {
          return p[y] = 1;
        }), r = p), s) {
          p = {};
          for (g in r)
            p[g] = s(r[g]);
          r = p;
        }
        p4(d, r);
      };
    }
  };
}, Ge = Os.registerPlugin({
  name: "attr",
  init: function(n, s, c, f, r) {
    var m, d, p;
    this.tween = c;
    for (m in s)
      p = n.getAttribute(m) || "", d = this.add(n, "setAttribute", (p || 0) + "", s[m], f, r, 0, 0, m), d.op = m, d.b = p, this._props.push(m);
  },
  render: function(n, s) {
    for (var c = s._pt; c; )
      Te ? c.set(c.t, c.p, c.b, c) : c.r(n, c.d), c = c._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(n, s) {
    for (var c = s.length; c--; )
      this.add(n, c, n[c] || 0, s[c], 0, 0, 0, 0, 0, 1);
  }
}, Ro("roundProps", Yo), Ro("modifiers"), Ro("snap", w_)) || Os;
ne.version = we.version = Ge.version = "3.15.1";
S_ = 1;
Jo() && Ai();
St.Power0;
St.Power1;
St.Power2;
St.Power3;
St.Power4;
St.Linear;
St.Quad;
St.Cubic;
St.Quart;
St.Quint;
St.Strong;
St.Elastic;
St.Back;
St.SteppedEase;
St.Bounce;
St.Sine;
St.Expo;
St.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var I1, Ql, vi, u0, gn, P1, c0, y4 = function() {
  return typeof window < "u";
}, ul = {}, yn = 180 / Math.PI, Si = Math.PI / 180, _i = Math.atan2, t_ = 1e8, s0 = /([A-Z])/g, g4 = /(left|right|width|margin|padding|x)/i, v4 = /[\s,\(]\S/, La = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Go = function(n, s) {
  return s.set(s.t, s.p, Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u, s);
}, S4 = function(n, s) {
  return s.set(s.t, s.p, n === 1 ? s.e : Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u, s);
}, T4 = function(n, s) {
  return s.set(s.t, s.p, n ? Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u : s.b, s);
}, b4 = function(n, s) {
  return s.set(s.t, s.p, n === 1 ? s.e : n ? Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u : s.b, s);
}, z4 = function(n, s) {
  var c = s.s + s.c * n;
  s.set(s.t, s.p, ~~(c + (c < 0 ? -0.5 : 0.5)) + s.u, s);
}, P_ = function(n, s) {
  return s.set(s.t, s.p, n ? s.e : s.b, s);
}, tp = function(n, s) {
  return s.set(s.t, s.p, n !== 1 ? s.b : s.e, s);
}, A4 = function(n, s, c) {
  return n.style[s] = c;
}, E4 = function(n, s, c) {
  return n.style.setProperty(s, c);
}, x4 = function(n, s, c) {
  return n._gsap[s] = c;
}, C4 = function(n, s, c) {
  return n._gsap.scaleX = n._gsap.scaleY = c;
}, O4 = function(n, s, c, f, r) {
  var m = n._gsap;
  m.scaleX = m.scaleY = c, m.renderTransform(r, m);
}, R4 = function(n, s, c, f, r) {
  var m = n._gsap;
  m[s] = c, m.renderTransform(r, m);
}, Ft = "transform", Le = Ft + "Origin", M4 = function h(n, s) {
  var c = this, f = this.target, r = f.style, m = f._gsap;
  if (n in ul && r) {
    if (this.tfm = this.tfm || {}, n !== "transform")
      n = La[n] || n, ~n.indexOf(",") ? n.split(",").forEach(function(d) {
        return c.tfm[d] = nl(f, d);
      }) : this.tfm[n] = m.x ? m[n] : nl(f, n), n === Le && (this.tfm.zOrigin = m.zOrigin);
    else
      return La.transform.split(",").forEach(function(d) {
        return h.call(c, d, s);
      });
    if (this.props.indexOf(Ft) >= 0)
      return;
    m.svg && (this.svgo = f.getAttribute("data-svg-origin"), this.props.push(Le, s, "")), n = Ft;
  }
  (r || s) && this.props.push(n, s, r[n]);
}, ep = function(n) {
  n.translate && (n.removeProperty("translate"), n.removeProperty("scale"), n.removeProperty("rotate"));
}, B4 = function() {
  var n = this.props, s = this.target, c = s.style, f = s._gsap, r, m;
  for (r = 0; r < n.length; r += 3)
    n[r + 1] ? n[r + 1] === 2 ? s[n[r]](n[r + 2]) : s[n[r]] = n[r + 2] : n[r + 2] ? c[n[r]] = n[r + 2] : c.removeProperty(n[r].substr(0, 2) === "--" ? n[r] : n[r].replace(s0, "-$1").toLowerCase());
  if (this.tfm) {
    for (m in this.tfm)
      f[m] = this.tfm[m];
    f.svg && (f.renderTransform(), s.setAttribute("data-svg-origin", this.svgo || "")), r = c0(), (!r || !r.isStart) && !c[Ft] && (ep(c), f.zOrigin && c[Le] && (c[Le] += " " + f.zOrigin + "px", f.zOrigin = 0, f.renderTransform()), f.uncache = 1);
  }
}, ap = function(n, s) {
  var c = {
    target: n,
    props: [],
    revert: B4,
    save: M4
  };
  return n._gsap || Ge.core.getCache(n), s && n.style && n.nodeType && s.split(",").forEach(function(f) {
    return c.save(f);
  }), c;
}, lp, qo = function(n, s) {
  var c = Ql.createElementNS ? Ql.createElementNS((s || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), n) : Ql.createElement(n);
  return c && c.style ? c : Ql.createElement(n);
}, ea = function h(n, s, c) {
  var f = getComputedStyle(n);
  return f[s] || f.getPropertyValue(s.replace(s0, "-$1").toLowerCase()) || f.getPropertyValue(s) || !c && h(n, Ei(s) || s, 1) || "";
}, e_ = "O,Moz,ms,Ms,Webkit".split(","), Ei = function(n, s, c) {
  var f = s || gn, r = f.style, m = 5;
  if (n in r && !c)
    return n;
  for (n = n.charAt(0).toUpperCase() + n.substr(1); m-- && !(e_[m] + n in r); )
    ;
  return m < 0 ? null : (m === 3 ? "ms" : m >= 0 ? e_[m] : "") + n;
}, jo = function() {
  y4() && window.document && (I1 = window, Ql = I1.document, vi = Ql.documentElement, gn = qo("div") || {
    style: {}
  }, qo("div"), Ft = Ei(Ft), Le = Ft + "Origin", gn.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", lp = !!Ei("perspective"), c0 = Ge.core.reverting, u0 = 1);
}, a_ = function(n) {
  var s = n.ownerSVGElement, c = qo("svg", s && s.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), f = n.cloneNode(!0), r;
  f.style.display = "block", c.appendChild(f), vi.appendChild(c);
  try {
    r = f.getBBox();
  } catch {
  }
  return c.removeChild(f), vi.removeChild(c), r;
}, l_ = function(n, s) {
  for (var c = s.length; c--; )
    if (n.hasAttribute(s[c]))
      return n.getAttribute(s[c]);
}, np = function(n) {
  var s, c;
  try {
    s = n.getBBox();
  } catch {
    s = a_(n), c = 1;
  }
  return s && (s.width || s.height) || c || (s = a_(n)), s && !s.width && !s.x && !s.y ? {
    x: +l_(n, ["x", "cx", "x1"]) || 0,
    y: +l_(n, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : s;
}, ip = function(n) {
  return !!(n.getCTM && (!n.parentNode || n.ownerSVGElement) && np(n));
}, jl = function(n, s) {
  if (s) {
    var c = n.style, f;
    s in ul && s !== Le && (s = Ft), c.removeProperty ? (f = s.substr(0, 2), (f === "ms" || s.substr(0, 6) === "webkit") && (s = "-" + s), c.removeProperty(f === "--" ? s : s.replace(s0, "-$1").toLowerCase())) : c.removeAttribute(s);
  }
}, Yl = function(n, s, c, f, r, m) {
  var d = new Ye(n._pt, s, c, 0, 1, m ? tp : P_);
  return n._pt = d, d.b = f, d.e = r, n._props.push(c), d;
}, n_ = {
  deg: 1,
  rad: 1,
  turn: 1
}, D4 = {
  grid: 1,
  flex: 1
}, Vl = function h(n, s, c, f) {
  var r = parseFloat(c) || 0, m = (c + "").trim().substr((r + "").length) || "px", d = gn.style, p = g4.test(s), g = n.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (p ? "Width" : "Height"), v = 100, z = f === "px", x = f === "%", N, b, B, G;
  if (f === m || !r || n_[f] || n_[m])
    return r;
  if (m !== "px" && !z && (r = h(n, s, c, "px")), G = n.getCTM && ip(n), (x || m === "%") && (ul[s] || ~s.indexOf("adius")))
    return N = G ? n.getBBox()[p ? "width" : "height"] : n[y], It(x ? r / N * v : r / 100 * N);
  if (d[p ? "width" : "height"] = v + (z ? m : f), b = f !== "rem" && ~s.indexOf("adius") || f === "em" && n.appendChild && !g ? n : n.parentNode, G && (b = (n.ownerSVGElement || {}).parentNode), (!b || b === Ql || !b.appendChild) && (b = Ql.body), B = b._gsap, B && x && B.width && p && B.time === Pe.time && !B.uncache)
    return It(r / B.width * v);
  if (x && (s === "height" || s === "width")) {
    var Q = n.style[s];
    n.style[s] = v + f, N = n[y], Q ? n.style[s] = Q : jl(n, s);
  } else
    (x || m === "%") && !D4[ea(b, "display")] && (d.position = ea(n, "position")), b === n && (d.position = "static"), b.appendChild(gn), N = gn[y], b.removeChild(gn), d.position = "absolute";
  return p && x && (B = vn(b), B.time = Pe.time, B.width = b[y]), It(z ? N * r / v : N && r ? v / N * r : 0);
}, nl = function(n, s, c, f) {
  var r;
  return u0 || jo(), s in La && s !== "transform" && (s = La[s], ~s.indexOf(",") && (s = s.split(",")[0])), ul[s] && s !== "transform" ? (r = Lu(n, f), r = s !== "transformOrigin" ? r[s] : r.svg ? r.origin : Ms(ea(n, Le)) + " " + r.zOrigin + "px") : (r = n.style[s], (!r || r === "auto" || f || ~(r + "").indexOf("calc(")) && (r = Rs[s] && Rs[s](n, s, c) || ea(n, s) || A_(n, s) || (s === "opacity" ? 1 : 0))), c && !~(r + "").trim().indexOf(" ") ? Vl(n, s, r, c) + c : r;
}, N4 = function(n, s, c, f) {
  if (!c || c === "none") {
    var r = Ei(s, n, 1), m = r && ea(n, r, 1);
    m && m !== c ? (s = r, c = m) : s === "borderColor" && (c = ea(n, "borderTopColor"));
  }
  var d = new Ye(this._pt, n.style, s, 0, 1, W_), p = 0, g = 0, y, v, z, x, N, b, B, G, Q, X, K, L;
  if (d.b = c, d.e = f, c += "", f += "", f.substring(0, 6) === "var(--" && (f = ea(n, f.substring(4, f.indexOf(")")))), f === "auto" && (b = n.style[s], n.style[s] = f, f = ea(n, s) || f, b ? n.style[s] = b : jl(n, s)), y = [c, f], V_(y), c = y[0], f = y[1], z = c.match(pi) || [], L = f.match(pi) || [], L.length) {
    for (; v = pi.exec(f); )
      B = v[0], Q = f.substring(p, v.index), N ? N = (N + 1) % 5 : (Q.substr(-5) === "rgba(" || Q.substr(-5) === "hsla(") && (N = 1), B !== (b = z[g++] || "") && (x = parseFloat(b) || 0, K = b.substr((x + "").length), B.charAt(1) === "=" && (B = gi(x, B) + K), G = parseFloat(B), X = B.substr((G + "").length), p = pi.lastIndex - X.length, X || (X = X || aa.units[s] || K, p === f.length && (f += X, d.e += X)), K !== X && (x = Vl(n, s, b, X) || 0), d._pt = {
        _next: d._pt,
        p: Q || g === 1 ? Q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: x,
        c: G - x,
        m: N && N < 4 || s === "zIndex" ? Math.round : 0
      });
    d.c = p < f.length ? f.substring(p, f.length) : "";
  } else
    d.r = s === "display" && f === "none" ? tp : P_;
  return v_.test(f) && (d.e = 0), this._pt = d, d;
}, i_ = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, U4 = function(n) {
  var s = n.split(" "), c = s[0], f = s[1] || "50%";
  return (c === "top" || c === "bottom" || f === "left" || f === "right") && (n = c, c = f, f = n), s[0] = i_[c] || c, s[1] = i_[f] || f, s.join(" ");
}, w4 = function(n, s) {
  if (s.tween && s.tween._time === s.tween._dur) {
    var c = s.t, f = c.style, r = s.u, m = c._gsap, d, p, g;
    if (r === "all" || r === !0)
      f.cssText = "", p = 1;
    else
      for (r = r.split(","), g = r.length; --g > -1; )
        d = r[g], ul[d] && (p = 1, d = d === "transformOrigin" ? Le : Ft), jl(c, d);
    p && (jl(c, Ft), m && (m.svg && c.removeAttribute("transform"), f.scale = f.rotate = f.translate = "none", Lu(c, 1), m.uncache = 1, ep(f)));
  }
}, Rs = {
  clearProps: function(n, s, c, f, r) {
    if (r.data !== "isFromStart") {
      var m = n._pt = new Ye(n._pt, s, c, 0, 0, w4);
      return m.u = f, m.pr = -10, m.tween = r, n._props.push(c), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, Yu = [1, 0, 0, 1, 0, 0], up = {}, cp = function(n) {
  return n === "matrix(1, 0, 0, 1, 0, 0)" || n === "none" || !n;
}, u_ = function(n) {
  var s = ea(n, Ft);
  return cp(s) ? Yu : s.substr(7).match(g_).map(It);
}, f0 = function(n, s) {
  var c = n._gsap || vn(n), f = n.style, r = u_(n), m, d, p, g;
  return c.svg && n.getAttribute("transform") ? (p = n.transform.baseVal.consolidate().matrix, r = [p.a, p.b, p.c, p.d, p.e, p.f], r.join(",") === "1,0,0,1,0,0" ? Yu : r) : (r === Yu && !n.offsetParent && n !== vi && !c.svg && (p = f.display, f.display = "block", m = n.parentNode, (!m || !n.offsetParent && !n.getBoundingClientRect().width) && (g = 1, d = n.nextElementSibling, vi.appendChild(n)), r = u_(n), p ? f.display = p : jl(n, "display"), g && (d ? m.insertBefore(n, d) : m ? m.appendChild(n) : vi.removeChild(n))), s && r.length > 6 ? [r[0], r[1], r[4], r[5], r[12], r[13]] : r);
}, Vo = function(n, s, c, f, r, m) {
  var d = n._gsap, p = r || f0(n, !0), g = d.xOrigin || 0, y = d.yOrigin || 0, v = d.xOffset || 0, z = d.yOffset || 0, x = p[0], N = p[1], b = p[2], B = p[3], G = p[4], Q = p[5], X = s.split(" "), K = parseFloat(X[0]) || 0, L = parseFloat(X[1]) || 0, k, U, j, V;
  c ? p !== Yu && (U = x * B - N * b) && (j = K * (B / U) + L * (-b / U) + (b * Q - B * G) / U, V = K * (-N / U) + L * (x / U) - (x * Q - N * G) / U, K = j, L = V) : (k = np(n), K = k.x + (~X[0].indexOf("%") ? K / 100 * k.width : K), L = k.y + (~(X[1] || X[0]).indexOf("%") ? L / 100 * k.height : L)), f || f !== !1 && d.smooth ? (G = K - g, Q = L - y, d.xOffset = v + (G * x + Q * b) - G, d.yOffset = z + (G * N + Q * B) - Q) : d.xOffset = d.yOffset = 0, d.xOrigin = K, d.yOrigin = L, d.smooth = !!f, d.origin = s, d.originIsAbsolute = !!c, n.style[Le] = "0px 0px", m && (Yl(m, d, "xOrigin", g, K), Yl(m, d, "yOrigin", y, L), Yl(m, d, "xOffset", v, d.xOffset), Yl(m, d, "yOffset", z, d.yOffset)), n.setAttribute("data-svg-origin", K + " " + L);
}, Lu = function(n, s) {
  var c = n._gsap || new K_(n);
  if ("x" in c && !s && !c.uncache)
    return c;
  var f = n.style, r = c.scaleX < 0, m = "px", d = "deg", p = getComputedStyle(n), g = ea(n, Le) || "0", y, v, z, x, N, b, B, G, Q, X, K, L, k, U, j, V, I, mt, ft, ht, Tt, st, Y, Z, F, et, nt, bt, Yt, _t, T, q;
  return y = v = z = b = B = G = Q = X = K = 0, x = N = 1, c.svg = !!(n.getCTM && ip(n)), p.translate && ((p.translate !== "none" || p.scale !== "none" || p.rotate !== "none") && (f[Ft] = (p.translate !== "none" ? "translate3d(" + (p.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (p.rotate !== "none" ? "rotate(" + p.rotate + ") " : "") + (p.scale !== "none" ? "scale(" + p.scale.split(" ").join(",") + ") " : "") + (p[Ft] !== "none" ? p[Ft] : "")), f.scale = f.rotate = f.translate = "none"), U = f0(n, c.svg), c.svg && (c.uncache ? (F = n.getBBox(), g = c.xOrigin - F.x + "px " + (c.yOrigin - F.y) + "px", Z = "") : Z = !s && n.getAttribute("data-svg-origin"), Vo(n, Z || g, !!Z || c.originIsAbsolute, c.smooth !== !1, U)), L = c.xOrigin || 0, k = c.yOrigin || 0, U !== Yu && (mt = U[0], ft = U[1], ht = U[2], Tt = U[3], y = st = U[4], v = Y = U[5], U.length === 6 ? (x = Math.sqrt(mt * mt + ft * ft), N = Math.sqrt(Tt * Tt + ht * ht), b = mt || ft ? _i(ft, mt) * yn : 0, Q = ht || Tt ? _i(ht, Tt) * yn + b : 0, Q && (N *= Math.abs(Math.cos(Q * Si))), c.svg && (y -= L - (L * mt + k * ht), v -= k - (L * ft + k * Tt))) : (q = U[6], _t = U[7], nt = U[8], bt = U[9], Yt = U[10], T = U[11], y = U[12], v = U[13], z = U[14], j = _i(q, Yt), B = j * yn, j && (V = Math.cos(-j), I = Math.sin(-j), Z = st * V + nt * I, F = Y * V + bt * I, et = q * V + Yt * I, nt = st * -I + nt * V, bt = Y * -I + bt * V, Yt = q * -I + Yt * V, T = _t * -I + T * V, st = Z, Y = F, q = et), j = _i(-ht, Yt), G = j * yn, j && (V = Math.cos(-j), I = Math.sin(-j), Z = mt * V - nt * I, F = ft * V - bt * I, et = ht * V - Yt * I, T = Tt * I + T * V, mt = Z, ft = F, ht = et), j = _i(ft, mt), b = j * yn, j && (V = Math.cos(j), I = Math.sin(j), Z = mt * V + ft * I, F = st * V + Y * I, ft = ft * V - mt * I, Y = Y * V - st * I, mt = Z, st = F), B && Math.abs(B) + Math.abs(b) > 359.9 && (B = b = 0, G = 180 - G), x = It(Math.sqrt(mt * mt + ft * ft + ht * ht)), N = It(Math.sqrt(Y * Y + q * q)), j = _i(st, Y), Q = Math.abs(j) > 2e-4 ? j * yn : 0, K = T ? 1 / (T < 0 ? -T : T) : 0), c.svg && (Z = n.getAttribute("transform"), c.forceCSS = n.setAttribute("transform", "") || !cp(ea(n, Ft)), Z && n.setAttribute("transform", Z))), Math.abs(Q) > 90 && Math.abs(Q) < 270 && (r ? (x *= -1, Q += b <= 0 ? 180 : -180, b += b <= 0 ? 180 : -180) : (N *= -1, Q += Q <= 0 ? 180 : -180)), s = s || c.uncache, c.x = y - ((c.xPercent = y && (!s && c.xPercent || (Math.round(n.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? n.offsetWidth * c.xPercent / 100 : 0) + m, c.y = v - ((c.yPercent = v && (!s && c.yPercent || (Math.round(n.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? n.offsetHeight * c.yPercent / 100 : 0) + m, c.z = z + m, c.scaleX = It(x), c.scaleY = It(N), c.rotation = It(b) + d, c.rotationX = It(B) + d, c.rotationY = It(G) + d, c.skewX = Q + d, c.skewY = X + d, c.transformPerspective = K + m, (c.zOrigin = parseFloat(g.split(" ")[2]) || !s && c.zOrigin || 0) && (f[Le] = Ms(g)), c.xOffset = c.yOffset = 0, c.force3D = aa.force3D, c.renderTransform = c.svg ? Q4 : lp ? sp : H4, c.uncache = 0, c;
}, Ms = function(n) {
  return (n = n.split(" "))[0] + " " + n[1];
}, Mo = function(n, s, c) {
  var f = ze(s);
  return It(parseFloat(s) + parseFloat(Vl(n, "x", c + "px", f))) + f;
}, H4 = function(n, s) {
  s.z = "0px", s.rotationY = s.rotationX = "0deg", s.force3D = 0, sp(n, s);
}, _n = "0deg", bu = "0px", pn = ") ", sp = function(n, s) {
  var c = s || this, f = c.xPercent, r = c.yPercent, m = c.x, d = c.y, p = c.z, g = c.rotation, y = c.rotationY, v = c.rotationX, z = c.skewX, x = c.skewY, N = c.scaleX, b = c.scaleY, B = c.transformPerspective, G = c.force3D, Q = c.target, X = c.zOrigin, K = "", L = G === "auto" && n && n !== 1 || G === !0;
  if (X && (v !== _n || y !== _n)) {
    var k = parseFloat(y) * Si, U = Math.sin(k), j = Math.cos(k), V;
    k = parseFloat(v) * Si, V = Math.cos(k), m = Mo(Q, m, U * V * -X), d = Mo(Q, d, -Math.sin(k) * -X), p = Mo(Q, p, j * V * -X + X);
  }
  B !== bu && (K += "perspective(" + B + pn), (f || r) && (K += "translate(" + f + "%, " + r + "%) "), (L || m !== bu || d !== bu || p !== bu) && (K += p !== bu || L ? "translate3d(" + m + ", " + d + ", " + p + ") " : "translate(" + m + ", " + d + pn), g !== _n && (K += "rotate(" + g + pn), y !== _n && (K += "rotateY(" + y + pn), v !== _n && (K += "rotateX(" + v + pn), (z !== _n || x !== _n) && (K += "skew(" + z + ", " + x + pn), (N !== 1 || b !== 1) && (K += "scale(" + N + ", " + b + pn), Q.style[Ft] = K || "translate(0, 0)";
}, Q4 = function(n, s) {
  var c = s || this, f = c.xPercent, r = c.yPercent, m = c.x, d = c.y, p = c.rotation, g = c.skewX, y = c.skewY, v = c.scaleX, z = c.scaleY, x = c.target, N = c.xOrigin, b = c.yOrigin, B = c.xOffset, G = c.yOffset, Q = c.forceCSS, X = parseFloat(m), K = parseFloat(d), L, k, U, j, V;
  p = parseFloat(p), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, p += y), p || g ? (p *= Si, g *= Si, L = Math.cos(p) * v, k = Math.sin(p) * v, U = Math.sin(p - g) * -z, j = Math.cos(p - g) * z, g && (y *= Si, V = Math.tan(g - y), V = Math.sqrt(1 + V * V), U *= V, j *= V, y && (V = Math.tan(y), V = Math.sqrt(1 + V * V), L *= V, k *= V)), L = It(L), k = It(k), U = It(U), j = It(j)) : (L = v, j = z, k = U = 0), (X && !~(m + "").indexOf("px") || K && !~(d + "").indexOf("px")) && (X = Vl(x, "x", m, "px"), K = Vl(x, "y", d, "px")), (N || b || B || G) && (X = It(X + N - (N * L + b * U) + B), K = It(K + b - (N * k + b * j) + G)), (f || r) && (V = x.getBBox(), X = It(X + f / 100 * V.width), K = It(K + r / 100 * V.height)), V = "matrix(" + L + "," + k + "," + U + "," + j + "," + X + "," + K + ")", x.setAttribute("transform", V), Q && (x.style[Ft] = V);
}, Y4 = function(n, s, c, f, r) {
  var m = 360, d = oe(r), p = parseFloat(r) * (d && ~r.indexOf("rad") ? yn : 1), g = p - f, y = f + g + "deg", v, z;
  return d && (v = r.split("_")[1], v === "short" && (g %= m, g !== g % (m / 2) && (g += g < 0 ? m : -m)), v === "cw" && g < 0 ? g = (g + m * t_) % m - ~~(g / m) * m : v === "ccw" && g > 0 && (g = (g - m * t_) % m - ~~(g / m) * m)), n._pt = z = new Ye(n._pt, s, c, f, g, S4), z.e = y, z.u = "deg", n._props.push(c), z;
}, c_ = function(n, s) {
  for (var c in s)
    n[c] = s[c];
  return n;
}, L4 = function(n, s, c) {
  var f = c_({}, c._gsap), r = "perspective,force3D,transformOrigin,svgOrigin", m = c.style, d, p, g, y, v, z, x, N;
  f.svg ? (g = c.getAttribute("transform"), c.setAttribute("transform", ""), m[Ft] = s, d = Lu(c, 1), jl(c, Ft), c.setAttribute("transform", g)) : (g = getComputedStyle(c)[Ft], m[Ft] = s, d = Lu(c, 1), m[Ft] = g);
  for (p in ul)
    g = f[p], y = d[p], g !== y && r.indexOf(p) < 0 && (x = ze(g), N = ze(y), v = x !== N ? Vl(c, p, g, N) : parseFloat(g), z = parseFloat(y), n._pt = new Ye(n._pt, d, p, v, z - v, Go), n._pt.u = N || 0, n._props.push(p));
  c_(d, f);
};
Qe("padding,margin,Width,Radius", function(h, n) {
  var s = "Top", c = "Right", f = "Bottom", r = "Left", m = (n < 3 ? [s, c, f, r] : [s + r, s + c, f + c, f + r]).map(function(d) {
    return n < 2 ? h + d : "border" + d + h;
  });
  Rs[n > 1 ? "border" + h : h] = function(d, p, g, y, v) {
    var z, x;
    if (arguments.length < 4)
      return z = m.map(function(N) {
        return nl(d, N, g);
      }), x = z.join(" "), x.split(z[0]).length === 5 ? z[0] : x;
    z = (y + "").split(" "), x = {}, m.forEach(function(N, b) {
      return x[N] = z[b] = z[b] || z[(b - 1) / 2 | 0];
    }), d.init(p, x, v);
  };
});
var fp = {
  name: "css",
  register: jo,
  targetTest: function(n) {
    return n.style && n.nodeType;
  },
  init: function(n, s, c, f, r) {
    var m = this._props, d = n.style, p = c.vars.startAt, g, y, v, z, x, N, b, B, G, Q, X, K, L, k, U, j, V;
    u0 || jo(), this.styles = this.styles || ap(n), j = this.styles.props, this.tween = c;
    for (b in s)
      if (b !== "autoRound" && (y = s[b], !(Ie[b] && Z_(b, s, c, f, n, r)))) {
        if (x = typeof y, N = Rs[b], x === "function" && (y = y.call(c, f, n, r), x = typeof y), x === "string" && ~y.indexOf("random(") && (y = Uu(y)), N)
          N(this, n, b, y, c) && (U = 1);
        else if (b.substr(0, 2) === "--")
          g = (getComputedStyle(n).getPropertyValue(b) + "").trim(), y += "", Gl.lastIndex = 0, Gl.test(g) || (B = ze(g), G = ze(y), G ? B !== G && (g = Vl(n, b, g, G) + G) : B && (y += B)), this.add(d, "setProperty", g, y, f, r, 0, 0, b), m.push(b), j.push(b, 0, d[b]);
        else if (x !== "undefined") {
          if (p && b in p ? (g = typeof p[b] == "function" ? p[b].call(c, f, n, r) : p[b], oe(g) && ~g.indexOf("random(") && (g = Uu(g)), ze(g + "") || g === "auto" || (g += aa.units[b] || ze(nl(n, b)) || ""), (g + "").charAt(1) === "=" && (g = nl(n, b))) : g = nl(n, b), z = parseFloat(g), Q = x === "string" && y.charAt(1) === "=" && y.substr(0, 2), Q && (y = y.substr(2)), v = parseFloat(y), b in La && (b === "autoAlpha" && (z === 1 && nl(n, "visibility") === "hidden" && v && (z = 0), j.push("visibility", 0, d.visibility), Yl(this, d, "visibility", z ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), b !== "scale" && b !== "transform" && (b = La[b], ~b.indexOf(",") && (b = b.split(",")[0]))), X = b in ul, X) {
            if (this.styles.save(b), V = y, x === "string" && y.substring(0, 6) === "var(--") {
              if (y = ea(n, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var I = n.style.perspective;
                n.style.perspective = y, y = ea(n, "perspective"), I ? n.style.perspective = I : jl(n, "perspective");
              }
              v = parseFloat(y);
            }
            if (K || (L = n._gsap, L.renderTransform && !s.parseTransform || Lu(n, s.parseTransform), k = s.smoothOrigin !== !1 && L.smooth, K = this._pt = new Ye(this._pt, d, Ft, 0, 1, L.renderTransform, L, 0, -1), K.dep = 1), b === "scale")
              this._pt = new Ye(this._pt, L, "scaleY", L.scaleY, (Q ? gi(L.scaleY, Q + v) : v) - L.scaleY || 0, Go), this._pt.u = 0, m.push("scaleY", b), b += "X";
            else if (b === "transformOrigin") {
              j.push(Le, 0, d[Le]), y = U4(y), L.svg ? Vo(n, y, 0, k, 0, this) : (G = parseFloat(y.split(" ")[2]) || 0, G !== L.zOrigin && Yl(this, L, "zOrigin", L.zOrigin, G), Yl(this, d, b, Ms(g), Ms(y)));
              continue;
            } else if (b === "svgOrigin") {
              Vo(n, y, 1, k, 0, this);
              continue;
            } else if (b in up) {
              Y4(this, L, b, z, Q ? gi(z, Q + y) : y);
              continue;
            } else if (b === "smoothOrigin") {
              Yl(this, L, "smooth", L.smooth, y);
              continue;
            } else if (b === "force3D") {
              L[b] = y;
              continue;
            } else if (b === "transform") {
              L4(this, y, n);
              continue;
            }
          } else b in d || (b = Ei(b) || b);
          if (X || (v || v === 0) && (z || z === 0) && !v4.test(y) && b in d)
            B = (g + "").substr((z + "").length), v || (v = 0), G = ze(y) || (b in aa.units ? aa.units[b] : B), B !== G && (z = Vl(n, b, g, G)), this._pt = new Ye(this._pt, X ? L : d, b, z, (Q ? gi(z, Q + v) : v) - z, !X && (G === "px" || b === "zIndex") && s.autoRound !== !1 ? z4 : Go), this._pt.u = G || 0, X && V !== y ? (this._pt.b = g, this._pt.e = V, this._pt.r = b4) : B !== G && G !== "%" && (this._pt.b = g, this._pt.r = T4);
          else if (b in d)
            N4.call(this, n, b, g, Q ? Q + y : y);
          else if (b in n)
            this.add(n, b, g || n[b], Q ? Q + y : y, f, r);
          else if (b !== "parseTransform") {
            Wo(b, y);
            continue;
          }
          X || (b in d ? j.push(b, 0, d[b]) : typeof n[b] == "function" ? j.push(b, 2, n[b]()) : j.push(b, 1, g || n[b])), m.push(b);
        }
      }
    U && $_(this);
  },
  render: function(n, s) {
    if (s.tween._time || !c0())
      for (var c = s._pt; c; )
        c.r(n, c.d), c = c._next;
    else
      s.styles.revert();
  },
  get: nl,
  aliases: La,
  getSetter: function(n, s, c) {
    var f = La[s];
    return f && f.indexOf(",") < 0 && (s = f), s in ul && s !== Le && (n._gsap.x || nl(n, "x")) ? c && P1 === c ? s === "scale" ? C4 : x4 : (P1 = c || {}) && (s === "scale" ? O4 : R4) : n.style && !Fo(n.style[s]) ? A4 : ~s.indexOf("-") ? E4 : n0(n, s);
  },
  core: {
    _removeProperty: jl,
    _getMatrix: f0
  }
};
Ge.utils.checkPrefix = Ei;
Ge.core.getStyleSaver = ap;
(function(h, n, s, c) {
  var f = Qe(h + "," + n + "," + s, function(r) {
    ul[r] = 1;
  });
  Qe(n, function(r) {
    aa.units[r] = "deg", up[r] = 1;
  }), La[f[13]] = h + "," + n, Qe(c, function(r) {
    var m = r.split(":");
    La[m[1]] = f[m[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Qe("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(h) {
  aa.units[h] = "px";
});
Ge.registerPlugin(fp);
var re = Ge.registerPlugin(fp) || Ge;
re.core.Tween;
function G4({
  color: h,
  fillColor: n = "#FCFF20",
  frontColor: s = "#FFFFFF",
  backColor: c = "#FFFFFF",
  strokeColor: f = "#000000",
  width: r = "365.270812px",
  height: m = "750px",
  ...d
}) {
  const p = h ?? n;
  return /* @__PURE__ */ Et.jsx("svg", { width: r, height: m, viewBox: "0 0 365.270812 750", ...d, children: /* @__PURE__ */ Et.jsx("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ Et.jsxs("g", { id: "bolt", children: [
    /* @__PURE__ */ Et.jsx(
      "polygon",
      {
        id: "black",
        fill: c,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ Et.jsx(
      "polygon",
      {
        id: "blue",
        fill: s,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ Et.jsx(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: f,
        strokeWidth: "10",
        fill: p,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const rp = {
  version: "1.0.0",
  description: "Modern Flash Curated Sound Effects Manifest",
  format: "m4a",
  codec: "AAC",
  totalSounds: 105,
  totalSizeBytes: 2108203,
  totalSizeFormatted: "2.01 MB",
  categories: [
    {
      id: "arcade",
      name: "Arcade",
      count: 14,
      sizeBytes: 478124,
      sizeFormatted: "466.9 KB"
    },
    {
      id: "combat",
      name: "Combat",
      count: 13,
      sizeBytes: 282608,
      sizeFormatted: "276.0 KB"
    },
    {
      id: "explosions",
      name: "Explosions",
      count: 9,
      sizeBytes: 250959,
      sizeFormatted: "245.1 KB"
    },
    {
      id: "impact",
      name: "Impact",
      count: 10,
      sizeBytes: 152079,
      sizeFormatted: "148.5 KB"
    },
    {
      id: "jingles",
      name: "Jingles",
      count: 4,
      sizeBytes: 86947,
      sizeFormatted: "84.9 KB"
    },
    {
      id: "movement",
      name: "Movement",
      count: 13,
      sizeBytes: 264765,
      sizeFormatted: "258.6 KB"
    },
    {
      id: "pickups",
      name: "Pickups",
      count: 14,
      sizeBytes: 146521,
      sizeFormatted: "143.1 KB"
    },
    {
      id: "speech",
      name: "Speech",
      count: 9,
      sizeBytes: 317184,
      sizeFormatted: "309.8 KB"
    },
    {
      id: "ui",
      name: "Ui",
      count: 19,
      sizeBytes: 129016,
      sizeFormatted: "126.0 KB"
    }
  ],
  sounds: [
    {
      id: "arcade/beep-01",
      name: "8-Bit Beep 01",
      category: "arcade",
      filename: "arcade_beep-01.m4a",
      path: "/sfx/arcade/arcade_beep-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33636,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.335,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "8bit",
        "retro"
      ]
    },
    {
      id: "arcade/beep-02",
      name: "8-Bit Beep 02",
      category: "arcade",
      filename: "arcade_beep-02.m4a",
      path: "/sfx/arcade/arcade_beep-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34188,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.568,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "tone"
      ]
    },
    {
      id: "arcade/beep-06",
      name: "8-Bit Dual Beep",
      category: "arcade",
      filename: "arcade_beep-06.m4a",
      path: "/sfx/arcade/arcade_beep-06.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33995,
      sizeFormatted: "33.2 KB",
      durationSeconds: 0.444,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "chirp"
      ]
    },
    {
      id: "arcade/beep-05",
      name: "8-Bit High Beep",
      category: "arcade",
      filename: "arcade_beep-05.m4a",
      path: "/sfx/arcade/arcade_beep-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33444,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.229,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "high"
      ]
    },
    {
      id: "arcade/kerching-01",
      name: "Cash Register 01",
      category: "arcade",
      filename: "arcade_kerching-01.m4a",
      path: "/sfx/arcade/arcade_kerching-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35649,
      sizeFormatted: "34.8 KB",
      durationSeconds: 1.253,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "money",
        "kerching",
        "bell"
      ]
    },
    {
      id: "arcade/kerching-02",
      name: "Cash Register 02",
      category: "arcade",
      filename: "arcade_kerching-02.m4a",
      path: "/sfx/arcade/arcade_kerching-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35410,
      sizeFormatted: "34.6 KB",
      durationSeconds: 1.149,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "coins"
      ]
    },
    {
      id: "arcade/kerching-03",
      name: "Cash Register 03",
      category: "arcade",
      filename: "arcade_kerching-03.m4a",
      path: "/sfx/arcade/arcade_kerching-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34930,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.965,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "chime"
      ]
    },
    {
      id: "arcade/oldschool-01",
      name: "Oldschool Chiptune 01",
      category: "arcade",
      filename: "arcade_oldschool-01.m4a",
      path: "/sfx/arcade/arcade_oldschool-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34164,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.459,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "chiptune",
        "synth"
      ]
    },
    {
      id: "arcade/oldschool-05",
      name: "Oldschool Chiptune 05",
      category: "arcade",
      filename: "arcade_oldschool-05.m4a",
      path: "/sfx/arcade/arcade_oldschool-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33520,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.252,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "arpeggio"
      ]
    },
    {
      id: "arcade/oldschool-20",
      name: "Oldschool Chiptune 20",
      category: "arcade",
      filename: "arcade_oldschool-20.m4a",
      path: "/sfx/arcade/arcade_oldschool-20.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34244,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.587,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "computer"
      ]
    },
    {
      id: "arcade/oldschool-30",
      name: "Oldschool Chiptune 30",
      category: "arcade",
      filename: "arcade_oldschool-30.m4a",
      path: "/sfx/arcade/arcade_oldschool-30.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33560,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.239,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "trill"
      ]
    },
    {
      id: "arcade/siren-loop",
      name: "Red Alert Siren",
      category: "arcade",
      filename: "arcade_siren-loop.m4a",
      path: "/sfx/arcade/arcade_siren-loop.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33748,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.391,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "siren",
        "alarm",
        "loop"
      ]
    },
    {
      id: "arcade/bell-01",
      name: "Service Bell 01",
      category: "arcade",
      filename: "arcade_bell-01.m4a",
      path: "/sfx/arcade/arcade_bell-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34187,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.597,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ring",
        "ding"
      ]
    },
    {
      id: "arcade/bell-02",
      name: "Service Bell 02",
      category: "arcade",
      filename: "arcade_bell-02.m4a",
      path: "/sfx/arcade/arcade_bell-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33449,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.213,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ding"
      ]
    },
    {
      id: "combat/gun-01",
      name: "Arcade Gun 01",
      category: "combat",
      filename: "combat_gun-01.m4a",
      path: "/sfx/combat/combat_gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33661,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.291,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "arcade",
        "shot"
      ]
    },
    {
      id: "combat/gun-02",
      name: "Arcade Gun 02",
      category: "combat",
      filename: "combat_gun-02.m4a",
      path: "/sfx/combat/combat_gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33716,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.364,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "fire"
      ]
    },
    {
      id: "combat/blaster-01",
      name: "Blaster Shot 01",
      category: "combat",
      filename: "combat_blaster-01.m4a",
      path: "/sfx/combat/combat_blaster-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7039,
      sizeFormatted: "6.9 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "plasma"
      ]
    },
    {
      id: "combat/blaster-02",
      name: "Blaster Shot 02",
      category: "combat",
      filename: "combat_blaster-02.m4a",
      path: "/sfx/combat/combat_blaster-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7405,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.211,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "rapid"
      ]
    },
    {
      id: "combat/laser-01",
      name: "Laser Blast 01",
      category: "combat",
      filename: "combat_laser-01.m4a",
      path: "/sfx/combat/combat_laser-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7640,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "scifi"
      ]
    },
    {
      id: "combat/laser-02",
      name: "Laser Blast 02",
      category: "combat",
      filename: "combat_laser-02.m4a",
      path: "/sfx/combat/combat_laser-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8235,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "retro"
      ]
    },
    {
      id: "combat/laser-03",
      name: "Laser Blast 03",
      category: "combat",
      filename: "combat_laser-03.m4a",
      path: "/sfx/combat/combat_laser-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7204,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.164,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "beam"
      ]
    },
    {
      id: "combat/laser-04",
      name: "Laser Blast 04",
      category: "combat",
      filename: "combat_laser-04.m4a",
      path: "/sfx/combat/combat_laser-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7646,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.204,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "heavy"
      ]
    },
    {
      id: "combat/scifi-gun-01",
      name: "Sci-Fi Gun 01",
      category: "combat",
      filename: "combat_scifi-gun-01.m4a",
      path: "/sfx/combat/combat_scifi-gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34899,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.951,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "plasma"
      ]
    },
    {
      id: "combat/scifi-gun-02",
      name: "Sci-Fi Gun 02",
      category: "combat",
      filename: "combat_scifi-gun-02.m4a",
      path: "/sfx/combat/combat_scifi-gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33775,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.372,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "pulse"
      ]
    },
    {
      id: "combat/scifi-gun-03",
      name: "Sci-Fi Gun 03",
      category: "combat",
      filename: "combat_scifi-gun-03.m4a",
      path: "/sfx/combat/combat_scifi-gun-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33780,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.338,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun"
      ]
    },
    {
      id: "combat/scifi-gun-04",
      name: "Sci-Fi Gun 04",
      category: "combat",
      filename: "combat_scifi-gun-04.m4a",
      path: "/sfx/combat/combat_scifi-gun-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33798,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.383,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "zap"
      ]
    },
    {
      id: "combat/reload-01",
      name: "Weapon Reload",
      category: "combat",
      filename: "combat_reload-01.m4a",
      path: "/sfx/combat/combat_reload-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33810,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.332,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "reload",
        "ammo",
        "mechanical"
      ]
    },
    {
      id: "explosions/arcade-01",
      name: "Arcade Explosion 01",
      category: "explosions",
      filename: "explosions_arcade-01.m4a",
      path: "/sfx/explosions/explosions_arcade-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.651,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "retro",
        "boom"
      ]
    },
    {
      id: "explosions/arcade-02",
      name: "Arcade Explosion 02",
      category: "explosions",
      filename: "explosions_arcade-02.m4a",
      path: "/sfx/explosions/explosions_arcade-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.689,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "blast"
      ]
    },
    {
      id: "explosions/arcade-03",
      name: "Arcade Explosion 03",
      category: "explosions",
      filename: "explosions_arcade-03.m4a",
      path: "/sfx/explosions/explosions_arcade-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35979,
      sizeFormatted: "35.1 KB",
      durationSeconds: 1.489,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "rumble"
      ]
    },
    {
      id: "explosions/arcade-04",
      name: "Arcade Explosion 04",
      category: "explosions",
      filename: "explosions_arcade-04.m4a",
      path: "/sfx/explosions/explosions_arcade-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36601,
      sizeFormatted: "35.7 KB",
      durationSeconds: 1.803,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "shatter"
      ]
    },
    {
      id: "explosions/bomb-01",
      name: "Bomb Detonation 01",
      category: "explosions",
      filename: "explosions_bomb-01.m4a",
      path: "/sfx/explosions/explosions_bomb-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36348,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.696,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "bomb",
        "shockwave"
      ]
    },
    {
      id: "explosions/large-01",
      name: "Large Explosion 01",
      category: "explosions",
      filename: "explosions_large-01.m4a",
      path: "/sfx/explosions/explosions_large-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 23975,
      sizeFormatted: "23.4 KB",
      durationSeconds: 1.657,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "boom",
        "detonation"
      ]
    },
    {
      id: "explosions/large-02",
      name: "Large Explosion 02",
      category: "explosions",
      filename: "explosions_large-02.m4a",
      path: "/sfx/explosions/explosions_large-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 24732,
      sizeFormatted: "24.2 KB",
      durationSeconds: 1.658,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "heavy"
      ]
    },
    {
      id: "explosions/small-01",
      name: "Small Explosion 01",
      category: "explosions",
      filename: "explosions_small-01.m4a",
      path: "/sfx/explosions/explosions_small-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10269,
      sizeFormatted: "10.0 KB",
      durationSeconds: 0.47,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "pop",
        "blast"
      ]
    },
    {
      id: "explosions/small-02",
      name: "Small Explosion 02",
      category: "explosions",
      filename: "explosions_small-02.m4a",
      path: "/sfx/explosions/explosions_small-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10409,
      sizeFormatted: "10.2 KB",
      durationSeconds: 0.476,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "burst"
      ]
    },
    {
      id: "impact/impact-01",
      name: "Arcade Impact 01",
      category: "impact",
      filename: "impact_impact-01.m4a",
      path: "/sfx/impact/impact_impact-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33564,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.281,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "crash",
        "collision"
      ]
    },
    {
      id: "impact/impact-02",
      name: "Arcade Impact 02",
      category: "impact",
      filename: "impact_impact-02.m4a",
      path: "/sfx/impact/impact_impact-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33386,
      sizeFormatted: "32.6 KB",
      durationSeconds: 0.18,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "heavy",
        "slam"
      ]
    },
    {
      id: "impact/impact-03",
      name: "Arcade Impact 03",
      category: "impact",
      filename: "impact_impact-03.m4a",
      path: "/sfx/impact/impact_impact-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33500,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.221,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "smack"
      ]
    },
    {
      id: "impact/enemy-01",
      name: "Enemy Hit 01",
      category: "impact",
      filename: "impact_enemy-01.m4a",
      path: "/sfx/impact/impact_enemy-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6158,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.098,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "enemy",
        "strike"
      ]
    },
    {
      id: "impact/hurt-01",
      name: "Hurt Damage 01",
      category: "impact",
      filename: "impact_hurt-01.m4a",
      path: "/sfx/impact/impact_hurt-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8893,
      sizeFormatted: "8.7 KB",
      durationSeconds: 0.263,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "damage"
      ]
    },
    {
      id: "impact/hurt-02",
      name: "Hurt Damage 02",
      category: "impact",
      filename: "impact_hurt-02.m4a",
      path: "/sfx/impact/impact_hurt-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8531,
      sizeFormatted: "8.3 KB",
      durationSeconds: 0.241,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "groan"
      ]
    },
    {
      id: "impact/swing-01",
      name: "Melee Swing 01",
      category: "impact",
      filename: "impact_swing-01.m4a",
      path: "/sfx/impact/impact_swing-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7436,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.174,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "swing",
        "whoosh",
        "melee"
      ]
    },
    {
      id: "impact/punch-01",
      name: "Punch Hit 01",
      category: "impact",
      filename: "impact_punch-01.m4a",
      path: "/sfx/impact/impact_punch-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6089,
      sizeFormatted: "5.9 KB",
      durationSeconds: 0.123,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "strike",
        "hit"
      ]
    },
    {
      id: "impact/punch-02",
      name: "Punch Hit 02",
      category: "impact",
      filename: "impact_punch-02.m4a",
      path: "/sfx/impact/impact_punch-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6198,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.124,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "thud"
      ]
    },
    {
      id: "impact/block-01",
      name: "Shield Block 01",
      category: "impact",
      filename: "impact_block-01.m4a",
      path: "/sfx/impact/impact_block-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8324,
      sizeFormatted: "8.1 KB",
      durationSeconds: 0.324,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "block",
        "shield",
        "parry"
      ]
    },
    {
      id: "jingles/gameover",
      name: "Game Over Lament",
      category: "jingles",
      filename: "jingles_gameover.m4a",
      path: "/sfx/jingles/jingles_gameover.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 26164,
      sizeFormatted: "25.6 KB",
      durationSeconds: 1.666,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "gameover",
        "loss",
        "defeat"
      ]
    },
    {
      id: "jingles/start",
      name: "Game Start Fanfare",
      category: "jingles",
      filename: "jingles_start.m4a",
      path: "/sfx/jingles/jingles_start.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 19129,
      sizeFormatted: "18.7 KB",
      durationSeconds: 1.429,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "start",
        "begin",
        "fanfare"
      ]
    },
    {
      id: "jingles/levelup",
      name: "Level Up Chime",
      category: "jingles",
      filename: "jingles_levelup.m4a",
      path: "/sfx/jingles/jingles_levelup.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 18997,
      sizeFormatted: "18.6 KB",
      durationSeconds: 1.189,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "levelup",
        "upgrade",
        "success"
      ]
    },
    {
      id: "jingles/win",
      name: "Victory Jingle",
      category: "jingles",
      filename: "jingles_win.m4a",
      path: "/sfx/jingles/jingles_win.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 22657,
      sizeFormatted: "22.1 KB",
      durationSeconds: 1.444,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "win",
        "victory",
        "triumph"
      ]
    },
    {
      id: "movement/double-jump-01",
      name: "Double Jump 01",
      category: "movement",
      filename: "movement_double-jump-01.m4a",
      path: "/sfx/movement/movement_double-jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7289,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "double"
      ]
    },
    {
      id: "movement/rev-01",
      name: "Engine Rev 01",
      category: "movement",
      filename: "movement_rev-01.m4a",
      path: "/sfx/movement/movement_rev-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34686,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.806,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "engine",
        "rev",
        "motor"
      ]
    },
    {
      id: "movement/land-01",
      name: "Feet Landing 01",
      category: "movement",
      filename: "movement_land-01.m4a",
      path: "/sfx/movement/movement_land-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5478,
      sizeFormatted: "5.3 KB",
      durationSeconds: 0.093,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "land",
        "feet",
        "ground"
      ]
    },
    {
      id: "movement/jump-01",
      name: "Jump 01",
      category: "movement",
      filename: "movement_jump-01.m4a",
      path: "/sfx/movement/movement_jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6787,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "hop"
      ]
    },
    {
      id: "movement/jump-02",
      name: "Jump 02",
      category: "movement",
      filename: "movement_jump-02.m4a",
      path: "/sfx/movement/movement_jump-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6991,
      sizeFormatted: "6.8 KB",
      durationSeconds: 0.162,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "leap"
      ]
    },
    {
      id: "movement/jump-03",
      name: "Jump 03",
      category: "movement",
      filename: "movement_jump-03.m4a",
      path: "/sfx/movement/movement_jump-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7644,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.215,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "air"
      ]
    },
    {
      id: "movement/slide-01",
      name: "Slide 01",
      category: "movement",
      filename: "movement_slide-01.m4a",
      path: "/sfx/movement/movement_slide-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 39766,
      sizeFormatted: "38.8 KB",
      durationSeconds: 3.396,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "slide",
        "glide"
      ]
    },
    {
      id: "movement/spring-01",
      name: "Spring Bounce 01",
      category: "movement",
      filename: "movement_spring-01.m4a",
      path: "/sfx/movement/movement_spring-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11052,
      sizeFormatted: "10.8 KB",
      durationSeconds: 0.434,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce",
        "boing"
      ]
    },
    {
      id: "movement/spring-02",
      name: "Spring Bounce 02",
      category: "movement",
      filename: "movement_spring-02.m4a",
      path: "/sfx/movement/movement_spring-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9062,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.355,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce"
      ]
    },
    {
      id: "movement/swipe-01",
      name: "Swipe Whoosh 01",
      category: "movement",
      filename: "movement_swipe-01.m4a",
      path: "/sfx/movement/movement_swipe-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33570,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.259,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "transition"
      ]
    },
    {
      id: "movement/swipe-02",
      name: "Swipe Whoosh 02",
      category: "movement",
      filename: "movement_swipe-02.m4a",
      path: "/sfx/movement/movement_swipe-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33746,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.327,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "fast"
      ]
    },
    {
      id: "movement/swipe-03",
      name: "Swipe Whoosh 03",
      category: "movement",
      filename: "movement_swipe-03.m4a",
      path: "/sfx/movement/movement_swipe-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33745,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.359,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "deep"
      ]
    },
    {
      id: "movement/skid-01",
      name: "Tire Skid 01",
      category: "movement",
      filename: "movement_skid-01.m4a",
      path: "/sfx/movement/movement_skid-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34949,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.916,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "skid",
        "screech",
        "friction"
      ]
    },
    {
      id: "pickups/coin-01",
      name: "Coin Pickup 01",
      category: "pickups",
      filename: "pickups_coin-01.m4a",
      path: "/sfx/pickups/pickups_coin-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7509,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.342,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-02",
      name: "Coin Pickup 02",
      category: "pickups",
      filename: "pickups_coin-02.m4a",
      path: "/sfx/pickups/pickups_coin-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7887,
      sizeFormatted: "7.7 KB",
      durationSeconds: 0.306,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-03",
      name: "Coin Pickup 03",
      category: "pickups",
      filename: "pickups_coin-03.m4a",
      path: "/sfx/pickups/pickups_coin-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10382,
      sizeFormatted: "10.1 KB",
      durationSeconds: 0.601,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-04",
      name: "Coin Pickup 04",
      category: "pickups",
      filename: "pickups_coin-04.m4a",
      path: "/sfx/pickups/pickups_coin-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7325,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.303,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/gem-01",
      name: "Gem Pickup 01",
      category: "pickups",
      filename: "pickups_gem-01.m4a",
      path: "/sfx/pickups/pickups_gem-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 12836,
      sizeFormatted: "12.5 KB",
      durationSeconds: 0.785,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "sparkle"
      ]
    },
    {
      id: "pickups/gem-02",
      name: "Gem Pickup 02",
      category: "pickups",
      filename: "pickups_gem-02.m4a",
      path: "/sfx/pickups/pickups_gem-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11670,
      sizeFormatted: "11.4 KB",
      durationSeconds: 0.681,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal"
      ]
    },
    {
      id: "pickups/gem-03",
      name: "Gem Pickup 03",
      category: "pickups",
      filename: "pickups_gem-03.m4a",
      path: "/sfx/pickups/pickups_gem-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11936,
      sizeFormatted: "11.7 KB",
      durationSeconds: 0.743,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "rare"
      ]
    },
    {
      id: "pickups/health-01",
      name: "Health Pickup 01",
      category: "pickups",
      filename: "pickups_health-01.m4a",
      path: "/sfx/pickups/pickups_health-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 13887,
      sizeFormatted: "13.6 KB",
      durationSeconds: 0.899,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal",
        "heart"
      ]
    },
    {
      id: "pickups/health-02",
      name: "Health Pickup 02",
      category: "pickups",
      filename: "pickups_health-02.m4a",
      path: "/sfx/pickups/pickups_health-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9757,
      sizeFormatted: "9.5 KB",
      durationSeconds: 0.552,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal"
      ]
    },
    {
      id: "pickups/key-01",
      name: "Key Pickup 01",
      category: "pickups",
      filename: "pickups_key-01.m4a",
      path: "/sfx/pickups/pickups_key-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11545,
      sizeFormatted: "11.3 KB",
      durationSeconds: 0.716,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "unlock"
      ]
    },
    {
      id: "pickups/key-02",
      name: "Key Pickup 02",
      category: "pickups",
      filename: "pickups_key-02.m4a",
      path: "/sfx/pickups/pickups_key-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8209,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.407,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "secret"
      ]
    },
    {
      id: "pickups/key-03",
      name: "Key Pickup 03",
      category: "pickups",
      filename: "pickups_key-03.m4a",
      path: "/sfx/pickups/pickups_key-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7278,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.234,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "dungeon"
      ]
    },
    {
      id: "pickups/powerup-01",
      name: "Powerup 01",
      category: "pickups",
      filename: "pickups_powerup-01.m4a",
      path: "/sfx/pickups/pickups_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11837,
      sizeFormatted: "11.6 KB",
      durationSeconds: 0.562,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "boost"
      ]
    },
    {
      id: "pickups/powerup-02",
      name: "Powerup 02",
      category: "pickups",
      filename: "pickups_powerup-02.m4a",
      path: "/sfx/pickups/pickups_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 14463,
      sizeFormatted: "14.1 KB",
      durationSeconds: 0.612,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "upgrade"
      ]
    },
    {
      id: "speech/bonus-01",
      name: 'Voice: "Bonus 01"',
      category: "speech",
      filename: "speech_bonus-01.m4a",
      path: "/sfx/speech/speech_bonus-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34607,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.718,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus",
        "reward"
      ]
    },
    {
      id: "speech/bonus-02",
      name: 'Voice: "Bonus 02"',
      category: "speech",
      filename: "speech_bonus-02.m4a",
      path: "/sfx/speech/speech_bonus-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35087,
      sizeFormatted: "34.3 KB",
      durationSeconds: 0.919,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus"
      ]
    },
    {
      id: "speech/game-over-01",
      name: 'Voice: "Game Over 01"',
      category: "speech",
      filename: "speech_game-over-01.m4a",
      path: "/sfx/speech/speech_game-over-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36112,
      sizeFormatted: "35.3 KB",
      durationSeconds: 1.503,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover",
        "end"
      ]
    },
    {
      id: "speech/game-over-02",
      name: 'Voice: "Game Over 02"',
      category: "speech",
      filename: "speech_game-over-02.m4a",
      path: "/sfx/speech/speech_game-over-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 37026,
      sizeFormatted: "36.2 KB",
      durationSeconds: 1.985,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover"
      ]
    },
    {
      id: "speech/get-ready-01",
      name: 'Voice: "Get Ready 01"',
      category: "speech",
      filename: "speech_get-ready-01.m4a",
      path: "/sfx/speech/speech_get-ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34734,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.831,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready",
        "start"
      ]
    },
    {
      id: "speech/get-ready-02",
      name: 'Voice: "Get Ready 02"',
      category: "speech",
      filename: "speech_get-ready-02.m4a",
      path: "/sfx/speech/speech_get-ready-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35369,
      sizeFormatted: "34.5 KB",
      durationSeconds: 1.047,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "speech/powerup-01",
      name: 'Voice: "Power Up 01"',
      category: "speech",
      filename: "speech_powerup-01.m4a",
      path: "/sfx/speech/speech_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34608,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.713,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/powerup-02",
      name: 'Voice: "Power Up 02"',
      category: "speech",
      filename: "speech_powerup-02.m4a",
      path: "/sfx/speech/speech_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35023,
      sizeFormatted: "34.2 KB",
      durationSeconds: 0.945,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/ready-01",
      name: 'Voice: "Ready 01"',
      category: "speech",
      filename: "speech_ready-01.m4a",
      path: "/sfx/speech/speech_ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34618,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.582,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "ui/cancel-01",
      name: "Cancel 01",
      category: "ui",
      filename: "ui_cancel-01.m4a",
      path: "/sfx/ui/ui_cancel-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6670,
      sizeFormatted: "6.5 KB",
      durationSeconds: 0.18,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "dismiss"
      ]
    },
    {
      id: "ui/cancel-02",
      name: "Cancel 02",
      category: "ui",
      filename: "ui_cancel-02.m4a",
      path: "/sfx/ui/ui_cancel-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7217,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.222,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "drop"
      ]
    },
    {
      id: "ui/cancel-03",
      name: "Cancel 03",
      category: "ui",
      filename: "ui_cancel-03.m4a",
      path: "/sfx/ui/ui_cancel-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6710,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back"
      ]
    },
    {
      id: "ui/click-01",
      name: "Click 01",
      category: "ui",
      filename: "ui_click-01.m4a",
      path: "/sfx/ui/ui_click-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5142,
      sizeFormatted: "5.0 KB",
      durationSeconds: 0.037,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tap"
      ]
    },
    {
      id: "ui/click-02",
      name: "Click 02",
      category: "ui",
      filename: "ui_click-02.m4a",
      path: "/sfx/ui/ui_click-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5274,
      sizeFormatted: "5.2 KB",
      durationSeconds: 0.055,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "soft"
      ]
    },
    {
      id: "ui/click-03",
      name: "Click 03",
      category: "ui",
      filename: "ui_click-03.m4a",
      path: "/sfx/ui/ui_click-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4831,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.031,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tick"
      ]
    },
    {
      id: "ui/confirm-01",
      name: "Confirm 01",
      category: "ui",
      filename: "ui_confirm-01.m4a",
      path: "/sfx/ui/ui_confirm-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9055,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.493,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "success"
      ]
    },
    {
      id: "ui/confirm-02",
      name: "Confirm 02",
      category: "ui",
      filename: "ui_confirm-02.m4a",
      path: "/sfx/ui/ui_confirm-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9584,
      sizeFormatted: "9.4 KB",
      durationSeconds: 0.435,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "bell"
      ]
    },
    {
      id: "ui/confirm-03",
      name: "Confirm 03",
      category: "ui",
      filename: "ui_confirm-03.m4a",
      path: "/sfx/ui/ui_confirm-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7180,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.279,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "chime"
      ]
    },
    {
      id: "ui/error-01",
      name: "Error 01",
      category: "ui",
      filename: "ui_error-01.m4a",
      path: "/sfx/ui/ui_error-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7287,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.245,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "alert",
        "deny"
      ]
    },
    {
      id: "ui/error-02",
      name: "Error 02",
      category: "ui",
      filename: "ui_error-02.m4a",
      path: "/sfx/ui/ui_error-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7375,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "warning",
        "buzz"
      ]
    },
    {
      id: "ui/hover-01",
      name: "Hover 01",
      category: "ui",
      filename: "ui_hover-01.m4a",
      path: "/sfx/ui/ui_hover-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4860,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.041,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus"
      ]
    },
    {
      id: "ui/hover-02",
      name: "Hover 02",
      category: "ui",
      filename: "ui_hover-02.m4a",
      path: "/sfx/ui/ui_hover-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4885,
      sizeFormatted: "4.8 KB",
      durationSeconds: 0.057,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus",
        "subtle"
      ]
    },
    {
      id: "ui/close-01",
      name: "Menu Close 01",
      category: "ui",
      filename: "ui_close-01.m4a",
      path: "/sfx/ui/ui_close-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6565,
      sizeFormatted: "6.4 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "modal",
        "dismiss"
      ]
    },
    {
      id: "ui/close-02",
      name: "Menu Close 02",
      category: "ui",
      filename: "ui_close-02.m4a",
      path: "/sfx/ui/ui_close-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8667,
      sizeFormatted: "8.5 KB",
      durationSeconds: 0.377,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "drawer"
      ]
    },
    {
      id: "ui/open-01",
      name: "Menu Open 01",
      category: "ui",
      filename: "ui_open-01.m4a",
      path: "/sfx/ui/ui_open-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6708,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "modal",
        "dialog"
      ]
    },
    {
      id: "ui/open-02",
      name: "Menu Open 02",
      category: "ui",
      filename: "ui_open-02.m4a",
      path: "/sfx/ui/ui_open-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8631,
      sizeFormatted: "8.4 KB",
      durationSeconds: 0.374,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "drawer",
        "pop"
      ]
    },
    {
      id: "ui/toggle-off",
      name: "Toggle Off",
      category: "ui",
      filename: "ui_toggle-off.m4a",
      path: "/sfx/ui/ui_toggle-off.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6216,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "off"
      ]
    },
    {
      id: "ui/toggle-on",
      name: "Toggle On",
      category: "ui",
      filename: "ui_toggle-on.m4a",
      path: "/sfx/ui/ui_toggle-on.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6159,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "on"
      ]
    }
  ]
}, zu = Object.fromEntries(
  rp.sounds.map((h) => [h.id, h])
);
let Se = null, Mu = null, xu = !0;
function q4() {
  if (typeof window > "u") return null;
  if (!Se) {
    const h = window.AudioContext || window.webkitAudioContext;
    if (h) {
      Se = new h();
      const n = Se.createDynamicsCompressor();
      n.threshold.setValueAtTime(-10, Se.currentTime), n.knee.setValueAtTime(8, Se.currentTime), n.ratio.setValueAtTime(4, Se.currentTime), n.attack.setValueAtTime(3e-3, Se.currentTime), n.release.setValueAtTime(0.2, Se.currentTime), n.connect(Se.destination), Mu = Se.createGain(), Mu.gain.setValueAtTime(xu ? 0 : 0.8, Se.currentTime), Mu.connect(n);
    }
  }
  return Se && Se.state === "suspended" && Se.resume().catch(() => {
  }), Se;
}
function s_(h) {
  return xu = h, Mu && Se && Mu.gain.setValueAtTime(xu ? 0 : 0.8, Se.currentTime), xu || q4(), xu;
}
const f_ = "modern_flash_sound_muted";
class j4 {
  constructor() {
    ha(this, "audioCtx", null);
    ha(this, "masterGain", null);
    ha(this, "compressor", null);
    ha(this, "bufferCache", /* @__PURE__ */ new Map());
    ha(this, "pendingFetches", /* @__PURE__ */ new Map());
    ha(this, "activeInstances", /* @__PURE__ */ new Set());
    ha(this, "categoryGains", /* @__PURE__ */ new Map());
    ha(this, "masterVolume", 0.8);
    ha(this, "basePath", "");
    ha(this, "muted", !1);
    ha(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(f_) === "true" && (this.muted = !0, s_(!0));
      } catch {
      }
      const n = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", n), window.removeEventListener("keydown", n);
      };
      window.addEventListener("pointerdown", n, { once: !0 }), window.addEventListener("keydown", n, { once: !0 });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(n) {
    this.basePath = n.endsWith("/") ? n.slice(0, -1) : n;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const n = window.AudioContext || window.webkitAudioContext;
      if (n) {
        this.audioCtx = new n(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
        const s = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(s, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(n) {
    const s = this.getAudioContext();
    if (!s || !this.masterGain) return null;
    if (!this.categoryGains.has(n)) {
      const c = s.createGain();
      c.gain.setValueAtTime(1, s.currentTime), c.connect(this.masterGain), this.categoryGains.set(n, c);
    }
    return this.categoryGains.get(n) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(n) {
    const s = zu[n];
    if (!s)
      return console.warn(`[Modern Flash Sound] Sound id "${n}" not found in catalog.`), null;
    if (this.bufferCache.has(s.path))
      return this.bufferCache.get(s.path);
    if (this.pendingFetches.has(s.path))
      return this.pendingFetches.get(s.path);
    const c = (async () => {
      try {
        const f = this.getAudioContext();
        if (!f) return null;
        const r = this.basePath ? `${this.basePath}${s.path}` : s.path, m = await fetch(r);
        if (!m.ok)
          throw new Error(`HTTP ${m.status} loading ${r}`);
        const d = await m.arrayBuffer(), p = await f.decodeAudioData(d);
        return this.bufferCache.set(s.path, p), p;
      } catch (f) {
        return console.warn(`[Modern Flash Sound] Failed to load "${s.path}":`, f), null;
      } finally {
        this.pendingFetches.delete(s.path);
      }
    })();
    return this.pendingFetches.set(s.path, c), c;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(n) {
    const s = Object.keys(zu).filter(
      (c) => zu[c].category === n
    );
    await Promise.all(s.map((c) => this.loadSound(c)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(n, s = {}) {
    const c = this.getAudioContext();
    if (!c || this.isMuted()) return null;
    const f = await this.loadSound(n);
    if (!f) return null;
    const r = zu[n], m = this.getCategoryGain(r.category);
    if (!m) return null;
    const d = c.currentTime, p = c.createBufferSource();
    p.buffer = f, p.loop = s.loop ?? !1, s.playbackRate !== void 0 && p.playbackRate.setValueAtTime(s.playbackRate, d);
    const g = c.createGain(), y = Math.max(0, Math.min(1, s.volume ?? 1));
    g.gain.setValueAtTime(y, d);
    let v;
    s.pan !== void 0 && typeof c.createStereoPanner == "function" ? (v = c.createStereoPanner(), v.pan.setValueAtTime(Math.max(-1, Math.min(1, s.pan)), d), p.connect(g), g.connect(v), v.connect(m)) : (p.connect(g), g.connect(m));
    const z = {
      source: p,
      gainNode: g,
      pannerNode: v,
      stop: () => {
        try {
          p.stop(), p.disconnect();
        } catch {
        }
        this.activeInstances.delete(z);
      }
    };
    return p.onended = () => {
      var x;
      this.activeInstances.delete(z), (x = s.onEnded) == null || x.call(s);
    }, this.activeInstances.add(z), p.start(d, Math.max(0, s.offset ?? 0)), z;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const n of Array.from(this.activeInstances))
      n.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(n) {
    this.masterVolume = Math.max(0, Math.min(1, n)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(n) {
    if (this.muted = n, s_(n), typeof window < "u")
      try {
        window.localStorage.setItem(f_, String(n));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(n ? 0 : this.masterVolume, this.audioCtx.currentTime), n || this.getAudioContext(), this.muteListeners.forEach((s) => s(n)), n;
  }
  subscribeMuteChange(n) {
    return this.muteListeners.add(n), () => {
      this.muteListeners.delete(n);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const n = !this.isMuted();
    return this.setMuted(n);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(n, s) {
    const c = this.getCategoryGain(n);
    c && this.audioCtx && c.gain.setValueAtTime(Math.max(0, Math.min(1, s)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return rp;
  }
  getCatalog() {
    return zu;
  }
}
const V4 = new j4();
function Bo(h, n) {
  return V4.play(h, n);
}
const X4 = le.forwardRef(function({
  label: n = "Modern Flash",
  size: s = "md",
  onClick: c,
  selected: f = !1,
  disabled: r = !1,
  className: m,
  style: d,
  ariaLabel: p,
  leadingIcon: g,
  iconOnly: y = !1,
  soundEnabled: v = !0,
  onMouseEnter: z,
  onMouseLeave: x,
  children: N,
  tone: b = "light"
}, B) {
  const [G, Q] = le.useState(!1), [X, K] = le.useState(!1), [L, k] = le.useState(!1), U = f || G || X, j = {
    sm: {
      minHeight: "36px",
      padding: "6px 16px",
      fontSize: "13px",
      fontWeight: 600,
      letterSpacing: "-0.012em",
      gap: "6px",
      iconWidth: "14px",
      iconHeight: "24px"
    },
    md: {
      minHeight: "44px",
      padding: "10px 22px",
      fontSize: "15px",
      fontWeight: 600,
      letterSpacing: "-0.016em",
      gap: "8px",
      iconWidth: "16px",
      iconHeight: "28px"
    },
    lg: {
      minHeight: "50px",
      padding: "12px 26px",
      fontSize: "17px",
      fontWeight: 700,
      letterSpacing: "-0.020em",
      gap: "10px",
      iconWidth: "18px",
      iconHeight: "30px"
    },
    fat: {
      minHeight: "56px",
      padding: "14px 30px",
      fontSize: "18px",
      fontWeight: 700,
      letterSpacing: "-0.024em",
      gap: "12px",
      iconWidth: "20px",
      iconHeight: "34px"
    }
  }, V = j[s] ?? j.md, I = y ? U ? "#000000" : "transparent" : U ? "#FFFFFF" : "#000000", ft = y ? U ? "#FFFFFF" : b === "dark" ? "#0F172A" : "#FFFFFF" : U ? "#000000" : "#FFFFFF", ht = y && b === "dark" ? "#0F172A" : "#FFFFFF", Tt = y ? U ? "rgba(255, 255, 255, 0.18)" : "transparent" : U ? "rgba(0, 0, 0, 0.16)" : "transparent", st = ft, Y = /* @__PURE__ */ Et.jsx(
    G4,
    {
      width: V.iconWidth,
      height: V.iconHeight,
      color: st,
      frontColor: U ? "#FFFFFF" : "#111827",
      backColor: "#111827",
      strokeColor: st
    }
  ), Z = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: y ? V.minHeight : "auto",
    height: y ? V.minHeight : "auto",
    minWidth: y ? V.minHeight : void 0,
    minHeight: V.minHeight,
    padding: y ? 0 : V.padding,
    fontSize: V.fontSize,
    fontWeight: V.fontWeight,
    letterSpacing: V.letterSpacing,
    lineHeight: 1,
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
    borderRadius: "9999px",
    border: `1px solid ${Tt}`,
    backgroundColor: I,
    color: ft,
    boxShadow: U ? y ? "0 4px 16px rgba(0, 0, 0, 0.45)" : "0 4px 18px rgba(255, 255, 255, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.8)" : "none",
    transform: X ? "scale(0.97)" : U ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: r ? "not-allowed" : "pointer",
    opacity: r ? 0.4 : 1,
    outline: L ? `2px solid ${ht}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    textDecoration: "none",
    ...d
  }, F = (bt) => {
    if (!r) {
      if (Q(!0), v)
        try {
          Bo("ui/hover-02", { volume: 0.16 });
        } catch {
        }
      z == null || z(bt);
    }
  }, et = (bt) => {
    if (!r) {
      if (v)
        try {
          y ? Bo("ui/click-02", { volume: 0.18 }) : Bo("ui/click-01", { volume: 0.35 });
        } catch {
        }
      c == null || c(bt);
    }
  }, nt = (bt) => {
    Q(!1), K(!1), x == null || x(bt);
  };
  return /* @__PURE__ */ Et.jsxs(
    "button",
    {
      ref: B,
      type: "button",
      role: "button",
      "aria-label": p || n,
      title: y ? p || n : void 0,
      "aria-pressed": f,
      disabled: r,
      className: `flash-home-btn ${m ?? ""}`.trim(),
      style: Z,
      onClick: r ? void 0 : et,
      onMouseEnter: F,
      onMouseLeave: nt,
      onMouseDown: () => !r && K(!0),
      onMouseUp: () => !r && K(!1),
      onFocus: () => k(!0),
      onBlur: () => {
        k(!1), K(!1);
      },
      children: [
        /* @__PURE__ */ Et.jsx(
          "span",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              marginRight: y ? 0 : V.gap
            },
            "aria-hidden": "true",
            children: g !== void 0 ? g : Y
          }
        ),
        !y && /* @__PURE__ */ Et.jsx("span", { children: N ?? n })
      ]
    }
  );
});
function r_() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const gs = [
  {
    id: "G-0",
    char: "G",
    cx: 399.55,
    cy: 340.54,
    d: "M 401.14 381.40 Q 392.00 381.40 384.79 378.65 Q 377.57 375.91 372.53 370.64 Q 367.48 365.37 364.81 357.75 Q 362.14 350.13 362.14 340.38 L 362.14 340.33 Q 362.14 327.51 366.81 318.42 Q 371.48 309.34 380.10 304.51 Q 388.72 299.69 400.60 299.69 Q 410.30 299.69 417.91 303.16 Q 425.52 306.63 430.27 312.65 Q 435.02 318.67 436.03 326.34 L 436.13 327.01 L 416.24 327.01 L 416.06 326.45 Q 414.50 321.68 410.49 319.00 Q 406.48 316.31 400.68 316.31 Q 395.02 316.31 390.97 319.08 Q 386.92 321.84 384.76 327.16 Q 382.60 332.48 382.60 340.12 L 382.60 340.17 Q 382.60 346.02 383.93 350.59 Q 385.25 355.16 387.74 358.32 Q 390.24 361.47 393.73 363.12 Q 397.22 364.77 401.56 364.77 Q 406.09 364.77 409.55 363.21 Q 413.02 361.65 415.10 358.76 Q 417.18 355.87 417.47 351.93 L 417.56 350.97 L 401.80 350.97 L 401.80 336.71 L 436.96 336.71 L 436.96 346.64 Q 436.96 354.71 434.54 361.14 Q 432.13 367.58 427.49 372.11 Q 422.86 376.64 416.21 379.02 Q 409.56 381.40 401.14 381.40 Z"
  },
  {
    id: "o-1",
    char: "o",
    cx: 470.05,
    cy: 350.22,
    d: "M 470.03 381.26 Q 460.61 381.26 453.77 377.59 Q 446.94 373.92 443.25 366.98 Q 439.56 360.04 439.56 350.26 L 439.56 350.15 Q 439.56 340.49 443.33 333.54 Q 447.10 326.60 453.94 322.89 Q 460.77 319.18 470.02 319.18 Q 479.32 319.18 486.15 322.87 Q 492.99 326.55 496.76 333.48 Q 500.53 340.40 500.53 350.15 L 500.53 350.26 Q 500.53 360.10 496.82 367.03 Q 493.12 373.96 486.29 377.61 Q 479.46 381.26 470.03 381.26 Z M 470.09 366.55 Q 473.40 366.55 475.81 364.65 Q 478.22 362.75 479.52 359.11 Q 480.82 355.47 480.82 350.26 L 480.82 350.15 Q 480.82 344.99 479.48 341.36 Q 478.14 337.72 475.72 335.81 Q 473.29 333.89 470.02 333.89 Q 466.77 333.89 464.35 335.81 Q 461.92 337.74 460.60 341.36 Q 459.29 344.99 459.29 350.15 L 459.29 350.26 Q 459.29 355.47 460.58 359.11 Q 461.88 362.75 464.31 364.65 Q 466.73 366.55 470.09 366.55 Z"
  },
  {
    id: "l-2",
    char: "l",
    cx: 518.44,
    cy: 340.54,
    d: "M 508.73 380.00 L 508.73 301.09 L 528.14 301.09 L 528.14 380.00 Z"
  },
  {
    id: "d-3",
    char: "d",
    cx: 559.12,
    cy: 341.17,
    d: "M 552.05 381.26 Q 544.61 381.26 539.29 377.58 Q 533.98 373.90 531.16 366.97 Q 528.34 360.03 528.34 350.22 L 528.34 350.17 Q 528.34 340.32 531.17 333.38 Q 533.99 326.45 539.30 322.82 Q 544.61 319.18 552.10 319.18 Q 556.35 319.18 559.87 320.59 Q 563.38 322.00 565.99 324.65 Q 568.60 327.31 570.10 331.01 L 570.48 331.01 L 570.48 301.09 L 589.89 301.09 L 589.89 380.00 L 570.48 380.00 L 570.48 369.83 L 570.10 369.83 Q 568.64 373.42 566.05 375.96 Q 563.45 378.51 559.91 379.89 Q 556.36 381.26 552.05 381.26 Z M 559.24 365.46 Q 562.62 365.46 565.17 363.63 Q 567.71 361.80 569.10 358.39 Q 570.50 354.97 570.50 350.26 L 570.50 350.21 Q 570.50 345.46 569.08 342.05 Q 567.66 338.64 565.14 336.81 Q 562.62 334.98 559.24 334.98 Q 555.84 334.98 553.33 336.80 Q 550.82 338.61 549.44 342.02 Q 548.05 345.42 548.05 350.17 L 548.05 350.22 Q 548.05 354.93 549.41 358.34 Q 550.78 361.76 553.31 363.61 Q 555.84 365.46 559.24 365.46 Z"
  },
  {
    id: "l-4",
    char: "l",
    cx: 612.8,
    cy: 340.54,
    d: "M 603.09 380.00 L 603.09 301.09 L 622.51 301.09 L 622.51 380.00 Z"
  },
  {
    id: "a-5",
    char: "a",
    cx: 651.98,
    cy: 350.01,
    d: "M 643.64 380.84 Q 637.68 380.84 633.14 378.50 Q 628.60 376.16 626.06 372.09 Q 623.51 368.01 623.51 362.83 L 623.51 362.76 Q 623.51 357.14 626.32 353.21 Q 629.13 349.28 634.48 347.01 Q 639.84 344.74 647.52 344.24 L 671.34 342.70 L 671.34 353.98 L 650.62 355.39 Q 646.57 355.64 644.56 357.25 Q 642.56 358.86 642.56 361.51 L 642.56 361.57 Q 642.56 364.33 644.69 365.86 Q 646.84 367.39 650.43 367.39 Q 653.53 367.39 655.93 366.25 Q 658.31 365.12 659.69 363.14 Q 661.06 361.16 661.06 358.69 L 661.06 340.39 Q 661.06 337.17 658.99 335.30 Q 656.93 333.43 652.90 333.43 Q 648.98 333.43 646.73 334.99 Q 644.48 336.55 643.99 338.87 L 643.88 339.41 L 626.39 339.41 L 626.45 338.72 Q 626.93 332.89 630.28 328.49 Q 633.62 324.10 639.60 321.64 Q 645.58 319.18 653.89 319.18 Q 661.91 319.18 667.88 321.71 Q 673.84 324.23 677.15 328.77 Q 680.46 333.31 680.46 339.34 L 680.46 380.00 L 661.06 380.00 L 661.06 371.55 L 660.66 371.55 Q 658.98 374.46 656.48 376.56 Q 653.97 378.65 650.74 379.75 Q 647.51 380.84 643.64 380.84 Z"
  },
  {
    id: "b-6",
    char: "b",
    cx: 725.23,
    cy: 341.17,
    d: "M 732.30 381.26 Q 728.00 381.26 724.46 379.89 Q 720.90 378.51 718.32 375.96 Q 715.72 373.42 714.25 369.83 L 713.86 369.83 L 713.86 380.00 L 694.46 380.00 L 694.46 301.09 L 713.86 301.09 L 713.86 331.01 L 714.25 331.01 Q 715.76 327.31 718.36 324.65 Q 720.97 322.00 724.48 320.59 Q 728.00 319.18 732.25 319.18 Q 739.75 319.18 745.06 322.82 Q 750.35 326.45 753.19 333.38 Q 756.00 340.32 756.00 350.17 L 756.00 350.22 Q 756.00 360.03 753.20 366.97 Q 750.37 373.90 745.06 377.58 Q 739.74 381.26 732.30 381.26 Z M 725.11 365.46 Q 728.56 365.46 731.07 363.61 Q 733.58 361.76 734.94 358.34 Q 736.30 354.93 736.30 350.22 L 736.30 350.17 Q 736.30 345.42 734.92 342.02 Q 733.54 338.61 731.02 336.80 Q 728.51 334.98 725.11 334.98 Q 721.76 334.98 719.23 336.81 Q 716.70 338.64 715.27 342.05 Q 713.85 345.46 713.85 350.21 L 713.85 350.26 Q 713.85 354.97 715.26 358.39 Q 716.69 361.80 719.21 363.63 Q 721.72 365.46 725.11 365.46 Z"
  },
  {
    id: "e-7",
    char: "e",
    cx: 783.12,
    cy: 350.22,
    d: "M 783.86 381.26 Q 774.46 381.26 767.67 377.53 Q 760.89 373.79 757.24 366.82 Q 753.60 359.86 753.60 350.27 L 753.60 350.22 Q 753.60 340.62 757.23 333.67 Q 760.86 326.71 767.51 322.95 Q 774.15 319.18 783.17 319.18 Q 792.21 319.18 798.82 322.87 Q 805.42 326.55 809.04 333.26 Q 812.65 339.96 812.65 349.00 L 812.65 354.68 L 763.10 354.68 L 763.10 343.21 L 803.60 343.21 L 794.54 353.96 L 794.54 346.48 Q 794.54 342.13 793.17 339.11 Q 791.82 336.09 789.35 334.53 Q 786.90 332.97 783.62 332.97 Q 780.35 332.97 777.86 334.55 Q 775.39 336.14 774.00 339.17 Q 772.61 342.19 772.61 346.48 L 772.61 354.05 Q 772.61 358.26 774.01 361.27 Q 775.41 364.28 778.01 365.87 Q 780.61 367.47 784.24 367.47 Q 787.35 367.47 789.52 366.48 Q 791.71 365.49 793.00 364.08 Q 794.32 362.67 794.72 361.43 L 794.79 361.19 L 812.28 361.19 L 812.12 361.86 Q 811.46 364.94 809.61 368.32 Q 807.76 371.70 804.44 374.65 Q 801.10 377.60 796.04 379.43 Q 790.98 381.26 783.86 381.26 Z"
  },
  {
    id: "l-8",
    char: "l",
    cx: 832.15,
    cy: 340.54,
    d: "M 822.45 380.00 L 822.45 301.09 L 841.86 301.09 L 841.86 380.00 Z"
  }
], K4 = 128, Z4 = 368, F4 = K4 / Z4, J4 = 600, k4 = 184, o_ = 848, m_ = 292;
function d_() {
  var h;
  if (typeof document < "u") {
    const n = [document.documentElement, document.body].filter(Boolean);
    for (const s of n) {
      const c = s.getAttribute("data-theme");
      if (s.classList.contains("dark") || c === "dark") return "dark";
      if (s.classList.contains("light") || c === "light") return "light";
    }
  }
  return typeof window < "u" && ((h = window.matchMedia) != null && h.call(window, "(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
const W4 = ({
  width: h = "100%",
  height: n = "100%",
  mode: s,
  theme: c,
  autoPlay: f = !0,
  loop: r = !1,
  speed: m = 1,
  holdDuration: d = 3,
  onComplete: p,
  className: g,
  style: y
}) => {
  const v = () => s || c || d_(), [z, x] = le.useState(v);
  le.useEffect(() => {
    s ? x(s) : c && x(c);
  }, [s, c]), le.useEffect(() => {
    var nt;
    if (typeof window > "u") return;
    const Y = (bt) => {
      const _t = bt.detail;
      if (typeof _t == "string" && (_t === "dark" || _t === "light"))
        x(_t);
      else if (_t && typeof _t == "object") {
        const T = _t.mode || _t.theme;
        (T === "dark" || T === "light") && x(T);
      }
    };
    window.addEventListener("flash:mode", Y), window.addEventListener("goldlabel:mode", Y), window.addEventListener("theme-change", Y);
    const Z = () => {
      s || c || x(d_());
    }, F = new MutationObserver(Z);
    F.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), document.body && F.observe(document.body, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    });
    const et = (nt = window.matchMedia) == null ? void 0 : nt.call(window, "(prefers-color-scheme: dark)");
    return et == null || et.addEventListener("change", Z), () => {
      window.removeEventListener("flash:mode", Y), window.removeEventListener("goldlabel:mode", Y), window.removeEventListener("theme-change", Y), F.disconnect(), et == null || et.removeEventListener("change", Z);
    };
  }, [s, c]);
  const N = le.useRef(null), b = le.useRef(null), B = le.useRef(null), G = le.useRef(null), Q = le.useRef([]), X = le.useRef(null), K = le.useRef(null), L = le.useRef(null), k = le.useRef(null), U = le.useRef(null), j = le.useRef(0), V = (Y) => {
    Y.forEach((Z, F) => {
      const et = gs[F], nt = F % 2 === 0 ? -12 : 12;
      re.set(Z, {
        opacity: 0,
        y: 14,
        scale: 0.86,
        rotation: nt,
        svgOrigin: `${et.cx} ${et.cy}`
      });
    });
  }, I = () => {
    var et;
    if (r_()) return;
    const Y = Q.current.filter((nt) => nt !== null);
    if (Y.length !== gs.length) return;
    const Z = performance.now();
    if (Z - j.current < 100) return;
    j.current = Z, (et = U.current) == null || et.kill(), re.killTweensOf(Y), V(Y);
    const F = re.timeline();
    U.current = F, F.to(Y, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.4,
      ease: "back.out(1.4)",
      stagger: 0.045
    });
  };
  le.useEffect(() => {
    const Y = N.current, Z = B.current, F = G.current, et = Q.current.filter((q) => q !== null), nt = X.current, bt = K.current, Yt = L.current;
    if (!Y || !Z || !F || et.length !== gs.length || !nt || !bt || !Yt)
      return;
    const _t = [nt, bt];
    if (r_()) {
      re.set(Z, { opacity: 1, scale: 1, rotation: 0, svgOrigin: "0 0" }), re.set(F, { opacity: 1, scale: 1, x: 0, svgOrigin: "0 0" }), re.set(et, { opacity: 1, y: 0, scale: 1, rotation: 0 }), re.set(_t, { x: o_, y: m_, scale: 1, opacity: 1 }), re.set(nt, { visibility: "hidden" }), re.set(bt, { visibility: "visible" }), re.set(Yt, { opacity: 1, scaleX: 1, scaleY: 1, y: 0, pointerEvents: "auto" }), p == null || p();
      return;
    }
    const T = re.timeline({
      paused: !f,
      repeat: r ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        p == null || p();
      }
    });
    return k.current = T, T.timeScale(m), re.set(Z, {
      opacity: 0,
      scale: 0.85,
      rotation: -180,
      svgOrigin: "0 0"
    }), re.set(F, {
      opacity: 0,
      scale: 0.82,
      x: -16,
      svgOrigin: "0 0"
    }), V(et), re.set(_t, {
      opacity: 0,
      x: -220,
      y: -620,
      scale: 4.4,
      scaleX: 4.4,
      scaleY: 4.4,
      rotation: -45,
      transformOrigin: "12px 12px"
    }), re.set(nt, { visibility: "hidden" }), re.set(bt, { visibility: "visible" }), re.set(Yt, {
      opacity: 0,
      scaleX: 0.55,
      scaleY: 1.35,
      y: 24,
      pointerEvents: "none"
    }), T.to(
      Z,
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        svgOrigin: "0 0",
        duration: 0.65,
        ease: "power3.out"
      },
      0
    ), T.to(
      F,
      {
        opacity: 1,
        scale: 1,
        x: 0,
        svgOrigin: "0 0",
        duration: 0.42,
        ease: "power2.out"
      },
      0.38
    ), T.to(
      et,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.4,
        ease: "back.out(1.4)",
        stagger: 0.045
      },
      0.45
    ), T.to(
      _t,
      {
        opacity: 1,
        duration: 0.14,
        ease: "power1.out"
      },
      ">0.08"
    ), T.to(
      _t,
      {
        x: 90,
        y: 515,
        scaleX: 3.6,
        scaleY: 4.3,
        rotation: 45,
        duration: 0.54,
        ease: "power2.in"
      },
      "<"
    ), T.to(_t, {
      scaleX: 4.8,
      scaleY: 2.3,
      duration: 0.08,
      ease: "power2.out"
    }), T.to(_t, {
      x: 245,
      y: 120,
      scaleX: 1.3,
      scaleY: 1.5,
      rotation: 210,
      duration: 0.54,
      ease: "power2.out"
    }), T.set(bt, { visibility: "hidden" }), T.set(nt, { visibility: "visible" }), T.to(_t, {
      x: 390,
      y: 500,
      scaleX: 0.92,
      scaleY: 1.12,
      rotation: 370,
      duration: 0.5,
      ease: "power2.in"
    }), T.to(_t, {
      scaleX: 1.32,
      scaleY: 0.72,
      duration: 0.08,
      ease: "power2.out"
    }), T.to(_t, {
      x: 525,
      y: 145,
      scaleX: 2.45,
      scaleY: 2.8,
      rotation: 525,
      duration: 0.52,
      ease: "power2.out"
    }), T.set(nt, { visibility: "hidden" }), T.set(bt, { visibility: "visible" }), T.to(_t, {
      x: 645,
      y: 525,
      scaleX: 3,
      scaleY: 3.55,
      rotation: 675,
      duration: 0.48,
      ease: "power2.in"
    }), T.to(_t, {
      scaleX: 4.1,
      scaleY: 2.1,
      duration: 0.08,
      ease: "power2.out"
    }), T.to(_t, {
      x: 740,
      y: 185,
      scaleX: 1.15,
      scaleY: 1.35,
      rotation: 810,
      duration: 0.46,
      ease: "power2.out"
    }), T.set(bt, { visibility: "hidden" }), T.set(nt, { visibility: "visible" }), T.to(_t, {
      x: 805,
      y: 495,
      scaleX: 0.94,
      scaleY: 1.12,
      rotation: 940,
      duration: 0.42,
      ease: "power2.in"
    }), T.to(_t, {
      scaleX: 1.28,
      scaleY: 0.74,
      duration: 0.08,
      ease: "power2.out"
    }), T.set(nt, { visibility: "hidden" }), T.set(bt, { visibility: "visible" }), T.to(_t, {
      x: o_,
      y: m_,
      scale: 1,
      scaleX: 1.2,
      scaleY: 0.82,
      rotation: 1080,
      duration: 0.64,
      ease: "power3.out"
    }), T.to(_t, {
      scale: 1,
      scaleX: 1,
      scaleY: 1,
      duration: 0.64,
      ease: "elastic.out(1.4, 0.35)"
    }), T.set(Yt, { pointerEvents: "auto" }, ">1"), T.to(Yt, {
      opacity: 1,
      scaleX: 1.08,
      scaleY: 0.92,
      y: -4,
      duration: 0.18,
      ease: "power2.out"
    }), T.to(Yt, {
      scaleX: 1,
      scaleY: 1,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1.35, 0.35)"
    }), r && (T.to({}, { duration: d }), T.to(Yt, {
      opacity: 0,
      scale: 0.8,
      y: 12,
      pointerEvents: "none",
      duration: 0.22,
      ease: "back.in(1.5)"
    }), T.to(
      _t,
      {
        y: 200,
        scale: 0,
        opacity: 0,
        duration: 0.28,
        ease: "back.in(1.7)"
      },
      "<0.04"
    ), T.to(
      et,
      {
        opacity: 0,
        y: -12,
        scale: 0.88,
        duration: 0.2,
        ease: "power2.in",
        stagger: 0.025
      },
      "<0.04"
    ), T.to(
      F,
      {
        x: 16,
        opacity: 0,
        scale: 0.82,
        svgOrigin: "0 0",
        duration: 0.24,
        ease: "power2.in"
      },
      "<0.04"
    ), T.to(
      Z,
      {
        scale: 0.85,
        opacity: 0,
        rotation: 40,
        svgOrigin: "0 0",
        duration: 0.3,
        ease: "power2.in"
      },
      "<0.04"
    )), () => {
      var q;
      T.kill(), (q = U.current) == null || q.kill();
    };
  }, [f, r, m, d, p]);
  const mt = z === "dark", ft = "transparent", ht = mt ? "#F8FAFC" : "#0F172A", Tt = mt ? "#F8FAFC" : "#0F172A", st = "#15868F";
  return /* @__PURE__ */ Et.jsx(
    "div",
    {
      ref: N,
      className: `flash-goldlabel ${g ?? ""}`.trim(),
      "data-movieclip": "goldlabel",
      "data-mode": z,
      style: {
        position: "relative",
        width: h,
        height: n,
        aspectRatio: "1200 / 630",
        maxWidth: "100%",
        backgroundColor: ft,
        overflow: "hidden",
        userSelect: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.25s ease",
        ...y
      },
      children: /* @__PURE__ */ Et.jsxs(
        "svg",
        {
          viewBox: "0 0 1200 630",
          style: {
            width: "100%",
            height: "100%",
            display: "block",
            overflow: "visible"
          },
          "aria-label": "Goldlabel° Flash Movie",
          children: [
            /* @__PURE__ */ Et.jsx("defs", { children: /* @__PURE__ */ Et.jsxs("radialGradient", { id: "gl-ambient-glow", cx: "50%", cy: "50%", r: "50%", children: [
              /* @__PURE__ */ Et.jsx("stop", { offset: "0%", stopColor: "#15868F", stopOpacity: mt ? "0.14" : "0.04" }),
              /* @__PURE__ */ Et.jsx("stop", { offset: "100%", stopColor: "#15868F", stopOpacity: "0" })
            ] }) }),
            /* @__PURE__ */ Et.jsx("rect", { width: "1200", height: "630", fill: ft }),
            /* @__PURE__ */ Et.jsx("rect", { width: "1200", height: "630", fill: "url(#gl-ambient-glow)", pointerEvents: "none" }),
            /* @__PURE__ */ Et.jsxs("g", { ref: X, transform: "translate(-220, -620)", style: { pointerEvents: "none" }, children: [
              /* @__PURE__ */ Et.jsx(
                "path",
                {
                  d: "M11.9316955,0.00778516743 C18.2793961,0.234625 23.2318292,5.339499 22.9916183,11.4103978 C22.7565183,17.4812966 17.4207699,22.2190224 11.0730694,21.9921826 C4.72536881,21.7653428 -0.227064254,16.6604688 0.00803576687,10.58957 C0.248246659,4.51867123 5.58399495,-0.218565786 11.9316955,0.00778516743 Z",
                  fill: st
                }
              ),
              /* @__PURE__ */ Et.jsx(
                "path",
                {
                  d: "M8,12 C12.6203742,21.9973959 20,13.9133228 20,13.9133228 C14.7209979,15.4126605 8,12 8,12 Z",
                  fill: "#FFFFFF"
                }
              )
            ] }),
            /* @__PURE__ */ Et.jsxs(
              "g",
              {
                ref: b,
                onMouseEnter: I,
                onPointerDown: I,
                style: { cursor: "pointer" },
                children: [
                  /* @__PURE__ */ Et.jsxs("g", { transform: `translate(${J4}, ${k4}) scale(${F4})`, children: [
                    /* @__PURE__ */ Et.jsx(
                      "path",
                      {
                        ref: B,
                        d: "M 0 -184 C -102 -184 -184 -102 -184 0 C -184 102 -102 184 0 184 C 92 184 169 123 184 41 L 102 41 C 87 87 51 112 0 112 C -62 112 -112 62 -112 0 C -112 -62 -62 -112 0 -112 C 51 -112 87 -87 102 -41 L 184 -41 C 169 -123 92 -184 0 -184 Z",
                        fill: ht,
                        style: {
                          transition: "fill 0.25s ease"
                        }
                      }
                    ),
                    /* @__PURE__ */ Et.jsx(
                      "polygon",
                      {
                        ref: G,
                        points: "-41,-92 144,0 -41,92 0,0",
                        fill: st
                      }
                    )
                  ] }),
                  /* @__PURE__ */ Et.jsx("g", { "aria-label": "Goldlabel", children: gs.map((Y, Z) => /* @__PURE__ */ Et.jsx(
                    "path",
                    {
                      ref: (F) => {
                        Q.current[Z] = F;
                      },
                      "data-letter": Y.char,
                      d: Y.d,
                      fill: Tt,
                      style: { transition: "fill 0.25s ease" }
                    },
                    Y.id
                  )) }),
                  /* @__PURE__ */ Et.jsxs("g", { ref: K, transform: "translate(-220, -620)", children: [
                    /* @__PURE__ */ Et.jsx(
                      "path",
                      {
                        d: "M11.9316955,0.00778516743 C18.2793961,0.234625 23.2318292,5.339499 22.9916183,11.4103978 C22.7565183,17.4812966 17.4207699,22.2190224 11.0730694,21.9921826 C4.72536881,21.7653428 -0.227064254,16.6604688 0.00803576687,10.58957 C0.248246659,4.51867123 5.58399495,-0.218565786 11.9316955,0.00778516743 Z",
                        fill: st
                      }
                    ),
                    /* @__PURE__ */ Et.jsx(
                      "path",
                      {
                        d: "M8,12 C12.6203742,21.9973959 20,13.9133228 20,13.9133228 C14.7209979,15.4126605 8,12 8,12 Z",
                        fill: "#FFFFFF"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ Et.jsx("foreignObject", { x: "400", y: "432", width: "400", height: "84", style: { overflow: "visible" }, children: /* @__PURE__ */ Et.jsx(
              "div",
              {
                ref: L,
                style: {
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                },
                children: /* @__PURE__ */ Et.jsx(
                  X4,
                  {
                    label: "Modern Flash",
                    size: "fat",
                    style: {
                      border: mt ? "1px solid rgba(255, 255, 255, 0.22)" : "1px solid rgba(0, 0, 0, 0.14)"
                    }
                  }
                )
              }
            ) })
          ]
        }
      )
    }
  );
}, Xo = {
  id: "goldlabel",
  name: "Goldlabel° Flash Movie",
  version: "1.0.0",
  description: "Vector Goldlabel brand ident optimised for 1200x630 Open Graph display with Pingpongball degree sproing physics and light/dark mode event support.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 630,
    aspectRatio: "1200/630",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !1,
    speed: 1,
    holdDuration: 3
  }
};
function $4(h) {
  const n = h.container, s = gg.createRoot(n);
  let c = {
    ...Xo.defaultProps,
    ...h.props,
    onComplete: () => {
      var r;
      (r = h.onComplete) == null || r.call(h), h.dispatchEvent("flash:complete", { id: Xo.id });
    }
  };
  const f = (r) => {
    s.render(og.createElement(W4, r));
  };
  return f(c), {
    play() {
      c = { ...c, autoPlay: !0 }, f(c);
    },
    pause() {
      c = { ...c, autoPlay: !1, loop: !1 }, f(c);
    },
    stop() {
      c = { ...c, autoPlay: !1, loop: !1 }, f(c);
    },
    destroy() {
      try {
        s.unmount();
      } catch (r) {
        console.warn("[GoldlabelMovie] Error during root unmount:", r);
      }
    },
    setProps(r) {
      c = {
        ...c,
        ...r
      }, f(c);
    }
  };
}
const I4 = {
  manifest: Xo,
  mount: $4
};
var h_;
typeof window < "u" && ((h_ = window.FlashPlayer) == null || h_.registerMovie(I4));
export {
  I4 as default,
  I4 as definition,
  Xo as manifest,
  $4 as mount
};

function l2(m) {
  return m && m.__esModule && Object.prototype.hasOwnProperty.call(m, "default") ? m.default : m;
}
var so = { exports: {} }, ft = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dm;
function n2() {
  if (Dm) return ft;
  Dm = 1;
  var m = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), D = Symbol.iterator;
  function U(O) {
    return O === null || typeof O != "object" ? null : (O = D && O[D] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var p = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, x = Object.assign, X = {};
  function q(O, V, et) {
    this.props = O, this.context = V, this.refs = X, this.updater = et || p;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(O, V) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, V, "setState");
  }, q.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function L() {
  }
  L.prototype = q.prototype;
  function Q(O, V, et) {
    this.props = O, this.context = V, this.refs = X, this.updater = et || p;
  }
  var G = Q.prototype = new L();
  G.constructor = Q, x(G, q.prototype), G.isPureReactComponent = !0;
  var k = Array.isArray;
  function B() {
  }
  var j = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function I(O, V, et) {
    var lt = et.ref;
    return {
      $$typeof: m,
      type: O,
      key: V,
      ref: lt !== void 0 ? lt : null,
      props: et
    };
  }
  function at(O, V) {
    return I(O.type, V, O.props);
  }
  function ct(O) {
    return typeof O == "object" && O !== null && O.$$typeof === m;
  }
  function rt(O) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(et) {
      return V[et];
    });
  }
  var dt = /\/+/g;
  function nt(O, V) {
    return typeof O == "object" && O !== null && O.key != null ? rt("" + O.key) : V.toString(36);
  }
  function w(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(B, B) : (O.status = "pending", O.then(
          function(V) {
            O.status === "pending" && (O.status = "fulfilled", O.value = V);
          },
          function(V) {
            O.status === "pending" && (O.status = "rejected", O.reason = V);
          }
        )), O.status) {
          case "fulfilled":
            return O.value;
          case "rejected":
            throw O.reason;
        }
    }
    throw O;
  }
  function F(O, V, et, lt, bt) {
    var Et = typeof O;
    (Et === "undefined" || Et === "boolean") && (O = null);
    var zt = !1;
    if (O === null) zt = !0;
    else
      switch (Et) {
        case "bigint":
        case "string":
        case "number":
          zt = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case m:
            case a:
              zt = !0;
              break;
            case y:
              return zt = O._init, F(
                zt(O._payload),
                V,
                et,
                lt,
                bt
              );
          }
      }
    if (zt)
      return bt = bt(O), zt = lt === "" ? "." + nt(O, 0) : lt, k(bt) ? (et = "", zt != null && (et = zt.replace(dt, "$&/") + "/"), F(bt, V, et, "", function(Xl) {
        return Xl;
      })) : bt != null && (ct(bt) && (bt = at(
        bt,
        et + (bt.key == null || O && O.key === bt.key ? "" : ("" + bt.key).replace(
          dt,
          "$&/"
        ) + "/") + zt
      )), V.push(bt)), 1;
    zt = 0;
    var P = lt === "" ? "." : lt + ":";
    if (k(O))
      for (var it = 0; it < O.length; it++)
        lt = O[it], Et = P + nt(lt, it), zt += F(
          lt,
          V,
          et,
          Et,
          bt
        );
    else if (it = U(O), typeof it == "function")
      for (O = it.call(O), it = 0; !(lt = O.next()).done; )
        lt = lt.value, Et = P + nt(lt, it++), zt += F(
          lt,
          V,
          et,
          Et,
          bt
        );
    else if (Et === "object") {
      if (typeof O.then == "function")
        return F(
          w(O),
          V,
          et,
          lt,
          bt
        );
      throw V = String(O), Error(
        "Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return zt;
  }
  function K(O, V, et) {
    if (O == null) return O;
    var lt = [], bt = 0;
    return F(O, lt, "", "", function(Et) {
      return V.call(et, Et, bt++);
    }), lt;
  }
  function Tt(O) {
    if (O._status === -1) {
      var V = O._result, et = V();
      et.then(
        function(lt) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = lt, et.status === void 0 && (et.status = "fulfilled", et.value = lt));
        },
        function(lt) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = lt, et.status === void 0 && (et.status = "rejected", et.reason = lt));
        }
      ), O._status === -1 && (O._status = 0, O._result = et);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var vt = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var V = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(V)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function fe(O) {
    var V = j.T, et = {};
    et.types = V !== null ? V.types : null, j.T = et;
    try {
      var lt = O(), bt = j.S;
      bt !== null && bt(et, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(B, vt);
    } catch (Et) {
      vt(Et);
    } finally {
      V !== null && et.types !== null && (V.types = et.types), j.T = V;
    }
  }
  function ce(O) {
    var V = j.T;
    if (V !== null) {
      var et = V.types;
      et === null ? V.types = [O] : et.indexOf(O) === -1 && et.push(O);
    } else fe(ce.bind(null, O));
  }
  var pl = {
    map: K,
    forEach: function(O, V, et) {
      K(
        O,
        function() {
          V.apply(this, arguments);
        },
        et
      );
    },
    count: function(O) {
      var V = 0;
      return K(O, function() {
        V++;
      }), V;
    },
    toArray: function(O) {
      return K(O, function(V) {
        return V;
      }) || [];
    },
    only: function(O) {
      if (!ct(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return ft.Activity = S, ft.Children = pl, ft.Component = q, ft.Fragment = c, ft.Profiler = r, ft.PureComponent = Q, ft.StrictMode = f, ft.Suspense = v, ft.ViewTransition = b, ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, ft.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return j.H.useMemoCache(O);
    }
  }, ft.addTransitionType = ce, ft.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ft.cacheSignal = function() {
    return null;
  }, ft.cloneElement = function(O, V, et) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var lt = x({}, O.props), bt = O.key;
    if (V != null)
      for (Et in V.key !== void 0 && (bt = "" + V.key), V)
        !Z.call(V, Et) || Et === "key" || Et === "__self" || Et === "__source" || Et === "ref" && V.ref === void 0 || (lt[Et] = V[Et]);
    var Et = arguments.length - 2;
    if (Et === 1) lt.children = et;
    else if (1 < Et) {
      for (var zt = Array(Et), P = 0; P < Et; P++)
        zt[P] = arguments[P + 2];
      lt.children = zt;
    }
    return I(O.type, bt, lt);
  }, ft.createContext = function(O) {
    return O = {
      $$typeof: h,
      _currentValue: O,
      _currentValue2: O,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, O.Provider = O, O.Consumer = {
      $$typeof: s,
      _context: O
    }, O;
  }, ft.createElement = function(O, V, et) {
    var lt, bt = {}, Et = null;
    if (V != null)
      for (lt in V.key !== void 0 && (Et = "" + V.key), V)
        Z.call(V, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (bt[lt] = V[lt]);
    var zt = arguments.length - 2;
    if (zt === 1) bt.children = et;
    else if (1 < zt) {
      for (var P = Array(zt), it = 0; it < zt; it++)
        P[it] = arguments[it + 2];
      bt.children = P;
    }
    if (O && O.defaultProps)
      for (lt in zt = O.defaultProps, zt)
        bt[lt] === void 0 && (bt[lt] = zt[lt]);
    return I(O, Et, bt);
  }, ft.createRef = function() {
    return { current: null };
  }, ft.forwardRef = function(O) {
    return { $$typeof: d, render: O };
  }, ft.isValidElement = ct, ft.lazy = function(O) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: O },
      _init: Tt
    };
  }, ft.memo = function(O, V) {
    return {
      $$typeof: g,
      type: O,
      compare: V === void 0 ? null : V
    };
  }, ft.startTransition = fe, ft.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, ft.use = function(O) {
    return j.H.use(O);
  }, ft.useActionState = function(O, V, et) {
    return j.H.useActionState(O, V, et);
  }, ft.useCallback = function(O, V) {
    return j.H.useCallback(O, V);
  }, ft.useContext = function(O) {
    return j.H.useContext(O);
  }, ft.useDebugValue = function() {
  }, ft.useDeferredValue = function(O, V) {
    return j.H.useDeferredValue(O, V);
  }, ft.useEffect = function(O, V) {
    return j.H.useEffect(O, V);
  }, ft.useEffectEvent = function(O) {
    return j.H.useEffectEvent(O);
  }, ft.useId = function() {
    return j.H.useId();
  }, ft.useImperativeHandle = function(O, V, et) {
    return j.H.useImperativeHandle(O, V, et);
  }, ft.useInsertionEffect = function(O, V) {
    return j.H.useInsertionEffect(O, V);
  }, ft.useLayoutEffect = function(O, V) {
    return j.H.useLayoutEffect(O, V);
  }, ft.useMemo = function(O, V) {
    return j.H.useMemo(O, V);
  }, ft.useOptimistic = function(O, V) {
    return j.H.useOptimistic(O, V);
  }, ft.useReducer = function(O, V, et) {
    return j.H.useReducer(O, V, et);
  }, ft.useRef = function(O) {
    return j.H.useRef(O);
  }, ft.useState = function(O) {
    return j.H.useState(O);
  }, ft.useSyncExternalStore = function(O, V, et) {
    return j.H.useSyncExternalStore(
      O,
      V,
      et
    );
  }, ft.useTransition = function() {
    return j.H.useTransition();
  }, ft.version = "19.3.1", ft;
}
var Cm;
function Xo() {
  return Cm || (Cm = 1, so.exports = n2()), so.exports;
}
var ke = Xo();
const u2 = /* @__PURE__ */ l2(ke);
var oo = { exports: {} }, gi = {}, ho = { exports: {} }, _o = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nm;
function a2() {
  return Nm || (Nm = 1, (function(m) {
    function a(w, F) {
      var K = w.length;
      w.push(F);
      t: for (; 0 < K; ) {
        var Tt = K - 1 >>> 1, vt = w[Tt];
        if (0 < r(vt, F))
          w[Tt] = F, w[K] = vt, K = Tt;
        else break t;
      }
    }
    function c(w) {
      return w.length === 0 ? null : w[0];
    }
    function f(w) {
      if (w.length === 0) return null;
      var F = w[0], K = w.pop();
      if (K !== F) {
        w[0] = K;
        t: for (var Tt = 0, vt = w.length, fe = vt >>> 1; Tt < fe; ) {
          var ce = 2 * (Tt + 1) - 1, pl = w[ce], O = ce + 1, V = w[O];
          if (0 > r(pl, K))
            O < vt && 0 > r(V, pl) ? (w[Tt] = V, w[O] = K, Tt = O) : (w[Tt] = pl, w[ce] = K, Tt = ce);
          else if (O < vt && 0 > r(V, K))
            w[Tt] = V, w[O] = K, Tt = O;
          else break t;
        }
      }
      return F;
    }
    function r(w, F) {
      var K = w.sortIndex - F.sortIndex;
      return K !== 0 ? K : w.id - F.id;
    }
    if (m.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      m.unstable_now = function() {
        return s.now();
      };
    } else {
      var h = Date, d = h.now();
      m.unstable_now = function() {
        return h.now() - d;
      };
    }
    var v = [], g = [], y = 1, S = null, b = 3, D = !1, U = !1, p = !1, x = !1, X = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function Q(w) {
      for (var F = c(g); F !== null; ) {
        if (F.callback === null) f(g);
        else if (F.startTime <= w)
          f(g), F.sortIndex = F.expirationTime, a(v, F);
        else break;
        F = c(g);
      }
    }
    function G(w) {
      if (p = !1, Q(w), !U)
        if (c(v) !== null)
          U = !0, k || (k = !0, ct());
        else {
          var F = c(g);
          F !== null && nt(G, F.startTime - w);
        }
    }
    var k = !1, B = -1, j = 5, Z = -1;
    function I() {
      return x ? !0 : !(m.unstable_now() - Z < j);
    }
    function at() {
      if (x = !1, k) {
        var w = m.unstable_now();
        Z = w;
        var F = !0;
        try {
          t: {
            U = !1, p && (p = !1, q(B), B = -1), D = !0;
            var K = b;
            try {
              e: {
                for (Q(w), S = c(v); S !== null && !(S.expirationTime > w && I()); ) {
                  var Tt = S.callback;
                  if (typeof Tt == "function") {
                    S.callback = null, b = S.priorityLevel;
                    var vt = Tt(
                      S.expirationTime <= w
                    );
                    if (w = m.unstable_now(), typeof vt == "function") {
                      S.callback = vt, Q(w), F = !0;
                      break e;
                    }
                    S === c(v) && f(v), Q(w);
                  } else f(v);
                  S = c(v);
                }
                if (S !== null) F = !0;
                else {
                  var fe = c(g);
                  fe !== null && nt(
                    G,
                    fe.startTime - w
                  ), F = !1;
                }
              }
              break t;
            } finally {
              S = null, b = K, D = !1;
            }
            F = void 0;
          }
        } finally {
          F ? ct() : k = !1;
        }
      }
    }
    var ct;
    if (typeof L == "function")
      ct = function() {
        L(at);
      };
    else if (typeof MessageChannel < "u") {
      var rt = new MessageChannel(), dt = rt.port2;
      rt.port1.onmessage = at, ct = function() {
        dt.postMessage(null);
      };
    } else
      ct = function() {
        X(at, 0);
      };
    function nt(w, F) {
      B = X(function() {
        w(m.unstable_now());
      }, F);
    }
    m.unstable_IdlePriority = 5, m.unstable_ImmediatePriority = 1, m.unstable_LowPriority = 4, m.unstable_NormalPriority = 3, m.unstable_Profiling = null, m.unstable_UserBlockingPriority = 2, m.unstable_cancelCallback = function(w) {
      w.callback = null;
    }, m.unstable_forceFrameRate = function(w) {
      0 > w || 125 < w ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < w ? Math.floor(1e3 / w) : 5;
    }, m.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, m.unstable_next = function(w) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = b;
      }
      var K = b;
      b = F;
      try {
        return w();
      } finally {
        b = K;
      }
    }, m.unstable_requestPaint = function() {
      x = !0;
    }, m.unstable_runWithPriority = function(w, F) {
      switch (w) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          w = 3;
      }
      var K = b;
      b = w;
      try {
        return F();
      } finally {
        b = K;
      }
    }, m.unstable_scheduleCallback = function(w, F, K) {
      var Tt = m.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? Tt + K : Tt) : K = Tt, w) {
        case 1:
          var vt = -1;
          break;
        case 2:
          vt = 250;
          break;
        case 5:
          vt = 1073741823;
          break;
        case 4:
          vt = 1e4;
          break;
        default:
          vt = 5e3;
      }
      return vt = K + vt, w = {
        id: y++,
        callback: F,
        priorityLevel: w,
        startTime: K,
        expirationTime: vt,
        sortIndex: -1
      }, K > Tt ? (w.sortIndex = K, a(g, w), c(v) === null && w === c(g) && (p ? (q(B), B = -1) : p = !0, nt(G, K - Tt))) : (w.sortIndex = vt, a(v, w), U || D || (U = !0, k || (k = !0, ct()))), w;
    }, m.unstable_shouldYield = I, m.unstable_wrapCallback = function(w) {
      var F = b;
      return function() {
        var K = b;
        b = F;
        try {
          return w.apply(this, arguments);
        } finally {
          b = K;
        }
      };
    };
  })(_o)), _o;
}
var Rm;
function i2() {
  return Rm || (Rm = 1, ho.exports = a2()), ho.exports;
}
var mo = { exports: {} }, ve = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xm;
function f2() {
  if (xm) return ve;
  xm = 1;
  var m = Xo();
  function a(y) {
    var S = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        S += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c() {
  }
  var f = {
    d: {
      f: c,
      r: function() {
        throw Error(a(522));
      },
      D: c,
      C: c,
      L: c,
      m: c,
      X: c,
      S: c,
      M: c
    },
    p: 0,
    findDOMNode: null
  }, r = Symbol.for("react.portal"), s = Symbol.for("react.recoverable"), h = Symbol.for("react.optimistic_key");
  function d(y, S, b) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: D == null ? null : D === h ? h : "" + D,
      children: y,
      containerInfo: S,
      implementation: b
    };
  }
  var v = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, S) {
    if (y === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return ve.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, ve.browser = function(y) {
    return { $$typeof: s, _reason: y };
  }, ve.createPortal = function(y, S) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(a(299));
    return d(y, S, null, b);
  }, ve.flushSync = function(y) {
    var S = v.T, b = f.p;
    try {
      if (v.T = null, f.p = 2, y) return y();
    } finally {
      v.T = S, f.p = b, f.d.f();
    }
  }, ve.preconnect = function(y, S) {
    typeof y == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, f.d.C(y, S));
  }, ve.prefetchDNS = function(y) {
    typeof y == "string" && f.d.D(y);
  }, ve.preinit = function(y, S) {
    if (typeof y == "string" && S && typeof S.as == "string") {
      var b = S.as, D = g(b, S.crossOrigin), U = typeof S.integrity == "string" ? S.integrity : void 0, p = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      b === "style" ? f.d.S(
        y,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: D,
          integrity: U,
          fetchPriority: p
        }
      ) : b === "script" && f.d.X(y, {
        crossOrigin: D,
        integrity: U,
        fetchPriority: p,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, ve.preinitModule = function(y, S) {
    if (typeof y == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var b = g(
            S.as,
            S.crossOrigin
          );
          f.d.M(y, {
            crossOrigin: b,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && f.d.M(y);
  }, ve.preload = function(y, S) {
    if (typeof y == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var b = S.as, D = g(b, S.crossOrigin);
      f.d.L(y, b, {
        crossOrigin: D,
        integrity: typeof S.integrity == "string" ? S.integrity : void 0,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0,
        type: typeof S.type == "string" ? S.type : void 0,
        fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0,
        referrerPolicy: typeof S.referrerPolicy == "string" ? S.referrerPolicy : void 0,
        imageSrcSet: typeof S.imageSrcSet == "string" ? S.imageSrcSet : void 0,
        imageSizes: typeof S.imageSizes == "string" ? S.imageSizes : void 0,
        media: typeof S.media == "string" ? S.media : void 0
      });
    }
  }, ve.preloadModule = function(y, S) {
    if (typeof y == "string")
      if (S) {
        var b = g(S.as, S.crossOrigin);
        f.d.m(y, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: b,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else f.d.m(y);
  }, ve.requestFormReset = function(y) {
    f.d.r(y);
  }, ve.unstable_batchedUpdates = function(y, S) {
    return y(S);
  }, ve.useFormState = function(y, S, b) {
    return v.H.useFormState(y, S, b);
  }, ve.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, ve.version = "19.3.1", ve;
}
var Um;
function c2() {
  if (Um) return mo.exports;
  Um = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (a) {
        console.error(a);
      }
  }
  return m(), mo.exports = f2(), mo.exports;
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
var Hm;
function r2() {
  if (Hm) return gi;
  Hm = 1;
  var m = i2(), a = Xo(), c = c2();
  function f(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function s(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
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
  function v(t) {
    if (s(t) !== t)
      throw Error(f(188));
  }
  function g(t) {
    var e = t.alternate;
    if (!e) {
      if (e = s(t), e === null) throw Error(f(188));
      return e !== t ? null : t;
    }
    for (var l = t, n = e; ; ) {
      var u = l.return;
      if (u === null) break;
      var i = u.alternate;
      if (i === null) {
        if (n = u.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (u.child === i.child) {
        for (i = u.child; i; ) {
          if (i === l) return v(u), t;
          if (i === n) return v(u), e;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== n.return) l = u, n = i;
      else {
        for (var o = !1, _ = u.child; _; ) {
          if (_ === l) {
            o = !0, l = u, n = i;
            break;
          }
          if (_ === n) {
            o = !0, n = u, l = i;
            break;
          }
          _ = _.sibling;
        }
        if (!o) {
          for (_ = i.child; _; ) {
            if (_ === l) {
              o = !0, l = i, n = u;
              break;
            }
            if (_ === n) {
              o = !0, n = i, l = u;
              break;
            }
            _ = _.sibling;
          }
          if (!o) throw Error(f(189));
        }
      }
      if (l.alternate !== n) throw Error(f(190));
    }
    if (l.tag !== 3) throw Error(f(188));
    return l.stateNode.current === l ? t : e;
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
  function S(t, e, l, n, u, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, u, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && S(
        t.child,
        e,
        l,
        n,
        u,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function b(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function D(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function U(t) {
    var e = [null, null], l = b(t);
    return l === null || p(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function p(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && p(
        t,
        e,
        l.child,
        n
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function x(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(f(559));
    }
  }
  var X = null, q = null;
  function L(t, e, l) {
    return t === l ? !0 : t === e ? (X = t, !0) : !1;
  }
  function Q(t, e, l) {
    return t === l ? (q = t, !1) : t === e ? (q !== null && (X = t), !0) : !1;
  }
  function G(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function k(t, e, l) {
    for (var n = 0, u = t; u; u = l(u)) n++;
    u = 0;
    for (var i = e; i; i = l(i)) u++;
    for (; 0 < n - u; ) t = l(t), n--;
    for (; 0 < u - n; ) e = l(e), u--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var B = Object.assign, j = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), at = Symbol.for("react.fragment"), ct = Symbol.for("react.strict_mode"), rt = Symbol.for("react.profiler"), dt = Symbol.for("react.consumer"), nt = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), Tt = Symbol.for("react.memo"), vt = Symbol.for("react.lazy"), fe = Symbol.for("react.activity"), ce = Symbol.for("react.legacy_hidden"), pl = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), V = Symbol.for("react.recoverable"), et = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = et && t[et] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var bt = Symbol.for("react.client.reference");
  function Et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case at:
        return "Fragment";
      case rt:
        return "Profiler";
      case ct:
        return "StrictMode";
      case F:
        return "Suspense";
      case K:
        return "SuspenseList";
      case fe:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case I:
          return "Portal";
        case nt:
          return t.displayName || "Context";
        case dt:
          return (t._context.displayName || "Context") + ".Consumer";
        case w:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Tt:
          return e = t.displayName || null, e !== null ? e : Et(t.type) || "Memo";
        case vt:
          e = t._payload, t = t._init;
          try {
            return Et(t(e));
          } catch {
          }
      }
    return null;
  }
  var zt = Array.isArray, P = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, it = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Xl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Cc = [], bu = -1;
  function bl(t) {
    return { current: t };
  }
  function re(t) {
    0 > bu || (t.current = Cc[bu], Cc[bu] = null, bu--);
  }
  function Yt(t, e) {
    bu++, Cc[bu] = t.current, t.current = e;
  }
  var El = bl(null), Oa = bl(null), an = bl(null), Bi = bl(null);
  function qi(t, e) {
    switch (Yt(an, e), Yt(Oa, t), Yt(El, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? q_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = q_(e), t = G_(e, t);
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
    re(El), Yt(El, t);
  }
  function Eu() {
    re(El), re(Oa), re(an);
  }
  function Nc(t) {
    var e = t.memoizedState;
    e !== null && (sa._currentValue = e.memoizedState, Yt(Bi, t)), e = El.current;
    var l = G_(e, t.type);
    e !== l && (Yt(Oa, t), Yt(El, l));
  }
  function Gi(t) {
    Oa.current === t && (re(El), re(Oa)), Bi.current === t && (re(Bi), sa._currentValue = Xl);
  }
  var Rc, u0;
  function fn(t) {
    if (Rc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Rc = e && e[1] || "", u0 = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Rc + t + u0;
  }
  var xc = !1;
  function Uc(t, e) {
    if (!t || xc) return "";
    xc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (J) {
                  var z = J;
                }
                Reflect.construct(t, [], Y);
              } else {
                try {
                  Y.call();
                } catch (J) {
                  z = J;
                }
                Y = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new t();
                } finally {
                  Y && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (J) {
                z = J;
              }
              (Y = t()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (J) {
            if (J && z && typeof J.stack == "string")
              return [J.stack, z.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = n.DetermineComponentFrameRoot(), o = i[0], _ = i[1];
      if (o && _) {
        var T = o.split(`
`), M = _.split(`
`);
        for (u = n = 0; n < T.length && !T[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; u < M.length && !M[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (n === T.length || u === M.length)
          for (n = T.length - 1, u = M.length - 1; 1 <= n && 0 <= u && T[n] !== M[u]; )
            u--;
        for (; 1 <= n && 0 <= u; n--, u--)
          if (T[n] !== M[u]) {
            if (n !== 1 || u !== 1)
              do
                if (n--, u--, 0 > u || T[n] !== M[u]) {
                  var R = `
` + T[n].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      xc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? fn(l) : "";
  }
  function iv(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return fn(t.type);
      case 16:
        return fn("Lazy");
      case 13:
        return t.child !== e && e !== null ? fn("Suspense Fallback") : fn("Suspense");
      case 19:
        return fn("SuspenseList");
      case 0:
      case 15:
        return Uc(t.type, !1);
      case 11:
        return Uc(t.type.render, !1);
      case 1:
        return Uc(t.type, !0);
      case 31:
        return fn("Activity");
      case 30:
        return fn("ViewTransition");
      default:
        return "";
    }
  }
  function a0(t) {
    try {
      var e = "", l = null;
      do
        e += iv(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Hc = Object.prototype.hasOwnProperty, Yc = m.unstable_scheduleCallback, Bc = m.unstable_cancelCallback, fv = m.unstable_shouldYield, cv = m.unstable_requestPaint, Ge = m.unstable_now, rv = m.unstable_getCurrentPriorityLevel, i0 = m.unstable_ImmediatePriority, f0 = m.unstable_UserBlockingPriority, Xi = m.unstable_NormalPriority, sv = m.unstable_LowPriority, c0 = m.unstable_IdlePriority, ov = m.log, hv = m.unstable_setDisableYieldValue, za = null, Xe = null;
  function cn(t) {
    if (typeof ov == "function" && hv(t), Xe && typeof Xe.setStrictMode == "function")
      try {
        Xe.setStrictMode(za, t);
      } catch {
      }
  }
  var we = Math.clz32 ? Math.clz32 : mv, dv = Math.log, _v = Math.LN2;
  function mv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (dv(t) / _v | 0) | 0;
  }
  var wi = 256, Vi = 262144, ji = 4194304;
  function Qn(t) {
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
  function Li(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var u = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var _ = n & 134217727;
    return _ !== 0 ? (n = _ & ~i, n !== 0 ? u = Qn(n) : (o &= _, o !== 0 ? u = Qn(o) : l || (l = _ & ~t, l !== 0 && (u = Qn(l))))) : (_ = n & ~i, _ !== 0 ? u = Qn(_) : o !== 0 ? u = Qn(o) : l || (l = n & ~t, l !== 0 && (u = Qn(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & i) === 0 && (i = u & -u, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function Aa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function r0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - we(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function vv(t, e) {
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
  function s0() {
    var t = ji;
    return ji <<= 1, (ji & 62914560) === 0 && (ji = 4194304), t;
  }
  function qc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ma(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function yv(t, e, l, n, u, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var _ = t.entanglements, T = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var R = 31 - we(l), Y = 1 << R;
      _[R] = 0, T[R] = -1;
      var z = M[R];
      if (z !== null)
        for (M[R] = null, R = 0; R < z.length; R++) {
          var N = z[R];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~Y;
    }
    n !== 0 && o0(t, n, 0), i !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function o0(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - we(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function h0(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - we(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function d0(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Gc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Gc(t) {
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
  function Xc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _0() {
    var t = it.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : pm(t.type));
  }
  function m0(t, e) {
    var l = it.p;
    try {
      return it.p = t, e();
    } finally {
      it.p = l;
    }
  }
  var wl = Math.random().toString(36).slice(2), se = "__reactFiber$" + wl, ze = "__reactProps$" + wl, Ou = "__reactContainer$" + wl, v0 = "__reactEvents$" + wl, gv = "__reactListeners$" + wl, Sv = "__reactHandles$" + wl, y0 = "__reactResources$" + wl, Da = "__reactMarker$" + wl, Qi = "__reactLoad$" + wl;
  function Zi(t) {
    delete t[se], delete t[ze], delete t[gv], delete t[Sv];
  }
  function Zn(t) {
    var e;
    if (e = t[se]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ou] || l[se]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = em(t); t !== null; ) {
            if (l = t[se]) return l;
            t = em(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function zu(t) {
    if (t = t[se] || t[Ou]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ca(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Au(t) {
    var e = t[y0];
    return e || (e = t[y0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ee(t) {
    t[Da] = !0;
  }
  function g0(t) {
    t[Qi] = void 0;
  }
  var S0 = /* @__PURE__ */ new Set(), T0 = {};
  function Kn(t, e) {
    Mu(t, e), Mu(t + "Capture", e);
  }
  function Mu(t, e) {
    for (T0[t] = e, t = 0; t < e.length; t++)
      S0.add(e[t]);
  }
  var Tv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), p0 = {}, b0 = {};
  function pv(t) {
    return Hc.call(b0, t) ? !0 : Hc.call(p0, t) ? !1 : Tv.test(t) ? b0[t] = !0 : (p0[t] = !0, !1);
  }
  var Ot = !1;
  function E0() {
    var t = Ot;
    return Ot = !1, t;
  }
  function Ki(t, e, l) {
    if (pv(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var n = e.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function Ji(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function Vl(t, e, l, n) {
    if (n === null) t.removeAttribute(l);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, n);
    }
  }
  function Ve(t) {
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
  function O0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function bv(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var u = n.get, i = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(o) {
          l = "" + o, i.call(this, o);
        }
      }), Object.defineProperty(t, e, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function wc(t) {
    if (!t._valueTracker) {
      var e = O0(t) ? "checked" : "value";
      t._valueTracker = bv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function z0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = O0(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var Ev = /[\n"\\]/g;
  function nl(t) {
    return t.replace(
      Ev,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Vc(t, e, l, n, u, i, o, _) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ve(e)) : t.value !== "" + Ve(e) && (t.value = "" + Ve(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? jc(t, Ve(t.value)) : jc(t, Ve(e)) : l != null ? jc(t, Ve(l)) : n != null && t.removeAttribute("value"), u == null && i != null && (t.defaultChecked = !!i), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? t.name = "" + Ve(_) : t.removeAttribute("name");
  }
  function A0(t, e, l, n, u, i, o, _) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        wc(t);
        return;
      }
      l = l != null ? "" + Ve(l) : "", e = e != null ? "" + Ve(e) : l, _ || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = _ ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), wc(t);
  }
  function jc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Du(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < l.length; u++)
        e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        u = e.hasOwnProperty("$" + t[l].value), t[l].selected !== u && (t[l].selected = u), u && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ve(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function M0(t, e, l) {
    if (e != null && (e = "" + Ve(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ve(l) : "";
  }
  function D0(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (zt(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Ve(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), wc(t);
  }
  function Cu(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ov = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function C0(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Ov.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function N0(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Ot = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (C0(t, u, n), Ot = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && C0(t, i, e[i]);
  }
  function Lc(t) {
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
  var zv = /* @__PURE__ */ new Map([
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
  ]), Av = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fi(t) {
    return Av.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ol() {
  }
  var Qc = null;
  function Zc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Nu = null, Ru = null;
  function R0(t) {
    var e = zu(t);
    if (e && (t = e.stateNode)) {
      var l = t[ze] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Vc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + nl(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var u = n[ze] || null;
                if (!u) throw Error(f(90));
                Vc(
                  n,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && z0(n);
          }
          break t;
        case "textarea":
          M0(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Du(t, !!l.multiple, e, !1);
      }
    }
  }
  var Kc = !1;
  function x0(t, e, l) {
    if (Kc) return t(e, l);
    Kc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Kc = !1, (Nu !== null || Ru !== null) && (kf(), Nu && (e = Nu, t = Ru, Ru = Nu = null, R0(e), t)))
        for (e = 0; e < t.length; e++) R0(t[e]);
    }
  }
  function Na(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[ze] || null;
    if (n === null) return null;
    l = n[e];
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
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        f(231, e, typeof l)
      );
    return l;
  }
  var jl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Jc = !1;
  if (jl)
    try {
      var Ra = {};
      Object.defineProperty(Ra, "passive", {
        get: function() {
          Jc = !0;
        }
      }), window.addEventListener("test", Ra, Ra), window.removeEventListener("test", Ra, Ra);
    } catch {
      Jc = !1;
    }
  var rn = null, Fc = null, ki = null;
  function U0() {
    if (ki) return ki;
    var t, e = Fc, l = e.length, n, u = "value" in rn ? rn.value : rn.textContent, i = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === u[i - n]; n++) ;
    return ki = u.slice(t, 1 < n ? 1 - n : void 0);
  }
  function Wi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function $i() {
    return !0;
  }
  function H0() {
    return !1;
  }
  function pe(t) {
    function e(l, n, u, i, o) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var _ in t)
        t.hasOwnProperty(_) && (l = t[_], this[_] = l ? l(i) : i[_]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $i : H0, this.isPropagationStopped = H0, this;
    }
    return B(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = $i);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = $i);
      },
      persist: function() {
      },
      isPersistent: $i
    }), e;
  }
  var sn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ii = pe(sn), xa = B({}, sn, { view: 0, detail: 0 }), Mv = pe(xa), kc, Wc, Ua, Pi = B({}, xa, {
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
    getModifierState: Ic,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ua && (Ua && t.type === "mousemove" ? (kc = t.screenX - Ua.screenX, Wc = t.screenY - Ua.screenY) : Wc = kc = 0, Ua = t), kc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Wc;
    }
  }), Y0 = pe(Pi), Dv = B({}, Pi, { dataTransfer: 0 }), Cv = pe(Dv), Nv = B({}, xa, { relatedTarget: 0 }), $c = pe(Nv), Rv = B({}, sn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), xv = pe(Rv), Uv = B({}, sn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Hv = pe(Uv), Yv = B({}, sn, { data: 0 }), B0 = pe(Yv), Bv = {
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
  }, qv = {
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
  }, Gv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Xv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Gv[t]) ? !!e[t] : !1;
  }
  function Ic() {
    return Xv;
  }
  var wv = B({}, xa, {
    key: function(t) {
      if (t.key) {
        var e = Bv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? qv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ic,
    charCode: function(t) {
      return t.type === "keypress" ? Wi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Wi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Vv = pe(wv), jv = B({}, Pi, {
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
  }), q0 = pe(jv), Lv = B({}, sn, { submitter: 0 }), Qv = pe(Lv), Zv = B({}, xa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ic
  }), Kv = pe(Zv), Jv = B({}, sn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fv = pe(Jv), kv = B({}, Pi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wv = pe(kv), $v = B({}, sn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Iv = pe($v), Pv = [9, 13, 27, 32], Pc = jl && "CompositionEvent" in window, Ha = null;
  jl && "documentMode" in document && (Ha = document.documentMode);
  var ty = jl && "TextEvent" in window && !Ha, G0 = jl && (!Pc || Ha && 8 < Ha && 11 >= Ha), X0 = " ", w0 = !1;
  function V0(t, e) {
    switch (t) {
      case "keyup":
        return Pv.indexOf(e.keyCode) !== -1;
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
  function j0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var xu = !1;
  function ey(t, e) {
    switch (t) {
      case "compositionend":
        return j0(e);
      case "keypress":
        return e.which !== 32 ? null : (w0 = !0, X0);
      case "textInput":
        return t = e.data, t === X0 && w0 ? null : t;
      default:
        return null;
    }
  }
  function ly(t, e) {
    if (xu)
      return t === "compositionend" || !Pc && V0(t, e) ? (t = U0(), ki = Fc = rn = null, xu = !1, t) : null;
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
        return G0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var ny = {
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
  function L0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!ny[t.type] : e === "textarea";
  }
  function Q0(t, e, l, n) {
    Nu ? Ru ? Ru.push(n) : Ru = [n] : Nu = n, e = ec(e, "onChange"), 0 < e.length && (l = new Ii(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Ya = null, Ba = null;
  function uy(t) {
    R_(t, 0);
  }
  function tf(t) {
    var e = Ca(t);
    if (z0(e)) return t;
  }
  function Z0(t, e) {
    if (t === "change") return e;
  }
  var K0 = !1;
  if (jl) {
    var tr;
    if (jl) {
      var er = "oninput" in document;
      if (!er) {
        var J0 = document.createElement("div");
        J0.setAttribute("oninput", "return;"), er = typeof J0.oninput == "function";
      }
      tr = er;
    } else tr = !1;
    K0 = tr && (!document.documentMode || 9 < document.documentMode);
  }
  function F0() {
    Ya && (Ya.detachEvent("onpropertychange", k0), Ba = Ya = null);
  }
  function k0(t) {
    if (t.propertyName === "value" && tf(Ba)) {
      var e = [];
      Q0(
        e,
        Ba,
        t,
        Zc(t)
      ), x0(uy, e);
    }
  }
  function ay(t, e, l) {
    t === "focusin" ? (F0(), Ya = e, Ba = l, Ya.attachEvent("onpropertychange", k0)) : t === "focusout" && F0();
  }
  function iy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tf(Ba);
  }
  function fy(t, e) {
    if (t === "click") return tf(e);
  }
  function cy(t, e) {
    if (t === "input" || t === "change")
      return tf(e);
  }
  function ry(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var je = typeof Object.is == "function" ? Object.is : ry;
  function qa(t, e) {
    if (je(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!Hc.call(e, u) || !je(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function lr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function W0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function $0(t, e) {
    var l = W0(t);
    t = 0;
    for (var n; l; ) {
      if (l.nodeType === 3) {
        if (n = t + l.textContent.length, t <= e && n >= e)
          return { node: l, offset: e - t };
        t = n;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = W0(l);
    }
  }
  function I0(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? I0(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function P0(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = lr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = lr(t.document);
    }
    return e;
  }
  function nr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var sy = jl && "documentMode" in document && 11 >= document.documentMode, Uu = null, ur = null, Ga = null, ar = !1;
  function th(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ar || Uu == null || Uu !== lr(n) || (n = Uu, "selectionStart" in n && nr(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Ga && qa(Ga, n) || (Ga = n, n = ec(ur, "onSelect"), 0 < n.length && (e = new Ii(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Uu)));
  }
  function Jn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Hu = {
    animationend: Jn("Animation", "AnimationEnd"),
    animationiteration: Jn("Animation", "AnimationIteration"),
    animationstart: Jn("Animation", "AnimationStart"),
    transitionrun: Jn("Transition", "TransitionRun"),
    transitionstart: Jn("Transition", "TransitionStart"),
    transitioncancel: Jn("Transition", "TransitionCancel"),
    transitionend: Jn("Transition", "TransitionEnd")
  }, ir = {}, eh = {};
  jl && (eh = document.createElement("div").style, "AnimationEvent" in window || (delete Hu.animationend.animation, delete Hu.animationiteration.animation, delete Hu.animationstart.animation), "TransitionEvent" in window || delete Hu.transitionend.transition);
  function Fn(t) {
    if (ir[t]) return ir[t];
    if (!Hu[t]) return t;
    var e = Hu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in eh)
        return ir[t] = e[l];
    return t;
  }
  var lh = Fn("animationend"), nh = Fn("animationiteration"), uh = Fn("animationstart"), oy = Fn("transitionrun"), hy = Fn("transitionstart"), dy = Fn("transitioncancel"), ah = Fn("transitionend"), ih = /* @__PURE__ */ new Map(), fr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  fr.push("scrollEnd");
  function ml(t, e) {
    ih.set(t, e), Kn(e, [t]);
  }
  var _y = 0;
  function Ll(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Sl.identifierPrefix;
    var l = _y++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function fh(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = ta;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = t[l[n]];
        if (u != null) {
          if (u === "none") return "none";
          e = e == null ? u : e + (" " + u);
        }
      }
    return e ?? t.default;
  }
  function Ql(t, e) {
    return t = fh(t), e = fh(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ef = typeof reportError == "function" ? reportError : function(t) {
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
  }, ul = [], Yu = 0, cr = 0;
  function lf() {
    for (var t = Yu, e = cr = Yu = 0; e < t; ) {
      var l = ul[e];
      ul[e++] = null;
      var n = ul[e];
      ul[e++] = null;
      var u = ul[e];
      ul[e++] = null;
      var i = ul[e];
      if (ul[e++] = null, n !== null && u !== null) {
        var o = n.pending;
        o === null ? u.next = u : (u.next = o.next, o.next = u), n.pending = u;
      }
      i !== 0 && ch(l, u, i);
    }
  }
  function nf(t, e, l, n) {
    ul[Yu++] = t, ul[Yu++] = e, ul[Yu++] = l, ul[Yu++] = n, cr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function rr(t, e, l, n) {
    return nf(t, e, l, n), uf(t);
  }
  function kn(t, e) {
    return nf(t, null, null, e), uf(t);
  }
  function ch(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (u = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, u && e !== null && (u = 31 - we(l), t = i.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function uf(t) {
    if (50 < ii)
      throw ii = 0, Ff = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Bu = {};
  function my(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ae(t, e, l, n) {
    return new my(t, e, l, n);
  }
  function sr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Zl(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ae(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function rh(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function af(t, e, l, n, u, i) {
    var o = 0;
    if (n = t, typeof n == "function") sr(n) && (o = 1);
    else if (typeof n == "string")
      o = Lg(
        t,
        l,
        El.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case fe:
          return t = Ae(31, l, e, u), t.elementType = fe, t.lanes = i, t;
        case at:
          return Wn(l.children, u, i, e);
        case ct:
          o = 8, u |= 24;
          break;
        case rt:
          return t = Ae(12, l, e, u | 2), t.elementType = rt, t.lanes = i, t;
        case F:
          return t = Ae(13, l, e, u), t.elementType = F, t.lanes = i, t;
        case K:
          return t = Ae(19, l, e, u), t.elementType = K, t.lanes = i, t;
        case ce:
        case O:
          return t = u | 32, t = Ae(30, l, e, t), t.elementType = O, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case nt:
                o = 10;
                break t;
              case dt:
                o = 9;
                break t;
              case w:
                o = 11;
                break t;
              case Tt:
                o = 14;
                break t;
              case vt:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Ae(o, l, e, u), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function Wn(t, e, l, n) {
    return t = Ae(7, t, n, e), t.lanes = l, t;
  }
  function or(t, e, l) {
    return t = Ae(6, t, null, e), t.lanes = l, t;
  }
  function sh(t) {
    var e = Ae(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function hr(t, e, l) {
    return e = Ae(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var oh = /* @__PURE__ */ new WeakMap();
  function al(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = oh.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: a0(e)
      }, oh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: a0(e)
    };
  }
  var qu = [], Gu = 0, ff = null, Xa = 0, il = [], fl = 0, on = null, zl = 1, Al = "";
  function Kl(t, e) {
    qu[Gu++] = Xa, qu[Gu++] = ff, ff = t, Xa = e;
  }
  function hh(t, e, l) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = on, on = t;
    var n = zl;
    t = Al;
    var u = 32 - we(n) - 1;
    n &= ~(1 << u), l += 1;
    var i = 32 - we(e) + u;
    if (30 < i) {
      var o = u - u % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, u -= o, zl = 1 << 32 - we(e) + u | l << u | n, Al = i + t;
    } else
      zl = 1 << i | l << u | n, Al = t;
  }
  function cf(t) {
    t.return !== null && (Kl(t, 1), hh(t, 1, 0));
  }
  function dr(t) {
    for (; t === ff; )
      ff = qu[--Gu], qu[Gu] = null, Xa = qu[--Gu], qu[Gu] = null;
    for (; t === on; )
      on = il[--fl], il[fl] = null, Al = il[--fl], il[fl] = null, zl = il[--fl], il[fl] = null;
  }
  function dh(t, e) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = on, zl = e.id, Al = e.overflow, on = t;
  }
  var le = null, Bt = null, ht = !1, hn = null, cl = !1, _r = Error(f(519));
  function dn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wa(al(e, t)), _r;
  }
  function _h(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[se] = t, e[ze] = n, l) {
      case "dialog":
        mt("cancel", e), mt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        mt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ci.length; l++)
          mt(ci[l], e);
        break;
      case "source":
        mt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        mt("error", e), mt("load", e);
        break;
      case "details":
        mt("toggle", e);
        break;
      case "input":
        mt("invalid", e), A0(
          e,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        mt("invalid", e);
        break;
      case "textarea":
        mt("invalid", e), D0(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || Y_(e.textContent, l) ? (n.popover != null && (mt("beforetoggle", e), mt("toggle", e)), n.onScroll != null && mt("scroll", e), n.onScrollEnd != null && mt("scrollend", e), n.onClick != null && (e.onclick = Ol), e = !0) : e = !1, e || dn(t, !0);
  }
  function rf(t) {
    for (le = t.return; le; )
      switch (le.tag) {
        case 5:
        case 31:
        case 13:
          cl = !1;
          return;
        case 27:
        case 3:
          cl = !0;
          return;
        default:
          le = le.return;
      }
  }
  function Xu(t) {
    if (t !== le) return !1;
    if (!ht) return rf(t), ht = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Qs(t.type, t.memoizedProps)), l = !l), l && Bt && dn(t), rf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Bt = tm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Bt = tm(t);
    } else
      e === 27 ? (e = Bt, Cn(t.type) ? (t = Ps, Ps = null, Bt = t) : Bt = e) : Bt = le ? sl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function $n() {
    Bt = le = null, ht = !1;
  }
  function mr() {
    var t = hn;
    return t !== null && (Ce === null ? Ce = t : Ce.push.apply(
      Ce,
      t
    ), hn = null), t;
  }
  function wa(t) {
    hn === null ? hn = [t] : hn.push(t);
  }
  var vr = bl(null), In = null, Jl = null;
  function _n(t, e, l) {
    Yt(vr, e._currentValue), e._currentValue = l;
  }
  function Fl(t) {
    t._currentValue = vr.current, re(vr);
  }
  function sf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function yr(t, e, l, n) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var i = u.dependencies;
      if (i !== null) {
        var o = u.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var _ = i;
          i = u;
          for (var T = 0; T < e.length; T++)
            if (_.context === e[T]) {
              i.lanes |= l, _ = i.alternate, _ !== null && (_.lanes |= l), sf(
                i.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          i = _.next;
        }
      } else if (u.tag === 18) {
        if (o = u.return, o === null) throw Error(f(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), sf(o, l, t), o = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, o = u.alternate, o !== null && (o.lanes |= l), sf(
          u.return,
          l,
          t
        ), o = u.child, o = o !== null ? o.sibling : null) : o = u.child;
      if (o !== null) o.return = u;
      else
        for (o = u; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (u = o.sibling, u !== null) {
            u.return = o.return, o = u;
            break;
          }
          o = o.return;
        }
      u = o;
    }
  }
  function Pn(t, e, l, n) {
    t = null;
    for (var u = e, i = !1; u !== null; ) {
      if (!i) {
        if ((u.flags & 524288) !== 0) i = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var o = u.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var _ = u.type;
          je(u.pendingProps.value, o.value) || (t !== null ? t.push(_) : t = [_]);
        }
      } else if (u === Bi.current) {
        if (o = u.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(sa) : t = [sa]);
      }
      u = u.return;
    }
    return t !== null && yr(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function of(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!je(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function tu(t) {
    In = t, Jl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function oe(t) {
    return mh(In, t);
  }
  function hf(t, e) {
    return In === null && tu(t), mh(t, e);
  }
  function mh(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Jl === null) {
      if (t === null) throw Error(f(308));
      Jl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Jl = Jl.next = e;
    return l;
  }
  var vy = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, yy = m.unstable_scheduleCallback, gy = m.unstable_NormalPriority, kt = {
    $$typeof: nt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function gr() {
    return {
      controller: new vy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Va(t) {
    t.refCount--, t.refCount === 0 && yy(gy, function() {
      t.controller.abort();
    });
  }
  function vh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var ja = null;
  function Sy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var La = null, Sr = 0, eu = 0, wu = null;
  function Ty(t, e) {
    if (La === null) {
      var l = La = [];
      Sr = 0, eu = Ys(), wu = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Sr++, e.then(yh, yh), e;
  }
  function yh() {
    if (--Sr === 0 && (ja = null, La !== null)) {
      wu !== null && (wu.status = "fulfilled");
      var t = La;
      La = null, eu = 0, wu = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function py(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var u = 0; u < l.length; u++) (0, l[u])(e);
      },
      function(u) {
        for (n.status = "rejected", n.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), n;
  }
  var gh = P.S;
  P.S = function(t, e) {
    if (s_ = Ge(), typeof e == "object" && e !== null && typeof e.then == "function" && Ty(t, e), ja !== null)
      for (var l = ua; l !== null; )
        vh(l, ja), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = ua; n !== null; )
        vh(n, l), n = n.next;
      if (eu !== 0) {
        n = ja, n === null && (n = ja = []);
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    gh !== null && gh(t, e);
  };
  var lu = bl(null);
  function Tr() {
    var t = lu.current;
    return t !== null ? t : Ut.pooledCache;
  }
  function df(t, e) {
    e === null ? Yt(lu, lu.current) : Yt(lu, e.pool);
  }
  function Sh() {
    var t = Tr();
    return t === null ? null : { parent: kt._currentValue, pool: t };
  }
  var Vu = Error(f(460)), pr = Error(f(474)), _f = Error(f(542)), mf = { then: function() {
  } };
  function Th(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ph(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Ol, Ol), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Eh(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Ol, Ol);
        else {
          if (t = Ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var u = e;
                u.status = "fulfilled", u.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var u = e;
                u.status = "rejected", u.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Eh(t), t;
        }
        throw uu = e, Vu;
    }
  }
  function nu(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (uu = l, Vu) : l;
    }
  }
  var uu = null;
  function bh() {
    if (uu === null) throw Error(f(459));
    var t = uu;
    return uu = null, t;
  }
  function Eh(t) {
    if (t === Vu || t === _f)
      throw Error(f(483));
  }
  var ju = null, Qa = 0;
  function vf(t) {
    var e = Qa;
    return Qa += 1, ju === null && (ju = []), ph(ju, t, e);
  }
  function mn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function yf(t, e) {
    throw e.$$typeof === j ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Oh(t) {
    function e(A, E) {
      if (t) {
        var C = A.deletions;
        C === null ? (A.deletions = [E], A.flags |= 16) : C.push(E);
      }
    }
    function l(A, E) {
      if (!t) return null;
      for (; E !== null; )
        e(A, E), E = E.sibling;
      return null;
    }
    function n(A) {
      for (var E = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? E.set(A.index, A) : E.set(A.key, A), A = A.sibling;
      return E;
    }
    function u(A, E) {
      return A = Zl(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, C) {
      return A.index = C, t ? (C = A.alternate, C !== null ? (C = C.index, C < E ? (A.flags |= 2, E) : C) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function _(A, E, C, H) {
      return E === null || E.tag !== 6 ? (E = or(C, A.mode, H), E.return = A, E) : (E = u(E, C), E.return = A, E);
    }
    function T(A, E, C, H) {
      var W = C.type;
      return W === at ? (A = R(
        A,
        E,
        C.props.children,
        H,
        C.key
      ), mn(A, C), A) : E !== null && (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === vt && nu(W) === E.type) ? (E = u(E, C.props), mn(E, C), E.return = A, E) : (E = af(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        H
      ), mn(E, C), E.return = A, E);
    }
    function M(A, E, C, H) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== C.containerInfo || E.stateNode.implementation !== C.implementation ? (E = hr(C, A.mode, H), E.return = A, E) : (E = u(E, C.children || []), E.return = A, E);
    }
    function R(A, E, C, H, W) {
      return E === null || E.tag !== 7 ? (E = Wn(
        C,
        A.mode,
        H,
        W
      ), E.return = A, E) : (E = u(E, C), E.return = A, E);
    }
    function Y(A, E, C) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = or(
          "" + E,
          A.mode,
          C
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Z:
            return C = af(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              C
            ), mn(C, E), C.return = A, C;
          case I:
            return E = hr(
              E,
              A.mode,
              C
            ), E.return = A, E;
          case vt:
            return E = nu(E), Y(A, E, C);
        }
        if (zt(E) || lt(E))
          return E = Wn(
            E,
            A.mode,
            C,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return Y(A, vf(E), C);
        if (E.$$typeof === nt)
          return Y(
            A,
            hf(A, E),
            C
          );
        yf(A, E);
      }
      return null;
    }
    function z(A, E, C, H) {
      var W = E !== null ? E.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return W !== null ? null : _(A, E, "" + C, H);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            return C.key === W ? T(A, E, C, H) : null;
          case I:
            return C.key === W ? M(A, E, C, H) : null;
          case vt:
            return C = nu(C), z(A, E, C, H);
        }
        if (zt(C) || lt(C))
          return W !== null ? null : R(A, E, C, H, null);
        if (typeof C.then == "function")
          return z(
            A,
            E,
            vf(C),
            H
          );
        if (C.$$typeof === nt)
          return z(
            A,
            E,
            hf(A, C),
            H
          );
        yf(A, C);
      }
      return null;
    }
    function N(A, E, C, H, W) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(C) || null, _(E, A, "" + H, W);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Z:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, T(E, A, H, W);
          case I:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, M(E, A, H, W);
          case vt:
            return H = nu(H), N(
              A,
              E,
              C,
              H,
              W
            );
        }
        if (zt(H) || lt(H))
          return A = A.get(C) || null, R(E, A, H, W, null);
        if (typeof H.then == "function")
          return N(
            A,
            E,
            C,
            vf(H),
            W
          );
        if (H.$$typeof === nt)
          return N(
            A,
            E,
            C,
            hf(E, H),
            W
          );
        yf(E, H);
      }
      return null;
    }
    function J(A, E, C, H) {
      for (var W = null, gt = null, tt = E, ut = E = 0, It = null; tt !== null && ut < C.length; ut++) {
        tt.index > ut ? (It = tt, tt = null) : It = tt.sibling;
        var pt = z(
          A,
          tt,
          C[ut],
          H
        );
        if (pt === null) {
          tt === null && (tt = It);
          break;
        }
        t && tt && pt.alternate === null && e(A, tt), E = i(pt, E, ut), gt === null ? W = pt : gt.sibling = pt, gt = pt, tt = It;
      }
      if (ut === C.length)
        return l(A, tt), ht && Kl(A, ut), W;
      if (tt === null) {
        for (; ut < C.length; ut++)
          tt = Y(A, C[ut], H), tt !== null && (E = i(
            tt,
            E,
            ut
          ), gt === null ? W = tt : gt.sibling = tt, gt = tt);
        return ht && Kl(A, ut), W;
      }
      for (tt = n(tt); ut < C.length; ut++)
        It = N(
          tt,
          A,
          ut,
          C[ut],
          H
        ), It !== null && (t && (pt = It.alternate, pt !== null && tt.delete(pt.key === null ? ut : pt.key)), E = i(
          It,
          E,
          ut
        ), gt === null ? W = It : gt.sibling = It, gt = It);
      return t && tt.forEach(function(Hn) {
        return e(A, Hn);
      }), ht && Kl(A, ut), W;
    }
    function $(A, E, C, H) {
      if (C == null) throw Error(f(151));
      for (var W = null, gt = null, tt = E, ut = E = 0, It = null, pt = C.next(); tt !== null && !pt.done; ut++, pt = C.next()) {
        tt.index > ut ? (It = tt, tt = null) : It = tt.sibling;
        var Hn = z(A, tt, pt.value, H);
        if (Hn === null) {
          tt === null && (tt = It);
          break;
        }
        t && tt && Hn.alternate === null && e(A, tt), E = i(Hn, E, ut), gt === null ? W = Hn : gt.sibling = Hn, gt = Hn, tt = It;
      }
      if (pt.done)
        return l(A, tt), ht && Kl(A, ut), W;
      if (tt === null) {
        for (; !pt.done; ut++, pt = C.next())
          pt = Y(A, pt.value, H), pt !== null && (E = i(pt, E, ut), gt === null ? W = pt : gt.sibling = pt, gt = pt);
        return ht && Kl(A, ut), W;
      }
      for (tt = n(tt); !pt.done; ut++, pt = C.next())
        pt = N(tt, A, ut, pt.value, H), pt !== null && (t && (It = pt.alternate, It !== null && tt.delete(
          It.key === null ? ut : It.key
        )), E = i(pt, E, ut), gt === null ? W = pt : gt.sibling = pt, gt = pt);
      return t && tt.forEach(function(e2) {
        return e(A, e2);
      }), ht && Kl(A, ut), W;
    }
    function ot(A, E, C, H) {
      if (typeof C == "object" && C !== null && C.type === at && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            t: {
              for (var W = C.key; E !== null; ) {
                if (E.key === W) {
                  if (W = C.type, W === at) {
                    if (E.tag === 7) {
                      l(
                        A,
                        E.sibling
                      ), H = u(
                        E,
                        C.props.children
                      ), mn(H, C), H.return = A, A = H;
                      break t;
                    }
                  } else if (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === vt && nu(W) === E.type) {
                    l(
                      A,
                      E.sibling
                    ), H = u(E, C.props), mn(H, C), H.return = A, A = H;
                    break t;
                  }
                  l(A, E);
                  break;
                } else e(A, E);
                E = E.sibling;
              }
              C.type === at ? (H = Wn(
                C.props.children,
                A.mode,
                H,
                C.key
              ), mn(H, C), H.return = A, A = H) : (H = af(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                H
              ), mn(H, C), H.return = A, A = H);
            }
            return o(A);
          case I:
            t: {
              for (W = C.key; E !== null; ) {
                if (E.key === W)
                  if (E.tag === 4 && E.stateNode.containerInfo === C.containerInfo && E.stateNode.implementation === C.implementation) {
                    l(
                      A,
                      E.sibling
                    ), H = u(E, C.children || []), H.return = A, A = H;
                    break t;
                  } else {
                    l(A, E);
                    break;
                  }
                else e(A, E);
                E = E.sibling;
              }
              H = hr(C, A.mode, H), H.return = A, A = H;
            }
            return o(A);
          case vt:
            return C = nu(C), ot(
              A,
              E,
              C,
              H
            );
        }
        if (zt(C))
          return J(
            A,
            E,
            C,
            H
          );
        if (lt(C)) {
          if (W = lt(C), typeof W != "function") throw Error(f(150));
          return C = W.call(C), $(
            A,
            E,
            C,
            H
          );
        }
        if (typeof C.then == "function")
          return ot(
            A,
            E,
            vf(C),
            H
          );
        if (C.$$typeof === nt)
          return ot(
            A,
            E,
            hf(A, C),
            H
          );
        yf(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, E !== null && E.tag === 6 ? (l(A, E.sibling), H = u(E, C), H.return = A, A = H) : (l(A, E), H = or(C, A.mode, H), H.return = A, A = H), o(A)) : l(A, E);
    }
    return function(A, E, C, H) {
      try {
        Qa = 0;
        var W = ot(
          A,
          E,
          C,
          H
        );
        return ju = null, W;
      } catch (tt) {
        if (tt === Vu || tt === _f) throw tt;
        var gt = Ae(29, tt, null, A.mode);
        return gt.lanes = H, gt.return = A, gt;
      } finally {
      }
    };
  }
  var au = Oh(!0), zh = Oh(!1), vn = !1;
  function br(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Er(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function yn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function gn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (At & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = uf(t), ch(t, null, l), e;
    }
    return nf(t, n, e, l), uf(t);
  }
  function Za(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, h0(t, l);
    }
  }
  function Or(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var u = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? u = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? u = i = e : i = i.next = e;
      } else u = i = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var zr = !1;
  function Ka() {
    if (zr) {
      var t = wu;
      if (t !== null) throw t;
    }
  }
  function Ja(t, e, l, n) {
    zr = !1;
    var u = t.updateQueue;
    vn = !1;
    var i = u.firstBaseUpdate, o = u.lastBaseUpdate, _ = u.shared.pending;
    if (_ !== null) {
      u.shared.pending = null;
      var T = _, M = T.next;
      T.next = null, o === null ? i = M : o.next = M, o = T;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, _ = R.lastBaseUpdate, _ !== o && (_ === null ? R.firstBaseUpdate = M : _.next = M, R.lastBaseUpdate = T));
    }
    if (i !== null) {
      var Y = u.baseState;
      o = 0, R = M = T = null, _ = i;
      do {
        var z = _.lane & -536870913, N = z !== _.lane;
        if (N ? (yt & z) === z : (n & z) === z) {
          z !== 0 && z === eu && (zr = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          t: {
            var J = t, $ = _;
            z = e;
            var ot = l;
            switch ($.tag) {
              case 1:
                if (J = $.payload, typeof J == "function") {
                  Y = J.call(ot, Y, z);
                  break t;
                }
                Y = J;
                break t;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = $.payload, z = typeof J == "function" ? J.call(ot, Y, z) : J, z == null) break t;
                Y = B({}, Y, z);
                break t;
              case 2:
                vn = !0;
            }
          }
          z = _.callback, z !== null && (t.flags |= 64, N && (t.flags |= 8192), N = u.callbacks, N === null ? u.callbacks = [z] : N.push(z));
        } else
          N = {
            lane: z,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, R === null ? (M = R = N, T = Y) : R = R.next = N, o |= z;
        if (_ = _.next, _ === null) {
          if (_ = u.shared.pending, _ === null)
            break;
          N = _, _ = N.next, N.next = null, u.lastBaseUpdate = N, u.shared.pending = null;
        }
      } while (!0);
      R === null && (T = Y), u.baseState = T, u.firstBaseUpdate = M, u.lastBaseUpdate = R, i === null && (u.shared.lanes = 0), zn |= o, t.lanes = o, t.memoizedState = Y;
    }
  }
  function Ah(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Mh(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Ah(l[t], e);
  }
  var Sn = bl(null), gf = bl(0);
  function Dh(t, e) {
    t = Pl, Yt(gf, t), Yt(Sn, e), Pl = t | e.baseLanes;
  }
  function Ar() {
    Yt(gf, Pl), Yt(Sn, Sn.current);
  }
  function Mr() {
    Pl = gf.current, re(Sn), re(gf);
  }
  var he = bl(null), ge = null;
  function Tn(t) {
    var e = t.alternate;
    Yt(de, de.current & 1), Yt(he, t), ge === null && (e === null || Sn.current !== null || e.memoizedState !== null) && (ge = t);
  }
  function Dr(t) {
    Yt(de, de.current), Yt(he, t), ge === null && (ge = t);
  }
  function Ch(t) {
    t.tag === 22 ? (Yt(de, de.current), Yt(he, t), ge === null && (ge = t)) : pn();
  }
  function pn() {
    Yt(de, de.current), Yt(he, he.current);
  }
  function Le(t) {
    re(he), ge === t && (ge = null), re(de);
  }
  var de = bl(0);
  function Fa(t, e) {
    Yt(he, he.current), Yt(de, e);
  }
  function Cr(t) {
    re(de), re(he), ge === t && (ge = null);
  }
  function Sf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || $s(l) || Is(l)))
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
  var kl = 0, st = null, Rt = null, Wt = null, Tf = !1, Lu = !1, iu = !1, pf = 0, ka = 0, Qu = null, by = 0;
  function Qt() {
    throw Error(f(321));
  }
  function Nr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!je(t[l], e[l])) return !1;
    return !0;
  }
  function Rr(t, e, l, n, u, i) {
    return kl = i, st = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? hd : dd, iu = !1, i = l(n, u), iu = !1, Lu && (i = Rh(
      e,
      l,
      n,
      u
    )), Nh(t), i;
  }
  function Nh(t) {
    P.H = Df;
    var e = Rt !== null && Rt.next !== null;
    if (kl = 0, Wt = Rt = st = null, Tf = !1, ka = 0, Qu = null, e) throw Error(f(300));
    t === null || $t || (t = t.dependencies, t !== null && of(t) && ($t = !0));
  }
  function Rh(t, e, l, n) {
    st = t;
    var u = 0;
    do {
      if (Lu && (Qu = null), ka = 0, Lu = !1, 25 <= u) throw Error(f(301));
      if (u += 1, Wt = Rt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = Ny, i = e(l, n);
    } while (Lu);
    return i;
  }
  function Ey() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Wa(e) : e, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (st.flags |= 1024), e;
  }
  function xr() {
    var t = pf !== 0;
    return pf = 0, t;
  }
  function Ur(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Hr(t) {
    if (Tf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Tf = !1;
    }
    kl = 0, Wt = Rt = st = null, Lu = !1, ka = pf = 0, Qu = null;
  }
  function be() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Wt === null ? st.memoizedState = Wt = t : Wt = Wt.next = t, Wt;
  }
  function Jt() {
    if (Rt === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var e = Wt === null ? st.memoizedState : Wt.next;
    if (e !== null)
      Wt = e, Rt = t;
    else {
      if (t === null)
        throw st.alternate === null ? Error(f(467)) : Error(f(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, Wt === null ? st.memoizedState = Wt = t : Wt = Wt.next = t;
    }
    return Wt;
  }
  function bf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wa(t) {
    var e = ka;
    return ka += 1, Qu === null && (Qu = []), t = ph(Qu, t, e), e = st, (Wt === null ? e.memoizedState : Wt.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? hd : dd), t;
  }
  function Ef(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Wa(t);
      if (t.$$typeof === V) return;
      if (t.$$typeof === nt) return oe(t);
    }
    throw Error(f(438, String(t)));
  }
  function Yr(t) {
    var e = null, l = st.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = st.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bf(), st.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = pl;
    return e.index++, l;
  }
  function Wl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Of(t) {
    var e = Jt();
    return Br(e, Rt, t);
  }
  function Br(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = l;
    var u = t.baseQueue, i = n.pending;
    if (i !== null) {
      if (u !== null) {
        var o = u.next;
        u.next = i.next, i.next = o;
      }
      e.baseQueue = u = i, n.pending = null;
    }
    if (i = t.baseState, u === null) t.memoizedState = i;
    else {
      e = u.next;
      var _ = o = null, T = null, M = e, R = !1;
      do {
        var Y = M.lane & -536870913;
        if (Y !== M.lane ? (yt & Y) === Y : (kl & Y) === Y) {
          var z = M.revertLane;
          if (z === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), Y === eu && (R = !0);
          else if ((kl & z) === z) {
            M = M.next, z === eu && (R = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, T === null ? (_ = T = Y, o = i) : T = T.next = Y, st.lanes |= z, zn |= z;
          Y = M.action, iu && l(i, Y), i = M.hasEagerState ? M.eagerState : l(i, Y);
        } else
          z = {
            lane: Y,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, T === null ? (_ = T = z, o = i) : T = T.next = z, st.lanes |= Y, zn |= Y;
        M = M.next;
      } while (M !== null && M !== e);
      if (T === null ? o = i : T.next = _, !je(i, t.memoizedState) && ($t = !0, R && (l = wu, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = T, n.lastRenderedState = i;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function qr(t) {
    var e = Jt(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, i = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var o = u = u.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== u);
      je(i, e.memoizedState) || ($t = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function xh(t, e, l) {
    var n = st, u = Jt(), i = ht;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !je(
      (Rt || u).memoizedState,
      l
    );
    if (o && (u.memoizedState = l, $t = !0), u = u.queue, wr(Yh.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || o || Wt !== null && (Wt.memoizedState.tag & 1) !== 0, Zu(
      t ? 9 : 8,
      { destroy: void 0 },
      Hh.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Ut === null) throw Error(f(349));
      i || (kl & 127) !== 0 || Uh(n, e, l);
    }
    return l;
  }
  function Uh(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = st.updateQueue, e === null ? (e = bf(), st.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Hh(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Bh(e) && qh(t);
  }
  function Yh(t, e, l) {
    return l(function() {
      Bh(e) && qh(t);
    });
  }
  function Bh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !je(t, l);
    } catch {
      return !0;
    }
  }
  function qh(t) {
    var e = kn(t, 2);
    e !== null && Ne(e, t, 2);
  }
  function Gr(t) {
    var e = be();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), iu) {
        cn(!0);
        try {
          l();
        } finally {
          cn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Wl,
      lastRenderedState: t
    }, e;
  }
  function Gh(t, e, l, n) {
    return t.baseState = l, Br(
      t,
      Rt,
      typeof n == "function" ? n : Wl
    );
  }
  function Oy(t, e, l, n, u) {
    if (Mf(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          i.listeners.push(o);
        }
      };
      P.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Xh(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Xh(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var i = P.T, o = {};
      o.types = i !== null ? i.types : null, P.T = o;
      try {
        var _ = l(u, n), T = P.S;
        T !== null && T(o, _), wh(t, e, _);
      } catch (M) {
        Xr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), P.T = i;
      }
    } else
      try {
        i = l(u, n), wh(t, e, i);
      } catch (M) {
        Xr(t, e, M);
      }
  }
  function wh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        Vh(t, e, n);
      },
      function(n) {
        return Xr(t, e, n);
      }
    ) : Vh(t, e, l);
  }
  function Vh(t, e, l) {
    e.status = "fulfilled", e.value = l, jh(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Xh(t, l)));
  }
  function Xr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, jh(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function jh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Lh(t, e) {
    return e;
  }
  function Qh(t, e) {
    if (ht) {
      var l = Ut.formState;
      if (l !== null) {
        t: {
          var n = st;
          if (ht) {
            if (Bt) {
              e: {
                for (var u = Bt, i = cl; u.nodeType !== 8; ) {
                  if (!i) {
                    u = null;
                    break e;
                  }
                  if (u = sl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                i = u.data, u = i === "F!" || i === "F" ? u : null;
              }
              if (u) {
                Bt = sl(
                  u.nextSibling
                ), n = u.data === "F!";
                break t;
              }
            }
            dn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = be(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Lh,
      lastRenderedState: e
    }, l.queue = n, l = rd.bind(
      null,
      st,
      n
    ), n.dispatch = l, n = Gr(!1), i = Zr.bind(
      null,
      st,
      !1,
      n.queue
    ), n = be(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = Oy.bind(
      null,
      st,
      u,
      i,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Zh(t) {
    var e = Jt();
    return Kh(e, Rt, t);
  }
  function Kh(t, e, l) {
    if (e = Br(
      t,
      e,
      Lh
    )[0], t = Of(Wl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Wa(e);
      } catch (o) {
        throw o === Vu ? _f : o;
      }
    else n = e;
    e = Jt();
    var u = e.queue, i = u.dispatch;
    return l !== e.memoizedState && (st.flags |= 2048, Zu(
      9,
      { destroy: void 0 },
      zy.bind(null, u, l),
      null
    )), [n, i, t];
  }
  function zy(t, e) {
    t.action = e;
  }
  function Jh(t) {
    var e = Jt(), l = Rt;
    if (l !== null)
      return Kh(e, l, t);
    Jt(), e = e.memoizedState, l = Jt();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Zu(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = st.updateQueue, e === null && (e = bf(), st.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function Fh() {
    return Jt().memoizedState;
  }
  function zf(t, e, l, n) {
    var u = be();
    st.flags |= t, u.memoizedState = Zu(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Af(t, e, l, n) {
    var u = Jt();
    n = n === void 0 ? null : n;
    var i = u.memoizedState.inst;
    Rt !== null && n !== null && Nr(n, Rt.memoizedState.deps) ? u.memoizedState = Zu(e, i, l, n) : (st.flags |= t, u.memoizedState = Zu(
      1 | e,
      i,
      l,
      n
    ));
  }
  function kh(t, e) {
    zf(8390656, 8, t, e);
  }
  function wr(t, e) {
    Af(2048, 8, t, e);
  }
  function Ay(t) {
    st.flags |= 4;
    var e = st.updateQueue;
    if (e === null)
      e = bf(), st.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Wh(t) {
    var e = Jt().memoizedState;
    return Ay({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function $h(t, e) {
    return Af(4, 2, t, e);
  }
  function Ih(t, e) {
    return Af(4, 4, t, e);
  }
  function Ph(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function td(t, e, l) {
    l = l != null ? l.concat([t]) : null, Af(4, 4, Ph.bind(null, e, t), l);
  }
  function Vr() {
  }
  function ed(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Nr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function ld(t, e) {
    var l = Jt();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Nr(e, n[1]))
      return n[0];
    if (n = t(), iu) {
      cn(!0);
      try {
        t();
      } finally {
        cn(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function jr(t, e, l) {
    return l === void 0 || (kl & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = h_(), st.lanes |= t, zn |= t, l);
  }
  function nd(t, e, l, n) {
    return je(l, e) ? l : Sn.current !== null ? (t = jr(t, l, n), je(t, e) || ($t = !0), t) : (kl & 106) === 0 || (kl & 1073741824) !== 0 && (yt & 261930) === 0 ? ($t = !0, t.memoizedState = l) : (t = h_(), st.lanes |= t, zn |= t, e);
  }
  function ud(t, e, l, n, u) {
    var i = it.p;
    it.p = i !== 0 && 8 > i ? i : 8;
    var o = P.T, _ = {};
    _.types = o !== null ? o.types : null, P.T = _, Zr(t, !1, e, l);
    try {
      var T = u(), M = P.S;
      if (M !== null && M(_, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var R = py(
          T,
          n
        );
        $a(
          t,
          e,
          R,
          Je(t)
        );
      } else
        $a(
          t,
          e,
          n,
          Je(t)
        );
    } catch (Y) {
      $a(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: Y },
        Je()
      );
    } finally {
      it.p = i, o !== null && _.types !== null && (o.types = _.types), P.T = o;
    }
  }
  function My() {
  }
  function Lr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var u = ad(t).queue;
    ud(
      t,
      u,
      e,
      Xl,
      l === null ? My : function() {
        return id(t), l(n);
      }
    );
  }
  function ad(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Xl,
      baseState: Xl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wl,
        lastRenderedState: Xl
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function id(t) {
    var e = ad(t);
    e.next === null && (e = t.alternate.memoizedState), $a(
      t,
      e.next.queue,
      {},
      Je()
    );
  }
  function Qr() {
    return oe(sa);
  }
  function fd() {
    return Jt().memoizedState;
  }
  function cd() {
    return Jt().memoizedState;
  }
  function Dy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Je();
          t = yn(l);
          var n = gn(e, t, l);
          n !== null && (Ne(n, e, l), Za(n, e, l)), e = { cache: gr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Cy(t, e, l) {
    var n = Je();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t) ? sd(e, l) : (l = rr(t, e, l, n), l !== null && (Ne(l, t, n), od(l, e, n)));
  }
  function rd(t, e, l) {
    var n = Je();
    $a(t, e, l, n);
  }
  function $a(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Mf(t)) sd(e, u);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, _ = i(o, l);
          if (u.hasEagerState = !0, u.eagerState = _, je(_, o))
            return nf(t, e, u, 0), Ut === null && lf(), !1;
        } catch {
        } finally {
        }
      if (l = rr(t, e, u, n), l !== null)
        return Ne(l, t, n), od(l, e, n), !0;
    }
    return !1;
  }
  function Zr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Ys(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t)) {
      if (e) throw Error(f(479));
    } else
      e = rr(
        t,
        l,
        n,
        2
      ), e !== null && Ne(e, t, 2);
  }
  function Mf(t) {
    var e = t.alternate;
    return t === st || e !== null && e === st;
  }
  function sd(t, e) {
    Lu = Tf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function od(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, h0(t, l);
    }
  }
  var Df = {
    readContext: oe,
    use: Ef,
    useCallback: Qt,
    useContext: Qt,
    useEffect: Qt,
    useImperativeHandle: Qt,
    useLayoutEffect: Qt,
    useInsertionEffect: Qt,
    useMemo: Qt,
    useReducer: Qt,
    useRef: Qt,
    useState: Qt,
    useDebugValue: Qt,
    useDeferredValue: Qt,
    useTransition: Qt,
    useSyncExternalStore: Qt,
    useId: Qt,
    useHostTransitionStatus: Qt,
    useFormState: Qt,
    useActionState: Qt,
    useOptimistic: Qt,
    useMemoCache: Qt,
    useCacheRefresh: Qt,
    useEffectEvent: Qt
  }, hd = {
    readContext: oe,
    use: Ef,
    useCallback: function(t, e) {
      return be().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: oe,
    useEffect: kh,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, zf(
        4194308,
        4,
        Ph.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return zf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      zf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = be();
      e = e === void 0 ? null : e;
      var n = t();
      if (iu) {
        cn(!0);
        try {
          t();
        } finally {
          cn(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = be();
      if (l !== void 0) {
        var u = l(e);
        if (iu) {
          cn(!0);
          try {
            l(e);
          } finally {
            cn(!1);
          }
        }
      } else u = e;
      return n.memoizedState = n.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, n.queue = t, t = t.dispatch = Cy.bind(
        null,
        st,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = be();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Gr(t);
      var e = t.queue, l = rd.bind(null, st, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = be();
      return jr(l, t, e);
    },
    useTransition: function() {
      var t = Gr(!1);
      return t = ud.bind(
        null,
        st,
        t.queue,
        !0,
        !1
      ), be().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = st, u = be();
      if (ht) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Ut === null)
          throw Error(f(349));
        (yt & 127) !== 0 || Uh(n, e, l);
      }
      u.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return u.queue = i, kh(Yh.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, Zu(
        9,
        { destroy: void 0 },
        Hh.bind(
          null,
          n,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = be(), e = Ut.identifierPrefix;
      if (ht) {
        var l = Al, n = zl;
        l = (n & ~(1 << 32 - we(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = pf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = by++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Qr,
    useFormState: Qh,
    useActionState: Qh,
    useOptimistic: function(t) {
      var e = be();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Zr.bind(
        null,
        st,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Yr,
    useCacheRefresh: function() {
      return be().memoizedState = Dy.bind(
        null,
        st
      );
    },
    useEffectEvent: function(t) {
      var e = be(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((At & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, dd = {
    readContext: oe,
    use: Ef,
    useCallback: ed,
    useContext: oe,
    useEffect: wr,
    useImperativeHandle: td,
    useInsertionEffect: $h,
    useLayoutEffect: Ih,
    useMemo: ld,
    useReducer: Of,
    useRef: Fh,
    useState: function() {
      return Of(Wl);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return nd(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Of(Wl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: xh,
    useId: fd,
    useHostTransitionStatus: Qr,
    useFormState: Zh,
    useActionState: Zh,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Gh(l, Rt, t, e);
    },
    useMemoCache: Yr,
    useCacheRefresh: cd,
    useEffectEvent: Wh
  }, Ny = {
    readContext: oe,
    use: Ef,
    useCallback: ed,
    useContext: oe,
    useEffect: wr,
    useImperativeHandle: td,
    useInsertionEffect: $h,
    useLayoutEffect: Ih,
    useMemo: ld,
    useReducer: qr,
    useRef: Fh,
    useState: function() {
      return qr(Wl);
    },
    useDebugValue: Vr,
    useDeferredValue: function(t, e) {
      var l = Jt();
      return Rt === null ? jr(l, t, e) : nd(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = qr(Wl)[0], e = Jt().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: xh,
    useId: fd,
    useHostTransitionStatus: Qr,
    useFormState: Jh,
    useActionState: Jh,
    useOptimistic: function(t, e) {
      var l = Jt();
      return Rt !== null ? Gh(l, Rt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Yr,
    useCacheRefresh: cd,
    useEffectEvent: Wh
  };
  function Kr(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : B({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Jr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Je(), u = yn(n);
      u.payload = e, l != null && (u.callback = l), e = gn(t, u, n), e !== null && (Ne(e, t, n), Za(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Je(), u = yn(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = gn(t, u, n), e !== null && (Ne(e, t, n), Za(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Je(), n = yn(l);
      n.tag = 2, e != null && (n.callback = e), e = gn(t, n, l), e !== null && (Ne(e, t, l), Za(e, t, l));
    }
  };
  function _d(t, e, l, n, u, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !qa(l, n) || !qa(u, i) : !0;
  }
  function md(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && Jr.enqueueReplaceState(e, e.state, null);
  }
  function fu(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = B({}, l));
      for (var u in t)
        l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function vd(t) {
    ef(t);
  }
  function yd(t) {
    console.error(t);
  }
  function gd(t) {
    ef(t);
  }
  function Cf(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Sd(t, e, l) {
    try {
      var n = t.onCaughtError;
      n(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Fr(t, e, l) {
    return l = yn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Cf(t, e);
    }, l;
  }
  function Td(t) {
    return t = yn(t), t.tag = 3, t;
  }
  function pd(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var i = n.value;
      t.payload = function() {
        return u(i);
      }, t.callback = function() {
        Sd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      Sd(e, l, n), typeof u != "function" && (An === null ? An = /* @__PURE__ */ new Set([this]) : An.add(this));
      var _ = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function Ry(t, e, l, n, u) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && Pn(
        e,
        l,
        u,
        !0
      ), l = he.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ge === null ? Wf() : l.alternate === null && Zt === 0 && (Zt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), xs(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), xs(t, n, u)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return xs(t, n, u), Wf(), !1;
    }
    if (ht)
      return e = he.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== _r && (t = Error(f(422), { cause: n }), wa(al(t, l)))) : (n !== _r && (e = Error(f(423), {
        cause: n
      }), wa(
        al(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = al(n, l), u = Fr(
        t.stateNode,
        n,
        u
      ), Or(t, u), Zt !== 4 && (Zt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = al(i, l), ai === null ? ai = [i] : ai.push(i), Zt !== 4 && (Zt = 2), e === null) return !0;
    n = al(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Fr(l.stateNode, n, t), Or(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (An === null || !An.has(i))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Td(u), pd(
              u,
              t,
              l,
              n
            ), Or(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var kr = Error(f(461)), $t = !1;
  function te(t, e, l, n) {
    e.child = t === null ? zh(e, null, l, n) : au(
      e,
      t.child,
      l,
      n
    );
  }
  function bd(t, e, l, n, u) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var _ in n)
        _ !== "ref" && (o[_] = n[_]);
    } else o = n;
    return tu(e), n = Rr(
      t,
      e,
      l,
      o,
      i,
      u
    ), _ = xr(), t !== null && !$t ? (Ur(t, e, u), $l(t, e, u)) : (ht && _ && cf(e), e.flags |= 1, te(t, e, n, u), e.child);
  }
  function Ed(t, e, l, n, u) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !sr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Od(
        t,
        e,
        i,
        n,
        u
      )) : (t = af(
        l.type,
        null,
        n,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !ns(t, u)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : qa, l(o, n) && t.ref === e.ref)
        return $l(t, e, u);
    }
    return e.flags |= 1, t = Zl(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Od(t, e, l, n, u) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (qa(i, n) && t.ref === e.ref)
        if ($t = !1, e.pendingProps = n = i, ns(t, u))
          (t.flags & 131072) !== 0 && ($t = !0);
        else
          return e.lanes = t.lanes, $l(t, e, u);
    }
    return Wr(
      t,
      e,
      l,
      n,
      u
    );
  }
  function zd(t, e, l, n) {
    var u = n.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, u = 0; n !== null; )
            u = u | n.lanes | n.childLanes, n = n.sibling;
          n = u & ~i;
        } else n = 0, e.child = null;
        return Ad(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && df(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Dh(e, i) : Ar(), Ch(e);
      else
        return n = e.lanes = 536870912, Ad(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (df(e, i.cachePool), Dh(e, i), pn(), e.memoizedState = null) : (t !== null && df(e, null), Ar(), pn());
    return te(t, e, u, l), e.child;
  }
  function Ia(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Ad(t, e, l, n, u) {
    var i = Tr();
    return i = i === null ? null : { parent: kt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && df(e, null), Ar(), Ch(e), t !== null && Pn(t, e, n, !0), e.childLanes = u, null;
  }
  function Nf(t, e) {
    return e = Rf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Md(t, e, l) {
    return au(e, t.child, null, l), t = Nf(e, e.pendingProps), t.flags |= 2, Le(e), e.memoizedState = null, t;
  }
  function xy(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ht) {
        if (n.mode === "hidden")
          return t = Nf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Ia(null, t);
        if (Dr(e), (t = Bt) ? (t = P_(
          t,
          cl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = sh(t), l.return = e, e.child = l, le = e, Bt = null)) : t = null, t === null) throw dn(e);
        return e.lanes = 536870912, null;
      }
      return Nf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Dr(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = Md(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if ($t || Pn(t, e, l, !1), u = (l & t.childLanes) !== 0, $t || u) {
        if (Sn.current === null) {
          if (n = Ut, n !== null && (o = d0(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, kn(t, o), Ne(n, t, o), kr;
          Wf();
        }
        e = Md(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Bt = sl(o.nextSibling), le = e, ht = !0, hn = null, cl = !1, t !== null && dh(e, t), e = Nf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Zl(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ku(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Wr(t, e, l, n, u) {
    return tu(e), l = Rr(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = xr(), t !== null && !$t ? (Ur(t, e, u), $l(t, e, u)) : (ht && n && cf(e), e.flags |= 1, te(t, e, l, u), e.child);
  }
  function Dd(t, e, l, n, u, i) {
    return tu(e), e.updateQueue = null, l = Rh(
      e,
      n,
      l,
      u
    ), Nh(t), n = xr(), t !== null && !$t ? (Ur(t, e, i), $l(t, e, i)) : (ht && n && cf(e), e.flags |= 1, te(t, e, l, i), e.child);
  }
  function Cd(t, e, l, n, u) {
    if (tu(e), e.stateNode === null) {
      var i = Bu, o = l.contextType;
      typeof o == "object" && o !== null && (i = oe(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Jr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, br(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? oe(o) : Bu, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Kr(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Jr.enqueueReplaceState(i, i.state, null), Ja(e, n, i, u), Ka(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var _ = e.memoizedProps, T = fu(l, _);
      i.props = T;
      var M = i.context, R = l.contextType;
      o = Bu, typeof R == "object" && R !== null && (o = oe(R));
      var Y = l.getDerivedStateFromProps;
      R = typeof Y == "function" || typeof i.getSnapshotBeforeUpdate == "function", _ = e.pendingProps !== _, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (_ || M !== o) && md(
        e,
        i,
        n,
        o
      ), vn = !1;
      var z = e.memoizedState;
      i.state = z, Ja(e, n, i, u), Ka(), M = e.memoizedState, _ || z !== M || vn ? (typeof Y == "function" && (Kr(
        e,
        l,
        Y,
        n
      ), M = e.memoizedState), (T = vn || _d(
        e,
        l,
        T,
        n,
        z,
        M,
        o
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = T) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Er(t, e), o = e.memoizedProps, R = fu(l, o), i.props = R, Y = e.pendingProps, z = i.context, M = l.contextType, T = Bu, typeof M == "object" && M !== null && (T = oe(M)), _ = l.getDerivedStateFromProps, (M = typeof _ == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== Y || z !== T) && md(
        e,
        i,
        n,
        T
      ), vn = !1, z = e.memoizedState, i.state = z, Ja(e, n, i, u), Ka();
      var N = e.memoizedState;
      o !== Y || z !== N || vn || t !== null && t.dependencies !== null && of(t.dependencies) ? (typeof _ == "function" && (Kr(
        e,
        l,
        _,
        n
      ), N = e.memoizedState), (R = vn || _d(
        e,
        l,
        R,
        n,
        z,
        N,
        T
      ) || t !== null && t.dependencies !== null && of(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, N, T), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        N,
        T
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = N), i.props = n, i.state = N, i.context = T, n = R) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Ku(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = au(
      e,
      t.child,
      null,
      u
    ), e.child = au(
      e,
      null,
      l,
      u
    )) : te(t, e, l, u), e.memoizedState = i.state, t = e.child) : t = $l(
      t,
      e,
      u
    ), t;
  }
  function Nd(t, e, l, n) {
    return $n(), e.flags |= 256, te(t, e, l, n), e.child;
  }
  var $r = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ir(t) {
    return { baseLanes: t, cachePool: Sh() };
  }
  function Pr(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ke), t;
  }
  function Rd(t, e, l) {
    var n = e.pendingProps, u = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (de.current & 2) !== 0), o && (u = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ht) {
        if (u ? Tn(e) : pn(), (t = Bt) ? (t = P_(
          t,
          cl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = sh(t), l.return = e, e.child = l, le = e, Bt = null)) : t = null, t === null) throw dn(e);
        return Is(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, u ? (pn(), u = e.mode, i = Rf(
        { mode: "hidden", children: i },
        u
      ), n = Wn(
        n,
        u,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = Ir(l), n.childLanes = Pr(
        t,
        o,
        l
      ), e.memoizedState = $r, Ia(null, n)) : (Tn(e), ts(e, i));
    }
    var _ = t.memoizedState;
    if (_ !== null) {
      var T = _.dehydrated;
      if (T !== null)
        return Uy(
          t,
          e,
          i,
          o,
          n,
          T,
          _,
          l
        );
    }
    return u ? (pn(), u = n.fallback, i = e.mode, _ = t.child, T = _.sibling, n = Zl(_, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = _.subtreeFlags & 1206910976, T !== null ? u = Zl(T, u) : (u = Wn(
      u,
      i,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, Ia(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = Ir(l) : (i = u.cachePool, i !== null ? (_ = kt._currentValue, i = i.parent !== _ ? { parent: _, pool: _ } : i) : i = Sh(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: i
    }), n.memoizedState = u, n.childLanes = Pr(
      t,
      o,
      l
    ), e.memoizedState = $r, Ia(t.child, n)) : (Tn(e), l = t.child, t = l.sibling, l = Zl(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function ts(t, e) {
    return e = Rf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Rf(t, e) {
    return t = Ae(22, t, null, e), t.lanes = 0, t;
  }
  function xf(t, e, l) {
    return au(e, t.child, null, l), t = ts(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Uy(t, e, l, n, u, i, o, _) {
    if (l)
      return e.flags & 256 ? (Tn(e), e.flags &= -257, xf(
        t,
        e,
        _
      )) : e.memoizedState !== null ? (pn(), e.child = t.child, e.flags |= 128, null) : (pn(), i = u.fallback, o = e.mode, u = Rf(
        { mode: "visible", children: u.children },
        o
      ), i = Wn(
        i,
        o,
        _,
        null
      ), i.flags |= 2, u.return = e, i.return = e, u.sibling = i, e.child = u, au(e, t.child, null, _), u = e.child, u.memoizedState = Ir(_), u.childLanes = Pr(
        t,
        n,
        _
      ), e.memoizedState = $r, Ia(null, u));
    if (Tn(e), Is(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var T = n.dgst;
      return n = T, n !== "" && (u = Error(f(419)), u.stack = "", u.digest = n, wa({ value: u, source: null, stack: null })), xf(
        t,
        e,
        _
      );
    }
    if ($t || Pn(t, e, _, !1), n = (_ & t.childLanes) !== 0, $t || n) {
      if (Sn.current !== null)
        return xf(
          t,
          e,
          _
        );
      if (n = Ut, n !== null && (u = d0(
        n,
        _
      ), u !== 0 && u !== o.retryLane))
        throw o.retryLane = u, kn(t, u), Ne(n, t, u), kr;
      return $s(i) || Wf(), xf(
        t,
        e,
        _
      );
    }
    return $s(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, Bt = sl(i.nextSibling), le = e, ht = !0, hn = null, cl = !1, t !== null && dh(e, t), e = ts(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function xd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), sf(t.return, e, l);
  }
  function Ud(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Sf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Uf(t, e, l, n, u, i) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: u,
      treeForkCount: i
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = n, o.tail = l, o.tailMode = u, o.treeForkCount = i);
  }
  function es(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function ls(t, e, l) {
    var n = e.pendingProps, u = n.revealOrder, i = n.tail;
    n = n.children;
    var o = de.current;
    if (e.flags & 128)
      return Fa(e, o), null;
    var _ = (o & 2) !== 0;
    if (_ ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Fa(e, o), u === "backwards" && t !== null ? (es(t), te(t, e, n, l), es(t)) : te(t, e, n, l), n = ht ? Xa : 0, !_ && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && xd(t, l, e);
        else if (t.tag === 19)
          xd(t, l, e);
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
    switch (u) {
      case "backwards":
        l = Ud(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, es(e)), Uf(
          e,
          !0,
          u,
          null,
          i,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && Sf(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = l, l = u, u = t;
        }
        Uf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Uf(
          e,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Ud(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), Uf(
          e,
          !1,
          u,
          l,
          i,
          n
        );
    }
    return e.child;
  }
  function Hd(t, e, l) {
    var n = e.pendingProps;
    return _n(e, e.type, n.value), te(t, e, n.children, l), e.child;
  }
  function $l(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), zn |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (Pn(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(f(153));
    if (e.child !== null) {
      for (t = e.child, l = Zl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Zl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ns(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && of(t)));
  }
  function Hy(t, e, l) {
    switch (e.tag) {
      case 3:
        qi(e, e.stateNode.containerInfo), _n(e, kt, t.memoizedState.cache), $n();
        break;
      case 27:
      case 5:
        Nc(e);
        break;
      case 4:
        qi(e, e.stateNode.containerInfo);
        break;
      case 10:
        _n(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Dr(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Tn(e), e.flags |= 128, null;
          n = Pn(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? Rd(t, e, l) : (Tn(e), t = $l(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Tn(e);
        break;
      case 19:
        if (e.flags & 128)
          return ls(
            t,
            e,
            l
          );
        if (u = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (Pn(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), u) {
          if (n)
            return ls(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Fa(e, de.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        _n(e, kt, t.memoizedState.cache);
    }
    return $l(t, e, l);
  }
  function Yd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        $t = !0;
      else {
        if (!ns(t, l) && (e.flags & 128) === 0)
          return $t = !1, Hy(
            t,
            e,
            l
          );
        $t = (t.flags & 131072) !== 0;
      }
    else
      $t = !1, ht && (e.flags & 1048576) !== 0 && hh(e, Xa, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = nu(e.elementType), e.type = t, typeof t == "function")
            sr(t) ? (n = fu(t, n), e.tag = 1, e = Cd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Wr(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === w) {
                e.tag = 11, e = bd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === Tt) {
                e.tag = 14, e = Ed(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === nt) {
                e.tag = 10, e.type = t, e = Hd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Et(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return Wr(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, u = fu(
          n,
          e.pendingProps
        ), Cd(
          t,
          e,
          n,
          u,
          l
        );
      case 3:
        t: {
          if (qi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          u = i.element, Er(t, e), Ja(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, _n(e, kt, n), n !== i.cache && yr(
            e,
            [kt],
            l,
            !0
          ), Ka(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Nd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== u) {
              u = al(
                Error(f(424)),
                e
              ), wa(u), e = Nd(
                t,
                e,
                n,
                l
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
              for (Bt = sl(t.firstChild), le = e, ht = !0, hn = null, cl = !0, l = zh(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if ($n(), n === u) {
              e = $l(
                t,
                e,
                l
              );
              break t;
            }
            te(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ku(t, e), t === null ? (l = im(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ht || (e.stateNode = X_(
          e.type,
          e.pendingProps,
          an.current,
          e
        )) : e.memoizedState = im(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Nc(e), t === null && ht && (n = e.stateNode = lm(
          e.type,
          e.pendingProps,
          an.current
        ), le = e, cl = !0, u = Bt, Cn(e.type) ? (Ps = u, Bt = sl(n.firstChild)) : Bt = u), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ku(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ht && ((u = n = Bt) && (n = Dg(
          n,
          e.type,
          e.pendingProps,
          cl
        ), n !== null ? (e.stateNode = n, le = e, Bt = sl(n.firstChild), cl = !1, u = !0) : u = !1), u || dn(e)), Nc(e), u = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Qs(u, i) ? n = null : o !== null && Qs(u, o) && (e.flags |= 32), e.memoizedState !== null && (u = Rr(
          t,
          e,
          Ey,
          null,
          null,
          l
        ), sa._currentValue = u), Ku(t, e), te(t, e, n, l), e.child;
      case 6:
        return t === null && ht && ((t = l = Bt) && (l = Cg(
          l,
          e.pendingProps,
          cl
        ), l !== null ? (e.stateNode = l, le = e, Bt = null, t = !0) : t = !1), t || dn(e)), null;
      case 13:
        return Rd(t, e, l);
      case 4:
        return qi(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = au(
          e,
          null,
          n,
          l
        ) : te(t, e, n, l), e.child;
      case 11:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Ku(t, e), te(t, e, n, l), e.child;
      case 8:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Hd(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, tu(e), u = oe(u), n = n(u), e.flags |= 1, te(t, e, n, l), e.child;
      case 14:
        return Ed(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Od(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return ls(t, e, l);
      case 31:
        return xy(t, e, l);
      case 22:
        return zd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return tu(e), n = oe(kt), t === null ? (u = Tr(), u === null && (u = Ut, i = gr(), u.pooledCache = i, i.refCount++, i !== null && (u.pooledCacheLanes |= l), u = i), e.memoizedState = { parent: n, cache: u }, br(e), _n(e, kt, u)) : ((t.lanes & l) !== 0 && (Er(t, e), Ja(e, null, null, l), Ka()), u = t.memoizedState, i = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), _n(e, kt, n)) : (n = i.cache, _n(e, kt, n), n !== u.cache && yr(
          e,
          [kt],
          l,
          !0
        ))), te(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ht && cf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Ku(t, e), te(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Il(t) {
    t.flags |= 4;
  }
  function us(t, e, l, n, u) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? sm(e, n) : sm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (v_()) t.flags |= 8192;
        else
          throw uu = mf, pr;
    } else t.flags &= -16777217;
  }
  function Bd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !om(e))
      if (v_()) t.flags |= 8192;
      else
        throw uu = mf, pr;
  }
  function Hf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? s0() : 536870912, t.lanes |= e, $u |= e);
  }
  function Pa(t, e) {
    if (!ht)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, n = null; l !== null; )
            l.alternate !== null && (n = l), l = l.sibling;
          n === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function qt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags & 1206910976, n |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags, n |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function Yy(t, e, l) {
    var n = e.pendingProps;
    switch (dr(e), e.tag) {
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
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Fl(kt), Eu(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Xu(e) ? Il(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, mr())), qt(e), null;
      case 26:
        var u = e.type, i = e.memoizedState;
        return t === null ? (Il(e), i !== null ? (qt(e), Bd(e, i)) : (qt(e), us(
          e,
          u,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Il(e), qt(e), Bd(e, i)) : (qt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Il(e), qt(e), us(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (Gi(e), l = an.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          t = El.current, Xu(e) ? _h(e) : (t = lm(u, n, l), e.stateNode = t, Il(e));
        }
        return qt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Gi(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return qt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = El.current, Xu(e))
            _h(e);
          else {
            var o = si(
              an.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    i = o.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof n.is == "string" ? o.createElement("select", {
                      is: n.is
                    }) : o.createElement("select"), n.multiple ? i.multiple = !0 : n.size && (i.size = n.size);
                    break;
                  default:
                    i = typeof n.is == "string" ? o.createElement(u, { is: n.is }) : o.createElement(u);
                }
            }
            i[se] = e, i[ze] = n;
            t: for (o = e.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                i.appendChild(o.stateNode);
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
            e.stateNode = i;
            t: switch (me(i, u, n), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && Il(e);
          }
        }
        return qt(e), e.subtreeFlags &= -33554433, us(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = an.current, Xu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = le, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[se] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || Y_(t.nodeValue, l)), t || dn(e, !0);
          } else
            t = si(t).createTextNode(
              n
            ), t[se] = e, e.stateNode = t;
        }
        return qt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Xu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[se] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), t = !1;
          } else
            l = mr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return qt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Xu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(f(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(f(317));
              u[se] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            qt(e), u = !1;
          } else
            u = mr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (Le(e), e) : (Le(e), null);
        }
        return Le(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Hf(e, e.updateQueue), qt(e), null);
      case 4:
        return Eu(), t === null && Xs(e.stateNode.containerInfo), e.flags |= 67108864, qt(e), null;
      case 10:
        return Fl(e.type), qt(e), null;
      case 19:
        if (Cr(e), n = e.memoizedState, n === null) return qt(e), null;
        if (u = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (u) Pa(n, !1);
          else {
            if (Zt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Sf(t), i !== null) {
                  for (e.flags |= 128, Pa(n, !1), t = i.updateQueue, e.updateQueue = t, Hf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    rh(l, t), l = l.sibling;
                  return Fa(
                    e,
                    de.current & 1 | 2
                  ), ht && Kl(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ge() > Kf && (e.flags |= 128, u = !0, Pa(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Sf(i), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, Hf(e, t), Pa(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !ht)
                return qt(e), null;
            } else
              2 * Ge() - n.renderingStartTime > Kf && l !== 536870912 && (e.flags |= 128, u = !0, Pa(n, !1), e.lanes = 4194304);
          n.isBackwards ? (i.sibling = e.child, e.child = i) : (t = n.last, t !== null ? t.sibling = i : e.child = i, n.last = i);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ge(), t.sibling = null, i = de.current, i = u ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || ht ? Fa(e, i) : (l = i, Yt(he, e), Yt(de, l), ge === null && (ge = e)), ht && Kl(e, n.treeForkCount), t;
        }
        return qt(e), null;
      case 22:
      case 23:
        return Le(e), Mr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (qt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : qt(e), l = e.updateQueue, l !== null && Hf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && re(lu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Fl(kt), qt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, qt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function By(t, e) {
    switch (dr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Fl(kt), Eu(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Gi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Le(e), e.alternate === null)
            throw Error(f(340));
          $n();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Le(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          $n();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Cr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Eu(), null;
      case 10:
        return Fl(e.type), null;
      case 22:
      case 23:
        return Le(e), Mr(), t !== null && re(lu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Fl(kt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function qd(t, e) {
    switch (dr(e), e.tag) {
      case 3:
        Fl(kt), Eu();
        break;
      case 26:
      case 27:
      case 5:
        Gi(e);
        break;
      case 4:
        Eu();
        break;
      case 31:
        e.memoizedState !== null && Le(e);
        break;
      case 13:
        Le(e);
        break;
      case 19:
        Cr(e);
        break;
      case 10:
        Fl(e.type);
        break;
      case 22:
      case 23:
        Le(e), Mr(), t !== null && re(lu);
        break;
      case 24:
        Fl(kt);
    }
  }
  function ti(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var i = l.create, o = l.inst;
            n = i(), o.destroy = n;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (_) {
      Ct(e, e.return, _);
    }
  }
  function bn(t, e, l) {
    try {
      var n = e.updateQueue, u = n !== null ? n.lastEffect : null;
      if (u !== null) {
        var i = u.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, _ = o.destroy;
            if (_ !== void 0) {
              o.destroy = void 0, u = e;
              var T = l, M = _;
              try {
                M();
              } catch (R) {
                Ct(
                  u,
                  T,
                  R
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (R) {
      Ct(e, e.return, R);
    }
  }
  function Gd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Mh(e, l);
      } catch (n) {
        Ct(t, t.return, n);
      }
    }
  }
  function Xd(t, e, l) {
    l.props = fu(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ct(t, e, n);
    }
  }
  function Ml(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var u = t.stateNode, i = Ll(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== i) && (u.ref = K_(i)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new Fe(t);
              S(
                t.child,
                !1,
                Ag,
                o,
                void 0,
                void 0
              ), t.stateNode = o;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(n) : l.current = n;
      }
    } catch (_) {
      Ct(t, e, _);
    }
  }
  function _e(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          Ct(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ct(t, e, u);
        }
      else l.current = null;
  }
  function Yf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        I_(
          t.stateNode,
          e[l]
        );
  }
  function wd(t) {
    for (var e = t.return; e !== null && (is(e) && I_(t.stateNode, e.stateNode), !as(e)); )
      e = e.return;
  }
  function ei(t) {
    for (var e = t.return; e !== null && (is(e) && Mg(t.stateNode, e.stateNode), !as(e)); )
      e = e.return;
  }
  function as(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function is(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function fs(t) {
    var e = t.type, l = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && n.focus();
          break t;
        case "img":
          l.src ? n.src = l.src : l.srcSet && (n.srcset = l.srcSet);
      }
    } catch (u) {
      Ct(t, t.return, u);
    }
  }
  function cs(t, e, l) {
    try {
      var n = t.stateNode;
      cg(n, t.type, l, e), n[ze] = e;
    } catch (u) {
      Ct(t, t.return, u);
    }
  }
  function Vd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Cn(t.type) || t.tag === 4;
  }
  function rs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Vd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Cn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ss(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Ol)), Yf(t, n), Ot = !0;
    else if (u !== 4 && (u === 27 && (Yf(t, n), n = null, Cn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (ss(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        ss(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Bf(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Yf(t, n), Ot = !0;
    else if (u !== 4 && (u === 27 && (Yf(t, n), n = null, Cn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Bf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Bf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function jd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      me(e, n, l), e[se] = t, e[ze] = l;
    } catch (i) {
      Ct(t, t.return, i);
    }
  }
  var qf = !1, Qe = null;
  function Ld(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (qf = !0);
  }
  var Dl = null;
  function Qd() {
    var t = Dl;
    return Dl = null, t;
  }
  var Me = 0;
  function Ju(t, e, l, n, u) {
    return Me = 0, Zd(
      t.child,
      e,
      l,
      n,
      u
    );
  }
  function Zd(t, e, l, n, u) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var _ = Js(o);
          n.push(_), _.view && (i = !0);
        } else
          i || Js(o).view && (i = !0);
        qf = !0, Q_(
          o,
          Me === 0 ? e : e + "_" + Me,
          l
        ), Me++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || Zd(
        t.child,
        e,
        l,
        n,
        u
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Cl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Z_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Cl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Gf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Gf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = Ql(e.default, e.share), e !== "none" && (Ju(
            t,
            l,
            e,
            null,
            !1
          ) || Cl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function os(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, u = Ll(n, l), i = Ql(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Ju(t, u, i, null, !1) ? (Gf(t), l.paired || e || ea(t, n.onEnter)) : Cl(t.child, !1) : Gf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        os(t, e), t = t.sibling;
    else Gf(t);
  }
  function hs(t) {
    if (Qe !== null && Qe.size !== 0) {
      var e = Qe;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var u = e.get(n);
                if (u !== void 0) {
                  var i = Ql(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Ju(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, u.paired = i, i.paired = u, ea(t, l.onShare)) : Cl(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            hs(t);
          }
          t = t.sibling;
        }
    }
  }
  function ds(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Ll(e, t.stateNode), n = Qe !== null ? Qe.get(l) : void 0, u = Ql(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Ju(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, Qe.delete(l), ea(t, e.onShare)) : ea(t, e.onExit) : Cl(t.child, !1)), Qe !== null && hs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ds(t), t = t.sibling;
    else
      Qe !== null && hs(t);
  }
  function Kd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Ll(e, t.stateNode);
        e = Ql(e.default, e.update), t.flags &= -5, e !== "none" && Ju(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Kd(t);
      t = t.sibling;
    }
  }
  function _s(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Cl(t.child, !1));
          }
          _s(t);
        }
        t = t.sibling;
      }
  }
  function Xf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Cl(t.child, !1), _s(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Xf(t), t = t.sibling;
    else _s(t);
  }
  function Jd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Cl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Jd(t), t = t.sibling;
  }
  function ms(t, e, l, n, u, i, o) {
    for (var _ = !1; e !== null; ) {
      if (e.tag === 5) {
        var T = e.stateNode;
        if (i !== null && Me < i.length) {
          var M = i[Me], R = Js(T);
          (M.view || R.view) && (_ = !0);
          var Y;
          if (Y = (t.flags & 4) === 0)
            if (R.clip) Y = !0;
            else {
              Y = M.rect;
              var z = R.rect;
              Y = Y.y !== z.y || Y.x !== z.x || Y.height !== z.height || Y.width !== z.width;
            }
          Y && (t.flags |= 4), R.abs ? R = !M.abs : (M = M.rect, R = R.rect, R = M.height !== R.height || M.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Q_(
          T,
          Me === 0 ? l : l + "_" + Me,
          u
        ), _ && (t.flags & 4) !== 0 || (Dl === null && (Dl = []), Dl.push(
          T,
          Me === 0 ? n : n + "_" + Me,
          e.memoizedProps
        )), Me++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : ms(
        t,
        e.child,
        l,
        n,
        u,
        i,
        o
      ) && (_ = !0));
      e = e.sibling;
    }
    return _;
  }
  function Fd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = Ll(l, n), i = Ql(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var _ = t.child;
        Me = 0, u = ms(
          n,
          _,
          u,
          u,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && u && ea(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Fd(t);
      t = t.sibling;
    }
  }
  var ne = !1, Mt = !1, Nl = !1, vs = !1, kd = typeof WeakSet == "function" ? WeakSet : Set, ue = null, Rl = !1, li = !1, wf = !1, ys = !1;
  function qy(t, e, l) {
    if (t = t.containerInfo, js = oa, t = P0(t), nr(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var u = n.getSelection && n.getSelection();
          if (u && u.rangeCount !== 0) {
            n = u.anchorNode;
            var i = u.anchorOffset, o = u.focusNode;
            u = u.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break t;
            }
            var _ = 0, T = -1, M = -1, R = 0, Y = 0, z = t, N = null;
            e: for (; ; ) {
              for (var J; z !== n || i !== 0 && z.nodeType !== 3 || (T = _ + i), z !== o || u !== 0 && z.nodeType !== 3 || (M = _ + u), z.nodeType === 3 && (_ += z.nodeValue.length), (J = z.firstChild) !== null; )
                N = z, z = J;
              for (; ; ) {
                if (z === t) break e;
                if (N === n && ++R === i && (T = _), N === o && ++Y === u && (M = _), (J = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = J;
            }
            n = T === -1 || M === -1 ? null : { start: T, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Ls = { focusedElem: t, selectionRange: n }, oa = !1, l = (l & 335544064) === l, ue = e, e = l ? 9270 : 1024; ue !== null; ) {
      if (t = ue, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ds(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Ld(t), Vf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ds(n), Vf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && Ld(t), Vf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ue = n) : (l && Kd(t), Vf(l));
      }
    }
    Qe = null;
  }
  function Vf(t) {
    for (; ue !== null; ) {
      var e = ue, l = t, n = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && n !== null) {
            l = void 0, u = n.memoizedProps, n = n.memoizedState;
            var i = e.stateNode;
            try {
              var o = fu(
                e.type,
                u
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (_) {
              Ct(e, e.return, _);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Ws(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ws(n);
                  break;
                default:
                  n.textContent = "";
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
          l && n !== null && (l = Ll(
            n.memoizedProps,
            n.stateNode
          ), u = e.memoizedProps, u = Ql(u.default, u.update), u !== "none" && Ju(
            n,
            l,
            u,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(f(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ue = n;
        break;
      }
      ue = e.return;
    }
  }
  function Wd(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        xl(t, l), n & 4 && ti(5, l);
        break;
      case 1:
        if (xl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Ct(l, l.return, o);
            }
          else {
            var u = fu(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Ct(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && Gd(l), n & 512 && Ml(l, l.return);
        break;
      case 3:
        if (xl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            Mh(t, e);
          } catch (o) {
            Ct(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && jd(l);
      case 26:
      case 5:
        xl(t, l), e === null && n & 4 && fs(l), n & 512 && Ml(l, l.return);
        break;
      case 12:
        xl(t, l);
        break;
      case 31:
        xl(t, l), n & 4 && t_(t, l);
        break;
      case 13:
        xl(t, l), n & 4 && e_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = ky.bind(
          null,
          l
        ), Ng(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ne, !n) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ne, u = Mt, ne = n, (Mt = i) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), gl(
            t,
            l,
            n
          )) : xl(t, l), ne = e, Mt = u;
        }
        break;
      case 30:
        xl(t, l), n & 512 && Ml(l, l.return);
        break;
      case 7:
        n & 512 && Ml(l, l.return);
      default:
        xl(t, l);
    }
  }
  function gs(t, e) {
    for (t = t.child; t !== null; )
      $d(t, e), t = t.sibling;
  }
  function $d(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var u = t.stateNode, i = t.memoizedProps.style, o = i != null && i.hasOwnProperty("display") ? i.display : null;
            u.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (T) {
          Ct(t, t.return, T);
        }
        Ss(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ot = !0;
        } catch (T) {
          Ct(t, t.return, T);
        }
        break;
      case 18:
        try {
          var _ = t.stateNode;
          e ? L_(_, !0) : L_(t.stateNode, !1);
        } catch (T) {
          Ct(t, t.return, T);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && gs(t, e);
        break;
      default:
        gs(t, e);
    }
  }
  function Ss(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              $d(l, n);
              break t;
            case 22:
              l.memoizedState === null && Ss(l, n);
              break t;
            default:
              Ss(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function Id(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Id(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Zi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Gt = null, De = !1;
  function vl(t, e, l) {
    for (l = l.child; l !== null; )
      Pd(t, e, l), l = l.sibling;
  }
  function Pd(t, e, l) {
    if (Xe && typeof Xe.onCommitFiberUnmount == "function")
      try {
        Xe.onCommitFiberUnmount(za, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || _e(l, e), vl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || _e(l, e), ei(l);
        var n = Gt, u = De;
        Cn(l.type) && (Gt = l.stateNode, De = !1), vl(
          t,
          e,
          l
        ), nm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Gt = n, De = u;
        break;
      case 5:
        Mt || _e(l, e), ei(l);
      case 6:
        if (l.tag === 6 && ei(l), n = Gt, u = De, Gt = null, vl(
          t,
          e,
          l
        ), Gt = n, De = u, Gt !== null)
          if (De)
            try {
              (Gt.nodeType === 9 ? Gt.body : Gt.nodeName === "HTML" ? Gt.ownerDocument.body : Gt).removeChild(l.stateNode), Ot = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
          else
            try {
              Gt.removeChild(l.stateNode), Ot = !0;
            } catch (i) {
              Ct(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Gt !== null && (De ? (t = Gt, j_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), ha(t)) : j_(Gt, l.stateNode));
        break;
      case 4:
        n = Gt, u = De, Gt = l.stateNode.containerInfo, De = !0, vl(
          t,
          e,
          l
        ), Gt = n, De = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        bn(2, l, e), Mt || bn(4, l, e), vl(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (_e(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Xd(
          l,
          e,
          n
        )), vl(
          t,
          e,
          l
        );
        break;
      case 21:
        vl(
          t,
          e,
          l
        );
        break;
      case 22:
        Mt = (n = Mt) || l.memoizedState !== null, vl(
          t,
          e,
          l
        ), Mt = n;
        break;
      case 30:
        _e(l, e), vl(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || _e(l, e), vl(
          t,
          e,
          l
        );
        break;
      default:
        vl(
          t,
          e,
          l
        );
    }
  }
  function t_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        ha(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
    }
  }
  function e_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        ha(t);
      } catch (l) {
        Ct(e, e.return, l);
      }
  }
  function Gy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new kd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new kd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function jf(t, e) {
    var l = Gy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = Wy.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function Ee(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var i = n[u], o = t, _ = e, T = _;
        t: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Cn(T.type)) {
                Gt = T.stateNode, De = !1;
                break t;
              }
              break;
            case 5:
              Gt = T.stateNode, De = !1;
              break t;
            case 3:
            case 4:
              Gt = T.stateNode.containerInfo, De = !0;
              break t;
          }
          T = T.return;
        }
        if (Gt === null) throw Error(f(160));
        Pd(o, _, i), Gt = null, De = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        l_(e, t, l), e = e.sibling;
  }
  var yl = null;
  function l_(t, e, l) {
    var n = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var i = 0; i < n.length; i++) {
            var o = n[i];
            o.ref.impl = o.nextImpl;
          }
        Ee(e, t, l), Oe(t), u & 4 && (bn(3, t, t.return), ti(3, t), bn(5, t, t.return));
        break;
      case 1:
        Ee(e, t, l), Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), u & 64 && ne && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = yl, Ee(e, t, l), Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (ne)
                  t.stateNode = X_(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, u = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        n = u.getElementsByTagName("title")[0], (!n || n[Da] || n[se] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), me(n, e, l), n[se] = t, ee(n), e = n;
                        break t;
                      case "link":
                        if (i = rm(
                          "link",
                          "href",
                          u
                        ).get(e + (l.href || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), me(n, e, l), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = rm(
                          "meta",
                          "content",
                          u
                        ).get(e + (l.content || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = u.createElement(e), me(n, e, l), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[se] = t, ee(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ne || no(i, t.type, t.stateNode);
            else
              t.stateNode = cm(
                i,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : u.count--, l === null ? ne || no(i, t.type, t.stateNode) : cm(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && cs(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Ee(e, t, l), Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), n !== null && u & 4 && cs(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = Nl, Nl = !1, Ee(e, t, l), Nl = i, Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Cu(e, ""), Ot = !0;
          } catch (R) {
            Ct(t, t.return, R);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, cs(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), u & 1024 && (vs = !0);
        break;
      case 6:
        if (Ee(e, t, l), Oe(t), u & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Ot = !0;
          } catch (R) {
            Ct(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Ot = !1, nc = null, i = yl, yl = oi(e.containerInfo), Ee(e, t, l), yl = i, Oe(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            ha(e.containerInfo);
          } catch (R) {
            Ct(t, t.return, R);
          }
        vs && (vs = !1, n_(t)), Ot = !1;
        break;
      case 4:
        u = Nl, Nl = ne, n = E0(), i = yl, yl = oi(
          t.stateNode.containerInfo
        ), Ee(e, t, l), Oe(t), yl = i, Ot && li && (wf = !0), Ot = n, Nl = u;
        break;
      case 12:
        Ee(e, t, l), Oe(t);
        break;
      case 31:
        Ee(e, t, l), Oe(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, jf(t, e)));
        break;
      case 13:
        Ee(e, t, l), Oe(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zf = Ge()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, jf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var _ = ne, T = Mt, M = Nl;
        ne = _ || i, Nl = M || i, Mt = T || o, Ee(e, t, l), Mt = T, Nl = M, ne = _, Oe(t), u & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || ne || Mt || (e = o || Mt, l = ne, n = Mt, ne = i || ne, Mt = e, En(t, 2), ne = l, Mt = n), !i && Nl || gs(t, i)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, jf(t, l))));
        break;
      case 19:
        Ee(e, t, l), Oe(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, jf(t, e)));
        break;
      case 30:
        u & 512 && (Mt || n === null || _e(n, n.return)), u = E0(), i = li, o = (l & 335544064) === l, _ = t.memoizedProps, li = o && Ql(
          _.default,
          _.update
        ) !== "none", Ee(e, t, l), Oe(t), o && n !== null && Ot && (t.flags |= 4), li = i, Ot = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Mt || n === null || _e(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        Ee(e, t, l), Oe(t);
    }
  }
  function Oe(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Vd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var u = t.return; u !== null; ) {
          if (is(u)) {
            var i = u.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (as(u)) break;
          u = u.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var _ = l.stateNode, T = rs(t);
            Bf(
              t,
              T,
              _,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Cu(M, ""), l.flags &= -33);
            var R = rs(t);
            Bf(
              t,
              R,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo, z = rs(t);
            ss(
              t,
              z,
              Y,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (N) {
        Ct(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function n_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        n_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, oa = !0, e.reset(), oa = !1), t = t.sibling;
      }
  }
  function Fu(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        u_(e, t), e = e.sibling;
    else Fd(e);
  }
  function u_(t, e) {
    var l = t.alternate;
    if (l === null) os(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ys = Rl = !1, Qd(), Fu(e, t), !Rl && !wf) {
            if (t = Dl, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var u = t[n + 1];
                Z_(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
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
            )), ys = !0;
          }
          Dl = null;
          break;
        case 5:
          Fu(e, t);
          break;
        case 4:
          n = Rl, Rl = !1, Fu(e, t), Rl && (wf = !0), Rl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? os(t, !1) : Fu(e, t));
          break;
        case 30:
          n = Rl, u = Qd(), Rl = !1, Fu(e, t), Rl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Ll(i, o), o = Ll(l.memoizedProps, o);
          var _ = Ql(i.default, i.update);
          _ === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Me = 0, e = ms(
            t,
            l,
            e,
            o,
            _,
            i,
            !0
          ), Me !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ea(
            t,
            t.memoizedProps.onUpdate
          ), Dl = u) : u !== null && (u.push.apply(u, Dl), Dl = u), Rl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Fu(e, t);
      }
  }
  function xl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Wd(t, e.alternate, e), e = e.sibling;
  }
  function En(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          bn(4, l, l.return), En(
            l,
            n
          );
          break;
        case 1:
          _e(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && Xd(
            l,
            l.return,
            u
          ), En(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && nm(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          _e(l, l.return), l.tag !== 5 && l.tag !== 27 || ei(l), En(
            l,
            n
          );
          break;
        case 6:
          ei(l);
          break;
        case 26:
          _e(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Mt || u.parentNode.removeChild(u), En(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && En(
            l,
            n
          );
          break;
        case 30:
          _e(l, l.return), En(
            l,
            n
          );
          break;
        case 7:
          _e(l, l.return);
        default:
          En(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function gl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, i = e, o = i.flags, _ = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          gl(
            u,
            i,
            l
          ), ti(4, i);
          break;
        case 1:
          if (gl(
            u,
            i,
            l
          ), n = i, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (R) {
              Ct(n, n.return, R);
            }
          if (n = i, u = n.updateQueue, u !== null) {
            var T = n.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  Ah(M[u], T);
            } catch (R) {
              Ct(n, n.return, R);
            }
          }
          _ && o & 64 && Gd(i), Ml(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && jd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || wd(i), gl(
            u,
            i,
            l
          ), _ && n === null && o & 4 && fs(i), Ml(i, i.return);
          break;
        case 6:
          wd(i);
          break;
        case 26:
          T = i.stateNode, i.memoizedState !== null || T === null || ne || no(
            oi(T.ownerDocument),
            i.type,
            T
          ), gl(
            u,
            i,
            l
          ), _ && n === null && o & 4 && fs(i), Ml(i, i.return);
          break;
        case 12:
          gl(
            u,
            i,
            l
          );
          break;
        case 31:
          gl(
            u,
            i,
            l
          ), _ && o & 4 && t_(u, i);
          break;
        case 13:
          gl(
            u,
            i,
            l
          ), _ && o & 4 && e_(u, i);
          break;
        case 22:
          i.memoizedState === null && gl(
            u,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 30:
          gl(
            u,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 7:
          Ml(i, i.return);
        default:
          gl(
            u,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Ts(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Va(l));
  }
  function ps(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Va(t));
  }
  function rl(t, e, l, n) {
    var u = (l & 335544064) === l;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        a_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else u && Jd(e);
  }
  function a_(t, e, l, n) {
    var u = (l & 335544064) === l;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && Xf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        rl(
          t,
          e,
          l,
          n
        ), i & 2048 && ti(9, e);
        break;
      case 1:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        rl(
          t,
          e,
          l,
          n
        ), u && ys && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Va(i)));
        break;
      case 12:
        if (i & 2048) {
          rl(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var o = e.memoizedProps, _ = o.id, T = o.onPostCommit;
            typeof T == "function" && T(
              _,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Ct(e, e.return, M);
          }
        } else
          rl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        rl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, _ = e.alternate, e.memoizedState !== null ? (u && _ !== null && _.memoizedState === null && Xf(_), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : ni(
          t,
          e
        )) : (u && _ !== null && _.memoizedState !== null && Xf(e), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, ku(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Ts(_, e);
        break;
      case 24:
        rl(
          t,
          e,
          l,
          n
        ), i & 2048 && ps(e.alternate, e);
        break;
      case 30:
        u && (i = e.alternate, i !== null && (Cl(i.child, !0), Cl(e.child, !0))), rl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        rl(
          t,
          e,
          l,
          n
        );
    }
  }
  function ku(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, _ = l, T = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ku(
            i,
            o,
            _,
            T,
            u
          ), ti(8, o);
          break;
        case 23:
          break;
        case 22:
          var R = o.stateNode;
          o.memoizedState !== null ? R._visibility & 2 ? ku(
            i,
            o,
            _,
            T,
            u
          ) : ni(
            i,
            o
          ) : (R._visibility |= 2, ku(
            i,
            o,
            _,
            T,
            u
          )), u && M & 2048 && Ts(
            o.alternate,
            o
          );
          break;
        case 24:
          ku(
            i,
            o,
            _,
            T,
            u
          ), u && M & 2048 && ps(o.alternate, o);
          break;
        default:
          ku(
            i,
            o,
            _,
            T,
            u
          );
      }
      e = e.sibling;
    }
  }
  function ni(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            ni(l, n), u & 2048 && Ts(
              n.alternate,
              n
            );
            break;
          case 24:
            ni(l, n), u & 2048 && ps(n.alternate, n);
            break;
          default:
            ni(l, n);
        }
        e = e.sibling;
      }
  }
  var cu = 8192;
  function ru(t, e, l) {
    if (t.subtreeFlags & cu)
      for (t = t.child; t !== null; )
        i_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function i_(t, e, l) {
    switch (t.tag) {
      case 26:
        ru(
          t,
          e,
          l
        ), t.flags & cu && (t.memoizedState !== null ? Qg(
          l,
          yl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && dm(l, t)));
        break;
      case 5:
        ru(
          t,
          e,
          l
        ), t.flags & cu && (t = t.stateNode, (e & 335544128) === e && dm(l, t));
        break;
      case 3:
      case 4:
        var n = yl;
        yl = oi(t.stateNode.containerInfo), ru(
          t,
          e,
          l
        ), yl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = cu, cu = 16777216, ru(
          t,
          e,
          l
        ), cu = n) : ru(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & cu) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var u = t.stateNode;
          u.paired = null, Qe === null && (Qe = /* @__PURE__ */ new Map()), Qe.set(n, u);
        }
        ru(
          t,
          e,
          l
        );
        break;
      default:
        ru(
          t,
          e,
          l
        );
    }
  }
  function f_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ui(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ue = n, r_(
            n,
            t
          );
        }
      f_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        c_(t), t = t.sibling;
  }
  function c_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ui(t), t.flags & 2048 && bn(9, t, t.return);
        break;
      case 3:
        ui(t);
        break;
      case 12:
        ui(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Lf(t)) : ui(t);
        break;
      default:
        ui(t);
    }
  }
  function Lf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ue = n, r_(
            n,
            t
          );
        }
      f_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          bn(8, e, e.return), Lf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Lf(e));
          break;
        default:
          Lf(e);
      }
      t = t.sibling;
    }
  }
  function r_(t, e) {
    for (; ue !== null; ) {
      var l = ue;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          bn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Va(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ue = n;
      else
        t: for (l = t; ue !== null; ) {
          n = ue;
          var u = n.sibling, i = n.return;
          if (Id(n), n === l) {
            ue = null;
            break t;
          }
          if (u !== null) {
            u.return = i, ue = u;
            break t;
          }
          ue = i;
        }
    }
  }
  var Xy = {
    getCacheForType: function(t) {
      var e = oe(kt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return oe(kt).controller.signal;
    }
  }, wy = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Ut = null, _t = null, yt = 0, Dt = 0, Ze = null, On = !1, Wu = !1, bs = !1, Pl = 0, Zt = 0, zn = 0, su = 0, Qf = 0, Ke = 0, $u = 0, ai = null, Ce = null, Es = !1, Zf = 0, s_ = 0, Kf = 1 / 0, Jf = null, An = null, wt = 0, Sl = null, ou = null, Ul = 0, Os = 0, zs = null, o_ = null, Iu = null, Pu = null, ta = null, ii = 0, Ff = null;
  function Je() {
    return (At & 2) !== 0 && yt !== 0 ? yt & -yt : P.T !== null ? Ys() : _0();
  }
  function h_() {
    if (Ke === 0)
      if ((yt & 536870912) === 0 || ht) {
        var t = Vi;
        Vi <<= 1, (Vi & 3932160) === 0 && (Vi = 262144), Ke = t;
      } else Ke = 536870912;
    return t = he.current, t !== null && (t.flags |= 32), Ke;
  }
  function ea(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = K_(
        Ll(t.memoizedProps, l)
      )), Pu === null && (Pu = []), Pu.push(e.bind(null, n));
    }
  }
  function Ne(t, e, l) {
    (t === Ut && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (la(t, 0), Mn(
      t,
      yt,
      Ke,
      !1
    )), Ma(t, l), ((At & 2) === 0 || t !== Ut) && (t === Ut && ((At & 2) === 0 && (su |= l), Zt === 4 && Mn(
      t,
      yt,
      Ke,
      !1
    )), Hl(t));
  }
  function d_(t, e, l) {
    if ((At & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Aa(t, e), u = n ? Ly(t, e) : Ms(t, e, !0), i = n;
    do {
      if (u === 0) {
        Wu && !n && Mn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Vy(l)) {
          u = Ms(t, e, !1), i = !1;
          continue;
        }
        if (u === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var _ = t;
              u = ai;
              var T = _.current.memoizedState.isDehydrated;
              if (T && (la(_, o).flags |= 256), o = Ms(
                _,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (bs && !T) {
                  _.errorRecoveryDisabledLanes |= i, su |= i, u = 4;
                  break t;
                }
                i = Ce, Ce = u, i !== null && (Ce === null ? Ce = i : Ce.push.apply(
                  Ce,
                  i
                ));
              }
              u = o;
            }
            if (i = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          la(t, 0), Mn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, i = u, i) {
            case 0:
            case 1:
              throw Error(f(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Mn(
                n,
                e,
                Ke,
                !On
              );
              break t;
            case 2:
              Ce = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (u = Zf + 300 - Ge(), 10 < u)) {
            if (Mn(
              n,
              e,
              Ke,
              !On
            ), Li(n, 0, !0) !== 0) break t;
            Ul = e, n.timeoutHandle = Ks(
              __.bind(
                null,
                n,
                l,
                Ce,
                Jf,
                Es,
                e,
                Ke,
                su,
                $u,
                On,
                i,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          __(
            n,
            l,
            Ce,
            Jf,
            Es,
            e,
            Ke,
            su,
            $u,
            On,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Hl(t);
  }
  function __(t, e, l, n, u, i, o, _, T, M, R, Y, z, N) {
    t.timeoutHandle = -1;
    var J = e.subtreeFlags, $ = (i & 335544064) === i;
    if (Y = null, ($ || J & 8192 || (J & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ol
    }, Qe = null, i_(
      e,
      i,
      Y
    ), $ && (J = Y, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (J.count++, J.waitingForViewTransition = !0, J = _i.bind(J), $.finished.then(J, J))), J = (i & 62914560) === i ? Zf - Ge() : (i & 4194048) === i ? s_ - Ge() : 0, J = Zg(
      Y,
      J
    ), J !== null)) {
      Ul = i, t.cancelPendingCommit = J(
        b_.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          u,
          o,
          _,
          T,
          M,
          R,
          Y,
          null,
          z,
          N
        )
      ), Mn(t, i, o, !M);
      return;
    }
    b_(
      t,
      e,
      i,
      l,
      n,
      u,
      o,
      _,
      T,
      M,
      R,
      Y
    );
  }
  function Vy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var u = l[n], i = u.getSnapshot;
          u = u.value;
          try {
            if (!je(i(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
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
  function Mn(t, e, l, n) {
    e = r0(t, e), e &= ~Qf, e &= ~su, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var i = 31 - we(u), o = 1 << i;
      n[i] = -1, u &= ~o;
    }
    l !== 0 && o0(t, l, e);
  }
  function kf() {
    return (At & 6) === 0 ? (fi(0), !1) : !0;
  }
  function As() {
    if (_t !== null) {
      if (Dt === 0)
        var t = _t.return;
      else
        t = _t, Jl = In = null, Hr(t), ju = null, Qa = 0, t = _t;
      for (; t !== null; )
        qd(t.alternate, t), t = t.return;
      _t = null;
    }
  }
  function la(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, og(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Ul = 0, As(), Ut = t, _t = l = Zl(t.current, null), yt = e, Dt = 0, Ze = null, On = !1, Wu = Aa(t, e), bs = !1, $u = Ke = Qf = su = zn = Zt = 0, Ce = ai = null, Es = !1, Pl = r0(t, e), lf(), l;
  }
  function m_(t, e) {
    st = null, P.H = Df, e === Vu || e === _f ? (e = bh(), Dt = 3) : e === pr ? (e = bh(), Dt = 4) : Dt = e === kr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ze = e, _t === null && (Zt = 1, Cf(
      t,
      al(e, t.current)
    ));
  }
  function v_() {
    var t = he.current;
    return t === null ? !0 : (yt & 4194048) === yt ? ge === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === ge : !1;
  }
  function y_() {
    var t = P.H;
    return P.H = Df, t === null ? Df : t;
  }
  function g_() {
    var t = P.A;
    return P.A = Xy, t;
  }
  function Wf() {
    Zt = 4, On || (yt & 4194048) !== yt && he.current !== null || (Wu = !0), (zn & 134217727) === 0 && (su & 134217727) === 0 || Ut === null || Mn(
      Ut,
      yt,
      Ke,
      !1
    );
  }
  function Ms(t, e, l) {
    var n = At;
    At |= 2;
    var u = y_(), i = g_();
    (Ut !== t || yt !== e) && (Jf = null, la(t, e)), e = !1;
    var o = Zt;
    t: do
      try {
        if (Dt !== 0 && _t !== null) {
          var _ = _t, T = Ze;
          switch (Dt) {
            case 8:
              As(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              he.current === null && (e = !0);
              var M = Dt;
              if (Dt = 0, Ze = null, na(t, _, T, M), l && Wu) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Dt, Dt = 0, Ze = null, na(t, _, T, M);
          }
        }
        jy(), o = Zt;
        break;
      } catch (R) {
        m_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Jl = In = null, At = n, P.H = u, P.A = i, _t === null && (Ut = null, yt = 0, lf()), o;
  }
  function jy() {
    for (; _t !== null; ) S_(_t);
  }
  function Ly(t, e) {
    var l = At;
    At |= 2;
    var n = y_(), u = g_();
    Ut !== t || yt !== e ? (Jf = null, Kf = Ge() + 500, la(t, e)) : Wu = Aa(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && _t !== null) {
          e = _t;
          var i = Ze;
          e: switch (Dt) {
            case 1:
              Dt = 0, Ze = null, na(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Th(i)) {
                Dt = 0, Ze = null, T_(e);
                break;
              }
              e = function() {
                Dt !== 2 && Dt !== 9 || Ut !== t || (Dt = 7), Hl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Dt = 7;
              break t;
            case 4:
              Dt = 5;
              break t;
            case 7:
              Th(i) ? (Dt = 0, Ze = null, T_(e)) : (Dt = 0, Ze = null, na(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (_t.tag) {
                case 26:
                  o = _t.memoizedState;
                case 5:
                case 27:
                  var _ = _t;
                  if (o ? om(o) : _.stateNode.complete) {
                    Dt = 0, Ze = null;
                    var T = _.sibling;
                    if (T !== null) _t = T;
                    else {
                      var M = _.return;
                      M !== null ? (_t = M, $f(M)) : _t = null;
                    }
                    break e;
                  }
              }
              Dt = 0, Ze = null, na(t, e, i, 5);
              break;
            case 6:
              Dt = 0, Ze = null, na(t, e, i, 6);
              break;
            case 8:
              As(), Zt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Qy();
        break;
      } catch (R) {
        m_(t, R);
      }
    while (!0);
    return Jl = In = null, P.H = n, P.A = u, At = l, _t !== null ? 0 : (Ut = null, yt = 0, lf(), Zt);
  }
  function Qy() {
    for (; _t !== null && !fv(); )
      S_(_t);
  }
  function S_(t) {
    var e = Yd(t.alternate, t, Pl);
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : _t = e;
  }
  function T_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Dd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = Dd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        Hr(e);
        var n = e;
        n === le && (ht ? (rf(n), n.tag === 5 && n.stateNode != null && (Bt = n.stateNode)) : (rf(n), ht = !0));
      default:
        qd(l, e), e = _t = rh(e, Pl), e = Yd(l, e, Pl);
    }
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : _t = e;
  }
  function na(t, e, l, n) {
    Jl = In = null, Hr(e), ju = null, Qa = 0;
    var u = e.return;
    try {
      if (Ry(
        t,
        u,
        e,
        l,
        yt
      )) {
        Zt = 1, Cf(
          t,
          al(l, t.current)
        ), _t = null;
        return;
      }
    } catch (i) {
      if (u !== null) throw _t = u, i;
      Zt = 1, Cf(
        t,
        al(l, t.current)
      ), _t = null;
      return;
    }
    e.flags & 32768 ? (ht || n === 1 ? t = !0 : Wu || (yt & 536870912) !== 0 ? t = !1 : (On = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = he.current, n !== null && n.tag === 13 && (n.flags |= 16384))), p_(e, t)) : $f(e);
  }
  function $f(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        p_(
          e,
          On
        );
        return;
      }
      t = e.return;
      var l = Yy(
        e.alternate,
        e,
        Pl
      );
      if (l !== null) {
        _t = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        _t = e;
        return;
      }
      _t = e = t;
    } while (e !== null);
    Zt === 0 && (Zt = 5);
  }
  function p_(t, e) {
    do {
      var l = By(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, _t = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        _t = t;
        return;
      }
      _t = t = l;
    } while (t !== null);
    Zt = 6, _t = null;
  }
  function b_(t, e, l, n, u, i, o, _, T, M, R, Y) {
    t.cancelPendingCommit = null;
    do
      If();
    while (wt !== 0);
    if ((At & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Ut && (_t = Ut = null, yt = 0), ou = e, Sl = t, Ul = l, zs = u, o_ = n, Zy(
        t,
        e,
        l,
        o,
        _,
        T,
        Y
      );
    }
  }
  function Zy(t, e, l, n, u, i, o) {
    var _ = e.lanes | e.childLanes;
    if (Os = _, _ |= cr, yv(
      t,
      l,
      _,
      n,
      u,
      i
    ), Pu = null, (l & 335544064) === l ? (ta = Sy(t), n = 10262) : (ta = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, $y(Xi, function() {
      return Rs(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), qf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, u = it.p, it.p = 2, i = At, At |= 4;
      try {
        qy(t, e, l);
      } finally {
        At = i, it.p = u, P.T = n;
      }
    }
    wt = 1, qf ? Iu = yg(
      o,
      t.containerInfo,
      ta,
      Ds,
      Cs,
      Jy,
      Ns,
      Rs,
      Ky
    ) : (Ds(), Cs(), Ns());
  }
  function Ky(t) {
    if (wt !== 0) {
      var e = Sl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Jy() {
    wt === 3 && (wt = 0, u_(ou, Sl), wt = 4);
  }
  function Ds() {
    if (wt === 1) {
      wt = 0;
      var t = Sl, e = ou, l = Ul, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var u = it.p;
        it.p = 2;
        var i = At;
        At |= 4;
        try {
          li = wf = !1, l_(e, t, l), l = Ls;
          var o = P0(t.containerInfo), _ = l.focusedElem, T = l.selectionRange;
          if (o !== _ && _ && _.ownerDocument && I0(
            _.ownerDocument.documentElement,
            _
          )) {
            if (T !== null && nr(_)) {
              var M = T.start, R = T.end;
              if (R === void 0 && (R = M), "selectionStart" in _)
                _.selectionStart = M, _.selectionEnd = Math.min(
                  R,
                  _.value.length
                );
              else {
                var Y = _.ownerDocument || document, z = Y && Y.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), J = _.textContent.length, $ = Math.min(T.start, J), ot = T.end === void 0 ? $ : Math.min(T.end, J);
                  !N.extend && $ > ot && (o = ot, ot = $, $ = o);
                  var A = $0(
                    _,
                    $
                  ), E = $0(
                    _,
                    ot
                  );
                  if (A && E && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== E.node || N.focusOffset !== E.offset)) {
                    var C = Y.createRange();
                    C.setStart(A.node, A.offset), N.removeAllRanges(), $ > ot ? (N.addRange(C), N.extend(E.node, E.offset)) : (C.setEnd(E.node, E.offset), N.addRange(C));
                  }
                }
              }
            }
            for (Y = [], N = _; N = N.parentNode; )
              N.nodeType === 1 && Y.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < Y.length; _++) {
              var H = Y[_];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          oa = !!js, Ls = js = null;
        } finally {
          At = i, it.p = u, P.T = n;
        }
      }
      t.current = e, wt = 2;
    }
  }
  function Cs() {
    if (wt === 2) {
      wt = 0;
      var t = Sl, e = ou, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = it.p;
        it.p = 2;
        var u = At;
        At |= 4;
        try {
          Wd(t, e.alternate, e);
        } finally {
          At = u, it.p = n, P.T = l;
        }
      }
      wt = 3;
    }
  }
  function Ns() {
    if (wt === 4 || wt === 3) {
      wt = 0;
      var t = Iu;
      Iu = null, cv();
      var e = Sl, l = ou, n = Ul, u = o_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? wt = 5 : (wt = 0, ou = Sl = null, E_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (An = null), Xc(n), l = l.stateNode, Xe && typeof Xe.onCommitFiberRoot == "function")
        try {
          Xe.onCommitFiberRoot(
            za,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = P.T, i = it.p, it.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, _ = 0; _ < u.length; _++) {
            var T = u[_];
            o(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          P.T = l, it.p = i;
        }
      }
      if (u = Pu, o = ta, ta = null, u !== null && (Pu = null, o === null && (o = []), t !== null))
        for (T = 0; T < u.length; T++)
          l = (0, u[T])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Ul & 3) !== 0 && If(), Hl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ff ? ii++ : (ii = 0, Ff = e) : (ii = 0, Ff = null), fi(0);
    }
  }
  function E_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Va(e)));
  }
  function If() {
    return Iu !== null && (Iu.skipTransition(), Iu = null), Ds(), Cs(), Ns(), Rs();
  }
  function Rs() {
    if (wt !== 5) return !1;
    var t = Sl, e = Os;
    Os = 0;
    var l = Xc(Ul), n = P.T, u = it.p;
    try {
      it.p = 32 > l ? 32 : l, P.T = null, l = zs, zs = null;
      var i = Sl, o = Ul;
      if (wt = 0, ou = Sl = null, Ul = 0, (At & 6) !== 0) throw Error(f(331));
      var _ = At;
      if (At |= 4, c_(i.current), a_(
        i,
        i.current,
        o,
        l
      ), At = _, fi(0, !1), Xe && typeof Xe.onPostCommitFiberRoot == "function")
        try {
          Xe.onPostCommitFiberRoot(za, i);
        } catch {
        }
      return !0;
    } finally {
      it.p = u, P.T = n, E_(t, e);
    }
  }
  function O_(t, e, l) {
    e = al(l, e), e = Fr(t.stateNode, e, 2), t = gn(t, e, 2), t !== null && (Ma(t, 2), Hl(t));
  }
  function Ct(t, e, l) {
    if (t.tag === 3)
      O_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          O_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (An === null || !An.has(n))) {
            t = al(l, t), l = Td(2), n = gn(e, l, 2), n !== null && (pd(
              l,
              n,
              e,
              t
            ), Ma(n, 2), Hl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function xs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new wy();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (bs = !0, u.add(l), t = Fy.bind(null, t, e, l), e.then(t, t));
  }
  function Fy(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ut === t && (yt & l) === l && ((Zt === 4 || Zt === 3 && (yt & 62914560) === yt && 300 > Ge() - Zf) && (At & 2) === 0 ? la(t, 0) : Qf |= l, $u === yt && ($u = 0)), Hl(t);
  }
  function z_(t, e) {
    e === 0 && (e = s0()), t = kn(t, e), t !== null && (Ma(t, e), Hl(t));
  }
  function ky(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), z_(t, l);
  }
  function Wy(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, u = t.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(f(314));
    }
    n !== null && n.delete(e), z_(t, l);
  }
  function $y(t, e) {
    return Yc(t, e);
  }
  var ua = null, aa = null, Us = !1, Pf = !1, Hs = !1, Dn = 0;
  function Hl(t) {
    t !== aa && t.next === null && (aa === null ? ua = aa = t : aa = aa.next = t), Pf = !0, Us || (Us = !0, Py());
  }
  function fi(t, e) {
    if (!Hs && Pf) {
      Hs = !0;
      do
        for (var l = !1, n = ua; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var i = 0;
            else {
              var o = n.suspendedLanes, _ = n.pingedLanes;
              i = (1 << 31 - we(42 | t) + 1) - 1, i &= u & ~(o & ~_), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, C_(n, i));
          } else
            i = yt, i = Li(
              n,
              n === Ut ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Aa(n, i) || (l = !0, C_(n, i));
          n = n.next;
        }
      while (l);
      Hs = !1;
    }
  }
  function Iy() {
    A_();
  }
  function A_() {
    Pf = Us = !1;
    var t = 0;
    Dn !== 0 && sg() && (t = Dn);
    for (var e = Ge(), l = null, n = ua; n !== null; ) {
      var u = n.next, i = M_(n, e);
      i === 0 ? (n.next = null, l === null ? ua = u : l.next = u, u === null && (aa = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (Pf = !0)), n = u;
    }
    wt !== 0 && wt !== 5 || fi(t), Dn !== 0 && (Dn = 0);
  }
  function M_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - we(i), _ = 1 << o, T = u[o];
      T === -1 ? ((_ & l) === 0 || (_ & n) !== 0) && (u[o] = vv(_, e)) : T <= e && (t.expiredLanes |= _), i &= ~_;
    }
    if (e = Ut, l = yt, l = Li(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Bc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Aa(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Bc(n), Xc(l)) {
        case 2:
        case 8:
          l = f0;
          break;
        case 32:
          l = Xi;
          break;
        case 268435456:
          l = c0;
          break;
        default:
          l = Xi;
      }
      return n = D_.bind(null, t), l = Yc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Bc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function D_(t, e) {
    if (wt !== 0 && wt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (If() && t.callbackNode !== l)
      return null;
    var n = yt;
    return n = Li(
      t,
      t === Ut ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (d_(t, n, e), M_(t, Ge()), t.callbackNode != null && t.callbackNode === l ? D_.bind(null, t) : null);
  }
  function C_(t, e) {
    if (If()) return null;
    d_(t, e, !0);
  }
  function Py() {
    hg(function() {
      (At & 6) !== 0 ? Yc(
        i0,
        Iy
      ) : A_();
    });
  }
  function Ys() {
    if (Dn === 0) {
      var t = eu;
      t === 0 && (t = wi, wi <<= 1, (wi & 261888) === 0 && (wi = 256)), Dn = t;
    }
    return Dn;
  }
  function N_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fi(t);
  }
  function tg(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var i = N_(
        (u[ze] || null).action
      ), o = n.submitter;
      o && (e = (e = o[ze] || null) ? N_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var _ = new Ii(
        "action",
        "action",
        null,
        n,
        u
      );
      t.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Dn !== 0) {
                  var T = new FormData(u, o);
                  Lr(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: u.method,
                      action: i
                    },
                    null,
                    T
                  );
                }
              } else
                typeof i == "function" && (_.preventDefault(), T = new FormData(u, o), Lr(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: u.method,
                    action: i
                  },
                  i,
                  T
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Bs = 0; Bs < fr.length; Bs++) {
    var qs = fr[Bs], eg = qs.toLowerCase(), lg = qs[0].toUpperCase() + qs.slice(1);
    ml(
      eg,
      "on" + lg
    );
  }
  ml(lh, "onAnimationEnd"), ml(nh, "onAnimationIteration"), ml(uh, "onAnimationStart"), ml("dblclick", "onDoubleClick"), ml("focusin", "onFocus"), ml("focusout", "onBlur"), ml(oy, "onTransitionRun"), ml(hy, "onTransitionStart"), ml(dy, "onTransitionCancel"), ml(ah, "onTransitionEnd"), Mu("onMouseEnter", ["mouseout", "mouseover"]), Mu("onMouseLeave", ["mouseout", "mouseover"]), Mu("onPointerEnter", ["pointerout", "pointerover"]), Mu("onPointerLeave", ["pointerout", "pointerover"]), Kn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Kn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Kn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Kn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Kn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Kn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ci = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ng = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci)
  );
  function R_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], u = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var _ = n[o], T = _.instance, M = _.currentTarget;
            if (_ = _.listener, T !== i && u.isPropagationStopped())
              break t;
            i = _, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              ef(R);
            }
            u.currentTarget = null, i = T;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (_ = n[o], T = _.instance, M = _.currentTarget, _ = _.listener, T !== i && u.isPropagationStopped())
              break t;
            i = _, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              ef(R);
            }
            u.currentTarget = null, i = T;
          }
      }
    }
  }
  function mt(t, e) {
    var l = e[v0];
    l === void 0 && (l = e[v0] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (x_(e, t, 2, !1), l.add(n));
  }
  function Gs(t, e, l) {
    var n = 0;
    e && (n |= 4), x_(
      l,
      t,
      n,
      e
    );
  }
  var tc = "_reactListening" + Math.random().toString(36).slice(2);
  function Xs(t) {
    if (!t[tc]) {
      t[tc] = !0, S0.forEach(function(l) {
        l !== "selectionchange" && (ng.has(l) || Gs(l, !1, t), Gs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tc] || (e[tc] = !0, Gs("selectionchange", !1, e));
    }
  }
  function x_(t, e, l, n) {
    switch (pm(e)) {
      case 2:
        var u = kg;
        break;
      case 8:
        u = Wg;
        break;
      default:
        u = ao;
    }
    l = u.bind(
      null,
      e,
      l,
      t
    ), u = void 0, !Jc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), n ? u !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, l, !0) : u !== void 0 ? t.addEventListener(e, l, {
      passive: u
    }) : t.addEventListener(e, l, !1);
  }
  function ws(t, e, l, n, u) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var _ = n.stateNode.containerInfo;
          if (_ === u) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var T = o.tag;
              if ((T === 3 || T === 4) && o.stateNode.containerInfo === u)
                return;
              o = o.return;
            }
          for (; _ !== null; ) {
            if (o = Zn(_), o === null) return;
            if (T = o.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              n = i = o;
              continue t;
            }
            _ = _.parentNode;
          }
        }
        n = n.return;
      }
    x0(function() {
      var M = i, R = Zc(l), Y = [];
      t: {
        var z = ih.get(t);
        if (z !== void 0) {
          var N = Ii, J = t;
          switch (t) {
            case "keypress":
              if (Wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = Vv;
              break;
            case "focusin":
              J = "focus", N = $c;
              break;
            case "focusout":
              J = "blur", N = $c;
              break;
            case "beforeblur":
            case "afterblur":
              N = $c;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              N = Y0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Cv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = Kv;
              break;
            case lh:
            case nh:
            case uh:
              N = xv;
              break;
            case ah:
              N = Fv;
              break;
            case "scroll":
            case "scrollend":
              N = Mv;
              break;
            case "wheel":
              N = Wv;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Hv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = q0;
              break;
            case "submit":
              N = Qv;
              break;
            case "toggle":
            case "beforetoggle":
              N = Iv;
          }
          var $ = (e & 4) !== 0, ot = !$ && (t === "scroll" || t === "scrollend"), A = $ ? z !== null ? z + "Capture" : null : z;
          $ = [];
          for (var E = M, C; E !== null; ) {
            var H = E;
            if (C = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || C === null || A === null || (H = Na(E, A), H != null && $.push(
              ri(E, H, C)
            )), ot) break;
            E = E.return;
          }
          0 < $.length && (z = new N(
            z,
            J,
            null,
            l,
            R
          ), Y.push({ event: z, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== Qc && (J = l.relatedTarget || l.fromElement) && (Zn(J) || J[Ou]))
            break t;
          (z || N) && (J = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? Zn(N) : null, N !== null && (ot = s(N), $ = N.tag, N !== ot || $ !== 5 && $ !== 27 && $ !== 6) && (N = null)) : (z = null, N = M), z !== N && ($ = Y0, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && ($ = q0, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ot = z == null ? J : Ca(z), C = N == null ? J : Ca(N), J = new $(
            H,
            E + "leave",
            z,
            l,
            R
          ), J.target = ot, J.relatedTarget = C, H = null, Zn(R) === M && ($ = new $(
            A,
            E + "enter",
            N,
            l,
            R
          ), $.target = C, $.relatedTarget = ot, H = $), ot = H, $ = z && N ? k(
            z,
            N,
            ug
          ) : null, z !== null && U_(
            Y,
            J,
            z,
            $,
            !1
          ), N !== null && ot !== null && U_(
            Y,
            ot,
            N,
            $,
            !0
          )));
        }
        t: {
          if (z = M ? Ca(M) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var W = Z0;
          else if (L0(z))
            if (K0)
              W = cy;
            else {
              W = iy;
              var gt = ay;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Lc(M.elementType) && (W = Z0) : W = fy;
          if (W && (W = W(t, M))) {
            Q0(
              Y,
              W,
              l,
              R
            );
            break t;
          }
          gt && gt(t, z, M);
        }
        switch (gt = M ? Ca(M) : window, t) {
          case "focusin":
            (L0(gt) || gt.contentEditable === "true") && (Uu = gt, ur = M, Ga = null);
            break;
          case "focusout":
            Ga = ur = Uu = null;
            break;
          case "mousedown":
            ar = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ar = !1, th(Y, l, R);
            break;
          case "selectionchange":
            if (sy) break;
          case "keydown":
          case "keyup":
            th(Y, l, R);
        }
        var tt;
        if (Pc)
          t: {
            switch (t) {
              case "compositionstart":
                var ut = "onCompositionStart";
                break t;
              case "compositionend":
                ut = "onCompositionEnd";
                break t;
              case "compositionupdate":
                ut = "onCompositionUpdate";
                break t;
            }
            ut = void 0;
          }
        else
          xu ? V0(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (G0 && l.locale !== "ko" && (xu || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && xu && (tt = U0()) : (rn = R, Fc = "value" in rn ? rn.value : rn.textContent, xu = !0)), gt = ec(M, ut), 0 < gt.length && (ut = new B0(
          ut,
          t,
          null,
          l,
          R
        ), Y.push({ event: ut, listeners: gt }), tt ? ut.data = tt : (tt = j0(l), tt !== null && (ut.data = tt)))), (tt = ty ? ey(t, l) : ly(t, l)) && (ut = ec(M, "onBeforeInput"), 0 < ut.length && (gt = new B0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), Y.push({
          event: gt,
          listeners: ut
        }), gt.data = tt)), tg(
          Y,
          t,
          M,
          l,
          R
        );
      }
      R_(Y, e);
    });
  }
  function ri(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ec(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, i = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || i === null || (u = Na(t, l), u != null && n.unshift(
        ri(t, u, i)
      ), u = Na(t, e), u != null && n.push(
        ri(t, u, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ug(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function U_(t, e, l, n, u) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var _ = l, T = _.alternate, M = _.stateNode;
      if (_ = _.tag, T !== null && T === n) break;
      _ !== 5 && _ !== 26 && _ !== 27 || M === null || (T = M, u ? (M = Na(l, i), M != null && o.unshift(
        ri(l, M, T)
      )) : u || (M = Na(l, i), M != null && o.push(
        ri(l, M, T)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var ag = /\r\n?/g, ig = /\u0000|\uFFFD/g;
  function H_(t) {
    return (typeof t == "string" ? t : "" + t).replace(ag, `
`).replace(ig, "");
  }
  function Y_(t, e) {
    return e = H_(e), H_(t) === e;
  }
  function Nt(t, e, l, n, u, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Cu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Cu(t, "" + n);
        else return;
        break;
      case "className":
        Ji(t, "class", n);
        break;
      case "tabIndex":
        Ji(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ji(t, l, n);
        break;
      case "style":
        N0(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          Ji(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Nt(t, e, "name", u.name, u, null), Nt(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Nt(t, e, "encType", u.encType, u, null), Nt(t, e, "method", u.method, u, null), Nt(t, e, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = Ol);
        return;
      case "onScroll":
        n != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && mt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(f(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        l = Fi(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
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
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(l, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(l, n) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(l) : t.setAttribute(l, n);
        break;
      case "popover":
        mt("beforetoggle", t), mt("toggle", t), Ki(t, "popover", n);
        break;
      case "xlinkActuate":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Vl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Vl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Vl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Vl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Ki(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = zv.get(l) || l, Ki(t, l, n);
        else return;
    }
    Ot = !0;
  }
  function Vs(t, e, l, n, u, i) {
    switch (l) {
      case "style":
        N0(t, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (u.children != null) throw Error(f(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Cu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Cu(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && mt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && mt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Ol);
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
        if (!T0.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), i = l.slice(2, u ? l.length - 7 : void 0), e = t[ze] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, u);
              break t;
            }
            Ot = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Ki(t, l, n);
          }
        return;
    }
    Ot = !0;
  }
  function me(t, e, l) {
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
        mt("error", t), mt("load", t);
        var n = !1, u = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Nt(t, e, i, o, l, null);
              }
          }
        u && Nt(t, e, "srcSet", l.srcSet, l, null), n && Nt(t, e, "src", l.src, l, null);
        return;
      case "input":
        mt("invalid", t);
        var _ = i = o = u = null, T = null, M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var R = l[n];
            if (R != null)
              switch (n) {
                case "name":
                  u = R;
                  break;
                case "type":
                  o = R;
                  break;
                case "checked":
                  T = R;
                  break;
                case "defaultChecked":
                  M = R;
                  break;
                case "value":
                  i = R;
                  break;
                case "defaultValue":
                  _ = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Nt(t, e, n, R, l, null);
              }
          }
        A0(
          t,
          i,
          _,
          T,
          M,
          o,
          u,
          !1
        );
        return;
      case "select":
        mt("invalid", t), n = o = i = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (_ = l[u], _ != null))
            switch (u) {
              case "value":
                i = _;
                break;
              case "defaultValue":
                o = _;
                break;
              case "multiple":
                n = _;
              default:
                Nt(t, e, u, _, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Du(t, !!n, e, !1) : l != null && Du(t, !!n, l, !0);
        return;
      case "textarea":
        mt("invalid", t), i = u = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (_ = l[o], _ != null))
            switch (o) {
              case "value":
                n = _;
                break;
              case "defaultValue":
                u = _;
                break;
              case "children":
                i = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(f(91));
                break;
              default:
                Nt(t, e, o, _, l, null);
            }
        D0(t, n, u, i);
        return;
      case "option":
        for (T in l)
          if (l.hasOwnProperty(T) && (n = l[T], n != null))
            switch (T) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Nt(t, e, T, n, l, null);
            }
        return;
      case "dialog":
        mt("beforetoggle", t), mt("toggle", t), mt("cancel", t), mt("close", t);
        break;
      case "iframe":
      case "object":
        mt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ci.length; n++)
          mt(ci[n], t);
        break;
      case "image":
        mt("error", t), mt("load", t);
        break;
      case "details":
        mt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        mt("error", t), mt("load", t);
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
        for (M in l)
          if (l.hasOwnProperty(M) && (n = l[M], n != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(f(137, e));
              default:
                Nt(t, e, M, n, l, null);
            }
        return;
      default:
        if (Lc(e)) {
          for (R in l)
            l.hasOwnProperty(R) && (n = l[R], n !== void 0 && Vs(
              t,
              e,
              R,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (_ in l)
      l.hasOwnProperty(_) && (n = l[_], n != null && Nt(t, e, _, n, l, null));
  }
  var fg = {};
  function cg(t, e, l, n) {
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
        var u = null, i = null, o = null, _ = null, T = null, M = null, R = null;
        for (N in l) {
          var Y = l[N];
          if (l.hasOwnProperty(N) && Y != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = Y;
              default:
                n.hasOwnProperty(N) || Nt(t, e, N, null, n, Y);
            }
        }
        for (var z in n) {
          var N = n[z];
          if (Y = l[z], n.hasOwnProperty(z) && (N != null || Y != null))
            switch (z) {
              case "type":
                N !== Y && (Ot = !0), i = N;
                break;
              case "name":
                N !== Y && (Ot = !0), u = N;
                break;
              case "checked":
                N !== Y && (Ot = !0), M = N;
                break;
              case "defaultChecked":
                N !== Y && (Ot = !0), R = N;
                break;
              case "value":
                N !== Y && (Ot = !0), o = N;
                break;
              case "defaultValue":
                N !== Y && (Ot = !0), _ = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(f(137, e));
                break;
              default:
                N !== Y && Nt(
                  t,
                  e,
                  z,
                  N,
                  n,
                  Y
                );
            }
        }
        Vc(
          t,
          o,
          _,
          T,
          M,
          R,
          i,
          u
        );
        return;
      case "select":
        N = o = _ = z = null;
        for (i in l)
          if (T = l[i], l.hasOwnProperty(i) && T != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = T;
              default:
                n.hasOwnProperty(i) || Nt(
                  t,
                  e,
                  i,
                  null,
                  n,
                  T
                );
            }
        for (u in n)
          if (i = n[u], T = l[u], n.hasOwnProperty(u) && (i != null || T != null))
            switch (u) {
              case "value":
                i !== T && (Ot = !0), z = i;
                break;
              case "defaultValue":
                i !== T && (Ot = !0), _ = i;
                break;
              case "multiple":
                i !== T && (Ot = !0), o = i;
              default:
                i !== T && Nt(
                  t,
                  e,
                  u,
                  i,
                  n,
                  T
                );
            }
        e = _, l = o, n = N, z != null ? Du(t, !!l, z, !1) : !!n != !!l && (e != null ? Du(t, !!l, e, !0) : Du(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = z = null;
        for (_ in l)
          if (u = l[_], l.hasOwnProperty(_) && u != null && !n.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, _, null, n, u);
            }
        for (o in n)
          if (u = n[o], i = l[o], n.hasOwnProperty(o) && (u != null || i != null))
            switch (o) {
              case "value":
                u !== i && (Ot = !0), z = u;
                break;
              case "defaultValue":
                u !== i && (Ot = !0), N = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== i && Nt(t, e, o, u, n, i);
            }
        M0(t, z, N);
        return;
      case "option":
        for (var J in l)
          if (z = l[J], l.hasOwnProperty(J) && z != null && !n.hasOwnProperty(J))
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
                  n,
                  z
                );
            }
        for (T in n)
          if (z = n[T], N = l[T], n.hasOwnProperty(T) && z !== N && (z != null || N != null))
            switch (T) {
              case "selected":
                z !== N && (Ot = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Nt(
                  t,
                  e,
                  T,
                  z,
                  n,
                  N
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
        for (var $ in l)
          z = l[$], l.hasOwnProperty($) && z != null && !n.hasOwnProperty($) && Nt(t, e, $, null, n, z);
        for (M in n)
          if (z = n[M], N = l[M], n.hasOwnProperty(M) && z !== N && (z != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                Nt(
                  t,
                  e,
                  M,
                  z,
                  n,
                  N
                );
            }
        return;
      default:
        if (Lc(e)) {
          for (var ot in l)
            z = l[ot], l.hasOwnProperty(ot) && z !== void 0 && !n.hasOwnProperty(ot) && Vs(
              t,
              e,
              ot,
              void 0,
              n,
              z
            );
          for (R in n)
            z = n[R], N = l[R], !n.hasOwnProperty(R) || z === N || z === void 0 && N === void 0 || Vs(
              t,
              e,
              R,
              z,
              n,
              N
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Nt(t, e, A, null, n, z);
    for (Y in n)
      z = n[Y], N = l[Y], !n.hasOwnProperty(Y) || z === N || z == null && N == null || Nt(t, e, Y, z, n, N);
  }
  function B_(t) {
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
  function rg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], i = u.transferSize, o = u.initiatorType, _ = u.duration;
        if (i && _ && B_(o)) {
          for (o = 0, _ = u.responseEnd, n += 1; n < l.length; n++) {
            var T = l[n], M = T.startTime;
            if (M > _) break;
            var R = T.transferSize, Y = T.initiatorType;
            R && B_(Y) && (T = T.responseEnd, o += R * (T < _ ? 1 : (_ - M) / (T - M)));
          }
          if (--n, e += 8 * (i + o) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var js = null, Ls = null;
  function si(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function q_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function G_(t, e) {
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
  function X_(t, e, l, n) {
    return l = si(
      l
    ).createElement(t), l[se] = n, l[ze] = e, me(l, t, e), ee(l), l;
  }
  function Qs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Zs = null;
  function sg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Zs ? !1 : (Zs = t, !0) : (Zs = null, !1);
  }
  var Ks = typeof setTimeout == "function" ? setTimeout : void 0, og = typeof clearTimeout == "function" ? clearTimeout : void 0, w_ = typeof Promise == "function" ? Promise : void 0, V_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ks, hg = typeof queueMicrotask == "function" ? queueMicrotask : typeof w_ < "u" ? function(t) {
    return w_.resolve(null).then(t).catch(dg);
  } : Ks;
  function dg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Cn(t) {
    return t === "head";
  }
  function j_(t, e) {
    var l = e, n = 0;
    do {
      var u = l.nextSibling;
      if (t.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(u), ha(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          to(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, to(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, _ = i.nodeName;
            i[Da] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && to(t.ownerDocument.body);
      l = u;
    } while (l);
    ha(e);
  }
  function L_(t, e) {
    var l = t;
    t = 0;
    do {
      var n = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), n && n.nodeType === 8)
        if (l = n.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = n;
    } while (l);
  }
  function Q_(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var u = n = 0; u < e.length; u++) {
          var i = e[u];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Z_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function _g(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Js(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return _g(e, l, t);
  }
  function mg(t) {
    return t.documentElement.clientHeight;
  }
  function vg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function yg(t, e, l, n, u, i, o, _, T) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var z = M.defaultView, N = z.navigation && z.navigation.transition, J = M.fonts.status;
          n();
          var $ = [];
          if (J === "loaded" && (mg(M), M.fonts.status === "loading" && $.push(M.fonts.ready)), J = $.length, t !== null)
            for (var ot = t.suspenseyImages, A = 0, E = 0; E < ot.length; E++) {
              var C = ot[E];
              if (!C.complete) {
                var H = C.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += hm(C), A > uc) {
                    $.length = J;
                    break;
                  }
                  C = new Promise(
                    vg.bind(C)
                  ), $.push(C);
                }
              }
            }
          if (0 < $.length)
            return z = Promise.race([
              Promise.all($),
              new Promise(function(W) {
                return setTimeout(W, 500);
              })
            ]).then(u, u), (N ? Promise.allSettled([N.finished, z]) : z).then(i, i);
          if (u(), N)
            return N.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      M.__reactViewTransition = R;
      var Y = [];
      return R.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < z.length; N++) {
            var J = z[N], $ = J.effect, ot = $.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              Y.push(J), J = $.getKeyframes();
              for (var A = ot = void 0, E = !0, C = 0; C < J.length; C++) {
                var H = J[C], W = H.width;
                if (ot === void 0) ot = W;
                else if (ot !== W) {
                  E = !1;
                  break;
                }
                if (W = H.height, A === void 0) A = W;
                else if (A !== W) {
                  E = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              E && ot !== void 0 && A !== void 0 && ($.setKeyframes(J), E = getComputedStyle(
                $.target,
                $.pseudoElement
              ), E.width !== ot || E.height !== A) && (E = J[0], E.width = ot, E.height = A, E = J[J.length - 1], E.width = ot, E.height = A, $.setKeyframes(J));
            }
          }
          o();
        },
        function(z) {
          M.__reactViewTransition === R && (M.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && T(z);
          } finally {
            n(), u(), o();
          }
        }
      ), R.finished.finally(function() {
        for (var z = 0; z < Y.length; z++)
          Y[z].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), _();
      }), R;
    } catch {
      return n(), u(), o(), null;
    }
  }
  function hu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  hu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : B({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, hu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var i = l[u].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, hu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function K_(t) {
    return {
      name: t,
      group: new hu("group", t),
      imagePair: new hu("image-pair", t),
      old: new hu("old", t),
      new: new hu("new", t)
    };
  }
  function Fe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Fe.prototype.addEventListener = function(t, e, l) {
    var n = null, u = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (F_(i, t, e, l) === -1) {
        var o = this, _ = e;
        l != null && typeof l != "boolean" && l.once === !0 && (_ = function(T) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, T) : e.handleEvent(T);
        }), n !== null && (u = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = ia(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: _,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          gg,
          t,
          _,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function gg(t, e, l, n) {
    return x(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  Fe.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = F_(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var u = n[e];
      l = u.attachedListener;
      var i = u.cleanup;
      u = ia(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Sg,
        t,
        l,
        u
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function Sg(t, e, l, n) {
    return x(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function ia(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function J_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function F_(t, e, l, n) {
    if (t.length === 0) return -1;
    n = J_(n);
    for (var u = 0; u < t.length; u++) {
      var i = t[u];
      if (i.type === e && i.listener === l && J_(i.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  Fe.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = x(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.addEventListener(
            i.type,
            i.attachedListener,
            ia(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          i = l[u], n.removeEventListener(
            i.type,
            i.attachedListener,
            ia(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, Fe.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      k_,
      t,
      void 0,
      void 0
    );
  };
  function k_(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), Rg(t, e));
  }
  Fe.prototype.focusLast = function(t) {
    var e = [];
    S(
      this._fragmentFiber.child,
      !0,
      Fs,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !k_(e[l], t); l--) ;
  };
  function Fs(t, e) {
    return e.push(t), !1;
  }
  Fe.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = x(t), t = si(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      Tg,
      t,
      void 0,
      void 0
    ));
  };
  function Tg(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Fe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    );
  };
  function pg(t, e) {
    return t.tag === 6 || (t = x(t), e.observe(t)), !1;
  }
  Fe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        bg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Tl.length; l++) {
        var n = Tl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Tl[e++] = n;
      }
      Tl.length = e;
    }
  };
  function bg(t, e) {
    return t.tag === 6 || (t = x(t), e.unobserve(t)), !1;
  }
  var Tl = [], ks = !1;
  function Eg(t, e, l) {
    Tl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), ks || (ks = !0, xg(function() {
      ks = !1;
      var n = Tl;
      Tl = [];
      for (var u = 0; u < n.length; u++) {
        var i = n[u];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Fe.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Og,
      t,
      void 0,
      void 0
    ), t;
  };
  function Og(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = x(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Fe.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : x(e).getRootNode(t);
  }, Fe.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    S(
      this._fragmentFiber.child,
      !1,
      Fs,
      l,
      void 0,
      void 0
    );
    var n = x(e);
    if (l.length === 0) {
      if (l = n, D(this._fragmentFiber)) {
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
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var u = n = l.compareDocumentPosition(t);
      return l === t ? u = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = x(l).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = x(l[0]), u = x(l[l.length - 1]);
    var i = D(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), _ = u.compareDocumentPosition(t), T = o & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && u === t || T || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || zg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function zg(t, e, l, n, u) {
    var i = Zn(u);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = u.ownerDocument, u === i || u === i.documentElement || u === i.body;
      t: {
        for (i = e, e = b(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = k(
      l,
      i,
      G
    ), e === null ? e = !1 : (S(
      e,
      !0,
      L,
      i,
      l
    ), i = X, X = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = k(
      n,
      i,
      G
    ), e === null ? e = !1 : (S(
      e,
      !0,
      Q,
      i,
      n
    ), i = X, q = X = null, e = i !== null)), e) : !1;
  }
  function W_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Fe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      Fs,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = U(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || b(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = x(n), W_(t, l);
        return;
      }
      if (n = x(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var u = e[n];
      u.tag === 6 ? (u = x(u), W_(u, l)) : x(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Ag(t, e) {
    return t = x(t), $_(t, e), !1;
  }
  function $_(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function I_(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.addEventListener(
          u.type,
          u.attachedListener,
          ia(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, _ = 0; _ < Tl.length; _++) {
        var T = Tl[_];
        (T.fragmentInstance !== e || T.observer !== i || T.instance !== t) && (Tl[o++] = T);
      }
      Tl.length = o, i.observe(t);
    }), $_(t, e));
  }
  function Mg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          ia(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Eg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Ws(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ws(l), Zi(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function Dg(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Da])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = sl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Cg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function P_(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function $s(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Is(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Ng(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var n = function() {
        e(), l.removeEventListener("DOMContentLoaded", n);
      };
      l.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function sl(t) {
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
  var Ps = null;
  function tm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return sl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function em(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Rg(t, e) {
    function l() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return n;
  }
  function xg(t) {
    V_(function() {
      V_(function(e) {
        return t(e);
      });
    });
  }
  function lm(t, e, l) {
    switch (e = si(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(f(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(f(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(f(454));
        return t;
      default:
        throw Error(f(451));
    }
  }
  function nm(t, e, l) {
    for (var n in l) {
      var u = l[n];
      l.hasOwnProperty(n) && u != null && Nt(t, e, n, null, fg, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ol && (t.onclick = null), Zi(t);
  }
  function to(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Zi(t);
  }
  var ol = /* @__PURE__ */ new Map(), um = /* @__PURE__ */ new Set();
  function oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var tn = it.d;
  it.d = {
    f: Ug,
    r: Hg,
    D: Yg,
    C: Bg,
    L: qg,
    m: Gg,
    X: wg,
    S: Xg,
    M: Vg
  };
  function Ug() {
    var t = tn.f(), e = kf();
    return t || e;
  }
  function Hg(t) {
    var e = zu(t);
    e !== null && e.tag === 5 && e.type === "form" ? id(e) : tn.r(t);
  }
  var fa = typeof document > "u" ? null : document;
  function am(t, e, l) {
    var n = fa;
    if (n && typeof e == "string" && e) {
      var u = nl(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), um.has(u) || (um.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), me(e, "link", t), ee(e), n.head.appendChild(e)));
    }
  }
  function Yg(t) {
    tn.D(t), am("dns-prefetch", t, null);
  }
  function Bg(t, e) {
    tn.C(t, e), am("preconnect", t, e);
  }
  function qg(t, e, l) {
    tn.L(t, e, l);
    var n = fa;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + nl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + nl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + nl(
        l.imageSizes
      ) + '"]')) : u += '[href="' + nl(t) + '"]';
      var i = u;
      switch (e) {
        case "style":
          i = ca(t);
          break;
        case "script":
          i = ra(t);
      }
      if (!(ol.has(i) || (t = B(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), ol.set(i, t), n.querySelector(u) !== null || e === "style" && n.querySelector(hi(i)) || e === "script" && n.querySelector(di(i))))) {
        var o = n.createElement("link");
        me(o, "link", t), e === "style" && (o[Qi] = !0, o.onload = o.onerror = function() {
          g0(o);
        }), ee(o), n.head.appendChild(o);
      }
    }
  }
  function Gg(t, e) {
    tn.m(t, e);
    var l = fa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + nl(n) + '"][href="' + nl(t) + '"]', i = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ra(t);
      }
      if (!ol.has(i) && (t = B({ rel: "modulepreload", href: t }, e), ol.set(i, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(di(i)))
              return;
        }
        n = l.createElement("link"), me(n, "link", t), ee(n), l.head.appendChild(n);
      }
    }
  }
  function Xg(t, e, l) {
    tn.S(t, e, l);
    var n = fa;
    if (n && t) {
      var u = Au(n).hoistableStyles, i = ca(t);
      e = e || "default";
      var o = u.get(i);
      if (!o) {
        var _ = { loading: 0, preload: null };
        if (o = n.querySelector(
          hi(i)
        ))
          _.loading = 5;
        else {
          t = B(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = ol.get(i)) && eo(t, l);
          var T = o = n.createElement("link");
          ee(T), me(T, "link", t), T._p = new Promise(function(M, R) {
            T.onload = M, T.onerror = R;
          }), T.addEventListener("load", function() {
            _.loading |= 1;
          }), T.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, lc(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: _
        }, u.set(i, o);
      }
    }
  }
  function wg(t, e) {
    tn.X(t, e);
    var l = fa;
    if (l && t) {
      var n = Au(l).hoistableScripts, u = ra(t), i = n.get(u);
      i || (i = l.querySelector(di(u)), i || (t = B({ src: t, async: !0 }, e), (e = ol.get(u)) && lo(t, e), i = l.createElement("script"), ee(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function Vg(t, e) {
    tn.M(t, e);
    var l = fa;
    if (l && t) {
      var n = Au(l).hoistableScripts, u = ra(t), i = n.get(u);
      i || (i = l.querySelector(di(u)), i || (t = B({ src: t, async: !0, type: "module" }, e), (e = ol.get(u)) && lo(t, e), i = l.createElement("script"), ee(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function im(t, e, l, n) {
    var u = (u = an.current) ? oi(u) : null;
    if (!u) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = ca(l.href), e = Au(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = ca(l.href);
          var i = Au(
            u
          ).hoistableStyles, o = i.get(t);
          if (o || (u = u.ownerDocument || u, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = u.querySelector(
            hi(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = ol.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ol.set(t, i)), jg(
            u,
            t,
            i,
            o.state
          ))), e && n === null)
            throw Error(f(528, ""));
          return o;
        }
        if (e && n !== null)
          throw Error(f(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ra(l), e = Au(
          u
        ).hoistableScripts, n = e.get(l), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(f(444, t));
    }
  }
  function ca(t) {
    return 'href="' + nl(t) + '"';
  }
  function hi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function fm(t) {
    return B({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function jg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Qi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Qi] = !0, e.onload = e.onerror = g0.bind(null, e), me(e, "link", l), ee(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ra(t) {
    return '[src="' + nl(t) + '"]';
  }
  function di(t) {
    return "script[async]" + t;
  }
  function cm(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + nl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, ee(n), n;
          var u = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), ee(n), me(n, "style", u), lc(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = ca(l.href);
          var i = t.querySelector(
            hi(u)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ee(i), i;
          n = fm(l), (u = ol.get(u)) && eo(n, u), i = (t.ownerDocument || t).createElement("link"), ee(i);
          var o = i;
          return o._p = new Promise(function(_, T) {
            o.onload = _, o.onerror = T;
          }), me(i, "link", n), e.state.loading |= 4, lc(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ra(l.src), (u = t.querySelector(
            di(i)
          )) ? (e.instance = u, ee(u), u) : (n = l, (u = ol.get(i)) && (n = B({}, l), lo(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), ee(u), me(u, "link", n), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, lc(n, l.precedence, t));
    return e.instance;
  }
  function lc(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = n.length ? n[n.length - 1] : null, i = u, o = 0; o < n.length; o++) {
      var _ = n[o];
      if (_.dataset.precedence === e) i = _;
      else if (i !== u) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function eo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function lo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var nc = null;
  function rm(t, e, l) {
    if (nc === null) {
      var n = /* @__PURE__ */ new Map(), u = nc = /* @__PURE__ */ new Map();
      u.set(l, n);
    } else
      u = nc, n = u.get(l), n || (n = /* @__PURE__ */ new Map(), u.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), u = 0; u < l.length; u++) {
      var i = l[u];
      if (!(i[Da] || i[se] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var _ = n.get(o);
        _ ? _.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function no(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Lg(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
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
  function sm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function om(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function hm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function dm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += hm(e), t.suspenseyImages.push(e)), t = Kg.bind(t), e.decode().then(t, t));
  }
  function Qg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = ca(n.href), i = e.querySelector(
          hi(u)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = _i.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ee(i);
          return;
        }
        i = e.ownerDocument || e, n = fm(n), (u = ol.get(u)) && eo(n, u), i = i.createElement("link"), ee(i);
        var o = i;
        o._p = new Promise(function(_, T) {
          o.onload = _, o.onerror = T;
        }), me(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = _i.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var uc = 0;
  function Zg(t, e) {
    return t.stylesheets && t.count === 0 && ic(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && ic(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && uc === 0 && (uc = 62500 * rg());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && ic(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > uc ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(u);
      };
    } : null;
  }
  function _m(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ic(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function _i() {
    this.count--, _m(this);
  }
  function Kg() {
    this.imgCount--, _m(this);
  }
  var ac = null;
  function ic(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, ac = /* @__PURE__ */ new Map(), e.forEach(Jg, t), ac = null, _i.call(t));
  }
  function Jg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = ac.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), ac.set(t, l);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < u.length; i++) {
          var o = u[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      u = e.instance, o = u.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, u), l.set(o, u), this.count++, n = _i.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), i ? i.parentNode.insertBefore(u, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var sa = {
    $$typeof: nt,
    Provider: null,
    Consumer: null,
    _currentValue: Xl,
    _currentValue2: Xl,
    _threadCount: 0
  };
  function Fg(t, e, l, n, u, i, o, _, T) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qc(0), this.hiddenUpdates = qc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function mm(t, e, l, n, u, i, o, _, T, M, R, Y) {
    return t = new Fg(
      t,
      e,
      l,
      o,
      T,
      M,
      R,
      Y,
      _
    ), e = 1, i === !0 && (e |= 24), i = Ae(3, null, null, e), t.current = i, i.stateNode = t, e = gr(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, br(i), t;
  }
  function vm(t) {
    return t ? (t = Bu, t) : Bu;
  }
  function ym(t, e, l, n, u, i) {
    u = vm(u), n.context === null ? n.context = u : n.pendingContext = u, n = yn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = gn(t, n, e), l !== null && (Ne(l, t, e), Za(l, t, e));
  }
  function gm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function uo(t, e) {
    gm(t, e), (t = t.alternate) && gm(t, e);
  }
  function Sm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = kn(t, 67108864);
      e !== null && Ne(e, t, 67108864), uo(t, 67108864);
    }
  }
  function Tm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Je();
      e = Gc(e);
      var l = kn(t, e);
      l !== null && Ne(l, t, e), uo(t, e);
    }
  }
  var oa = !0;
  function kg(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = it.p;
    try {
      it.p = 2, ao(t, e, l, n);
    } finally {
      it.p = i, P.T = u;
    }
  }
  function Wg(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = it.p;
    try {
      it.p = 8, ao(t, e, l, n);
    } finally {
      it.p = i, P.T = u;
    }
  }
  function ao(t, e, l, n) {
    if (oa) {
      var u = io(n);
      if (u === null)
        ws(
          t,
          e,
          n,
          fc,
          l
        ), bm(t, n);
      else if (Ig(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (bm(t, n), e & 4 && -1 < $g.indexOf(t)) {
        for (; u !== null; ) {
          var i = zu(u);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Qn(i.pendingLanes);
                  if (o !== 0) {
                    var _ = i;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; o; ) {
                      var T = 1 << 31 - we(o);
                      _.entanglements[1] |= T, o &= ~T;
                    }
                    Hl(i), (At & 6) === 0 && (Kf = Ge() + 500, fi(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = kn(i, 2), _ !== null && Ne(_, i, 2), kf(), uo(i, 2);
            }
          if (i = io(n), i === null && ws(
            t,
            e,
            n,
            fc,
            l
          ), i === u) break;
          u = i;
        }
        u !== null && n.stopPropagation();
      } else
        ws(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function io(t) {
    return t = Zc(t), fo(t);
  }
  var fc = null;
  function fo(t) {
    if (fc = null, t = Zn(t), t !== null) {
      var e = s(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = d(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return fc = t, null;
  }
  function pm(t) {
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
        switch (rv()) {
          case i0:
            return 2;
          case f0:
            return 8;
          case Xi:
          case sv:
            return 32;
          case c0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var co = !1, Nn = null, Rn = null, xn = null, mi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), Un = [], $g = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function bm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Nn = null;
        break;
      case "dragenter":
      case "dragleave":
        Rn = null;
        break;
      case "mouseover":
      case "mouseout":
        xn = null;
        break;
      case "pointerover":
      case "pointerout":
        mi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vi.delete(e.pointerId);
    }
  }
  function yi(t, e, l, n, u, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [u]
    }, e !== null && (e = zu(e), e !== null && Sm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function Ig(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return Nn = yi(
          Nn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return Rn = yi(
          Rn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return xn = yi(
          xn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var i = u.pointerId;
        return mi.set(
          i,
          yi(
            mi.get(i) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return i = u.pointerId, vi.set(
          i,
          yi(
            vi.get(i) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Em(t) {
    var e = Zn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, m0(t.priority, function() {
              Tm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, m0(t.priority, function() {
              Tm(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function cc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = io(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Qc = n, l.target.dispatchEvent(n), Qc = null;
      } else
        return e = zu(l), e !== null && Sm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Om(t, e, l) {
    cc(t) && l.delete(e);
  }
  function Pg() {
    co = !1, Nn !== null && cc(Nn) && (Nn = null), Rn !== null && cc(Rn) && (Rn = null), xn !== null && cc(xn) && (xn = null), mi.forEach(Om), vi.forEach(Om);
  }
  function rc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, co || (co = !0, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      Pg
    )));
  }
  var sc = null;
  function zm(t) {
    sc !== t && (sc = t, m.unstable_scheduleCallback(
      m.unstable_NormalPriority,
      function() {
        sc === t && (sc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], u = t[e + 2];
          if (typeof n != "function") {
            if (fo(n || l) === null)
              continue;
            break;
          }
          var i = zu(l);
          i !== null && (t.splice(e, 3), e -= 3, Lr(
            i,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: n
            },
            n,
            u
          ));
        }
      }
    ));
  }
  function ha(t) {
    function e(T) {
      return rc(T, t);
    }
    Nn !== null && rc(Nn, t), Rn !== null && rc(Rn, t), xn !== null && rc(xn, t), mi.forEach(e), vi.forEach(e);
    for (var l = 0; l < Un.length; l++) {
      var n = Un[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Un.length && (l = Un[0], l.blockedOn === null); )
      Em(l), l.blockedOn === null && Un.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], i = l[n + 1], o = u[ze] || null;
        if (typeof i == "function")
          o || zm(l);
        else if (o) {
          var _ = null;
          if (i && i.hasAttribute("formAction")) {
            if (u = i, o = i[ze] || null)
              _ = o.formAction;
            else if (fo(u) !== null) continue;
          } else _ = o.action;
          typeof _ == "function" ? l[n + 1] = _ : (l.splice(n, 3), n -= 3), zm(l);
        }
      }
  }
  function Am() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return u = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      u !== null && (u(), u = null), n || setTimeout(l, 20);
    }
    function l() {
      if (!n && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), u !== null && (u(), u = null);
      };
    }
  }
  function ro(t) {
    this._internalRoot = t;
  }
  oc.prototype.render = ro.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = Je();
    ym(l, n, t, e, null, null);
  }, oc.prototype.unmount = ro.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      ym(t.current, 2, null, t, null, null), kf(), e[Ou] = null;
    }
  };
  function oc(t) {
    this._internalRoot = t;
  }
  oc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = _0();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Un.length && e !== 0 && e < Un[l].priority; l++) ;
      Un.splice(l, 0, t), l === 0 && Em(t);
    }
  };
  var Mm = a.version;
  if (Mm !== "19.3.1")
    throw Error(
      f(
        527,
        Mm,
        "19.3.1"
      )
    );
  it.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var t2 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var hc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hc.isDisabled && hc.supportsFiber)
      try {
        za = hc.inject(
          t2
        ), Xe = hc;
      } catch {
      }
  }
  return gi.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", u = vd, i = yd, o = gd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = mm(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      u,
      i,
      o,
      Am
    ), t[Ou] = e.current, Xs(t), new ro(e);
  }, gi.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, u = "", i = vd, o = yd, _ = gd, T = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (_ = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), e = mm(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      u,
      T,
      i,
      o,
      _,
      Am
    ), e.context = vm(null), l = e.current, n = Je(), n = Gc(n), u = yn(n), u.callback = null, gn(l, u, n), l = n, e.current.lanes = l, Ma(e, l), Hl(e), t[Ou] = e.current, Xs(t), new oc(e);
  }, gi.version = "19.3.1", gi;
}
var Ym;
function s2() {
  if (Ym) return oo.exports;
  Ym = 1;
  function m() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m);
      } catch (a) {
        console.error(a);
      }
  }
  return m(), oo.exports = r2(), oo.exports;
}
var o2 = s2(), vo = { exports: {} }, Si = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bm;
function h2() {
  if (Bm) return Si;
  Bm = 1;
  var m = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function c(f, r, s) {
    var h = null;
    if (s !== void 0 && (h = "" + s), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      s = {};
      for (var d in r)
        d !== "key" && (s[d] = r[d]);
    } else s = r;
    return r = s.ref, {
      $$typeof: m,
      type: f,
      key: h,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return Si.Fragment = a, Si.jsx = c, Si.jsxs = c, Si;
}
var qm;
function d2() {
  return qm || (qm = 1, vo.exports = h2()), vo.exports;
}
var ae = d2();
function en(m) {
  if (m === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return m;
}
function f1(m, a) {
  m.prototype = Object.create(a.prototype), m.prototype.constructor = m, m.__proto__ = a;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var tl = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ai = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, wo, ye, Xt, dl = 1e8, xt = 1 / dl, zo = Math.PI * 2, _2 = zo / 4, m2 = 0, c1 = Math.sqrt, v2 = Math.cos, y2 = Math.sin, ie = function(a) {
  return typeof a == "string";
}, Kt = function(a) {
  return typeof a == "function";
}, nn = function(a) {
  return typeof a == "number";
}, Vo = function(a) {
  return typeof a > "u";
}, Gl = function(a) {
  return typeof a == "object";
}, Ue = function(a) {
  return a !== !1;
}, jo = function() {
  return typeof window < "u";
}, dc = function(a) {
  return Kt(a) || ie(a);
}, r1 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Te = Array.isArray, g2 = /random\([^)]+\)/g, S2 = /,\s*/g, Gm = /(?:-?\.?\d|\.)+/gi, s1 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, _a = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, yo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, o1 = /[+-]=-?[.\d]+/, T2 = /[^,'"\[\]\s]+/gi, p2 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, jt, Yl, Ao, Lo, el = {}, yc = {}, h1, d1 = function(a) {
  return (yc = Sa(a, el)) && qe;
}, Qo = function(a, c) {
  return console.warn("Invalid property", a, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Mi = function(a, c) {
  return !c && console.warn(a);
}, _1 = function(a, c) {
  return a && (el[a] = c) && yc && (yc[a] = c) || el;
}, Di = function() {
  return 0;
}, b2 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, _c = {
  suppressEvents: !0,
  kill: !1
}, E2 = {
  suppressEvents: !0
}, Zo = {}, Gn = [], Mo = {}, m1, We = {}, go = {}, Xm = 30, mc = [], Ko = "", Jo = function(a) {
  var c = a[0], f, r;
  if (Gl(c) || Kt(c) || (a = [a]), !(f = (c._gsap || {}).harness)) {
    for (r = mc.length; r-- && !mc[r].targetTest(c); )
      ;
    f = mc[r];
  }
  for (r = a.length; r--; )
    a[r] && (a[r]._gsap || (a[r]._gsap = new q1(a[r], f))) || a.splice(r, 1);
  return a;
}, yu = function(a) {
  return a._gsap || Jo(_l(a))[0]._gsap;
}, v1 = function(a, c, f) {
  return (f = a[c]) && Kt(f) ? a[c]() : Vo(f) && a.getAttribute && a.getAttribute(c) || f;
}, He = function(a, c) {
  return (a = a.split(",")).forEach(c) || a;
}, Ft = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Vt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, va = function(a, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return a = parseFloat(a), f === "+" ? a + r : f === "-" ? a - r : f === "*" ? a * r : a / r;
}, O2 = function(a, c) {
  for (var f = c.length, r = 0; a.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, gc = function() {
  var a = Gn.length, c = Gn.slice(0), f, r;
  for (Mo = {}, Gn.length = 0, f = 0; f < a; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Fo = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, y1 = function(a, c, f, r) {
  Gn.length && !ye && gc(), a.render(c, f, !!(ye && c < 0 && Fo(a))), Gn.length && !ye && gc();
}, g1 = function(a) {
  var c = parseFloat(a);
  return (c || c === 0) && (a + "").match(T2).length < 2 ? c : ie(a) ? a.trim() : a;
}, S1 = function(a) {
  return a;
}, ll = function(a, c) {
  for (var f in c)
    f in a || (a[f] = c[f]);
  return a;
}, z2 = function(a) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && a || r === "ease" || (c[r] = f[r]);
  };
}, Sa = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, wm = function m(a, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (a[f] = Gl(c[f]) ? m(a[f] || (a[f] = {}), c[f]) : c[f]);
  return a;
}, Sc = function(a, c) {
  var f = {}, r;
  for (r in a)
    r in c || (f[r] = a[r]);
  return f;
}, Ei = function(a) {
  var c = a.parent || jt, f = a.keyframes ? z2(Te(a.keyframes)) : ll;
  if (Ue(a.inherit))
    for (; c; )
      f(a, c.vars.defaults), c = c.parent || c._dp;
  return a;
}, A2 = function(a, c) {
  for (var f = a.length, r = f === c.length; r && f-- && a[f] === c[f]; )
    ;
  return f < 0;
}, T1 = function(a, c, f, r, s) {
  var h = a[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = a[f], a[f] = c), c._next ? c._next._prev = c : a[r] = c, c._prev = h, c.parent = c._dp = a, c;
}, Ac = function(a, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : a[f] === c && (a[f] = h), h ? h._prev = s : a[r] === c && (a[r] = s), c._next = c._prev = c.parent = null;
}, wn = function(a, c) {
  a.parent && (!c || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, gu = function(a, c) {
  if (a && (!c || c._end > a._dur || c._start < 0))
    for (var f = a; f; )
      f._dirty = 1, f = f.parent;
  return a;
}, M2 = function(a) {
  for (var c = a.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return a;
}, Do = function(a, c, f, r) {
  return a._startAt && (ye ? a._startAt.revert(_c) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(c, !0, r));
}, D2 = function m(a) {
  return !a || a._ts && m(a.parent);
}, Vm = function(a) {
  return a._repeat ? Ta(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Ta = function(a, c) {
  var f = Math.floor(a = Vt(a / c));
  return a && f === a ? f - 1 : f;
}, Tc = function(a, c) {
  return (a - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, Mc = function(a) {
  return a._end = Vt(a._start + (a._tDur / Math.abs(a._ts || a._rts || xt) || 0));
}, Dc = function(a, c) {
  var f = a._dp;
  return f && f.smoothChildTiming && a._ts && (a._start = Vt(f._time - (a._ts > 0 ? c / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - c) / -a._ts)), Mc(a), f._dirty || gu(f, a)), a;
}, p1 = function(a, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < a._time && (c._dur || !c.add)) && (f = Tc(a.rawTime(), c), (!c._dur || Yi(0, c.totalDuration(), f) - c._tTime > xt) && c.render(f, !0)), gu(a, c)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (f = a; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    a._zTime = -xt;
  }
}, Bl = function(a, c, f, r) {
  return c.parent && wn(c), c._start = Vt((nn(f) ? f : !f && pc(c) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : f || a !== jt ? hl(a, f, c) : a._time) + c._delay), c._end = Vt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), T1(a, c, "_first", "_last", a._sort ? "_start" : 0), pc(c) || (a._recent = c), r || p1(a, c), a._ts < 0 && Dc(a, a._tTime), a;
}, b1 = function(a, c) {
  return (el.ScrollTrigger || Qo("scrollTrigger", c)) && el.ScrollTrigger.create(c, a);
}, E1 = function(a, c, f, r, s) {
  if (Wo(a, c, s), !a._initted)
    return 1;
  if (!f && a._pt && !ye && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && m1 !== $e.frame)
    return Gn.push(a), a._lazy = [s, r], 1;
}, C2 = function m(a) {
  var c = a.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || m(c));
}, pc = function(a) {
  var c = a.data;
  return c === "isFromStart" || c === "isStart";
}, N2 = function(a, c, f, r) {
  var s = a.ratio, h = c < 0 || !c && (!a._start && C2(a) && !(!a._initted && pc(a)) || (a._ts < 0 || a._dp._ts < 0) && !pc(a)) ? 0 : 1, d = a._rDelay, v = 0, g, y, S;
  if (d && a._repeat && (v = Yi(0, a._tDur, c), y = Ta(v, d), a._yoyo && y & 1 && (h = 1 - h), y !== Ta(a._tTime, d) && (s = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== s || ye || r || a._zTime === xt || !c && a._zTime) {
    if (!a._initted && E1(a, c, r, f, v))
      return;
    for (S = a._zTime, a._zTime = c || (f ? xt : 0), f || (f = c && !S), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = v, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && Do(a, c, f, !0), a._onUpdate && !f && Ie(a, "onUpdate"), v && a._repeat && !f && a.parent && Ie(a, "onRepeat"), (c >= a._tDur || c < 0) && a.ratio === h && (h && wn(a, 1), !f && !ye && (Ie(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = c);
}, R2 = function(a, c, f) {
  var r;
  if (f > c)
    for (r = a._first; r && r._start <= f; ) {
      if (r.data === "isPause" && r._start > c)
        return r;
      r = r._next;
    }
  else
    for (r = a._last; r && r._start >= f; ) {
      if (r.data === "isPause" && r._start < c)
        return r;
      r = r._prev;
    }
}, pa = function(a, c, f, r) {
  var s = a._repeat, h = Vt(c) || 0, d = a._tTime / a._tDur;
  return d && !r && (a._time *= h / a._dur), a._dur = h, a._tDur = s ? s < 0 ? 1e10 : Vt(h * (s + 1) + a._rDelay * s) : h, d > 0 && !r && Dc(a, a._tTime = a._tDur * d), a.parent && Mc(a), f || gu(a.parent, a), a;
}, jm = function(a) {
  return a instanceof xe ? gu(a) : pa(a, a._dur);
}, x2 = {
  _start: 0,
  endTime: Di,
  totalDuration: Di
}, hl = function m(a, c, f) {
  var r = a.labels, s = a._recent || x2, h = a.duration() >= dl ? s.endTime(!1) : a._dur, d, v, g;
  return ie(c) && (isNaN(c) || c in r) ? (v = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), v === "<" || v === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (v === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (v = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (v = v / 100 * (Te(f) ? f[0] : f).totalDuration()), d > 1 ? m(a, c.substr(0, d - 1), f) + v : h + v)) : c == null ? h : +c;
}, Oi = function(a, c, f) {
  var r = nn(c[1]), s = (r ? 2 : 1) + (a < 2 ? 0 : 1), h = c[s], d, v;
  if (r && (h.duration = c[1]), h.parent = f, a) {
    for (d = h, v = f; v && !("immediateRender" in d); )
      d = v.vars.defaults || {}, v = Ue(v.vars.inherit) && v.parent;
    h.immediateRender = Ue(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new Pt(c[0], h, c[s + 1]);
}, Ln = function(a, c) {
  return a || a === 0 ? c(a) : c;
}, Yi = function(a, c, f) {
  return f < a ? a : f > c ? c : f;
}, Se = function(a, c) {
  return !ie(a) || !(c = p2.exec(a)) ? "" : c[1];
}, U2 = function(a, c, f) {
  return Ln(f, function(r) {
    return Yi(a, c, r);
  });
}, Co = [].slice, O1 = function(a, c) {
  return a && Gl(a) && "length" in a && (!c && !a.length || a.length - 1 in a && Gl(a[0])) && !a.nodeType && a !== Yl;
}, H2 = function(a, c, f) {
  return f === void 0 && (f = []), a.forEach(function(r) {
    var s;
    return ie(r) && !c || O1(r, 1) ? (s = f).push.apply(s, _l(r)) : f.push(r);
  }) || f;
}, _l = function(a, c, f) {
  return Xt && !c && Xt.selector ? Xt.selector(a) : ie(a) && !f && (Ao || !ba()) ? Co.call((c || Lo).querySelectorAll(a), 0) : Te(a) ? H2(a, f) : O1(a) ? Co.call(a, 0) : a ? [a] : [];
}, No = function(a) {
  return a = _l(a)[0] || Mi("Invalid scope") || {}, function(c) {
    var f = a.current || a.nativeElement || a;
    return _l(c, f.querySelectorAll ? f : f === a ? Mi("Invalid scope") || Lo.createElement("div") : a);
  };
}, z1 = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, A1 = function(a) {
  if (Kt(a))
    return a;
  var c = Gl(a) ? a : {
    each: a
  }, f = Su(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, v = isNaN(r) || d, g = c.axis, y = r, S = r;
  return ie(r) ? y = S = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && v && (y = r[0], S = r[1]), function(b, D, U) {
    var p = (U || c).length, x = h[p], X, q, L, Q, G, k, B, j, Z;
    if (!x) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, dl])[1], !Z) {
        for (B = -dl; B < (B = U[Z++].getBoundingClientRect().left) && Z < p; )
          ;
        Z < p && Z--;
      }
      for (x = h[p] = [], X = v ? Math.min(Z, p) * y - 0.5 : r % Z, q = Z === dl ? 0 : v ? p * S / Z - 0.5 : r / Z | 0, B = 0, j = dl, k = 0; k < p; k++)
        L = k % Z - X, Q = q - (k / Z | 0), x[k] = G = g ? Math.abs(g === "y" ? Q : L) : c1(L * L + Q * Q), G > B && (B = G), G < j && (j = G);
      r === "random" && z1(x), x.max = B - j, x.min = j, x.v = p = (parseFloat(c.amount) || parseFloat(c.each) * (Z > p ? p - 1 : g ? g === "y" ? p / Z : Z : Math.max(Z, p / Z)) || 0) * (r === "edges" ? -1 : 1), x.b = p < 0 ? s - p : s, x.u = Se(c.amount || c.each) || 0, f = f && p < 0 ? J2(f) : f;
    }
    return p = (x[b] - x.min) / x.max || 0, Vt(x.b + (f ? f(p) : p) * x.v) + x.u;
  };
}, Ro = function(a) {
  var c = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(f) {
    var r = Vt(Math.round(parseFloat(f) / a) * a * c);
    return (r - r % 1) / c + (nn(f) ? 0 : Se(f));
  };
}, M1 = function(a, c) {
  var f = Te(a), r, s;
  return !f && Gl(a) && (r = f = a.radius || dl, a.values ? (a = _l(a.values), (s = !nn(a[0])) && (r *= r)) : a = Ro(a.increment)), Ln(c, f ? Kt(a) ? function(h) {
    return s = a(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), v = parseFloat(s ? h.y : 0), g = dl, y = 0, S = a.length, b, D; S--; )
      s ? (b = a[S].x - d, D = a[S].y - v, b = b * b + D * D) : b = Math.abs(a[S] - d), b < g && (g = b, y = S);
    return y = !r || g <= r ? a[y] : h, s || y === h || nn(h) ? y : y + Se(h);
  } : Ro(a));
}, D1 = function(a, c, f, r) {
  return Ln(Te(a) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return Te(a) ? a[~~(Math.random() * a.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((a - f / 2 + Math.random() * (c - a + f * 0.99)) / f) * f * r) / r;
  });
}, Y2 = function() {
  for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, B2 = function(a, c) {
  return function(f) {
    return a(parseFloat(f)) + (c || Se(f));
  };
}, q2 = function(a, c, f) {
  return N1(a, c, 0, 1, f);
}, C1 = function(a, c, f) {
  return Ln(f, function(r) {
    return a[~~c(r)];
  });
}, G2 = function m(a, c, f) {
  var r = c - a;
  return Te(a) ? C1(a, m(0, a.length), c) : Ln(f, function(s) {
    return (r + (s - a) % r) % r + a;
  });
}, X2 = function m(a, c, f) {
  var r = c - a, s = r * 2;
  return Te(a) ? C1(a, m(0, a.length - 1), c) : Ln(f, function(h) {
    return h = (s + (h - a) % s) % s || 0, a + (h > r ? s - h : h);
  });
}, Ci = function(a) {
  return a.replace(g2, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(S2);
    return D1(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, N1 = function(a, c, f, r, s) {
  var h = c - a, d = r - f;
  return Ln(s, function(v) {
    return f + ((v - a) / h * d || 0);
  });
}, w2 = function m(a, c, f, r) {
  var s = isNaN(a + c) ? 0 : function(D) {
    return (1 - D) * a + D * c;
  };
  if (!s) {
    var h = ie(a), d = {}, v, g, y, S, b;
    if (f === !0 && (r = 1) && (f = null), h)
      a = {
        p: a
      }, c = {
        p: c
      };
    else if (Te(a) && !Te(c)) {
      for (y = [], S = a.length, b = S - 2, g = 1; g < S; g++)
        y.push(m(a[g - 1], a[g]));
      S--, s = function(U) {
        U *= S;
        var p = Math.min(b, ~~U);
        return y[p](U - p);
      }, f = c;
    } else r || (a = Sa(Te(a) ? [] : {}, a));
    if (!y) {
      for (v in c)
        ko.call(d, a, v, "get", c[v]);
      s = function(U) {
        return Po(U, d) || (h ? a.p : a);
      };
    }
  }
  return Ln(f, s);
}, Lm = function(a, c, f) {
  var r = a.labels, s = dl, h, d, v;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (v = h, s = d);
  return v;
}, Ie = function(a, c, f) {
  var r = a.vars, s = r[c], h = Xt, d = a._ctx, v, g, y;
  if (s)
    return v = r[c + "Params"], g = r.callbackScope || a, f && Gn.length && gc(), d && (Xt = d), y = v ? s.apply(g, v) : s.call(g), Xt = h, y;
}, pi = function(a) {
  return wn(a), a.scrollTrigger && a.scrollTrigger.kill(!!ye), a.progress() < 1 && Ie(a, "onInterrupt"), a;
}, ma, R1 = [], x1 = function(a) {
  if (a)
    if (a = !a.name && a.default || a, jo() || a.headless) {
      var c = a.name, f = Kt(a), r = c && !f && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Di,
        render: Po,
        add: ko,
        kill: nS,
        modifier: lS,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: Io,
        aliases: {},
        register: 0
      };
      if (ba(), a !== r) {
        if (We[c])
          return;
        ll(r, ll(Sc(a, s), h)), Sa(r.prototype, Sa(s, Sc(a, h))), We[r.prop = c] = r, a.targetTest && (mc.push(r), Zo[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      _1(c, r), a.register && a.register(qe, r, Ye);
    } else
      R1.push(a);
}, Ht = 255, bi = {
  aqua: [0, Ht, Ht],
  lime: [0, Ht, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Ht],
  navy: [0, 0, 128],
  white: [Ht, Ht, Ht],
  olive: [128, 128, 0],
  yellow: [Ht, Ht, 0],
  orange: [Ht, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Ht, 0, 0],
  pink: [Ht, 192, 203],
  cyan: [0, Ht, Ht],
  transparent: [Ht, Ht, Ht, 0]
}, So = function(a, c, f) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? c + (f - c) * a * 6 : a < 0.5 ? f : a * 3 < 2 ? c + (f - c) * (2 / 3 - a) * 6 : c) * Ht + 0.5 | 0;
}, U1 = function(a, c, f) {
  var r = a ? nn(a) ? [a >> 16, a >> 8 & Ht, a & Ht] : 0 : bi.black, s, h, d, v, g, y, S, b, D, U;
  if (!r) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), bi[a])
      r = bi[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + s + s + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return r = parseInt(a.substr(1, 6), 16), [r >> 16, r >> 8 & Ht, r & Ht, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), r = [a >> 16, a >> 8 & Ht, a & Ht];
    } else if (a.substr(0, 3) === "hsl") {
      if (r = U = a.match(Gm), !c)
        v = +r[0] % 360 / 360, g = +r[1] / 100, y = +r[2] / 100, h = y <= 0.5 ? y * (g + 1) : y + g - y * g, s = y * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = So(v + 1 / 3, s, h), r[1] = So(v, s, h), r[2] = So(v - 1 / 3, s, h);
      else if (~a.indexOf("="))
        return r = a.match(s1), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = a.match(Gm) || bi.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Ht, h = r[1] / Ht, d = r[2] / Ht, S = Math.max(s, h, d), b = Math.min(s, h, d), y = (S + b) / 2, S === b ? v = g = 0 : (D = S - b, g = y > 0.5 ? D / (2 - S - b) : D / (S + b), v = S === s ? (h - d) / D + (h < d ? 6 : 0) : S === h ? (d - s) / D + 2 : (s - h) / D + 4, v *= 60), r[0] = ~~(v + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(y * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, H1 = function(a) {
  var c = [], f = [], r = -1;
  return a.split(Xn).forEach(function(s) {
    var h = s.match(_a) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Qm = function(a, c, f) {
  var r = "", s = (a + r).match(Xn), h = c ? "hsla(" : "rgba(", d = 0, v, g, y, S;
  if (!s)
    return a;
  if (s = s.map(function(b) {
    return (b = U1(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (y = H1(a), v = f.c, v.join(r) !== y.c.join(r)))
    for (g = a.replace(Xn, "1").split(_a), S = g.length - 1; d < S; d++)
      r += g[d] + (~v.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (y.length ? y : s.length ? s : f).shift());
  if (!g)
    for (g = a.split(Xn), S = g.length - 1; d < S; d++)
      r += g[d] + s[d];
  return r + g[S];
}, Xn = (function() {
  var m = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in bi)
    m += "|" + a + "\\b";
  return new RegExp(m + ")", "gi");
})(), V2 = /hsl[a]?\(/, Y1 = function(a) {
  var c = a.join(" "), f;
  if (Xn.lastIndex = 0, Xn.test(c))
    return f = V2.test(c), a[1] = Qm(a[1], f), a[0] = Qm(a[0], f, H1(a[1])), !0;
}, Ni, $e = (function() {
  var m = Date.now, a = 500, c = 33, f = m(), r = f, s = 1e3 / 240, h = s, d = [], v, g, y, S, b, D, U = function p(x) {
    var X = m() - r, q = x === !0, L, Q, G, k;
    if ((X > a || X < 0) && (f += X - c), r += X, G = r - f, L = G - h, (L > 0 || q) && (k = ++S.frame, b = G - S.time * 1e3, S.time = G = G / 1e3, h += L + (L >= s ? 0 : s - L), Q = 1), q || (v = g(p)), Q)
      for (D = 0; D < d.length; D++)
        d[D](G, b, k, x);
  };
  return S = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(x) {
      return b / (1e3 / (x || 60));
    },
    wake: function() {
      h1 && (!Ao && jo() && (Yl = Ao = window, Lo = Yl.document || {}, el.gsap = qe, (Yl.gsapVersions || (Yl.gsapVersions = [])).push(qe.version), d1(yc || Yl.GreenSockGlobals || !Yl.gsap && Yl || {}), R1.forEach(x1)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, v && S.sleep(), g = y || function(x) {
        return setTimeout(x, h - S.time * 1e3 + 1 | 0);
      }, Ni = 1, U(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(v), Ni = 0, g = Di;
    },
    lagSmoothing: function(x, X) {
      a = x || 1 / 0, c = Math.min(X || 33, a);
    },
    fps: function(x) {
      s = 1e3 / (x || 240), h = S.time * 1e3 + s;
    },
    add: function(x, X, q) {
      var L = X ? function(Q, G, k, B) {
        x(Q, G, k, B), S.remove(L);
      } : x;
      return S.remove(x), d[q ? "unshift" : "push"](L), ba(), L;
    },
    remove: function(x, X) {
      ~(X = d.indexOf(x)) && d.splice(X, 1) && D >= X && D--;
    },
    _listeners: d
  }, S;
})(), ba = function() {
  return !Ni && $e.wake();
}, St = {}, j2 = /^[\d.\-M][\d.\-,\s]/, L2 = /["']/g, Q2 = function(a) {
  for (var c = {}, f = a.substr(1, a.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, v, g; s < h; s++)
    v = f[s], d = s !== h - 1 ? v.lastIndexOf(",") : v.length, g = v.substr(0, d), c[r] = isNaN(g) ? g.replace(L2, "").trim() : +g, r = v.substr(d + 1).trim();
  return c;
}, Z2 = function(a) {
  var c = a.indexOf("(") + 1, f = a.indexOf(")"), r = a.indexOf("(", c);
  return a.substring(c, ~r && r < f ? a.indexOf(")", f + 1) : f);
}, K2 = function(a) {
  var c = (a + "").split("("), f = St[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~a.indexOf("{") ? [Q2(c[1])] : Z2(a).split(",").map(g1)) : St._CE && j2.test(a) ? St._CE("", a) : f;
}, J2 = function(a) {
  return function(c) {
    return 1 - a(1 - c);
  };
}, Su = function(a, c) {
  return a && (Kt(a) ? a : St[a] || K2(a)) || c;
}, pu = function(a, c, f, r) {
  f === void 0 && (f = function(v) {
    return 1 - c(1 - v);
  }), r === void 0 && (r = function(v) {
    return v < 0.5 ? c(v * 2) / 2 : 1 - c((1 - v) * 2) / 2;
  });
  var s = {
    easeIn: c,
    easeOut: f,
    easeInOut: r
  }, h;
  return He(a, function(d) {
    St[d] = el[d] = s, St[h = d.toLowerCase()] = f;
    for (var v in s)
      St[h + (v === "easeIn" ? ".in" : v === "easeOut" ? ".out" : ".inOut")] = St[d + "." + v] = s[v];
  }), s;
}, B1 = function(a) {
  return function(c) {
    return c < 0.5 ? (1 - a(1 - c * 2)) / 2 : 0.5 + a((c - 0.5) * 2) / 2;
  };
}, To = function m(a, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (a ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / zo * (Math.asin(1 / r) || 0), d = function(y) {
    return y === 1 ? 1 : r * Math.pow(2, -10 * y) * y2((y - h) * s) + 1;
  }, v = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : B1(d);
  return s = zo / s, v.config = function(g, y) {
    return m(a, g, y);
  }, v;
}, po = function m(a, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = a === "out" ? f : a === "in" ? function(s) {
    return 1 - f(1 - s);
  } : B1(f);
  return r.config = function(s) {
    return m(a, s);
  }, r;
};
He("Linear,Quad,Cubic,Quart,Quint,Strong", function(m, a) {
  var c = a < 5 ? a + 1 : a;
  pu(m + ",Power" + (c - 1), a ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
St.Linear.easeNone = St.none = St.Linear.easeIn;
pu("Elastic", To("in"), To("out"), To());
(function(m, a) {
  var c = 1 / a, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? m * d * d : d < f ? m * Math.pow(d - 1.5 / a, 2) + 0.75 : d < r ? m * (d -= 2.25 / a) * d + 0.9375 : m * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  pu("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
pu("Expo", function(m) {
  return Math.pow(2, 10 * (m - 1)) * m + m * m * m * m * m * m * (1 - m);
});
pu("Circ", function(m) {
  return -(c1(1 - m * m) - 1);
});
pu("Sine", function(m) {
  return m === 1 ? 1 : -v2(m * _2) + 1;
});
pu("Back", po("in"), po("out"), po());
St.SteppedEase = St.steps = el.SteppedEase = {
  config: function(a, c) {
    a === void 0 && (a = 1);
    var f = 1 / a, r = a + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - xt;
    return function(d) {
      return ((r * Yi(0, h, d) | 0) + s) * f;
    };
  }
};
Ai.ease = St["quad.out"];
He("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(m) {
  return Ko += m + "," + m + "Params,";
});
var q1 = function(a, c) {
  this.id = m2++, a._gsap = this, this.target = a, this.harness = c, this.get = c ? c.get : v1, this.set = c ? c.getSetter : Io;
}, Ri = /* @__PURE__ */ (function() {
  function m(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, pa(this, +c.duration, 1, 1), this.data = c.data, Xt && (this._ctx = Xt, Xt.data.push(this)), Ni || $e.wake();
  }
  var a = m.prototype;
  return a.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, a.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, pa(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(f, r) {
    if (ba(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Dc(this, f), !s._dp || s.parent || p1(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Bl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === xt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), y1(this, f, r)), this;
  }, a.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Vm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, a.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Vm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? Ta(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -xt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? Tc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -xt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Yi(-Math.abs(this._delay), d, s), r !== !1), Mc(this), M2(this);
  }, a.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        ba(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== xt, h;
        if (s)
          for (this._tTime -= xt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + xt) {
              s = !1;
              break;
            }
            h = h._next;
          }
        this.totalTime(r, s);
      }
    return this;
  }, a.startTime = function(f) {
    if (arguments.length) {
      this._start = Vt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Bl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(f) {
    return this._start + (Ue(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Tc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, a.revert = function(f) {
    f === void 0 && (f = E2);
    var r = ye;
    return ye = f, Fo(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), ye = r, this;
  }, a.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, a.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, jm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, jm(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, a.seek = function(f, r) {
    return this.totalTime(hl(this, f), Ue(r));
  }, a.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, Ue(r)), this._dur || (this._zTime = -xt), this;
  }, a.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, a.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, a.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -xt : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -xt, this;
  }, a.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - xt);
  }, a.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, a.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Kt(f) ? f : S1, v = function() {
        var y = r.then;
        r.then = null, s && s(), Kt(d) && (d = d(r)) && (d.then || d === r) && (r.then = y), h(d), r.then = y;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? v() : r._prom = v;
    });
  }, a.kill = function() {
    pi(this);
  }, m;
})();
ll(Ri.prototype, {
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
  _zTime: -xt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var xe = /* @__PURE__ */ (function(m) {
  f1(a, m);
  function a(f, r) {
    var s;
    return f === void 0 && (f = {}), s = m.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = Ue(f.sortChildren), jt && Bl(f.parent || jt, en(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && b1(en(s), f.scrollTrigger), s;
  }
  var c = a.prototype;
  return c.to = function(r, s, h) {
    return Oi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Oi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Oi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, Ei(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new Pt(r, s, hl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Bl(this, Pt.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, v, g, y) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = y, h.parent = this, new Pt(r, h, hl(this, v)), this;
  }, c.staggerFrom = function(r, s, h, d, v, g, y) {
    return h.runBackwards = 1, Ei(h).immediateRender = Ue(h.immediateRender), this.staggerTo(r, s, h, d, v, g, y);
  }, c.staggerFromTo = function(r, s, h, d, v, g, y, S) {
    return d.startAt = h, Ei(d).immediateRender = Ue(d.immediateRender), this.staggerTo(r, s, d, v, g, y, S);
  }, c.render = function(r, s, h) {
    var d = this._time, v = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = r <= 0 ? 0 : Vt(r), S = this._zTime < 0 != r < 0 && (this._initted || !g), b, D, U, p, x, X, q, L, Q, G, k, B;
    if (this !== jt && y > v && r >= 0 && (y = v), y !== this._tTime || h || S) {
      if (d !== this._time && g && (y += this._time - d, r += this._time - d), b = y, Q = this._start, L = this._ts, X = !L, S && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (k = this._yoyo, x = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(x * 100 + r, s, h);
        if (b = Vt(y % x), y === v ? (p = this._repeat, b = g) : (G = Vt(y / x), p = ~~G, p && p === G && (b = g, p--), b > g && (b = g)), G = Ta(this._tTime, x), !d && this._tTime && G !== p && this._tTime - G * x - this._dur <= 0 && (G = p), k && p & 1 && (b = g - b, B = 1), p !== G && !this._lock) {
          var j = k && G & 1, Z = j === (k && p & 1);
          if (p < G && (j = !j), d = j ? 0 : y % g ? g : y, this._lock = 1, this.render(d || (B ? 0 : Vt(p * x)), s, !g)._lock = 0, this._tTime = y, !s && this.parent && Ie(this, "onRepeat"), this.vars.repeatRefresh && !B && (this.invalidate()._lock = 1, G = p), d && d !== this._time || X !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, v = this._tDur, Z && (this._lock = 2, d = j ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !B && this.invalidate()), this._lock = 0, !this._ts && !X)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (q = R2(this, Vt(d), Vt(b)), q && (y -= b - (b = q._start))), this._tTime = y, this._time = b, this._act = !!L, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && y && g && !s && !G && (Ie(this, "onStart"), this._tTime !== y))
        return this;
      if (b >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || b >= D._start) && D._ts && q !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (b - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (b - D._start) * D._ts, s, h), b !== this._time || !this._ts && !X) {
              q = 0, U && (y += this._zTime = -xt);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var I = r < 0 ? r : b; D; ) {
          if (U = D._prev, (D._act || I <= D._end) && D._ts && q !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (I - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (I - D._start) * D._ts, s, h || ye && Fo(D)), b !== this._time || !this._ts && !X) {
              q = 0, U && (y += this._zTime = I ? -xt : xt);
              break;
            }
          }
          D = U;
        }
      }
      if (q && !s && (this.pause(), q.render(b >= d ? 0 : -xt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = Q, Mc(this), this.render(r, s, h);
      this._onUpdate && !s && Ie(this, "onUpdate", !0), (y === v && this._tTime >= this.totalDuration() || !y && d) && (Q === this._start || Math.abs(L) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (y === v && this._ts > 0 || !y && this._ts < 0) && wn(this, 1), !s && !(r < 0 && !d) && (y || d || !v) && (Ie(this, y === v && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < v && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (nn(s) || (s = hl(this, s, r)), !(r instanceof Ri)) {
      if (Te(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (ie(r))
        return this.addLabel(r, s);
      if (Kt(r))
        r = Pt.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Bl(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -dl);
    for (var v = [], g = this._first; g; )
      g._start >= d && (g instanceof Pt ? s && v.push(g) : (h && v.push(g), r && v.push.apply(v, g.getChildren(!0, s, h)))), g = g._next;
    return v;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return ie(r) ? this.removeLabel(r) : Kt(r) ? this.killTweensOf(r) : (r.parent === this && Ac(this, r), r === this._recent && (this._recent = this._last), gu(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Vt($e.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), m.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = hl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = Pt.delayedCall(0, s || Di, h);
    return d.data = "isPause", this._hasPause = 1, Bl(this, d, hl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = hl(this, r); s; )
      s._start === r && s.data === "isPause" && wn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), v = d.length; v--; )
      Yn !== d[v] && d[v].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = _l(r), v = this._first, g = nn(s), y; v; )
      v instanceof Pt ? O2(v._targets, d) && (g ? (!Yn || v._initted && v._ts) && v.globalTime(0) <= s && v.globalTime(v.totalDuration()) > s : !s || v.isActive()) && h.push(v) : (y = v.getTweensOf(d, s)).length && h.push.apply(h, y), v = v._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = hl(h, r), v = s, g = v.startAt, y = v.onStart, S = v.onStartParams, b = v.immediateRender, D, U = Pt.to(h, ll({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || xt,
      onStart: function() {
        if (h.pause(), !D) {
          var x = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== x && pa(U, x, 0, 1).render(U._time, !0, !0), D = 1;
        }
        y && y.apply(U, S || []);
      }
    }, s));
    return b ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, ll({
      startAt: {
        time: hl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), Lm(this, hl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), Lm(this, hl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + xt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, v = this.labels, g;
    for (r = Vt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in v)
        v[g] >= h && (v[g] += r);
    return gu(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return m.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), gu(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, v = dl, g, y, S;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (S = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), y = d._start, y > v && h._sort && d._ts && !h._lock ? (h._lock = 1, Bl(h, d, y - d._delay, 1)._lock = 0) : v = y, y < 0 && d._ts && (s -= y, (!S && !h._dp || S && S.smoothChildTiming) && (h._start += Vt(y / h._ts), h._time -= y, h._tTime -= y), h.shiftChildren(-y, !1, -1 / 0), v = 0), d._end > s && d._ts && (s = d._end), d = g;
      pa(h, h === jt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(r) {
    if (jt._ts && (y1(jt, Tc(r, jt)), m1 = $e.frame), $e.frame >= Xm) {
      Xm += tl.autoSleep || 120;
      var s = jt._first;
      if ((!s || !s._ts) && tl.autoSleep && $e._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || $e.sleep();
      }
    }
  }, a;
})(Ri);
ll(xe.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var F2 = function(a, c, f, r, s, h, d) {
  var v = new Ye(this._pt, a, c, 0, 1, j1, null, s), g = 0, y = 0, S, b, D, U, p, x, X, q;
  for (v.b = f, v.e = r, f += "", r += "", (X = ~r.indexOf("random(")) && (r = Ci(r)), h && (q = [f, r], h(q, a, c), f = q[0], r = q[1]), b = f.match(yo) || []; S = yo.exec(r); )
    U = S[0], p = r.substring(g, S.index), D ? D = (D + 1) % 5 : p.substr(-5) === "rgba(" && (D = 1), U !== b[y++] && (x = parseFloat(b[y - 1]) || 0, v._pt = {
      _next: v._pt,
      p: p || y === 1 ? p : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: x,
      c: U.charAt(1) === "=" ? va(x, U) - x : parseFloat(U) - x,
      m: D && D < 4 ? Math.round : 0
    }, g = yo.lastIndex);
  return v.c = g < r.length ? r.substring(g, r.length) : "", v.fp = d, (o1.test(r) || X) && (v.e = 0), this._pt = v, v;
}, ko = function(a, c, f, r, s, h, d, v, g, y) {
  Kt(r) && (r = r(s || 0, a, h));
  var S = a[c], b = f !== "get" ? f : Kt(S) ? g ? a[c.indexOf("set") || !Kt(a["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : a[c]() : S, D = Kt(S) ? g ? P2 : w1 : $o, U;
  if (ie(r) && (~r.indexOf("random(") && (r = Ci(r)), r.charAt(1) === "=" && (U = va(b, r) + (Se(b) || 0), (U || U === 0) && (r = U))), !y || b !== r || xo)
    return !isNaN(b * r) && r !== "" ? (U = new Ye(this._pt, a, c, +b || 0, r - (b || 0), typeof S == "boolean" ? eS : V1, 0, D), g && (U.fp = g), d && U.modifier(d, this, a), this._pt = U) : (!S && !(c in a) && Qo(c, r), F2.call(this, a, c, b, r, D, v || tl.stringFilter, g));
}, k2 = function(a, c, f, r, s) {
  if (Kt(a) && (a = zi(a, s, c, f, r)), !Gl(a) || a.style && a.nodeType || Te(a) || r1(a))
    return ie(a) ? zi(a, s, c, f, r) : a;
  var h = {}, d;
  for (d in a)
    h[d] = zi(a[d], s, c, f, r);
  return h;
}, G1 = function(a, c, f, r, s, h) {
  var d, v, g, y;
  if (We[a] && (d = new We[a]()).init(s, d.rawVars ? c[a] : k2(c[a], r, s, h, f), f, r, h) !== !1 && (f._pt = v = new Ye(f._pt, s, a, 0, 1, d.render, d, 0, d.priority), f !== ma))
    for (g = f._ptLookup[f._targets.indexOf(s)], y = d._props.length; y--; )
      g[d._props[y]] = v;
  return d;
}, Yn, xo, Wo = function m(a, c, f) {
  var r = a.vars, s = r.ease, h = r.startAt, d = r.immediateRender, v = r.lazy, g = r.onUpdate, y = r.runBackwards, S = r.yoyoEase, b = r.keyframes, D = r.autoRevert, U = a._dur, p = a._startAt, x = a._targets, X = a.parent, q = X && X.data === "nested" ? X.vars.targets : x, L = a._overwrite === "auto" && !wo, Q = a.timeline, G = r.easeReverse || S, k, B, j, Z, I, at, ct, rt, dt, nt, w, F, K;
  if (Q && (!b || !s) && (s = "none"), a._ease = Su(s, Ai.ease), a._rEase = G && (Su(G) || a._ease), a._from = !Q && !!r.runBackwards, a._from && (a.ratio = 1), !Q || b && !r.stagger) {
    if (rt = x[0] ? yu(x[0]).harness : 0, F = rt && r[rt.prop], k = Sc(r, Zo), p && (p._zTime < 0 && p.progress(1), c < 0 && y && d && !D ? p.render(-1, !0) : p.revert(y && U ? _c : b2), p._lazy = 0), h) {
      if (wn(a._startAt = Pt.set(x, ll({
        data: "isStart",
        overwrite: !1,
        parent: X,
        immediateRender: !0,
        lazy: !p && Ue(v),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return Ie(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (ye || !d && !D) && a._startAt.revert(_c), d && U && c <= 0 && f <= 0) {
        c && (a._zTime = c);
        return;
      }
    } else if (y && U && !p) {
      if (c && (d = !1), j = ll({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !p && Ue(v),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: X
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, k), F && (j[rt.prop] = F), wn(a._startAt = Pt.set(x, j)), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (ye ? a._startAt.revert(_c) : a._startAt.render(-1, !0)), a._zTime = c, !d)
        m(a._startAt, xt, xt);
      else if (!c)
        return;
    }
    for (a._pt = a._ptCache = 0, v = U && Ue(v) || v && !U, B = 0; B < x.length; B++) {
      if (I = x[B], ct = I._gsap || Jo(x)[B]._gsap, a._ptLookup[B] = nt = {}, Mo[ct.id] && Gn.length && gc(), w = q === x ? B : q.indexOf(I), rt && (dt = new rt()).init(I, F || k, a, w, q) !== !1 && (a._pt = Z = new Ye(a._pt, I, dt.name, 0, 1, dt.render, dt, 0, dt.priority), dt._props.forEach(function(Tt) {
        nt[Tt] = Z;
      }), dt.priority && (at = 1)), !rt || F)
        for (j in k)
          We[j] && (dt = G1(j, k, a, w, I, q)) ? dt.priority && (at = 1) : nt[j] = Z = ko.call(a, I, j, "get", k[j], w, q, 0, r.stringFilter);
      a._op && a._op[B] && a.kill(I, a._op[B]), L && a._pt && (Yn = a, jt.killTweensOf(I, nt, a.globalTime(c)), K = !a.parent, Yn = 0), a._pt && v && (Mo[ct.id] = 1);
    }
    at && L1(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !K, b && c <= 0 && Q.render(dl, !0, !0);
}, W2 = function(a, c, f, r, s, h, d, v) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[c], y, S, b, D;
  if (!g)
    for (g = a._ptCache[c] = [], b = a._ptLookup, D = a._targets.length; D--; ) {
      if (y = b[D][c], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== c && y.fp !== c; )
          y = y._next;
      if (!y)
        return xo = 1, a.vars[c] = "+=0", Wo(a, d), xo = 0, v ? Mi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (D = g.length; D--; )
    S = g[D], y = S._pt || S, y.s = (r || r === 0) && !s ? r : y.s + (r || 0) + h * y.c, y.c = f - y.s, S.e && (S.e = Ft(f) + Se(S.e)), S.b && (S.b = y.s + Se(S.b));
}, $2 = function(a, c) {
  var f = a[0] ? yu(a[0]).harness : 0, r = f && f.aliases, s, h, d, v;
  if (!r)
    return c;
  s = Sa({}, c);
  for (h in r)
    if (h in s)
      for (v = r[h].split(","), d = v.length; d--; )
        s[v[d]] = s[h];
  return s;
}, I2 = function(a, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (Te(c))
    d = f[a] || (f[a] = []), c.forEach(function(v, g) {
      return d.push({
        t: g / (c.length - 1) * 100,
        v,
        e: s
      });
    });
  else
    for (h in c)
      d = f[h] || (f[h] = []), h === "ease" || d.push({
        t: parseFloat(a),
        v: c[h],
        e: s
      });
}, zi = function(a, c, f, r, s) {
  return Kt(a) ? a.call(c, f, r, s) : ie(a) && ~a.indexOf("random(") ? Ci(a) : a;
}, bc = Ko + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", X1 = {};
He(bc + ",id,stagger,delay,duration,paused,scrollTrigger", function(m) {
  return X1[m] = 1;
});
bc = bc.split(",");
var Pt = /* @__PURE__ */ (function(m) {
  f1(a, m);
  function a(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = m.call(this, h ? r : Ei(r)) || this;
    var v = d.vars, g = v.duration, y = v.delay, S = v.immediateRender, b = v.stagger, D = v.overwrite, U = v.keyframes, p = v.defaults, x = v.scrollTrigger, X = r.parent || jt, q = (Te(f) || r1(f) ? nn(f[0]) : "length" in r) ? [f] : _l(f), L, Q, G, k, B, j, Z, I;
    if (d._targets = q.length ? Jo(q) : Mi("GSAP target " + f + " not found. https://gsap.com", !tl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || b || dc(g) || dc(y)) {
      r = d.vars;
      var at = r.easeReverse || r.yoyoEase;
      if (L = d.timeline = new xe({
        data: "nested",
        defaults: p || {},
        targets: X && X.data === "nested" ? X.vars.targets : q
      }), L.kill(), L.parent = L._dp = en(d), L._start = 0, b || dc(g) || dc(y)) {
        if (k = q.length, Z = b && A1(b), Gl(b))
          for (B in b)
            ~bc.indexOf(B) && (I || (I = {}), I[B] = b[B]);
        for (Q = 0; Q < k; Q++)
          G = Sc(r, X1), G.stagger = 0, at && (G.easeReverse = at), I && Sa(G, I), j = q[Q], G.duration = +zi(g, en(d), Q, j, q), G.delay = (+zi(y, en(d), Q, j, q) || 0) - d._delay, !b && k === 1 && G.delay && (d._delay = y = G.delay, d._start += y, G.delay = 0), L.to(j, G, Z ? Z(Q, j, q) : 0), L._ease = St.none;
        L.duration() ? g = y = 0 : d.timeline = 0;
      } else if (U) {
        Ei(ll(L.vars.defaults, {
          ease: "none"
        })), L._ease = Su(U.ease || r.ease || "none");
        var ct = 0, rt, dt, nt;
        if (Te(U))
          U.forEach(function(w) {
            return L.to(q, w, ">");
          }), L.duration();
        else {
          G = {};
          for (B in U)
            B === "ease" || B === "easeEach" || I2(B, U[B], G, U.easeEach);
          for (B in G)
            for (rt = G[B].sort(function(w, F) {
              return w.t - F.t;
            }), ct = 0, Q = 0; Q < rt.length; Q++)
              dt = rt[Q], nt = {
                ease: dt.e,
                duration: (dt.t - (Q ? rt[Q - 1].t : 0)) / 100 * g
              }, nt[B] = dt.v, L.to(q, nt, ct), ct += nt.duration;
          L.duration() < g && L.to({}, {
            duration: g - L.duration()
          });
        }
      }
      g || d.duration(g = L.duration());
    } else
      d.timeline = 0;
    return D === !0 && !wo && (Yn = en(d), jt.killTweensOf(q), Yn = 0), Bl(X, en(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (S || !g && !U && d._start === Vt(X._time) && Ue(S) && D2(en(d)) && X.data !== "nested") && (d._tTime = -xt, d.render(Math.max(0, -y) || 0)), x && b1(en(d), x), d;
  }
  var c = a.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, v = this._tDur, g = this._dur, y = r < 0, S = r > v - xt && !y ? v : r < xt ? 0 : r, b, D, U, p, x, X, q, L;
    if (!g)
      N2(this, r, s, h);
    else if (S !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (b = S, L = this.timeline, this._repeat) {
        if (p = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(p * 100 + r, s, h);
        if (b = Vt(S % p), S === v ? (U = this._repeat, b = g) : (x = Vt(S / p), U = ~~x, U && U === x ? (b = g, U--) : b > g && (b = g)), X = this._yoyo && U & 1, X && (b = g - b), x = Ta(this._tTime, p), b === d && !h && this._initted && U === x)
          return this._tTime = S, this;
        U !== x && this.vars.repeatRefresh && !X && !this._lock && b !== p && this._initted && (this._lock = h = 1, this.render(Vt(p * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (E1(this, y ? r : b, h, s, S))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== x))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var Q = b < d;
        if (Q !== this._inv) {
          var G = Q ? d : g - d;
          this._inv = Q, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = G ? (Q ? -1 : 1) / G : 0, this._invScale = Q ? -this.ratio : 1 - this.ratio, this._invEase = Q ? this._rEase : this._ease;
        }
        this.ratio = q = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = q = this._ease(b / g);
      if (this._from && (this.ratio = q = 1 - q), this._tTime = S, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && S && !s && !x && (Ie(this, "onStart"), this._tTime !== S))
        return this;
      for (D = this._pt; D; )
        D.r(q, D.d), D = D._next;
      L && L.render(r < 0 ? r : L._dur * L._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (y && Do(this, r, s, h), Ie(this, "onUpdate")), this._repeat && U !== x && this.vars.onRepeat && !s && this.parent && Ie(this, "onRepeat"), (S === this._tDur || !S) && this._tTime === S && (y && !this._onUpdate && Do(this, r, !0, !0), (r || !g) && (S === this._tDur && this._ts > 0 || !S && this._ts < 0) && wn(this, 1), !s && !(y && !d) && (S || d || X) && (Ie(this, S === v ? "onComplete" : "onReverseComplete", !0), this._prom && !(S < v && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), m.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, v) {
    Ni || $e.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || Wo(this, g), y = this._ease(g / this._dur), W2(this, r, s, h, d, y, g, v) ? this.resetTo(r, s, h, d, 1) : (Dc(this, 0), this.parent || T1(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? pi(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ye), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Yn && Yn.vars.overwrite !== !0)._first || pi(this), this.parent && h !== this.timeline.totalDuration() && pa(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, v = r ? _l(r) : d, g = this._ptLookup, y = this._pt, S, b, D, U, p, x, X;
    if ((!s || s === "all") && A2(d, v))
      return s === "all" && (this._pt = 0), pi(this);
    for (S = this._op = this._op || [], s !== "all" && (ie(s) && (p = {}, He(s, function(q) {
      return p[q] = 1;
    }), s = p), s = $2(d, s)), X = d.length; X--; )
      if (~v.indexOf(d[X])) {
        b = g[X], s === "all" ? (S[X] = s, U = b, D = {}) : (D = S[X] = S[X] || {}, U = s);
        for (p in U)
          x = b && b[p], x && ((!("kill" in x.d) || x.d.kill(p) === !0) && Ac(this, x, "_pt"), delete b[p]), D !== "all" && (D[p] = 1);
      }
    return this._initted && !this._pt && y && pi(this), this;
  }, a.to = function(r, s) {
    return new a(r, s, arguments[2]);
  }, a.from = function(r, s) {
    return Oi(1, arguments);
  }, a.delayedCall = function(r, s, h, d) {
    return new a(s, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: r,
      onComplete: s,
      onReverseComplete: s,
      onCompleteParams: h,
      onReverseCompleteParams: h,
      callbackScope: d
    });
  }, a.fromTo = function(r, s, h) {
    return Oi(2, arguments);
  }, a.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new a(r, s);
  }, a.killTweensOf = function(r, s, h) {
    return jt.killTweensOf(r, s, h);
  }, a;
})(Ri);
ll(Pt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
He("staggerTo,staggerFrom,staggerFromTo", function(m) {
  Pt[m] = function() {
    var a = new xe(), c = Co.call(arguments, 0);
    return c.splice(m === "staggerFromTo" ? 5 : 4, 0, 0), a[m].apply(a, c);
  };
});
var $o = function(a, c, f) {
  return a[c] = f;
}, w1 = function(a, c, f) {
  return a[c](f);
}, P2 = function(a, c, f, r) {
  return a[c](r.fp, f);
}, tS = function(a, c, f) {
  return a.setAttribute(c, f);
}, Io = function(a, c) {
  return Kt(a[c]) ? w1 : Vo(a[c]) && a.setAttribute ? tS : $o;
}, V1 = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e6) / 1e6, c);
}, eS = function(a, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * a), c);
}, j1 = function(a, c) {
  var f = c._pt, r = "";
  if (!a && c.b)
    r = c.b;
  else if (a === 1 && c.e)
    r = c.e;
  else {
    for (; f; )
      r = f.p + (f.m ? f.m(f.s + f.c * a) : Math.round((f.s + f.c * a) * 1e4) / 1e4) + r, f = f._next;
    r += c.c;
  }
  c.set(c.t, c.p, r, c);
}, Po = function(a, c) {
  for (var f = c._pt; f; )
    f.r(a, f.d), f = f._next;
}, lS = function(a, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(a, c, f), s = h;
}, nS = function(a) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === a && !c.op || c.op === a ? Ac(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, uS = function(a, c, f, r) {
  r.mSet(a, c, r.m.call(r.tween, f, r.mt), r);
}, L1 = function(a) {
  for (var c = a._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  a._pt = s;
}, Ye = /* @__PURE__ */ (function() {
  function m(c, f, r, s, h, d, v, g, y) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || V1, this.d = v || this, this.set = g || $o, this.pr = y || 0, this._next = c, c && (c._prev = this);
  }
  var a = m.prototype;
  return a.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = uS, this.m = f, this.mt = s, this.tween = r;
  }, m;
})();
He(Ko + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(m) {
  return Zo[m] = 1;
});
el.TweenMax = el.TweenLite = Pt;
el.TimelineLite = el.TimelineMax = xe;
jt = new xe({
  sortChildren: !1,
  defaults: Ai,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
tl.stringFilter = Y1;
var Tu = [], vc = {}, aS = [], Zm = 0, iS = 0, bo = function(a) {
  return (vc[a] || aS).map(function(c) {
    return c();
  });
}, xi = function() {
  var a = Date.now(), c = [];
  a - Zm > 2 && (bo("matchMediaInit"), Tu.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, v, g;
    for (d in r)
      h = Yl.matchMedia(r[d]).matches, h && (v = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), v && c.push(f));
  }), bo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), Zm = a, bo("matchMedia"));
}, Q1 = /* @__PURE__ */ (function() {
  function m(c, f) {
    this.selector = f && No(f), this.data = [], this._r = [], this.isReverted = !1, this.id = iS++, c && this.add(c);
  }
  var a = m.prototype;
  return a.add = function(f, r, s) {
    Kt(f) && (s = r, r = f, f = Kt);
    var h = this, d = function() {
      var g = Xt, y = h.selector, S;
      return g && g !== h && g.data.push(h), s && (h.selector = No(s)), Xt = h, S = r.apply(h, arguments), Kt(S) && h._r.push(S), Xt = g, h.selector = y, h.isReverted = !1, S;
    };
    return h.last = d, f === Kt ? d(h, function(v) {
      return h.add(null, v);
    }) : f ? h[f] = d : d;
  }, a.ignore = function(f) {
    var r = Xt;
    Xt = null, f(this), Xt = r;
  }, a.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof m ? f.push.apply(f, r.getTweens()) : r instanceof Pt && !(r.parent && r.parent.data === "nested") && f.push(r);
    }), f;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(f, r) {
    var s = this;
    if (f ? (function() {
      for (var d = s.getTweens(), v = s.data.length, g; v--; )
        g = s.data[v], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(y) {
          return d.splice(d.indexOf(y), 1);
        }));
      for (d.map(function(y) {
        return {
          g: y._dur || y._delay || y._sat && !y._sat.vars.immediateRender ? y.globalTime(0) : -1 / 0,
          t: y
        };
      }).sort(function(y, S) {
        return S.g - y.g || -1 / 0;
      }).forEach(function(y) {
        return y.t.revert(f);
      }), v = s.data.length; v--; )
        g = s.data[v], g instanceof xe ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof Pt) && g.revert && g.revert(f);
      s._r.forEach(function(y) {
        return y(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = Tu.length; h--; )
        Tu[h].id === this.id && Tu.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(xi) : d.removeEventListener("change", xi);
      }), this._mqs = null;
    }
  }, a.revert = function(f) {
    this.kill(f || {});
  }, m;
})(), fS = /* @__PURE__ */ (function() {
  function m(c) {
    this.contexts = [], this.scope = c, Xt && Xt.data.push(this);
  }
  var a = m.prototype;
  return a.add = function(f, r, s) {
    Gl(f) || (f = {
      matches: f
    });
    var h = new Q1(0, s || this.scope), d = h.conditions = {}, v, g, y;
    Xt && !h.selector && (h.selector = Xt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? y = 1 : (v = Yl.matchMedia(f[g]), v && (Tu.indexOf(h) < 0 && Tu.push(h), (d[g] = v.matches) && (y = 1), v.addListener ? v.addListener(xi) : v.addEventListener("change", xi), (h._mqs || (h._mqs = [])).push(v)));
    return y && r(h, function(S) {
      return h.add(null, S);
    }), this;
  }, a.revert = function(f) {
    this.kill(f || {});
  }, a.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, m;
})(), Ec = {
  registerPlugin: function() {
    for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return x1(r);
    });
  },
  timeline: function(a) {
    return new xe(a);
  },
  getTweensOf: function(a, c) {
    return jt.getTweensOf(a, c);
  },
  getProperty: function(a, c, f, r) {
    ie(a) && (a = _l(a)[0]);
    var s = yu(a || {}).get, h = f ? S1 : g1;
    return f === "native" && (f = ""), a && (c ? h((We[c] && We[c].get || s)(a, c, f, r)) : function(d, v, g) {
      return h((We[d] && We[d].get || s)(a, d, v, g));
    });
  },
  quickSetter: function(a, c, f) {
    if (a = _l(a), a.length > 1) {
      var r = a.map(function(y) {
        return qe.quickSetter(y, c, f);
      }), s = r.length;
      return function(y) {
        for (var S = s; S--; )
          r[S](y);
      };
    }
    a = a[0] || {};
    var h = We[c], d = yu(a), v = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(y) {
      var S = new h();
      ma._pt = 0, S.init(a, f ? y + f : y, ma, 0, [a]), S.render(1, S), ma._pt && Po(1, ma);
    } : d.set(a, v);
    return h ? g : function(y) {
      return g(a, v, f ? y + f : y, d, 1);
    };
  },
  quickTo: function(a, c, f) {
    var r, s = qe.to(a, ll((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(v, g, y) {
      return s.resetTo(c, v, g, y);
    };
    return h.tween = s, h;
  },
  isTweening: function(a) {
    return jt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = Su(a.ease, Ai.ease)), wm(Ai, a || {});
  },
  config: function(a) {
    return wm(tl, a || {});
  },
  registerEffect: function(a) {
    var c = a.name, f = a.effect, r = a.plugins, s = a.defaults, h = a.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !We[d] && !el[d] && Mi(c + " effect requires " + d + " plugin.");
    }), go[c] = function(d, v, g) {
      return f(_l(d), ll(v || {}, s), g);
    }, h && (xe.prototype[c] = function(d, v, g) {
      return this.add(go[c](d, Gl(v) ? v : (g = v) && {}, this), g);
    });
  },
  registerEase: function(a, c) {
    St[a] = Su(c);
  },
  parseEase: function(a, c) {
    return arguments.length ? Su(a, c) : St;
  },
  getById: function(a) {
    return jt.getById(a);
  },
  exportRoot: function(a, c) {
    a === void 0 && (a = {});
    var f = new xe(a), r, s;
    for (f.smoothChildTiming = Ue(a.smoothChildTiming), jt.remove(f), f._dp = 0, f._time = f._tTime = jt._time, r = jt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof Pt && r.vars.onComplete === r._targets[0])) && Bl(f, r, r._start - r._delay), r = s;
    return Bl(jt, f, 0), f;
  },
  context: function(a, c) {
    return a ? new Q1(a, c) : Xt;
  },
  matchMedia: function(a) {
    return new fS(a);
  },
  matchMediaRefresh: function() {
    return Tu.forEach(function(a) {
      var c = a.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && a.revert();
    }) || xi();
  },
  addEventListener: function(a, c) {
    var f = vc[a] || (vc[a] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(a, c) {
    var f = vc[a], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: G2,
    wrapYoyo: X2,
    distribute: A1,
    random: D1,
    snap: M1,
    normalize: q2,
    getUnit: Se,
    clamp: U2,
    splitColor: U1,
    toArray: _l,
    selector: No,
    mapRange: N1,
    pipe: Y2,
    unitize: B2,
    interpolate: w2,
    shuffle: z1
  },
  install: d1,
  effects: go,
  ticker: $e,
  updateRoot: xe.updateRoot,
  plugins: We,
  globalTimeline: jt,
  core: {
    PropTween: Ye,
    globals: _1,
    Tween: Pt,
    Timeline: xe,
    Animation: Ri,
    getCache: yu,
    _removeLinkedListItem: Ac,
    reverting: function() {
      return ye;
    },
    context: function(a) {
      return a && Xt && (Xt.data.push(a), a._ctx = Xt), Xt;
    },
    suppressOverwrites: function(a) {
      return wo = a;
    }
  }
};
He("to,from,fromTo,delayedCall,set,killTweensOf", function(m) {
  return Ec[m] = Pt[m];
});
$e.add(xe.updateRoot);
ma = Ec.to({}, {
  duration: 0
});
var cS = function(a, c) {
  for (var f = a._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, rS = function(a, c) {
  var f = a._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = a._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = cS(h, r)), h && h.modifier && h.modifier(c[r], a, f[s], r));
}, Eo = function(a, c) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var v, g;
        if (ie(s) && (v = {}, He(s, function(y) {
          return v[y] = 1;
        }), s = v), c) {
          v = {};
          for (g in s)
            v[g] = c(s[g]);
          s = v;
        }
        rS(d, s);
      };
    }
  };
}, qe = Ec.registerPlugin({
  name: "attr",
  init: function(a, c, f, r, s) {
    var h, d, v;
    this.tween = f;
    for (h in c)
      v = a.getAttribute(h) || "", d = this.add(a, "setAttribute", (v || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = v, this._props.push(h);
  },
  render: function(a, c) {
    for (var f = c._pt; f; )
      ye ? f.set(f.t, f.p, f.b, f) : f.r(a, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, c) {
    for (var f = c.length; f--; )
      this.add(a, f, a[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, Eo("roundProps", Ro), Eo("modifiers"), Eo("snap", M1)) || Ec;
Pt.version = xe.version = qe.version = "3.15.1";
h1 = 1;
jo() && ba();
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
var Km, Bn, ya, t0, vu, Jm, e0, sS = function() {
  return typeof window < "u";
}, un = {}, mu = 180 / Math.PI, ga = Math.PI / 180, da = Math.atan2, Fm = 1e8, l0 = /([A-Z])/g, oS = /(left|right|width|margin|padding|x)/i, hS = /[\s,\(]\S/, ql = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Uo = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, dS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, _S = function(a, c) {
  return c.set(c.t, c.p, a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, mS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, vS = function(a, c) {
  var f = c.s + c.c * a;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, Z1 = function(a, c) {
  return c.set(c.t, c.p, a ? c.e : c.b, c);
}, K1 = function(a, c) {
  return c.set(c.t, c.p, a !== 1 ? c.b : c.e, c);
}, yS = function(a, c, f) {
  return a.style[c] = f;
}, gS = function(a, c, f) {
  return a.style.setProperty(c, f);
}, SS = function(a, c, f) {
  return a._gsap[c] = f;
}, TS = function(a, c, f) {
  return a._gsap.scaleX = a._gsap.scaleY = f;
}, pS = function(a, c, f, r, s) {
  var h = a._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, bS = function(a, c, f, r, s) {
  var h = a._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Lt = "transform", Be = Lt + "Origin", ES = function m(a, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (a in un && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = ql[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return f.tfm[d] = ln(r, d);
      }) : this.tfm[a] = h.x ? h[a] : ln(r, a), a === Be && (this.tfm.zOrigin = h.zOrigin);
    else
      return ql.transform.split(",").forEach(function(d) {
        return m.call(f, d, c);
      });
    if (this.props.indexOf(Lt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Be, c, "")), a = Lt;
  }
  (s || c) && this.props.push(a, c, s[a]);
}, J1 = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, OS = function() {
  var a = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? c[a[s]](a[s + 2]) : c[a[s]] = a[s + 2] : a[s + 2] ? f[a[s]] = a[s + 2] : f.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(l0, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = e0(), (!s || !s.isStart) && !f[Lt] && (J1(f), r.zOrigin && f[Be] && (f[Be] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, F1 = function(a, c) {
  var f = {
    target: a,
    props: [],
    revert: OS,
    save: ES
  };
  return a._gsap || qe.core.getCache(a), c && a.style && a.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, k1, Ho = function(a, c) {
  var f = Bn.createElementNS ? Bn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Bn.createElement(a);
  return f && f.style ? f : Bn.createElement(a);
}, Pe = function m(a, c, f) {
  var r = getComputedStyle(a);
  return r[c] || r.getPropertyValue(c.replace(l0, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && m(a, Ea(c) || c, 1) || "";
}, km = "O,Moz,ms,Ms,Webkit".split(","), Ea = function(a, c, f) {
  var r = c || vu, s = r.style, h = 5;
  if (a in s && !f)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(km[h] + a in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? km[h] : "") + a;
}, Yo = function() {
  sS() && window.document && (Km = window, Bn = Km.document, ya = Bn.documentElement, vu = Ho("div") || {
    style: {}
  }, Ho("div"), Lt = Ea(Lt), Be = Lt + "Origin", vu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", k1 = !!Ea("perspective"), e0 = qe.core.reverting, t0 = 1);
}, Wm = function(a) {
  var c = a.ownerSVGElement, f = Ho("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = a.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), ya.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), ya.removeChild(f), s;
}, $m = function(a, c) {
  for (var f = c.length; f--; )
    if (a.hasAttribute(c[f]))
      return a.getAttribute(c[f]);
}, W1 = function(a) {
  var c, f;
  try {
    c = a.getBBox();
  } catch {
    c = Wm(a), f = 1;
  }
  return c && (c.width || c.height) || f || (c = Wm(a)), c && !c.width && !c.x && !c.y ? {
    x: +$m(a, ["x", "cx", "x1"]) || 0,
    y: +$m(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, $1 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && W1(a));
}, Vn = function(a, c) {
  if (c) {
    var f = a.style, r;
    c in un && c !== Be && (c = Lt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(l0, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, qn = function(a, c, f, r, s, h) {
  var d = new Ye(a._pt, c, f, 0, 1, h ? K1 : Z1);
  return a._pt = d, d.b = r, d.e = s, a._props.push(f), d;
}, Im = {
  deg: 1,
  rad: 1,
  turn: 1
}, zS = {
  grid: 1,
  flex: 1
}, jn = function m(a, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = vu.style, v = oS.test(c), g = a.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (v ? "Width" : "Height"), S = 100, b = r === "px", D = r === "%", U, p, x, X;
  if (r === h || !s || Im[r] || Im[h])
    return s;
  if (h !== "px" && !b && (s = m(a, c, f, "px")), X = a.getCTM && $1(a), (D || h === "%") && (un[c] || ~c.indexOf("adius")))
    return U = X ? a.getBBox()[v ? "width" : "height"] : a[y], Ft(D ? s / U * S : s / 100 * U);
  if (d[v ? "width" : "height"] = S + (b ? h : r), p = r !== "rem" && ~c.indexOf("adius") || r === "em" && a.appendChild && !g ? a : a.parentNode, X && (p = (a.ownerSVGElement || {}).parentNode), (!p || p === Bn || !p.appendChild) && (p = Bn.body), x = p._gsap, x && D && x.width && v && x.time === $e.time && !x.uncache)
    return Ft(s / x.width * S);
  if (D && (c === "height" || c === "width")) {
    var q = a.style[c];
    a.style[c] = S + r, U = a[y], q ? a.style[c] = q : Vn(a, c);
  } else
    (D || h === "%") && !zS[Pe(p, "display")] && (d.position = Pe(a, "position")), p === a && (d.position = "static"), p.appendChild(vu), U = vu[y], p.removeChild(vu), d.position = "absolute";
  return v && D && (x = yu(p), x.time = $e.time, x.width = p[y]), Ft(b ? U * s / S : U && s ? S / U * s : 0);
}, ln = function(a, c, f, r) {
  var s;
  return t0 || Yo(), c in ql && c !== "transform" && (c = ql[c], ~c.indexOf(",") && (c = c.split(",")[0])), un[c] && c !== "transform" ? (s = Hi(a, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : zc(Pe(a, Be)) + " " + s.zOrigin + "px") : (s = a.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Oc[c] && Oc[c](a, c, f) || Pe(a, c) || v1(a, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? jn(a, c, s, f) + f : s;
}, AS = function(a, c, f, r) {
  if (!f || f === "none") {
    var s = Ea(c, a, 1), h = s && Pe(a, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = Pe(a, "borderTopColor"));
  }
  var d = new Ye(this._pt, a.style, c, 0, 1, j1), v = 0, g = 0, y, S, b, D, U, p, x, X, q, L, Q, G;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = Pe(a, r.substring(4, r.indexOf(")")))), r === "auto" && (p = a.style[c], a.style[c] = r, r = Pe(a, c) || r, p ? a.style[c] = p : Vn(a, c)), y = [f, r], Y1(y), f = y[0], r = y[1], b = f.match(_a) || [], G = r.match(_a) || [], G.length) {
    for (; S = _a.exec(r); )
      x = S[0], q = r.substring(v, S.index), U ? U = (U + 1) % 5 : (q.substr(-5) === "rgba(" || q.substr(-5) === "hsla(") && (U = 1), x !== (p = b[g++] || "") && (D = parseFloat(p) || 0, Q = p.substr((D + "").length), x.charAt(1) === "=" && (x = va(D, x) + Q), X = parseFloat(x), L = x.substr((X + "").length), v = _a.lastIndex - L.length, L || (L = L || tl.units[c] || Q, v === r.length && (r += L, d.e += L)), Q !== L && (D = jn(a, c, p, L) || 0), d._pt = {
        _next: d._pt,
        p: q || g === 1 ? q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: X - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = v < r.length ? r.substring(v, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? K1 : Z1;
  return o1.test(r) && (d.e = 0), this._pt = d, d;
}, Pm = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, MS = function(a) {
  var c = a.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (a = f, f = r, r = a), c[0] = Pm[f] || f, c[1] = Pm[r] || r, c.join(" ");
}, DS = function(a, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, v, g;
    if (s === "all" || s === !0)
      r.cssText = "", v = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], un[d] && (v = 1, d = d === "transformOrigin" ? Be : Lt), Vn(f, d);
    v && (Vn(f, Lt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Hi(f, 1), h.uncache = 1, J1(r)));
  }
}, Oc = {
  clearProps: function(a, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = a._pt = new Ye(a._pt, c, f, 0, 0, DS);
      return h.u = r, h.pr = -10, h.tween = s, a._props.push(f), 1;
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
}, Ui = [1, 0, 0, 1, 0, 0], I1 = {}, P1 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, t1 = function(a) {
  var c = Pe(a, Lt);
  return P1(c) ? Ui : c.substr(7).match(s1).map(Ft);
}, n0 = function(a, c) {
  var f = a._gsap || yu(a), r = a.style, s = t1(a), h, d, v, g;
  return f.svg && a.getAttribute("transform") ? (v = a.transform.baseVal.consolidate().matrix, s = [v.a, v.b, v.c, v.d, v.e, v.f], s.join(",") === "1,0,0,1,0,0" ? Ui : s) : (s === Ui && !a.offsetParent && a !== ya && !f.svg && (v = r.display, r.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, ya.appendChild(a)), s = t1(a), v ? r.display = v : Vn(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : ya.removeChild(a))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Bo = function(a, c, f, r, s, h) {
  var d = a._gsap, v = s || n0(a, !0), g = d.xOrigin || 0, y = d.yOrigin || 0, S = d.xOffset || 0, b = d.yOffset || 0, D = v[0], U = v[1], p = v[2], x = v[3], X = v[4], q = v[5], L = c.split(" "), Q = parseFloat(L[0]) || 0, G = parseFloat(L[1]) || 0, k, B, j, Z;
  f ? v !== Ui && (B = D * x - U * p) && (j = Q * (x / B) + G * (-p / B) + (p * q - x * X) / B, Z = Q * (-U / B) + G * (D / B) - (D * q - U * X) / B, Q = j, G = Z) : (k = W1(a), Q = k.x + (~L[0].indexOf("%") ? Q / 100 * k.width : Q), G = k.y + (~(L[1] || L[0]).indexOf("%") ? G / 100 * k.height : G)), r || r !== !1 && d.smooth ? (X = Q - g, q = G - y, d.xOffset = S + (X * D + q * p) - X, d.yOffset = b + (X * U + q * x) - q) : d.xOffset = d.yOffset = 0, d.xOrigin = Q, d.yOrigin = G, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, a.style[Be] = "0px 0px", h && (qn(h, d, "xOrigin", g, Q), qn(h, d, "yOrigin", y, G), qn(h, d, "xOffset", S, d.xOffset), qn(h, d, "yOffset", b, d.yOffset)), a.setAttribute("data-svg-origin", Q + " " + G);
}, Hi = function(a, c) {
  var f = a._gsap || new q1(a);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = a.style, s = f.scaleX < 0, h = "px", d = "deg", v = getComputedStyle(a), g = Pe(a, Be) || "0", y, S, b, D, U, p, x, X, q, L, Q, G, k, B, j, Z, I, at, ct, rt, dt, nt, w, F, K, Tt, vt, fe, ce, pl, O, V;
  return y = S = b = p = x = X = q = L = Q = 0, D = U = 1, f.svg = !!(a.getCTM && $1(a)), v.translate && ((v.translate !== "none" || v.scale !== "none" || v.rotate !== "none") && (r[Lt] = (v.translate !== "none" ? "translate3d(" + (v.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (v.rotate !== "none" ? "rotate(" + v.rotate + ") " : "") + (v.scale !== "none" ? "scale(" + v.scale.split(" ").join(",") + ") " : "") + (v[Lt] !== "none" ? v[Lt] : "")), r.scale = r.rotate = r.translate = "none"), B = n0(a, f.svg), f.svg && (f.uncache ? (K = a.getBBox(), g = f.xOrigin - K.x + "px " + (f.yOrigin - K.y) + "px", F = "") : F = !c && a.getAttribute("data-svg-origin"), Bo(a, F || g, !!F || f.originIsAbsolute, f.smooth !== !1, B)), G = f.xOrigin || 0, k = f.yOrigin || 0, B !== Ui && (at = B[0], ct = B[1], rt = B[2], dt = B[3], y = nt = B[4], S = w = B[5], B.length === 6 ? (D = Math.sqrt(at * at + ct * ct), U = Math.sqrt(dt * dt + rt * rt), p = at || ct ? da(ct, at) * mu : 0, q = rt || dt ? da(rt, dt) * mu + p : 0, q && (U *= Math.abs(Math.cos(q * ga))), f.svg && (y -= G - (G * at + k * rt), S -= k - (G * ct + k * dt))) : (V = B[6], pl = B[7], vt = B[8], fe = B[9], ce = B[10], O = B[11], y = B[12], S = B[13], b = B[14], j = da(V, ce), x = j * mu, j && (Z = Math.cos(-j), I = Math.sin(-j), F = nt * Z + vt * I, K = w * Z + fe * I, Tt = V * Z + ce * I, vt = nt * -I + vt * Z, fe = w * -I + fe * Z, ce = V * -I + ce * Z, O = pl * -I + O * Z, nt = F, w = K, V = Tt), j = da(-rt, ce), X = j * mu, j && (Z = Math.cos(-j), I = Math.sin(-j), F = at * Z - vt * I, K = ct * Z - fe * I, Tt = rt * Z - ce * I, O = dt * I + O * Z, at = F, ct = K, rt = Tt), j = da(ct, at), p = j * mu, j && (Z = Math.cos(j), I = Math.sin(j), F = at * Z + ct * I, K = nt * Z + w * I, ct = ct * Z - at * I, w = w * Z - nt * I, at = F, nt = K), x && Math.abs(x) + Math.abs(p) > 359.9 && (x = p = 0, X = 180 - X), D = Ft(Math.sqrt(at * at + ct * ct + rt * rt)), U = Ft(Math.sqrt(w * w + V * V)), j = da(nt, w), q = Math.abs(j) > 2e-4 ? j * mu : 0, Q = O ? 1 / (O < 0 ? -O : O) : 0), f.svg && (F = a.getAttribute("transform"), f.forceCSS = a.setAttribute("transform", "") || !P1(Pe(a, Lt)), F && a.setAttribute("transform", F))), Math.abs(q) > 90 && Math.abs(q) < 270 && (s ? (D *= -1, q += p <= 0 ? 180 : -180, p += p <= 0 ? 180 : -180) : (U *= -1, q += q <= 0 ? 180 : -180)), c = c || f.uncache, f.x = y - ((f.xPercent = y && (!c && f.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? a.offsetWidth * f.xPercent / 100 : 0) + h, f.y = S - ((f.yPercent = S && (!c && f.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-S) ? -50 : 0))) ? a.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = Ft(D), f.scaleY = Ft(U), f.rotation = Ft(p) + d, f.rotationX = Ft(x) + d, f.rotationY = Ft(X) + d, f.skewX = q + d, f.skewY = L + d, f.transformPerspective = Q + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[Be] = zc(g)), f.xOffset = f.yOffset = 0, f.force3D = tl.force3D, f.renderTransform = f.svg ? NS : k1 ? tv : CS, f.uncache = 0, f;
}, zc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Oo = function(a, c, f) {
  var r = Se(c);
  return Ft(parseFloat(c) + parseFloat(jn(a, "x", f + "px", r))) + r;
}, CS = function(a, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, tv(a, c);
}, du = "0deg", Ti = "0px", _u = ") ", tv = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.z, g = f.rotation, y = f.rotationY, S = f.rotationX, b = f.skewX, D = f.skewY, U = f.scaleX, p = f.scaleY, x = f.transformPerspective, X = f.force3D, q = f.target, L = f.zOrigin, Q = "", G = X === "auto" && a && a !== 1 || X === !0;
  if (L && (S !== du || y !== du)) {
    var k = parseFloat(y) * ga, B = Math.sin(k), j = Math.cos(k), Z;
    k = parseFloat(S) * ga, Z = Math.cos(k), h = Oo(q, h, B * Z * -L), d = Oo(q, d, -Math.sin(k) * -L), v = Oo(q, v, j * Z * -L + L);
  }
  x !== Ti && (Q += "perspective(" + x + _u), (r || s) && (Q += "translate(" + r + "%, " + s + "%) "), (G || h !== Ti || d !== Ti || v !== Ti) && (Q += v !== Ti || G ? "translate3d(" + h + ", " + d + ", " + v + ") " : "translate(" + h + ", " + d + _u), g !== du && (Q += "rotate(" + g + _u), y !== du && (Q += "rotateY(" + y + _u), S !== du && (Q += "rotateX(" + S + _u), (b !== du || D !== du) && (Q += "skew(" + b + ", " + D + _u), (U !== 1 || p !== 1) && (Q += "scale(" + U + ", " + p + _u), q.style[Lt] = Q || "translate(0, 0)";
}, NS = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.rotation, g = f.skewX, y = f.skewY, S = f.scaleX, b = f.scaleY, D = f.target, U = f.xOrigin, p = f.yOrigin, x = f.xOffset, X = f.yOffset, q = f.forceCSS, L = parseFloat(h), Q = parseFloat(d), G, k, B, j, Z;
  v = parseFloat(v), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, v += y), v || g ? (v *= ga, g *= ga, G = Math.cos(v) * S, k = Math.sin(v) * S, B = Math.sin(v - g) * -b, j = Math.cos(v - g) * b, g && (y *= ga, Z = Math.tan(g - y), Z = Math.sqrt(1 + Z * Z), B *= Z, j *= Z, y && (Z = Math.tan(y), Z = Math.sqrt(1 + Z * Z), G *= Z, k *= Z)), G = Ft(G), k = Ft(k), B = Ft(B), j = Ft(j)) : (G = S, j = b, k = B = 0), (L && !~(h + "").indexOf("px") || Q && !~(d + "").indexOf("px")) && (L = jn(D, "x", h, "px"), Q = jn(D, "y", d, "px")), (U || p || x || X) && (L = Ft(L + U - (U * G + p * B) + x), Q = Ft(Q + p - (U * k + p * j) + X)), (r || s) && (Z = D.getBBox(), L = Ft(L + r / 100 * Z.width), Q = Ft(Q + s / 100 * Z.height)), Z = "matrix(" + G + "," + k + "," + B + "," + j + "," + L + "," + Q + ")", D.setAttribute("transform", Z), q && (D.style[Lt] = Z);
}, RS = function(a, c, f, r, s) {
  var h = 360, d = ie(s), v = parseFloat(s) * (d && ~s.indexOf("rad") ? mu : 1), g = v - r, y = r + g + "deg", S, b;
  return d && (S = s.split("_")[1], S === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), S === "cw" && g < 0 ? g = (g + h * Fm) % h - ~~(g / h) * h : S === "ccw" && g > 0 && (g = (g - h * Fm) % h - ~~(g / h) * h)), a._pt = b = new Ye(a._pt, c, f, r, g, dS), b.e = y, b.u = "deg", a._props.push(f), b;
}, e1 = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, xS = function(a, c, f) {
  var r = e1({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, v, g, y, S, b, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Lt] = c, d = Hi(f, 1), Vn(f, Lt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[Lt], h[Lt] = c, d = Hi(f, 1), h[Lt] = g);
  for (v in un)
    g = r[v], y = d[v], g !== y && s.indexOf(v) < 0 && (D = Se(g), U = Se(y), S = D !== U ? jn(f, v, g, U) : parseFloat(g), b = parseFloat(y), a._pt = new Ye(a._pt, d, v, S, b - S, Uo), a._pt.u = U || 0, a._props.push(v));
  e1(d, r);
};
He("padding,margin,Width,Radius", function(m, a) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (a < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return a < 2 ? m + d : "border" + d + m;
  });
  Oc[a > 1 ? "border" + m : m] = function(d, v, g, y, S) {
    var b, D;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return ln(d, U, g);
      }), D = b.join(" "), D.split(b[0]).length === 5 ? b[0] : D;
    b = (y + "").split(" "), D = {}, h.forEach(function(U, p) {
      return D[U] = b[p] = b[p] || b[(p - 1) / 2 | 0];
    }), d.init(v, D, S);
  };
});
var ev = {
  name: "css",
  register: Yo,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, c, f, r, s) {
    var h = this._props, d = a.style, v = f.vars.startAt, g, y, S, b, D, U, p, x, X, q, L, Q, G, k, B, j, Z;
    t0 || Yo(), this.styles = this.styles || F1(a), j = this.styles.props, this.tween = f;
    for (p in c)
      if (p !== "autoRound" && (y = c[p], !(We[p] && G1(p, c, f, r, a, s)))) {
        if (D = typeof y, U = Oc[p], D === "function" && (y = y.call(f, r, a, s), D = typeof y), D === "string" && ~y.indexOf("random(") && (y = Ci(y)), U)
          U(this, a, p, y, f) && (B = 1);
        else if (p.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(p) + "").trim(), y += "", Xn.lastIndex = 0, Xn.test(g) || (x = Se(g), X = Se(y), X ? x !== X && (g = jn(a, p, g, X) + X) : x && (y += x)), this.add(d, "setProperty", g, y, r, s, 0, 0, p), h.push(p), j.push(p, 0, d[p]);
        else if (D !== "undefined") {
          if (v && p in v ? (g = typeof v[p] == "function" ? v[p].call(f, r, a, s) : v[p], ie(g) && ~g.indexOf("random(") && (g = Ci(g)), Se(g + "") || g === "auto" || (g += tl.units[p] || Se(ln(a, p)) || ""), (g + "").charAt(1) === "=" && (g = ln(a, p))) : g = ln(a, p), b = parseFloat(g), q = D === "string" && y.charAt(1) === "=" && y.substr(0, 2), q && (y = y.substr(2)), S = parseFloat(y), p in ql && (p === "autoAlpha" && (b === 1 && ln(a, "visibility") === "hidden" && S && (b = 0), j.push("visibility", 0, d.visibility), qn(this, d, "visibility", b ? "inherit" : "hidden", S ? "inherit" : "hidden", !S)), p !== "scale" && p !== "transform" && (p = ql[p], ~p.indexOf(",") && (p = p.split(",")[0]))), L = p in un, L) {
            if (this.styles.save(p), Z = y, D === "string" && y.substring(0, 6) === "var(--") {
              if (y = Pe(a, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var I = a.style.perspective;
                a.style.perspective = y, y = Pe(a, "perspective"), I ? a.style.perspective = I : Vn(a, "perspective");
              }
              S = parseFloat(y);
            }
            if (Q || (G = a._gsap, G.renderTransform && !c.parseTransform || Hi(a, c.parseTransform), k = c.smoothOrigin !== !1 && G.smooth, Q = this._pt = new Ye(this._pt, d, Lt, 0, 1, G.renderTransform, G, 0, -1), Q.dep = 1), p === "scale")
              this._pt = new Ye(this._pt, G, "scaleY", G.scaleY, (q ? va(G.scaleY, q + S) : S) - G.scaleY || 0, Uo), this._pt.u = 0, h.push("scaleY", p), p += "X";
            else if (p === "transformOrigin") {
              j.push(Be, 0, d[Be]), y = MS(y), G.svg ? Bo(a, y, 0, k, 0, this) : (X = parseFloat(y.split(" ")[2]) || 0, X !== G.zOrigin && qn(this, G, "zOrigin", G.zOrigin, X), qn(this, d, p, zc(g), zc(y)));
              continue;
            } else if (p === "svgOrigin") {
              Bo(a, y, 1, k, 0, this);
              continue;
            } else if (p in I1) {
              RS(this, G, p, b, q ? va(b, q + y) : y);
              continue;
            } else if (p === "smoothOrigin") {
              qn(this, G, "smooth", G.smooth, y);
              continue;
            } else if (p === "force3D") {
              G[p] = y;
              continue;
            } else if (p === "transform") {
              xS(this, y, a);
              continue;
            }
          } else p in d || (p = Ea(p) || p);
          if (L || (S || S === 0) && (b || b === 0) && !hS.test(y) && p in d)
            x = (g + "").substr((b + "").length), S || (S = 0), X = Se(y) || (p in tl.units ? tl.units[p] : x), x !== X && (b = jn(a, p, g, X)), this._pt = new Ye(this._pt, L ? G : d, p, b, (q ? va(b, q + S) : S) - b, !L && (X === "px" || p === "zIndex") && c.autoRound !== !1 ? vS : Uo), this._pt.u = X || 0, L && Z !== y ? (this._pt.b = g, this._pt.e = Z, this._pt.r = mS) : x !== X && X !== "%" && (this._pt.b = g, this._pt.r = _S);
          else if (p in d)
            AS.call(this, a, p, g, q ? q + y : y);
          else if (p in a)
            this.add(a, p, g || a[p], q ? q + y : y, r, s);
          else if (p !== "parseTransform") {
            Qo(p, y);
            continue;
          }
          L || (p in d ? j.push(p, 0, d[p]) : typeof a[p] == "function" ? j.push(p, 2, a[p]()) : j.push(p, 1, g || a[p])), h.push(p);
        }
      }
    B && L1(this);
  },
  render: function(a, c) {
    if (c.tween._time || !e0())
      for (var f = c._pt; f; )
        f.r(a, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: ln,
  aliases: ql,
  getSetter: function(a, c, f) {
    var r = ql[c];
    return r && r.indexOf(",") < 0 && (c = r), c in un && c !== Be && (a._gsap.x || ln(a, "x")) ? f && Jm === f ? c === "scale" ? TS : SS : (Jm = f || {}) && (c === "scale" ? pS : bS) : a.style && !Vo(a.style[c]) ? yS : ~c.indexOf("-") ? gS : Io(a, c);
  },
  core: {
    _removeProperty: Vn,
    _getMatrix: n0
  }
};
qe.utils.checkPrefix = Ea;
qe.core.getStyleSaver = F1;
(function(m, a, c, f) {
  var r = He(m + "," + a + "," + c, function(s) {
    un[s] = 1;
  });
  He(a, function(s) {
    tl.units[s] = "deg", I1[s] = 1;
  }), ql[r[13]] = m + "," + a, He(f, function(s) {
    var h = s.split(":");
    ql[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
He("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(m) {
  tl.units[m] = "px";
});
qe.registerPlugin(ev);
var Re = qe.registerPlugin(ev) || qe;
Re.core.Tween;
function US() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const HS = 112, lv = 354, qo = 410, YS = 84, nv = 368, uv = YS / nv, av = nv * uv / 2, BS = lv - av, qS = 18, GS = qo - av - qS, l1 = 898, n1 = 266, u1 = 910, a1 = 277, XS = ({
  width: m = "100%",
  height: a = "100%",
  mode: c,
  theme: f,
  autoPlay: r = !0,
  loop: s = !0,
  speed: h = 1,
  holdDuration: d = 3,
  onComplete: v,
  className: g,
  style: y
}) => {
  const S = () => {
    var at;
    return c || f || (typeof document < "u" && (document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark") || typeof window < "u" && ((at = window.matchMedia) != null && at.call(window, "(prefers-color-scheme: dark)").matches), "dark");
  }, [b, D] = ke.useState(S);
  ke.useEffect(() => {
    c ? D(c) : f && D(f);
  }, [c, f]), ke.useEffect(() => {
    if (typeof window > "u") return;
    const at = (rt) => {
      const nt = rt.detail;
      if (typeof nt == "string" && (nt === "dark" || nt === "light"))
        D(nt);
      else if (nt && typeof nt == "object") {
        const w = nt.mode || nt.theme;
        (w === "dark" || w === "light") && D(w);
      }
    };
    window.addEventListener("flash:mode", at), window.addEventListener("goldlabel:mode", at), window.addEventListener("theme-change", at);
    const ct = new MutationObserver(() => {
      if (c || f) return;
      const rt = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark";
      D(rt ? "dark" : "light");
    });
    return ct.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), () => {
      window.removeEventListener("flash:mode", at), window.removeEventListener("goldlabel:mode", at), window.removeEventListener("theme-change", at), ct.disconnect();
    };
  }, [c, f]);
  const U = ke.useRef(null), p = ke.useRef(null), x = ke.useRef(null), X = ke.useRef(null), q = ke.useRef(null), L = ke.useRef(null), Q = ke.useRef(null), G = ke.useRef(null);
  ke.useEffect(() => {
    const at = U.current, ct = p.current, rt = x.current, dt = X.current, nt = q.current, w = L.current, F = Q.current;
    if (!at || !ct || !rt || !dt || !nt || !w)
      return;
    if (US()) {
      Re.set(ct, { opacity: 1, scale: 1, rotation: 0, transformOrigin: "50% 50%" }), Re.set(rt, { opacity: 1, scale: 1, x: 0, transformOrigin: "50% 50%" }), Re.set(dt, { opacity: 1, x: 0 }), Re.set(nt, { width: 620 }), Re.set(w, { x: l1, y: n1, scale: 1, opacity: 1 }), F && Re.set(F, { opacity: 0 }), v == null || v();
      return;
    }
    const K = Re.timeline({
      paused: !r,
      repeat: s ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        v == null || v();
      }
    });
    return G.current = K, K.timeScale(h), Re.set(ct, {
      opacity: 0,
      scale: 0.15,
      rotation: -180,
      transformOrigin: "50% 50%"
    }), Re.set(rt, {
      opacity: 0,
      scale: 0,
      x: -60,
      transformOrigin: "50% 50%"
    }), Re.set(dt, {
      opacity: 0,
      x: -30
    }), Re.set(nt, {
      width: 0
    }), Re.set(w, {
      opacity: 1,
      x: 80,
      y: -90,
      scale: 3.2,
      scaleX: 3.2,
      scaleY: 3.2,
      rotation: -30,
      transformOrigin: "12px 12px"
    }), F && Re.set(F, {
      scale: 0,
      opacity: 0,
      transformOrigin: `${u1}px ${a1}px`
    }), K.to(w, {
      x: 270,
      y: 520,
      rotation: 60,
      duration: 0.36,
      ease: "power2.in"
    }), K.to(w, {
      scaleX: 4.2,
      scaleY: 2.1,
      duration: 0.06,
      ease: "power2.out"
    }), K.to(w, {
      x: 580,
      y: 75,
      scaleX: 2.8,
      scaleY: 3.4,
      rotation: 260,
      duration: 0.36,
      ease: "power2.out"
    }), K.to(w, {
      scaleX: 3.8,
      scaleY: 2.3,
      duration: 0.05,
      ease: "power2.out"
    }), K.to(w, {
      x: 850,
      y: 510,
      scaleX: 2.7,
      scaleY: 3.3,
      rotation: 480,
      duration: 0.33,
      ease: "power2.in"
    }), K.to(w, {
      scaleX: 3.9,
      scaleY: 2.2,
      duration: 0.06,
      ease: "power2.out"
    }), K.to(w, {
      x: l1,
      y: n1,
      scale: 1,
      scaleX: 1.25,
      scaleY: 0.8,
      rotation: 720,
      duration: 0.44,
      ease: "power3.out"
    }), K.to(w, {
      scale: 1,
      scaleX: 1,
      scaleY: 1,
      duration: 0.42,
      ease: "elastic.out(1.6, 0.3)"
    }), K.to(
      ct,
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        transformOrigin: "50% 50%",
        duration: 0.65,
        ease: "elastic.out(1.2, 0.38)"
      },
      0.4
    ), K.to(
      rt,
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 0.45,
        ease: "back.out(2)"
      },
      0.62
    ), K.to(
      dt,
      {
        opacity: 1,
        x: 0,
        duration: 0.42,
        ease: "power3.out"
      },
      0.74
    ), K.to(
      nt,
      {
        width: 620,
        duration: 0.42,
        ease: "power2.inOut"
      },
      0.74
    ), F && K.fromTo(
      F,
      {
        scale: 0.8,
        opacity: 0.85,
        strokeWidth: 3
      },
      {
        scale: 2.6,
        opacity: 0,
        strokeWidth: 0,
        duration: 0.5,
        ease: "power2.out"
      },
      1.65
    ), K.to({}, { duration: d }), K.to(w, {
      y: 200,
      scale: 0,
      opacity: 0,
      duration: 0.28,
      ease: "back.in(1.7)"
    }), K.to(
      dt,
      {
        opacity: 0,
        x: -20,
        duration: 0.24,
        ease: "power2.in"
      },
      "<0.04"
    ), K.to(
      nt,
      {
        width: 0,
        duration: 0.24,
        ease: "power2.in"
      },
      "<"
    ), K.to(
      rt,
      {
        x: 45,
        opacity: 0,
        scale: 0.4,
        duration: 0.24,
        ease: "power2.in"
      },
      "<0.04"
    ), K.to(
      ct,
      {
        scale: 0.6,
        opacity: 0,
        rotation: 40,
        transformOrigin: "50% 50%",
        duration: 0.3,
        ease: "power2.in"
      },
      "<0.04"
    ), () => {
      K.kill();
    };
  }, [r, s, h, d, v]);
  const k = b === "dark", B = k ? "#000000" : "#FFFFFF", j = k ? "#F8FAFC" : "#0F172A", Z = k ? "#F8FAFC" : "#0F172A", I = "#15868F";
  return /* @__PURE__ */ ae.jsx(
    "div",
    {
      ref: U,
      className: `flash-goldlabel ${g ?? ""}`.trim(),
      "data-movieclip": "goldlabel",
      "data-mode": b,
      style: {
        position: "relative",
        width: m,
        height: a,
        aspectRatio: "1200 / 630",
        maxWidth: "100%",
        backgroundColor: B,
        overflow: "hidden",
        userSelect: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.25s ease",
        ...y
      },
      children: /* @__PURE__ */ ae.jsxs(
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
            /* @__PURE__ */ ae.jsxs("defs", { children: [
              /* @__PURE__ */ ae.jsxs("radialGradient", { id: "gl-ambient-glow", cx: "50%", cy: "50%", r: "50%", children: [
                /* @__PURE__ */ ae.jsx("stop", { offset: "0%", stopColor: "#15868F", stopOpacity: k ? "0.14" : "0.04" }),
                /* @__PURE__ */ ae.jsx("stop", { offset: "100%", stopColor: "#15868F", stopOpacity: "0" })
              ] }),
              /* @__PURE__ */ ae.jsx("clipPath", { id: "gl-wordmark-clip", children: /* @__PURE__ */ ae.jsx("rect", { ref: q, x: qo, y: "200", width: "0", height: "200" }) })
            ] }),
            /* @__PURE__ */ ae.jsx("rect", { width: "1200", height: "630", fill: B }),
            /* @__PURE__ */ ae.jsx("rect", { width: "1200", height: "630", fill: "url(#gl-ambient-glow)", pointerEvents: "none" }),
            /* @__PURE__ */ ae.jsxs("g", { transform: `translate(${GS}, ${BS}) scale(${uv})`, children: [
              /* @__PURE__ */ ae.jsx(
                "path",
                {
                  ref: p,
                  d: "M 0 -184 C -102 -184 -184 -102 -184 0 C -184 102 -102 184 0 184 C 92 184 169 123 184 41 L 102 41 C 87 87 51 112 0 112 C -62 112 -112 62 -112 0 C -112 -62 -62 -112 0 -112 C 51 -112 87 -87 102 -41 L 184 -41 C 169 -123 92 -184 0 -184 Z",
                  fill: j,
                  style: {
                    transition: "fill 0.25s ease",
                    transformBox: "fill-box",
                    transformOrigin: "center center"
                  }
                }
              ),
              /* @__PURE__ */ ae.jsx(
                "polygon",
                {
                  ref: x,
                  points: "-41,-92 144,0 -41,92 0,0",
                  fill: I,
                  style: {
                    transformBox: "fill-box",
                    transformOrigin: "center center"
                  }
                }
              )
            ] }),
            /* @__PURE__ */ ae.jsx(
              "text",
              {
                ref: X,
                x: qo,
                y: lv,
                fill: Z,
                clipPath: "url(#gl-wordmark-clip)",
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
                fontSize: HS,
                fontWeight: "800",
                letterSpacing: "-1.5",
                style: { transition: "fill 0.25s ease" },
                children: "Goldlabel"
              }
            ),
            /* @__PURE__ */ ae.jsx(
              "circle",
              {
                ref: Q,
                cx: u1,
                cy: a1,
                r: "12",
                fill: "none",
                stroke: I,
                strokeWidth: "3"
              }
            ),
            /* @__PURE__ */ ae.jsxs("g", { ref: L, transform: "translate(80, -90)", children: [
              /* @__PURE__ */ ae.jsx(
                "path",
                {
                  d: "M11.9316955,0.00778516743 C18.2793961,0.234625 23.2318292,5.339499 22.9916183,11.4103978 C22.7565183,17.4812966 17.4207699,22.2190224 11.0730694,21.9921826 C4.72536881,21.7653428 -0.227064254,16.6604688 0.00803576687,10.58957 C0.248246659,4.51867123 5.58399495,-0.218565786 11.9316955,0.00778516743 Z",
                  fill: I
                }
              ),
              /* @__PURE__ */ ae.jsx(
                "path",
                {
                  d: "M8,12 C12.6203742,21.9973959 20,13.9133228 20,13.9133228 C14.7209979,15.4126605 8,12 8,12 Z",
                  fill: "#FFFFFF"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}, Go = {
  id: "goldlabel",
  name: "Goldlabel° Flash Movie",
  version: "1.0.0",
  description: "Vector Goldlabel brand ident optimised for 1200x630 Open Graph display with Pingpongball degree sproing physics and light/dark mode event support.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 630,
    aspectRatio: "1200/630",
    backgroundColor: "#000000",
    fps: 60
  },
  defaultProps: {
    mode: "dark",
    autoPlay: !0,
    loop: !0,
    speed: 1,
    holdDuration: 3
  }
};
function wS(m) {
  const a = m.container, c = o2.createRoot(a);
  let f = {
    ...Go.defaultProps,
    ...m.props,
    onComplete: () => {
      var s;
      (s = m.onComplete) == null || s.call(m), m.dispatchEvent("flash:complete", { id: Go.id });
    }
  };
  const r = (s) => {
    c.render(u2.createElement(XS, s));
  };
  return r(f), {
    play() {
      f = { ...f, autoPlay: !0 }, r(f);
    },
    pause() {
      f = { ...f, autoPlay: !1, loop: !1 }, r(f);
    },
    stop() {
      f = { ...f, autoPlay: !1, loop: !1 }, r(f);
    },
    destroy() {
      try {
        c.unmount();
      } catch (s) {
        console.warn("[GoldlabelMovie] Error during root unmount:", s);
      }
    },
    setProps(s) {
      f = {
        ...f,
        ...s
      }, r(f);
    }
  };
}
const VS = {
  manifest: Go,
  mount: wS
};
var i1;
typeof window < "u" && ((i1 = window.FlashPlayer) == null || i1.registerMovie(VS));
export {
  VS as default,
  VS as definition,
  Go as manifest,
  wS as mount
};

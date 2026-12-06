var g5 = Object.defineProperty;
var y5 = (c, n, s) => n in c ? g5(c, n, { enumerable: !0, configurable: !0, writable: !0, value: s }) : c[n] = s;
var wi = (c, n, s) => y5(c, typeof n != "symbol" ? n + "" : n, s);
function p0(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var _f = { exports: {} }, he = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var o2;
function x5() {
  if (o2) return he;
  o2 = 1;
  var c = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), m = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), b = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), R = Symbol.iterator;
  function C(E) {
    return E === null || typeof E != "object" ? null : (E = R && E[R] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var v = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, k = Object.assign, H = {};
  function Y(E, A, se) {
    this.props = E, this.context = A, this.refs = H, this.updater = se || v;
  }
  Y.prototype.isReactComponent = {}, Y.prototype.setState = function(E, A) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, A, "setState");
  }, Y.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function I() {
  }
  I.prototype = Y.prototype;
  function D(E, A, se) {
    this.props = E, this.context = A, this.refs = H, this.updater = se || v;
  }
  var Z = D.prototype = new I();
  Z.constructor = D, k(Z, Y.prototype), Z.isPureReactComponent = !0;
  var K = Array.isArray;
  function _() {
  }
  var B = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function q(E, A, se) {
    var le = se.ref;
    return {
      $$typeof: c,
      type: E,
      key: A,
      ref: le !== void 0 ? le : null,
      props: se
    };
  }
  function ne(E, A) {
    return q(E.type, A, E.props);
  }
  function ce(E) {
    return typeof E == "object" && E !== null && E.$$typeof === c;
  }
  function ge(E) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(se) {
      return A[se];
    });
  }
  var de = /\/+/g;
  function re(E, A) {
    return typeof E == "object" && E !== null && E.key != null ? ge("" + E.key) : A.toString(36);
  }
  function F(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(_, _) : (E.status = "pending", E.then(
          function(A) {
            E.status === "pending" && (E.status = "fulfilled", E.value = A);
          },
          function(A) {
            E.status === "pending" && (E.status = "rejected", E.reason = A);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function V(E, A, se, le, Re) {
    var ke = typeof E;
    (ke === "undefined" || ke === "boolean") && (E = null);
    var $ = !1;
    if (E === null) $ = !0;
    else
      switch (ke) {
        case "bigint":
        case "string":
        case "number":
          $ = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case c:
            case n:
              $ = !0;
              break;
            case g:
              return $ = E._init, V(
                $(E._payload),
                A,
                se,
                le,
                Re
              );
          }
      }
    if ($)
      return Re = Re(E), $ = le === "" ? "." + re(E, 0) : le, K(Re) ? (se = "", $ != null && (se = $.replace(de, "$&/") + "/"), V(Re, A, se, "", function(Ae) {
        return Ae;
      })) : Re != null && (ce(Re) && (Re = ne(
        Re,
        se + (Re.key == null || E && E.key === Re.key ? "" : ("" + Re.key).replace(
          de,
          "$&/"
        ) + "/") + $
      )), A.push(Re)), 1;
    $ = 0;
    var W = le === "" ? "." : le + ":";
    if (K(E))
      for (var ie = 0; ie < E.length; ie++)
        le = E[ie], ke = W + re(le, ie), $ += V(
          le,
          A,
          se,
          ke,
          Re
        );
    else if (ie = C(E), typeof ie == "function")
      for (E = ie.call(E), ie = 0; !(le = E.next()).done; )
        le = le.value, ke = W + re(le, ie++), $ += V(
          le,
          A,
          se,
          ke,
          Re
        );
    else if (ke === "object") {
      if (typeof E.then == "function")
        return V(
          F(E),
          A,
          se,
          le,
          Re
        );
      throw A = String(E), Error(
        "Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return $;
  }
  function ee(E, A, se) {
    if (E == null) return E;
    var le = [], Re = 0;
    return V(E, le, "", "", function(ke) {
      return A.call(se, ke, Re++);
    }), le;
  }
  function Te(E) {
    if (E._status === -1) {
      var A = E._result, se = A();
      se.then(
        function(le) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = le, se.status === void 0 && (se.status = "fulfilled", se.value = le));
        },
        function(le) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = le, se.status === void 0 && (se.status = "rejected", se.reason = le));
        }
      ), E._status === -1 && (E._status = 0, E._result = se);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var pe = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var A = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(A)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function We(E) {
    var A = B.T, se = {};
    se.types = A !== null ? A.types : null, B.T = se;
    try {
      var le = E(), Re = B.S;
      Re !== null && Re(se, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(_, pe);
    } catch (ke) {
      pe(ke);
    } finally {
      A !== null && se.types !== null && (A.types = se.types), B.T = A;
    }
  }
  function lt(E) {
    var A = B.T;
    if (A !== null) {
      var se = A.types;
      se === null ? A.types = [E] : se.indexOf(E) === -1 && se.push(E);
    } else We(lt.bind(null, E));
  }
  var Yt = {
    map: ee,
    forEach: function(E, A, se) {
      ee(
        E,
        function() {
          A.apply(this, arguments);
        },
        se
      );
    },
    count: function(E) {
      var A = 0;
      return ee(E, function() {
        A++;
      }), A;
    },
    toArray: function(E) {
      return ee(E, function(A) {
        return A;
      }) || [];
    },
    only: function(E) {
      if (!ce(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return he.Activity = b, he.Children = Yt, he.Component = Y, he.Fragment = s, he.Profiler = r, he.PureComponent = D, he.StrictMode = o, he.Suspense = p, he.ViewTransition = S, he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = B, he.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return B.H.useMemoCache(E);
    }
  }, he.addTransitionType = lt, he.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, he.cacheSignal = function() {
    return null;
  }, he.cloneElement = function(E, A, se) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var le = k({}, E.props), Re = E.key;
    if (A != null)
      for (ke in A.key !== void 0 && (Re = "" + A.key), A)
        !X.call(A, ke) || ke === "key" || ke === "__self" || ke === "__source" || ke === "ref" && A.ref === void 0 || (le[ke] = A[ke]);
    var ke = arguments.length - 2;
    if (ke === 1) le.children = se;
    else if (1 < ke) {
      for (var $ = Array(ke), W = 0; W < ke; W++)
        $[W] = arguments[W + 2];
      le.children = $;
    }
    return q(E.type, Re, le);
  }, he.createContext = function(E) {
    return E = {
      $$typeof: m,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: f,
      _context: E
    }, E;
  }, he.createElement = function(E, A, se) {
    var le, Re = {}, ke = null;
    if (A != null)
      for (le in A.key !== void 0 && (ke = "" + A.key), A)
        X.call(A, le) && le !== "key" && le !== "__self" && le !== "__source" && (Re[le] = A[le]);
    var $ = arguments.length - 2;
    if ($ === 1) Re.children = se;
    else if (1 < $) {
      for (var W = Array($), ie = 0; ie < $; ie++)
        W[ie] = arguments[ie + 2];
      Re.children = W;
    }
    if (E && E.defaultProps)
      for (le in $ = E.defaultProps, $)
        Re[le] === void 0 && (Re[le] = $[le]);
    return q(E, ke, Re);
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(E) {
    return { $$typeof: d, render: E };
  }, he.isValidElement = ce, he.lazy = function(E) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: E },
      _init: Te
    };
  }, he.memo = function(E, A) {
    return {
      $$typeof: y,
      type: E,
      compare: A === void 0 ? null : A
    };
  }, he.startTransition = We, he.unstable_useCacheRefresh = function() {
    return B.H.useCacheRefresh();
  }, he.use = function(E) {
    return B.H.use(E);
  }, he.useActionState = function(E, A, se) {
    return B.H.useActionState(E, A, se);
  }, he.useCallback = function(E, A) {
    return B.H.useCallback(E, A);
  }, he.useContext = function(E) {
    return B.H.useContext(E);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(E, A) {
    return B.H.useDeferredValue(E, A);
  }, he.useEffect = function(E, A) {
    return B.H.useEffect(E, A);
  }, he.useEffectEvent = function(E) {
    return B.H.useEffectEvent(E);
  }, he.useId = function() {
    return B.H.useId();
  }, he.useImperativeHandle = function(E, A, se) {
    return B.H.useImperativeHandle(E, A, se);
  }, he.useInsertionEffect = function(E, A) {
    return B.H.useInsertionEffect(E, A);
  }, he.useLayoutEffect = function(E, A) {
    return B.H.useLayoutEffect(E, A);
  }, he.useMemo = function(E, A) {
    return B.H.useMemo(E, A);
  }, he.useOptimistic = function(E, A) {
    return B.H.useOptimistic(E, A);
  }, he.useReducer = function(E, A, se) {
    return B.H.useReducer(E, A, se);
  }, he.useRef = function(E) {
    return B.H.useRef(E);
  }, he.useState = function(E) {
    return B.H.useState(E);
  }, he.useSyncExternalStore = function(E, A, se) {
    return B.H.useSyncExternalStore(
      E,
      A,
      se
    );
  }, he.useTransition = function() {
    return B.H.useTransition();
  }, he.version = "19.3.1", he;
}
var u2;
function g0() {
  return u2 || (u2 = 1, _f.exports = x5()), _f.exports;
}
var P = g0();
const b5 = /* @__PURE__ */ p0(P);
var Yf = { exports: {} }, Gs = {}, Hf = { exports: {} }, Bf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var r2;
function T5() {
  return r2 || (r2 = 1, (function(c) {
    function n(F, V) {
      var ee = F.length;
      F.push(V);
      e: for (; 0 < ee; ) {
        var Te = ee - 1 >>> 1, pe = F[Te];
        if (0 < r(pe, V))
          F[Te] = V, F[ee] = pe, ee = Te;
        else break e;
      }
    }
    function s(F) {
      return F.length === 0 ? null : F[0];
    }
    function o(F) {
      if (F.length === 0) return null;
      var V = F[0], ee = F.pop();
      if (ee !== V) {
        F[0] = ee;
        e: for (var Te = 0, pe = F.length, We = pe >>> 1; Te < We; ) {
          var lt = 2 * (Te + 1) - 1, Yt = F[lt], E = lt + 1, A = F[E];
          if (0 > r(Yt, ee))
            E < pe && 0 > r(A, Yt) ? (F[Te] = A, F[E] = ee, Te = E) : (F[Te] = Yt, F[lt] = ee, Te = lt);
          else if (E < pe && 0 > r(A, ee))
            F[Te] = A, F[E] = ee, Te = E;
          else break e;
        }
      }
      return V;
    }
    function r(F, V) {
      var ee = F.sortIndex - V.sortIndex;
      return ee !== 0 ? ee : F.id - V.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var m = Date, d = m.now();
      c.unstable_now = function() {
        return m.now() - d;
      };
    }
    var p = [], y = [], g = 1, b = null, S = 3, R = !1, C = !1, v = !1, k = !1, H = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, I = typeof setImmediate < "u" ? setImmediate : null;
    function D(F) {
      for (var V = s(y); V !== null; ) {
        if (V.callback === null) o(y);
        else if (V.startTime <= F)
          o(y), V.sortIndex = V.expirationTime, n(p, V);
        else break;
        V = s(y);
      }
    }
    function Z(F) {
      if (v = !1, D(F), !C)
        if (s(p) !== null)
          C = !0, K || (K = !0, ce());
        else {
          var V = s(y);
          V !== null && re(Z, V.startTime - F);
        }
    }
    var K = !1, _ = -1, B = 5, X = -1;
    function q() {
      return k ? !0 : !(c.unstable_now() - X < B);
    }
    function ne() {
      if (k = !1, K) {
        var F = c.unstable_now();
        X = F;
        var V = !0;
        try {
          e: {
            C = !1, v && (v = !1, Y(_), _ = -1), R = !0;
            var ee = S;
            try {
              t: {
                for (D(F), b = s(p); b !== null && !(b.expirationTime > F && q()); ) {
                  var Te = b.callback;
                  if (typeof Te == "function") {
                    b.callback = null, S = b.priorityLevel;
                    var pe = Te(
                      b.expirationTime <= F
                    );
                    if (F = c.unstable_now(), typeof pe == "function") {
                      b.callback = pe, D(F), V = !0;
                      break t;
                    }
                    b === s(p) && o(p), D(F);
                  } else o(p);
                  b = s(p);
                }
                if (b !== null) V = !0;
                else {
                  var We = s(y);
                  We !== null && re(
                    Z,
                    We.startTime - F
                  ), V = !1;
                }
              }
              break e;
            } finally {
              b = null, S = ee, R = !1;
            }
            V = void 0;
          }
        } finally {
          V ? ce() : K = !1;
        }
      }
    }
    var ce;
    if (typeof I == "function")
      ce = function() {
        I(ne);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), de = ge.port2;
      ge.port1.onmessage = ne, ce = function() {
        de.postMessage(null);
      };
    } else
      ce = function() {
        H(ne, 0);
      };
    function re(F, V) {
      _ = H(function() {
        F(c.unstable_now());
      }, V);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, c.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : B = 0 < F ? Math.floor(1e3 / F) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, c.unstable_next = function(F) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = S;
      }
      var ee = S;
      S = V;
      try {
        return F();
      } finally {
        S = ee;
      }
    }, c.unstable_requestPaint = function() {
      k = !0;
    }, c.unstable_runWithPriority = function(F, V) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var ee = S;
      S = F;
      try {
        return V();
      } finally {
        S = ee;
      }
    }, c.unstable_scheduleCallback = function(F, V, ee) {
      var Te = c.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? Te + ee : Te) : ee = Te, F) {
        case 1:
          var pe = -1;
          break;
        case 2:
          pe = 250;
          break;
        case 5:
          pe = 1073741823;
          break;
        case 4:
          pe = 1e4;
          break;
        default:
          pe = 5e3;
      }
      return pe = ee + pe, F = {
        id: g++,
        callback: V,
        priorityLevel: F,
        startTime: ee,
        expirationTime: pe,
        sortIndex: -1
      }, ee > Te ? (F.sortIndex = ee, n(y, F), s(p) === null && F === s(y) && (v ? (Y(_), _ = -1) : v = !0, re(Z, ee - Te))) : (F.sortIndex = pe, n(p, F), C || R || (C = !0, K || (K = !0, ce()))), F;
    }, c.unstable_shouldYield = q, c.unstable_wrapCallback = function(F) {
      var V = S;
      return function() {
        var ee = S;
        S = V;
        try {
          return F.apply(this, arguments);
        } finally {
          S = ee;
        }
      };
    };
  })(Bf)), Bf;
}
var c2;
function S5() {
  return c2 || (c2 = 1, Hf.exports = T5()), Hf.exports;
}
var Nf = { exports: {} }, kt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f2;
function v5() {
  if (f2) return kt;
  f2 = 1;
  var c = g0();
  function n(g) {
    var b = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      b += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        b += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + g + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var o = {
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
  }, r = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function d(g, b, S) {
    var R = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: R == null ? null : R === m ? m : "" + R,
      children: g,
      containerInfo: b,
      implementation: S
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, b) {
    if (g === "font") return "";
    if (typeof b == "string")
      return b === "use-credentials" ? b : "";
  }
  return kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, kt.browser = function(g) {
    return { $$typeof: f, _reason: g };
  }, kt.createPortal = function(g, b) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!b || b.nodeType !== 1 && b.nodeType !== 9 && b.nodeType !== 11)
      throw Error(n(299));
    return d(g, b, null, S);
  }, kt.flushSync = function(g) {
    var b = p.T, S = o.p;
    try {
      if (p.T = null, o.p = 2, g) return g();
    } finally {
      p.T = b, o.p = S, o.d.f();
    }
  }, kt.preconnect = function(g, b) {
    typeof g == "string" && (b ? (b = b.crossOrigin, b = typeof b == "string" ? b === "use-credentials" ? b : "" : void 0) : b = null, o.d.C(g, b));
  }, kt.prefetchDNS = function(g) {
    typeof g == "string" && o.d.D(g);
  }, kt.preinit = function(g, b) {
    if (typeof g == "string" && b && typeof b.as == "string") {
      var S = b.as, R = y(S, b.crossOrigin), C = typeof b.integrity == "string" ? b.integrity : void 0, v = typeof b.fetchPriority == "string" ? b.fetchPriority : void 0;
      S === "style" ? o.d.S(
        g,
        typeof b.precedence == "string" ? b.precedence : void 0,
        {
          crossOrigin: R,
          integrity: C,
          fetchPriority: v
        }
      ) : S === "script" && o.d.X(g, {
        crossOrigin: R,
        integrity: C,
        fetchPriority: v,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0
      });
    }
  }, kt.preinitModule = function(g, b) {
    if (typeof g == "string")
      if (typeof b == "object" && b !== null) {
        if (b.as == null || b.as === "script") {
          var S = y(
            b.as,
            b.crossOrigin
          );
          o.d.M(g, {
            crossOrigin: S,
            integrity: typeof b.integrity == "string" ? b.integrity : void 0,
            nonce: typeof b.nonce == "string" ? b.nonce : void 0,
            fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
          });
        }
      } else b == null && o.d.M(g);
  }, kt.preload = function(g, b) {
    if (typeof g == "string" && typeof b == "object" && b !== null && typeof b.as == "string") {
      var S = b.as, R = y(S, b.crossOrigin);
      o.d.L(g, S, {
        crossOrigin: R,
        integrity: typeof b.integrity == "string" ? b.integrity : void 0,
        nonce: typeof b.nonce == "string" ? b.nonce : void 0,
        type: typeof b.type == "string" ? b.type : void 0,
        fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0,
        referrerPolicy: typeof b.referrerPolicy == "string" ? b.referrerPolicy : void 0,
        imageSrcSet: typeof b.imageSrcSet == "string" ? b.imageSrcSet : void 0,
        imageSizes: typeof b.imageSizes == "string" ? b.imageSizes : void 0,
        media: typeof b.media == "string" ? b.media : void 0
      });
    }
  }, kt.preloadModule = function(g, b) {
    if (typeof g == "string")
      if (b) {
        var S = y(b.as, b.crossOrigin);
        o.d.m(g, {
          as: typeof b.as == "string" && b.as !== "script" ? b.as : void 0,
          crossOrigin: S,
          integrity: typeof b.integrity == "string" ? b.integrity : void 0,
          nonce: typeof b.nonce == "string" ? b.nonce : void 0,
          fetchPriority: typeof b.fetchPriority == "string" ? b.fetchPriority : void 0
        });
      } else o.d.m(g);
  }, kt.requestFormReset = function(g) {
    o.d.r(g);
  }, kt.unstable_batchedUpdates = function(g, b) {
    return g(b);
  }, kt.useFormState = function(g, b, S) {
    return p.H.useFormState(g, b, S);
  }, kt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, kt.version = "19.3.1", kt;
}
var m2;
function X2() {
  if (m2) return Nf.exports;
  m2 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (n) {
        console.error(n);
      }
  }
  return c(), Nf.exports = v5(), Nf.exports;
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
var h2;
function w5() {
  if (h2) return Gs;
  h2 = 1;
  var c = S5(), n = g0(), s = X2();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        t += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, i = t; i && !i.alternate; )
      t = i, (t.flags & 4098) !== 0 && (e = t.return), i = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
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
  function p(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var i = e, a = t; ; ) {
      var l = i.return;
      if (l === null) break;
      var u = l.alternate;
      if (u === null) {
        if (a = l.return, a !== null) {
          i = a;
          continue;
        }
        break;
      }
      if (l.child === u.child) {
        for (u = l.child; u; ) {
          if (u === i) return p(l), e;
          if (u === a) return p(l), t;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (i.return !== a.return) i = l, a = u;
      else {
        for (var h = !1, x = l.child; x; ) {
          if (x === i) {
            h = !0, i = l, a = u;
            break;
          }
          if (x === a) {
            h = !0, a = l, i = u;
            break;
          }
          x = x.sibling;
        }
        if (!h) {
          for (x = u.child; x; ) {
            if (x === i) {
              h = !0, i = u, a = l;
              break;
            }
            if (x === a) {
              h = !0, a = u, i = l;
              break;
            }
            x = x.sibling;
          }
          if (!h) throw Error(o(189));
        }
      }
      if (i.alternate !== a) throw Error(o(190));
    }
    if (i.tag !== 3) throw Error(o(188));
    return i.stateNode.current === i ? e : t;
  }
  function g(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = g(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function b(e, t, i, a, l, u) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, a, l, u) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && b(
        e.child,
        t,
        i,
        a,
        l,
        u
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function R(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function C(e) {
    var t = [null, null], i = S(e);
    return i === null || v(
      t,
      e,
      i.child,
      { foundSelf: !1 }
    ), t;
  }
  function v(e, t, i, a) {
    for (; i !== null; ) {
      if (i === t) a.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (a.foundSelf) return e[1] = i, !0;
        e[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && v(
        e,
        t,
        i.child,
        a
      ))
        return !0;
      i = i.sibling;
    }
    return !1;
  }
  function k(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var H = null, Y = null;
  function I(e, t, i) {
    return e === i ? !0 : e === t ? (H = e, !0) : !1;
  }
  function D(e, t, i) {
    return e === i ? (Y = e, !1) : e === t ? (Y !== null && (H = e), !0) : !1;
  }
  function Z(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function K(e, t, i) {
    for (var a = 0, l = e; l; l = i(l)) a++;
    l = 0;
    for (var u = t; u; u = i(u)) l++;
    for (; 0 < a - l; ) e = i(e), a--;
    for (; 0 < l - a; ) t = i(t), l--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = i(e), t = i(t);
    }
    return null;
  }
  var _ = Object.assign, B = Symbol.for("react.element"), X = Symbol.for("react.transitional.element"), q = Symbol.for("react.portal"), ne = Symbol.for("react.fragment"), ce = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), re = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), V = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), Te = Symbol.for("react.memo"), pe = Symbol.for("react.lazy"), We = Symbol.for("react.activity"), lt = Symbol.for("react.legacy_hidden"), Yt = Symbol.for("react.memo_cache_sentinel"), E = Symbol.for("react.view_transition"), A = Symbol.for("react.recoverable"), se = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = se && e[se] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Re = Symbol.for("react.client.reference");
  function ke(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Re ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ne:
        return "Fragment";
      case ge:
        return "Profiler";
      case ce:
        return "StrictMode";
      case V:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case We:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case q:
          return "Portal";
        case re:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case Te:
          return t = e.displayName || null, t !== null ? t : ke(e.type) || "Memo";
        case pe:
          t = e._payload, e = e._init;
          try {
            return ke(e(t));
          } catch {
          }
      }
    return null;
  }
  var $ = Array.isArray, W = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ae = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ki = [], Yn = -1;
  function Gi(e) {
    return { current: e };
  }
  function Tt(e) {
    0 > Yn || (e.current = ki[Yn], ki[Yn] = null, Yn--);
  }
  function Ue(e, t) {
    Yn++, ki[Yn] = e.current, e.current = t;
  }
  var Li = Gi(null), Nl = Gi(null), ga = Gi(null), eo = Gi(null);
  function to(e, t) {
    switch (Ue(ga, t), Ue(Nl, e), Ue(Li, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? g1(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = g1(t), e = y1(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Tt(Li), Ue(Li, e);
  }
  function Hn() {
    Tt(Li), Tt(Nl), Tt(ga);
  }
  function tr(e) {
    var t = e.memoizedState;
    t !== null && (Rl._currentValue = t.memoizedState, Ue(eo, e)), t = Li.current;
    var i = y1(t, e.type);
    t !== i && (Ue(Nl, e), Ue(Li, i));
  }
  function io(e) {
    Nl.current === e && (Tt(Li), Tt(Nl)), eo.current === e && (Tt(eo), Rl._currentValue = Ae);
  }
  var ir, Y0;
  function ya(e) {
    if (ir === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        ir = t && t[1] || "", Y0 = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ir + e + Y0;
  }
  var ar = !1;
  function nr(e, t) {
    if (!e || ar) return "";
    ar = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var U = function() {
                throw Error();
              };
              if (Object.defineProperty(U.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(U, []);
                } catch (Q) {
                  var j = Q;
                }
                Reflect.construct(e, [], U);
              } else {
                try {
                  U.call();
                } catch (Q) {
                  j = Q;
                }
                U = !1;
                try {
                  var G = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), U = !0, new e();
                } finally {
                  U && (G !== void 0 ? Object.defineProperty(e.prototype, "props", G) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                j = Q;
              }
              (U = e()) && typeof U.catch == "function" && U.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && j && typeof Q.stack == "string")
              return [Q.stack, j.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), h = u[0], x = u[1];
      if (h && x) {
        var w = h.split(`
`), J = x.split(`
`);
        for (l = a = 0; a < w.length && !w[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < J.length && !J[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === w.length || l === J.length)
          for (a = w.length - 1, l = J.length - 1; 1 <= a && 0 <= l && w[a] !== J[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (w[a] !== J[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || w[a] !== J[l]) {
                  var L = `
` + w[a].replace(" at new ", " at ");
                  return e.displayName && L.includes("<anonymous>") && (L = L.replace("<anonymous>", e.displayName)), L;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      ar = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? ya(i) : "";
  }
  function Tp(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return ya(e.type);
      case 16:
        return ya("Lazy");
      case 13:
        return e.child !== t && t !== null ? ya("Suspense Fallback") : ya("Suspense");
      case 19:
        return ya("SuspenseList");
      case 0:
      case 15:
        return nr(e.type, !1);
      case 11:
        return nr(e.type.render, !1);
      case 1:
        return nr(e.type, !0);
      case 31:
        return ya("Activity");
      case 30:
        return ya("ViewTransition");
      default:
        return "";
    }
  }
  function H0(e) {
    try {
      var t = "", i = null;
      do
        t += Tp(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var lr = Object.prototype.hasOwnProperty, sr = c.unstable_scheduleCallback, or = c.unstable_cancelCallback, Sp = c.unstable_shouldYield, vp = c.unstable_requestPaint, Wt = c.unstable_now, wp = c.unstable_getCurrentPriorityLevel, B0 = c.unstable_ImmediatePriority, N0 = c.unstable_UserBlockingPriority, ao = c.unstable_NormalPriority, Ep = c.unstable_LowPriority, U0 = c.unstable_IdlePriority, Rp = c.log, Mp = c.unstable_setDisableYieldValue, Ul = null, Qt = null;
  function xa(e) {
    if (typeof Rp == "function" && Mp(e), Qt && typeof Qt.setStrictMode == "function")
      try {
        Qt.setStrictMode(Ul, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : Cp, kp = Math.log, jp = Math.LN2;
  function Cp(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (kp(e) / jp | 0) | 0;
  }
  var no = 256, lo = 262144, so = 4194304;
  function an(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function oo(e, t, i) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var l = 0, u = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var x = a & 134217727;
    return x !== 0 ? (a = x & ~u, a !== 0 ? l = an(a) : (h &= x, h !== 0 ? l = an(h) : i || (i = x & ~e, i !== 0 && (l = an(i))))) : (x = a & ~u, x !== 0 ? l = an(x) : h !== 0 ? l = an(h) : i || (i = a & ~e, i !== 0 && (l = an(i)))), l === 0 ? 0 : t !== 0 && t !== l && (t & u) === 0 && (u = l & -l, i = t & -t, u >= i || u === 32 && (i & 4194048) !== 0) ? t : l;
  }
  function Dl(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function D0(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var a = 31 - qt(i), l = 1 << a;
        t |= e[a], i &= ~l;
      }
    return t;
  }
  function zp(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
  function I0() {
    var e = so;
    return so <<= 1, (so & 62914560) === 0 && (so = 4194304), e;
  }
  function ur(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function Il(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Jp(e, t, i, a, l, u) {
    var h = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var x = e.entanglements, w = e.expirationTimes, J = e.hiddenUpdates;
    for (i = h & ~i; 0 < i; ) {
      var L = 31 - qt(i), U = 1 << L;
      x[L] = 0, w[L] = -1;
      var j = J[L];
      if (j !== null)
        for (J[L] = null, L = 0; L < j.length; L++) {
          var G = j[L];
          G !== null && (G.lane &= -536870913);
        }
      i &= ~U;
    }
    a !== 0 && K0(e, a, 0), u !== 0 && l === 0 && e.tag !== 0 && (e.suspendedLanes |= u & ~(h & ~t));
  }
  function K0(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | i & 261930;
  }
  function A0(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var a = 31 - qt(i), l = 1 << a;
      l & t | e[a] & t && (e[a] |= t), i &= ~l;
    }
  }
  function F0(e, t) {
    var i = t & -t;
    return i = (i & 42) !== 0 ? 1 : rr(i), (i & (e.suspendedLanes | t)) !== 0 ? 0 : i;
  }
  function rr(e) {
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
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function cr(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function P0() {
    var e = ie.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : e2(e.type));
  }
  function X0(e, t) {
    var i = ie.p;
    try {
      return ie.p = e, t();
    } finally {
      ie.p = i;
    }
  }
  var Qi = Math.random().toString(36).slice(2), St = "__reactFiber$" + Qi, Ht = "__reactProps$" + Qi, Bn = "__reactContainer$" + Qi, V0 = "__reactEvents$" + Qi, Op = "__reactListeners$" + Qi, Zp = "__reactHandles$" + Qi, W0 = "__reactResources$" + Qi, Kl = "__reactMarker$" + Qi, uo = "__reactLoad$" + Qi;
  function ro(e) {
    delete e[St], delete e[Ht], delete e[Op], delete e[Zp];
  }
  function nn(e) {
    var t;
    if (t = e[St]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[Bn] || i[St]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = G1(e); e !== null; ) {
            if (i = e[St]) return i;
            e = G1(e);
          }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function Nn(e) {
    if (e = e[St] || e[Bn]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Al(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function Un(e) {
    var t = e[W0];
    return t || (t = e[W0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function pt(e) {
    e[Kl] = !0;
  }
  function Q0(e) {
    e[uo] = void 0;
  }
  var q0 = /* @__PURE__ */ new Set(), $0 = {};
  function ln(e, t) {
    Dn(e, t), Dn(e + "Capture", t);
  }
  function Dn(e, t) {
    for ($0[e] = t, e = 0; e < t.length; e++)
      q0.add(t[e]);
  }
  var Gp = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), em = {}, tm = {};
  function Lp(e) {
    return lr.call(tm, e) ? !0 : lr.call(em, e) ? !1 : Gp.test(e) ? tm[e] = !0 : (em[e] = !0, !1);
  }
  var Ce = !1;
  function im() {
    var e = Ce;
    return Ce = !1, e;
  }
  function co(e, t, i) {
    if (Lp(t))
      if (i === null) e.removeAttribute(t);
      else {
        switch (typeof i) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, i);
      }
  }
  function fo(e, t, i) {
    if (i === null) e.removeAttribute(t);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, i);
    }
  }
  function qi(e, t, i, a) {
    if (a === null) e.removeAttribute(i);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(i);
          return;
      }
      e.setAttributeNS(t, i, a);
    }
  }
  function $t(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function am(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function _p(e, t, i) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var l = a.get, u = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(h) {
          i = "" + h, u.call(this, h);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(h) {
          i = "" + h;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function fr(e) {
    if (!e._valueTracker) {
      var t = am(e) ? "checked" : "value";
      e._valueTracker = _p(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function nm(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), a = "";
    return e && (a = am(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== i ? (t.setValue(e), !0) : !1;
  }
  var Yp = /[\n"\\]/g;
  function di(e) {
    return e.replace(
      Yp,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function mr(e, t, i, a, l, u, h, x) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + $t(t)) : e.value !== "" + $t(t) && (e.value = "" + $t(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? h === "number" && e.value == t ? hr(e, $t(e.value)) : hr(e, $t(t)) : i != null ? hr(e, $t(i)) : a != null && e.removeAttribute("value"), l == null && u != null && (e.defaultChecked = !!u), l != null && (e.checked = l && typeof l != "function" && typeof l != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + $t(x) : e.removeAttribute("name");
  }
  function lm(e, t, i, a, l, u, h, x) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (e.type = u), t != null || i != null) {
      if (!(u !== "submit" && u !== "reset" || t != null)) {
        fr(e);
        return;
      }
      i = i != null ? "" + $t(i) : "", t = t != null ? "" + $t(t) : i, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = x ? e.checked : !!a, e.defaultChecked = !!a, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), fr(e);
  }
  function hr(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function In(e, t, i, a) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < i.length; l++)
        t["$" + i[l]] = !0;
      for (i = 0; i < e.length; i++)
        l = t.hasOwnProperty("$" + e[i].value), e[i].selected !== l && (e[i].selected = l), l && a && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + $t(i), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === i) {
          e[l].selected = !0, a && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function sm(e, t, i) {
    if (t != null && (t = "" + $t(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + $t(i) : "";
  }
  function om(e, t, i, a) {
    if (t == null) {
      if (a != null) {
        if (i != null) throw Error(o(92));
        if ($(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), t = i;
    }
    i = $t(t), e.defaultValue = i, a = e.textContent, a === i && a !== "" && a !== null && (e.value = a), fr(e);
  }
  function Kn(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Hp = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function um(e, t, i) {
    var a = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, i) : typeof i != "number" || i === 0 || Hp.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function rm(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, i != null) {
      for (var a in i)
        !i.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ce = !0);
      for (var l in t)
        a = t[l], t.hasOwnProperty(l) && i[l] !== a && (um(e, l, a), Ce = !0);
    } else
      for (var u in t)
        t.hasOwnProperty(u) && um(e, u, t[u]);
  }
  function dr(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  var Bp = /* @__PURE__ */ new Map([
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
  ]), Np = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function mo(e) {
    return Np.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function _i() {
  }
  var pr = null;
  function gr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var An = null, Fn = null;
  function cm(e) {
    var t = Nn(e);
    if (t && (e = t.stateNode)) {
      var i = e[Ht] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (mr(
            e,
            i.value,
            i.defaultValue,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name
          ), t = i.name, i.type === "radio" && t != null) {
            for (i = e; i.parentNode; ) i = i.parentNode;
            for (i = i.querySelectorAll(
              'input[name="' + di(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < i.length; t++) {
              var a = i[t];
              if (a !== e && a.form === e.form) {
                var l = a[Ht] || null;
                if (!l) throw Error(o(90));
                mr(
                  a,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (t = 0; t < i.length; t++)
              a = i[t], a.form === e.form && nm(a);
          }
          break e;
        case "textarea":
          sm(e, i.value, i.defaultValue);
          break e;
        case "select":
          t = i.value, t != null && In(e, !!i.multiple, t, !1);
      }
    }
  }
  var yr = !1;
  function fm(e, t, i) {
    if (yr) return e(t, i);
    yr = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (yr = !1, (An !== null || Fn !== null) && (hu(), An && (t = An, e = Fn, Fn = An = null, cm(t), e)))
        for (t = 0; t < e.length; t++) cm(e[t]);
    }
  }
  function Fl(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var a = i[Ht] || null;
    if (a === null) return null;
    i = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (i && typeof i != "function")
      throw Error(
        o(231, t, typeof i)
      );
    return i;
  }
  var $i = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), xr = !1;
  if ($i)
    try {
      var Pl = {};
      Object.defineProperty(Pl, "passive", {
        get: function() {
          xr = !0;
        }
      }), window.addEventListener("test", Pl, Pl), window.removeEventListener("test", Pl, Pl);
    } catch {
      xr = !1;
    }
  var ba = null, br = null, ho = null;
  function mm() {
    if (ho) return ho;
    var e, t = br, i = t.length, a, l = "value" in ba ? ba.value : ba.textContent, u = l.length;
    for (e = 0; e < i && t[e] === l[e]; e++) ;
    var h = i - e;
    for (a = 1; a <= h && t[i - a] === l[u - a]; a++) ;
    return ho = l.slice(e, 1 < a ? 1 - a : void 0);
  }
  function po(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function go() {
    return !0;
  }
  function hm() {
    return !1;
  }
  function Zt(e) {
    function t(i, a, l, u, h) {
      this._reactName = i, this._targetInst = l, this.type = a, this.nativeEvent = u, this.target = h, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (i = e[x], this[x] = i ? i(u) : u[x]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? go : hm, this.isPropagationStopped = hm, this;
    }
    return _(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = go);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = go);
      },
      persist: function() {
      },
      isPersistent: go
    }), t;
  }
  var Ta = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, yo = Zt(Ta), Xl = _({}, Ta, { view: 0, detail: 0 }), Up = Zt(Xl), Tr, Sr, Vl, xo = _({}, Xl, {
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
    getModifierState: wr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Vl && (Vl && e.type === "mousemove" ? (Tr = e.screenX - Vl.screenX, Sr = e.screenY - Vl.screenY) : Sr = Tr = 0, Vl = e), Tr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Sr;
    }
  }), dm = Zt(xo), Dp = _({}, xo, { dataTransfer: 0 }), Ip = Zt(Dp), Kp = _({}, Xl, { relatedTarget: 0 }), vr = Zt(Kp), Ap = _({}, Ta, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fp = Zt(Ap), Pp = _({}, Ta, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Xp = Zt(Pp), Vp = _({}, Ta, { data: 0 }), pm = Zt(Vp), Wp = {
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
  }, Qp = {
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
  }, qp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function $p(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qp[e]) ? !!t[e] : !1;
  }
  function wr() {
    return $p;
  }
  var eg = _({}, Xl, {
    key: function(e) {
      if (e.key) {
        var t = Wp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = po(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qp[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wr,
    charCode: function(e) {
      return e.type === "keypress" ? po(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? po(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), tg = Zt(eg), ig = _({}, xo, {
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
  }), gm = Zt(ig), ag = _({}, Ta, { submitter: 0 }), ng = Zt(ag), lg = _({}, Xl, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wr
  }), sg = Zt(lg), og = _({}, Ta, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ug = Zt(og), rg = _({}, xo, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), cg = Zt(rg), fg = _({}, Ta, {
    newState: 0,
    oldState: 0,
    source: 0
  }), mg = Zt(fg), hg = [9, 13, 27, 32], Er = $i && "CompositionEvent" in window, Wl = null;
  $i && "documentMode" in document && (Wl = document.documentMode);
  var dg = $i && "TextEvent" in window && !Wl, ym = $i && (!Er || Wl && 8 < Wl && 11 >= Wl), xm = " ", bm = !1;
  function Tm(e, t) {
    switch (e) {
      case "keyup":
        return hg.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Sm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Pn = !1;
  function pg(e, t) {
    switch (e) {
      case "compositionend":
        return Sm(t);
      case "keypress":
        return t.which !== 32 ? null : (bm = !0, xm);
      case "textInput":
        return e = t.data, e === xm && bm ? null : e;
      default:
        return null;
    }
  }
  function gg(e, t) {
    if (Pn)
      return e === "compositionend" || !Er && Tm(e, t) ? (e = mm(), ho = br = ba = null, Pn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ym && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var yg = {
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
  function vm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!yg[e.type] : t === "textarea";
  }
  function wm(e, t, i, a) {
    An ? Fn ? Fn.push(a) : Fn = [a] : An = a, t = bu(t, "onChange"), 0 < t.length && (i = new yo(
      "onChange",
      "change",
      null,
      i,
      a
    ), e.push({ event: i, listeners: t }));
  }
  var Ql = null, ql = null;
  function xg(e) {
    c1(e, 0);
  }
  function bo(e) {
    var t = Al(e);
    if (nm(t)) return e;
  }
  function Em(e, t) {
    if (e === "change") return t;
  }
  var Rm = !1;
  if ($i) {
    var Rr;
    if ($i) {
      var Mr = "oninput" in document;
      if (!Mr) {
        var Mm = document.createElement("div");
        Mm.setAttribute("oninput", "return;"), Mr = typeof Mm.oninput == "function";
      }
      Rr = Mr;
    } else Rr = !1;
    Rm = Rr && (!document.documentMode || 9 < document.documentMode);
  }
  function km() {
    Ql && (Ql.detachEvent("onpropertychange", jm), ql = Ql = null);
  }
  function jm(e) {
    if (e.propertyName === "value" && bo(ql)) {
      var t = [];
      wm(
        t,
        ql,
        e,
        gr(e)
      ), fm(xg, t);
    }
  }
  function bg(e, t, i) {
    e === "focusin" ? (km(), Ql = t, ql = i, Ql.attachEvent("onpropertychange", jm)) : e === "focusout" && km();
  }
  function Tg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return bo(ql);
  }
  function Sg(e, t) {
    if (e === "click") return bo(t);
  }
  function vg(e, t) {
    if (e === "input" || e === "change")
      return bo(t);
  }
  function wg(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ei = typeof Object.is == "function" ? Object.is : wg;
  function $l(e, t) {
    if (ei(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), a = Object.keys(t);
    if (i.length !== a.length) return !1;
    for (a = 0; a < i.length; a++) {
      var l = i[a];
      if (!lr.call(t, l) || !ei(e[l], t[l]))
        return !1;
    }
    return !0;
  }
  function kr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Cm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function zm(e, t) {
    var i = Cm(e);
    e = 0;
    for (var a; i; ) {
      if (i.nodeType === 3) {
        if (a = e + i.textContent.length, e <= t && a >= t)
          return { node: i, offset: t - e };
        e = a;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = Cm(i);
    }
  }
  function Jm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Jm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Om(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = kr(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = kr(e.document);
    }
    return t;
  }
  function jr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Eg = $i && "documentMode" in document && 11 >= document.documentMode, Xn = null, Cr = null, es = null, zr = !1;
  function Zm(e, t, i) {
    var a = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    zr || Xn == null || Xn !== kr(a) || (a = Xn, "selectionStart" in a && jr(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), es && $l(es, a) || (es = a, a = bu(Cr, "onSelect"), 0 < a.length && (t = new yo(
      "onSelect",
      "select",
      null,
      t,
      i
    ), e.push({ event: t, listeners: a }), t.target = Xn)));
  }
  function sn(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var Vn = {
    animationend: sn("Animation", "AnimationEnd"),
    animationiteration: sn("Animation", "AnimationIteration"),
    animationstart: sn("Animation", "AnimationStart"),
    transitionrun: sn("Transition", "TransitionRun"),
    transitionstart: sn("Transition", "TransitionStart"),
    transitioncancel: sn("Transition", "TransitionCancel"),
    transitionend: sn("Transition", "TransitionEnd")
  }, Jr = {}, Gm = {};
  $i && (Gm = document.createElement("div").style, "AnimationEvent" in window || (delete Vn.animationend.animation, delete Vn.animationiteration.animation, delete Vn.animationstart.animation), "TransitionEvent" in window || delete Vn.transitionend.transition);
  function on(e) {
    if (Jr[e]) return Jr[e];
    if (!Vn[e]) return e;
    var t = Vn[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in Gm)
        return Jr[e] = t[i];
    return e;
  }
  var Lm = on("animationend"), _m = on("animationiteration"), Ym = on("animationstart"), Rg = on("transitionrun"), Mg = on("transitionstart"), kg = on("transitioncancel"), Hm = on("transitionend"), Bm = /* @__PURE__ */ new Map(), Or = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Or.push("scrollEnd");
  function ji(e, t) {
    Bm.set(e, t), ln(t, [e]);
  }
  var jg = 0;
  function ea(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Oi.identifierPrefix;
    var i = jg++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function Nm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, i = pl;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var l = e[i[a]];
        if (l != null) {
          if (l === "none") return "none";
          t = t == null ? l : t + (" " + l);
        }
      }
    return t ?? e.default;
  }
  function ta(e, t) {
    return e = Nm(e), t = Nm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var To = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, pi = [], Wn = 0, Zr = 0;
  function So() {
    for (var e = Wn, t = Zr = Wn = 0; t < e; ) {
      var i = pi[t];
      pi[t++] = null;
      var a = pi[t];
      pi[t++] = null;
      var l = pi[t];
      pi[t++] = null;
      var u = pi[t];
      if (pi[t++] = null, a !== null && l !== null) {
        var h = a.pending;
        h === null ? l.next = l : (l.next = h.next, h.next = l), a.pending = l;
      }
      u !== 0 && Um(i, l, u);
    }
  }
  function vo(e, t, i, a) {
    pi[Wn++] = e, pi[Wn++] = t, pi[Wn++] = i, pi[Wn++] = a, Zr |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Gr(e, t, i, a) {
    return vo(e, t, i, a), wo(e);
  }
  function un(e, t) {
    return vo(e, null, null, t), wo(e);
  }
  function Um(e, t, i) {
    e.lanes |= i;
    var a = e.alternate;
    a !== null && (a.lanes |= i);
    for (var l = !1, u = e.return; u !== null; )
      u.childLanes |= i, a = u.alternate, a !== null && (a.childLanes |= i), u.tag === 22 && (e = u.stateNode, e === null || e._visibility & 1 || (l = !0)), e = u, u = u.return;
    return e.tag === 3 ? (u = e.stateNode, l && t !== null && (l = 31 - qt(i), e = u.hiddenUpdates, a = e[l], a === null ? e[l] = [t] : a.push(t), t.lane = i | 536870912), u) : null;
  }
  function wo(e) {
    if (50 < vs)
      throw vs = 0, mu = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Qn = {};
  function Cg(e, t, i, a) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Bt(e, t, i, a) {
    return new Cg(e, t, i, a);
  }
  function Lr(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ia(e, t) {
    var i = e.alternate;
    return i === null ? (i = Bt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function Dm(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Eo(e, t, i, a, l, u) {
    var h = 0;
    if (a = e, typeof a == "function") Lr(a) && (h = 1);
    else if (typeof a == "string")
      h = a5(
        e,
        i,
        Li.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case We:
          return e = Bt(31, i, t, l), e.elementType = We, e.lanes = u, e;
        case ne:
          return rn(i.children, l, u, t);
        case ce:
          h = 8, l |= 24;
          break;
        case ge:
          return e = Bt(12, i, t, l | 2), e.elementType = ge, e.lanes = u, e;
        case V:
          return e = Bt(13, i, t, l), e.elementType = V, e.lanes = u, e;
        case ee:
          return e = Bt(19, i, t, l), e.elementType = ee, e.lanes = u, e;
        case lt:
        case E:
          return e = l | 32, e = Bt(30, i, t, e), e.elementType = E, e.lanes = u, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case re:
                h = 10;
                break e;
              case de:
                h = 9;
                break e;
              case F:
                h = 11;
                break e;
              case Te:
                h = 14;
                break e;
              case pe:
                h = 16, a = null;
                break e;
            }
          h = 29, i = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Bt(h, i, t, l), t.elementType = e, t.type = a, t.lanes = u, t;
  }
  function rn(e, t, i, a) {
    return e = Bt(7, e, a, t), e.lanes = i, e;
  }
  function _r(e, t, i) {
    return e = Bt(6, e, null, t), e.lanes = i, e;
  }
  function Im(e) {
    var t = Bt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Yr(e, t, i) {
    return t = Bt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = i, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Km = /* @__PURE__ */ new WeakMap();
  function gi(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = Km.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: H0(t)
      }, Km.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: H0(t)
    };
  }
  var qn = [], $n = 0, Ro = null, ts = 0, yi = [], xi = 0, Sa = null, Yi = 1, Hi = "";
  function aa(e, t) {
    qn[$n++] = ts, qn[$n++] = Ro, Ro = e, ts = t;
  }
  function Am(e, t, i) {
    yi[xi++] = Yi, yi[xi++] = Hi, yi[xi++] = Sa, Sa = e;
    var a = Yi;
    e = Hi;
    var l = 32 - qt(a) - 1;
    a &= ~(1 << l), i += 1;
    var u = 32 - qt(t) + l;
    if (30 < u) {
      var h = l - l % 5;
      u = (a & (1 << h) - 1).toString(32), a >>= h, l -= h, Yi = 1 << 32 - qt(t) + l | i << l | a, Hi = u + e;
    } else
      Yi = 1 << u | i << l | a, Hi = e;
  }
  function Mo(e) {
    e.return !== null && (aa(e, 1), Am(e, 1, 0));
  }
  function Hr(e) {
    for (; e === Ro; )
      Ro = qn[--$n], qn[$n] = null, ts = qn[--$n], qn[$n] = null;
    for (; e === Sa; )
      Sa = yi[--xi], yi[xi] = null, Hi = yi[--xi], yi[xi] = null, Yi = yi[--xi], yi[xi] = null;
  }
  function Fm(e, t) {
    yi[xi++] = Yi, yi[xi++] = Hi, yi[xi++] = Sa, Yi = t.id, Hi = t.overflow, Sa = e;
  }
  var gt = null, De = null, be = !1, va = null, bi = !1, Br = Error(o(519));
  function wa(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw is(gi(t, e)), Br;
  }
  function Pm(e) {
    var t = e.stateNode, i = e.type, a = e.memoizedProps;
    switch (t[St] = e, t[Ht] = a, i) {
      case "dialog":
        ve("cancel", t), ve("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ve("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < Es.length; i++)
          ve(Es[i], t);
        break;
      case "source":
        ve("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ve("error", t), ve("load", t);
        break;
      case "details":
        ve("toggle", t);
        break;
      case "input":
        ve("invalid", t), lm(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ve("invalid", t);
        break;
      case "textarea":
        ve("invalid", t), om(t, a.value, a.defaultValue, a.children);
    }
    i = a.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || a.suppressHydrationWarning === !0 || d1(t.textContent, i) ? (a.popover != null && (ve("beforetoggle", t), ve("toggle", t)), a.onScroll != null && ve("scroll", t), a.onScrollEnd != null && ve("scrollend", t), a.onClick != null && (t.onclick = _i), t = !0) : t = !1, t || wa(e, !0);
  }
  function ko(e) {
    for (gt = e.return; gt; )
      switch (gt.tag) {
        case 5:
        case 31:
        case 13:
          bi = !1;
          return;
        case 27:
        case 3:
          bi = !0;
          return;
        default:
          gt = gt.return;
      }
  }
  function el(e) {
    if (e !== gt) return !1;
    if (!be) return ko(e), be = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || gf(e.type, e.memoizedProps)), i = !i), i && De && wa(e), ko(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      De = Z1(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      De = Z1(e);
    } else
      t === 27 ? (t = De, Ba(e.type) ? (e = Rf, Rf = null, De = e) : De = t) : De = gt ? Si(e.stateNode.nextSibling) : null;
    return !0;
  }
  function cn() {
    De = gt = null, be = !1;
  }
  function Nr() {
    var e = va;
    return e !== null && (Dt === null ? Dt = e : Dt.push.apply(
      Dt,
      e
    ), va = null), e;
  }
  function is(e) {
    va === null ? va = [e] : va.push(e);
  }
  var Ur = Gi(null), fn = null, na = null;
  function Ea(e, t, i) {
    Ue(Ur, t._currentValue), t._currentValue = i;
  }
  function la(e) {
    e._currentValue = Ur.current, Tt(Ur);
  }
  function jo(e, t, i) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function Dr(e, t, i, a) {
    var l = e.child;
    for (l !== null && (l.return = e); l !== null; ) {
      var u = l.dependencies;
      if (u !== null) {
        var h = l.child;
        u = u.firstContext;
        e: for (; u !== null; ) {
          var x = u;
          u = l;
          for (var w = 0; w < t.length; w++)
            if (x.context === t[w]) {
              u.lanes |= i, x = u.alternate, x !== null && (x.lanes |= i), jo(
                u.return,
                i,
                e
              ), a || (h = null);
              break e;
            }
          u = x.next;
        }
      } else if (l.tag === 18) {
        if (h = l.return, h === null) throw Error(o(341));
        h.lanes |= i, u = h.alternate, u !== null && (u.lanes |= i), jo(h, i, e), h = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= i, h = l.alternate, h !== null && (h.lanes |= i), jo(
          l.return,
          i,
          e
        ), h = l.child, h = h !== null ? h.sibling : null) : h = l.child;
      if (h !== null) h.return = l;
      else
        for (h = l; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (l = h.sibling, l !== null) {
            l.return = h.return, h = l;
            break;
          }
          h = h.return;
        }
      l = h;
    }
  }
  function mn(e, t, i, a) {
    e = null;
    for (var l = t, u = !1; l !== null; ) {
      if (!u) {
        if ((l.flags & 524288) !== 0) u = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var h = l.alternate;
        if (h === null) throw Error(o(387));
        if (h = h.memoizedProps, h !== null) {
          var x = l.type;
          ei(l.pendingProps.value, h.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (l === eo.current) {
        if (h = l.alternate, h === null) throw Error(o(387));
        h.memoizedState.memoizedState !== l.memoizedState.memoizedState && (e !== null ? e.push(Rl) : e = [Rl]);
      }
      l = l.return;
    }
    return e !== null && Dr(
      t,
      e,
      i,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Co(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ei(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function hn(e) {
    fn = e, na = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function vt(e) {
    return Xm(fn, e);
  }
  function zo(e, t) {
    return fn === null && hn(e), Xm(e, t);
  }
  function Xm(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, na === null) {
      if (e === null) throw Error(o(308));
      na = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else na = na.next = t;
    return i;
  }
  var zg = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(i, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(i) {
        return i();
      });
    };
  }, Jg = c.unstable_scheduleCallback, Og = c.unstable_NormalPriority, ut = {
    $$typeof: re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ir() {
    return {
      controller: new zg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function as(e) {
    e.refCount--, e.refCount === 0 && Jg(Og, function() {
      e.controller.abort();
    });
  }
  function Vm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        i.indexOf(a) === -1 && i.push(a);
      }
    }
  }
  var ns = null;
  function Zg(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ls = null, Kr = 0, dn = 0, tl = null;
  function Gg(e, t) {
    if (ls === null) {
      var i = ls = [];
      Kr = 0, dn = of(), tl = {
        status: "pending",
        value: void 0,
        then: function(a) {
          i.push(a);
        }
      };
    }
    return Kr++, t.then(Wm, Wm), t;
  }
  function Wm() {
    if (--Kr === 0 && (ns = null, ls !== null)) {
      tl !== null && (tl.status = "fulfilled");
      var e = ls;
      ls = null, dn = 0, tl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Lg(e, t) {
    var i = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        i.push(l);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var l = 0; l < i.length; l++) (0, i[l])(t);
      },
      function(l) {
        for (a.status = "rejected", a.reason = l, l = 0; l < i.length; l++)
          (0, i[l])(void 0);
      }
    ), a;
  }
  var Qm = W.S;
  W.S = function(e, t) {
    if (Id = Wt(), typeof t == "object" && t !== null && typeof t.then == "function" && Gg(e, t), ns !== null)
      for (var i = bl; i !== null; )
        Vm(i, ns), i = i.next;
    if (i = e.types, i !== null) {
      for (var a = bl; a !== null; )
        Vm(a, i), a = a.next;
      if (dn !== 0) {
        a = ns, a === null && (a = ns = []);
        for (var l = 0; l < i.length; l++) {
          var u = i[l];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    Qm !== null && Qm(e, t);
  };
  var pn = Gi(null);
  function Ar() {
    var e = pn.current;
    return e !== null ? e : Be.pooledCache;
  }
  function Jo(e, t) {
    t === null ? Ue(pn, pn.current) : Ue(pn, t.pool);
  }
  function qm() {
    var e = Ar();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var il = Error(o(460)), Fr = Error(o(474)), Oo = Error(o(542)), Zo = { then: function() {
  } };
  function $m(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function eh(e, t, i) {
    switch (i = e[i], i === void 0 ? e.push(t) : i !== t && (t.then(_i, _i), t = i), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, ih(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(_i, _i);
        else {
          if (e = Be, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "fulfilled", l.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var l = t;
                l.status = "rejected", l.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, ih(e), e;
        }
        throw yn = t, il;
    }
  }
  function gn(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (yn = i, il) : i;
    }
  }
  var yn = null;
  function th() {
    if (yn === null) throw Error(o(459));
    var e = yn;
    return yn = null, e;
  }
  function ih(e) {
    if (e === il || e === Oo)
      throw Error(o(483));
  }
  var al = null, ss = 0;
  function Go(e) {
    var t = ss;
    return ss += 1, al === null && (al = []), eh(al, e, t);
  }
  function Ra(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Lo(e, t) {
    throw t.$$typeof === B ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function ah(e) {
    function t(z, M) {
      if (e) {
        var O = z.deletions;
        O === null ? (z.deletions = [M], z.flags |= 16) : O.push(M);
      }
    }
    function i(z, M) {
      if (!e) return null;
      for (; M !== null; )
        t(z, M), M = M.sibling;
      return null;
    }
    function a(z) {
      for (var M = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? M.set(z.index, z) : M.set(z.key, z), z = z.sibling;
      return M;
    }
    function l(z, M) {
      return z = ia(z, M), z.index = 0, z.sibling = null, z;
    }
    function u(z, M, O) {
      return z.index = O, e ? (O = z.alternate, O !== null ? (O = O.index, O < M ? (z.flags |= 2, M) : O) : (z.flags |= 134217730, M)) : (z.flags |= 1048576, M);
    }
    function h(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function x(z, M, O, N) {
      return M === null || M.tag !== 6 ? (M = _r(O, z.mode, N), M.return = z, M) : (M = l(M, O), M.return = z, M);
    }
    function w(z, M, O, N) {
      var te = O.type;
      return te === ne ? (z = L(
        z,
        M,
        O.props.children,
        N,
        O.key
      ), Ra(z, O), z) : M !== null && (M.elementType === te || typeof te == "object" && te !== null && te.$$typeof === pe && gn(te) === M.type) ? (M = l(M, O.props), Ra(M, O), M.return = z, M) : (M = Eo(
        O.type,
        O.key,
        O.props,
        null,
        z.mode,
        N
      ), Ra(M, O), M.return = z, M);
    }
    function J(z, M, O, N) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== O.containerInfo || M.stateNode.implementation !== O.implementation ? (M = Yr(O, z.mode, N), M.return = z, M) : (M = l(M, O.children || []), M.return = z, M);
    }
    function L(z, M, O, N, te) {
      return M === null || M.tag !== 7 ? (M = rn(
        O,
        z.mode,
        N,
        te
      ), M.return = z, M) : (M = l(M, O), M.return = z, M);
    }
    function U(z, M, O) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return M = _r(
          "" + M,
          z.mode,
          O
        ), M.return = z, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case X:
            return O = Eo(
              M.type,
              M.key,
              M.props,
              null,
              z.mode,
              O
            ), Ra(O, M), O.return = z, O;
          case q:
            return M = Yr(
              M,
              z.mode,
              O
            ), M.return = z, M;
          case pe:
            return M = gn(M), U(z, M, O);
        }
        if ($(M) || le(M))
          return M = rn(
            M,
            z.mode,
            O,
            null
          ), M.return = z, M;
        if (typeof M.then == "function")
          return U(z, Go(M), O);
        if (M.$$typeof === re)
          return U(
            z,
            zo(z, M),
            O
          );
        Lo(z, M);
      }
      return null;
    }
    function j(z, M, O, N) {
      var te = M !== null ? M.key : null;
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return te !== null ? null : x(z, M, "" + O, N);
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case X:
            return O.key === te ? w(z, M, O, N) : null;
          case q:
            return O.key === te ? J(z, M, O, N) : null;
          case pe:
            return O = gn(O), j(z, M, O, N);
        }
        if ($(O) || le(O))
          return te !== null ? null : L(z, M, O, N, null);
        if (typeof O.then == "function")
          return j(
            z,
            M,
            Go(O),
            N
          );
        if (O.$$typeof === re)
          return j(
            z,
            M,
            zo(z, O),
            N
          );
        Lo(z, O);
      }
      return null;
    }
    function G(z, M, O, N, te) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return z = z.get(O) || null, x(M, z, "" + N, te);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case X:
            return z = z.get(
              N.key === null ? O : N.key
            ) || null, w(M, z, N, te);
          case q:
            return z = z.get(
              N.key === null ? O : N.key
            ) || null, J(M, z, N, te);
          case pe:
            return N = gn(N), G(
              z,
              M,
              O,
              N,
              te
            );
        }
        if ($(N) || le(N))
          return z = z.get(O) || null, L(M, z, N, te, null);
        if (typeof N.then == "function")
          return G(
            z,
            M,
            O,
            Go(N),
            te
          );
        if (N.$$typeof === re)
          return G(
            z,
            M,
            O,
            zo(M, N),
            te
          );
        Lo(M, N);
      }
      return null;
    }
    function Q(z, M, O, N) {
      for (var te = null, Ee = null, oe = M, fe = M = 0, ft = null; oe !== null && fe < O.length; fe++) {
        oe.index > fe ? (ft = oe, oe = null) : ft = oe.sibling;
        var je = j(
          z,
          oe,
          O[fe],
          N
        );
        if (je === null) {
          oe === null && (oe = ft);
          break;
        }
        e && oe && je.alternate === null && t(z, oe), M = u(je, M, fe), Ee === null ? te = je : Ee.sibling = je, Ee = je, oe = ft;
      }
      if (fe === O.length)
        return i(z, oe), be && aa(z, fe), te;
      if (oe === null) {
        for (; fe < O.length; fe++)
          oe = U(z, O[fe], N), oe !== null && (M = u(
            oe,
            M,
            fe
          ), Ee === null ? te = oe : Ee.sibling = oe, Ee = oe);
        return be && aa(z, fe), te;
      }
      for (oe = a(oe); fe < O.length; fe++)
        ft = G(
          oe,
          z,
          fe,
          O[fe],
          N
        ), ft !== null && (e && (je = ft.alternate, je !== null && oe.delete(je.key === null ? fe : je.key)), M = u(
          ft,
          M,
          fe
        ), Ee === null ? te = ft : Ee.sibling = ft, Ee = ft);
      return e && oe.forEach(function(Ka) {
        return t(z, Ka);
      }), be && aa(z, fe), te;
    }
    function ae(z, M, O, N) {
      if (O == null) throw Error(o(151));
      for (var te = null, Ee = null, oe = M, fe = M = 0, ft = null, je = O.next(); oe !== null && !je.done; fe++, je = O.next()) {
        oe.index > fe ? (ft = oe, oe = null) : ft = oe.sibling;
        var Ka = j(z, oe, je.value, N);
        if (Ka === null) {
          oe === null && (oe = ft);
          break;
        }
        e && oe && Ka.alternate === null && t(z, oe), M = u(Ka, M, fe), Ee === null ? te = Ka : Ee.sibling = Ka, Ee = Ka, oe = ft;
      }
      if (je.done)
        return i(z, oe), be && aa(z, fe), te;
      if (oe === null) {
        for (; !je.done; fe++, je = O.next())
          je = U(z, je.value, N), je !== null && (M = u(je, M, fe), Ee === null ? te = je : Ee.sibling = je, Ee = je);
        return be && aa(z, fe), te;
      }
      for (oe = a(oe); !je.done; fe++, je = O.next())
        je = G(oe, z, fe, je.value, N), je !== null && (e && (ft = je.alternate, ft !== null && oe.delete(
          ft.key === null ? fe : ft.key
        )), M = u(je, M, fe), Ee === null ? te = je : Ee.sibling = je, Ee = je);
      return e && oe.forEach(function(p5) {
        return t(z, p5);
      }), be && aa(z, fe), te;
    }
    function xe(z, M, O, N) {
      if (typeof O == "object" && O !== null && O.type === ne && O.key === null && O.props.ref === void 0 && (O = O.props.children), typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case X:
            e: {
              for (var te = O.key; M !== null; ) {
                if (M.key === te) {
                  if (te = O.type, te === ne) {
                    if (M.tag === 7) {
                      i(
                        z,
                        M.sibling
                      ), N = l(
                        M,
                        O.props.children
                      ), Ra(N, O), N.return = z, z = N;
                      break e;
                    }
                  } else if (M.elementType === te || typeof te == "object" && te !== null && te.$$typeof === pe && gn(te) === M.type) {
                    i(
                      z,
                      M.sibling
                    ), N = l(M, O.props), Ra(N, O), N.return = z, z = N;
                    break e;
                  }
                  i(z, M);
                  break;
                } else t(z, M);
                M = M.sibling;
              }
              O.type === ne ? (N = rn(
                O.props.children,
                z.mode,
                N,
                O.key
              ), Ra(N, O), N.return = z, z = N) : (N = Eo(
                O.type,
                O.key,
                O.props,
                null,
                z.mode,
                N
              ), Ra(N, O), N.return = z, z = N);
            }
            return h(z);
          case q:
            e: {
              for (te = O.key; M !== null; ) {
                if (M.key === te)
                  if (M.tag === 4 && M.stateNode.containerInfo === O.containerInfo && M.stateNode.implementation === O.implementation) {
                    i(
                      z,
                      M.sibling
                    ), N = l(M, O.children || []), N.return = z, z = N;
                    break e;
                  } else {
                    i(z, M);
                    break;
                  }
                else t(z, M);
                M = M.sibling;
              }
              N = Yr(O, z.mode, N), N.return = z, z = N;
            }
            return h(z);
          case pe:
            return O = gn(O), xe(
              z,
              M,
              O,
              N
            );
        }
        if ($(O))
          return Q(
            z,
            M,
            O,
            N
          );
        if (le(O)) {
          if (te = le(O), typeof te != "function") throw Error(o(150));
          return O = te.call(O), ae(
            z,
            M,
            O,
            N
          );
        }
        if (typeof O.then == "function")
          return xe(
            z,
            M,
            Go(O),
            N
          );
        if (O.$$typeof === re)
          return xe(
            z,
            M,
            zo(z, O),
            N
          );
        Lo(z, O);
      }
      return typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint" ? (O = "" + O, M !== null && M.tag === 6 ? (i(z, M.sibling), N = l(M, O), N.return = z, z = N) : (i(z, M), N = _r(O, z.mode, N), N.return = z, z = N), h(z)) : i(z, M);
    }
    return function(z, M, O, N) {
      try {
        ss = 0;
        var te = xe(
          z,
          M,
          O,
          N
        );
        return al = null, te;
      } catch (oe) {
        if (oe === il || oe === Oo) throw oe;
        var Ee = Bt(29, oe, null, z.mode);
        return Ee.lanes = N, Ee.return = z, Ee;
      } finally {
      }
    };
  }
  var xn = ah(!0), nh = ah(!1), Ma = !1;
  function Pr(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xr(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ka(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ja(e, t, i) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (ze & 2) !== 0) {
      var l = a.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), a.pending = t, t = wo(e), Um(e, null, i), t;
    }
    return vo(e, a, t, i), wo(e);
  }
  function os(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, i |= a, t.lanes = i, A0(e, i);
    }
  }
  function Vr(e, t) {
    var i = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, i === a)) {
      var l = null, u = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var h = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          u === null ? l = u = h : u = u.next = h, i = i.next;
        } while (i !== null);
        u === null ? l = u = t : u = u.next = t;
      } else l = u = t;
      i = {
        baseState: a.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  var Wr = !1;
  function us() {
    if (Wr) {
      var e = tl;
      if (e !== null) throw e;
    }
  }
  function rs(e, t, i, a) {
    Wr = !1;
    var l = e.updateQueue;
    Ma = !1;
    var u = l.firstBaseUpdate, h = l.lastBaseUpdate, x = l.shared.pending;
    if (x !== null) {
      l.shared.pending = null;
      var w = x, J = w.next;
      w.next = null, h === null ? u = J : h.next = J, h = w;
      var L = e.alternate;
      L !== null && (L = L.updateQueue, x = L.lastBaseUpdate, x !== h && (x === null ? L.firstBaseUpdate = J : x.next = J, L.lastBaseUpdate = w));
    }
    if (u !== null) {
      var U = l.baseState;
      h = 0, L = J = w = null, x = u;
      do {
        var j = x.lane & -536870913, G = j !== x.lane;
        if (G ? (we & j) === j : (a & j) === j) {
          j !== 0 && j === dn && (Wr = !0), L !== null && (L = L.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, ae = x;
            j = t;
            var xe = i;
            switch (ae.tag) {
              case 1:
                if (Q = ae.payload, typeof Q == "function") {
                  U = Q.call(xe, U, j);
                  break e;
                }
                U = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = ae.payload, j = typeof Q == "function" ? Q.call(xe, U, j) : Q, j == null) break e;
                U = _({}, U, j);
                break e;
              case 2:
                Ma = !0;
            }
          }
          j = x.callback, j !== null && (e.flags |= 64, G && (e.flags |= 8192), G = l.callbacks, G === null ? l.callbacks = [j] : G.push(j));
        } else
          G = {
            lane: j,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, L === null ? (J = L = G, w = U) : L = L.next = G, h |= j;
        if (x = x.next, x === null) {
          if (x = l.shared.pending, x === null)
            break;
          G = x, x = G.next, G.next = null, l.lastBaseUpdate = G, l.shared.pending = null;
        }
      } while (!0);
      L === null && (w = U), l.baseState = w, l.firstBaseUpdate = J, l.lastBaseUpdate = L, u === null && (l.shared.lanes = 0), La |= h, e.lanes = h, e.memoizedState = U;
    }
  }
  function lh(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function sh(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        lh(i[e], t);
  }
  var Ca = Gi(null), _o = Gi(0);
  function oh(e, t) {
    e = ca, Ue(_o, e), Ue(Ca, t), ca = e | t.baseLanes;
  }
  function Qr() {
    Ue(_o, ca), Ue(Ca, Ca.current);
  }
  function qr() {
    ca = _o.current, Tt(Ca), Tt(_o);
  }
  var wt = Gi(null), zt = null;
  function za(e) {
    var t = e.alternate;
    Ue(Et, Et.current & 1), Ue(wt, e), zt === null && (t === null || Ca.current !== null || t.memoizedState !== null) && (zt = e);
  }
  function $r(e) {
    Ue(Et, Et.current), Ue(wt, e), zt === null && (zt = e);
  }
  function uh(e) {
    e.tag === 22 ? (Ue(Et, Et.current), Ue(wt, e), zt === null && (zt = e)) : Ja();
  }
  function Ja() {
    Ue(Et, Et.current), Ue(wt, wt.current);
  }
  function ti(e) {
    Tt(wt), zt === e && (zt = null), Tt(Et);
  }
  var Et = Gi(0);
  function cs(e, t) {
    Ue(wt, wt.current), Ue(Et, t);
  }
  function ec(e) {
    Tt(Et), Tt(wt), zt === e && (zt = null);
  }
  function Yo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || wf(i) || Ef(i)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var sa = 0, ye = null, Le = null, rt = null, Ho = !1, nl = !1, bn = !1, Bo = 0, fs = 0, ll = null, _g = 0;
  function tt() {
    throw Error(o(321));
  }
  function tc(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!ei(e[i], t[i])) return !1;
    return !0;
  }
  function ic(e, t, i, a, l, u) {
    return sa = u, ye = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, W.H = e === null || e.memoizedState === null ? Ah : Fh, bn = !1, u = i(a, l), bn = !1, nl && (u = ch(
      t,
      i,
      a,
      l
    )), rh(e), u;
  }
  function rh(e) {
    W.H = Fo;
    var t = Le !== null && Le.next !== null;
    if (sa = 0, rt = Le = ye = null, Ho = !1, fs = 0, ll = null, t) throw Error(o(300));
    e === null || ct || (e = e.dependencies, e !== null && Co(e) && (ct = !0));
  }
  function ch(e, t, i, a) {
    ye = e;
    var l = 0;
    do {
      if (nl && (ll = null), fs = 0, nl = !1, 25 <= l) throw Error(o(301));
      if (l += 1, rt = Le = null, e.updateQueue != null) {
        var u = e.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      W.H = Kg, u = t(i, a);
    } while (nl);
    return u;
  }
  function Yg() {
    var e = W.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? ms(t) : t, e = e.useState()[0], (Le !== null ? Le.memoizedState : null) !== e && (ye.flags |= 1024), t;
  }
  function ac() {
    var e = Bo !== 0;
    return Bo = 0, e;
  }
  function nc(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function lc(e) {
    if (Ho) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ho = !1;
    }
    sa = 0, rt = Le = ye = null, nl = !1, fs = Bo = 0, ll = null;
  }
  function Gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? ye.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function st() {
    if (Le === null) {
      var e = ye.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Le.next;
    var t = rt === null ? ye.memoizedState : rt.next;
    if (t !== null)
      rt = t, Le = e;
    else {
      if (e === null)
        throw ye.alternate === null ? Error(o(467)) : Error(o(310));
      Le = e, e = {
        memoizedState: Le.memoizedState,
        baseState: Le.baseState,
        baseQueue: Le.baseQueue,
        queue: Le.queue,
        next: null
      }, rt === null ? ye.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function No() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ms(e) {
    var t = fs;
    return fs += 1, ll === null && (ll = []), e = eh(ll, e, t), t = ye, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, W.H = t === null || t.memoizedState === null ? Ah : Fh), e;
  }
  function Uo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return ms(e);
      if (e.$$typeof === A) return;
      if (e.$$typeof === re) return vt(e);
    }
    throw Error(o(438, String(e)));
  }
  function sc(e) {
    var t = null, i = ye.updateQueue;
    if (i !== null && (t = i.memoCache), t == null) {
      var a = ye.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = No(), ye.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), a = 0; a < e; a++)
        i[a] = Yt;
    return t.index++, i;
  }
  function oa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Do(e) {
    var t = st();
    return oc(t, Le, e);
  }
  function oc(e, t, i) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = i;
    var l = e.baseQueue, u = a.pending;
    if (u !== null) {
      if (l !== null) {
        var h = l.next;
        l.next = u.next, u.next = h;
      }
      t.baseQueue = l = u, a.pending = null;
    }
    if (u = e.baseState, l === null) e.memoizedState = u;
    else {
      t = l.next;
      var x = h = null, w = null, J = t, L = !1;
      do {
        var U = J.lane & -536870913;
        if (U !== J.lane ? (we & U) === U : (sa & U) === U) {
          var j = J.revertLane;
          if (j === 0)
            w !== null && (w = w.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: J.action,
              hasEagerState: J.hasEagerState,
              eagerState: J.eagerState,
              next: null
            }), U === dn && (L = !0);
          else if ((sa & j) === j) {
            J = J.next, j === dn && (L = !0);
            continue;
          } else
            U = {
              lane: 0,
              revertLane: J.revertLane,
              gesture: null,
              action: J.action,
              hasEagerState: J.hasEagerState,
              eagerState: J.eagerState,
              next: null
            }, w === null ? (x = w = U, h = u) : w = w.next = U, ye.lanes |= j, La |= j;
          U = J.action, bn && i(u, U), u = J.hasEagerState ? J.eagerState : i(u, U);
        } else
          j = {
            lane: U,
            revertLane: J.revertLane,
            gesture: J.gesture,
            action: J.action,
            hasEagerState: J.hasEagerState,
            eagerState: J.eagerState,
            next: null
          }, w === null ? (x = w = j, h = u) : w = w.next = j, ye.lanes |= U, La |= U;
        J = J.next;
      } while (J !== null && J !== t);
      if (w === null ? h = u : w.next = x, !ei(u, e.memoizedState) && (ct = !0, L && (i = tl, i !== null)))
        throw i;
      e.memoizedState = u, e.baseState = h, e.baseQueue = w, a.lastRenderedState = u;
    }
    return l === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function uc(e) {
    var t = st(), i = t.queue;
    if (i === null) throw Error(o(311));
    i.lastRenderedReducer = e;
    var a = i.dispatch, l = i.pending, u = t.memoizedState;
    if (l !== null) {
      i.pending = null;
      var h = l = l.next;
      do
        u = e(u, h.action), h = h.next;
      while (h !== l);
      ei(u, t.memoizedState) || (ct = !0), t.memoizedState = u, t.baseQueue === null && (t.baseState = u), i.lastRenderedState = u;
    }
    return [u, a];
  }
  function fh(e, t, i) {
    var a = ye, l = st(), u = be;
    if (u) {
      if (i === void 0) throw Error(o(407));
      i = i();
    } else i = t();
    var h = !ei(
      (Le || l).memoizedState,
      i
    );
    if (h && (l.memoizedState = i, ct = !0), l = l.queue, fc(dh.bind(null, a, l, e), [
      e
    ]), e = l.getSnapshot !== t || h || rt !== null && (rt.memoizedState.tag & 1) !== 0, sl(
      e ? 9 : 8,
      { destroy: void 0 },
      hh.bind(null, a, l, i, t),
      null
    ), e) {
      if (a.flags |= 2048, Be === null) throw Error(o(349));
      u || (sa & 127) !== 0 || mh(a, t, i);
    }
    return i;
  }
  function mh(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = ye.updateQueue, t === null ? (t = No(), ye.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function hh(e, t, i, a) {
    t.value = i, t.getSnapshot = a, ph(t) && gh(e);
  }
  function dh(e, t, i) {
    return i(function() {
      ph(t) && gh(e);
    });
  }
  function ph(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !ei(e, i);
    } catch {
      return !0;
    }
  }
  function gh(e) {
    var t = un(e, 2);
    t !== null && It(t, e, 2);
  }
  function rc(e) {
    var t = Gt();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), bn) {
        xa(!0);
        try {
          i();
        } finally {
          xa(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: oa,
      lastRenderedState: e
    }, t;
  }
  function yh(e, t, i, a) {
    return e.baseState = i, oc(
      e,
      Le,
      typeof a == "function" ? a : oa
    );
  }
  function Hg(e, t, i, a, l) {
    if (Ao(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var u = {
        payload: l,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          u.listeners.push(h);
        }
      };
      W.T !== null ? i(!0) : u.isTransition = !1, a(u), i = t.pending, i === null ? (u.next = t.pending = u, xh(t, u)) : (u.next = i.next, t.pending = i.next = u);
    }
  }
  function xh(e, t) {
    var i = t.action, a = t.payload, l = e.state;
    if (t.isTransition) {
      var u = W.T, h = {};
      h.types = u !== null ? u.types : null, W.T = h;
      try {
        var x = i(l, a), w = W.S;
        w !== null && w(h, x), bh(e, t, x);
      } catch (J) {
        cc(e, t, J);
      } finally {
        u !== null && h.types !== null && (u.types = h.types), W.T = u;
      }
    } else
      try {
        u = i(l, a), bh(e, t, u);
      } catch (J) {
        cc(e, t, J);
      }
  }
  function bh(e, t, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(a) {
        Th(e, t, a);
      },
      function(a) {
        return cc(e, t, a);
      }
    ) : Th(e, t, i);
  }
  function Th(e, t, i) {
    t.status = "fulfilled", t.value = i, Sh(t), e.state = i, t = e.pending, t !== null && (i = t.next, i === t ? e.pending = null : (i = i.next, t.next = i, xh(e, i)));
  }
  function cc(e, t, i) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = i, Sh(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Sh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function vh(e, t) {
    return t;
  }
  function wh(e, t) {
    if (be) {
      var i = Be.formState;
      if (i !== null) {
        e: {
          var a = ye;
          if (be) {
            if (De) {
              t: {
                for (var l = De, u = bi; l.nodeType !== 8; ) {
                  if (!u) {
                    l = null;
                    break t;
                  }
                  if (l = Si(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break t;
                  }
                }
                u = l.data, l = u === "F!" || u === "F" ? l : null;
              }
              if (l) {
                De = Si(
                  l.nextSibling
                ), a = l.data === "F!";
                break e;
              }
            }
            wa(a);
          }
          a = !1;
        }
        a && (t = i[0]);
      }
    }
    return i = Gt(), i.memoizedState = i.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vh,
      lastRenderedState: t
    }, i.queue = a, i = Dh.bind(
      null,
      ye,
      a
    ), a.dispatch = i, a = rc(!1), u = gc.bind(
      null,
      ye,
      !1,
      a.queue
    ), a = Gt(), l = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = l, i = Hg.bind(
      null,
      ye,
      l,
      u,
      i
    ), l.dispatch = i, a.memoizedState = e, [t, i, !1];
  }
  function Eh(e) {
    var t = st();
    return Rh(t, Le, e);
  }
  function Rh(e, t, i) {
    if (t = oc(
      e,
      t,
      vh
    )[0], e = Do(oa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = ms(t);
      } catch (h) {
        throw h === il ? Oo : h;
      }
    else a = t;
    t = st();
    var l = t.queue, u = l.dispatch;
    return i !== t.memoizedState && (ye.flags |= 2048, sl(
      9,
      { destroy: void 0 },
      Bg.bind(null, l, i),
      null
    )), [a, u, e];
  }
  function Bg(e, t) {
    e.action = t;
  }
  function Mh(e) {
    var t = st(), i = Le;
    if (i !== null)
      return Rh(t, i, e);
    st(), t = t.memoizedState, i = st();
    var a = i.queue.dispatch;
    return i.memoizedState = e, [t, a, !1];
  }
  function sl(e, t, i, a) {
    return e = { tag: e, create: i, deps: a, inst: t, next: null }, t = ye.updateQueue, t === null && (t = No(), ye.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (a = i.next, i.next = e, e.next = a, t.lastEffect = e), e;
  }
  function kh() {
    return st().memoizedState;
  }
  function Io(e, t, i, a) {
    var l = Gt();
    ye.flags |= e, l.memoizedState = sl(
      1 | t,
      { destroy: void 0 },
      i,
      a === void 0 ? null : a
    );
  }
  function Ko(e, t, i, a) {
    var l = st();
    a = a === void 0 ? null : a;
    var u = l.memoizedState.inst;
    Le !== null && a !== null && tc(a, Le.memoizedState.deps) ? l.memoizedState = sl(t, u, i, a) : (ye.flags |= e, l.memoizedState = sl(
      1 | t,
      u,
      i,
      a
    ));
  }
  function jh(e, t) {
    Io(8390656, 8, e, t);
  }
  function fc(e, t) {
    Ko(2048, 8, e, t);
  }
  function Ng(e) {
    ye.flags |= 4;
    var t = ye.updateQueue;
    if (t === null)
      t = No(), ye.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function Ch(e) {
    var t = st().memoizedState;
    return Ng({ ref: t, nextImpl: e }), function() {
      if ((ze & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function zh(e, t) {
    return Ko(4, 2, e, t);
  }
  function Jh(e, t) {
    return Ko(4, 4, e, t);
  }
  function Oh(e, t) {
    if (typeof t == "function") {
      e = e();
      var i = t(e);
      return function() {
        typeof i == "function" ? i() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Zh(e, t, i) {
    i = i != null ? i.concat([e]) : null, Ko(4, 4, Oh.bind(null, t, e), i);
  }
  function mc() {
  }
  function Gh(e, t) {
    var i = st();
    t = t === void 0 ? null : t;
    var a = i.memoizedState;
    return t !== null && tc(t, a[1]) ? a[0] : (i.memoizedState = [e, t], e);
  }
  function Lh(e, t) {
    var i = st();
    t = t === void 0 ? null : t;
    var a = i.memoizedState;
    if (t !== null && tc(t, a[1]))
      return a[0];
    if (a = e(), bn) {
      xa(!0);
      try {
        e();
      } finally {
        xa(!1);
      }
    }
    return i.memoizedState = [a, t], a;
  }
  function hc(e, t, i) {
    return i === void 0 || (sa & 1073741824) !== 0 && (we & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = Ad(), ye.lanes |= e, La |= e, i);
  }
  function _h(e, t, i, a) {
    return ei(i, t) ? i : Ca.current !== null ? (e = hc(e, i, a), ei(e, t) || (ct = !0), e) : (sa & 106) === 0 || (sa & 1073741824) !== 0 && (we & 261930) === 0 ? (ct = !0, e.memoizedState = i) : (e = Ad(), ye.lanes |= e, La |= e, t);
  }
  function Yh(e, t, i, a, l) {
    var u = ie.p;
    ie.p = u !== 0 && 8 > u ? u : 8;
    var h = W.T, x = {};
    x.types = h !== null ? h.types : null, W.T = x, gc(e, !1, t, i);
    try {
      var w = l(), J = W.S;
      if (J !== null && J(x, w), w !== null && typeof w == "object" && typeof w.then == "function") {
        var L = Lg(
          w,
          a
        );
        hs(
          e,
          t,
          L,
          li(e)
        );
      } else
        hs(
          e,
          t,
          a,
          li(e)
        );
    } catch (U) {
      hs(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: U },
        li()
      );
    } finally {
      ie.p = u, h !== null && x.types !== null && (h.types = x.types), W.T = h;
    }
  }
  function Ug() {
  }
  function dc(e, t, i, a) {
    if (e.tag !== 5) throw Error(o(476));
    var l = Hh(e).queue;
    Yh(
      e,
      l,
      t,
      Ae,
      i === null ? Ug : function() {
        return Bh(e), i(a);
      }
    );
  }
  function Hh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ae,
      baseState: Ae,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: oa,
        lastRenderedState: Ae
      },
      next: null
    };
    var i = {};
    return t.next = {
      memoizedState: i,
      baseState: i,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: oa,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Bh(e) {
    var t = Hh(e);
    t.next === null && (t = e.alternate.memoizedState), hs(
      e,
      t.next.queue,
      {},
      li()
    );
  }
  function pc() {
    return vt(Rl);
  }
  function Nh() {
    return st().memoizedState;
  }
  function Uh() {
    return st().memoizedState;
  }
  function Dg(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = li();
          e = ka(i);
          var a = ja(t, e, i);
          a !== null && (It(a, t, i), os(a, t, i)), t = { cache: Ir() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Ig(e, t, i) {
    var a = li();
    i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ao(e) ? Ih(t, i) : (i = Gr(e, t, i, a), i !== null && (It(i, e, a), Kh(i, t, a)));
  }
  function Dh(e, t, i) {
    var a = li();
    hs(e, t, i, a);
  }
  function hs(e, t, i, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ao(e)) Ih(t, l);
    else {
      var u = e.alternate;
      if (e.lanes === 0 && (u === null || u.lanes === 0) && (u = t.lastRenderedReducer, u !== null))
        try {
          var h = t.lastRenderedState, x = u(h, i);
          if (l.hasEagerState = !0, l.eagerState = x, ei(x, h))
            return vo(e, t, l, 0), Be === null && So(), !1;
        } catch {
        } finally {
        }
      if (i = Gr(e, t, l, a), i !== null)
        return It(i, e, a), Kh(i, t, a), !0;
    }
    return !1;
  }
  function gc(e, t, i, a) {
    if (a = {
      lane: 2,
      revertLane: of(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ao(e)) {
      if (t) throw Error(o(479));
    } else
      t = Gr(
        e,
        i,
        a,
        2
      ), t !== null && It(t, e, 2);
  }
  function Ao(e) {
    var t = e.alternate;
    return e === ye || t !== null && t === ye;
  }
  function Ih(e, t) {
    nl = Ho = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function Kh(e, t, i) {
    if ((i & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, i |= a, t.lanes = i, A0(e, i);
    }
  }
  var Fo = {
    readContext: vt,
    use: Uo,
    useCallback: tt,
    useContext: tt,
    useEffect: tt,
    useImperativeHandle: tt,
    useLayoutEffect: tt,
    useInsertionEffect: tt,
    useMemo: tt,
    useReducer: tt,
    useRef: tt,
    useState: tt,
    useDebugValue: tt,
    useDeferredValue: tt,
    useTransition: tt,
    useSyncExternalStore: tt,
    useId: tt,
    useHostTransitionStatus: tt,
    useFormState: tt,
    useActionState: tt,
    useOptimistic: tt,
    useMemoCache: tt,
    useCacheRefresh: tt,
    useEffectEvent: tt
  }, Ah = {
    readContext: vt,
    use: Uo,
    useCallback: function(e, t) {
      return Gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: vt,
    useEffect: jh,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, Io(
        4194308,
        4,
        Oh.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return Io(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Io(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = Gt();
      t = t === void 0 ? null : t;
      var a = e();
      if (bn) {
        xa(!0);
        try {
          e();
        } finally {
          xa(!1);
        }
      }
      return i.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, i) {
      var a = Gt();
      if (i !== void 0) {
        var l = i(t);
        if (bn) {
          xa(!0);
          try {
            i(t);
          } finally {
            xa(!1);
          }
        }
      } else l = t;
      return a.memoizedState = a.baseState = l, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: l
      }, a.queue = e, e = e.dispatch = Ig.bind(
        null,
        ye,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = Gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = rc(e);
      var t = e.queue, i = Dh.bind(null, ye, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: mc,
    useDeferredValue: function(e, t) {
      var i = Gt();
      return hc(i, e, t);
    },
    useTransition: function() {
      var e = rc(!1);
      return e = Yh.bind(
        null,
        ye,
        e.queue,
        !0,
        !1
      ), Gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var a = ye, l = Gt();
      if (be) {
        if (i === void 0)
          throw Error(o(407));
        i = i();
      } else {
        if (i = t(), Be === null)
          throw Error(o(349));
        (we & 127) !== 0 || mh(a, t, i);
      }
      l.memoizedState = i;
      var u = { value: i, getSnapshot: t };
      return l.queue = u, jh(dh.bind(null, a, u, e), [
        e
      ]), a.flags |= 2048, sl(
        9,
        { destroy: void 0 },
        hh.bind(
          null,
          a,
          u,
          i,
          t
        ),
        null
      ), i;
    },
    useId: function() {
      var e = Gt(), t = Be.identifierPrefix;
      if (be) {
        var i = Hi, a = Yi;
        i = (a & ~(1 << 32 - qt(a) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Bo++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = _g++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: pc,
    useFormState: wh,
    useActionState: wh,
    useOptimistic: function(e) {
      var t = Gt();
      t.memoizedState = t.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = i, t = gc.bind(
        null,
        ye,
        !0,
        i
      ), i.dispatch = t, [e, t];
    },
    useMemoCache: sc,
    useCacheRefresh: function() {
      return Gt().memoizedState = Dg.bind(
        null,
        ye
      );
    },
    useEffectEvent: function(e) {
      var t = Gt(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((ze & 2) !== 0)
          throw Error(o(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Fh = {
    readContext: vt,
    use: Uo,
    useCallback: Gh,
    useContext: vt,
    useEffect: fc,
    useImperativeHandle: Zh,
    useInsertionEffect: zh,
    useLayoutEffect: Jh,
    useMemo: Lh,
    useReducer: Do,
    useRef: kh,
    useState: function() {
      return Do(oa);
    },
    useDebugValue: mc,
    useDeferredValue: function(e, t) {
      var i = st();
      return _h(
        i,
        Le.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Do(oa)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : ms(e),
        t
      ];
    },
    useSyncExternalStore: fh,
    useId: Nh,
    useHostTransitionStatus: pc,
    useFormState: Eh,
    useActionState: Eh,
    useOptimistic: function(e, t) {
      var i = st();
      return yh(i, Le, e, t);
    },
    useMemoCache: sc,
    useCacheRefresh: Uh,
    useEffectEvent: Ch
  }, Kg = {
    readContext: vt,
    use: Uo,
    useCallback: Gh,
    useContext: vt,
    useEffect: fc,
    useImperativeHandle: Zh,
    useInsertionEffect: zh,
    useLayoutEffect: Jh,
    useMemo: Lh,
    useReducer: uc,
    useRef: kh,
    useState: function() {
      return uc(oa);
    },
    useDebugValue: mc,
    useDeferredValue: function(e, t) {
      var i = st();
      return Le === null ? hc(i, e, t) : _h(
        i,
        Le.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = uc(oa)[0], t = st().memoizedState;
      return [
        typeof e == "boolean" ? e : ms(e),
        t
      ];
    },
    useSyncExternalStore: fh,
    useId: Nh,
    useHostTransitionStatus: pc,
    useFormState: Mh,
    useActionState: Mh,
    useOptimistic: function(e, t) {
      var i = st();
      return Le !== null ? yh(i, Le, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: sc,
    useCacheRefresh: Uh,
    useEffectEvent: Ch
  };
  function yc(e, t, i, a) {
    t = e.memoizedState, i = i(a, t), i = i == null ? t : _({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var xc = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var a = li(), l = ka(a);
      l.payload = t, i != null && (l.callback = i), t = ja(e, l, a), t !== null && (It(t, e, a), os(t, e, a));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var a = li(), l = ka(a);
      l.tag = 1, l.payload = t, i != null && (l.callback = i), t = ja(e, l, a), t !== null && (It(t, e, a), os(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = li(), a = ka(i);
      a.tag = 2, t != null && (a.callback = t), t = ja(e, a, i), t !== null && (It(t, e, i), os(t, e, i));
    }
  };
  function Ph(e, t, i, a, l, u, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, u, h) : t.prototype && t.prototype.isPureReactComponent ? !$l(i, a) || !$l(l, u) : !0;
  }
  function Xh(e, t, i, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, a), t.state !== e && xc.enqueueReplaceState(t, t.state, null);
  }
  function Tn(e, t) {
    var i = t;
    if ("ref" in t) {
      i = {};
      for (var a in t)
        a !== "ref" && (i[a] = t[a]);
    }
    if (e = e.defaultProps) {
      i === t && (i = _({}, i));
      for (var l in e)
        i[l] === void 0 && (i[l] = e[l]);
    }
    return i;
  }
  function Vh(e) {
    To(e);
  }
  function Wh(e) {
    console.error(e);
  }
  function Qh(e) {
    To(e);
  }
  function Po(e, t) {
    try {
      var i = e.onUncaughtError;
      i(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function qh(e, t, i) {
    try {
      var a = e.onCaughtError;
      a(i.value, {
        componentStack: i.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function bc(e, t, i) {
    return i = ka(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      Po(e, t);
    }, i;
  }
  function $h(e) {
    return e = ka(e), e.tag = 3, e;
  }
  function ed(e, t, i, a) {
    var l = i.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var u = a.value;
      e.payload = function() {
        return l(u);
      }, e.callback = function() {
        qh(t, i, a);
      };
    }
    var h = i.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      qh(t, i, a), typeof l != "function" && (_a === null ? _a = /* @__PURE__ */ new Set([this]) : _a.add(this));
      var x = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function Ag(e, t, i, a, l) {
    if (i.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = i.alternate, t !== null && mn(
        t,
        i,
        l,
        !0
      ), i = wt.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return zt === null ? du() : i.alternate === null && it === 0 && (it = 3), i.flags &= -257, i.flags |= 65536, i.lanes = l, a === Zo ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), nf(e, a, l)), !1;
          case 22:
            return i.flags |= 65536, a === Zo ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : i.add(a)), nf(e, a, l)), !1;
        }
        throw Error(o(435, i.tag));
      }
      return nf(e, a, l), du(), !1;
    }
    if (be)
      return t = wt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = l, a !== Br && (e = Error(o(422), { cause: a }), is(gi(e, i)))) : (a !== Br && (t = Error(o(423), {
        cause: a
      }), is(
        gi(t, i)
      )), e = e.current.alternate, e.flags |= 65536, l &= -l, e.lanes |= l, a = gi(a, i), l = bc(
        e.stateNode,
        a,
        l
      ), Vr(e, l), it !== 4 && (it = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = gi(u, i), Ss === null ? Ss = [u] : Ss.push(u), it !== 4 && (it = 2), t === null) return !0;
    a = gi(a, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = l & -l, i.lanes |= e, e = bc(i.stateNode, a, e), Vr(i, e), !1;
        case 1:
          if (t = i.type, u = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (_a === null || !_a.has(u))))
            return i.flags |= 65536, l &= -l, i.lanes |= l, l = $h(l), ed(
              l,
              e,
              i,
              a
            ), Vr(i, l), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var Tc = Error(o(461)), ct = !1;
  function ht(e, t, i, a) {
    t.child = e === null ? nh(t, null, i, a) : xn(
      t,
      e.child,
      i,
      a
    );
  }
  function td(e, t, i, a, l) {
    i = i.render;
    var u = t.ref;
    if ("ref" in a) {
      var h = {};
      for (var x in a)
        x !== "ref" && (h[x] = a[x]);
    } else h = a;
    return hn(t), a = ic(
      e,
      t,
      i,
      h,
      u,
      l
    ), x = ac(), e !== null && !ct ? (nc(e, t, l), ua(e, t, l)) : (be && x && Mo(t), t.flags |= 1, ht(e, t, a, l), t.child);
  }
  function id(e, t, i, a, l) {
    if (e === null) {
      var u = i.type;
      return typeof u == "function" && !Lr(u) && u.defaultProps === void 0 && i.compare === null ? (t.tag = 15, t.type = u, ad(
        e,
        t,
        u,
        a,
        l
      )) : (e = Eo(
        i.type,
        null,
        a,
        t,
        t.mode,
        l
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (u = e.child, !jc(e, l)) {
      var h = u.memoizedProps;
      if (i = i.compare, i = i !== null ? i : $l, i(h, a) && e.ref === t.ref)
        return ua(e, t, l);
    }
    return t.flags |= 1, e = ia(u, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function ad(e, t, i, a, l) {
    if (e !== null) {
      var u = e.memoizedProps;
      if ($l(u, a) && e.ref === t.ref)
        if (ct = !1, t.pendingProps = a = u, jc(e, l))
          (e.flags & 131072) !== 0 && (ct = !0);
        else
          return t.lanes = e.lanes, ua(e, t, l);
    }
    return Sc(
      e,
      t,
      i,
      a,
      l
    );
  }
  function nd(e, t, i, a) {
    var l = a.children, u = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | i : i, e !== null) {
          for (a = t.child = e.child, l = 0; a !== null; )
            l = l | a.lanes | a.childLanes, a = a.sibling;
          a = l & ~u;
        } else a = 0, t.child = null;
        return ld(
          e,
          t,
          u,
          i,
          a
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Jo(
          t,
          u !== null ? u.cachePool : null
        ), u !== null ? oh(t, u) : Qr(), uh(t);
      else
        return a = t.lanes = 536870912, ld(
          e,
          t,
          u !== null ? u.baseLanes | i : i,
          i,
          a
        );
    } else
      u !== null ? (Jo(t, u.cachePool), oh(t, u), Ja(), t.memoizedState = null) : (e !== null && Jo(t, null), Qr(), Ja());
    return ht(e, t, l, i), t.child;
  }
  function ds(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function ld(e, t, i, a, l) {
    var u = Ar();
    return u = u === null ? null : { parent: ut._currentValue, pool: u }, t.memoizedState = {
      baseLanes: i,
      cachePool: u
    }, e !== null && Jo(t, null), Qr(), uh(t), e !== null && mn(e, t, a, !0), t.childLanes = l, null;
  }
  function Xo(e, t) {
    return t = Vo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function sd(e, t, i) {
    return xn(t, e.child, null, i), e = Xo(t, t.pendingProps), e.flags |= 2, ti(t), t.memoizedState = null, e;
  }
  function Fg(e, t, i) {
    var a = t.pendingProps, l = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (be) {
        if (a.mode === "hidden")
          return e = Xo(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ds(null, e);
        if ($r(t), (e = De) ? (e = O1(
          e,
          bi
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: Yi, overflow: Hi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Im(e), i.return = t, t.child = i, gt = t, De = null)) : e = null, e === null) throw wa(t);
        return t.lanes = 536870912, null;
      }
      return Xo(t, a);
    }
    var u = e.memoizedState;
    if (u !== null) {
      var h = u.dehydrated;
      if ($r(t), l)
        if (t.flags & 256)
          t.flags &= -257, t = sd(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (ct || mn(e, t, i, !1), l = (i & e.childLanes) !== 0, ct || l) {
        if (Ca.current === null) {
          if (a = Be, a !== null && (h = F0(a, i), h !== 0 && h !== u.retryLane))
            throw u.retryLane = h, un(e, h), It(a, e, h), Tc;
          du();
        }
        t = sd(
          e,
          t,
          i
        );
      } else
        e = u.treeContext, De = Si(h.nextSibling), gt = t, be = !0, va = null, bi = !1, e !== null && Fm(t, e), t = Xo(t, a), t.flags |= 134221824;
      return t;
    }
    return e = ia(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function ol(e, t) {
    var i = t.ref;
    if (i === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(o(284));
      (e === null || e.ref !== i) && (t.flags |= 4194816);
    }
  }
  function Sc(e, t, i, a, l) {
    return hn(t), i = ic(
      e,
      t,
      i,
      a,
      void 0,
      l
    ), a = ac(), e !== null && !ct ? (nc(e, t, l), ua(e, t, l)) : (be && a && Mo(t), t.flags |= 1, ht(e, t, i, l), t.child);
  }
  function od(e, t, i, a, l, u) {
    return hn(t), t.updateQueue = null, i = ch(
      t,
      a,
      i,
      l
    ), rh(e), a = ac(), e !== null && !ct ? (nc(e, t, u), ua(e, t, u)) : (be && a && Mo(t), t.flags |= 1, ht(e, t, i, u), t.child);
  }
  function ud(e, t, i, a, l) {
    if (hn(t), t.stateNode === null) {
      var u = Qn, h = i.contextType;
      typeof h == "object" && h !== null && (u = vt(h)), u = new i(a, u), t.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = xc, t.stateNode = u, u._reactInternals = t, u = t.stateNode, u.props = a, u.state = t.memoizedState, u.refs = {}, Pr(t), h = i.contextType, u.context = typeof h == "object" && h !== null ? vt(h) : Qn, u.state = t.memoizedState, h = i.getDerivedStateFromProps, typeof h == "function" && (yc(
        t,
        i,
        h,
        a
      ), u.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (h = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), h !== u.state && xc.enqueueReplaceState(u, u.state, null), rs(t, a, u, l), us(), u.state = t.memoizedState), typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      u = t.stateNode;
      var x = t.memoizedProps, w = Tn(i, x);
      u.props = w;
      var J = u.context, L = i.contextType;
      h = Qn, typeof L == "object" && L !== null && (h = vt(L));
      var U = i.getDerivedStateFromProps;
      L = typeof U == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, L || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || J !== h) && Xh(
        t,
        u,
        a,
        h
      ), Ma = !1;
      var j = t.memoizedState;
      u.state = j, rs(t, a, u, l), us(), J = t.memoizedState, x || j !== J || Ma ? (typeof U == "function" && (yc(
        t,
        i,
        U,
        a
      ), J = t.memoizedState), (w = Ma || Ph(
        t,
        i,
        w,
        a,
        j,
        J,
        h
      )) ? (L || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = J), u.props = a, u.state = J, u.context = h, a = w) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      u = t.stateNode, Xr(e, t), h = t.memoizedProps, L = Tn(i, h), u.props = L, U = t.pendingProps, j = u.context, J = i.contextType, w = Qn, typeof J == "object" && J !== null && (w = vt(J)), x = i.getDerivedStateFromProps, (J = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (h !== U || j !== w) && Xh(
        t,
        u,
        a,
        w
      ), Ma = !1, j = t.memoizedState, u.state = j, rs(t, a, u, l), us();
      var G = t.memoizedState;
      h !== U || j !== G || Ma || e !== null && e.dependencies !== null && Co(e.dependencies) ? (typeof x == "function" && (yc(
        t,
        i,
        x,
        a
      ), G = t.memoizedState), (L = Ma || Ph(
        t,
        i,
        L,
        a,
        j,
        G,
        w
      ) || e !== null && e.dependencies !== null && Co(e.dependencies)) ? (J || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, G, w), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        G,
        w
      )), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = G), u.props = a, u.state = G, u.context = w, a = L) : (typeof u.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return u = a, ol(e, t), a = (t.flags & 128) !== 0, u || a ? (u = t.stateNode, i = a && typeof i.getDerivedStateFromError != "function" ? null : u.render(), t.flags |= 1, e !== null && a ? (t.child = xn(
      t,
      e.child,
      null,
      l
    ), t.child = xn(
      t,
      null,
      i,
      l
    )) : ht(e, t, i, l), t.memoizedState = u.state, e = t.child) : e = ua(
      e,
      t,
      l
    ), e;
  }
  function rd(e, t, i, a) {
    return cn(), t.flags |= 256, ht(e, t, i, a), t.child;
  }
  var vc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function wc(e) {
    return { baseLanes: e, cachePool: qm() };
  }
  function Ec(e, t, i) {
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= ni), e;
  }
  function cd(e, t, i) {
    var a = t.pendingProps, l = !1, u = (t.flags & 128) !== 0, h;
    if ((h = u) || (h = e !== null && e.memoizedState === null ? !1 : (Et.current & 2) !== 0), h && (l = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (be) {
        if (l ? za(t) : Ja(), (e = De) ? (e = O1(
          e,
          bi
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Sa !== null ? { id: Yi, overflow: Hi } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Im(e), i.return = t, t.child = i, gt = t, De = null)) : e = null, e === null) throw wa(t);
        return Ef(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, l ? (Ja(), l = t.mode, u = Vo(
        { mode: "hidden", children: u },
        l
      ), a = rn(
        a,
        l,
        i,
        null
      ), u.return = t, a.return = t, u.sibling = a, t.child = u, a = t.child, a.memoizedState = wc(i), a.childLanes = Ec(
        e,
        h,
        i
      ), t.memoizedState = vc, ds(null, a)) : (za(t), Rc(t, u));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var w = x.dehydrated;
      if (w !== null)
        return Pg(
          e,
          t,
          u,
          h,
          a,
          w,
          x,
          i
        );
    }
    return l ? (Ja(), l = a.fallback, u = t.mode, x = e.child, w = x.sibling, a = ia(x, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = x.subtreeFlags & 1206910976, w !== null ? l = ia(w, l) : (l = rn(
      l,
      u,
      i,
      null
    ), l.flags |= 2), l.return = t, a.return = t, a.sibling = l, t.child = a, ds(null, a), a = t.child, l = e.child.memoizedState, l === null ? l = wc(i) : (u = l.cachePool, u !== null ? (x = ut._currentValue, u = u.parent !== x ? { parent: x, pool: x } : u) : u = qm(), l = {
      baseLanes: l.baseLanes | i,
      cachePool: u
    }), a.memoizedState = l, a.childLanes = Ec(
      e,
      h,
      i
    ), t.memoizedState = vc, ds(e.child, a)) : (za(t), i = e.child, e = i.sibling, i = ia(i, {
      mode: "visible",
      children: a.children
    }), i.return = t, i.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function Rc(e, t) {
    return t = Vo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Vo(e, t) {
    return e = Bt(22, e, null, t), e.lanes = 0, e;
  }
  function Wo(e, t, i) {
    return xn(t, e.child, null, i), e = Rc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Pg(e, t, i, a, l, u, h, x) {
    if (i)
      return t.flags & 256 ? (za(t), t.flags &= -257, Wo(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (Ja(), t.child = e.child, t.flags |= 128, null) : (Ja(), u = l.fallback, h = t.mode, l = Vo(
        { mode: "visible", children: l.children },
        h
      ), u = rn(
        u,
        h,
        x,
        null
      ), u.flags |= 2, l.return = t, u.return = t, l.sibling = u, t.child = l, xn(t, e.child, null, x), l = t.child, l.memoizedState = wc(x), l.childLanes = Ec(
        e,
        a,
        x
      ), t.memoizedState = vc, ds(null, l));
    if (za(t), Ef(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var w = a.dgst;
      return a = w, a !== "" && (l = Error(o(419)), l.stack = "", l.digest = a, is({ value: l, source: null, stack: null })), Wo(
        e,
        t,
        x
      );
    }
    if (ct || mn(e, t, x, !1), a = (x & e.childLanes) !== 0, ct || a) {
      if (Ca.current !== null)
        return Wo(
          e,
          t,
          x
        );
      if (a = Be, a !== null && (l = F0(
        a,
        x
      ), l !== 0 && l !== h.retryLane))
        throw h.retryLane = l, un(e, l), It(a, e, l), Tc;
      return wf(u) || du(), Wo(
        e,
        t,
        x
      );
    }
    return wf(u) ? (t.flags |= 192, t.child = e.child, null) : (e = h.treeContext, De = Si(u.nextSibling), gt = t, be = !0, va = null, bi = !1, e !== null && Fm(t, e), t = Rc(
      t,
      l.children
    ), t.flags |= 134221824, t);
  }
  function fd(e, t, i) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), jo(e.return, t, i);
  }
  function md(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && Yo(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Qo(e, t, i, a, l, u) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: i,
      tailMode: l,
      treeForkCount: u
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = a, h.tail = i, h.tailMode = l, h.treeForkCount = u);
  }
  function Mc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var i = t.sibling;
      t.sibling = e.child, e.child = t, t = i;
    }
  }
  function kc(e, t, i) {
    var a = t.pendingProps, l = a.revealOrder, u = a.tail;
    a = a.children;
    var h = Et.current;
    if (t.flags & 128)
      return cs(t, h), null;
    var x = (h & 2) !== 0;
    if (x ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, cs(t, h), l === "backwards" && e !== null ? (Mc(e), ht(e, t, a, i), Mc(e)) : ht(e, t, a, i), a = be ? ts : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && fd(e, i, t);
        else if (e.tag === 19)
          fd(e, i, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (l) {
      case "backwards":
        i = md(t.child), i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null, Mc(t)), Qo(
          t,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Yo(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = i, i = l, l = e;
        }
        Qo(
          t,
          !0,
          i,
          null,
          u,
          a
        );
        break;
      case "together":
        Qo(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        i = md(t.child), i === null ? (l = t.child, t.child = null) : (l = i.sibling, i.sibling = null), Qo(
          t,
          !1,
          l,
          i,
          u,
          a
        );
    }
    return t.child;
  }
  function hd(e, t, i) {
    var a = t.pendingProps;
    return Ea(t, t.type, a.value), ht(e, t, a.children, i), t.child;
  }
  function ua(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), La |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (mn(
          e,
          t,
          i,
          !1
        ), (i & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, i = ia(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; )
        e = e.sibling, i = i.sibling = ia(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function jc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Co(e)));
  }
  function Xg(e, t, i) {
    switch (t.tag) {
      case 3:
        to(t, t.stateNode.containerInfo), Ea(t, ut, e.memoizedState.cache), cn();
        break;
      case 27:
      case 5:
        tr(t);
        break;
      case 4:
        to(t, t.stateNode.containerInfo);
        break;
      case 10:
        Ea(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, $r(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return za(t), t.flags |= 128, null;
          a = mn(
            e,
            t,
            i,
            !1
          );
          var l = t.child.childLanes;
          return a || (i & l) !== 0 ? cd(e, t, i) : (za(t), e = ua(
            e,
            t,
            i
          ), e !== null ? e.sibling : null);
        }
        za(t);
        break;
      case 19:
        if (t.flags & 128)
          return kc(
            e,
            t,
            i
          );
        if (l = (e.flags & 128) !== 0, a = (i & t.childLanes) !== 0, a || (mn(
          e,
          t,
          i,
          !1
        ), a = (i & t.childLanes) !== 0), l) {
          if (a)
            return kc(
              e,
              t,
              i
            );
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), cs(t, Et.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, nd(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        Ea(t, ut, e.memoizedState.cache);
    }
    return ua(e, t, i);
  }
  function dd(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ct = !0;
      else {
        if (!jc(e, i) && (t.flags & 128) === 0)
          return ct = !1, Xg(
            e,
            t,
            i
          );
        ct = (e.flags & 131072) !== 0;
      }
    else
      ct = !1, be && (t.flags & 1048576) !== 0 && Am(t, ts, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = gn(t.elementType), t.type = e, typeof e == "function")
            Lr(e) ? (a = Tn(e, a), t.tag = 1, t = ud(
              null,
              t,
              e,
              a,
              i
            )) : (t.tag = 0, t = Sc(
              null,
              t,
              e,
              a,
              i
            ));
          else {
            if (e != null) {
              var l = e.$$typeof;
              if (l === F) {
                t.tag = 11, t = td(
                  null,
                  t,
                  e,
                  a,
                  i
                );
                break e;
              } else if (l === Te) {
                t.tag = 14, t = id(
                  null,
                  t,
                  e,
                  a,
                  i
                );
                break e;
              } else if (l === re) {
                t.tag = 10, t.type = e, t = hd(
                  null,
                  t,
                  i
                );
                break e;
              }
            }
            throw t = ke(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Sc(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 1:
        return a = t.type, l = Tn(
          a,
          t.pendingProps
        ), ud(
          e,
          t,
          a,
          l,
          i
        );
      case 3:
        e: {
          if (to(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var u = t.memoizedState;
          l = u.element, Xr(e, t), rs(t, a, null, i);
          var h = t.memoizedState;
          if (a = h.cache, Ea(t, ut, a), a !== u.cache && Dr(
            t,
            [ut],
            i,
            !0
          ), us(), a = h.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = u, t.memoizedState = u, t.flags & 256) {
              t = rd(
                e,
                t,
                a,
                i
              );
              break e;
            } else if (a !== l) {
              l = gi(
                Error(o(424)),
                t
              ), is(l), t = rd(
                e,
                t,
                a,
                i
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (De = Si(e.firstChild), gt = t, be = !0, va = null, bi = !0, i = nh(
                t,
                null,
                a,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (cn(), a === l) {
              t = ua(
                e,
                t,
                i
              );
              break e;
            }
            ht(e, t, a, i);
          }
          t = t.child;
        }
        return t;
      case 26:
        return ol(e, t), e === null ? (i = B1(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : be || (t.stateNode = x1(
          t.type,
          t.pendingProps,
          ga.current,
          t
        )) : t.memoizedState = B1(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return tr(t), e === null && be && (a = t.stateNode = L1(
          t.type,
          t.pendingProps,
          ga.current
        ), gt = t, bi = !0, l = De, Ba(t.type) ? (Rf = l, De = Si(a.firstChild)) : De = l), ht(
          e,
          t,
          t.pendingProps.children,
          i
        ), ol(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && be && ((l = a = De) && (a = Dy(
          a,
          t.type,
          t.pendingProps,
          bi
        ), a !== null ? (t.stateNode = a, gt = t, De = Si(a.firstChild), bi = !1, l = !0) : l = !1), l || wa(t)), tr(t), l = t.type, u = t.pendingProps, h = e !== null ? e.memoizedProps : null, a = u.children, gf(l, u) ? a = null : h !== null && gf(l, h) && (t.flags |= 32), t.memoizedState !== null && (l = ic(
          e,
          t,
          Yg,
          null,
          null,
          i
        ), Rl._currentValue = l), ol(e, t), ht(e, t, a, i), t.child;
      case 6:
        return e === null && be && ((e = i = De) && (i = Iy(
          i,
          t.pendingProps,
          bi
        ), i !== null ? (t.stateNode = i, gt = t, De = null, e = !0) : e = !1), e || wa(t)), null;
      case 13:
        return cd(e, t, i);
      case 4:
        return to(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = xn(
          t,
          null,
          a,
          i
        ) : ht(e, t, a, i), t.child;
      case 11:
        return td(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 7:
        return a = t.pendingProps, ol(e, t), ht(e, t, a, i), t.child;
      case 8:
        return ht(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 12:
        return ht(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 10:
        return hd(e, t, i);
      case 9:
        return l = t.type._context, a = t.pendingProps.children, hn(t), l = vt(l), a = a(l), t.flags |= 1, ht(e, t, a, i), t.child;
      case 14:
        return id(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 15:
        return ad(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 19:
        return kc(e, t, i);
      case 31:
        return Fg(e, t, i);
      case 22:
        return nd(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return hn(t), a = vt(ut), e === null ? (l = Ar(), l === null && (l = Be, u = Ir(), l.pooledCache = u, u.refCount++, u !== null && (l.pooledCacheLanes |= i), l = u), t.memoizedState = { parent: a, cache: l }, Pr(t), Ea(t, ut, l)) : ((e.lanes & i) !== 0 && (Xr(e, t), rs(t, null, null, i), us()), l = e.memoizedState, u = t.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, t.memoizedState = l, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = l), Ea(t, ut, a)) : (a = u.cache, Ea(t, ut, a), a !== l.cache && Dr(
          t,
          [ut],
          i,
          !0
        ))), ht(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : be && Mo(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : ol(e, t), ht(e, t, a.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function ra(e) {
    e.flags |= 4;
  }
  function Cc(e, t, i, a, l) {
    var u;
    if ((u = (e.mode & 32) !== 0) && (u = i === null ? I1(t, a) : I1(t, a) && (a.src !== i.src || a.srcSet !== i.srcSet)), u) {
      if (e.flags |= 16777216, (l & 335544128) === l)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Vd()) e.flags |= 8192;
        else
          throw yn = Zo, Fr;
    } else e.flags &= -16777217;
  }
  function pd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !K1(t))
      if (Vd()) e.flags |= 8192;
      else
        throw yn = Zo, Fr;
  }
  function qo(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? I0() : 536870912, e.lanes |= t, ml |= t);
  }
  function ps(e, t) {
    if (!be)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = e.tail, a = null; i !== null; )
            i.alternate !== null && (a = i), i = i.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, i = null; t !== null; )
            t.alternate !== null && (i = t), t = t.sibling;
          i === null ? e.tail = null : i.sibling = null;
      }
  }
  function Ie(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, a = 0;
    if (t)
      for (var l = e.child; l !== null; )
        i |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = e, l = l.sibling;
    else
      for (l = e.child; l !== null; )
        i |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= a, e.childLanes = i, t;
  }
  function Vg(e, t, i) {
    var a = t.pendingProps;
    switch (Hr(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ie(t), null;
      case 1:
        return Ie(t), null;
      case 3:
        return i = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), la(ut), Hn(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (el(t) ? ra(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Nr())), Ie(t), null;
      case 26:
        var l = t.type, u = t.memoizedState;
        return e === null ? (ra(t), u !== null ? (Ie(t), pd(t, u)) : (Ie(t), Cc(
          t,
          l,
          null,
          a,
          i
        ))) : u ? u !== e.memoizedState ? (ra(t), Ie(t), pd(t, u)) : (Ie(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && ra(t), Ie(t), Cc(
          t,
          l,
          e,
          a,
          i
        )), null;
      case 27:
        if (io(t), i = ga.current, l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ra(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ie(t), t.subtreeFlags &= -33554433, null;
          }
          e = Li.current, el(t) ? Pm(t) : (e = L1(l, a, i), t.stateNode = e, ra(t));
        }
        return Ie(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (io(t), l = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ra(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ie(t), t.subtreeFlags &= -33554433, null;
          }
          if (u = Li.current, el(t))
            Pm(t);
          else {
            var h = Ms(
              ga.current
            );
            switch (u) {
              case 1:
                u = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                u = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    u = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    u = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    u = h.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? h.createElement("select", {
                      is: a.is
                    }) : h.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? h.createElement(l, { is: a.is }) : h.createElement(l);
                }
            }
            u[St] = t, u[Ht] = a;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                u.appendChild(h.stateNode);
              else if (h.tag !== 4 && h.tag !== 27 && h.child !== null) {
                h.child.return = h, h = h.child;
                continue;
              }
              if (h === t) break e;
              for (; h.sibling === null; ) {
                if (h.return === null || h.return === t)
                  break e;
                h = h.return;
              }
              h.sibling.return = h.return, h = h.sibling;
            }
            t.stateNode = u;
            e: switch (Mt(u, l, a), l) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && ra(t);
          }
        }
        return Ie(t), t.subtreeFlags &= -33554433, Cc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          i
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && ra(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = ga.current, el(t)) {
            if (e = t.stateNode, i = t.memoizedProps, a = null, l = gt, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            e[St] = t, e = !!(e.nodeValue === i || a !== null && a.suppressHydrationWarning === !0 || d1(e.nodeValue, i)), e || wa(t, !0);
          } else
            e = Ms(e).createTextNode(
              a
            ), e[St] = t, t.stateNode = e;
        }
        return Ie(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = el(t), i !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[St] = t;
            } else
              cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ie(t), e = !1;
          } else
            i = Nr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (ti(t), t) : (ti(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ie(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (l = el(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!l) throw Error(o(318));
              if (l = t.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(o(317));
              l[St] = t;
            } else
              cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ie(t), l = !1;
          } else
            l = Nr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return t.flags & 256 ? (ti(t), t) : (ti(t), null);
        }
        return ti(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = a !== null, e = e !== null && e.memoizedState !== null, i && (a = t.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== l && (a.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), qo(t, t.updateQueue), Ie(t), null);
      case 4:
        return Hn(), e === null && ff(t.stateNode.containerInfo), t.flags |= 67108864, Ie(t), null;
      case 10:
        return la(t.type), Ie(t), null;
      case 19:
        if (ec(t), a = t.memoizedState, a === null) return Ie(t), null;
        if (l = (t.flags & 128) !== 0, u = a.rendering, u === null)
          if (l) ps(a, !1);
          else {
            if (it !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (u = Yo(e), u !== null) {
                  for (t.flags |= 128, ps(a, !1), e = u.updateQueue, t.updateQueue = e, qo(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    Dm(i, e), i = i.sibling;
                  return cs(
                    t,
                    Et.current & 1 | 2
                  ), be && aa(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Wt() > cu && (t.flags |= 128, l = !0, ps(a, !1), t.lanes = 4194304);
          }
        else {
          if (!l)
            if (e = Yo(u), e !== null) {
              if (t.flags |= 128, l = !0, e = e.updateQueue, t.updateQueue = e, qo(t, e), ps(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !be)
                return Ie(t), null;
            } else
              2 * Wt() - a.renderingStartTime > cu && i !== 536870912 && (t.flags |= 128, l = !0, ps(a, !1), t.lanes = 4194304);
          a.isBackwards ? (u.sibling = t.child, t.child = u) : (e = a.last, e !== null ? e.sibling = u : t.child = u, a.last = u);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (i = e; i !== null; ) {
              if (i.alternate !== null) {
                i = !1;
                break e;
              }
              i = i.sibling;
            }
            i = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Wt(), e.sibling = null, u = Et.current, u = l ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !i || be ? cs(t, u) : (i = u, Ue(wt, t), Ue(Et, i), zt === null && (zt = t)), be && aa(t, a.treeForkCount), e;
        }
        return Ie(t), null;
      case 22:
      case 23:
        return ti(t), qr(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ie(t), i = t.updateQueue, i !== null && qo(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== i && (t.flags |= 2048), e !== null && Tt(pn), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), la(ut), Ie(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ie(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function Wg(e, t) {
    switch (Hr(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return la(ut), Hn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return io(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (ti(t), t.alternate === null)
            throw Error(o(340));
          cn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (ti(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          cn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ec(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Hn(), null;
      case 10:
        return la(t.type), null;
      case 22:
      case 23:
        return ti(t), qr(), e !== null && Tt(pn), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return la(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function gd(e, t) {
    switch (Hr(t), t.tag) {
      case 3:
        la(ut), Hn();
        break;
      case 26:
      case 27:
      case 5:
        io(t);
        break;
      case 4:
        Hn();
        break;
      case 31:
        t.memoizedState !== null && ti(t);
        break;
      case 13:
        ti(t);
        break;
      case 19:
        ec(t);
        break;
      case 10:
        la(t.type);
        break;
      case 22:
      case 23:
        ti(t), qr(), e !== null && Tt(pn);
        break;
      case 24:
        la(ut);
    }
  }
  function gs(e, t) {
    try {
      var i = t.updateQueue, a = i !== null ? i.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        i = l;
        do {
          if ((i.tag & e) === e) {
            a = void 0;
            var u = i.create, h = i.inst;
            a = u(), h.destroy = a;
          }
          i = i.next;
        } while (i !== l);
      }
    } catch (x) {
      Ze(t, t.return, x);
    }
  }
  function Oa(e, t, i) {
    try {
      var a = t.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var u = l.next;
        a = u;
        do {
          if ((a.tag & e) === e) {
            var h = a.inst, x = h.destroy;
            if (x !== void 0) {
              h.destroy = void 0, l = t;
              var w = i, J = x;
              try {
                J();
              } catch (L) {
                Ze(
                  l,
                  w,
                  L
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (L) {
      Ze(t, t.return, L);
    }
  }
  function yd(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        sh(t, i);
      } catch (a) {
        Ze(e, e.return, a);
      }
    }
  }
  function xd(e, t, i) {
    i.props = Tn(
      e.type,
      e.memoizedProps
    ), i.state = e.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (a) {
      Ze(e, t, a);
    }
  }
  function Bi(e, t) {
    try {
      var i = e.ref;
      if (i !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var l = e.stateNode, u = ea(e.memoizedProps, l);
            (l.ref === null || l.ref.name !== u) && (l.ref = R1(u)), a = l.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var h = new si(e);
              b(
                e.child,
                !1,
                Ny,
                h,
                void 0,
                void 0
              ), e.stateNode = h;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof i == "function" ? e.refCleanup = i(a) : i.current = a;
      }
    } catch (x) {
      Ze(e, t, x);
    }
  }
  function Rt(e, t) {
    var i = e.ref, a = e.refCleanup;
    if (i !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          Ze(e, t, l);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (l) {
          Ze(e, t, l);
        }
      else i.current = null;
  }
  function $o(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        J1(
          e.stateNode,
          t[i]
        );
  }
  function bd(e) {
    for (var t = e.return; t !== null && (Jc(t) && J1(e.stateNode, t.stateNode), !zc(t)); )
      t = t.return;
  }
  function ys(e) {
    for (var t = e.return; t !== null && (Jc(t) && Uy(e.stateNode, t.stateNode), !zc(t)); )
      t = t.return;
  }
  function zc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Jc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Oc(e) {
    var t = e.type, i = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && a.focus();
          break e;
        case "img":
          i.src ? a.src = i.src : i.srcSet && (a.srcset = i.srcSet);
      }
    } catch (l) {
      Ze(e, e.return, l);
    }
  }
  function Zc(e, t, i) {
    try {
      var a = e.stateNode;
      vy(a, e.type, i, t), a[Ht] = t;
    } catch (l) {
      Ze(e, e.return, l);
    }
  }
  function Td(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ba(e.type) || e.tag === 4;
  }
  function Gc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Td(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ba(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Lc(e, t, i, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(l, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(l), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = _i)), $o(e, a), Ce = !0;
    else if (l !== 4 && (l === 27 && ($o(e, a), a = null, Ba(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
      for (Lc(
        e,
        t,
        i,
        a
      ), e = e.sibling; e !== null; )
        Lc(
          e,
          t,
          i,
          a
        ), e = e.sibling;
  }
  function eu(e, t, i, a) {
    var l = e.tag;
    if (l === 5 || l === 6)
      l = e.stateNode, t ? i.insertBefore(l, t) : i.appendChild(l), $o(e, a), Ce = !0;
    else if (l !== 4 && (l === 27 && ($o(e, a), a = null, Ba(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (eu(
        e,
        t,
        i,
        a
      ), e = e.sibling; e !== null; )
        eu(
          e,
          t,
          i,
          a
        ), e = e.sibling;
  }
  function Sd(e) {
    var t = e.stateNode, i = e.memoizedProps;
    try {
      for (var a = e.type, l = t.attributes; l.length; )
        t.removeAttributeNode(l[0]);
      Mt(t, a, i), t[St] = e, t[Ht] = i;
    } catch (u) {
      Ze(e, e.return, u);
    }
  }
  var tu = !1, ii = null;
  function vd(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (tu = !0);
  }
  var Ni = null;
  function wd() {
    var e = Ni;
    return Ni = null, e;
  }
  var Nt = 0;
  function ul(e, t, i, a, l) {
    return Nt = 0, Ed(
      e.child,
      t,
      i,
      a,
      l
    );
  }
  function Ed(e, t, i, a, l) {
    for (var u = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (a !== null) {
          var x = bf(h);
          a.push(x), x.view && (u = !0);
        } else
          u || bf(h).view && (u = !0);
        tu = !0, w1(
          h,
          Nt === 0 ? t : t + "_" + Nt,
          i
        ), Nt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && l || Ed(
        e.child,
        t,
        i,
        a,
        l
      ) && (u = !0));
      e = e.sibling;
    }
    return u;
  }
  function Ui(e, t) {
    for (; e !== null; )
      e.tag === 5 ? E1(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Ui(
        e.child,
        t
      )), e = e.sibling;
  }
  function iu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (iu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var i = t.name;
          t = ta(t.default, t.share), t !== "none" && (ul(
            e,
            i,
            t,
            null,
            !1
          ) || Ui(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function _c(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, a = e.memoizedProps, l = ea(a, i), u = ta(
        a.default,
        i.paired ? a.share : a.enter
      );
      u !== "none" ? ul(e, l, u, null, !1) ? (iu(e), i.paired || t || gl(e, a.onEnter)) : Ui(e.child, !1) : iu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        _c(e, t), e = e.sibling;
    else iu(e);
  }
  function Yc(e) {
    if (ii !== null && ii.size !== 0) {
      var t = ii;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, a = i.name;
              if (a != null && a !== "auto") {
                var l = t.get(a);
                if (l !== void 0) {
                  var u = ta(
                    i.default,
                    i.share
                  );
                  if (u !== "none" && (ul(
                    e,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = e.stateNode, l.paired = u, u.paired = l, gl(e, i.onShare)) : Ui(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Yc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Hc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, i = ea(t, e.stateNode), a = ii !== null ? ii.get(i) : void 0, l = ta(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      l !== "none" && (ul(e, i, l, null, !1) ? a !== void 0 ? (l = e.stateNode, a.paired = l, l.paired = a, ii.delete(i), gl(e, t.onShare)) : gl(e, t.onExit) : Ui(e.child, !1)), ii !== null && Yc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Hc(e), e = e.sibling;
    else
      ii !== null && Yc(e);
  }
  function Rd(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, i = ea(t, e.stateNode);
        t = ta(t.default, t.update), e.flags &= -5, t !== "none" && ul(
          e,
          i,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Rd(e);
      e = e.sibling;
    }
  }
  function Bc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Ui(e.child, !1));
          }
          Bc(e);
        }
        e = e.sibling;
      }
  }
  function au(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Ui(e.child, !1), Bc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        au(e), e = e.sibling;
    else Bc(e);
  }
  function Md(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Ui(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Md(e), e = e.sibling;
  }
  function Nc(e, t, i, a, l, u, h) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var w = t.stateNode;
        if (u !== null && Nt < u.length) {
          var J = u[Nt], L = bf(w);
          (J.view || L.view) && (x = !0);
          var U;
          if (U = (e.flags & 4) === 0)
            if (L.clip) U = !0;
            else {
              U = J.rect;
              var j = L.rect;
              U = U.y !== j.y || U.x !== j.x || U.height !== j.height || U.width !== j.width;
            }
          U && (e.flags |= 4), L.abs ? L = !J.abs : (J = J.rect, L = L.rect, L = J.height !== L.height || J.width !== L.width), L && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && w1(
          w,
          Nt === 0 ? i : i + "_" + Nt,
          l
        ), x && (e.flags & 4) !== 0 || (Ni === null && (Ni = []), Ni.push(
          w,
          Nt === 0 ? a : a + "_" + Nt,
          t.memoizedProps
        )), Nt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && h ? e.flags |= t.flags & 32 : Nc(
        e,
        t.child,
        i,
        a,
        l,
        u,
        h
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function kd(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, a = e.stateNode, l = ea(i, a), u = ta(i.default, i.update), h;
        h = e.memoizedState, e.memoizedState = null, a = e;
        var x = e.child;
        Nt = 0, l = Nc(
          a,
          x,
          l,
          l,
          u,
          h,
          !1
        ), (e.flags & 4) !== 0 && l && gl(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && kd(e);
      e = e.sibling;
    }
  }
  var yt = !1, Je = !1, Di = !1, Uc = !1, jd = typeof WeakSet == "function" ? WeakSet : Set, xt = null, Ii = !1, xs = !1, nu = !1, Dc = !1;
  function Qg(e, t, i) {
    if (e = e.containerInfo, df = Ml, e = Om(e), jr(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var u = l.anchorOffset, h = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, h.nodeType;
            } catch {
              a = null;
              break e;
            }
            var x = 0, w = -1, J = -1, L = 0, U = 0, j = e, G = null;
            t: for (; ; ) {
              for (var Q; j !== a || u !== 0 && j.nodeType !== 3 || (w = x + u), j !== h || l !== 0 && j.nodeType !== 3 || (J = x + l), j.nodeType === 3 && (x += j.nodeValue.length), (Q = j.firstChild) !== null; )
                G = j, j = Q;
              for (; ; ) {
                if (j === e) break t;
                if (G === a && ++L === u && (w = x), G === h && ++U === l && (J = x), (Q = j.nextSibling) !== null) break;
                j = G, G = j.parentNode;
              }
              j = Q;
            }
            a = w === -1 || J === -1 ? null : { start: w, end: J };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (pf = { focusedElem: e, selectionRange: a }, Ml = !1, i = (i & 335544064) === i, xt = t, t = i ? 9270 : 1024; xt !== null; ) {
      if (e = xt, i && (a = e.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          i && Hc(a[u]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && vd(e), lu(i);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && i && Hc(a), lu(i);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            i && vd(e), lu(i);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, xt = a) : (i && Rd(e), lu(i));
      }
    }
    ii = null;
  }
  function lu(e) {
    for (; xt !== null; ) {
      var t = xt, i = e, a = t.alternate, l = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && a !== null) {
            i = void 0, l = a.memoizedProps, a = a.memoizedState;
            var u = t.stateNode;
            try {
              var h = Tn(
                t.type,
                l
              );
              i = u.getSnapshotBeforeUpdate(
                h,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = i;
            } catch (x) {
              Ze(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, i = a.nodeType, i === 9)
              vf(a);
            else if (i === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  vf(a);
                  break;
                default:
                  a.textContent = "";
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
          i && a !== null && (i = ea(
            a.memoizedProps,
            a.stateNode
          ), l = t.memoizedProps, l = ta(l.default, l.update), l !== "none" && ul(
            a,
            i,
            l,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, xt = a;
        break;
      }
      xt = t.return;
    }
  }
  function Cd(e, t, i) {
    var a = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Ki(e, i), a & 4 && gs(5, i);
        break;
      case 1:
        if (Ki(e, i), a & 4)
          if (e = i.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ze(i, i.return, h);
            }
          else {
            var l = Tn(
              i.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                l,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (h) {
              Ze(
                i,
                i.return,
                h
              );
            }
          }
        a & 64 && yd(i), a & 512 && Bi(i, i.return);
        break;
      case 3:
        if (Ki(e, i), a & 64 && (e = i.updateQueue, e !== null)) {
          if (t = null, i.child !== null)
            switch (i.child.tag) {
              case 27:
              case 5:
                t = i.child.stateNode;
                break;
              case 1:
                t = i.child.stateNode;
            }
          try {
            sh(e, t);
          } catch (h) {
            Ze(i, i.return, h);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Sd(i);
      case 26:
      case 5:
        Ki(e, i), t === null && a & 4 && Oc(i), a & 512 && Bi(i, i.return);
        break;
      case 12:
        Ki(e, i);
        break;
      case 31:
        Ki(e, i), a & 4 && Zd(e, i);
        break;
      case 13:
        Ki(e, i), a & 4 && Gd(e, i), a & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = ry.bind(
          null,
          i
        ), Ky(e, i))));
        break;
      case 22:
        if (a = i.memoizedState !== null || yt, !a) {
          var u = t !== null && t.memoizedState !== null || Je;
          t = yt, l = Je, yt = a, (Je = u) && !l ? (a = 2, (i.subtreeFlags & 8772) !== 0 && (a |= 1), Ji(
            e,
            i,
            a
          )) : Ki(e, i), yt = t, Je = l;
        }
        break;
      case 30:
        Ki(e, i), a & 512 && Bi(i, i.return);
        break;
      case 7:
        a & 512 && Bi(i, i.return);
      default:
        Ki(e, i);
    }
  }
  function Ic(e, t) {
    for (e = e.child; e !== null; )
      zd(e, t), e = e.sibling;
  }
  function zd(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var i = e.stateNode;
          if (t) {
            var a = i.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = e.stateNode, u = e.memoizedProps.style, h = u != null && u.hasOwnProperty("display") ? u.display : null;
            l.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim();
          }
        } catch (w) {
          Ze(e, e.return, w);
        }
        Kc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ce = !0;
        } catch (w) {
          Ze(e, e.return, w);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? v1(x, !0) : v1(e.stateNode, !1);
        } catch (w) {
          Ze(e, e.return, w);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ic(e, t);
        break;
      default:
        Ic(e, t);
    }
  }
  function Kc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, a = t;
          switch (i.tag) {
            case 4:
              zd(i, a);
              break e;
            case 22:
              i.memoizedState === null && Kc(i, a);
              break e;
            default:
              Kc(i, a);
          }
        }
        e = e.sibling;
      }
  }
  function Jd(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Jd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ro(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Fe = null, Ut = !1;
  function Ci(e, t, i) {
    for (i = i.child; i !== null; )
      Od(e, t, i), i = i.sibling;
  }
  function Od(e, t, i) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function")
      try {
        Qt.onCommitFiberUnmount(Ul, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Je || Rt(i, t), Ci(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Je && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Je || Rt(i, t), ys(i);
        var a = Fe, l = Ut;
        Ba(i.type) && (Fe = i.stateNode, Ut = !1), Ci(
          e,
          t,
          i
        ), _1(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), Fe = a, Ut = l;
        break;
      case 5:
        Je || Rt(i, t), ys(i);
      case 6:
        if (i.tag === 6 && ys(i), a = Fe, l = Ut, Fe = null, Ci(
          e,
          t,
          i
        ), Fe = a, Ut = l, Fe !== null)
          if (Ut)
            try {
              (Fe.nodeType === 9 ? Fe.body : Fe.nodeName === "HTML" ? Fe.ownerDocument.body : Fe).removeChild(i.stateNode), Ce = !0;
            } catch (u) {
              Ze(
                i,
                t,
                u
              );
            }
          else
            try {
              Fe.removeChild(i.stateNode), Ce = !0;
            } catch (u) {
              Ze(
                i,
                t,
                u
              );
            }
        break;
      case 18:
        Fe !== null && (Ut ? (e = Fe, S1(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), kl(e)) : S1(Fe, i.stateNode));
        break;
      case 4:
        a = Fe, l = Ut, Fe = i.stateNode.containerInfo, Ut = !0, Ci(
          e,
          t,
          i
        ), Fe = a, Ut = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Oa(2, i, t), Je || Oa(4, i, t), Ci(
          e,
          t,
          i
        );
        break;
      case 1:
        Je || (Rt(i, t), a = i.stateNode, typeof a.componentWillUnmount == "function" && xd(
          i,
          t,
          a
        )), Ci(
          e,
          t,
          i
        );
        break;
      case 21:
        Ci(
          e,
          t,
          i
        );
        break;
      case 22:
        Je = (a = Je) || i.memoizedState !== null, Ci(
          e,
          t,
          i
        ), Je = a;
        break;
      case 30:
        Rt(i, t), Ci(
          e,
          t,
          i
        );
        break;
      case 7:
        Je || Rt(i, t), Ci(
          e,
          t,
          i
        );
        break;
      default:
        Ci(
          e,
          t,
          i
        );
    }
  }
  function Zd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        kl(e);
      } catch (i) {
        Ze(t, t.return, i);
      }
    }
  }
  function Gd(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        kl(e);
      } catch (i) {
        Ze(t, t.return, i);
      }
  }
  function qg(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new jd()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new jd()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function su(e, t) {
    var i = qg(e);
    t.forEach(function(a) {
      if (!i.has(a)) {
        i.add(a);
        var l = cy.bind(null, e, a);
        a.then(l, l);
      }
    });
  }
  function Lt(e, t, i) {
    var a = t.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var u = a[l], h = e, x = t, w = x;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 27:
              if (Ba(w.type)) {
                Fe = w.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              Fe = w.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              Fe = w.stateNode.containerInfo, Ut = !0;
              break e;
          }
          w = w.return;
        }
        if (Fe === null) throw Error(o(160));
        Od(h, x, u), Fe = null, Ut = !1, h = u.alternate, h !== null && (h.return = null), u.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Ld(t, e, i), t = t.sibling;
  }
  var zi = null;
  function Ld(e, t, i) {
    var a = e.alternate, l = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var h = a[u];
            h.ref.impl = h.nextImpl;
          }
        Lt(t, e, i), _t(e), l & 4 && (Oa(3, e, e.return), gs(3, e), Oa(5, e, e.return));
        break;
      case 1:
        Lt(t, e, i), _t(e), l & 512 && (Je || a === null || Rt(a, a.return)), l & 64 && yt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (u = zi, Lt(t, e, i), _t(e), l & 512 && (Je || a === null || Rt(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, i = e.memoizedState, a === null)
            if (i === null)
              if (e.stateNode === null)
                if (yt)
                  e.stateNode = x1(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, i = e.memoizedProps, l = u.ownerDocument || u;
                    t: switch (t) {
                      case "title":
                        a = l.getElementsByTagName("title")[0], (!a || a[Kl] || a[St] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(t), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), Mt(a, t, i), a[St] = e, pt(a), t = a;
                        break e;
                      case "link":
                        if (u = D1(
                          "link",
                          "href",
                          l
                        ).get(t + (i.href || ""))) {
                          for (h = 0; h < u.length; h++)
                            if (a = u[h], a.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && a.getAttribute("rel") === (i.rel == null ? null : i.rel) && a.getAttribute("title") === (i.title == null ? null : i.title) && a.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              u.splice(h, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), Mt(a, t, i), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = D1(
                          "meta",
                          "content",
                          l
                        ).get(t + (i.content || ""))) {
                          for (h = 0; h < u.length; h++)
                            if (a = u[h], a.getAttribute("content") === (i.content == null ? null : "" + i.content) && a.getAttribute("name") === (i.name == null ? null : i.name) && a.getAttribute("property") === (i.property == null ? null : i.property) && a.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && a.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              u.splice(h, 1);
                              break t;
                            }
                        }
                        a = l.createElement(t), Mt(a, t, i), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[St] = e, pt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                yt || Cf(u, e.type, e.stateNode);
            else
              e.stateNode = U1(
                u,
                i,
                e.memoizedProps
              );
          else
            l !== i ? (l === null ? (t = a.stateNode, t === null || Je || t.parentNode.removeChild(t)) : l.count--, i === null ? yt || Cf(u, e.type, e.stateNode) : U1(u, i, e.memoizedProps)) : i === null && e.stateNode !== null && Zc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Lt(t, e, i), _t(e), l & 512 && (Je || a === null || Rt(a, a.return)), a !== null && l & 4 && Zc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = Di, Di = !1, Lt(t, e, i), Di = u, _t(e), l & 512 && (Je || a === null || Rt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Kn(t, ""), Ce = !0;
          } catch (L) {
            Ze(e, e.return, L);
          }
        }
        l & 4 && e.stateNode != null && (t = e.memoizedProps, Zc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), l & 1024 && (Uc = !0);
        break;
      case 6:
        if (Lt(t, e, i), _t(e), l & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, Ce = !0;
          } catch (L) {
            Ze(e, e.return, L);
          }
        }
        break;
      case 3:
        if (Ce = !1, Su = null, u = zi, zi = ks(t.containerInfo), Lt(t, e, i), zi = u, _t(e), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            kl(t.containerInfo);
          } catch (L) {
            Ze(e, e.return, L);
          }
        Uc && (Uc = !1, _d(e)), Ce = !1;
        break;
      case 4:
        l = Di, Di = yt, a = im(), u = zi, zi = ks(
          e.stateNode.containerInfo
        ), Lt(t, e, i), _t(e), zi = u, Ce && xs && (nu = !0), Ce = a, Di = l;
        break;
      case 12:
        Lt(t, e, i), _t(e);
        break;
      case 31:
        Lt(t, e, i), _t(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, su(e, t)));
        break;
      case 13:
        Lt(t, e, i), _t(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ru = Wt()), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, su(e, t)));
        break;
      case 22:
        u = e.memoizedState !== null, h = a !== null && a.memoizedState !== null;
        var x = yt, w = Je, J = Di;
        yt = x || u, Di = J || u, Je = w || h, Lt(t, e, i), Je = w, Di = J, yt = x, _t(e), l & 8192 && (t = e.stateNode, t._visibility = u ? t._visibility & -2 : t._visibility | 1, !u || a === null || h || yt || Je || (t = h || Je, i = yt, a = Je, yt = u || yt, Je = t, Za(e, 2), yt = i, Je = a), !u && Di || Ic(e, u)), l & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, su(e, i))));
        break;
      case 19:
        Lt(t, e, i), _t(e), l & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, su(e, t)));
        break;
      case 30:
        l & 512 && (Je || a === null || Rt(a, a.return)), l = im(), u = xs, h = (i & 335544064) === i, x = e.memoizedProps, xs = h && ta(
          x.default,
          x.update
        ) !== "none", Lt(t, e, i), _t(e), h && a !== null && Ce && (e.flags |= 4), xs = u, Ce = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (Je || a === null || Rt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Lt(t, e, i), _t(e);
    }
  }
  function _t(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var i, a = e.return; a !== null; ) {
          if (Td(a)) {
            i = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = e.return; l !== null; ) {
          if (Jc(l)) {
            var u = l.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (zc(l)) break;
          l = l.return;
        }
        var h = a;
        if (i == null) throw Error(o(160));
        switch (i.tag) {
          case 27:
            var x = i.stateNode, w = Gc(e);
            eu(
              e,
              w,
              x,
              h
            );
            break;
          case 5:
            var J = i.stateNode;
            i.flags & 32 && (Kn(J, ""), i.flags &= -33);
            var L = Gc(e);
            eu(
              e,
              L,
              J,
              h
            );
            break;
          case 3:
          case 4:
            var U = i.stateNode.containerInfo, j = Gc(e);
            Lc(
              e,
              j,
              U,
              h
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (G) {
        Ze(e, e.return, G);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function _d(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        _d(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ml = !0, t.reset(), Ml = !1), e = e.sibling;
      }
  }
  function rl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Yd(t, e), t = t.sibling;
    else kd(t);
  }
  function Yd(e, t) {
    var i = e.alternate;
    if (i === null) _c(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Dc = Ii = !1, wd(), rl(t, e), !Ii && !nu) {
            if (e = Ni, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                i = e[a];
                var l = e[a + 1];
                E1(i, e[a + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + l + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Dc = !0;
          }
          Ni = null;
          break;
        case 5:
          rl(t, e);
          break;
        case 4:
          a = Ii, Ii = !1, rl(t, e), Ii && (nu = !0), Ii = a;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? _c(e, !1) : rl(t, e));
          break;
        case 30:
          a = Ii, l = wd(), Ii = !1, rl(t, e), Ii && (e.flags |= 4);
          var u = e.memoizedProps, h = e.stateNode;
          t = ea(u, h), h = ea(i.memoizedProps, h);
          var x = ta(u.default, u.update);
          x === "none" ? t = !1 : (u = i.memoizedState, i.memoizedState = null, i = e.child, Nt = 0, t = Nc(
            e,
            i,
            t,
            h,
            x,
            u,
            !0
          ), Nt !== (u === null ? 0 : u.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (gl(
            e,
            e.memoizedProps.onUpdate
          ), Ni = l) : l !== null && (l.push.apply(l, Ni), Ni = l), Ii = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          rl(t, e);
      }
  }
  function Ki(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Cd(e, t.alternate, t), t = t.sibling;
  }
  function Za(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, a = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Oa(4, i, i.return), Za(
            i,
            a
          );
          break;
        case 1:
          Rt(i, i.return);
          var l = i.stateNode;
          typeof l.componentWillUnmount == "function" && xd(
            i,
            i.return,
            l
          ), Za(
            i,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && _1(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          Rt(i, i.return), i.tag !== 5 && i.tag !== 27 || ys(i), Za(
            i,
            a
          );
          break;
        case 6:
          ys(i);
          break;
        case 26:
          Rt(i, i.return), l = i.stateNode, i.memoizedState !== null || l === null || Je || l.parentNode.removeChild(l), Za(
            i,
            a
          );
          break;
        case 22:
          i.memoizedState === null && Za(
            i,
            a
          );
          break;
        case 30:
          Rt(i, i.return), Za(
            i,
            a
          );
          break;
        case 7:
          Rt(i, i.return);
        default:
          Za(
            i,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Ji(e, t, i) {
    for (i = (t.subtreeFlags & 8772) !== 0 ? i : i & -2, t = t.child; t !== null; ) {
      var a = t.alternate, l = e, u = t, h = u.flags, x = (i & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ji(
            l,
            u,
            i
          ), gs(4, u);
          break;
        case 1:
          if (Ji(
            l,
            u,
            i
          ), a = u, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (L) {
              Ze(a, a.return, L);
            }
          if (a = u, l = a.updateQueue, l !== null) {
            var w = a.stateNode;
            try {
              var J = l.shared.hiddenCallbacks;
              if (J !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < J.length; l++)
                  lh(J[l], w);
            } catch (L) {
              Ze(a, a.return, L);
            }
          }
          x && h & 64 && yd(u), Bi(u, u.return);
          break;
        case 27:
          (i & 2) !== 0 && Sd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || bd(u), Ji(
            l,
            u,
            i
          ), x && a === null && h & 4 && Oc(u), Bi(u, u.return);
          break;
        case 6:
          bd(u);
          break;
        case 26:
          w = u.stateNode, u.memoizedState !== null || w === null || yt || Cf(
            ks(w.ownerDocument),
            u.type,
            w
          ), Ji(
            l,
            u,
            i
          ), x && a === null && h & 4 && Oc(u), Bi(u, u.return);
          break;
        case 12:
          Ji(
            l,
            u,
            i
          );
          break;
        case 31:
          Ji(
            l,
            u,
            i
          ), x && h & 4 && Zd(l, u);
          break;
        case 13:
          Ji(
            l,
            u,
            i
          ), x && h & 4 && Gd(l, u);
          break;
        case 22:
          u.memoizedState === null && Ji(
            l,
            u,
            i
          ), Bi(u, u.return);
          break;
        case 30:
          Ji(
            l,
            u,
            i
          ), Bi(u, u.return);
          break;
        case 7:
          Bi(u, u.return);
        default:
          Ji(
            l,
            u,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Ac(e, t) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && as(i));
  }
  function Fc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && as(e));
  }
  function Ti(e, t, i, a) {
    var l = (i & 335544064) === i;
    if (t.subtreeFlags & (l ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Hd(
          e,
          t,
          i,
          a
        ), t = t.sibling;
    else l && Md(t);
  }
  function Hd(e, t, i, a) {
    var l = (i & 335544064) === i;
    l && t.alternate === null && t.return !== null && t.return.alternate !== null && au(t);
    var u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ti(
          e,
          t,
          i,
          a
        ), u & 2048 && gs(9, t);
        break;
      case 1:
        Ti(
          e,
          t,
          i,
          a
        );
        break;
      case 3:
        Ti(
          e,
          t,
          i,
          a
        ), l && Dc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), u & 2048 && (u = null, t.alternate !== null && (u = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== u && (t.refCount++, u != null && as(u)));
        break;
      case 12:
        if (u & 2048) {
          Ti(
            e,
            t,
            i,
            a
          ), u = t.stateNode;
          try {
            var h = t.memoizedProps, x = h.id, w = h.onPostCommit;
            typeof w == "function" && w(
              x,
              t.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (J) {
            Ze(t, t.return, J);
          }
        } else
          Ti(
            e,
            t,
            i,
            a
          );
        break;
      case 31:
        Ti(
          e,
          t,
          i,
          a
        );
        break;
      case 13:
        Ti(
          e,
          t,
          i,
          a
        );
        break;
      case 23:
        break;
      case 22:
        h = t.stateNode, x = t.alternate, t.memoizedState !== null ? (l && x !== null && x.memoizedState === null && au(x), h._visibility & 2 ? Ti(
          e,
          t,
          i,
          a
        ) : bs(
          e,
          t
        )) : (l && x !== null && x.memoizedState !== null && au(t), h._visibility & 2 ? Ti(
          e,
          t,
          i,
          a
        ) : (h._visibility |= 2, cl(
          e,
          t,
          i,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Ac(x, t);
        break;
      case 24:
        Ti(
          e,
          t,
          i,
          a
        ), u & 2048 && Fc(t.alternate, t);
        break;
      case 30:
        l && (u = t.alternate, u !== null && (Ui(u.child, !0), Ui(t.child, !0))), Ti(
          e,
          t,
          i,
          a
        );
        break;
      default:
        Ti(
          e,
          t,
          i,
          a
        );
    }
  }
  function cl(e, t, i, a, l) {
    for (l = l && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var u = e, h = t, x = i, w = a, J = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          cl(
            u,
            h,
            x,
            w,
            l
          ), gs(8, h);
          break;
        case 23:
          break;
        case 22:
          var L = h.stateNode;
          h.memoizedState !== null ? L._visibility & 2 ? cl(
            u,
            h,
            x,
            w,
            l
          ) : bs(
            u,
            h
          ) : (L._visibility |= 2, cl(
            u,
            h,
            x,
            w,
            l
          )), l && J & 2048 && Ac(
            h.alternate,
            h
          );
          break;
        case 24:
          cl(
            u,
            h,
            x,
            w,
            l
          ), l && J & 2048 && Fc(h.alternate, h);
          break;
        default:
          cl(
            u,
            h,
            x,
            w,
            l
          );
      }
      t = t.sibling;
    }
  }
  function bs(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var i = e, a = t, l = a.flags;
        switch (a.tag) {
          case 22:
            bs(i, a), l & 2048 && Ac(
              a.alternate,
              a
            );
            break;
          case 24:
            bs(i, a), l & 2048 && Fc(a.alternate, a);
            break;
          default:
            bs(i, a);
        }
        t = t.sibling;
      }
  }
  var Sn = 8192;
  function vn(e, t, i) {
    if (e.subtreeFlags & Sn)
      for (e = e.child; e !== null; )
        Bd(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function Bd(e, t, i) {
    switch (e.tag) {
      case 26:
        vn(
          e,
          t,
          i
        ), e.flags & Sn && (e.memoizedState !== null ? n5(
          i,
          zi,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && F1(i, e)));
        break;
      case 5:
        vn(
          e,
          t,
          i
        ), e.flags & Sn && (e = e.stateNode, (t & 335544128) === t && F1(i, e));
        break;
      case 3:
      case 4:
        var a = zi;
        zi = ks(e.stateNode.containerInfo), vn(
          e,
          t,
          i
        ), zi = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Sn, Sn = 16777216, vn(
          e,
          t,
          i
        ), Sn = a) : vn(
          e,
          t,
          i
        ));
        break;
      case 30:
        if ((e.flags & Sn) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var l = e.stateNode;
          l.paired = null, ii === null && (ii = /* @__PURE__ */ new Map()), ii.set(a, l);
        }
        vn(
          e,
          t,
          i
        );
        break;
      default:
        vn(
          e,
          t,
          i
        );
    }
  }
  function Nd(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Ts(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var a = t[i];
          xt = a, Dd(
            a,
            e
          );
        }
      Nd(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Ud(e), e = e.sibling;
  }
  function Ud(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ts(e), e.flags & 2048 && Oa(9, e, e.return);
        break;
      case 3:
        Ts(e);
        break;
      case 12:
        Ts(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ou(e)) : Ts(e);
        break;
      default:
        Ts(e);
    }
  }
  function ou(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var a = t[i];
          xt = a, Dd(
            a,
            e
          );
        }
      Nd(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Oa(8, t, t.return), ou(t);
          break;
        case 22:
          i = t.stateNode, i._visibility & 2 && (i._visibility &= -3, ou(t));
          break;
        default:
          ou(t);
      }
      e = e.sibling;
    }
  }
  function Dd(e, t) {
    for (; xt !== null; ) {
      var i = xt;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Oa(8, i, t);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var a = i.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          as(i.memoizedState.cache);
      }
      if (a = i.child, a !== null) a.return = i, xt = a;
      else
        e: for (i = e; xt !== null; ) {
          a = xt;
          var l = a.sibling, u = a.return;
          if (Jd(a), a === i) {
            xt = null;
            break e;
          }
          if (l !== null) {
            l.return = u, xt = l;
            break e;
          }
          xt = u;
        }
    }
  }
  var $g = {
    getCacheForType: function(e) {
      var t = vt(ut), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return vt(ut).controller.signal;
    }
  }, ey = typeof WeakMap == "function" ? WeakMap : Map, ze = 0, Be = null, Se = null, we = 0, Oe = 0, ai = null, Ga = !1, fl = !1, Pc = !1, ca = 0, it = 0, La = 0, wn = 0, uu = 0, ni = 0, ml = 0, Ss = null, Dt = null, Xc = !1, ru = 0, Id = 0, cu = 1 / 0, fu = null, _a = null, Qe = 0, Oi = null, En = null, Ai = 0, Vc = 0, Wc = null, Kd = null, hl = null, dl = null, pl = null, vs = 0, mu = null;
  function li() {
    return (ze & 2) !== 0 && we !== 0 ? we & -we : W.T !== null ? of() : P0();
  }
  function Ad() {
    if (ni === 0)
      if ((we & 536870912) === 0 || be) {
        var e = lo;
        lo <<= 1, (lo & 3932160) === 0 && (lo = 262144), ni = e;
      } else ni = 536870912;
    return e = wt.current, e !== null && (e.flags |= 32), ni;
  }
  function gl(e, t) {
    if (t != null) {
      var i = e.stateNode, a = i.ref;
      a === null && (a = i.ref = R1(
        ea(e.memoizedProps, i)
      )), dl === null && (dl = []), dl.push(t.bind(null, a));
    }
  }
  function It(e, t, i) {
    (e === Be && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null) && (yl(e, 0), Ya(
      e,
      we,
      ni,
      !1
    )), Il(e, i), ((ze & 2) === 0 || e !== Be) && (e === Be && ((ze & 2) === 0 && (wn |= i), it === 4 && Ya(
      e,
      we,
      ni,
      !1
    )), Fi(e));
  }
  function Fd(e, t, i) {
    if ((ze & 6) !== 0) throw Error(o(327));
    var a = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Dl(e, t), l = a ? ay(e, t) : qc(e, t, !0), u = a;
    do {
      if (l === 0) {
        fl && !a && Ya(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, u && !ty(i)) {
          l = qc(e, t, !1), u = !1;
          continue;
        }
        if (l === 2) {
          if (u = t, e.errorRecoveryDisabledLanes & u)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var x = e;
              l = Ss;
              var w = x.current.memoizedState.isDehydrated;
              if (w && (yl(x, h).flags |= 256), h = qc(
                x,
                h,
                !1
              ), h !== 2 && h !== 6) {
                if (Pc && !w) {
                  x.errorRecoveryDisabledLanes |= u, wn |= u, l = 4;
                  break e;
                }
                u = Dt, Dt = l, u !== null && (Dt === null ? Dt = u : Dt.push.apply(
                  Dt,
                  u
                ));
              }
              l = h;
            }
            if (u = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          yl(e, 0), Ya(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, u = l, u) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Ya(
                a,
                t,
                ni,
                !Ga
              );
              break e;
            case 2:
              Dt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (l = ru + 300 - Wt(), 10 < l)) {
            if (Ya(
              a,
              t,
              ni,
              !Ga
            ), oo(a, 0, !0) !== 0) break e;
            Ai = t, a.timeoutHandle = xf(
              Pd.bind(
                null,
                a,
                i,
                Dt,
                fu,
                Xc,
                t,
                ni,
                wn,
                ml,
                Ga,
                u,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break e;
          }
          Pd(
            a,
            i,
            Dt,
            fu,
            Xc,
            t,
            ni,
            wn,
            ml,
            Ga,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Fi(e);
  }
  function Pd(e, t, i, a, l, u, h, x, w, J, L, U, j, G) {
    e.timeoutHandle = -1;
    var Q = t.subtreeFlags, ae = (u & 335544064) === u;
    if (U = null, (ae || Q & 8192 || (Q & 16785408) === 16785408) && (U = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: _i
    }, ii = null, Bd(
      t,
      u,
      U
    ), ae && (Q = U, ae = e.containerInfo, ae = (ae.nodeType === 9 ? ae : ae.ownerDocument).__reactViewTransition, ae != null && (Q.count++, Q.waitingForViewTransition = !0, Q = zs.bind(Q), ae.finished.then(Q, Q))), Q = (u & 62914560) === u ? ru - Wt() : (u & 4194048) === u ? Id - Wt() : 0, Q = l5(
      U,
      Q
    ), Q !== null)) {
      Ai = u, e.cancelPendingCommit = Q(
        t1.bind(
          null,
          e,
          t,
          u,
          i,
          a,
          l,
          h,
          x,
          w,
          J,
          L,
          U,
          null,
          j,
          G
        )
      ), Ya(e, u, h, !J);
      return;
    }
    t1(
      e,
      t,
      u,
      i,
      a,
      l,
      h,
      x,
      w,
      J,
      L,
      U
    );
  }
  function ty(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var a = 0; a < i.length; a++) {
          var l = i[a], u = l.getSnapshot;
          l = l.value;
          try {
            if (!ei(u(), l)) return !1;
          } catch {
            return !1;
          }
        }
      if (i = t.child, t.subtreeFlags & 16384 && i !== null)
        i.return = t, t = i;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Ya(e, t, i, a) {
    t = D0(e, t), t &= ~uu, t &= ~wn, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var l = t; 0 < l; ) {
      var u = 31 - qt(l), h = 1 << u;
      a[u] = -1, l &= ~h;
    }
    i !== 0 && K0(e, i, t);
  }
  function hu() {
    return (ze & 6) === 0 ? (ws(0), !1) : !0;
  }
  function Qc() {
    if (Se !== null) {
      if (Oe === 0)
        var e = Se.return;
      else
        e = Se, na = fn = null, lc(e), al = null, ss = 0, e = Se;
      for (; e !== null; )
        gd(e.alternate, e), e = e.return;
      Se = null;
    }
  }
  function yl(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, Ry(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), Ai = 0, Qc(), Be = e, Se = i = ia(e.current, null), we = t, Oe = 0, ai = null, Ga = !1, fl = Dl(e, t), Pc = !1, ml = ni = uu = wn = La = it = 0, Dt = Ss = null, Xc = !1, ca = D0(e, t), So(), i;
  }
  function Xd(e, t) {
    ye = null, W.H = Fo, t === il || t === Oo ? (t = th(), Oe = 3) : t === Fr ? (t = th(), Oe = 4) : Oe = t === Tc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ai = t, Se === null && (it = 1, Po(
      e,
      gi(t, e.current)
    ));
  }
  function Vd() {
    var e = wt.current;
    return e === null ? !0 : (we & 4194048) === we ? zt === null : (we & 62914560) === we || (we & 536870912) !== 0 ? e === zt : !1;
  }
  function Wd() {
    var e = W.H;
    return W.H = Fo, e === null ? Fo : e;
  }
  function Qd() {
    var e = W.A;
    return W.A = $g, e;
  }
  function du() {
    it = 4, Ga || (we & 4194048) !== we && wt.current !== null || (fl = !0), (La & 134217727) === 0 && (wn & 134217727) === 0 || Be === null || Ya(
      Be,
      we,
      ni,
      !1
    );
  }
  function qc(e, t, i) {
    var a = ze;
    ze |= 2;
    var l = Wd(), u = Qd();
    (Be !== e || we !== t) && (fu = null, yl(e, t)), t = !1;
    var h = it;
    e: do
      try {
        if (Oe !== 0 && Se !== null) {
          var x = Se, w = ai;
          switch (Oe) {
            case 8:
              Qc(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              wt.current === null && (t = !0);
              var J = Oe;
              if (Oe = 0, ai = null, xl(e, x, w, J), i && fl) {
                h = 0;
                break e;
              }
              break;
            default:
              J = Oe, Oe = 0, ai = null, xl(e, x, w, J);
          }
        }
        iy(), h = it;
        break;
      } catch (L) {
        Xd(e, L);
      }
    while (!0);
    return t && e.shellSuspendCounter++, na = fn = null, ze = a, W.H = l, W.A = u, Se === null && (Be = null, we = 0, So()), h;
  }
  function iy() {
    for (; Se !== null; ) qd(Se);
  }
  function ay(e, t) {
    var i = ze;
    ze |= 2;
    var a = Wd(), l = Qd();
    Be !== e || we !== t ? (fu = null, cu = Wt() + 500, yl(e, t)) : fl = Dl(
      e,
      t
    );
    e: do
      try {
        if (Oe !== 0 && Se !== null) {
          t = Se;
          var u = ai;
          t: switch (Oe) {
            case 1:
              Oe = 0, ai = null, xl(e, t, u, 1);
              break;
            case 2:
            case 9:
              if ($m(u)) {
                Oe = 0, ai = null, $d(t);
                break;
              }
              t = function() {
                Oe !== 2 && Oe !== 9 || Be !== e || (Oe = 7), Fi(e);
              }, u.then(t, t);
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              $m(u) ? (Oe = 0, ai = null, $d(t)) : (Oe = 0, ai = null, xl(e, t, u, 7));
              break;
            case 5:
              var h = null;
              switch (Se.tag) {
                case 26:
                  h = Se.memoizedState;
                case 5:
                case 27:
                  var x = Se;
                  if (h ? K1(h) : x.stateNode.complete) {
                    Oe = 0, ai = null;
                    var w = x.sibling;
                    if (w !== null) Se = w;
                    else {
                      var J = x.return;
                      J !== null ? (Se = J, pu(J)) : Se = null;
                    }
                    break t;
                  }
              }
              Oe = 0, ai = null, xl(e, t, u, 5);
              break;
            case 6:
              Oe = 0, ai = null, xl(e, t, u, 6);
              break;
            case 8:
              Qc(), it = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        ny();
        break;
      } catch (L) {
        Xd(e, L);
      }
    while (!0);
    return na = fn = null, W.H = a, W.A = l, ze = i, Se !== null ? 0 : (Be = null, we = 0, So(), it);
  }
  function ny() {
    for (; Se !== null && !Sp(); )
      qd(Se);
  }
  function qd(e) {
    var t = dd(e.alternate, e, ca);
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : Se = t;
  }
  function $d(e) {
    var t = e, i = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = od(
          i,
          t,
          t.pendingProps,
          t.type,
          void 0,
          we
        );
        break;
      case 11:
        t = od(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          we
        );
        break;
      case 5:
        lc(t);
        var a = t;
        a === gt && (be ? (ko(a), a.tag === 5 && a.stateNode != null && (De = a.stateNode)) : (ko(a), be = !0));
      default:
        gd(i, t), t = Se = Dm(t, ca), t = dd(i, t, ca);
    }
    e.memoizedProps = e.pendingProps, t === null ? pu(e) : Se = t;
  }
  function xl(e, t, i, a) {
    na = fn = null, lc(t), al = null, ss = 0;
    var l = t.return;
    try {
      if (Ag(
        e,
        l,
        t,
        i,
        we
      )) {
        it = 1, Po(
          e,
          gi(i, e.current)
        ), Se = null;
        return;
      }
    } catch (u) {
      if (l !== null) throw Se = l, u;
      it = 1, Po(
        e,
        gi(i, e.current)
      ), Se = null;
      return;
    }
    t.flags & 32768 ? (be || a === 1 ? e = !0 : fl || (we & 536870912) !== 0 ? e = !1 : (Ga = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = wt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), e1(t, e)) : pu(t);
  }
  function pu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        e1(
          t,
          Ga
        );
        return;
      }
      e = t.return;
      var i = Vg(
        t.alternate,
        t,
        ca
      );
      if (i !== null) {
        Se = i;
        return;
      }
      if (t = t.sibling, t !== null) {
        Se = t;
        return;
      }
      Se = t = e;
    } while (t !== null);
    it === 0 && (it = 5);
  }
  function e1(e, t) {
    do {
      var i = Wg(e.alternate, e);
      if (i !== null) {
        i.flags &= 32767, Se = i;
        return;
      }
      if (i = e.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !t && (e = e.sibling, e !== null)) {
        Se = e;
        return;
      }
      Se = e = i;
    } while (e !== null);
    it = 6, Se = null;
  }
  function t1(e, t, i, a, l, u, h, x, w, J, L, U) {
    e.cancelPendingCommit = null;
    do
      gu();
    while (Qe !== 0);
    if ((ze & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === Be && (Se = Be = null, we = 0), En = t, Oi = e, Ai = i, Wc = l, Kd = a, ly(
        e,
        t,
        i,
        h,
        x,
        w,
        U
      );
    }
  }
  function ly(e, t, i, a, l, u, h) {
    var x = t.lanes | t.childLanes;
    if (Vc = x, x |= Zr, Jp(
      e,
      i,
      x,
      a,
      l,
      u
    ), dl = null, (i & 335544064) === i ? (pl = Zg(e), a = 10262) : (pl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, fy(ao, function() {
      return af(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), tu = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = W.T, W.T = null, l = ie.p, ie.p = 2, u = ze, ze |= 4;
      try {
        Qg(e, t, i);
      } finally {
        ze = u, ie.p = l, W.T = a;
      }
    }
    Qe = 1, tu ? hl = Jy(
      h,
      e.containerInfo,
      pl,
      $c,
      ef,
      oy,
      tf,
      af,
      sy
    ) : ($c(), ef(), tf());
  }
  function sy(e) {
    if (Qe !== 0) {
      var t = Oi.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function oy() {
    Qe === 3 && (Qe = 0, Yd(En, Oi), Qe = 4);
  }
  function $c() {
    if (Qe === 1) {
      Qe = 0;
      var e = Oi, t = En, i = Ai, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = W.T, W.T = null;
        var l = ie.p;
        ie.p = 2;
        var u = ze;
        ze |= 4;
        try {
          xs = nu = !1, Ld(t, e, i), i = pf;
          var h = Om(e.containerInfo), x = i.focusedElem, w = i.selectionRange;
          if (h !== x && x && x.ownerDocument && Jm(
            x.ownerDocument.documentElement,
            x
          )) {
            if (w !== null && jr(x)) {
              var J = w.start, L = w.end;
              if (L === void 0 && (L = J), "selectionStart" in x)
                x.selectionStart = J, x.selectionEnd = Math.min(
                  L,
                  x.value.length
                );
              else {
                var U = x.ownerDocument || document, j = U && U.defaultView || window;
                if (j.getSelection) {
                  var G = j.getSelection(), Q = x.textContent.length, ae = Math.min(w.start, Q), xe = w.end === void 0 ? ae : Math.min(w.end, Q);
                  !G.extend && ae > xe && (h = xe, xe = ae, ae = h);
                  var z = zm(
                    x,
                    ae
                  ), M = zm(
                    x,
                    xe
                  );
                  if (z && M && (G.rangeCount !== 1 || G.anchorNode !== z.node || G.anchorOffset !== z.offset || G.focusNode !== M.node || G.focusOffset !== M.offset)) {
                    var O = U.createRange();
                    O.setStart(z.node, z.offset), G.removeAllRanges(), ae > xe ? (G.addRange(O), G.extend(M.node, M.offset)) : (O.setEnd(M.node, M.offset), G.addRange(O));
                  }
                }
              }
            }
            for (U = [], G = x; G = G.parentNode; )
              G.nodeType === 1 && U.push({
                element: G,
                left: G.scrollLeft,
                top: G.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < U.length; x++) {
              var N = U[x];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          Ml = !!df, pf = df = null;
        } finally {
          ze = u, ie.p = l, W.T = a;
        }
      }
      e.current = t, Qe = 2;
    }
  }
  function ef() {
    if (Qe === 2) {
      Qe = 0;
      var e = Oi, t = En, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = W.T, W.T = null;
        var a = ie.p;
        ie.p = 2;
        var l = ze;
        ze |= 4;
        try {
          Cd(e, t.alternate, t);
        } finally {
          ze = l, ie.p = a, W.T = i;
        }
      }
      Qe = 3;
    }
  }
  function tf() {
    if (Qe === 4 || Qe === 3) {
      Qe = 0;
      var e = hl;
      hl = null, vp();
      var t = Oi, i = En, a = Ai, l = Kd, u = (a & 335544064) === a ? 10262 : 10256;
      if ((i.subtreeFlags & u) !== 0 || (i.flags & u) !== 0 ? Qe = 5 : (Qe = 0, En = Oi = null, i1(t, t.pendingLanes)), u = t.pendingLanes, u === 0 && (_a = null), cr(a), i = i.stateNode, Qt && typeof Qt.onCommitFiberRoot == "function")
        try {
          Qt.onCommitFiberRoot(
            Ul,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        i = W.T, u = ie.p, ie.p = 2, W.T = null;
        try {
          for (var h = t.onRecoverableError, x = 0; x < l.length; x++) {
            var w = l[x];
            h(w.value, {
              componentStack: w.stack
            });
          }
        } finally {
          W.T = i, ie.p = u;
        }
      }
      if (l = dl, h = pl, pl = null, l !== null && (dl = null, h === null && (h = []), e !== null))
        for (w = 0; w < l.length; w++)
          i = (0, l[w])(
            h
          ), i !== void 0 && e.finished.finally(i);
      (Ai & 3) !== 0 && gu(), Fi(t), u = t.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? t === mu ? vs++ : (vs = 0, mu = t) : (vs = 0, mu = null), ws(0);
    }
  }
  function i1(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, as(t)));
  }
  function gu() {
    return hl !== null && (hl.skipTransition(), hl = null), $c(), ef(), tf(), af();
  }
  function af() {
    if (Qe !== 5) return !1;
    var e = Oi, t = Vc;
    Vc = 0;
    var i = cr(Ai), a = W.T, l = ie.p;
    try {
      ie.p = 32 > i ? 32 : i, W.T = null, i = Wc, Wc = null;
      var u = Oi, h = Ai;
      if (Qe = 0, En = Oi = null, Ai = 0, (ze & 6) !== 0) throw Error(o(331));
      var x = ze;
      if (ze |= 4, Ud(u.current), Hd(
        u,
        u.current,
        h,
        i
      ), ze = x, ws(0, !1), Qt && typeof Qt.onPostCommitFiberRoot == "function")
        try {
          Qt.onPostCommitFiberRoot(Ul, u);
        } catch {
        }
      return !0;
    } finally {
      ie.p = l, W.T = a, i1(e, t);
    }
  }
  function a1(e, t, i) {
    t = gi(i, t), t = bc(e.stateNode, t, 2), e = ja(e, t, 2), e !== null && (Il(e, 2), Fi(e));
  }
  function Ze(e, t, i) {
    if (e.tag === 3)
      a1(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          a1(
            t,
            e,
            i
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (_a === null || !_a.has(a))) {
            e = gi(i, e), i = $h(2), a = ja(t, i, 2), a !== null && (ed(
              i,
              a,
              t,
              e
            ), Il(a, 2), Fi(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function nf(e, t, i) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new ey();
      var l = /* @__PURE__ */ new Set();
      a.set(t, l);
    } else
      l = a.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(t, l));
    l.has(i) || (Pc = !0, l.add(i), e = uy.bind(null, e, t, i), t.then(e, e));
  }
  function uy(e, t, i) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, Be === e && (we & i) === i && ((it === 4 || it === 3 && (we & 62914560) === we && 300 > Wt() - ru) && (ze & 2) === 0 ? yl(e, 0) : uu |= i, ml === we && (ml = 0)), Fi(e);
  }
  function n1(e, t) {
    t === 0 && (t = I0()), e = un(e, t), e !== null && (Il(e, t), Fi(e));
  }
  function ry(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), n1(e, i);
  }
  function cy(e, t) {
    var i = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, l = e.memoizedState;
        l !== null && (i = l.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), n1(e, i);
  }
  function fy(e, t) {
    return sr(e, t);
  }
  var bl = null, Tl = null, lf = !1, yu = !1, sf = !1, Ha = 0;
  function Fi(e) {
    e !== Tl && e.next === null && (Tl === null ? bl = Tl = e : Tl = Tl.next = e), yu = !0, lf || (lf = !0, hy());
  }
  function ws(e, t) {
    if (!sf && yu) {
      sf = !0;
      do
        for (var i = !1, a = bl; a !== null; ) {
          if (e !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var u = 0;
            else {
              var h = a.suspendedLanes, x = a.pingedLanes;
              u = (1 << 31 - qt(42 | e) + 1) - 1, u &= l & ~(h & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (i = !0, u1(a, u));
          } else
            u = we, u = oo(
              a,
              a === Be ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || Dl(a, u) || (i = !0, u1(a, u));
          a = a.next;
        }
      while (i);
      sf = !1;
    }
  }
  function my() {
    l1();
  }
  function l1() {
    yu = lf = !1;
    var e = 0;
    Ha !== 0 && Ey() && (e = Ha);
    for (var t = Wt(), i = null, a = bl; a !== null; ) {
      var l = a.next, u = s1(a, t);
      u === 0 ? (a.next = null, i === null ? bl = l : i.next = l, l === null && (Tl = i)) : (i = a, (e !== 0 || (u & 3) !== 0) && (yu = !0)), a = l;
    }
    Qe !== 0 && Qe !== 5 || ws(e), Ha !== 0 && (Ha = 0);
  }
  function s1(e, t) {
    for (var i = e.suspendedLanes, a = e.pingedLanes, l = e.expirationTimes, u = e.pendingLanes & -62914561; 0 < u; ) {
      var h = 31 - qt(u), x = 1 << h, w = l[h];
      w === -1 ? ((x & i) === 0 || (x & a) !== 0) && (l[h] = zp(x, t)) : w <= t && (e.expiredLanes |= x), u &= ~x;
    }
    if (t = Be, i = we, i = oo(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, i === 0 || e === t && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && or(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || Dl(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (a !== null && or(a), cr(i)) {
        case 2:
        case 8:
          i = N0;
          break;
        case 32:
          i = ao;
          break;
        case 268435456:
          i = U0;
          break;
        default:
          i = ao;
      }
      return a = o1.bind(null, e), i = sr(i, a), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return a !== null && a !== null && or(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function o1(e, t) {
    if (Qe !== 0 && Qe !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (gu() && e.callbackNode !== i)
      return null;
    var a = we;
    return a = oo(
      e,
      e === Be ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Fd(e, a, t), s1(e, Wt()), e.callbackNode != null && e.callbackNode === i ? o1.bind(null, e) : null);
  }
  function u1(e, t) {
    if (gu()) return null;
    Fd(e, t, !0);
  }
  function hy() {
    My(function() {
      (ze & 6) !== 0 ? sr(
        B0,
        my
      ) : l1();
    });
  }
  function of() {
    if (Ha === 0) {
      var e = dn;
      e === 0 && (e = no, no <<= 1, (no & 261888) === 0 && (no = 256)), Ha = e;
    }
    return Ha;
  }
  function r1(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : mo(e);
  }
  function dy(e, t, i, a, l) {
    if (t === "submit" && i && i.stateNode === l) {
      var u = r1(
        (l[Ht] || null).action
      ), h = a.submitter;
      h && (t = (t = h[Ht] || null) ? r1(t.formAction) : h.getAttribute("formAction"), t !== null && (u = t, h = null));
      var x = new yo(
        "action",
        "action",
        null,
        a,
        l
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Ha !== 0) {
                  var w = new FormData(l, h);
                  dc(
                    i,
                    {
                      pending: !0,
                      data: w,
                      method: l.method,
                      action: u
                    },
                    null,
                    w
                  );
                }
              } else
                typeof u == "function" && (x.preventDefault(), w = new FormData(l, h), dc(
                  i,
                  {
                    pending: !0,
                    data: w,
                    method: l.method,
                    action: u
                  },
                  u,
                  w
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var uf = 0; uf < Or.length; uf++) {
    var rf = Or[uf], py = rf.toLowerCase(), gy = rf[0].toUpperCase() + rf.slice(1);
    ji(
      py,
      "on" + gy
    );
  }
  ji(Lm, "onAnimationEnd"), ji(_m, "onAnimationIteration"), ji(Ym, "onAnimationStart"), ji("dblclick", "onDoubleClick"), ji("focusin", "onFocus"), ji("focusout", "onBlur"), ji(Rg, "onTransitionRun"), ji(Mg, "onTransitionStart"), ji(kg, "onTransitionCancel"), ji(Hm, "onTransitionEnd"), Dn("onMouseEnter", ["mouseout", "mouseover"]), Dn("onMouseLeave", ["mouseout", "mouseover"]), Dn("onPointerEnter", ["pointerout", "pointerover"]), Dn("onPointerLeave", ["pointerout", "pointerover"]), ln(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ln(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ln("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ln(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ln(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ln(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Es = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), yy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Es)
  );
  function c1(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var a = e[i], l = a.event;
      a = a.listeners;
      e: {
        var u = void 0;
        if (t)
          for (var h = a.length - 1; 0 <= h; h--) {
            var x = a[h], w = x.instance, J = x.currentTarget;
            if (x = x.listener, w !== u && l.isPropagationStopped())
              break e;
            u = x, l.currentTarget = J;
            try {
              u(l);
            } catch (L) {
              To(L);
            }
            l.currentTarget = null, u = w;
          }
        else
          for (h = 0; h < a.length; h++) {
            if (x = a[h], w = x.instance, J = x.currentTarget, x = x.listener, w !== u && l.isPropagationStopped())
              break e;
            u = x, l.currentTarget = J;
            try {
              u(l);
            } catch (L) {
              To(L);
            }
            l.currentTarget = null, u = w;
          }
      }
    }
  }
  function ve(e, t) {
    var i = t[V0];
    i === void 0 && (i = t[V0] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    i.has(a) || (f1(t, e, 2, !1), i.add(a));
  }
  function cf(e, t, i) {
    var a = 0;
    t && (a |= 4), f1(
      i,
      e,
      a,
      t
    );
  }
  var xu = "_reactListening" + Math.random().toString(36).slice(2);
  function ff(e) {
    if (!e[xu]) {
      e[xu] = !0, q0.forEach(function(i) {
        i !== "selectionchange" && (yy.has(i) || cf(i, !1, e), cf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[xu] || (t[xu] = !0, cf("selectionchange", !1, t));
    }
  }
  function f1(e, t, i, a) {
    switch (e2(t)) {
      case 2:
        var l = r5;
        break;
      case 8:
        l = c5;
        break;
      default:
        l = Jf;
    }
    i = l.bind(
      null,
      t,
      i,
      e
    ), l = void 0, !xr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), a ? l !== void 0 ? e.addEventListener(t, i, {
      capture: !0,
      passive: l
    }) : e.addEventListener(t, i, !0) : l !== void 0 ? e.addEventListener(t, i, {
      passive: l
    }) : e.addEventListener(t, i, !1);
  }
  function mf(e, t, i, a, l) {
    var u = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var h = a.tag;
        if (h === 3 || h === 4) {
          var x = a.stateNode.containerInfo;
          if (x === l) break;
          if (h === 4)
            for (h = a.return; h !== null; ) {
              var w = h.tag;
              if ((w === 3 || w === 4) && h.stateNode.containerInfo === l)
                return;
              h = h.return;
            }
          for (; x !== null; ) {
            if (h = nn(x), h === null) return;
            if (w = h.tag, w === 5 || w === 6 || w === 26 || w === 27) {
              a = u = h;
              continue e;
            }
            x = x.parentNode;
          }
        }
        a = a.return;
      }
    fm(function() {
      var J = u, L = gr(i), U = [];
      e: {
        var j = Bm.get(e);
        if (j !== void 0) {
          var G = yo, Q = e;
          switch (e) {
            case "keypress":
              if (po(i) === 0) break e;
            case "keydown":
            case "keyup":
              G = tg;
              break;
            case "focusin":
              Q = "focus", G = vr;
              break;
            case "focusout":
              Q = "blur", G = vr;
              break;
            case "beforeblur":
            case "afterblur":
              G = vr;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              G = dm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              G = Ip;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              G = sg;
              break;
            case Lm:
            case _m:
            case Ym:
              G = Fp;
              break;
            case Hm:
              G = ug;
              break;
            case "scroll":
            case "scrollend":
              G = Up;
              break;
            case "wheel":
              G = cg;
              break;
            case "copy":
            case "cut":
            case "paste":
              G = Xp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              G = gm;
              break;
            case "submit":
              G = ng;
              break;
            case "toggle":
            case "beforetoggle":
              G = mg;
          }
          var ae = (t & 4) !== 0, xe = !ae && (e === "scroll" || e === "scrollend"), z = ae ? j !== null ? j + "Capture" : null : j;
          ae = [];
          for (var M = J, O; M !== null; ) {
            var N = M;
            if (O = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || O === null || z === null || (N = Fl(M, z), N != null && ae.push(
              Rs(M, N, O)
            )), xe) break;
            M = M.return;
          }
          0 < ae.length && (j = new G(
            j,
            Q,
            null,
            i,
            L
          ), U.push({ event: j, listeners: ae }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (G = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", G && i !== pr && (Q = i.relatedTarget || i.fromElement) && (nn(Q) || Q[Bn]))
            break e;
          (j || G) && (Q = L.window === L ? L : (G = L.ownerDocument) ? G.defaultView || G.parentWindow : window, j ? (G = i.relatedTarget || i.toElement, j = J, G = G ? nn(G) : null, G !== null && (xe = f(G), ae = G.tag, G !== xe || ae !== 5 && ae !== 27 && ae !== 6) && (G = null)) : (j = null, G = J), j !== G && (ae = dm, N = "onMouseLeave", z = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (ae = gm, N = "onPointerLeave", z = "onPointerEnter", M = "pointer"), xe = j == null ? Q : Al(j), O = G == null ? Q : Al(G), Q = new ae(
            N,
            M + "leave",
            j,
            i,
            L
          ), Q.target = xe, Q.relatedTarget = O, N = null, nn(L) === J && (ae = new ae(
            z,
            M + "enter",
            G,
            i,
            L
          ), ae.target = O, ae.relatedTarget = xe, N = ae), xe = N, ae = j && G ? K(
            j,
            G,
            xy
          ) : null, j !== null && m1(
            U,
            Q,
            j,
            ae,
            !1
          ), G !== null && xe !== null && m1(
            U,
            xe,
            G,
            ae,
            !0
          )));
        }
        e: {
          if (j = J ? Al(J) : window, G = j.nodeName && j.nodeName.toLowerCase(), G === "select" || G === "input" && j.type === "file")
            var te = Em;
          else if (vm(j))
            if (Rm)
              te = vg;
            else {
              te = Tg;
              var Ee = bg;
            }
          else
            G = j.nodeName, !G || G.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? J && dr(J.elementType) && (te = Em) : te = Sg;
          if (te && (te = te(e, J))) {
            wm(
              U,
              te,
              i,
              L
            );
            break e;
          }
          Ee && Ee(e, j, J);
        }
        switch (Ee = J ? Al(J) : window, e) {
          case "focusin":
            (vm(Ee) || Ee.contentEditable === "true") && (Xn = Ee, Cr = J, es = null);
            break;
          case "focusout":
            es = Cr = Xn = null;
            break;
          case "mousedown":
            zr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            zr = !1, Zm(U, i, L);
            break;
          case "selectionchange":
            if (Eg) break;
          case "keydown":
          case "keyup":
            Zm(U, i, L);
        }
        var oe;
        if (Er)
          e: {
            switch (e) {
              case "compositionstart":
                var fe = "onCompositionStart";
                break e;
              case "compositionend":
                fe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                fe = "onCompositionUpdate";
                break e;
            }
            fe = void 0;
          }
        else
          Pn ? Tm(e, i) && (fe = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (fe = "onCompositionStart");
        fe && (ym && i.locale !== "ko" && (Pn || fe !== "onCompositionStart" ? fe === "onCompositionEnd" && Pn && (oe = mm()) : (ba = L, br = "value" in ba ? ba.value : ba.textContent, Pn = !0)), Ee = bu(J, fe), 0 < Ee.length && (fe = new pm(
          fe,
          e,
          null,
          i,
          L
        ), U.push({ event: fe, listeners: Ee }), oe ? fe.data = oe : (oe = Sm(i), oe !== null && (fe.data = oe)))), (oe = dg ? pg(e, i) : gg(e, i)) && (fe = bu(J, "onBeforeInput"), 0 < fe.length && (Ee = new pm(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          L
        ), U.push({
          event: Ee,
          listeners: fe
        }), Ee.data = oe)), dy(
          U,
          e,
          J,
          i,
          L
        );
      }
      c1(U, t);
    });
  }
  function Rs(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function bu(e, t) {
    for (var i = t + "Capture", a = []; e !== null; ) {
      var l = e, u = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || u === null || (l = Fl(e, i), l != null && a.unshift(
        Rs(e, l, u)
      ), l = Fl(e, t), l != null && a.push(
        Rs(e, l, u)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function xy(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function m1(e, t, i, a, l) {
    for (var u = t._reactName, h = []; i !== null && i !== a; ) {
      var x = i, w = x.alternate, J = x.stateNode;
      if (x = x.tag, w !== null && w === a) break;
      x !== 5 && x !== 26 && x !== 27 || J === null || (w = J, l ? (J = Fl(i, u), J != null && h.unshift(
        Rs(i, J, w)
      )) : l || (J = Fl(i, u), J != null && h.push(
        Rs(i, J, w)
      ))), i = i.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var by = /\r\n?/g, Ty = /\u0000|\uFFFD/g;
  function h1(e) {
    return (typeof e == "string" ? e : "" + e).replace(by, `
`).replace(Ty, "");
  }
  function d1(e, t) {
    return t = h1(t), h1(e) === t;
  }
  function Ge(e, t, i, a, l, u) {
    switch (i) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Kn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Kn(e, "" + a);
        else return;
        break;
      case "className":
        fo(e, "class", a);
        break;
      case "tabIndex":
        fo(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fo(e, i, a);
        break;
      case "style":
        rm(e, a, u);
        return;
      case "data":
        if (t !== "object") {
          fo(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || i !== "href")) {
          e.removeAttribute(i);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(i);
          break;
        }
        a = mo(a), e.setAttribute(i, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (i === "formAction" ? (t !== "input" && Ge(e, t, "name", l.name, l, null), Ge(
            e,
            t,
            "formEncType",
            l.formEncType,
            l,
            null
          ), Ge(
            e,
            t,
            "formMethod",
            l.formMethod,
            l,
            null
          ), Ge(
            e,
            t,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (Ge(e, t, "encType", l.encType, l, null), Ge(e, t, "method", l.method, l, null), Ge(e, t, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(i);
          break;
        }
        a = mo(a), e.setAttribute(i, a);
        break;
      case "onClick":
        a != null && (e.onclick = _i);
        return;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (i = a.__html, i != null) {
            if (l.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        i = mo(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          i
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(i, a) : e.removeAttribute(i);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(i, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(i, a) : e.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(i, a) : e.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(i) : e.setAttribute(i, a);
        break;
      case "popover":
        ve("beforetoggle", e), ve("toggle", e), co(e, "popover", a);
        break;
      case "xlinkActuate":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        qi(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        qi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        qi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        qi(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        co(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = Bp.get(i) || i, co(e, i, a);
        else return;
    }
    Ce = !0;
  }
  function hf(e, t, i, a, l, u) {
    switch (i) {
      case "style":
        rm(e, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (i = a.__html, i != null) {
            if (l.children != null) throw Error(o(60));
            (u != null ? u.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Kn(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Kn(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = _i);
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
        if (!$0.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (l = i.endsWith("Capture"), u = i.slice(2, l ? i.length - 7 : void 0), t = e[Ht] || null, t = t != null ? t[i] : null, typeof t == "function" && e.removeEventListener(u, t, l), typeof a == "function")) {
              typeof t != "function" && t !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(u, a, l);
              break e;
            }
            Ce = !0, i in e ? e[i] = a : a === !0 ? e.setAttribute(i, "") : co(e, i, a);
          }
        return;
    }
    Ce = !0;
  }
  function Mt(e, t, i) {
    switch (t) {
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
        ve("error", e), ve("load", e);
        var a = !1, l = !1, u;
        for (u in i)
          if (i.hasOwnProperty(u)) {
            var h = i[u];
            if (h != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  Ge(e, t, u, h, i, null);
              }
          }
        l && Ge(e, t, "srcSet", i.srcSet, i, null), a && Ge(e, t, "src", i.src, i, null);
        return;
      case "input":
        ve("invalid", e);
        var x = u = h = l = null, w = null, J = null;
        for (a in i)
          if (i.hasOwnProperty(a)) {
            var L = i[a];
            if (L != null)
              switch (a) {
                case "name":
                  l = L;
                  break;
                case "type":
                  h = L;
                  break;
                case "checked":
                  w = L;
                  break;
                case "defaultChecked":
                  J = L;
                  break;
                case "value":
                  u = L;
                  break;
                case "defaultValue":
                  x = L;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (L != null)
                    throw Error(o(137, t));
                  break;
                default:
                  Ge(e, t, a, L, i, null);
              }
          }
        lm(
          e,
          u,
          x,
          w,
          J,
          h,
          l,
          !1
        );
        return;
      case "select":
        ve("invalid", e), a = h = u = null;
        for (l in i)
          if (i.hasOwnProperty(l) && (x = i[l], x != null))
            switch (l) {
              case "value":
                u = x;
                break;
              case "defaultValue":
                h = x;
                break;
              case "multiple":
                a = x;
              default:
                Ge(e, t, l, x, i, null);
            }
        t = u, i = h, e.multiple = !!a, t != null ? In(e, !!a, t, !1) : i != null && In(e, !!a, i, !0);
        return;
      case "textarea":
        ve("invalid", e), u = l = a = null;
        for (h in i)
          if (i.hasOwnProperty(h) && (x = i[h], x != null))
            switch (h) {
              case "value":
                a = x;
                break;
              case "defaultValue":
                l = x;
                break;
              case "children":
                u = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(o(91));
                break;
              default:
                Ge(e, t, h, x, i, null);
            }
        om(e, a, l, u);
        return;
      case "option":
        for (w in i)
          if (i.hasOwnProperty(w) && (a = i[w], a != null))
            switch (w) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ge(e, t, w, a, i, null);
            }
        return;
      case "dialog":
        ve("beforetoggle", e), ve("toggle", e), ve("cancel", e), ve("close", e);
        break;
      case "iframe":
      case "object":
        ve("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Es.length; a++)
          ve(Es[a], e);
        break;
      case "image":
        ve("error", e), ve("load", e);
        break;
      case "details":
        ve("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ve("error", e), ve("load", e);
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
        for (J in i)
          if (i.hasOwnProperty(J) && (a = i[J], a != null))
            switch (J) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                Ge(e, t, J, a, i, null);
            }
        return;
      default:
        if (dr(t)) {
          for (L in i)
            i.hasOwnProperty(L) && (a = i[L], a !== void 0 && hf(
              e,
              t,
              L,
              a,
              i,
              void 0
            ));
          return;
        }
    }
    for (x in i)
      i.hasOwnProperty(x) && (a = i[x], a != null && Ge(e, t, x, a, i, null));
  }
  var Sy = {};
  function vy(e, t, i, a) {
    switch (t) {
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
        var l = null, u = null, h = null, x = null, w = null, J = null, L = null;
        for (G in i) {
          var U = i[G];
          if (i.hasOwnProperty(G) && U != null)
            switch (G) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                w = U;
              default:
                a.hasOwnProperty(G) || Ge(e, t, G, null, a, U);
            }
        }
        for (var j in a) {
          var G = a[j];
          if (U = i[j], a.hasOwnProperty(j) && (G != null || U != null))
            switch (j) {
              case "type":
                G !== U && (Ce = !0), u = G;
                break;
              case "name":
                G !== U && (Ce = !0), l = G;
                break;
              case "checked":
                G !== U && (Ce = !0), J = G;
                break;
              case "defaultChecked":
                G !== U && (Ce = !0), L = G;
                break;
              case "value":
                G !== U && (Ce = !0), h = G;
                break;
              case "defaultValue":
                G !== U && (Ce = !0), x = G;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (G != null)
                  throw Error(o(137, t));
                break;
              default:
                G !== U && Ge(
                  e,
                  t,
                  j,
                  G,
                  a,
                  U
                );
            }
        }
        mr(
          e,
          h,
          x,
          w,
          J,
          L,
          u,
          l
        );
        return;
      case "select":
        G = h = x = j = null;
        for (u in i)
          if (w = i[u], i.hasOwnProperty(u) && w != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                G = w;
              default:
                a.hasOwnProperty(u) || Ge(
                  e,
                  t,
                  u,
                  null,
                  a,
                  w
                );
            }
        for (l in a)
          if (u = a[l], w = i[l], a.hasOwnProperty(l) && (u != null || w != null))
            switch (l) {
              case "value":
                u !== w && (Ce = !0), j = u;
                break;
              case "defaultValue":
                u !== w && (Ce = !0), x = u;
                break;
              case "multiple":
                u !== w && (Ce = !0), h = u;
              default:
                u !== w && Ge(
                  e,
                  t,
                  l,
                  u,
                  a,
                  w
                );
            }
        t = x, i = h, a = G, j != null ? In(e, !!i, j, !1) : !!a != !!i && (t != null ? In(e, !!i, t, !0) : In(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        G = j = null;
        for (x in i)
          if (l = i[x], i.hasOwnProperty(x) && l != null && !a.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ge(e, t, x, null, a, l);
            }
        for (h in a)
          if (l = a[h], u = i[h], a.hasOwnProperty(h) && (l != null || u != null))
            switch (h) {
              case "value":
                l !== u && (Ce = !0), j = l;
                break;
              case "defaultValue":
                l !== u && (Ce = !0), G = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(o(91));
                break;
              default:
                l !== u && Ge(e, t, h, l, a, u);
            }
        sm(e, j, G);
        return;
      case "option":
        for (var Q in i)
          if (j = i[Q], i.hasOwnProperty(Q) && j != null && !a.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ge(
                  e,
                  t,
                  Q,
                  null,
                  a,
                  j
                );
            }
        for (w in a)
          if (j = a[w], G = i[w], a.hasOwnProperty(w) && j !== G && (j != null || G != null))
            switch (w) {
              case "selected":
                j !== G && (Ce = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Ge(
                  e,
                  t,
                  w,
                  j,
                  a,
                  G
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
        for (var ae in i)
          j = i[ae], i.hasOwnProperty(ae) && j != null && !a.hasOwnProperty(ae) && Ge(e, t, ae, null, a, j);
        for (J in a)
          if (j = a[J], G = i[J], a.hasOwnProperty(J) && j !== G && (j != null || G != null))
            switch (J) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(o(137, t));
                break;
              default:
                Ge(
                  e,
                  t,
                  J,
                  j,
                  a,
                  G
                );
            }
        return;
      default:
        if (dr(t)) {
          for (var xe in i)
            j = i[xe], i.hasOwnProperty(xe) && j !== void 0 && !a.hasOwnProperty(xe) && hf(
              e,
              t,
              xe,
              void 0,
              a,
              j
            );
          for (L in a)
            j = a[L], G = i[L], !a.hasOwnProperty(L) || j === G || j === void 0 && G === void 0 || hf(
              e,
              t,
              L,
              j,
              a,
              G
            );
          return;
        }
    }
    for (var z in i)
      j = i[z], i.hasOwnProperty(z) && j != null && !a.hasOwnProperty(z) && Ge(e, t, z, null, a, j);
    for (U in a)
      j = a[U], G = i[U], !a.hasOwnProperty(U) || j === G || j == null && G == null || Ge(e, t, U, j, a, G);
  }
  function p1(e) {
    switch (e) {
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
  function wy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), a = 0; a < i.length; a++) {
        var l = i[a], u = l.transferSize, h = l.initiatorType, x = l.duration;
        if (u && x && p1(h)) {
          for (h = 0, x = l.responseEnd, a += 1; a < i.length; a++) {
            var w = i[a], J = w.startTime;
            if (J > x) break;
            var L = w.transferSize, U = w.initiatorType;
            L && p1(U) && (w = w.responseEnd, h += L * (w < x ? 1 : (x - J) / (w - J)));
          }
          if (--a, t += 8 * (u + h) / (l.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var df = null, pf = null;
  function Ms(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function g1(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function y1(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function x1(e, t, i, a) {
    return i = Ms(
      i
    ).createElement(e), i[St] = a, i[Ht] = t, Mt(i, e, t), pt(i), i;
  }
  function gf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var yf = null;
  function Ey() {
    var e = window.event;
    return e && e.type === "popstate" ? e === yf ? !1 : (yf = e, !0) : (yf = null, !1);
  }
  var xf = typeof setTimeout == "function" ? setTimeout : void 0, Ry = typeof clearTimeout == "function" ? clearTimeout : void 0, b1 = typeof Promise == "function" ? Promise : void 0, T1 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : xf, My = typeof queueMicrotask == "function" ? queueMicrotask : typeof b1 < "u" ? function(e) {
    return b1.resolve(null).then(e).catch(ky);
  } : xf;
  function ky(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ba(e) {
    return e === "head";
  }
  function S1(e, t) {
    var i = t, a = 0;
    do {
      var l = i.nextSibling;
      if (e.removeChild(i), l && l.nodeType === 8)
        if (i = l.data, i === "/$" || i === "/&") {
          if (a === 0) {
            e.removeChild(l), kl(t);
            return;
          }
          a--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          a++;
        else if (i === "html")
          Mf(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, Mf(i);
          for (var u = i.firstChild; u; ) {
            var h = u.nextSibling, x = u.nodeName;
            u[Kl] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && u.rel.toLowerCase() === "stylesheet" || i.removeChild(u), u = h;
          }
        } else
          i === "body" && Mf(e.ownerDocument.body);
      i = l;
    } while (i);
    kl(t);
  }
  function v1(e, t) {
    var i = e;
    e = 0;
    do {
      var a = i.nextSibling;
      if (i.nodeType === 1 ? t ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (t ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), a && a.nodeType === 8)
        if (i = a.data, i === "/$") {
          if (e === 0) break;
          e--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || e++;
      i = a;
    } while (i);
  }
  function w1(e, t, i) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, i != null && (e.style.viewTransitionClass = i), i = getComputedStyle(e), i.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var l = a = 0; l < t.length; l++) {
          var u = t[l];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + i.paddingTop, e.marginBottom = "-" + i.paddingBottom);
    }
  }
  function E1(e, t) {
    e = e.style, t = t.style;
    var i = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (i = t.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = t.margin, i != null ? e.margin = i : (i = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function jy(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function bf(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return jy(t, i, e);
  }
  function Cy(e) {
    return e.documentElement.clientHeight;
  }
  function zy(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function Jy(e, t, i, a, l, u, h, x, w) {
    var J = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var L = J.startViewTransition({
        update: function() {
          var j = J.defaultView, G = j.navigation && j.navigation.transition, Q = J.fonts.status;
          a();
          var ae = [];
          if (Q === "loaded" && (Cy(J), J.fonts.status === "loading" && ae.push(J.fonts.ready)), Q = ae.length, e !== null)
            for (var xe = e.suspenseyImages, z = 0, M = 0; M < xe.length; M++) {
              var O = xe[M];
              if (!O.complete) {
                var N = O.getBoundingClientRect();
                if (0 < N.bottom && 0 < N.right && N.top < j.innerHeight && N.left < j.innerWidth) {
                  if (z += A1(O), z > vu) {
                    ae.length = Q;
                    break;
                  }
                  O = new Promise(
                    zy.bind(O)
                  ), ae.push(O);
                }
              }
            }
          if (0 < ae.length)
            return j = Promise.race([
              Promise.all(ae),
              new Promise(function(te) {
                return setTimeout(te, 500);
              })
            ]).then(l, l), (G ? Promise.allSettled([G.finished, j]) : j).then(u, u);
          if (l(), G)
            return G.finished.then(
              u,
              u
            );
          u();
        },
        types: i
      });
      J.__reactViewTransition = L;
      var U = [];
      return L.ready.then(
        function() {
          for (var j = J.documentElement.getAnimations({
            subtree: !0
          }), G = 0; G < j.length; G++) {
            var Q = j[G], ae = Q.effect, xe = ae.pseudoElement;
            if (xe != null && xe.startsWith("::view-transition")) {
              U.push(Q), Q = ae.getKeyframes();
              for (var z = xe = void 0, M = !0, O = 0; O < Q.length; O++) {
                var N = Q[O], te = N.width;
                if (xe === void 0) xe = te;
                else if (xe !== te) {
                  M = !1;
                  break;
                }
                if (te = N.height, z === void 0) z = te;
                else if (z !== te) {
                  M = !1;
                  break;
                }
                delete N.width, delete N.height, N.transform === "none" && delete N.transform;
              }
              M && xe !== void 0 && z !== void 0 && (ae.setKeyframes(Q), M = getComputedStyle(
                ae.target,
                ae.pseudoElement
              ), M.width !== xe || M.height !== z) && (M = Q[0], M.width = xe, M.height = z, M = Q[Q.length - 1], M.width = xe, M.height = z, ae.setKeyframes(Q));
            }
          }
          h();
        },
        function(j) {
          J.__reactViewTransition === L && (J.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && w(j);
          } finally {
            a(), l(), h();
          }
        }
      ), L.finished.finally(function() {
        for (var j = 0; j < U.length; j++)
          U[j].cancel();
        J.__reactViewTransition === L && (J.__reactViewTransition = null), x();
      }), L;
    } catch {
      return a(), l(), h(), null;
    }
  }
  function Rn(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Rn.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : _({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Rn.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, i = e.getAnimations({ subtree: !0 }), a = [], l = 0; l < i.length; l++) {
      var u = i[l].effect;
      u !== null && u.target === e && u.pseudoElement === t && a.push(i[l]);
    }
    return a;
  }, Rn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function R1(e) {
    return {
      name: e,
      group: new Rn("group", e),
      imagePair: new Rn("image-pair", e),
      old: new Rn("old", e),
      new: new Rn("new", e)
    };
  }
  function si(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  si.prototype.addEventListener = function(e, t, i) {
    var a = null, l = null;
    if (!(i != null && typeof i != "boolean" && (a = i.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (k1(u, e, t, i) === -1) {
        var h = this, x = t;
        i != null && typeof i != "boolean" && i.once === !0 && (x = function(w) {
          h.removeEventListener(
            e,
            t,
            i
          ), typeof t == "function" ? t.call(this, w) : t.handleEvent(w);
        }), a !== null && (l = h.removeEventListener.bind(
          h,
          e,
          t,
          i
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = Sl(i), u.push({
          type: e,
          listener: t,
          optionsOrUseCapture: i,
          attachedListener: x,
          cleanup: l
        }), b(
          this._fragmentFiber.child,
          !1,
          Oy,
          e,
          x,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Oy(e, t, i, a) {
    return k(e).addEventListener(
      t,
      i,
      a
    ), !1;
  }
  si.prototype.removeEventListener = function(e, t, i) {
    var a = this._eventListeners;
    if (a !== null && (t = k1(
      a,
      e,
      t,
      i
    ), t !== -1)) {
      var l = a[t];
      i = l.attachedListener;
      var u = l.cleanup;
      l = Sl(l.optionsOrUseCapture), b(
        this._fragmentFiber.child,
        !1,
        Zy,
        e,
        i,
        l
      ), a.splice(t, 1), u !== null && u();
    }
  };
  function Zy(e, t, i, a) {
    return k(e).removeEventListener(
      t,
      i,
      a
    ), !1;
  }
  function Sl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function M1(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function k1(e, t, i, a) {
    if (e.length === 0) return -1;
    a = M1(a);
    for (var l = 0; l < e.length; l++) {
      var u = e[l];
      if (u.type === t && u.listener === i && M1(u.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  si.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = k(t);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (i)
        for (var l = 0; l < i.length; l++) {
          var u = i[l];
          a.addEventListener(
            u.type,
            u.attachedListener,
            Sl(u.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), i)
        for (l = 0; l < i.length; l++)
          u = i[l], a.removeEventListener(
            u.type,
            u.attachedListener,
            Sl(u.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, si.prototype.focus = function(e) {
    b(
      this._fragmentFiber.child,
      !0,
      j1,
      e,
      void 0,
      void 0
    );
  };
  function j1(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), Ay(e, t));
  }
  si.prototype.focusLast = function(e) {
    var t = [];
    b(
      this._fragmentFiber.child,
      !0,
      Tf,
      t,
      void 0,
      void 0
    );
    for (var i = t.length - 1; 0 <= i && !j1(t[i], e); i--) ;
  };
  function Tf(e, t) {
    return t.push(e), !1;
  }
  si.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = k(e), e = Ms(e).activeElement, e !== null && b(
      this._fragmentFiber.child,
      !1,
      Gy,
      e,
      void 0,
      void 0
    ));
  };
  function Gy(e, t) {
    return e.tag === 6 ? !1 : (e = k(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  si.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), b(
      this._fragmentFiber.child,
      !1,
      Ly,
      e,
      void 0,
      void 0
    );
  };
  function Ly(e, t) {
    return e.tag === 6 || (e = k(e), t.observe(e)), !1;
  }
  si.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), b(
        this._fragmentFiber.child,
        !1,
        _y,
        e,
        void 0,
        void 0
      );
      for (var i = t = 0; i < Zi.length; i++) {
        var a = Zi[i];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Zi[t++] = a;
      }
      Zi.length = t;
    }
  };
  function _y(e, t) {
    return e.tag === 6 || (e = k(e), t.unobserve(e)), !1;
  }
  var Zi = [], Sf = !1;
  function Yy(e, t, i) {
    Zi.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), Sf || (Sf = !0, Fy(function() {
      Sf = !1;
      var a = Zi;
      Zi = [];
      for (var l = 0; l < a.length; l++) {
        var u = a[l];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  si.prototype.getClientRects = function() {
    var e = [];
    return b(
      this._fragmentFiber.child,
      !1,
      Hy,
      e,
      void 0,
      void 0
    ), e;
  };
  function Hy(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = k(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  si.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : k(t).getRootNode(e);
  }, si.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    b(
      this._fragmentFiber.child,
      !1,
      Tf,
      i,
      void 0,
      void 0
    );
    var a = k(t);
    if (i.length === 0) {
      if (i = a, R(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (i = t);
      }
      t = this._fragmentFiber;
      var l = a = i.compareDocumentPosition(e);
      return i === e ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = C(t)[1], i === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (e = k(i).compareDocumentPosition(
        e
      ), l = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = k(i[0]), l = k(i[i.length - 1]);
    var u = R(this._fragmentFiber) ? t.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var h = t.compareDocumentPosition(e), x = l.compareDocumentPosition(e), w = h & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = a && u && h & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || u && l === e || w || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !u && l === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : h, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || By(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function By(e, t, i, a, l) {
    var u = nn(l);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (i = !!u)
        e: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === t || u.alternate === t)) {
              i = !0;
              break e;
            }
            u = u.return;
          }
          i = !1;
        }
      return i;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = l.ownerDocument, l === u || l === u.documentElement || l === u.body;
      e: {
        for (u = t, t = S(t); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== t && u.alternate !== t)) {
            u = !0;
            break e;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!u) && !(t = u === i) && (t = K(
      i,
      u,
      Z
    ), t === null ? t = !1 : (b(
      t,
      !0,
      I,
      u,
      i
    ), u = H, H = null, t = u !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!u) && !(t = u === a) && (t = K(
      a,
      u,
      Z
    ), t === null ? t = !1 : (b(
      t,
      !0,
      D,
      u,
      a
    ), u = H, Y = H = null, t = u !== null)), t) : !1;
  }
  function C1(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  si.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    b(
      this._fragmentFiber.child,
      !1,
      Tf,
      t,
      void 0,
      void 0
    );
    var i = e !== !1;
    if (t.length === 0) {
      var a = C(
        this._fragmentFiber
      );
      if (a = i ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = k(a), C1(e, i);
        return;
      }
      if (a = k(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          i = "host" in a ? a.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = i ? t.length - 1 : 0; a !== (i ? -1 : t.length); ) {
      var l = t[a];
      l.tag === 6 ? (l = k(l), C1(l, i)) : k(l).scrollIntoView(e), a += i ? -1 : 1;
    }
  };
  function Ny(e, t) {
    return e = k(e), z1(e, t), !1;
  }
  function z1(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function J1(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var l = i[a];
        e.addEventListener(
          l.type,
          l.attachedListener,
          Sl(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(u) {
      for (var h = 0, x = 0; x < Zi.length; x++) {
        var w = Zi[x];
        (w.fragmentInstance !== t || w.observer !== u || w.instance !== e) && (Zi[h++] = w);
      }
      Zi.length = h, u.observe(e);
    }), z1(e, t));
  }
  function Uy(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var a = 0; a < i.length; a++) {
        var l = i[a];
        e.removeEventListener(
          l.type,
          l.attachedListener,
          Sl(l.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(u) {
      typeof u.rootMargin == "string" ? Yy(
        t,
        u,
        e
      ) : u.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function vf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var i = t;
      switch (t = t.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          vf(i), ro(i);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (i.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(i);
    }
  }
  function Dy(e, t, i, a) {
    for (; e.nodeType === 1; ) {
      var l = i;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[Kl])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (u = e.getAttribute("rel"), u === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (u !== l.rel || e.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || e.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (u = e.getAttribute("src"), (u !== (l.src == null ? null : l.src) || e.getAttribute("type") !== (l.type == null ? null : l.type) || e.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && u && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var u = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && e.getAttribute("name") === u)
          return e;
      } else return e;
      if (e = Si(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Iy(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = Si(e.nextSibling), e === null)) return null;
    return e;
  }
  function O1(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Si(e.nextSibling), e === null)) return null;
    return e;
  }
  function wf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Ef(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Ky(e, t) {
    var i = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || i.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), i.removeEventListener("DOMContentLoaded", a);
      };
      i.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Si(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Rf = null;
  function Z1(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "/$" || i === "/&") {
          if (t === 0)
            return Si(e.nextSibling);
          t--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function G1(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&") {
          if (t === 0) return e;
          t--;
        } else i !== "/$" && i !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Ay(e, t) {
    function i() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", i, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", i, !0);
    }
    return a;
  }
  function Fy(e) {
    T1(function() {
      T1(function(t) {
        return e(t);
      });
    });
  }
  function L1(e, t, i) {
    switch (t = Ms(i), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function _1(e, t, i) {
    for (var a in i) {
      var l = i[a];
      i.hasOwnProperty(a) && l != null && Ge(e, t, a, null, Sy, l);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === _i && (e.onclick = null), ro(e);
  }
  function Mf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ro(e);
  }
  var vi = /* @__PURE__ */ new Map(), Y1 = /* @__PURE__ */ new Set();
  function ks(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var fa = ie.d;
  ie.d = {
    f: Py,
    r: Xy,
    D: Vy,
    C: Wy,
    L: Qy,
    m: qy,
    X: e5,
    S: $y,
    M: t5
  };
  function Py() {
    var e = fa.f(), t = hu();
    return e || t;
  }
  function Xy(e) {
    var t = Nn(e);
    t !== null && t.tag === 5 && t.type === "form" ? Bh(t) : fa.r(e);
  }
  var vl = typeof document > "u" ? null : document;
  function H1(e, t, i) {
    var a = vl;
    if (a && typeof t == "string" && t) {
      var l = di(t);
      l = 'link[rel="' + e + '"][href="' + l + '"]', typeof i == "string" && (l += '[crossorigin="' + i + '"]'), Y1.has(l) || (Y1.add(l), e = { rel: e, crossOrigin: i, href: t }, a.querySelector(l) === null && (t = a.createElement("link"), Mt(t, "link", e), pt(t), a.head.appendChild(t)));
    }
  }
  function Vy(e) {
    fa.D(e), H1("dns-prefetch", e, null);
  }
  function Wy(e, t) {
    fa.C(e, t), H1("preconnect", e, t);
  }
  function Qy(e, t, i) {
    fa.L(e, t, i);
    var a = vl;
    if (a && e && t) {
      var l = 'link[rel="preload"][as="' + di(t) + '"]';
      t === "image" && i && i.imageSrcSet ? (l += '[imagesrcset="' + di(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (l += '[imagesizes="' + di(
        i.imageSizes
      ) + '"]')) : l += '[href="' + di(e) + '"]';
      var u = l;
      switch (t) {
        case "style":
          u = wl(e);
          break;
        case "script":
          u = El(e);
      }
      if (!(vi.has(u) || (e = _(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), vi.set(u, e), a.querySelector(l) !== null || t === "style" && a.querySelector(js(u)) || t === "script" && a.querySelector(Cs(u))))) {
        var h = a.createElement("link");
        Mt(h, "link", e), t === "style" && (h[uo] = !0, h.onload = h.onerror = function() {
          Q0(h);
        }), pt(h), a.head.appendChild(h);
      }
    }
  }
  function qy(e, t) {
    fa.m(e, t);
    var i = vl;
    if (i && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", l = 'link[rel="modulepreload"][as="' + di(a) + '"][href="' + di(e) + '"]', u = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = El(e);
      }
      if (!vi.has(u) && (e = _({ rel: "modulepreload", href: e }, t), vi.set(u, e), i.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(Cs(u)))
              return;
        }
        a = i.createElement("link"), Mt(a, "link", e), pt(a), i.head.appendChild(a);
      }
    }
  }
  function $y(e, t, i) {
    fa.S(e, t, i);
    var a = vl;
    if (a && e) {
      var l = Un(a).hoistableStyles, u = wl(e);
      t = t || "default";
      var h = l.get(u);
      if (!h) {
        var x = { loading: 0, preload: null };
        if (h = a.querySelector(
          js(u)
        ))
          x.loading = 5;
        else {
          e = _(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = vi.get(u)) && kf(e, i);
          var w = h = a.createElement("link");
          pt(w), Mt(w, "link", e), w._p = new Promise(function(J, L) {
            w.onload = J, w.onerror = L;
          }), w.addEventListener("load", function() {
            x.loading |= 1;
          }), w.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, Tu(h, t, a);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: x
        }, l.set(u, h);
      }
    }
  }
  function e5(e, t) {
    fa.X(e, t);
    var i = vl;
    if (i && e) {
      var a = Un(i).hoistableScripts, l = El(e), u = a.get(l);
      u || (u = i.querySelector(Cs(l)), u || (e = _({ src: e, async: !0 }, t), (t = vi.get(l)) && jf(e, t), u = i.createElement("script"), pt(u), Mt(u, "link", e), i.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function t5(e, t) {
    fa.M(e, t);
    var i = vl;
    if (i && e) {
      var a = Un(i).hoistableScripts, l = El(e), u = a.get(l);
      u || (u = i.querySelector(Cs(l)), u || (e = _({ src: e, async: !0, type: "module" }, t), (t = vi.get(l)) && jf(e, t), u = i.createElement("script"), pt(u), Mt(u, "link", e), i.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(l, u));
    }
  }
  function B1(e, t, i, a) {
    var l = (l = ga.current) ? ks(l) : null;
    if (!l) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = wl(i.href), t = Un(
          l
        ).hoistableStyles, a = t.get(i), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          e = wl(i.href);
          var u = Un(
            l
          ).hoistableStyles, h = u.get(e);
          if (h || (l = l.ownerDocument || l, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(e, h), (u = l.querySelector(
            js(e)
          )) ? u._p || (h.instance = u, h.state.loading = 5) : (u = vi.get(e), u || (u = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, vi.set(e, u)), i5(
            l,
            e,
            u,
            h.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return h;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = i.async, i = i.src, typeof i == "string" && t && typeof t != "function" && typeof t != "symbol" ? (i = El(i), t = Un(
          l
        ).hoistableScripts, a = t.get(i), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function wl(e) {
    return 'href="' + di(e) + '"';
  }
  function js(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function N1(e) {
    return _({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function i5(e, t, i, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[uo] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[uo] = !0, t.onload = t.onerror = Q0.bind(null, t), Mt(t, "link", i), pt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function El(e) {
    return '[src="' + di(e) + '"]';
  }
  function Cs(e) {
    return "script[async]" + e;
  }
  function U1(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + di(i.href) + '"]'
          );
          if (a)
            return t.instance = a, pt(a), a;
          var l = _({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), pt(a), Mt(a, "style", l), Tu(a, i.precedence, e), t.instance = a;
        case "stylesheet":
          l = wl(i.href);
          var u = e.querySelector(
            js(l)
          );
          if (u)
            return t.state.loading |= 4, t.instance = u, pt(u), u;
          a = N1(i), (l = vi.get(l)) && kf(a, l), u = (e.ownerDocument || e).createElement("link"), pt(u);
          var h = u;
          return h._p = new Promise(function(x, w) {
            h.onload = x, h.onerror = w;
          }), Mt(u, "link", a), t.state.loading |= 4, Tu(u, i.precedence, e), t.instance = u;
        case "script":
          return u = El(i.src), (l = e.querySelector(
            Cs(u)
          )) ? (t.instance = l, pt(l), l) : (a = i, (l = vi.get(u)) && (a = _({}, i), jf(a, l)), e = e.ownerDocument || e, l = e.createElement("script"), pt(l), Mt(l, "link", a), e.head.appendChild(l), t.instance = l);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Tu(a, i.precedence, e));
    return t.instance;
  }
  function Tu(e, t, i) {
    for (var a = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, u = l, h = 0; h < a.length; h++) {
      var x = a[h];
      if (x.dataset.precedence === t) u = x;
      else if (u !== l) break;
    }
    u ? u.parentNode.insertBefore(e, u.nextSibling) : (t = i.nodeType === 9 ? i.head : i, t.insertBefore(e, t.firstChild));
  }
  function kf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function jf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Su = null;
  function D1(e, t, i) {
    if (Su === null) {
      var a = /* @__PURE__ */ new Map(), l = Su = /* @__PURE__ */ new Map();
      l.set(i, a);
    } else
      l = Su, a = l.get(i), a || (a = /* @__PURE__ */ new Map(), l.set(i, a));
    if (a.has(e)) return a;
    for (a.set(e, null), i = i.getElementsByTagName(e), l = 0; l < i.length; l++) {
      var u = i[l];
      if (!(u[Kl] || u[St] || e === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = u.getAttribute(t) || "";
        h = e + h;
        var x = a.get(h);
        x ? x.push(u) : a.set(h, [u]);
      }
    }
    return a;
  }
  function Cf(e, t, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function a5(e, t, i) {
    if (i === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function I1(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function K1(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function A1(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function F1(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += A1(t), e.suspenseyImages.push(t)), e = s5.bind(e), t.decode().then(e, e));
  }
  function n5(e, t, i, a) {
    if (i.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var l = wl(a.href), u = t.querySelector(
          js(l)
        );
        if (u) {
          t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = zs.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = u, pt(u);
          return;
        }
        u = t.ownerDocument || t, a = N1(a), (l = vi.get(l)) && kf(a, l), u = u.createElement("link"), pt(u);
        var h = u;
        h._p = new Promise(function(x, w) {
          h.onload = x, h.onerror = w;
        }), Mt(u, "link", a), i.instance = u;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = zs.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var vu = 0;
  function l5(e, t) {
    return e.stylesheets && e.count === 0 && Eu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var a = setTimeout(function() {
        if (e.stylesheets && Eu(e, e.stylesheets), e.unsuspend) {
          var u = e.unsuspend;
          e.unsuspend = null, u();
        }
      }, 6e4 + t);
      0 < e.imgBytes && vu === 0 && (vu = 62500 * wy());
      var l = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Eu(e, e.stylesheets), e.unsuspend)) {
            var u = e.unsuspend;
            e.unsuspend = null, u();
          }
        },
        (e.imgBytes > vu ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function P1(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Eu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function zs() {
    this.count--, P1(this);
  }
  function s5() {
    this.imgCount--, P1(this);
  }
  var wu = null;
  function Eu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, wu = /* @__PURE__ */ new Map(), t.forEach(o5, e), wu = null, zs.call(e));
  }
  function o5(e, t) {
    if (!(t.state.loading & 4)) {
      var i = wu.get(e);
      if (i) var a = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), wu.set(e, i);
        for (var l = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < l.length; u++) {
          var h = l[u];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (i.set(h.dataset.precedence, h), a = h);
        }
        a && i.set(null, a);
      }
      l = t.instance, h = l.getAttribute("data-precedence"), u = i.get(h) || a, u === a && i.set(null, l), i.set(h, l), this.count++, a = zs.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), u ? u.parentNode.insertBefore(l, u.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(l, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Rl = {
    $$typeof: re,
    Provider: null,
    Consumer: null,
    _currentValue: Ae,
    _currentValue2: Ae,
    _threadCount: 0
  };
  function u5(e, t, i, a, l, u, h, x, w) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ur(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ur(0), this.hiddenUpdates = ur(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = u, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = w, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function X1(e, t, i, a, l, u, h, x, w, J, L, U) {
    return e = new u5(
      e,
      t,
      i,
      h,
      w,
      J,
      L,
      U,
      x
    ), t = 1, u === !0 && (t |= 24), u = Bt(3, null, null, t), e.current = u, u.stateNode = e, t = Ir(), t.refCount++, e.pooledCache = t, t.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: i,
      cache: t
    }, Pr(u), e;
  }
  function V1(e) {
    return e ? (e = Qn, e) : Qn;
  }
  function W1(e, t, i, a, l, u) {
    l = V1(l), a.context === null ? a.context = l : a.pendingContext = l, a = ka(t), a.payload = { element: i }, u = u === void 0 ? null : u, u !== null && (a.callback = u), i = ja(e, a, t), i !== null && (It(i, e, t), os(i, e, t));
  }
  function Q1(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function zf(e, t) {
    Q1(e, t), (e = e.alternate) && Q1(e, t);
  }
  function q1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = un(e, 67108864);
      t !== null && It(t, e, 67108864), zf(e, 67108864);
    }
  }
  function $1(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = li();
      t = rr(t);
      var i = un(e, t);
      i !== null && It(i, e, t), zf(e, t);
    }
  }
  var Ml = !0;
  function r5(e, t, i, a) {
    var l = W.T;
    W.T = null;
    var u = ie.p;
    try {
      ie.p = 2, Jf(e, t, i, a);
    } finally {
      ie.p = u, W.T = l;
    }
  }
  function c5(e, t, i, a) {
    var l = W.T;
    W.T = null;
    var u = ie.p;
    try {
      ie.p = 8, Jf(e, t, i, a);
    } finally {
      ie.p = u, W.T = l;
    }
  }
  function Jf(e, t, i, a) {
    if (Ml) {
      var l = Of(a);
      if (l === null)
        mf(
          e,
          t,
          a,
          Ru,
          i
        ), t2(e, a);
      else if (m5(
        l,
        e,
        t,
        i,
        a
      ))
        a.stopPropagation();
      else if (t2(e, a), t & 4 && -1 < f5.indexOf(e)) {
        for (; l !== null; ) {
          var u = Nn(l);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var h = an(u.pendingLanes);
                  if (h !== 0) {
                    var x = u;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; h; ) {
                      var w = 1 << 31 - qt(h);
                      x.entanglements[1] |= w, h &= ~w;
                    }
                    Fi(u), (ze & 6) === 0 && (cu = Wt() + 500, ws(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = un(u, 2), x !== null && It(x, u, 2), hu(), zf(u, 2);
            }
          if (u = Of(a), u === null && mf(
            e,
            t,
            a,
            Ru,
            i
          ), u === l) break;
          l = u;
        }
        l !== null && a.stopPropagation();
      } else
        mf(
          e,
          t,
          a,
          null,
          i
        );
    }
  }
  function Of(e) {
    return e = gr(e), Zf(e);
  }
  var Ru = null;
  function Zf(e) {
    if (Ru = null, e = nn(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var i = t.tag;
        if (i === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (i === 31) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (i === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ru = e, null;
  }
  function e2(e) {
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
        switch (wp()) {
          case B0:
            return 2;
          case N0:
            return 8;
          case ao:
          case Ep:
            return 32;
          case U0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Gf = !1, Na = null, Ua = null, Da = null, Js = /* @__PURE__ */ new Map(), Os = /* @__PURE__ */ new Map(), Ia = [], f5 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function t2(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Na = null;
        break;
      case "dragenter":
      case "dragleave":
        Ua = null;
        break;
      case "mouseover":
      case "mouseout":
        Da = null;
        break;
      case "pointerover":
      case "pointerout":
        Js.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Os.delete(t.pointerId);
    }
  }
  function Zs(e, t, i, a, l, u) {
    return e === null || e.nativeEvent !== u ? (e = {
      blockedOn: t,
      domEventName: i,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [l]
    }, t !== null && (t = Nn(t), t !== null && q1(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function m5(e, t, i, a, l) {
    switch (t) {
      case "focusin":
        return Na = Zs(
          Na,
          e,
          t,
          i,
          a,
          l
        ), !0;
      case "dragenter":
        return Ua = Zs(
          Ua,
          e,
          t,
          i,
          a,
          l
        ), !0;
      case "mouseover":
        return Da = Zs(
          Da,
          e,
          t,
          i,
          a,
          l
        ), !0;
      case "pointerover":
        var u = l.pointerId;
        return Js.set(
          u,
          Zs(
            Js.get(u) || null,
            e,
            t,
            i,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return u = l.pointerId, Os.set(
          u,
          Zs(
            Os.get(u) || null,
            e,
            t,
            i,
            a,
            l
          )
        ), !0;
    }
    return !1;
  }
  function i2(e) {
    var t = nn(e.target);
    if (t !== null) {
      var i = f(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = m(i), t !== null) {
            e.blockedOn = t, X0(e.priority, function() {
              $1(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = d(i), t !== null) {
            e.blockedOn = t, X0(e.priority, function() {
              $1(i);
            });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Mu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = Of(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var a = new i.constructor(
          i.type,
          i
        );
        pr = a, i.target.dispatchEvent(a), pr = null;
      } else
        return t = Nn(i), t !== null && q1(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function a2(e, t, i) {
    Mu(e) && i.delete(t);
  }
  function h5() {
    Gf = !1, Na !== null && Mu(Na) && (Na = null), Ua !== null && Mu(Ua) && (Ua = null), Da !== null && Mu(Da) && (Da = null), Js.forEach(a2), Os.forEach(a2);
  }
  function ku(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Gf || (Gf = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      h5
    )));
  }
  var ju = null;
  function n2(e) {
    ju !== e && (ju = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        ju === e && (ju = null);
        for (var t = 0; t < e.length; t += 3) {
          var i = e[t], a = e[t + 1], l = e[t + 2];
          if (typeof a != "function") {
            if (Zf(a || i) === null)
              continue;
            break;
          }
          var u = Nn(i);
          u !== null && (e.splice(t, 3), t -= 3, dc(
            u,
            {
              pending: !0,
              data: l,
              method: i.method,
              action: a
            },
            a,
            l
          ));
        }
      }
    ));
  }
  function kl(e) {
    function t(w) {
      return ku(w, e);
    }
    Na !== null && ku(Na, e), Ua !== null && ku(Ua, e), Da !== null && ku(Da, e), Js.forEach(t), Os.forEach(t);
    for (var i = 0; i < Ia.length; i++) {
      var a = Ia[i];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Ia.length && (i = Ia[0], i.blockedOn === null); )
      i2(i), i.blockedOn === null && Ia.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (a = 0; a < i.length; a += 3) {
        var l = i[a], u = i[a + 1], h = l[Ht] || null;
        if (typeof u == "function")
          h || n2(i);
        else if (h) {
          var x = null;
          if (u && u.hasAttribute("formAction")) {
            if (l = u, h = u[Ht] || null)
              x = h.formAction;
            else if (Zf(l) !== null) continue;
          } else x = h.action;
          typeof x == "function" ? i[a + 1] = x : (i.splice(a, 3), a -= 3), n2(i);
        }
      }
  }
  function l2() {
    function e(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(h) {
            return l = h;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      l !== null && (l(), l = null), a || setTimeout(i, 20);
    }
    function i() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, l = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(i, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), l !== null && (l(), l = null);
      };
    }
  }
  function Lf(e) {
    this._internalRoot = e;
  }
  Cu.prototype.render = Lf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var i = t.current, a = li();
    W1(i, a, e, t, null, null);
  }, Cu.prototype.unmount = Lf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      W1(e.current, 2, null, e, null, null), hu(), t[Bn] = null;
    }
  };
  function Cu(e) {
    this._internalRoot = e;
  }
  Cu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = P0();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < Ia.length && t !== 0 && t < Ia[i].priority; i++) ;
      Ia.splice(i, 0, e), i === 0 && i2(e);
    }
  };
  var s2 = n.version;
  if (s2 !== "19.3.1")
    throw Error(
      o(
        527,
        s2,
        "19.3.1"
      )
    );
  ie.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = y(t), e = e !== null ? g(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var d5 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zu.isDisabled && zu.supportsFiber)
      try {
        Ul = zu.inject(
          d5
        ), Qt = zu;
      } catch {
      }
  }
  return Gs.createRoot = function(e, t) {
    if (!r(e)) throw Error(o(299));
    var i = !1, a = "", l = Vh, u = Wh, h = Qh;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (l = t.onUncaughtError), t.onCaughtError !== void 0 && (u = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = X1(
      e,
      1,
      !1,
      null,
      null,
      i,
      a,
      null,
      l,
      u,
      h,
      l2
    ), e[Bn] = t.current, ff(e), new Lf(t);
  }, Gs.hydrateRoot = function(e, t, i) {
    if (!r(e)) throw Error(o(299));
    var a = !1, l = "", u = Vh, h = Wh, x = Qh, w = null;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (l = i.identifierPrefix), i.onUncaughtError !== void 0 && (u = i.onUncaughtError), i.onCaughtError !== void 0 && (h = i.onCaughtError), i.onRecoverableError !== void 0 && (x = i.onRecoverableError), i.formState !== void 0 && (w = i.formState)), t = X1(
      e,
      1,
      !0,
      t,
      i ?? null,
      a,
      l,
      w,
      u,
      h,
      x,
      l2
    ), t.context = V1(null), i = t.current, a = li(), a = rr(a), l = ka(a), l.callback = null, ja(i, l, a), i = a, t.current.lanes = i, Il(t, i), Fi(t), e[Bn] = t.current, ff(e), new Cu(t);
  }, Gs.version = "19.3.1", Gs;
}
var d2;
function E5() {
  if (d2) return Yf.exports;
  d2 = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (n) {
        console.error(n);
      }
  }
  return c(), Yf.exports = w5(), Yf.exports;
}
var R5 = E5(), Uf = { exports: {} }, Ls = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var p2;
function M5() {
  if (p2) return Ls;
  p2 = 1;
  var c = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
  function s(o, r, f) {
    var m = null;
    if (f !== void 0 && (m = "" + f), r.key !== void 0 && (m = "" + r.key), "key" in r) {
      f = {};
      for (var d in r)
        d !== "key" && (f[d] = r[d]);
    } else f = r;
    return r = f.ref, {
      $$typeof: c,
      type: o,
      key: m,
      ref: r !== void 0 ? r : null,
      props: f
    };
  }
  return Ls.Fragment = n, Ls.jsx = s, Ls.jsxs = s, Ls;
}
var g2;
function k5() {
  return g2 || (g2 = 1, Uf.exports = M5()), Uf.exports;
}
var T = k5();
function ma(c) {
  if (c === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return c;
}
function V2(c, n) {
  c.prototype = Object.create(n.prototype), c.prototype.constructor = c, c.__proto__ = n;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var fi = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ks = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, y0, Ct, Pe, Ri = 1e8, _e = 1 / Ri, e0 = Math.PI * 2, j5 = e0 / 4, C5 = 0, W2 = Math.sqrt, z5 = Math.cos, J5 = Math.sin, bt = function(n) {
  return typeof n == "string";
}, at = function(n) {
  return typeof n == "function";
}, da = function(n) {
  return typeof n == "number";
}, x0 = function(n) {
  return typeof n > "u";
}, Wi = function(n) {
  return typeof n == "object";
}, At = function(n) {
  return n !== !1;
}, b0 = function() {
  return typeof window < "u";
}, Ju = function(n) {
  return at(n) || bt(n);
}, Q2 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ot = Array.isArray, O5 = /random\([^)]+\)/g, Z5 = /,\s*/g, y2 = /(?:-?\.?\d|\.)+/gi, q2 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, zl = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, Df = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, $2 = /[+-]=-?[.\d]+/, G5 = /[^,'"\[\]\s]+/gi, L5 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, $e, Pi, t0, T0, mi = {}, Bu = {}, e4, t4 = function(n) {
  return (Bu = Ll(n, mi)) && Vt;
}, S0 = function(n, s) {
  return console.warn("Invalid property", n, "set to", s, "Missing plugin? gsap.registerPlugin()");
}, As = function(n, s) {
  return !s && console.warn(n);
}, i4 = function(n, s) {
  return n && (mi[n] = s) && Bu && (Bu[n] = s) || mi;
}, Fs = function() {
  return 0;
}, _5 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, _u = {
  suppressEvents: !0,
  kill: !1
}, Y5 = {
  suppressEvents: !0
}, v0 = {}, Va = [], i0 = {}, a4, oi = {}, If = {}, x2 = 30, Yu = [], w0 = "", E0 = function(n) {
  var s = n[0], o, r;
  if (Wi(s) || at(s) || (n = [n]), !(o = (s._gsap || {}).harness)) {
    for (r = Yu.length; r-- && !Yu[r].targetTest(s); )
      ;
    o = Yu[r];
  }
  for (r = n.length; r--; )
    n[r] && (n[r]._gsap || (n[r]._gsap = new R4(n[r], o))) || n.splice(r, 1);
  return n;
}, zn = function(n) {
  return n._gsap || E0(Mi(n))[0]._gsap;
}, n4 = function(n, s, o) {
  return (o = n[s]) && at(o) ? n[s]() : x0(o) && n.getAttribute && n.getAttribute(s) || o;
}, Ft = function(n, s) {
  return (n = n.split(",")).forEach(s) || n;
}, ot = function(n) {
  return Math.round(n * 1e5) / 1e5 || 0;
}, qe = function(n) {
  return Math.round(n * 1e7) / 1e7 || 0;
}, Ol = function(n, s) {
  var o = s.charAt(0), r = parseFloat(s.substr(2));
  return n = parseFloat(n), o === "+" ? n + r : o === "-" ? n - r : o === "*" ? n * r : n / r;
}, H5 = function(n, s) {
  for (var o = s.length, r = 0; n.indexOf(s[r]) < 0 && ++r < o; )
    ;
  return r < o;
}, Nu = function() {
  var n = Va.length, s = Va.slice(0), o, r;
  for (i0 = {}, Va.length = 0, o = 0; o < n; o++)
    r = s[o], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, R0 = function(n) {
  return !!(n._initted || n._startAt || n.add);
}, l4 = function(n, s, o, r) {
  Va.length && !Ct && Nu(), n.render(s, o, !!(Ct && s < 0 && R0(n))), Va.length && !Ct && Nu();
}, s4 = function(n) {
  var s = parseFloat(n);
  return (s || s === 0) && (n + "").match(G5).length < 2 ? s : bt(n) ? n.trim() : n;
}, o4 = function(n) {
  return n;
}, hi = function(n, s) {
  for (var o in s)
    o in n || (n[o] = s[o]);
  return n;
}, B5 = function(n) {
  return function(s, o) {
    for (var r in o)
      r in s || r === "duration" && n || r === "ease" || (s[r] = o[r]);
  };
}, Ll = function(n, s) {
  for (var o in s)
    n[o] = s[o];
  return n;
}, b2 = function c(n, s) {
  for (var o in s)
    o !== "__proto__" && o !== "constructor" && o !== "prototype" && (n[o] = Wi(s[o]) ? c(n[o] || (n[o] = {}), s[o]) : s[o]);
  return n;
}, Uu = function(n, s) {
  var o = {}, r;
  for (r in n)
    r in s || (o[r] = n[r]);
  return o;
}, Ns = function(n) {
  var s = n.parent || $e, o = n.keyframes ? B5(Ot(n.keyframes)) : hi;
  if (At(n.inherit))
    for (; s; )
      o(n, s.vars.defaults), s = s.parent || s._dp;
  return n;
}, N5 = function(n, s) {
  for (var o = n.length, r = o === s.length; r && o-- && n[o] === s[o]; )
    ;
  return o < 0;
}, u4 = function(n, s, o, r, f) {
  var m = n[r], d;
  if (f)
    for (d = s[f]; m && m[f] > d; )
      m = m._prev;
  return m ? (s._next = m._next, m._next = s) : (s._next = n[o], n[o] = s), s._next ? s._next._prev = s : n[r] = s, s._prev = m, s.parent = s._dp = n, s;
}, Qu = function(n, s, o, r) {
  o === void 0 && (o = "_first"), r === void 0 && (r = "_last");
  var f = s._prev, m = s._next;
  f ? f._next = m : n[o] === s && (n[o] = m), m ? m._prev = f : n[r] === s && (n[r] = f), s._next = s._prev = s.parent = null;
}, Qa = function(n, s) {
  n.parent && (!s || n.parent.autoRemoveChildren) && n.parent.remove && n.parent.remove(n), n._act = 0;
}, Jn = function(n, s) {
  if (n && (!s || s._end > n._dur || s._start < 0))
    for (var o = n; o; )
      o._dirty = 1, o = o.parent;
  return n;
}, U5 = function(n) {
  for (var s = n.parent; s && s.parent; )
    s._dirty = 1, s.totalDuration(), s = s.parent;
  return n;
}, a0 = function(n, s, o, r) {
  return n._startAt && (Ct ? n._startAt.revert(_u) : n.vars.immediateRender && !n.vars.autoRevert || n._startAt.render(s, !0, r));
}, D5 = function c(n) {
  return !n || n._ts && c(n.parent);
}, T2 = function(n) {
  return n._repeat ? _l(n._tTime, n = n.duration() + n._rDelay) * n : 0;
}, _l = function(n, s) {
  var o = Math.floor(n = qe(n / s));
  return n && o === n ? o - 1 : o;
}, Du = function(n, s) {
  return (n - s._start) * s._ts + (s._ts >= 0 ? 0 : s._dirty ? s.totalDuration() : s._tDur);
}, qu = function(n) {
  return n._end = qe(n._start + (n._tDur / Math.abs(n._ts || n._rts || _e) || 0));
}, $u = function(n, s) {
  var o = n._dp;
  return o && o.smoothChildTiming && n._ts && (n._start = qe(o._time - (n._ts > 0 ? s / n._ts : ((n._dirty ? n.totalDuration() : n._tDur) - s) / -n._ts)), qu(n), o._dirty || Jn(o, n)), n;
}, r4 = function(n, s) {
  var o;
  if ((s._time || !s._dur && s._initted || s._start < n._time && (s._dur || !s.add)) && (o = Du(n.rawTime(), s), (!s._dur || $s(0, s.totalDuration(), o) - s._tTime > _e) && s.render(o, !0)), Jn(n, s)._dp && n._initted && n._time >= n._dur && n._ts) {
    if (n._dur < n.duration())
      for (o = n; o._dp; )
        o.rawTime() >= 0 && o.totalTime(o._tTime), o = o._dp;
    n._zTime = -_e;
  }
}, Xi = function(n, s, o, r) {
  return s.parent && Qa(s), s._start = qe((da(o) ? o : !o && Iu(s) && (!n._last || n._last._start >= n._time) ? n._last ? n._last._start : n._time : o || n !== $e ? Ei(n, o, s) : n._time) + s._delay), s._end = qe(s._start + (s.totalDuration() / Math.abs(s.timeScale()) || 0)), u4(n, s, "_first", "_last", n._sort ? "_start" : 0), Iu(s) || (n._recent = s), r || r4(n, s), n._ts < 0 && $u(n, n._tTime), n;
}, c4 = function(n, s) {
  return (mi.ScrollTrigger || S0("scrollTrigger", s)) && mi.ScrollTrigger.create(s, n);
}, f4 = function(n, s, o, r, f) {
  if (k0(n, s, f), !n._initted)
    return 1;
  if (!o && n._pt && !Ct && (n._dur && n.vars.lazy !== !1 || !n._dur && n.vars.lazy) && a4 !== ui.frame)
    return Va.push(n), n._lazy = [f, r], 1;
}, I5 = function c(n) {
  var s = n.parent;
  return s && s._ts && s._initted && !s._lock && (s.rawTime() < 0 || c(s));
}, Iu = function(n) {
  var s = n.data;
  return s === "isFromStart" || s === "isStart";
}, K5 = function(n, s, o, r) {
  var f = n.ratio, m = s < 0 || !s && (!n._start && I5(n) && !(!n._initted && Iu(n)) || (n._ts < 0 || n._dp._ts < 0) && !Iu(n)) ? 0 : 1, d = n._rDelay, p = 0, y, g, b;
  if (d && n._repeat && (p = $s(0, n._tDur, s), g = _l(p, d), n._yoyo && g & 1 && (m = 1 - m), g !== _l(n._tTime, d) && (f = 1 - m, n.vars.repeatRefresh && n._initted && n.invalidate())), m !== f || Ct || r || n._zTime === _e || !s && n._zTime) {
    if (!n._initted && f4(n, s, r, o, p))
      return;
    for (b = n._zTime, n._zTime = s || (o ? _e : 0), o || (o = s && !b), n.ratio = m, n._from && (m = 1 - m), n._time = 0, n._tTime = p, y = n._pt; y; )
      y.r(m, y.d), y = y._next;
    s < 0 && a0(n, s, o, !0), n._onUpdate && !o && ri(n, "onUpdate"), p && n._repeat && !o && n.parent && ri(n, "onRepeat"), (s >= n._tDur || s < 0) && n.ratio === m && (m && Qa(n, 1), !o && !Ct && (ri(n, m ? "onComplete" : "onReverseComplete", !0), n._prom && n._prom()));
  } else n._zTime || (n._zTime = s);
}, A5 = function(n, s, o) {
  var r;
  if (o > s)
    for (r = n._first; r && r._start <= o; ) {
      if (r.data === "isPause" && r._start > s)
        return r;
      r = r._next;
    }
  else
    for (r = n._last; r && r._start >= o; ) {
      if (r.data === "isPause" && r._start < s)
        return r;
      r = r._prev;
    }
}, Yl = function(n, s, o, r) {
  var f = n._repeat, m = qe(s) || 0, d = n._tTime / n._tDur;
  return d && !r && (n._time *= m / n._dur), n._dur = m, n._tDur = f ? f < 0 ? 1e10 : qe(m * (f + 1) + n._rDelay * f) : m, d > 0 && !r && $u(n, n._tTime = n._tDur * d), n.parent && qu(n), o || Jn(n.parent, n), n;
}, S2 = function(n) {
  return n instanceof Kt ? Jn(n) : Yl(n, n._dur);
}, F5 = {
  _start: 0,
  endTime: Fs,
  totalDuration: Fs
}, Ei = function c(n, s, o) {
  var r = n.labels, f = n._recent || F5, m = n.duration() >= Ri ? f.endTime(!1) : n._dur, d, p, y;
  return bt(s) && (isNaN(s) || s in r) ? (p = s.charAt(0), y = s.substr(-1) === "%", d = s.indexOf("="), p === "<" || p === ">" ? (d >= 0 && (s = s.replace(/=/, "")), (p === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(s.substr(1)) || 0) * (y ? (d < 0 ? f : o).totalDuration() / 100 : 1)) : d < 0 ? (s in r || (r[s] = m), r[s]) : (p = parseFloat(s.charAt(d - 1) + s.substr(d + 1)), y && o && (p = p / 100 * (Ot(o) ? o[0] : o).totalDuration()), d > 1 ? c(n, s.substr(0, d - 1), o) + p : m + p)) : s == null ? m : +s;
}, Us = function(n, s, o) {
  var r = da(s[1]), f = (r ? 2 : 1) + (n < 2 ? 0 : 1), m = s[f], d, p;
  if (r && (m.duration = s[1]), m.parent = o, n) {
    for (d = m, p = o; p && !("immediateRender" in d); )
      d = p.vars.defaults || {}, p = At(p.vars.inherit) && p.parent;
    m.immediateRender = At(d.immediateRender), n < 2 ? m.runBackwards = 1 : m.startAt = s[f - 1];
  }
  return new mt(s[0], m, s[f + 1]);
}, tn = function(n, s) {
  return n || n === 0 ? s(n) : s;
}, $s = function(n, s, o) {
  return o < n ? n : o > s ? s : o;
}, Jt = function(n, s) {
  return !bt(n) || !(s = L5.exec(n)) ? "" : s[1];
}, P5 = function(n, s, o) {
  return tn(o, function(r) {
    return $s(n, s, r);
  });
}, n0 = [].slice, m4 = function(n, s) {
  return n && Wi(n) && "length" in n && (!s && !n.length || n.length - 1 in n && Wi(n[0])) && !n.nodeType && n !== Pi;
}, X5 = function(n, s, o) {
  return o === void 0 && (o = []), n.forEach(function(r) {
    var f;
    return bt(r) && !s || m4(r, 1) ? (f = o).push.apply(f, Mi(r)) : o.push(r);
  }) || o;
}, Mi = function(n, s, o) {
  return Pe && !s && Pe.selector ? Pe.selector(n) : bt(n) && !o && (t0 || !Hl()) ? n0.call((s || T0).querySelectorAll(n), 0) : Ot(n) ? X5(n, o) : m4(n) ? n0.call(n, 0) : n ? [n] : [];
}, l0 = function(n) {
  return n = Mi(n)[0] || As("Invalid scope") || {}, function(s) {
    var o = n.current || n.nativeElement || n;
    return Mi(s, o.querySelectorAll ? o : o === n ? As("Invalid scope") || T0.createElement("div") : n);
  };
}, h4 = function(n) {
  return n.sort(function() {
    return 0.5 - Math.random();
  });
}, d4 = function(n) {
  if (at(n))
    return n;
  var s = Wi(n) ? n : {
    each: n
  }, o = On(s.ease), r = s.from || 0, f = parseFloat(s.base) || 0, m = {}, d = r > 0 && r < 1, p = isNaN(r) || d, y = s.axis, g = r, b = r;
  return bt(r) ? g = b = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && p && (g = r[0], b = r[1]), function(S, R, C) {
    var v = (C || s).length, k = m[v], H, Y, I, D, Z, K, _, B, X;
    if (!k) {
      if (X = s.grid === "auto" ? 0 : (s.grid || [1, Ri])[1], !X) {
        for (_ = -Ri; _ < (_ = C[X++].getBoundingClientRect().left) && X < v; )
          ;
        X < v && X--;
      }
      for (k = m[v] = [], H = p ? Math.min(X, v) * g - 0.5 : r % X, Y = X === Ri ? 0 : p ? v * b / X - 0.5 : r / X | 0, _ = 0, B = Ri, K = 0; K < v; K++)
        I = K % X - H, D = Y - (K / X | 0), k[K] = Z = y ? Math.abs(y === "y" ? D : I) : W2(I * I + D * D), Z > _ && (_ = Z), Z < B && (B = Z);
      r === "random" && h4(k), k.max = _ - B, k.min = B, k.v = v = (parseFloat(s.amount) || parseFloat(s.each) * (X > v ? v - 1 : y ? y === "y" ? v / X : X : Math.max(X, v / X)) || 0) * (r === "edges" ? -1 : 1), k.b = v < 0 ? f - v : f, k.u = Jt(s.amount || s.each) || 0, o = o && v < 0 ? o3(o) : o;
    }
    return v = (k[S] - k.min) / k.max || 0, qe(k.b + (o ? o(v) : v) * k.v) + k.u;
  };
}, s0 = function(n) {
  var s = Math.pow(10, ((n + "").split(".")[1] || "").length);
  return function(o) {
    var r = qe(Math.round(parseFloat(o) / n) * n * s);
    return (r - r % 1) / s + (da(o) ? 0 : Jt(o));
  };
}, p4 = function(n, s) {
  var o = Ot(n), r, f;
  return !o && Wi(n) && (r = o = n.radius || Ri, n.values ? (n = Mi(n.values), (f = !da(n[0])) && (r *= r)) : n = s0(n.increment)), tn(s, o ? at(n) ? function(m) {
    return f = n(m), Math.abs(f - m) <= r ? f : m;
  } : function(m) {
    for (var d = parseFloat(f ? m.x : m), p = parseFloat(f ? m.y : 0), y = Ri, g = 0, b = n.length, S, R; b--; )
      f ? (S = n[b].x - d, R = n[b].y - p, S = S * S + R * R) : S = Math.abs(n[b] - d), S < y && (y = S, g = b);
    return g = !r || y <= r ? n[g] : m, f || g === m || da(m) ? g : g + Jt(m);
  } : s0(n));
}, g4 = function(n, s, o, r) {
  return tn(Ot(n) ? !s : o === !0 ? !!(o = 0) : !r, function() {
    return Ot(n) ? n[~~(Math.random() * n.length)] : (o = o || 1e-5) && (r = o < 1 ? Math.pow(10, (o + "").length - 2) : 1) && Math.floor(Math.round((n - o / 2 + Math.random() * (s - n + o * 0.99)) / o) * o * r) / r;
  });
}, V5 = function() {
  for (var n = arguments.length, s = new Array(n), o = 0; o < n; o++)
    s[o] = arguments[o];
  return function(r) {
    return s.reduce(function(f, m) {
      return m(f);
    }, r);
  };
}, W5 = function(n, s) {
  return function(o) {
    return n(parseFloat(o)) + (s || Jt(o));
  };
}, Q5 = function(n, s, o) {
  return x4(n, s, 0, 1, o);
}, y4 = function(n, s, o) {
  return tn(o, function(r) {
    return n[~~s(r)];
  });
}, q5 = function c(n, s, o) {
  var r = s - n;
  return Ot(n) ? y4(n, c(0, n.length), s) : tn(o, function(f) {
    return (r + (f - n) % r) % r + n;
  });
}, $5 = function c(n, s, o) {
  var r = s - n, f = r * 2;
  return Ot(n) ? y4(n, c(0, n.length - 1), s) : tn(o, function(m) {
    return m = (f + (m - n) % f) % f || 0, n + (m > r ? f - m : m);
  });
}, Ps = function(n) {
  return n.replace(O5, function(s) {
    var o = s.indexOf("[") + 1, r = s.substring(o || 7, o ? s.indexOf("]") : s.length - 1).split(Z5);
    return g4(o ? r : +r[0], o ? 0 : +r[1], +r[2] || 1e-5);
  });
}, x4 = function(n, s, o, r, f) {
  var m = s - n, d = r - o;
  return tn(f, function(p) {
    return o + ((p - n) / m * d || 0);
  });
}, e3 = function c(n, s, o, r) {
  var f = isNaN(n + s) ? 0 : function(R) {
    return (1 - R) * n + R * s;
  };
  if (!f) {
    var m = bt(n), d = {}, p, y, g, b, S;
    if (o === !0 && (r = 1) && (o = null), m)
      n = {
        p: n
      }, s = {
        p: s
      };
    else if (Ot(n) && !Ot(s)) {
      for (g = [], b = n.length, S = b - 2, y = 1; y < b; y++)
        g.push(c(n[y - 1], n[y]));
      b--, f = function(C) {
        C *= b;
        var v = Math.min(S, ~~C);
        return g[v](C - v);
      }, o = s;
    } else r || (n = Ll(Ot(n) ? [] : {}, n));
    if (!g) {
      for (p in s)
        M0.call(d, n, p, "get", s[p]);
      f = function(C) {
        return z0(C, d) || (m ? n.p : n);
      };
    }
  }
  return tn(o, f);
}, v2 = function(n, s, o) {
  var r = n.labels, f = Ri, m, d, p;
  for (m in r)
    d = r[m] - s, d < 0 == !!o && d && f > (d = Math.abs(d)) && (p = m, f = d);
  return p;
}, ri = function(n, s, o) {
  var r = n.vars, f = r[s], m = Pe, d = n._ctx, p, y, g;
  if (f)
    return p = r[s + "Params"], y = r.callbackScope || n, o && Va.length && Nu(), d && (Pe = d), g = p ? f.apply(y, p) : f.call(y), Pe = m, g;
}, Ys = function(n) {
  return Qa(n), n.scrollTrigger && n.scrollTrigger.kill(!!Ct), n.progress() < 1 && ri(n, "onInterrupt"), n;
}, Jl, b4 = [], T4 = function(n) {
  if (n)
    if (n = !n.name && n.default || n, b0() || n.headless) {
      var s = n.name, o = at(n), r = s && !o && n.init ? function() {
        this._props = [];
      } : n, f = {
        init: Fs,
        render: z0,
        add: M0,
        kill: y3,
        modifier: g3,
        rawVars: 0
      }, m = {
        targetTest: 0,
        get: 0,
        getSetter: C0,
        aliases: {},
        register: 0
      };
      if (Hl(), n !== r) {
        if (oi[s])
          return;
        hi(r, hi(Uu(n, f), m)), Ll(r.prototype, Ll(f, Uu(n, m))), oi[r.prop = s] = r, n.targetTest && (Yu.push(r), v0[s] = 1), s = (s === "css" ? "CSS" : s.charAt(0).toUpperCase() + s.substr(1)) + "Plugin";
      }
      i4(s, r), n.register && n.register(Vt, r, Pt);
    } else
      b4.push(n);
}, Ne = 255, Hs = {
  aqua: [0, Ne, Ne],
  lime: [0, Ne, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Ne],
  navy: [0, 0, 128],
  white: [Ne, Ne, Ne],
  olive: [128, 128, 0],
  yellow: [Ne, Ne, 0],
  orange: [Ne, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Ne, 0, 0],
  pink: [Ne, 192, 203],
  cyan: [0, Ne, Ne],
  transparent: [Ne, Ne, Ne, 0]
}, Kf = function(n, s, o) {
  return n += n < 0 ? 1 : n > 1 ? -1 : 0, (n * 6 < 1 ? s + (o - s) * n * 6 : n < 0.5 ? o : n * 3 < 2 ? s + (o - s) * (2 / 3 - n) * 6 : s) * Ne + 0.5 | 0;
}, S4 = function(n, s, o) {
  var r = n ? da(n) ? [n >> 16, n >> 8 & Ne, n & Ne] : 0 : Hs.black, f, m, d, p, y, g, b, S, R, C;
  if (!r) {
    if (n.substr(-1) === "," && (n = n.substr(0, n.length - 1)), Hs[n])
      r = Hs[n];
    else if (n.charAt(0) === "#") {
      if (n.length < 6 && (f = n.charAt(1), m = n.charAt(2), d = n.charAt(3), n = "#" + f + f + m + m + d + d + (n.length === 5 ? n.charAt(4) + n.charAt(4) : "")), n.length === 9)
        return r = parseInt(n.substr(1, 6), 16), [r >> 16, r >> 8 & Ne, r & Ne, parseInt(n.substr(7), 16) / 255];
      n = parseInt(n.substr(1), 16), r = [n >> 16, n >> 8 & Ne, n & Ne];
    } else if (n.substr(0, 3) === "hsl") {
      if (r = C = n.match(y2), !s)
        p = +r[0] % 360 / 360, y = +r[1] / 100, g = +r[2] / 100, m = g <= 0.5 ? g * (y + 1) : g + y - g * y, f = g * 2 - m, r.length > 3 && (r[3] *= 1), r[0] = Kf(p + 1 / 3, f, m), r[1] = Kf(p, f, m), r[2] = Kf(p - 1 / 3, f, m);
      else if (~n.indexOf("="))
        return r = n.match(q2), o && r.length < 4 && (r[3] = 1), r;
    } else
      r = n.match(y2) || Hs.transparent;
    r = r.map(Number);
  }
  return s && !C && (f = r[0] / Ne, m = r[1] / Ne, d = r[2] / Ne, b = Math.max(f, m, d), S = Math.min(f, m, d), g = (b + S) / 2, b === S ? p = y = 0 : (R = b - S, y = g > 0.5 ? R / (2 - b - S) : R / (b + S), p = b === f ? (m - d) / R + (m < d ? 6 : 0) : b === m ? (d - f) / R + 2 : (f - m) / R + 4, p *= 60), r[0] = ~~(p + 0.5), r[1] = ~~(y * 100 + 0.5), r[2] = ~~(g * 100 + 0.5)), o && r.length < 4 && (r[3] = 1), r;
}, v4 = function(n) {
  var s = [], o = [], r = -1;
  return n.split(Wa).forEach(function(f) {
    var m = f.match(zl) || [];
    s.push.apply(s, m), o.push(r += m.length + 1);
  }), s.c = o, s;
}, w2 = function(n, s, o) {
  var r = "", f = (n + r).match(Wa), m = s ? "hsla(" : "rgba(", d = 0, p, y, g, b;
  if (!f)
    return n;
  if (f = f.map(function(S) {
    return (S = S4(S, s, 1)) && m + (s ? S[0] + "," + S[1] + "%," + S[2] + "%," + S[3] : S.join(",")) + ")";
  }), o && (g = v4(n), p = o.c, p.join(r) !== g.c.join(r)))
    for (y = n.replace(Wa, "1").split(zl), b = y.length - 1; d < b; d++)
      r += y[d] + (~p.indexOf(d) ? f.shift() || m + "0,0,0,0)" : (g.length ? g : f.length ? f : o).shift());
  if (!y)
    for (y = n.split(Wa), b = y.length - 1; d < b; d++)
      r += y[d] + f[d];
  return r + y[b];
}, Wa = (function() {
  var c = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", n;
  for (n in Hs)
    c += "|" + n + "\\b";
  return new RegExp(c + ")", "gi");
})(), t3 = /hsl[a]?\(/, w4 = function(n) {
  var s = n.join(" "), o;
  if (Wa.lastIndex = 0, Wa.test(s))
    return o = t3.test(s), n[1] = w2(n[1], o), n[0] = w2(n[0], o, v4(n[1])), !0;
}, Xs, ui = (function() {
  var c = Date.now, n = 500, s = 33, o = c(), r = o, f = 1e3 / 240, m = f, d = [], p, y, g, b, S, R, C = function v(k) {
    var H = c() - r, Y = k === !0, I, D, Z, K;
    if ((H > n || H < 0) && (o += H - s), r += H, Z = r - o, I = Z - m, (I > 0 || Y) && (K = ++b.frame, S = Z - b.time * 1e3, b.time = Z = Z / 1e3, m += I + (I >= f ? 0 : f - I), D = 1), Y || (p = y(v)), D)
      for (R = 0; R < d.length; R++)
        d[R](Z, S, K, k);
  };
  return b = {
    time: 0,
    frame: 0,
    tick: function() {
      C(!0);
    },
    deltaRatio: function(k) {
      return S / (1e3 / (k || 60));
    },
    wake: function() {
      e4 && (!t0 && b0() && (Pi = t0 = window, T0 = Pi.document || {}, mi.gsap = Vt, (Pi.gsapVersions || (Pi.gsapVersions = [])).push(Vt.version), t4(Bu || Pi.GreenSockGlobals || !Pi.gsap && Pi || {}), b4.forEach(T4)), g = typeof requestAnimationFrame < "u" && requestAnimationFrame, p && b.sleep(), y = g || function(k) {
        return setTimeout(k, m - b.time * 1e3 + 1 | 0);
      }, Xs = 1, C(2));
    },
    sleep: function() {
      (g ? cancelAnimationFrame : clearTimeout)(p), Xs = 0, y = Fs;
    },
    lagSmoothing: function(k, H) {
      n = k || 1 / 0, s = Math.min(H || 33, n);
    },
    fps: function(k) {
      f = 1e3 / (k || 240), m = b.time * 1e3 + f;
    },
    add: function(k, H, Y) {
      var I = H ? function(D, Z, K, _) {
        k(D, Z, K, _), b.remove(I);
      } : k;
      return b.remove(k), d[Y ? "unshift" : "push"](I), Hl(), I;
    },
    remove: function(k, H) {
      ~(H = d.indexOf(k)) && d.splice(H, 1) && R >= H && R--;
    },
    _listeners: d
  }, b;
})(), Hl = function() {
  return !Xs && ui.wake();
}, Me = {}, i3 = /^[\d.\-M][\d.\-,\s]/, a3 = /["']/g, n3 = function(n) {
  for (var s = {}, o = n.substr(1, n.length - 3).split(":"), r = o[0], f = 1, m = o.length, d, p, y; f < m; f++)
    p = o[f], d = f !== m - 1 ? p.lastIndexOf(",") : p.length, y = p.substr(0, d), s[r] = isNaN(y) ? y.replace(a3, "").trim() : +y, r = p.substr(d + 1).trim();
  return s;
}, l3 = function(n) {
  var s = n.indexOf("(") + 1, o = n.indexOf(")"), r = n.indexOf("(", s);
  return n.substring(s, ~r && r < o ? n.indexOf(")", o + 1) : o);
}, s3 = function(n) {
  var s = (n + "").split("("), o = Me[s[0]];
  return o && s.length > 1 && o.config ? o.config.apply(null, ~n.indexOf("{") ? [n3(s[1])] : l3(n).split(",").map(s4)) : Me._CE && i3.test(n) ? Me._CE("", n) : o;
}, o3 = function(n) {
  return function(s) {
    return 1 - n(1 - s);
  };
}, On = function(n, s) {
  return n && (at(n) ? n : Me[n] || s3(n)) || s;
}, Gn = function(n, s, o, r) {
  o === void 0 && (o = function(p) {
    return 1 - s(1 - p);
  }), r === void 0 && (r = function(p) {
    return p < 0.5 ? s(p * 2) / 2 : 1 - s((1 - p) * 2) / 2;
  });
  var f = {
    easeIn: s,
    easeOut: o,
    easeInOut: r
  }, m;
  return Ft(n, function(d) {
    Me[d] = mi[d] = f, Me[m = d.toLowerCase()] = o;
    for (var p in f)
      Me[m + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = Me[d + "." + p] = f[p];
  }), f;
}, E4 = function(n) {
  return function(s) {
    return s < 0.5 ? (1 - n(1 - s * 2)) / 2 : 0.5 + n((s - 0.5) * 2) / 2;
  };
}, Af = function c(n, s, o) {
  var r = s >= 1 ? s : 1, f = (o || (n ? 0.3 : 0.45)) / (s < 1 ? s : 1), m = f / e0 * (Math.asin(1 / r) || 0), d = function(g) {
    return g === 1 ? 1 : r * Math.pow(2, -10 * g) * J5((g - m) * f) + 1;
  }, p = n === "out" ? d : n === "in" ? function(y) {
    return 1 - d(1 - y);
  } : E4(d);
  return f = e0 / f, p.config = function(y, g) {
    return c(n, y, g);
  }, p;
}, Ff = function c(n, s) {
  s === void 0 && (s = 1.70158);
  var o = function(m) {
    return m ? --m * m * ((s + 1) * m + s) + 1 : 0;
  }, r = n === "out" ? o : n === "in" ? function(f) {
    return 1 - o(1 - f);
  } : E4(o);
  return r.config = function(f) {
    return c(n, f);
  }, r;
};
Ft("Linear,Quad,Cubic,Quart,Quint,Strong", function(c, n) {
  var s = n < 5 ? n + 1 : n;
  Gn(c + ",Power" + (s - 1), n ? function(o) {
    return Math.pow(o, s);
  } : function(o) {
    return o;
  }, function(o) {
    return 1 - Math.pow(1 - o, s);
  }, function(o) {
    return o < 0.5 ? Math.pow(o * 2, s) / 2 : 1 - Math.pow((1 - o) * 2, s) / 2;
  });
});
Me.Linear.easeNone = Me.none = Me.Linear.easeIn;
Gn("Elastic", Af("in"), Af("out"), Af());
(function(c, n) {
  var s = 1 / n, o = 2 * s, r = 2.5 * s, f = function(d) {
    return d < s ? c * d * d : d < o ? c * Math.pow(d - 1.5 / n, 2) + 0.75 : d < r ? c * (d -= 2.25 / n) * d + 0.9375 : c * Math.pow(d - 2.625 / n, 2) + 0.984375;
  };
  Gn("Bounce", function(m) {
    return 1 - f(1 - m);
  }, f);
})(7.5625, 2.75);
Gn("Expo", function(c) {
  return Math.pow(2, 10 * (c - 1)) * c + c * c * c * c * c * c * (1 - c);
});
Gn("Circ", function(c) {
  return -(W2(1 - c * c) - 1);
});
Gn("Sine", function(c) {
  return c === 1 ? 1 : -z5(c * j5) + 1;
});
Gn("Back", Ff("in"), Ff("out"), Ff());
Me.SteppedEase = Me.steps = mi.SteppedEase = {
  config: function(n, s) {
    n === void 0 && (n = 1);
    var o = 1 / n, r = n + (s ? 0 : 1), f = s ? 1 : 0, m = 1 - _e;
    return function(d) {
      return ((r * $s(0, m, d) | 0) + f) * o;
    };
  }
};
Ks.ease = Me["quad.out"];
Ft("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(c) {
  return w0 += c + "," + c + "Params,";
});
var R4 = function(n, s) {
  this.id = C5++, n._gsap = this, this.target = n, this.harness = s, this.get = s ? s.get : n4, this.set = s ? s.getSetter : C0;
}, Vs = /* @__PURE__ */ (function() {
  function c(s) {
    this.vars = s, this._delay = +s.delay || 0, (this._repeat = s.repeat === 1 / 0 ? -2 : s.repeat || 0) && (this._rDelay = s.repeatDelay || 0, this._yoyo = !!s.yoyo || !!s.yoyoEase), this._ts = 1, Yl(this, +s.duration, 1, 1), this.data = s.data, Pe && (this._ctx = Pe, Pe.data.push(this)), Xs || ui.wake();
  }
  var n = c.prototype;
  return n.delay = function(o) {
    return o || o === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + o - this._delay), this._delay = o, this) : this._delay;
  }, n.duration = function(o) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? o + (o + this._rDelay) * this._repeat : o) : this.totalDuration() && this._dur;
  }, n.totalDuration = function(o) {
    return arguments.length ? (this._dirty = 0, Yl(this, this._repeat < 0 ? o : (o - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, n.totalTime = function(o, r) {
    if (Hl(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for ($u(this, o), !f._dp || f.parent || r4(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && o < this._tDur || this._ts < 0 && o > 0 || !this._tDur && !o) && Xi(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== o || !this._dur && !r || this._initted && Math.abs(this._zTime) === _e || !this._initted && this._dur && o || !o && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = o), l4(this, o, r)), this;
  }, n.time = function(o, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), o + T2(this)) % (this._dur + this._rDelay) || (o ? this._dur : 0), r) : this._time;
  }, n.totalProgress = function(o, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * o, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, n.progress = function(o, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - o : o) + T2(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, n.iteration = function(o, r) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (o - 1) * f, r) : this._repeat ? _l(this._tTime, f) + 1 : 1;
  }, n.timeScale = function(o, r) {
    if (!arguments.length)
      return this._rts === -_e ? 0 : this._rts;
    if (this._rts === o)
      return this;
    var f = this.parent && this._ts ? Du(this.parent._time, this) : this._tTime, m = this._rts < 0;
    this._rts = +o || 0, this._ts = this._ps || o === -_e ? 0 : this._rts;
    var d = this.totalDuration();
    return (m !== this._rts < 0 || f > 0 && f < d) && this.totalTime($s(-Math.abs(this._delay), d, f), r !== !1), qu(this), U5(this);
  }, n.paused = function(o) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== o)
      if (this._ps = o, o)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Hl(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== _e, m;
        if (f)
          for (this._tTime -= _e, m = this._first; m; ) {
            if (!m._dur && m._zTime < 0 && m._ts && m._start <= r + _e) {
              f = !1;
              break;
            }
            m = m._next;
          }
        this.totalTime(r, f);
      }
    return this;
  }, n.startTime = function(o) {
    if (arguments.length) {
      this._start = qe(o);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Xi(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, n.endTime = function(o) {
    return this._start + (At(o) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, n.rawTime = function(o) {
    var r = this.parent || this._dp;
    return r ? o && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Du(r.rawTime(o), this) : this._tTime : this._tTime;
  }, n.revert = function(o) {
    o === void 0 && (o = Y5);
    var r = Ct;
    return Ct = o, R0(this) && (this.timeline && this.timeline.revert(o), this.totalTime(-0.01, o.suppressEvents)), this.data !== "nested" && o.kill !== !1 && this.kill(), Ct = r, this;
  }, n.globalTime = function(o) {
    for (var r = this, f = arguments.length ? o : r.rawTime(); r; )
      f = r._start + f / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(o) : f;
  }, n.repeat = function(o) {
    return arguments.length ? (this._repeat = o === 1 / 0 ? -2 : o, S2(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, n.repeatDelay = function(o) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = o, S2(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, n.yoyo = function(o) {
    return arguments.length ? (this._yoyo = o, this) : this._yoyo;
  }, n.seek = function(o, r) {
    return this.totalTime(Ei(this, o), At(r));
  }, n.restart = function(o, r) {
    return this.play().totalTime(o ? -this._delay : 0, At(r)), this._dur || (this._zTime = -_e), this;
  }, n.play = function(o, r) {
    return o != null && this.seek(o, r), this.reversed(!1).paused(!1);
  }, n.reverse = function(o, r) {
    return o != null && this.seek(o || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, n.pause = function(o, r) {
    return o != null && this.seek(o, r), this.paused(!0);
  }, n.resume = function() {
    return this.paused(!1);
  }, n.reversed = function(o) {
    return arguments.length ? (!!o !== this.reversed() && this.timeScale(-this._rts || (o ? -_e : 0)), this) : this._rts < 0;
  }, n.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -_e, this;
  }, n.isActive = function() {
    var o = this.parent || this._dp, r = this._start, f;
    return !!(!o || this._ts && this._initted && o.isActive() && (f = o.rawTime(!0)) >= r && f < this.endTime(!0) - _e);
  }, n.eventCallback = function(o, r, f) {
    var m = this.vars;
    return arguments.length > 1 ? (r ? (m[o] = r, f && (m[o + "Params"] = f), o === "onUpdate" && (this._onUpdate = r)) : delete m[o], this) : m[o];
  }, n.then = function(o) {
    var r = this, f = r._prom;
    return new Promise(function(m) {
      var d = at(o) ? o : o4, p = function() {
        var g = r.then;
        r.then = null, f && f(), at(d) && (d = d(r)) && (d.then || d === r) && (r.then = g), m(d), r.then = g;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? p() : r._prom = p;
    });
  }, n.kill = function() {
    Ys(this);
  }, c;
})();
hi(Vs.prototype, {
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
  _zTime: -_e,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Kt = /* @__PURE__ */ (function(c) {
  V2(n, c);
  function n(o, r) {
    var f;
    return o === void 0 && (o = {}), f = c.call(this, o) || this, f.labels = {}, f.smoothChildTiming = !!o.smoothChildTiming, f.autoRemoveChildren = !!o.autoRemoveChildren, f._sort = At(o.sortChildren), $e && Xi(o.parent || $e, ma(f), r), o.reversed && f.reverse(), o.paused && f.paused(!0), o.scrollTrigger && c4(ma(f), o.scrollTrigger), f;
  }
  var s = n.prototype;
  return s.to = function(r, f, m) {
    return Us(0, arguments, this), this;
  }, s.from = function(r, f, m) {
    return Us(1, arguments, this), this;
  }, s.fromTo = function(r, f, m, d) {
    return Us(2, arguments, this), this;
  }, s.set = function(r, f, m) {
    return f.duration = 0, f.parent = this, Ns(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new mt(r, f, Ei(this, m), 1), this;
  }, s.call = function(r, f, m) {
    return Xi(this, mt.delayedCall(0, r, f), m);
  }, s.staggerTo = function(r, f, m, d, p, y, g) {
    return m.duration = f, m.stagger = m.stagger || d, m.onComplete = y, m.onCompleteParams = g, m.parent = this, new mt(r, m, Ei(this, p)), this;
  }, s.staggerFrom = function(r, f, m, d, p, y, g) {
    return m.runBackwards = 1, Ns(m).immediateRender = At(m.immediateRender), this.staggerTo(r, f, m, d, p, y, g);
  }, s.staggerFromTo = function(r, f, m, d, p, y, g, b) {
    return d.startAt = m, Ns(d).immediateRender = At(d.immediateRender), this.staggerTo(r, f, d, p, y, g, b);
  }, s.render = function(r, f, m) {
    var d = this._time, p = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, g = r <= 0 ? 0 : qe(r), b = this._zTime < 0 != r < 0 && (this._initted || !y), S, R, C, v, k, H, Y, I, D, Z, K, _;
    if (this !== $e && g > p && r >= 0 && (g = p), g !== this._tTime || m || b) {
      if (d !== this._time && y && (g += this._time - d, r += this._time - d), S = g, D = this._start, I = this._ts, H = !I, b && (y || (d = this._zTime), (r || !f) && (this._zTime = r)), this._repeat) {
        if (K = this._yoyo, k = y + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(k * 100 + r, f, m);
        if (S = qe(g % k), g === p ? (v = this._repeat, S = y) : (Z = qe(g / k), v = ~~Z, v && v === Z && (S = y, v--), S > y && (S = y)), Z = _l(this._tTime, k), !d && this._tTime && Z !== v && this._tTime - Z * k - this._dur <= 0 && (Z = v), K && v & 1 && (S = y - S, _ = 1), v !== Z && !this._lock) {
          var B = K && Z & 1, X = B === (K && v & 1);
          if (v < Z && (B = !B), d = B ? 0 : g % y ? y : g, this._lock = 1, this.render(d || (_ ? 0 : qe(v * k)), f, !y)._lock = 0, this._tTime = g, !f && this.parent && ri(this, "onRepeat"), this.vars.repeatRefresh && !_ && (this.invalidate()._lock = 1, Z = v), d && d !== this._time || H !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, p = this._tDur, X && (this._lock = 2, d = B ? y : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !_ && this.invalidate()), this._lock = 0, !this._ts && !H)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (Y = A5(this, qe(d), qe(S)), Y && (g -= S - (S = Y._start))), this._tTime = g, this._time = S, this._act = !!I, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && g && y && !f && !Z && (ri(this, "onStart"), this._tTime !== g))
        return this;
      if (S >= d && r >= 0)
        for (R = this._first; R; ) {
          if (C = R._next, (R._act || S >= R._start) && R._ts && Y !== R) {
            if (R.parent !== this)
              return this.render(r, f, m);
            if (R.render(R._ts > 0 ? (S - R._start) * R._ts : (R._dirty ? R.totalDuration() : R._tDur) + (S - R._start) * R._ts, f, m), S !== this._time || !this._ts && !H) {
              Y = 0, C && (g += this._zTime = -_e);
              break;
            }
          }
          R = C;
        }
      else {
        R = this._last;
        for (var q = r < 0 ? r : S; R; ) {
          if (C = R._prev, (R._act || q <= R._end) && R._ts && Y !== R) {
            if (R.parent !== this)
              return this.render(r, f, m);
            if (R.render(R._ts > 0 ? (q - R._start) * R._ts : (R._dirty ? R.totalDuration() : R._tDur) + (q - R._start) * R._ts, f, m || Ct && R0(R)), S !== this._time || !this._ts && !H) {
              Y = 0, C && (g += this._zTime = q ? -_e : _e);
              break;
            }
          }
          R = C;
        }
      }
      if (Y && !f && (this.pause(), Y.render(S >= d ? 0 : -_e)._zTime = S >= d ? 1 : -1, this._ts))
        return this._start = D, qu(this), this.render(r, f, m);
      this._onUpdate && !f && ri(this, "onUpdate", !0), (g === p && this._tTime >= this.totalDuration() || !g && d) && (D === this._start || Math.abs(I) !== Math.abs(this._ts)) && (this._lock || ((r || !y) && (g === p && this._ts > 0 || !g && this._ts < 0) && Qa(this, 1), !f && !(r < 0 && !d) && (g || d || !p) && (ri(this, g === p && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(g < p && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, s.add = function(r, f) {
    var m = this;
    if (da(f) || (f = Ei(this, f, r)), !(r instanceof Vs)) {
      if (Ot(r))
        return r.forEach(function(d) {
          return m.add(d, f);
        }), this;
      if (bt(r))
        return this.addLabel(r, f);
      if (at(r))
        r = mt.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Xi(this, r, f) : this;
  }, s.getChildren = function(r, f, m, d) {
    r === void 0 && (r = !0), f === void 0 && (f = !0), m === void 0 && (m = !0), d === void 0 && (d = -Ri);
    for (var p = [], y = this._first; y; )
      y._start >= d && (y instanceof mt ? f && p.push(y) : (m && p.push(y), r && p.push.apply(p, y.getChildren(!0, f, m)))), y = y._next;
    return p;
  }, s.getById = function(r) {
    for (var f = this.getChildren(1, 1, 1), m = f.length; m--; )
      if (f[m].vars.id === r)
        return f[m];
  }, s.remove = function(r) {
    return bt(r) ? this.removeLabel(r) : at(r) ? this.killTweensOf(r) : (r.parent === this && Qu(this, r), r === this._recent && (this._recent = this._last), Jn(this));
  }, s.totalTime = function(r, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = qe(ui.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), c.prototype.totalTime.call(this, r, f), this._forcing = 0, this) : this._tTime;
  }, s.addLabel = function(r, f) {
    return this.labels[r] = Ei(this, f), this;
  }, s.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, s.addPause = function(r, f, m) {
    var d = mt.delayedCall(0, f || Fs, m);
    return d.data = "isPause", this._hasPause = 1, Xi(this, d, Ei(this, r));
  }, s.removePause = function(r) {
    var f = this._first;
    for (r = Ei(this, r); f; )
      f._start === r && f.data === "isPause" && Qa(f), f = f._next;
  }, s.killTweensOf = function(r, f, m) {
    for (var d = this.getTweensOf(r, m), p = d.length; p--; )
      Aa !== d[p] && d[p].kill(r, f);
    return this;
  }, s.getTweensOf = function(r, f) {
    for (var m = [], d = Mi(r), p = this._first, y = da(f), g; p; )
      p instanceof mt ? H5(p._targets, d) && (y ? (!Aa || p._initted && p._ts) && p.globalTime(0) <= f && p.globalTime(p.totalDuration()) > f : !f || p.isActive()) && m.push(p) : (g = p.getTweensOf(d, f)).length && m.push.apply(m, g), p = p._next;
    return m;
  }, s.tweenTo = function(r, f) {
    f = f || {};
    var m = this, d = Ei(m, r), p = f, y = p.startAt, g = p.onStart, b = p.onStartParams, S = p.immediateRender, R, C = mt.to(m, hi({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: f.duration || Math.abs((d - (y && "time" in y ? y.time : m._time)) / m.timeScale()) || _e,
      onStart: function() {
        if (m.pause(), !R) {
          var k = f.duration || Math.abs((d - (y && "time" in y ? y.time : m._time)) / m.timeScale());
          C._dur !== k && Yl(C, k, 0, 1).render(C._time, !0, !0), R = 1;
        }
        g && g.apply(C, b || []);
      }
    }, f));
    return S ? C.render(0) : C;
  }, s.tweenFromTo = function(r, f, m) {
    return this.tweenTo(f, hi({
      startAt: {
        time: Ei(this, r)
      }
    }, m));
  }, s.recent = function() {
    return this._recent;
  }, s.nextLabel = function(r) {
    return r === void 0 && (r = this._time), v2(this, Ei(this, r));
  }, s.previousLabel = function(r) {
    return r === void 0 && (r = this._time), v2(this, Ei(this, r), 1);
  }, s.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + _e);
  }, s.shiftChildren = function(r, f, m) {
    m === void 0 && (m = 0);
    var d = this._first, p = this.labels, y;
    for (r = qe(r); d; )
      d._start >= m && (d._start += r, d._end += r), d = d._next;
    if (f)
      for (y in p)
        p[y] >= m && (p[y] += r);
    return Jn(this);
  }, s.invalidate = function(r) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(r), f = f._next;
    return c.prototype.invalidate.call(this, r);
  }, s.clear = function(r) {
    r === void 0 && (r = !0);
    for (var f = this._first, m; f; )
      m = f._next, this.remove(f), f = m;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), Jn(this);
  }, s.totalDuration = function(r) {
    var f = 0, m = this, d = m._last, p = Ri, y, g, b;
    if (arguments.length)
      return m.timeScale((m._repeat < 0 ? m.duration() : m.totalDuration()) / (m.reversed() ? -r : r));
    if (m._dirty) {
      for (b = m.parent; d; )
        y = d._prev, d._dirty && d.totalDuration(), g = d._start, g > p && m._sort && d._ts && !m._lock ? (m._lock = 1, Xi(m, d, g - d._delay, 1)._lock = 0) : p = g, g < 0 && d._ts && (f -= g, (!b && !m._dp || b && b.smoothChildTiming) && (m._start += qe(g / m._ts), m._time -= g, m._tTime -= g), m.shiftChildren(-g, !1, -1 / 0), p = 0), d._end > f && d._ts && (f = d._end), d = y;
      Yl(m, m === $e && m._time > f ? m._time : f, 1, 1), m._dirty = 0;
    }
    return m._tDur;
  }, n.updateRoot = function(r) {
    if ($e._ts && (l4($e, Du(r, $e)), a4 = ui.frame), ui.frame >= x2) {
      x2 += fi.autoSleep || 120;
      var f = $e._first;
      if ((!f || !f._ts) && fi.autoSleep && ui._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || ui.sleep();
      }
    }
  }, n;
})(Vs);
hi(Kt.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var u3 = function(n, s, o, r, f, m, d) {
  var p = new Pt(this._pt, n, s, 0, 1, z4, null, f), y = 0, g = 0, b, S, R, C, v, k, H, Y;
  for (p.b = o, p.e = r, o += "", r += "", (H = ~r.indexOf("random(")) && (r = Ps(r)), m && (Y = [o, r], m(Y, n, s), o = Y[0], r = Y[1]), S = o.match(Df) || []; b = Df.exec(r); )
    C = b[0], v = r.substring(y, b.index), R ? R = (R + 1) % 5 : v.substr(-5) === "rgba(" && (R = 1), C !== S[g++] && (k = parseFloat(S[g - 1]) || 0, p._pt = {
      _next: p._pt,
      p: v || g === 1 ? v : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: k,
      c: C.charAt(1) === "=" ? Ol(k, C) - k : parseFloat(C) - k,
      m: R && R < 4 ? Math.round : 0
    }, y = Df.lastIndex);
  return p.c = y < r.length ? r.substring(y, r.length) : "", p.fp = d, ($2.test(r) || H) && (p.e = 0), this._pt = p, p;
}, M0 = function(n, s, o, r, f, m, d, p, y, g) {
  at(r) && (r = r(f || 0, n, m));
  var b = n[s], S = o !== "get" ? o : at(b) ? y ? n[s.indexOf("set") || !at(n["get" + s.substr(3)]) ? s : "get" + s.substr(3)](y) : n[s]() : b, R = at(b) ? y ? h3 : j4 : j0, C;
  if (bt(r) && (~r.indexOf("random(") && (r = Ps(r)), r.charAt(1) === "=" && (C = Ol(S, r) + (Jt(S) || 0), (C || C === 0) && (r = C))), !g || S !== r || o0)
    return !isNaN(S * r) && r !== "" ? (C = new Pt(this._pt, n, s, +S || 0, r - (S || 0), typeof b == "boolean" ? p3 : C4, 0, R), y && (C.fp = y), d && C.modifier(d, this, n), this._pt = C) : (!b && !(s in n) && S0(s, r), u3.call(this, n, s, S, r, R, p || fi.stringFilter, y));
}, r3 = function(n, s, o, r, f) {
  if (at(n) && (n = Ds(n, f, s, o, r)), !Wi(n) || n.style && n.nodeType || Ot(n) || Q2(n))
    return bt(n) ? Ds(n, f, s, o, r) : n;
  var m = {}, d;
  for (d in n)
    m[d] = Ds(n[d], f, s, o, r);
  return m;
}, M4 = function(n, s, o, r, f, m) {
  var d, p, y, g;
  if (oi[n] && (d = new oi[n]()).init(f, d.rawVars ? s[n] : r3(s[n], r, f, m, o), o, r, m) !== !1 && (o._pt = p = new Pt(o._pt, f, n, 0, 1, d.render, d, 0, d.priority), o !== Jl))
    for (y = o._ptLookup[o._targets.indexOf(f)], g = d._props.length; g--; )
      y[d._props[g]] = p;
  return d;
}, Aa, o0, k0 = function c(n, s, o) {
  var r = n.vars, f = r.ease, m = r.startAt, d = r.immediateRender, p = r.lazy, y = r.onUpdate, g = r.runBackwards, b = r.yoyoEase, S = r.keyframes, R = r.autoRevert, C = n._dur, v = n._startAt, k = n._targets, H = n.parent, Y = H && H.data === "nested" ? H.vars.targets : k, I = n._overwrite === "auto" && !y0, D = n.timeline, Z = r.easeReverse || b, K, _, B, X, q, ne, ce, ge, de, re, F, V, ee;
  if (D && (!S || !f) && (f = "none"), n._ease = On(f, Ks.ease), n._rEase = Z && (On(Z) || n._ease), n._from = !D && !!r.runBackwards, n._from && (n.ratio = 1), !D || S && !r.stagger) {
    if (ge = k[0] ? zn(k[0]).harness : 0, V = ge && r[ge.prop], K = Uu(r, v0), v && (v._zTime < 0 && v.progress(1), s < 0 && g && d && !R ? v.render(-1, !0) : v.revert(g && C ? _u : _5), v._lazy = 0), m) {
      if (Qa(n._startAt = mt.set(k, hi({
        data: "isStart",
        overwrite: !1,
        parent: H,
        immediateRender: !0,
        lazy: !v && At(p),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return ri(n, "onUpdate");
        },
        stagger: 0
      }, m))), n._startAt._dp = 0, n._startAt._sat = n, s < 0 && (Ct || !d && !R) && n._startAt.revert(_u), d && C && s <= 0 && o <= 0) {
        s && (n._zTime = s);
        return;
      }
    } else if (g && C && !v) {
      if (s && (d = !1), B = hi({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !v && At(p),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: H
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, K), V && (B[ge.prop] = V), Qa(n._startAt = mt.set(k, B)), n._startAt._dp = 0, n._startAt._sat = n, s < 0 && (Ct ? n._startAt.revert(_u) : n._startAt.render(-1, !0)), n._zTime = s, !d)
        c(n._startAt, _e, _e);
      else if (!s)
        return;
    }
    for (n._pt = n._ptCache = 0, p = C && At(p) || p && !C, _ = 0; _ < k.length; _++) {
      if (q = k[_], ce = q._gsap || E0(k)[_]._gsap, n._ptLookup[_] = re = {}, i0[ce.id] && Va.length && Nu(), F = Y === k ? _ : Y.indexOf(q), ge && (de = new ge()).init(q, V || K, n, F, Y) !== !1 && (n._pt = X = new Pt(n._pt, q, de.name, 0, 1, de.render, de, 0, de.priority), de._props.forEach(function(Te) {
        re[Te] = X;
      }), de.priority && (ne = 1)), !ge || V)
        for (B in K)
          oi[B] && (de = M4(B, K, n, F, q, Y)) ? de.priority && (ne = 1) : re[B] = X = M0.call(n, q, B, "get", K[B], F, Y, 0, r.stringFilter);
      n._op && n._op[_] && n.kill(q, n._op[_]), I && n._pt && (Aa = n, $e.killTweensOf(q, re, n.globalTime(s)), ee = !n.parent, Aa = 0), n._pt && p && (i0[ce.id] = 1);
    }
    ne && J4(n), n._onInit && n._onInit(n);
  }
  n._onUpdate = y, n._initted = (!n._op || n._pt) && !ee, S && s <= 0 && D.render(Ri, !0, !0);
}, c3 = function(n, s, o, r, f, m, d, p) {
  var y = (n._pt && n._ptCache || (n._ptCache = {}))[s], g, b, S, R;
  if (!y)
    for (y = n._ptCache[s] = [], S = n._ptLookup, R = n._targets.length; R--; ) {
      if (g = S[R][s], g && g.d && g.d._pt)
        for (g = g.d._pt; g && g.p !== s && g.fp !== s; )
          g = g._next;
      if (!g)
        return o0 = 1, n.vars[s] = "+=0", k0(n, d), o0 = 0, p ? As(s + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(g);
    }
  for (R = y.length; R--; )
    b = y[R], g = b._pt || b, g.s = (r || r === 0) && !f ? r : g.s + (r || 0) + m * g.c, g.c = o - g.s, b.e && (b.e = ot(o) + Jt(b.e)), b.b && (b.b = g.s + Jt(b.b));
}, f3 = function(n, s) {
  var o = n[0] ? zn(n[0]).harness : 0, r = o && o.aliases, f, m, d, p;
  if (!r)
    return s;
  f = Ll({}, s);
  for (m in r)
    if (m in f)
      for (p = r[m].split(","), d = p.length; d--; )
        f[p[d]] = f[m];
  return f;
}, m3 = function(n, s, o, r) {
  var f = s.ease || r || "power1.inOut", m, d;
  if (Ot(s))
    d = o[n] || (o[n] = []), s.forEach(function(p, y) {
      return d.push({
        t: y / (s.length - 1) * 100,
        v: p,
        e: f
      });
    });
  else
    for (m in s)
      d = o[m] || (o[m] = []), m === "ease" || d.push({
        t: parseFloat(n),
        v: s[m],
        e: f
      });
}, Ds = function(n, s, o, r, f) {
  return at(n) ? n.call(s, o, r, f) : bt(n) && ~n.indexOf("random(") ? Ps(n) : n;
}, Ku = w0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", k4 = {};
Ft(Ku + ",id,stagger,delay,duration,paused,scrollTrigger", function(c) {
  return k4[c] = 1;
});
Ku = Ku.split(",");
var mt = /* @__PURE__ */ (function(c) {
  V2(n, c);
  function n(o, r, f, m) {
    var d;
    typeof r == "number" && (f.duration = r, r = f, f = null), d = c.call(this, m ? r : Ns(r)) || this;
    var p = d.vars, y = p.duration, g = p.delay, b = p.immediateRender, S = p.stagger, R = p.overwrite, C = p.keyframes, v = p.defaults, k = p.scrollTrigger, H = r.parent || $e, Y = (Ot(o) || Q2(o) ? da(o[0]) : "length" in r) ? [o] : Mi(o), I, D, Z, K, _, B, X, q;
    if (d._targets = Y.length ? E0(Y) : As("GSAP target " + o + " not found. https://gsap.com", !fi.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = R, C || S || Ju(y) || Ju(g)) {
      r = d.vars;
      var ne = r.easeReverse || r.yoyoEase;
      if (I = d.timeline = new Kt({
        data: "nested",
        defaults: v || {},
        targets: H && H.data === "nested" ? H.vars.targets : Y
      }), I.kill(), I.parent = I._dp = ma(d), I._start = 0, S || Ju(y) || Ju(g)) {
        if (K = Y.length, X = S && d4(S), Wi(S))
          for (_ in S)
            ~Ku.indexOf(_) && (q || (q = {}), q[_] = S[_]);
        for (D = 0; D < K; D++)
          Z = Uu(r, k4), Z.stagger = 0, ne && (Z.easeReverse = ne), q && Ll(Z, q), B = Y[D], Z.duration = +Ds(y, ma(d), D, B, Y), Z.delay = (+Ds(g, ma(d), D, B, Y) || 0) - d._delay, !S && K === 1 && Z.delay && (d._delay = g = Z.delay, d._start += g, Z.delay = 0), I.to(B, Z, X ? X(D, B, Y) : 0), I._ease = Me.none;
        I.duration() ? y = g = 0 : d.timeline = 0;
      } else if (C) {
        Ns(hi(I.vars.defaults, {
          ease: "none"
        })), I._ease = On(C.ease || r.ease || "none");
        var ce = 0, ge, de, re;
        if (Ot(C))
          C.forEach(function(F) {
            return I.to(Y, F, ">");
          }), I.duration();
        else {
          Z = {};
          for (_ in C)
            _ === "ease" || _ === "easeEach" || m3(_, C[_], Z, C.easeEach);
          for (_ in Z)
            for (ge = Z[_].sort(function(F, V) {
              return F.t - V.t;
            }), ce = 0, D = 0; D < ge.length; D++)
              de = ge[D], re = {
                ease: de.e,
                duration: (de.t - (D ? ge[D - 1].t : 0)) / 100 * y
              }, re[_] = de.v, I.to(Y, re, ce), ce += re.duration;
          I.duration() < y && I.to({}, {
            duration: y - I.duration()
          });
        }
      }
      y || d.duration(y = I.duration());
    } else
      d.timeline = 0;
    return R === !0 && !y0 && (Aa = ma(d), $e.killTweensOf(Y), Aa = 0), Xi(H, ma(d), f), r.reversed && d.reverse(), r.paused && d.paused(!0), (b || !y && !C && d._start === qe(H._time) && At(b) && D5(ma(d)) && H.data !== "nested") && (d._tTime = -_e, d.render(Math.max(0, -g) || 0)), k && c4(ma(d), k), d;
  }
  var s = n.prototype;
  return s.render = function(r, f, m) {
    var d = this._time, p = this._tDur, y = this._dur, g = r < 0, b = r > p - _e && !g ? p : r < _e ? 0 : r, S, R, C, v, k, H, Y, I;
    if (!y)
      K5(this, r, f, m);
    else if (b !== this._tTime || !r || m || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== g || this._lazy) {
      if (S = b, I = this.timeline, this._repeat) {
        if (v = y + this._rDelay, this._repeat < -1 && g)
          return this.totalTime(v * 100 + r, f, m);
        if (S = qe(b % v), b === p ? (C = this._repeat, S = y) : (k = qe(b / v), C = ~~k, C && C === k ? (S = y, C--) : S > y && (S = y)), H = this._yoyo && C & 1, H && (S = y - S), k = _l(this._tTime, v), S === d && !m && this._initted && C === k)
          return this._tTime = b, this;
        C !== k && this.vars.repeatRefresh && !H && !this._lock && S !== v && this._initted && (this._lock = m = 1, this.render(qe(v * C), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (f4(this, g ? r : S, m, f, b))
          return this._tTime = 0, this;
        if (d !== this._time && !(m && this.vars.repeatRefresh && C !== k))
          return this;
        if (y !== this._dur)
          return this.render(r, f, m);
      }
      if (this._rEase) {
        var D = S < d;
        if (D !== this._inv) {
          var Z = D ? d : y - d;
          this._inv = D, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = Z ? (D ? -1 : 1) / Z : 0, this._invScale = D ? -this.ratio : 1 - this.ratio, this._invEase = D ? this._rEase : this._ease;
        }
        this.ratio = Y = this._invRatio + this._invScale * this._invEase((S - this._invTime) * this._invRecip);
      } else
        this.ratio = Y = this._ease(S / y);
      if (this._from && (this.ratio = Y = 1 - Y), this._tTime = b, this._time = S, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && b && !f && !k && (ri(this, "onStart"), this._tTime !== b))
        return this;
      for (R = this._pt; R; )
        R.r(Y, R.d), R = R._next;
      I && I.render(r < 0 ? r : I._dur * I._ease(S / this._dur), f, m) || this._startAt && (this._zTime = r), this._onUpdate && !f && (g && a0(this, r, f, m), ri(this, "onUpdate")), this._repeat && C !== k && this.vars.onRepeat && !f && this.parent && ri(this, "onRepeat"), (b === this._tDur || !b) && this._tTime === b && (g && !this._onUpdate && a0(this, r, !0, !0), (r || !y) && (b === this._tDur && this._ts > 0 || !b && this._ts < 0) && Qa(this, 1), !f && !(g && !d) && (b || d || H) && (ri(this, b === p ? "onComplete" : "onReverseComplete", !0), this._prom && !(b < p && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, s.targets = function() {
    return this._targets;
  }, s.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), c.prototype.invalidate.call(this, r);
  }, s.resetTo = function(r, f, m, d, p) {
    Xs || ui.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), g;
    return this._initted || k0(this, y), g = this._ease(y / this._dur), c3(this, r, f, m, d, g, y, p) ? this.resetTo(r, f, m, d, 1) : ($u(this, 0), this.parent || u4(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, s.kill = function(r, f) {
    if (f === void 0 && (f = "all"), !r && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? Ys(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Ct), this;
    if (this.timeline) {
      var m = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, f, Aa && Aa.vars.overwrite !== !0)._first || Ys(this), this.parent && m !== this.timeline.totalDuration() && Yl(this, this._dur * this.timeline._tDur / m, 0, 1), this;
    }
    var d = this._targets, p = r ? Mi(r) : d, y = this._ptLookup, g = this._pt, b, S, R, C, v, k, H;
    if ((!f || f === "all") && N5(d, p))
      return f === "all" && (this._pt = 0), Ys(this);
    for (b = this._op = this._op || [], f !== "all" && (bt(f) && (v = {}, Ft(f, function(Y) {
      return v[Y] = 1;
    }), f = v), f = f3(d, f)), H = d.length; H--; )
      if (~p.indexOf(d[H])) {
        S = y[H], f === "all" ? (b[H] = f, C = S, R = {}) : (R = b[H] = b[H] || {}, C = f);
        for (v in C)
          k = S && S[v], k && ((!("kill" in k.d) || k.d.kill(v) === !0) && Qu(this, k, "_pt"), delete S[v]), R !== "all" && (R[v] = 1);
      }
    return this._initted && !this._pt && g && Ys(this), this;
  }, n.to = function(r, f) {
    return new n(r, f, arguments[2]);
  }, n.from = function(r, f) {
    return Us(1, arguments);
  }, n.delayedCall = function(r, f, m, d) {
    return new n(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: r,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: m,
      onReverseCompleteParams: m,
      callbackScope: d
    });
  }, n.fromTo = function(r, f, m) {
    return Us(2, arguments);
  }, n.set = function(r, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new n(r, f);
  }, n.killTweensOf = function(r, f, m) {
    return $e.killTweensOf(r, f, m);
  }, n;
})(Vs);
hi(mt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Ft("staggerTo,staggerFrom,staggerFromTo", function(c) {
  mt[c] = function() {
    var n = new Kt(), s = n0.call(arguments, 0);
    return s.splice(c === "staggerFromTo" ? 5 : 4, 0, 0), n[c].apply(n, s);
  };
});
var j0 = function(n, s, o) {
  return n[s] = o;
}, j4 = function(n, s, o) {
  return n[s](o);
}, h3 = function(n, s, o, r) {
  return n[s](r.fp, o);
}, d3 = function(n, s, o) {
  return n.setAttribute(s, o);
}, C0 = function(n, s) {
  return at(n[s]) ? j4 : x0(n[s]) && n.setAttribute ? d3 : j0;
}, C4 = function(n, s) {
  return s.set(s.t, s.p, Math.round((s.s + s.c * n) * 1e6) / 1e6, s);
}, p3 = function(n, s) {
  return s.set(s.t, s.p, !!(s.s + s.c * n), s);
}, z4 = function(n, s) {
  var o = s._pt, r = "";
  if (!n && s.b)
    r = s.b;
  else if (n === 1 && s.e)
    r = s.e;
  else {
    for (; o; )
      r = o.p + (o.m ? o.m(o.s + o.c * n) : Math.round((o.s + o.c * n) * 1e4) / 1e4) + r, o = o._next;
    r += s.c;
  }
  s.set(s.t, s.p, r, s);
}, z0 = function(n, s) {
  for (var o = s._pt; o; )
    o.r(n, o.d), o = o._next;
}, g3 = function(n, s, o, r) {
  for (var f = this._pt, m; f; )
    m = f._next, f.p === r && f.modifier(n, s, o), f = m;
}, y3 = function(n) {
  for (var s = this._pt, o, r; s; )
    r = s._next, s.p === n && !s.op || s.op === n ? Qu(this, s, "_pt") : s.dep || (o = 1), s = r;
  return !o;
}, x3 = function(n, s, o, r) {
  r.mSet(n, s, r.m.call(r.tween, o, r.mt), r);
}, J4 = function(n) {
  for (var s = n._pt, o, r, f, m; s; ) {
    for (o = s._next, r = f; r && r.pr > s.pr; )
      r = r._next;
    (s._prev = r ? r._prev : m) ? s._prev._next = s : f = s, (s._next = r) ? r._prev = s : m = s, s = o;
  }
  n._pt = f;
}, Pt = /* @__PURE__ */ (function() {
  function c(s, o, r, f, m, d, p, y, g) {
    this.t = o, this.s = f, this.c = m, this.p = r, this.r = d || C4, this.d = p || this, this.set = y || j0, this.pr = g || 0, this._next = s, s && (s._prev = this);
  }
  var n = c.prototype;
  return n.modifier = function(o, r, f) {
    this.mSet = this.mSet || this.set, this.set = x3, this.m = o, this.mt = f, this.tween = r;
  }, c;
})();
Ft(w0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(c) {
  return v0[c] = 1;
});
mi.TweenMax = mi.TweenLite = mt;
mi.TimelineLite = mi.TimelineMax = Kt;
$e = new Kt({
  sortChildren: !1,
  defaults: Ks,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
fi.stringFilter = w4;
var Zn = [], Hu = {}, b3 = [], E2 = 0, T3 = 0, Pf = function(n) {
  return (Hu[n] || b3).map(function(s) {
    return s();
  });
}, Ws = function() {
  var n = Date.now(), s = [];
  n - E2 > 2 && (Pf("matchMediaInit"), Zn.forEach(function(o) {
    var r = o.queries, f = o.conditions, m, d, p, y;
    for (d in r)
      m = Pi.matchMedia(r[d]).matches, m && (p = 1), m !== f[d] && (f[d] = m, y = 1);
    y && (o.revert(), p && s.push(o));
  }), Pf("matchMediaRevert"), s.forEach(function(o) {
    return o.onMatch(o, function(r) {
      return o.add(null, r);
    });
  }), E2 = n, Pf("matchMedia"));
}, O4 = /* @__PURE__ */ (function() {
  function c(s, o) {
    this.selector = o && l0(o), this.data = [], this._r = [], this.isReverted = !1, this.id = T3++, s && this.add(s);
  }
  var n = c.prototype;
  return n.add = function(o, r, f) {
    at(o) && (f = r, r = o, o = at);
    var m = this, d = function() {
      var y = Pe, g = m.selector, b;
      return y && y !== m && y.data.push(m), f && (m.selector = l0(f)), Pe = m, b = r.apply(m, arguments), at(b) && m._r.push(b), Pe = y, m.selector = g, m.isReverted = !1, b;
    };
    return m.last = d, o === at ? d(m, function(p) {
      return m.add(null, p);
    }) : o ? m[o] = d : d;
  }, n.ignore = function(o) {
    var r = Pe;
    Pe = null, o(this), Pe = r;
  }, n.getTweens = function() {
    var o = [];
    return this.data.forEach(function(r) {
      return r instanceof c ? o.push.apply(o, r.getTweens()) : r instanceof mt && !(r.parent && r.parent.data === "nested") && o.push(r);
    }), o;
  }, n.clear = function() {
    this._r.length = this.data.length = 0;
  }, n.kill = function(o, r) {
    var f = this;
    if (o ? (function() {
      for (var d = f.getTweens(), p = f.data.length, y; p--; )
        y = f.data[p], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(g) {
          return d.splice(d.indexOf(g), 1);
        }));
      for (d.map(function(g) {
        return {
          g: g._dur || g._delay || g._sat && !g._sat.vars.immediateRender ? g.globalTime(0) : -1 / 0,
          t: g
        };
      }).sort(function(g, b) {
        return b.g - g.g || -1 / 0;
      }).forEach(function(g) {
        return g.t.revert(o);
      }), p = f.data.length; p--; )
        y = f.data[p], y instanceof Kt ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof mt) && y.revert && y.revert(o);
      f._r.forEach(function(g) {
        return g(o, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var m = Zn.length; m--; )
        Zn[m].id === this.id && Zn.splice(m, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Ws) : d.removeEventListener("change", Ws);
      }), this._mqs = null;
    }
  }, n.revert = function(o) {
    this.kill(o || {});
  }, c;
})(), S3 = /* @__PURE__ */ (function() {
  function c(s) {
    this.contexts = [], this.scope = s, Pe && Pe.data.push(this);
  }
  var n = c.prototype;
  return n.add = function(o, r, f) {
    Wi(o) || (o = {
      matches: o
    });
    var m = new O4(0, f || this.scope), d = m.conditions = {}, p, y, g;
    Pe && !m.selector && (m.selector = Pe.selector), this.contexts.push(m), r = m.add("onMatch", r), m.queries = o;
    for (y in o)
      y === "all" ? g = 1 : (p = Pi.matchMedia(o[y]), p && (Zn.indexOf(m) < 0 && Zn.push(m), (d[y] = p.matches) && (g = 1), p.addListener ? p.addListener(Ws) : p.addEventListener("change", Ws), (m._mqs || (m._mqs = [])).push(p)));
    return g && r(m, function(b) {
      return m.add(null, b);
    }), this;
  }, n.revert = function(o) {
    this.kill(o || {});
  }, n.kill = function(o) {
    this.contexts.forEach(function(r) {
      return r.kill(o, !0);
    });
  }, c;
})(), Au = {
  registerPlugin: function() {
    for (var n = arguments.length, s = new Array(n), o = 0; o < n; o++)
      s[o] = arguments[o];
    s.forEach(function(r) {
      return T4(r);
    });
  },
  timeline: function(n) {
    return new Kt(n);
  },
  getTweensOf: function(n, s) {
    return $e.getTweensOf(n, s);
  },
  getProperty: function(n, s, o, r) {
    bt(n) && (n = Mi(n)[0]);
    var f = zn(n || {}).get, m = o ? o4 : s4;
    return o === "native" && (o = ""), n && (s ? m((oi[s] && oi[s].get || f)(n, s, o, r)) : function(d, p, y) {
      return m((oi[d] && oi[d].get || f)(n, d, p, y));
    });
  },
  quickSetter: function(n, s, o) {
    if (n = Mi(n), n.length > 1) {
      var r = n.map(function(g) {
        return Vt.quickSetter(g, s, o);
      }), f = r.length;
      return function(g) {
        for (var b = f; b--; )
          r[b](g);
      };
    }
    n = n[0] || {};
    var m = oi[s], d = zn(n), p = d.harness && (d.harness.aliases || {})[s] || s, y = m ? function(g) {
      var b = new m();
      Jl._pt = 0, b.init(n, o ? g + o : g, Jl, 0, [n]), b.render(1, b), Jl._pt && z0(1, Jl);
    } : d.set(n, p);
    return m ? y : function(g) {
      return y(n, p, o ? g + o : g, d, 1);
    };
  },
  quickTo: function(n, s, o) {
    var r, f = Vt.to(n, hi((r = {}, r[s] = "+=0.1", r.paused = !0, r.stagger = 0, r), o || {})), m = function(p, y, g) {
      return f.resetTo(s, p, y, g);
    };
    return m.tween = f, m;
  },
  isTweening: function(n) {
    return $e.getTweensOf(n, !0).length > 0;
  },
  defaults: function(n) {
    return n && n.ease && (n.ease = On(n.ease, Ks.ease)), b2(Ks, n || {});
  },
  config: function(n) {
    return b2(fi, n || {});
  },
  registerEffect: function(n) {
    var s = n.name, o = n.effect, r = n.plugins, f = n.defaults, m = n.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !oi[d] && !mi[d] && As(s + " effect requires " + d + " plugin.");
    }), If[s] = function(d, p, y) {
      return o(Mi(d), hi(p || {}, f), y);
    }, m && (Kt.prototype[s] = function(d, p, y) {
      return this.add(If[s](d, Wi(p) ? p : (y = p) && {}, this), y);
    });
  },
  registerEase: function(n, s) {
    Me[n] = On(s);
  },
  parseEase: function(n, s) {
    return arguments.length ? On(n, s) : Me;
  },
  getById: function(n) {
    return $e.getById(n);
  },
  exportRoot: function(n, s) {
    n === void 0 && (n = {});
    var o = new Kt(n), r, f;
    for (o.smoothChildTiming = At(n.smoothChildTiming), $e.remove(o), o._dp = 0, o._time = o._tTime = $e._time, r = $e._first; r; )
      f = r._next, (s || !(!r._dur && r instanceof mt && r.vars.onComplete === r._targets[0])) && Xi(o, r, r._start - r._delay), r = f;
    return Xi($e, o, 0), o;
  },
  context: function(n, s) {
    return n ? new O4(n, s) : Pe;
  },
  matchMedia: function(n) {
    return new S3(n);
  },
  matchMediaRefresh: function() {
    return Zn.forEach(function(n) {
      var s = n.conditions, o, r;
      for (r in s)
        s[r] && (s[r] = !1, o = 1);
      o && n.revert();
    }) || Ws();
  },
  addEventListener: function(n, s) {
    var o = Hu[n] || (Hu[n] = []);
    ~o.indexOf(s) || o.push(s);
  },
  removeEventListener: function(n, s) {
    var o = Hu[n], r = o && o.indexOf(s);
    r >= 0 && o.splice(r, 1);
  },
  utils: {
    wrap: q5,
    wrapYoyo: $5,
    distribute: d4,
    random: g4,
    snap: p4,
    normalize: Q5,
    getUnit: Jt,
    clamp: P5,
    splitColor: S4,
    toArray: Mi,
    selector: l0,
    mapRange: x4,
    pipe: V5,
    unitize: W5,
    interpolate: e3,
    shuffle: h4
  },
  install: t4,
  effects: If,
  ticker: ui,
  updateRoot: Kt.updateRoot,
  plugins: oi,
  globalTimeline: $e,
  core: {
    PropTween: Pt,
    globals: i4,
    Tween: mt,
    Timeline: Kt,
    Animation: Vs,
    getCache: zn,
    _removeLinkedListItem: Qu,
    reverting: function() {
      return Ct;
    },
    context: function(n) {
      return n && Pe && (Pe.data.push(n), n._ctx = Pe), Pe;
    },
    suppressOverwrites: function(n) {
      return y0 = n;
    }
  }
};
Ft("to,from,fromTo,delayedCall,set,killTweensOf", function(c) {
  return Au[c] = mt[c];
});
ui.add(Kt.updateRoot);
Jl = Au.to({}, {
  duration: 0
});
var v3 = function(n, s) {
  for (var o = n._pt; o && o.p !== s && o.op !== s && o.fp !== s; )
    o = o._next;
  return o;
}, w3 = function(n, s) {
  var o = n._targets, r, f, m;
  for (r in s)
    for (f = o.length; f--; )
      m = n._ptLookup[f][r], m && (m = m.d) && (m._pt && (m = v3(m, r)), m && m.modifier && m.modifier(s[r], n, o[f], r));
}, Xf = function(n, s) {
  return {
    name: n,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, f, m) {
      m._onInit = function(d) {
        var p, y;
        if (bt(f) && (p = {}, Ft(f, function(g) {
          return p[g] = 1;
        }), f = p), s) {
          p = {};
          for (y in f)
            p[y] = s(f[y]);
          f = p;
        }
        w3(d, f);
      };
    }
  };
}, Vt = Au.registerPlugin({
  name: "attr",
  init: function(n, s, o, r, f) {
    var m, d, p;
    this.tween = o;
    for (m in s)
      p = n.getAttribute(m) || "", d = this.add(n, "setAttribute", (p || 0) + "", s[m], r, f, 0, 0, m), d.op = m, d.b = p, this._props.push(m);
  },
  render: function(n, s) {
    for (var o = s._pt; o; )
      Ct ? o.set(o.t, o.p, o.b, o) : o.r(n, o.d), o = o._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(n, s) {
    for (var o = s.length; o--; )
      this.add(n, o, n[o] || 0, s[o], 0, 0, 0, 0, 0, 1);
  }
}, Xf("roundProps", s0), Xf("modifiers"), Xf("snap", p4)) || Au;
mt.version = Kt.version = Vt.version = "3.15.1";
e4 = 1;
b0() && Hl();
Me.Power0;
Me.Power1;
Me.Power2;
Me.Power3;
Me.Power4;
Me.Linear;
Me.Quad;
Me.Cubic;
Me.Quart;
Me.Quint;
Me.Strong;
Me.Elastic;
Me.Back;
Me.SteppedEase;
Me.Bounce;
Me.Sine;
Me.Expo;
Me.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var R2, Fa, Zl, J0, Cn, M2, O0, E3 = function() {
  return typeof window < "u";
}, pa = {}, jn = 180 / Math.PI, Gl = Math.PI / 180, jl = Math.atan2, k2 = 1e8, Z0 = /([A-Z])/g, R3 = /(left|right|width|margin|padding|x)/i, M3 = /[\s,\(]\S/, Vi = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, u0 = function(n, s) {
  return s.set(s.t, s.p, Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u, s);
}, k3 = function(n, s) {
  return s.set(s.t, s.p, n === 1 ? s.e : Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u, s);
}, j3 = function(n, s) {
  return s.set(s.t, s.p, n ? Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u : s.b, s);
}, C3 = function(n, s) {
  return s.set(s.t, s.p, n === 1 ? s.e : n ? Math.round((s.s + s.c * n) * 1e4) / 1e4 + s.u : s.b, s);
}, z3 = function(n, s) {
  var o = s.s + s.c * n;
  s.set(s.t, s.p, ~~(o + (o < 0 ? -0.5 : 0.5)) + s.u, s);
}, Z4 = function(n, s) {
  return s.set(s.t, s.p, n ? s.e : s.b, s);
}, G4 = function(n, s) {
  return s.set(s.t, s.p, n !== 1 ? s.b : s.e, s);
}, J3 = function(n, s, o) {
  return n.style[s] = o;
}, O3 = function(n, s, o) {
  return n.style.setProperty(s, o);
}, Z3 = function(n, s, o) {
  return n._gsap[s] = o;
}, G3 = function(n, s, o) {
  return n._gsap.scaleX = n._gsap.scaleY = o;
}, L3 = function(n, s, o, r, f) {
  var m = n._gsap;
  m.scaleX = m.scaleY = o, m.renderTransform(f, m);
}, _3 = function(n, s, o, r, f) {
  var m = n._gsap;
  m[s] = o, m.renderTransform(f, m);
}, et = "transform", Xt = et + "Origin", Y3 = function c(n, s) {
  var o = this, r = this.target, f = r.style, m = r._gsap;
  if (n in pa && f) {
    if (this.tfm = this.tfm || {}, n !== "transform")
      n = Vi[n] || n, ~n.indexOf(",") ? n.split(",").forEach(function(d) {
        return o.tfm[d] = ha(r, d);
      }) : this.tfm[n] = m.x ? m[n] : ha(r, n), n === Xt && (this.tfm.zOrigin = m.zOrigin);
    else
      return Vi.transform.split(",").forEach(function(d) {
        return c.call(o, d, s);
      });
    if (this.props.indexOf(et) >= 0)
      return;
    m.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Xt, s, "")), n = et;
  }
  (f || s) && this.props.push(n, s, f[n]);
}, L4 = function(n) {
  n.translate && (n.removeProperty("translate"), n.removeProperty("scale"), n.removeProperty("rotate"));
}, H3 = function() {
  var n = this.props, s = this.target, o = s.style, r = s._gsap, f, m;
  for (f = 0; f < n.length; f += 3)
    n[f + 1] ? n[f + 1] === 2 ? s[n[f]](n[f + 2]) : s[n[f]] = n[f + 2] : n[f + 2] ? o[n[f]] = n[f + 2] : o.removeProperty(n[f].substr(0, 2) === "--" ? n[f] : n[f].replace(Z0, "-$1").toLowerCase());
  if (this.tfm) {
    for (m in this.tfm)
      r[m] = this.tfm[m];
    r.svg && (r.renderTransform(), s.setAttribute("data-svg-origin", this.svgo || "")), f = O0(), (!f || !f.isStart) && !o[et] && (L4(o), r.zOrigin && o[Xt] && (o[Xt] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, _4 = function(n, s) {
  var o = {
    target: n,
    props: [],
    revert: H3,
    save: Y3
  };
  return n._gsap || Vt.core.getCache(n), s && n.style && n.nodeType && s.split(",").forEach(function(r) {
    return o.save(r);
  }), o;
}, Y4, r0 = function(n, s) {
  var o = Fa.createElementNS ? Fa.createElementNS((s || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), n) : Fa.createElement(n);
  return o && o.style ? o : Fa.createElement(n);
}, ci = function c(n, s, o) {
  var r = getComputedStyle(n);
  return r[s] || r.getPropertyValue(s.replace(Z0, "-$1").toLowerCase()) || r.getPropertyValue(s) || !o && c(n, Bl(s) || s, 1) || "";
}, j2 = "O,Moz,ms,Ms,Webkit".split(","), Bl = function(n, s, o) {
  var r = s || Cn, f = r.style, m = 5;
  if (n in f && !o)
    return n;
  for (n = n.charAt(0).toUpperCase() + n.substr(1); m-- && !(j2[m] + n in f); )
    ;
  return m < 0 ? null : (m === 3 ? "ms" : m >= 0 ? j2[m] : "") + n;
}, c0 = function() {
  E3() && window.document && (R2 = window, Fa = R2.document, Zl = Fa.documentElement, Cn = r0("div") || {
    style: {}
  }, r0("div"), et = Bl(et), Xt = et + "Origin", Cn.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Y4 = !!Bl("perspective"), O0 = Vt.core.reverting, J0 = 1);
}, C2 = function(n) {
  var s = n.ownerSVGElement, o = r0("svg", s && s.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = n.cloneNode(!0), f;
  r.style.display = "block", o.appendChild(r), Zl.appendChild(o);
  try {
    f = r.getBBox();
  } catch {
  }
  return o.removeChild(r), Zl.removeChild(o), f;
}, z2 = function(n, s) {
  for (var o = s.length; o--; )
    if (n.hasAttribute(s[o]))
      return n.getAttribute(s[o]);
}, H4 = function(n) {
  var s, o;
  try {
    s = n.getBBox();
  } catch {
    s = C2(n), o = 1;
  }
  return s && (s.width || s.height) || o || (s = C2(n)), s && !s.width && !s.x && !s.y ? {
    x: +z2(n, ["x", "cx", "x1"]) || 0,
    y: +z2(n, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : s;
}, B4 = function(n) {
  return !!(n.getCTM && (!n.parentNode || n.ownerSVGElement) && H4(n));
}, qa = function(n, s) {
  if (s) {
    var o = n.style, r;
    s in pa && s !== Xt && (s = et), o.removeProperty ? (r = s.substr(0, 2), (r === "ms" || s.substr(0, 6) === "webkit") && (s = "-" + s), o.removeProperty(r === "--" ? s : s.replace(Z0, "-$1").toLowerCase())) : o.removeAttribute(s);
  }
}, Pa = function(n, s, o, r, f, m) {
  var d = new Pt(n._pt, s, o, 0, 1, m ? G4 : Z4);
  return n._pt = d, d.b = r, d.e = f, n._props.push(o), d;
}, J2 = {
  deg: 1,
  rad: 1,
  turn: 1
}, B3 = {
  grid: 1,
  flex: 1
}, $a = function c(n, s, o, r) {
  var f = parseFloat(o) || 0, m = (o + "").trim().substr((f + "").length) || "px", d = Cn.style, p = R3.test(s), y = n.tagName.toLowerCase() === "svg", g = (y ? "client" : "offset") + (p ? "Width" : "Height"), b = 100, S = r === "px", R = r === "%", C, v, k, H;
  if (r === m || !f || J2[r] || J2[m])
    return f;
  if (m !== "px" && !S && (f = c(n, s, o, "px")), H = n.getCTM && B4(n), (R || m === "%") && (pa[s] || ~s.indexOf("adius")))
    return C = H ? n.getBBox()[p ? "width" : "height"] : n[g], ot(R ? f / C * b : f / 100 * C);
  if (d[p ? "width" : "height"] = b + (S ? m : r), v = r !== "rem" && ~s.indexOf("adius") || r === "em" && n.appendChild && !y ? n : n.parentNode, H && (v = (n.ownerSVGElement || {}).parentNode), (!v || v === Fa || !v.appendChild) && (v = Fa.body), k = v._gsap, k && R && k.width && p && k.time === ui.time && !k.uncache)
    return ot(f / k.width * b);
  if (R && (s === "height" || s === "width")) {
    var Y = n.style[s];
    n.style[s] = b + r, C = n[g], Y ? n.style[s] = Y : qa(n, s);
  } else
    (R || m === "%") && !B3[ci(v, "display")] && (d.position = ci(n, "position")), v === n && (d.position = "static"), v.appendChild(Cn), C = Cn[g], v.removeChild(Cn), d.position = "absolute";
  return p && R && (k = zn(v), k.time = ui.time, k.width = v[g]), ot(S ? C * f / b : C && f ? b / C * f : 0);
}, ha = function(n, s, o, r) {
  var f;
  return J0 || c0(), s in Vi && s !== "transform" && (s = Vi[s], ~s.indexOf(",") && (s = s.split(",")[0])), pa[s] && s !== "transform" ? (f = qs(n, r), f = s !== "transformOrigin" ? f[s] : f.svg ? f.origin : Pu(ci(n, Xt)) + " " + f.zOrigin + "px") : (f = n.style[s], (!f || f === "auto" || r || ~(f + "").indexOf("calc(")) && (f = Fu[s] && Fu[s](n, s, o) || ci(n, s) || n4(n, s) || (s === "opacity" ? 1 : 0))), o && !~(f + "").trim().indexOf(" ") ? $a(n, s, f, o) + o : f;
}, N3 = function(n, s, o, r) {
  if (!o || o === "none") {
    var f = Bl(s, n, 1), m = f && ci(n, f, 1);
    m && m !== o ? (s = f, o = m) : s === "borderColor" && (o = ci(n, "borderTopColor"));
  }
  var d = new Pt(this._pt, n.style, s, 0, 1, z4), p = 0, y = 0, g, b, S, R, C, v, k, H, Y, I, D, Z;
  if (d.b = o, d.e = r, o += "", r += "", r.substring(0, 6) === "var(--" && (r = ci(n, r.substring(4, r.indexOf(")")))), r === "auto" && (v = n.style[s], n.style[s] = r, r = ci(n, s) || r, v ? n.style[s] = v : qa(n, s)), g = [o, r], w4(g), o = g[0], r = g[1], S = o.match(zl) || [], Z = r.match(zl) || [], Z.length) {
    for (; b = zl.exec(r); )
      k = b[0], Y = r.substring(p, b.index), C ? C = (C + 1) % 5 : (Y.substr(-5) === "rgba(" || Y.substr(-5) === "hsla(") && (C = 1), k !== (v = S[y++] || "") && (R = parseFloat(v) || 0, D = v.substr((R + "").length), k.charAt(1) === "=" && (k = Ol(R, k) + D), H = parseFloat(k), I = k.substr((H + "").length), p = zl.lastIndex - I.length, I || (I = I || fi.units[s] || D, p === r.length && (r += I, d.e += I)), D !== I && (R = $a(n, s, v, I) || 0), d._pt = {
        _next: d._pt,
        p: Y || y === 1 ? Y : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: R,
        c: H - R,
        m: C && C < 4 || s === "zIndex" ? Math.round : 0
      });
    d.c = p < r.length ? r.substring(p, r.length) : "";
  } else
    d.r = s === "display" && r === "none" ? G4 : Z4;
  return $2.test(r) && (d.e = 0), this._pt = d, d;
}, O2 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, U3 = function(n) {
  var s = n.split(" "), o = s[0], r = s[1] || "50%";
  return (o === "top" || o === "bottom" || r === "left" || r === "right") && (n = o, o = r, r = n), s[0] = O2[o] || o, s[1] = O2[r] || r, s.join(" ");
}, D3 = function(n, s) {
  if (s.tween && s.tween._time === s.tween._dur) {
    var o = s.t, r = o.style, f = s.u, m = o._gsap, d, p, y;
    if (f === "all" || f === !0)
      r.cssText = "", p = 1;
    else
      for (f = f.split(","), y = f.length; --y > -1; )
        d = f[y], pa[d] && (p = 1, d = d === "transformOrigin" ? Xt : et), qa(o, d);
    p && (qa(o, et), m && (m.svg && o.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", qs(o, 1), m.uncache = 1, L4(r)));
  }
}, Fu = {
  clearProps: function(n, s, o, r, f) {
    if (f.data !== "isFromStart") {
      var m = n._pt = new Pt(n._pt, s, o, 0, 0, D3);
      return m.u = r, m.pr = -10, m.tween = f, n._props.push(o), 1;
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
}, Qs = [1, 0, 0, 1, 0, 0], N4 = {}, U4 = function(n) {
  return n === "matrix(1, 0, 0, 1, 0, 0)" || n === "none" || !n;
}, Z2 = function(n) {
  var s = ci(n, et);
  return U4(s) ? Qs : s.substr(7).match(q2).map(ot);
}, G0 = function(n, s) {
  var o = n._gsap || zn(n), r = n.style, f = Z2(n), m, d, p, y;
  return o.svg && n.getAttribute("transform") ? (p = n.transform.baseVal.consolidate().matrix, f = [p.a, p.b, p.c, p.d, p.e, p.f], f.join(",") === "1,0,0,1,0,0" ? Qs : f) : (f === Qs && !n.offsetParent && n !== Zl && !o.svg && (p = r.display, r.display = "block", m = n.parentNode, (!m || !n.offsetParent && !n.getBoundingClientRect().width) && (y = 1, d = n.nextElementSibling, Zl.appendChild(n)), f = Z2(n), p ? r.display = p : qa(n, "display"), y && (d ? m.insertBefore(n, d) : m ? m.appendChild(n) : Zl.removeChild(n))), s && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, f0 = function(n, s, o, r, f, m) {
  var d = n._gsap, p = f || G0(n, !0), y = d.xOrigin || 0, g = d.yOrigin || 0, b = d.xOffset || 0, S = d.yOffset || 0, R = p[0], C = p[1], v = p[2], k = p[3], H = p[4], Y = p[5], I = s.split(" "), D = parseFloat(I[0]) || 0, Z = parseFloat(I[1]) || 0, K, _, B, X;
  o ? p !== Qs && (_ = R * k - C * v) && (B = D * (k / _) + Z * (-v / _) + (v * Y - k * H) / _, X = D * (-C / _) + Z * (R / _) - (R * Y - C * H) / _, D = B, Z = X) : (K = H4(n), D = K.x + (~I[0].indexOf("%") ? D / 100 * K.width : D), Z = K.y + (~(I[1] || I[0]).indexOf("%") ? Z / 100 * K.height : Z)), r || r !== !1 && d.smooth ? (H = D - y, Y = Z - g, d.xOffset = b + (H * R + Y * v) - H, d.yOffset = S + (H * C + Y * k) - Y) : d.xOffset = d.yOffset = 0, d.xOrigin = D, d.yOrigin = Z, d.smooth = !!r, d.origin = s, d.originIsAbsolute = !!o, n.style[Xt] = "0px 0px", m && (Pa(m, d, "xOrigin", y, D), Pa(m, d, "yOrigin", g, Z), Pa(m, d, "xOffset", b, d.xOffset), Pa(m, d, "yOffset", S, d.yOffset)), n.setAttribute("data-svg-origin", D + " " + Z);
}, qs = function(n, s) {
  var o = n._gsap || new R4(n);
  if ("x" in o && !s && !o.uncache)
    return o;
  var r = n.style, f = o.scaleX < 0, m = "px", d = "deg", p = getComputedStyle(n), y = ci(n, Xt) || "0", g, b, S, R, C, v, k, H, Y, I, D, Z, K, _, B, X, q, ne, ce, ge, de, re, F, V, ee, Te, pe, We, lt, Yt, E, A;
  return g = b = S = v = k = H = Y = I = D = 0, R = C = 1, o.svg = !!(n.getCTM && B4(n)), p.translate && ((p.translate !== "none" || p.scale !== "none" || p.rotate !== "none") && (r[et] = (p.translate !== "none" ? "translate3d(" + (p.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (p.rotate !== "none" ? "rotate(" + p.rotate + ") " : "") + (p.scale !== "none" ? "scale(" + p.scale.split(" ").join(",") + ") " : "") + (p[et] !== "none" ? p[et] : "")), r.scale = r.rotate = r.translate = "none"), _ = G0(n, o.svg), o.svg && (o.uncache ? (ee = n.getBBox(), y = o.xOrigin - ee.x + "px " + (o.yOrigin - ee.y) + "px", V = "") : V = !s && n.getAttribute("data-svg-origin"), f0(n, V || y, !!V || o.originIsAbsolute, o.smooth !== !1, _)), Z = o.xOrigin || 0, K = o.yOrigin || 0, _ !== Qs && (ne = _[0], ce = _[1], ge = _[2], de = _[3], g = re = _[4], b = F = _[5], _.length === 6 ? (R = Math.sqrt(ne * ne + ce * ce), C = Math.sqrt(de * de + ge * ge), v = ne || ce ? jl(ce, ne) * jn : 0, Y = ge || de ? jl(ge, de) * jn + v : 0, Y && (C *= Math.abs(Math.cos(Y * Gl))), o.svg && (g -= Z - (Z * ne + K * ge), b -= K - (Z * ce + K * de))) : (A = _[6], Yt = _[7], pe = _[8], We = _[9], lt = _[10], E = _[11], g = _[12], b = _[13], S = _[14], B = jl(A, lt), k = B * jn, B && (X = Math.cos(-B), q = Math.sin(-B), V = re * X + pe * q, ee = F * X + We * q, Te = A * X + lt * q, pe = re * -q + pe * X, We = F * -q + We * X, lt = A * -q + lt * X, E = Yt * -q + E * X, re = V, F = ee, A = Te), B = jl(-ge, lt), H = B * jn, B && (X = Math.cos(-B), q = Math.sin(-B), V = ne * X - pe * q, ee = ce * X - We * q, Te = ge * X - lt * q, E = de * q + E * X, ne = V, ce = ee, ge = Te), B = jl(ce, ne), v = B * jn, B && (X = Math.cos(B), q = Math.sin(B), V = ne * X + ce * q, ee = re * X + F * q, ce = ce * X - ne * q, F = F * X - re * q, ne = V, re = ee), k && Math.abs(k) + Math.abs(v) > 359.9 && (k = v = 0, H = 180 - H), R = ot(Math.sqrt(ne * ne + ce * ce + ge * ge)), C = ot(Math.sqrt(F * F + A * A)), B = jl(re, F), Y = Math.abs(B) > 2e-4 ? B * jn : 0, D = E ? 1 / (E < 0 ? -E : E) : 0), o.svg && (V = n.getAttribute("transform"), o.forceCSS = n.setAttribute("transform", "") || !U4(ci(n, et)), V && n.setAttribute("transform", V))), Math.abs(Y) > 90 && Math.abs(Y) < 270 && (f ? (R *= -1, Y += v <= 0 ? 180 : -180, v += v <= 0 ? 180 : -180) : (C *= -1, Y += Y <= 0 ? 180 : -180)), s = s || o.uncache, o.x = g - ((o.xPercent = g && (!s && o.xPercent || (Math.round(n.offsetWidth / 2) === Math.round(-g) ? -50 : 0))) ? n.offsetWidth * o.xPercent / 100 : 0) + m, o.y = b - ((o.yPercent = b && (!s && o.yPercent || (Math.round(n.offsetHeight / 2) === Math.round(-b) ? -50 : 0))) ? n.offsetHeight * o.yPercent / 100 : 0) + m, o.z = S + m, o.scaleX = ot(R), o.scaleY = ot(C), o.rotation = ot(v) + d, o.rotationX = ot(k) + d, o.rotationY = ot(H) + d, o.skewX = Y + d, o.skewY = I + d, o.transformPerspective = D + m, (o.zOrigin = parseFloat(y.split(" ")[2]) || !s && o.zOrigin || 0) && (r[Xt] = Pu(y)), o.xOffset = o.yOffset = 0, o.force3D = fi.force3D, o.renderTransform = o.svg ? K3 : Y4 ? D4 : I3, o.uncache = 0, o;
}, Pu = function(n) {
  return (n = n.split(" "))[0] + " " + n[1];
}, Vf = function(n, s, o) {
  var r = Jt(s);
  return ot(parseFloat(s) + parseFloat($a(n, "x", o + "px", r))) + r;
}, I3 = function(n, s) {
  s.z = "0px", s.rotationY = s.rotationX = "0deg", s.force3D = 0, D4(n, s);
}, Mn = "0deg", _s = "0px", kn = ") ", D4 = function(n, s) {
  var o = s || this, r = o.xPercent, f = o.yPercent, m = o.x, d = o.y, p = o.z, y = o.rotation, g = o.rotationY, b = o.rotationX, S = o.skewX, R = o.skewY, C = o.scaleX, v = o.scaleY, k = o.transformPerspective, H = o.force3D, Y = o.target, I = o.zOrigin, D = "", Z = H === "auto" && n && n !== 1 || H === !0;
  if (I && (b !== Mn || g !== Mn)) {
    var K = parseFloat(g) * Gl, _ = Math.sin(K), B = Math.cos(K), X;
    K = parseFloat(b) * Gl, X = Math.cos(K), m = Vf(Y, m, _ * X * -I), d = Vf(Y, d, -Math.sin(K) * -I), p = Vf(Y, p, B * X * -I + I);
  }
  k !== _s && (D += "perspective(" + k + kn), (r || f) && (D += "translate(" + r + "%, " + f + "%) "), (Z || m !== _s || d !== _s || p !== _s) && (D += p !== _s || Z ? "translate3d(" + m + ", " + d + ", " + p + ") " : "translate(" + m + ", " + d + kn), y !== Mn && (D += "rotate(" + y + kn), g !== Mn && (D += "rotateY(" + g + kn), b !== Mn && (D += "rotateX(" + b + kn), (S !== Mn || R !== Mn) && (D += "skew(" + S + ", " + R + kn), (C !== 1 || v !== 1) && (D += "scale(" + C + ", " + v + kn), Y.style[et] = D || "translate(0, 0)";
}, K3 = function(n, s) {
  var o = s || this, r = o.xPercent, f = o.yPercent, m = o.x, d = o.y, p = o.rotation, y = o.skewX, g = o.skewY, b = o.scaleX, S = o.scaleY, R = o.target, C = o.xOrigin, v = o.yOrigin, k = o.xOffset, H = o.yOffset, Y = o.forceCSS, I = parseFloat(m), D = parseFloat(d), Z, K, _, B, X;
  p = parseFloat(p), y = parseFloat(y), g = parseFloat(g), g && (g = parseFloat(g), y += g, p += g), p || y ? (p *= Gl, y *= Gl, Z = Math.cos(p) * b, K = Math.sin(p) * b, _ = Math.sin(p - y) * -S, B = Math.cos(p - y) * S, y && (g *= Gl, X = Math.tan(y - g), X = Math.sqrt(1 + X * X), _ *= X, B *= X, g && (X = Math.tan(g), X = Math.sqrt(1 + X * X), Z *= X, K *= X)), Z = ot(Z), K = ot(K), _ = ot(_), B = ot(B)) : (Z = b, B = S, K = _ = 0), (I && !~(m + "").indexOf("px") || D && !~(d + "").indexOf("px")) && (I = $a(R, "x", m, "px"), D = $a(R, "y", d, "px")), (C || v || k || H) && (I = ot(I + C - (C * Z + v * _) + k), D = ot(D + v - (C * K + v * B) + H)), (r || f) && (X = R.getBBox(), I = ot(I + r / 100 * X.width), D = ot(D + f / 100 * X.height)), X = "matrix(" + Z + "," + K + "," + _ + "," + B + "," + I + "," + D + ")", R.setAttribute("transform", X), Y && (R.style[et] = X);
}, A3 = function(n, s, o, r, f) {
  var m = 360, d = bt(f), p = parseFloat(f) * (d && ~f.indexOf("rad") ? jn : 1), y = p - r, g = r + y + "deg", b, S;
  return d && (b = f.split("_")[1], b === "short" && (y %= m, y !== y % (m / 2) && (y += y < 0 ? m : -m)), b === "cw" && y < 0 ? y = (y + m * k2) % m - ~~(y / m) * m : b === "ccw" && y > 0 && (y = (y - m * k2) % m - ~~(y / m) * m)), n._pt = S = new Pt(n._pt, s, o, r, y, k3), S.e = g, S.u = "deg", n._props.push(o), S;
}, G2 = function(n, s) {
  for (var o in s)
    n[o] = s[o];
  return n;
}, F3 = function(n, s, o) {
  var r = G2({}, o._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", m = o.style, d, p, y, g, b, S, R, C;
  r.svg ? (y = o.getAttribute("transform"), o.setAttribute("transform", ""), m[et] = s, d = qs(o, 1), qa(o, et), o.setAttribute("transform", y)) : (y = getComputedStyle(o)[et], m[et] = s, d = qs(o, 1), m[et] = y);
  for (p in pa)
    y = r[p], g = d[p], y !== g && f.indexOf(p) < 0 && (R = Jt(y), C = Jt(g), b = R !== C ? $a(o, p, y, C) : parseFloat(y), S = parseFloat(g), n._pt = new Pt(n._pt, d, p, b, S - b, u0), n._pt.u = C || 0, n._props.push(p));
  G2(d, r);
};
Ft("padding,margin,Width,Radius", function(c, n) {
  var s = "Top", o = "Right", r = "Bottom", f = "Left", m = (n < 3 ? [s, o, r, f] : [s + f, s + o, r + o, r + f]).map(function(d) {
    return n < 2 ? c + d : "border" + d + c;
  });
  Fu[n > 1 ? "border" + c : c] = function(d, p, y, g, b) {
    var S, R;
    if (arguments.length < 4)
      return S = m.map(function(C) {
        return ha(d, C, y);
      }), R = S.join(" "), R.split(S[0]).length === 5 ? S[0] : R;
    S = (g + "").split(" "), R = {}, m.forEach(function(C, v) {
      return R[C] = S[v] = S[v] || S[(v - 1) / 2 | 0];
    }), d.init(p, R, b);
  };
});
var I4 = {
  name: "css",
  register: c0,
  targetTest: function(n) {
    return n.style && n.nodeType;
  },
  init: function(n, s, o, r, f) {
    var m = this._props, d = n.style, p = o.vars.startAt, y, g, b, S, R, C, v, k, H, Y, I, D, Z, K, _, B, X;
    J0 || c0(), this.styles = this.styles || _4(n), B = this.styles.props, this.tween = o;
    for (v in s)
      if (v !== "autoRound" && (g = s[v], !(oi[v] && M4(v, s, o, r, n, f)))) {
        if (R = typeof g, C = Fu[v], R === "function" && (g = g.call(o, r, n, f), R = typeof g), R === "string" && ~g.indexOf("random(") && (g = Ps(g)), C)
          C(this, n, v, g, o) && (_ = 1);
        else if (v.substr(0, 2) === "--")
          y = (getComputedStyle(n).getPropertyValue(v) + "").trim(), g += "", Wa.lastIndex = 0, Wa.test(y) || (k = Jt(y), H = Jt(g), H ? k !== H && (y = $a(n, v, y, H) + H) : k && (g += k)), this.add(d, "setProperty", y, g, r, f, 0, 0, v), m.push(v), B.push(v, 0, d[v]);
        else if (R !== "undefined") {
          if (p && v in p ? (y = typeof p[v] == "function" ? p[v].call(o, r, n, f) : p[v], bt(y) && ~y.indexOf("random(") && (y = Ps(y)), Jt(y + "") || y === "auto" || (y += fi.units[v] || Jt(ha(n, v)) || ""), (y + "").charAt(1) === "=" && (y = ha(n, v))) : y = ha(n, v), S = parseFloat(y), Y = R === "string" && g.charAt(1) === "=" && g.substr(0, 2), Y && (g = g.substr(2)), b = parseFloat(g), v in Vi && (v === "autoAlpha" && (S === 1 && ha(n, "visibility") === "hidden" && b && (S = 0), B.push("visibility", 0, d.visibility), Pa(this, d, "visibility", S ? "inherit" : "hidden", b ? "inherit" : "hidden", !b)), v !== "scale" && v !== "transform" && (v = Vi[v], ~v.indexOf(",") && (v = v.split(",")[0]))), I = v in pa, I) {
            if (this.styles.save(v), X = g, R === "string" && g.substring(0, 6) === "var(--") {
              if (g = ci(n, g.substring(4, g.indexOf(")"))), g.substring(0, 5) === "calc(") {
                var q = n.style.perspective;
                n.style.perspective = g, g = ci(n, "perspective"), q ? n.style.perspective = q : qa(n, "perspective");
              }
              b = parseFloat(g);
            }
            if (D || (Z = n._gsap, Z.renderTransform && !s.parseTransform || qs(n, s.parseTransform), K = s.smoothOrigin !== !1 && Z.smooth, D = this._pt = new Pt(this._pt, d, et, 0, 1, Z.renderTransform, Z, 0, -1), D.dep = 1), v === "scale")
              this._pt = new Pt(this._pt, Z, "scaleY", Z.scaleY, (Y ? Ol(Z.scaleY, Y + b) : b) - Z.scaleY || 0, u0), this._pt.u = 0, m.push("scaleY", v), v += "X";
            else if (v === "transformOrigin") {
              B.push(Xt, 0, d[Xt]), g = U3(g), Z.svg ? f0(n, g, 0, K, 0, this) : (H = parseFloat(g.split(" ")[2]) || 0, H !== Z.zOrigin && Pa(this, Z, "zOrigin", Z.zOrigin, H), Pa(this, d, v, Pu(y), Pu(g)));
              continue;
            } else if (v === "svgOrigin") {
              f0(n, g, 1, K, 0, this);
              continue;
            } else if (v in N4) {
              A3(this, Z, v, S, Y ? Ol(S, Y + g) : g);
              continue;
            } else if (v === "smoothOrigin") {
              Pa(this, Z, "smooth", Z.smooth, g);
              continue;
            } else if (v === "force3D") {
              Z[v] = g;
              continue;
            } else if (v === "transform") {
              F3(this, g, n);
              continue;
            }
          } else v in d || (v = Bl(v) || v);
          if (I || (b || b === 0) && (S || S === 0) && !M3.test(g) && v in d)
            k = (y + "").substr((S + "").length), b || (b = 0), H = Jt(g) || (v in fi.units ? fi.units[v] : k), k !== H && (S = $a(n, v, y, H)), this._pt = new Pt(this._pt, I ? Z : d, v, S, (Y ? Ol(S, Y + b) : b) - S, !I && (H === "px" || v === "zIndex") && s.autoRound !== !1 ? z3 : u0), this._pt.u = H || 0, I && X !== g ? (this._pt.b = y, this._pt.e = X, this._pt.r = C3) : k !== H && H !== "%" && (this._pt.b = y, this._pt.r = j3);
          else if (v in d)
            N3.call(this, n, v, y, Y ? Y + g : g);
          else if (v in n)
            this.add(n, v, y || n[v], Y ? Y + g : g, r, f);
          else if (v !== "parseTransform") {
            S0(v, g);
            continue;
          }
          I || (v in d ? B.push(v, 0, d[v]) : typeof n[v] == "function" ? B.push(v, 2, n[v]()) : B.push(v, 1, y || n[v])), m.push(v);
        }
      }
    _ && J4(this);
  },
  render: function(n, s) {
    if (s.tween._time || !O0())
      for (var o = s._pt; o; )
        o.r(n, o.d), o = o._next;
    else
      s.styles.revert();
  },
  get: ha,
  aliases: Vi,
  getSetter: function(n, s, o) {
    var r = Vi[s];
    return r && r.indexOf(",") < 0 && (s = r), s in pa && s !== Xt && (n._gsap.x || ha(n, "x")) ? o && M2 === o ? s === "scale" ? G3 : Z3 : (M2 = o || {}) && (s === "scale" ? L3 : _3) : n.style && !x0(n.style[s]) ? J3 : ~s.indexOf("-") ? O3 : C0(n, s);
  },
  core: {
    _removeProperty: qa,
    _getMatrix: G0
  }
};
Vt.utils.checkPrefix = Bl;
Vt.core.getStyleSaver = _4;
(function(c, n, s, o) {
  var r = Ft(c + "," + n + "," + s, function(f) {
    pa[f] = 1;
  });
  Ft(n, function(f) {
    fi.units[f] = "deg", N4[f] = 1;
  }), Vi[r[13]] = c + "," + n, Ft(o, function(f) {
    var m = f.split(":");
    Vi[m[1]] = r[m[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Ft("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(c) {
  fi.units[c] = "px";
});
Vt.registerPlugin(I4);
var Xe = Vt.registerPlugin(I4) || Vt;
Xe.core.Tween;
const er = {
  hover: {
    squashDuration: 0.06,
    squashScaleX: 1.045,
    squashScaleY: 0.96,
    squashY: -1,
    reboundDuration: 0.42,
    targetScaleX: 1.025,
    targetScaleY: 1.025,
    targetY: -2,
    ease: "elastic.out(1.25, 0.42)"
  },
  press: {
    duration: 0.07,
    scaleX: 1.04,
    scaleY: 0.92,
    y: 1,
    ease: "power2.out"
  },
  activate: {
    squashDuration: 0.055,
    squashScaleX: 1.06,
    squashScaleY: 0.92,
    squashY: 1,
    reboundDuration: 0.48,
    ease: "elastic.out(1.4, 0.35)"
  },
  rest: {
    duration: 0.26,
    ease: "power3.out"
  }
};
function en() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Xu(c) {
  if (!c) return null;
  if (Xe.killTweensOf(c), en())
    return Xe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: n } = er, s = Xe.timeline();
  return s.to(c, {
    scaleX: n.squashScaleX,
    scaleY: n.squashScaleY,
    y: n.squashY,
    duration: n.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: n.targetScaleX,
    scaleY: n.targetScaleY,
    y: n.targetY,
    duration: n.reboundDuration,
    ease: n.ease,
    transformOrigin: "center center"
  }), s;
}
function m0(c) {
  if (!c) return null;
  if (Xe.killTweensOf(c), en())
    return Xe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: n } = er;
  return Xe.to(c, {
    scaleX: n.scaleX,
    scaleY: n.scaleY,
    y: n.y,
    duration: n.duration,
    ease: n.ease,
    transformOrigin: "center center"
  });
}
function K4(c, n = !1) {
  if (!c) return null;
  if (Xe.killTweensOf(c), en())
    return Xe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: s, hover: o } = er, r = n ? o.targetScaleX : 1, f = n ? o.targetScaleY : 1, m = n ? o.targetY : 0, d = Xe.timeline();
  return d.to(c, {
    scaleX: s.squashScaleX,
    scaleY: s.squashScaleY,
    y: s.squashY,
    duration: s.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: r,
    scaleY: f,
    y: m,
    duration: s.reboundDuration,
    ease: s.ease,
    transformOrigin: "center center"
  }), d;
}
function Vu(c) {
  if (!c) return null;
  if (Xe.killTweensOf(c), en())
    return Xe.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: n } = er;
  return Xe.to(c, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: n.duration,
    ease: n.ease,
    transformOrigin: "center center"
  });
}
const Wf = {
  palette: {
    focusRing: "rgba(252, 255, 32, 0.55)"
  },
  typography: {
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif'
  },
  radii: {
    pill: "9999px"
  }
};
P.forwardRef(function({
  variant: n = "primary",
  size: s = "fat",
  label: o,
  children: r,
  onClick: f,
  className: m,
  style: d,
  disabled: p = !1,
  ariaLabel: y,
  leadingIcon: g,
  trailingIcon: b,
  selected: S = !1,
  onMouseEnter: R,
  onMouseLeave: C
}, v) {
  const [k, H] = P.useState(!1), [Y, I] = P.useState(!1), [D, Z] = P.useState(!1), K = P.useRef(null), _ = P.useRef(S), B = P.useCallback(
    (V) => {
      K.current = V, typeof v == "function" ? v(V) : v && (v.current = V);
    },
    [v]
  );
  P.useEffect(() => {
    const V = _.current;
    _.current = S, !(p || !K.current) && (S && !V ? Xu(K.current) : !S && V && !k && Vu(K.current));
  }, [S, p, k]), P.useEffect(() => () => {
    K.current && Xe.killTweensOf(K.current);
  }, []);
  const X = {
    sm: {
      minHeight: "36px",
      padding: "8px 18px",
      fontSize: "14px",
      fontWeight: 600,
      letterSpacing: "-0.012em",
      gap: "6px"
    },
    md: {
      minHeight: "44px",
      padding: "10px 24px",
      fontSize: "16px",
      fontWeight: 600,
      letterSpacing: "-0.016em",
      gap: "8px"
    },
    lg: {
      minHeight: "52px",
      padding: "12px 28px",
      fontSize: "17px",
      fontWeight: 700,
      letterSpacing: "-0.020em",
      gap: "10px"
    },
    fat: {
      minHeight: "56px",
      padding: "14px 32px",
      fontSize: "18px",
      fontWeight: 700,
      letterSpacing: "-0.024em",
      gap: "12px"
    }
  }, q = X[s] ?? X.fat, ne = S || k || Y;
  let ce = "#FCFF20";
  const ge = "#000000";
  let de = "1px solid rgba(0, 0, 0, 0.12)", re = "0 3px 12px rgba(252, 255, 32, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.5)";
  n === "primary" ? p ? (ce = "rgba(252, 255, 32, 0.3)", de = "1px solid rgba(0, 0, 0, 0.08)", re = "none") : ne ? (ce = "#FFFFFF", re = "0 4px 18px rgba(255, 255, 255, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.8)") : ce = "linear-gradient(180deg, #fdfd5e 0%, #FCFF20 100%)" : n === "secondary" ? (ce = ne ? "#f5f5f7" : "#FFFFFF", de = "1px solid rgba(0, 0, 0, 0.12)", re = ne ? "0 4px 16px rgba(255, 255, 255, 0.5)" : "0 2px 8px rgba(0, 0, 0, 0.1)") : n === "frosted" ? (ce = ne ? "rgba(255, 255, 255, 0.45)" : "rgba(252, 255, 32, 0.25)", de = "1px solid rgba(0, 0, 0, 0.15)", re = "0 4px 20px rgba(0, 0, 0, 0.2)") : n === "outline" && (ce = ne ? "#FFFFFF" : "transparent", de = "2px solid #FCFF20", re = "none"), D && !p && (re = `${re ? `${re}, ` : ""}0 0 0 4px ${Wf.palette.focusRing}`);
  const F = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: q.minHeight,
    padding: q.padding,
    borderRadius: Wf.radii.pill,
    fontFamily: Wf.typography.headlineFontFamily,
    fontSize: q.fontSize,
    fontWeight: q.fontWeight,
    letterSpacing: q.letterSpacing,
    lineHeight: 1.2,
    color: p ? "rgba(0, 0, 0, 0.35)" : ge,
    background: ce,
    border: de,
    boxShadow: re,
    transformOrigin: "center center",
    willChange: "transform",
    gap: q.gap,
    cursor: p ? "not-allowed" : "pointer",
    outline: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    WebkitTapHighlightColor: "transparent",
    transition: "background 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease",
    textDecoration: "none",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    boxSizing: "border-box",
    ...d
  };
  return /* @__PURE__ */ T.jsxs(
    "button",
    {
      ref: B,
      type: "button",
      className: `modern-flash-theme-apple-button ${m ?? ""}`.trim(),
      style: F,
      onClick: () => {
        p || (K4(K.current, k || S), f == null || f());
      },
      onMouseEnter: (V) => {
        p || (H(!0), Xu(K.current)), R == null || R(V);
      },
      onMouseLeave: (V) => {
        H(!1), I(!1), !p && !S && Vu(K.current), C == null || C(V);
      },
      onMouseDown: () => {
        p || (I(!0), m0(K.current));
      },
      onMouseUp: () => {
        p || I(!1);
      },
      onKeyDown: (V) => {
        !p && (V.key === "Enter" || V.key === " ") && (I(!0), m0(K.current));
      },
      onKeyUp: (V) => {
        !p && (V.key === "Enter" || V.key === " ") && I(!1);
      },
      onFocus: (V) => Z(!0),
      onBlur: () => Z(!1),
      disabled: p,
      role: S !== void 0 ? "menuitem" : void 0,
      "aria-selected": S,
      "aria-label": y ?? (typeof o == "string" ? o : void 0),
      children: [
        g && /* @__PURE__ */ T.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: g }),
        /* @__PURE__ */ T.jsx(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: o ?? r
          }
        ),
        b && /* @__PURE__ */ T.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: b })
      ]
    }
  );
});
const Ou = {
  palette: {
    primary: "#c26d1f",
    primaryHover: "#d9822b",
    secondary: "#2a211b",
    secondaryHover: "#3a2e26",
    textPrimary: "#f5efe0",
    border: "#14100d",
    focusRing: "#b45309"
  },
  typography: {
    fontFamily: 'Georgia, "Times New Roman", Times, serif'
  },
  radii: {
    md: "6px"
  },
  shadows: {
    subtle: "2px 2px 0px 0px #2b2118",
    insetBevel: "inset 0 1px 0 rgba(255, 252, 240, 0.14)"
  }
};
P.forwardRef(
  function({
    variant: n = "primary",
    size: s = "md",
    label: o,
    children: r,
    onClick: f,
    className: m,
    style: d,
    disabled: p = !1,
    ariaLabel: y,
    leadingIcon: g,
    trailingIcon: b,
    selected: S = !1,
    onMouseEnter: R,
    onMouseLeave: C
  }, v) {
    const [k, H] = P.useState(!1), [Y, I] = P.useState(!1), [D, Z] = P.useState(!1), K = P.useRef(null), _ = P.useCallback(
      (E) => {
        K.current = E, typeof v == "function" ? v(E) : v && (v.current = E);
      },
      [v]
    );
    P.useEffect(() => {
      const E = K.current;
      return () => {
        E && Xe.killTweensOf(E);
      };
    }, []);
    const B = (E) => {
      const A = K.current;
      if (!(!A || p)) {
        if (Xe.killTweensOf(A), en()) {
          Xe.set(A, { x: 0, y: 0 });
          return;
        }
        Xe.to(A, {
          x: E ? 2 : 0,
          y: E ? 2 : 0,
          duration: E ? 0.06 : 0.14,
          ease: "power2.out"
        });
      }
    }, X = {
      sm: {
        minHeight: "44px",
        padding: "6px 14px",
        fontSize: "13px",
        fontWeight: 700,
        gap: "6px"
      },
      md: {
        minHeight: "44px",
        padding: "10px 18px",
        fontSize: "15px",
        fontWeight: 700,
        gap: "8px"
      },
      lg: {
        minHeight: "50px",
        padding: "12px 24px",
        fontSize: "17px",
        fontWeight: 700,
        gap: "10px"
      },
      fat: {
        minHeight: "54px",
        padding: "14px 28px",
        fontSize: "18px",
        fontWeight: 700,
        gap: "10px"
      }
    }, q = X[s] ?? X.md, { palette: ne, typography: ce } = Ou, de = S ? {
      background: ne.primary,
      color: "#fffdf7",
      borderColor: ne.border
    } : n === "secondary" ? {
      background: k ? ne.secondaryHover : ne.secondary,
      color: ne.textPrimary,
      borderColor: ne.border
    } : n === "outline" ? {
      background: k ? "rgba(42, 33, 27, 0.85)" : "#1c1612",
      color: ne.textPrimary,
      borderColor: ne.border
    } : {
      background: k ? ne.primaryHover : ne.primary,
      color: "#fffdf7",
      borderColor: ne.border
    }, re = {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: q.gap,
      minHeight: q.minHeight,
      padding: q.padding,
      margin: 0,
      boxSizing: "border-box",
      borderRadius: Ou.radii.md,
      border: `2px solid ${de.borderColor}`,
      background: de.background,
      color: de.color,
      fontFamily: ce.fontFamily,
      fontSize: q.fontSize,
      fontWeight: q.fontWeight,
      lineHeight: 1.25,
      letterSpacing: "0.01em",
      cursor: p ? "not-allowed" : "pointer",
      opacity: p ? 0.5 : 1,
      boxShadow: Y ? "inset 0 2px 3px rgba(35, 26, 20, 0.35), 1px 1px 0px 0px #2b2118" : `${Ou.shadows.insetBevel}, ${Ou.shadows.subtle}`,
      outline: D ? `3px solid ${ne.focusRing}` : "none",
      outlineOffset: 3,
      userSelect: "none",
      ...d
    }, F = (E) => {
      p || H(!0), R == null || R(E);
    }, V = (E) => {
      H(!1), Y && (I(!1), B(!1)), C == null || C(E);
    }, ee = () => {
      p || (I(!0), B(!0));
    }, Te = () => {
      Y && (I(!1), B(!1));
    }, pe = (E) => {
      E.currentTarget.matches(":focus-visible") && Z(!0);
    }, We = () => {
      Z(!1), Y && (I(!1), B(!1));
    }, lt = (E) => {
      !p && (E.key === "Enter" || E.key === " ") && (I(!0), B(!0));
    }, Yt = (E) => {
      (E.key === "Enter" || E.key === " ") && (I(!1), B(!1));
    };
    return /* @__PURE__ */ T.jsxs(
      "button",
      {
        ref: _,
        type: "button",
        disabled: p,
        "aria-label": y,
        "aria-pressed": S || void 0,
        className: m,
        style: re,
        onClick: p ? void 0 : f,
        onMouseEnter: F,
        onMouseLeave: V,
        onPointerDown: ee,
        onPointerUp: Te,
        onFocus: pe,
        onBlur: We,
        onKeyDown: lt,
        onKeyUp: Yt,
        children: [
          g,
          r ?? o,
          b
        ]
      }
    );
  }
);
const L0 = {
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
}, Cl = Object.fromEntries(
  L0.sounds.map((c) => [c.id, c])
);
let jt = null, Is = null, Bs = !0;
function P3() {
  if (typeof window > "u") return null;
  if (!jt) {
    const c = window.AudioContext || window.webkitAudioContext;
    if (c) {
      jt = new c();
      const n = jt.createDynamicsCompressor();
      n.threshold.setValueAtTime(-10, jt.currentTime), n.knee.setValueAtTime(8, jt.currentTime), n.ratio.setValueAtTime(4, jt.currentTime), n.attack.setValueAtTime(3e-3, jt.currentTime), n.release.setValueAtTime(0.2, jt.currentTime), n.connect(jt.destination), Is = jt.createGain(), Is.gain.setValueAtTime(Bs ? 0 : 0.8, jt.currentTime), Is.connect(n);
    }
  }
  return jt && jt.state === "suspended" && jt.resume().catch(() => {
  }), jt;
}
function L2(c) {
  return Bs = c, Is && jt && Is.gain.setValueAtTime(Bs ? 0 : 0.8, jt.currentTime), Bs || P3(), Bs;
}
const _2 = "modern_flash_sound_muted";
class X3 {
  constructor() {
    wi(this, "audioCtx", null);
    wi(this, "masterGain", null);
    wi(this, "compressor", null);
    wi(this, "bufferCache", /* @__PURE__ */ new Map());
    wi(this, "pendingFetches", /* @__PURE__ */ new Map());
    wi(this, "activeInstances", /* @__PURE__ */ new Set());
    wi(this, "categoryGains", /* @__PURE__ */ new Map());
    wi(this, "masterVolume", 0.8);
    wi(this, "basePath", "");
    wi(this, "muted", !1);
    wi(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(_2) === "true" && (this.muted = !0, L2(!0));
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
      const o = s.createGain();
      o.gain.setValueAtTime(1, s.currentTime), o.connect(this.masterGain), this.categoryGains.set(n, o);
    }
    return this.categoryGains.get(n) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(n) {
    const s = Cl[n];
    if (!s)
      return console.warn(`[Modern Flash Sound] Sound id "${n}" not found in catalog.`), null;
    if (this.bufferCache.has(s.path))
      return this.bufferCache.get(s.path);
    if (this.pendingFetches.has(s.path))
      return this.pendingFetches.get(s.path);
    const o = (async () => {
      try {
        const r = this.getAudioContext();
        if (!r) return null;
        const f = this.basePath ? `${this.basePath}${s.path}` : s.path, m = await fetch(f);
        if (!m.ok)
          throw new Error(`HTTP ${m.status} loading ${f}`);
        const d = await m.arrayBuffer(), p = await r.decodeAudioData(d);
        return this.bufferCache.set(s.path, p), p;
      } catch (r) {
        return console.warn(`[Modern Flash Sound] Failed to load "${s.path}":`, r), null;
      } finally {
        this.pendingFetches.delete(s.path);
      }
    })();
    return this.pendingFetches.set(s.path, o), o;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(n) {
    const s = Object.keys(Cl).filter(
      (o) => Cl[o].category === n
    );
    await Promise.all(s.map((o) => this.loadSound(o)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(n, s = {}) {
    const o = this.getAudioContext();
    if (!o || this.isMuted()) return null;
    const r = await this.loadSound(n);
    if (!r) return null;
    const f = Cl[n], m = this.getCategoryGain(f.category);
    if (!m) return null;
    const d = o.currentTime, p = o.createBufferSource();
    p.buffer = r, p.loop = s.loop ?? !1, s.playbackRate !== void 0 && p.playbackRate.setValueAtTime(s.playbackRate, d);
    const y = o.createGain(), g = Math.max(0, Math.min(1, s.volume ?? 1));
    y.gain.setValueAtTime(g, d);
    let b;
    s.pan !== void 0 && typeof o.createStereoPanner == "function" ? (b = o.createStereoPanner(), b.pan.setValueAtTime(Math.max(-1, Math.min(1, s.pan)), d), p.connect(y), y.connect(b), b.connect(m)) : (p.connect(y), y.connect(m));
    const S = {
      source: p,
      gainNode: y,
      pannerNode: b,
      stop: () => {
        try {
          p.stop(), p.disconnect();
        } catch {
        }
        this.activeInstances.delete(S);
      }
    };
    return p.onended = () => {
      var R;
      this.activeInstances.delete(S), (R = s.onEnded) == null || R.call(s);
    }, this.activeInstances.add(S), p.start(d, Math.max(0, s.offset ?? 0)), S;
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
    if (this.muted = n, L2(n), typeof window < "u")
      try {
        window.localStorage.setItem(_2, String(n));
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
    const o = this.getCategoryGain(n);
    o && this.audioCtx && o.gain.setValueAtTime(Math.max(0, Math.min(1, s)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return L0;
  }
  getCatalog() {
    return Cl;
  }
}
const Xa = new X3();
function h0(c, n) {
  return Xa.play(c, n);
}
function V3(c) {
  return Xa.loadSound(c);
}
function W3() {
  return Xa.toggleMuted();
}
function Y2() {
  return Xa.isMuted();
}
function Q3() {
  const [c, n] = P.useState(() => Y2()), [s, o] = P.useState(() => Xa.getMasterVolume());
  P.useEffect(() => (n(Y2()), Xa.subscribeMuteChange(n)), []);
  const r = P.useCallback(() => {
    const d = W3();
    return n(d), d;
  }, []), f = P.useCallback((d) => {
    const p = Xa.setMuted(d);
    return n(p), p;
  }, []), m = P.useCallback((d) => {
    Xa.setMasterVolume(d), o(d);
  }, []);
  return {
    play: h0,
    preload: V3,
    isMuted: c,
    toggleMuted: r,
    setMuted: f,
    masterVolume: s,
    setMasterVolume: m,
    manifest: L0,
    catalog: Cl
  };
}
var q3 = X2(), Qf = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var H2;
function $3() {
  return H2 || (H2 = 1, (function(c) {
    (function() {
      var n = {}.hasOwnProperty;
      function s() {
        for (var f = "", m = 0; m < arguments.length; m++) {
          var d = arguments[m];
          d && (f = r(f, o(d)));
        }
        return f;
      }
      function o(f) {
        if (typeof f == "string" || typeof f == "number")
          return f;
        if (typeof f != "object")
          return "";
        if (Array.isArray(f))
          return s.apply(null, f);
        if (f.toString !== Object.prototype.toString && !f.toString.toString().includes("[native code]"))
          return f.toString();
        var m = "";
        for (var d in f)
          n.call(f, d) && f[d] && (m = r(m, d));
        return m;
      }
      function r(f, m) {
        return m ? f ? f + " " + m : f + m : f;
      }
      c.exports ? (s.default = s, c.exports = s) : window.classNames = s;
    })();
  })(Qf)), Qf.exports;
}
var e8 = $3();
const A4 = /* @__PURE__ */ p0(e8);
var Zu = { exports: {} }, Gu = { exports: {} }, qf, B2;
function t8() {
  if (B2) return qf;
  B2 = 1;
  var c = 1e3, n = c * 60, s = n * 60, o = s * 24, r = o * 365.25;
  qf = function(y, g) {
    g = g || {};
    var b = typeof y;
    if (b === "string" && y.length > 0)
      return f(y);
    if (b === "number" && isNaN(y) === !1)
      return g.long ? d(y) : m(y);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(y)
    );
  };
  function f(y) {
    if (y = String(y), !(y.length > 100)) {
      var g = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        y
      );
      if (g) {
        var b = parseFloat(g[1]), S = (g[2] || "ms").toLowerCase();
        switch (S) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return b * r;
          case "days":
          case "day":
          case "d":
            return b * o;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return b * s;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return b * n;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return b * c;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return b;
          default:
            return;
        }
      }
    }
  }
  function m(y) {
    return y >= o ? Math.round(y / o) + "d" : y >= s ? Math.round(y / s) + "h" : y >= n ? Math.round(y / n) + "m" : y >= c ? Math.round(y / c) + "s" : y + "ms";
  }
  function d(y) {
    return p(y, o, "day") || p(y, s, "hour") || p(y, n, "minute") || p(y, c, "second") || y + " ms";
  }
  function p(y, g, b) {
    if (!(y < g))
      return y < g * 1.5 ? Math.floor(y / g) + " " + b : Math.ceil(y / g) + " " + b + "s";
  }
  return qf;
}
var N2;
function i8() {
  return N2 || (N2 = 1, (function(c, n) {
    n = c.exports = r.debug = r.default = r, n.coerce = p, n.disable = m, n.enable = f, n.enabled = d, n.humanize = t8(), n.names = [], n.skips = [], n.formatters = {};
    var s;
    function o(y) {
      var g = 0, b;
      for (b in y)
        g = (g << 5) - g + y.charCodeAt(b), g |= 0;
      return n.colors[Math.abs(g) % n.colors.length];
    }
    function r(y) {
      function g() {
        if (g.enabled) {
          var b = g, S = +/* @__PURE__ */ new Date(), R = S - (s || S);
          b.diff = R, b.prev = s, b.curr = S, s = S;
          for (var C = new Array(arguments.length), v = 0; v < C.length; v++)
            C[v] = arguments[v];
          C[0] = n.coerce(C[0]), typeof C[0] != "string" && C.unshift("%O");
          var k = 0;
          C[0] = C[0].replace(/%([a-zA-Z%])/g, function(Y, I) {
            if (Y === "%%") return Y;
            k++;
            var D = n.formatters[I];
            if (typeof D == "function") {
              var Z = C[k];
              Y = D.call(b, Z), C.splice(k, 1), k--;
            }
            return Y;
          }), n.formatArgs.call(b, C);
          var H = g.log || n.log || console.log.bind(console);
          H.apply(b, C);
        }
      }
      return g.namespace = y, g.enabled = n.enabled(y), g.useColors = n.useColors(), g.color = o(y), typeof n.init == "function" && n.init(g), g;
    }
    function f(y) {
      n.save(y), n.names = [], n.skips = [];
      for (var g = (typeof y == "string" ? y : "").split(/[\s,]+/), b = g.length, S = 0; S < b; S++)
        g[S] && (y = g[S].replace(/\*/g, ".*?"), y[0] === "-" ? n.skips.push(new RegExp("^" + y.substr(1) + "$")) : n.names.push(new RegExp("^" + y + "$")));
    }
    function m() {
      n.enable("");
    }
    function d(y) {
      var g, b;
      for (g = 0, b = n.skips.length; g < b; g++)
        if (n.skips[g].test(y))
          return !1;
      for (g = 0, b = n.names.length; g < b; g++)
        if (n.names[g].test(y))
          return !0;
      return !1;
    }
    function p(y) {
      return y instanceof Error ? y.stack || y.message : y;
    }
  })(Gu, Gu.exports)), Gu.exports;
}
var U2;
function a8() {
  return U2 || (U2 = 1, (function(c, n) {
    n = c.exports = i8(), n.log = r, n.formatArgs = o, n.save = f, n.load = m, n.useColors = s, n.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : d(), n.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function s() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    n.formatters.j = function(p) {
      try {
        return JSON.stringify(p);
      } catch (y) {
        return "[UnexpectedJSONParseError]: " + y.message;
      }
    };
    function o(p) {
      var y = this.useColors;
      if (p[0] = (y ? "%c" : "") + this.namespace + (y ? " %c" : " ") + p[0] + (y ? "%c " : " ") + "+" + n.humanize(this.diff), !!y) {
        var g = "color: " + this.color;
        p.splice(1, 0, g, "color: inherit");
        var b = 0, S = 0;
        p[0].replace(/%[a-zA-Z%]/g, function(R) {
          R !== "%%" && (b++, R === "%c" && (S = b));
        }), p.splice(S, 0, g);
      }
    }
    function r() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function f(p) {
      try {
        p == null ? n.storage.removeItem("debug") : n.storage.debug = p;
      } catch {
      }
    }
    function m() {
      var p;
      try {
        p = n.storage.debug;
      } catch {
      }
      return !p && typeof process < "u" && "env" in process && (p = process.env.DEBUG), p;
    }
    n.enable(m());
    function d() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Zu, Zu.exports)), Zu.exports;
}
var $f, D2;
function n8() {
  if (D2) return $f;
  D2 = 1;
  var c = a8()("jsonp");
  $f = o;
  var n = 0;
  function s() {
  }
  function o(r, f, m) {
    typeof f == "function" && (m = f, f = {}), f || (f = {});
    var d = f.prefix || "__jp", p = f.name || d + n++, y = f.param || "callback", g = f.timeout != null ? f.timeout : 6e4, b = encodeURIComponent, S = document.getElementsByTagName("script")[0] || document.head, R, C;
    g && (C = setTimeout(function() {
      v(), m && m(new Error("Timeout"));
    }, g));
    function v() {
      R.parentNode && R.parentNode.removeChild(R), window[p] = s, C && clearTimeout(C);
    }
    function k() {
      window[p] && v();
    }
    return window[p] = function(H) {
      c("jsonp got", H), v(), m && m(null, H);
    }, r += (~r.indexOf("?") ? "&" : "?") + y + "=" + b(p), r = r.replace("?&", "?"), c('jsonp req "%s"', r), R = document.createElement("script"), R.src = r, S.parentNode.insertBefore(R, S), k;
  }
  return $f;
}
var l8 = n8();
const Ln = /* @__PURE__ */ p0(l8);
var s8 = Object.defineProperty, o8 = Object.defineProperties, u8 = Object.getOwnPropertyDescriptors, Wu = Object.getOwnPropertySymbols, F4 = Object.prototype.hasOwnProperty, P4 = Object.prototype.propertyIsEnumerable, I2 = (c, n, s) => n in c ? s8(c, n, { enumerable: !0, configurable: !0, writable: !0, value: s }) : c[n] = s, ue = (c, n) => {
  for (var s in n || (n = {}))
    F4.call(n, s) && I2(c, s, n[s]);
  if (Wu)
    for (var s of Wu(n))
      P4.call(n, s) && I2(c, s, n[s]);
  return c;
}, me = (c, n) => o8(c, u8(n)), Ye = (c, n) => {
  var s = {};
  for (var o in c)
    F4.call(c, o) && n.indexOf(o) < 0 && (s[o] = c[o]);
  if (c != null && Wu)
    for (var o of Wu(c))
      n.indexOf(o) < 0 && P4.call(c, o) && (s[o] = c[o]);
  return s;
};
function r8(c, n) {
  return P.Children.map(c, (s) => !P.isValidElement(s) || s.props.fill !== void 0 ? s : P.cloneElement(s, { fill: n }));
}
function nt(c) {
  var n = c, {
    bgStyle: s = {},
    borderRadius: o = 0,
    children: r,
    color: f,
    iconFillColor: m = "white",
    round: d = !1,
    size: p = 64
  } = n, y = Ye(n, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const g = r8(r, m);
  return /* @__PURE__ */ T.jsxs("svg", me(ue({ viewBox: "0 0 64 64", width: p, height: p }, y), { children: [
    d ? /* @__PURE__ */ T.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: s }) : /* @__PURE__ */ T.jsx(
      "rect",
      {
        width: "64",
        height: "64",
        rx: o,
        ry: o,
        fill: f,
        style: s
      }
    ),
    g
  ] }));
}
function c8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#1185FE" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class f8 extends Error {
  constructor(n) {
    super(n), this.name = "AssertionError";
  }
}
function Ke(c, n) {
  if (!c)
    throw new f8(n);
}
function He(c) {
  const n = Object.entries(c).filter(([, s]) => s != null).map(([s, o]) => `${encodeURIComponent(s)}=${encodeURIComponent(String(o))}`);
  return n.length > 0 ? `?${n.join("&")}` : "";
}
const m8 = {
  bluesky: "Share on Bluesky",
  email: "Share by email",
  facebook: "Share on Facebook",
  facebookmessenger: "Share in Messenger",
  gab: "Share on Gab",
  hatena: "Share on Hatena",
  instapaper: "Save to Instapaper",
  line: "Share on Line",
  linkedin: "Share on LinkedIn",
  livejournal: "Share on LiveJournal",
  mailru: "Share on Mail.ru",
  ok: "Share on OK",
  pinterest: "Pin on Pinterest",
  pocket: "Save to Pocket",
  reddit: "Share on Reddit",
  telegram: "Share on Telegram",
  threads: "Share on Threads",
  tumblr: "Share on Tumblr",
  twitter: "Share on X",
  viber: "Share on Viber",
  vk: "Share on VK",
  weibo: "Share on Weibo",
  whatsapp: "Share on WhatsApp",
  workplace: "Share on Workplace"
}, h8 = (c) => !!c && (typeof c == "object" || typeof c == "function") && "then" in c && typeof c.then == "function", d8 = (c, n) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - c / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - n / 2
}), p8 = (c, n) => ({
  top: (window.screen.height - n) / 2,
  left: (window.screen.width - c) / 2
});
function g8(c) {
  var n;
  const s = P.Children.toArray(c);
  if (s.length !== 1)
    return;
  const [o] = s;
  if (P.isValidElement(o))
    return o.props.round ? "50%" : (n = o.props.borderRadius) != null ? n : 0;
}
function X4(c) {
  return P.Children.toArray(c).some((n) => typeof n == "string" ? n.trim().length > 0 : typeof n == "number" ? !0 : P.isValidElement(n) ? X4(n.props.children) : !1);
}
function y8(c, n, s) {
  var o = n, { height: r, width: f } = o, m = Ye(o, ["height", "width"]);
  const d = ue({
    height: r,
    width: f,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, m), p = window.open(
    c,
    "",
    Object.keys(d).map((y) => `${y}=${d[y]}`).join(", ")
  );
  if (s) {
    const y = window.setInterval(() => {
      try {
        (p === null || p.closed) && (window.clearInterval(y), s(p));
      } catch (g) {
        console.error(g);
      }
    }, 1e3);
  }
  return p;
}
function Ve(c) {
  var n = c, {
    "aria-label": s,
    "aria-labelledby": o,
    beforeOnClick: r,
    children: f,
    className: m,
    disabled: d,
    disabledStyle: p = { opacity: 0.6 },
    forwardedRef: y,
    htmlTitle: g,
    networkLink: b,
    networkName: S,
    onClick: R,
    onShareWindowClose: C,
    openShareDialogOnClick: v = !0,
    opts: k,
    resetButtonStyle: H = !0,
    style: Y,
    title: I,
    type: D = "button",
    url: Z,
    windowHeight: K = 400,
    windowPosition: _ = "windowCenter",
    windowWidth: B = 550
  } = n, X = Ye(n, [
    "aria-label",
    "aria-labelledby",
    "beforeOnClick",
    "children",
    "className",
    "disabled",
    "disabledStyle",
    "forwardedRef",
    "htmlTitle",
    "networkLink",
    "networkName",
    // deconstructed from ...rest to prevent passing it to the button element
    "onClick",
    "onShareWindowClose",
    "openShareDialogOnClick",
    "opts",
    "resetButtonStyle",
    "style",
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "title",
    // deconstructed from ...rest to prevent passing it to the button element
    "type",
    "url",
    "windowHeight",
    "windowPosition",
    "windowWidth"
  ]);
  const q = g8(f), ne = !s && !o && !X4(f) ? m8[S] : void 0, ce = async (re) => {
    if (d)
      return;
    const F = b(Z, k);
    if (re.preventDefault(), r) {
      const V = r();
      h8(V) && await V;
    }
    if (v) {
      const V = ue({
        height: K,
        width: B
      }, _ === "windowCenter" ? d8(B, K) : p8(B, K));
      y8(F, V, C);
    }
    R && R(re, F);
  }, ge = A4(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!d,
      disabled: !!d
    },
    m
  ), de = ue(ue(H ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: q,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, Y), d && p);
  return /* @__PURE__ */ T.jsx(
    "button",
    me(ue({}, X), {
      "aria-label": s || ne,
      "aria-labelledby": o,
      className: ge,
      disabled: d,
      onClick: ce,
      ref: y,
      style: de,
      title: g,
      type: D,
      children: f
    })
  );
}
function x8(c, { title: n, separator: s }) {
  return Ke(c, "bluesky.url"), "https://bsky.app/intent/compose" + He({
    text: n ? n + s + c : c
  });
}
const V4 = P.forwardRef(
  (c, n) => {
    var s = c, { separator: o, title: r } = s, f = Ye(s, ["separator", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "bluesky",
        networkLink: x8,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
V4.displayName = "BlueskyShareButton";
function b8(c, { subject: n, body: s, separator: o }) {
  return "mailto:" + He({ subject: n, body: s ? s + o + c : c });
}
const T8 = P.forwardRef(
  (c, n) => {
    var s = c, { body: o, separator: r, subject: f } = s, m = Ye(s, ["body", "separator", "subject"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, m), {
        forwardedRef: n,
        networkName: "email",
        networkLink: b8,
        onClick: (d, p) => {
          window.location.href = p;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: f,
          body: o,
          separator: r || " "
        }
      })
    );
  }
);
T8.displayName = "EmailShareButton";
function S8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#0866FF" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function v8(c, { appId: n, redirectUri: s, to: o }) {
  return "https://www.facebook.com/dialog/send" + He({
    link: c,
    redirect_uri: s || c,
    app_id: n,
    to: o
  });
}
const w8 = P.forwardRef((c, n) => {
  var s = c, { appId: o, redirectUri: r, to: f } = s, m = Ye(s, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ T.jsx(
    Ve,
    me(ue({}, m), {
      forwardedRef: n,
      networkName: "facebookmessenger",
      networkLink: v8,
      opts: {
        appId: o,
        redirectUri: r,
        to: f
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
w8.displayName = "FacebookMessengerShareButton";
function E8(c, { hashtag: n }) {
  return Ke(c, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + He({ u: c, hashtag: n });
}
const W4 = P.forwardRef(
  (c, n) => {
    var s = c, { hashtag: o } = s, r = Ye(s, ["hashtag"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "facebook",
        networkLink: E8,
        opts: { hashtag: o },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
W4.displayName = "FacebookShareButton";
function R8() {
  const c = P.useRef(!1);
  return P.useEffect(() => (c.current = !0, () => {
    c.current = !1;
  }), []), P.useCallback(() => c.current, []);
}
function M8(c) {
  var n = c, {
    children: s = (S) => S,
    className: o,
    getCount: r,
    url: f
  } = n, m = Ye(n, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const d = R8(), [p, y] = P.useState(void 0), [g, b] = P.useState(!1);
  return P.useEffect(() => {
    b(!0), r(f, (S) => {
      d() && (y(S), b(!1));
    });
  }, [f]), /* @__PURE__ */ T.jsx("span", me(ue({ className: A4("react-share__ShareCount", o) }, m), { children: !g && p !== void 0 && s(p) }));
}
function _n(c) {
  const n = (s) => /* @__PURE__ */ T.jsx(M8, ue({ getCount: c }, s));
  return n.displayName = `ShareCount(${c.name})`, n;
}
function k8(c, n) {
  const s = `https://graph.facebook.com/?id=${c}&fields=og_object{engagement}`;
  Ln(s, (o, r) => {
    n(
      !o && r && r.og_object && r.og_object.engagement ? r.og_object.engagement.count : void 0
    );
  });
}
_n(k8);
function j8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#00A4DE" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function C8(c, { title: n }) {
  return Ke(c, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${c}&title=${n}`;
}
const Q4 = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "hatena",
        networkLink: C8,
        opts: { title: o },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Q4.displayName = "HatenaShareButton";
function z8(c, n) {
  Ln(
    "https://bookmark.hatenaapis.com/count/entry" + He({
      url: c
    }),
    (o, r) => {
      n(r ?? void 0);
    }
  );
}
_n(z8);
function J8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#1F1F1F" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function O8(c, { title: n, description: s }) {
  return Ke(c, "instapaper.url"), "http://www.instapaper.com/hello2" + He({
    url: c,
    title: n,
    description: s
  });
}
const q4 = P.forwardRef(
  (c, n) => {
    var s = c, { description: o, title: r } = s, f = Ye(s, ["description", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "instapaper",
        networkLink: O8,
        opts: {
          title: r,
          description: o
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
q4.displayName = "InstapaperShareButton";
function Z8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#06C755" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function G8(c, { title: n }) {
  return Ke(c, "line.url"), "https://social-plugins.line.me/lineit/share" + He({
    url: c,
    text: n
  });
}
const $4 = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "line",
        networkLink: G8,
        opts: { title: o },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
$4.displayName = "LineShareButton";
function L8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#0077B5" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function _8(c, { title: n, summary: s, source: o }) {
  return Ke(c, "linkedin.url"), "https://linkedin.com/shareArticle" + He({ url: c, mini: "true", title: n, summary: s, source: o });
}
const ep = P.forwardRef(
  (c, n) => {
    var s = c, { source: o, summary: r, title: f } = s, m = Ye(s, ["source", "summary", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, m), {
        forwardedRef: n,
        networkName: "linkedin",
        networkLink: _8,
        opts: { title: f, summary: r, source: o },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
ep.displayName = "LinkedinShareButton";
function Y8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#00B0EA" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function H8(c, { title: n, description: s }) {
  return Ke(c, "livejournal.url"), "https://www.livejournal.com/update.bml" + He({
    subject: n,
    event: s
  });
}
const tp = P.forwardRef(
  (c, n) => {
    var s = c, { description: o, title: r } = s, f = Ye(s, ["description", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "livejournal",
        networkLink: H8,
        opts: {
          title: r,
          description: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
tp.displayName = "LivejournalShareButton";
function B8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#005FF9" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function N8(c, { title: n, description: s, imageUrl: o }) {
  return Ke(c, "mailru.url"), "https://connect.mail.ru/share" + He({
    url: c,
    title: n,
    description: s,
    image_url: o
  });
}
const ip = P.forwardRef(
  (c, n) => {
    var s = c, { description: o, imageUrl: r, title: f } = s, m = Ye(s, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, m), {
        forwardedRef: n,
        networkName: "mailru",
        networkLink: N8,
        opts: {
          title: f,
          description: o,
          imageUrl: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
ip.displayName = "MailruShareButton";
function U8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#FF7700" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function D8(c, { title: n, description: s, image: o }) {
  return Ke(c, "ok.url"), "https://connect.ok.ru/offer" + He({
    url: c,
    title: n,
    description: s,
    imageUrl: o
  });
}
const ap = P.forwardRef(
  (c, n) => {
    var s = c, { description: o, image: r, title: f } = s, m = Ye(s, ["description", "image", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, m), {
        forwardedRef: n,
        networkName: "ok",
        networkLink: D8,
        opts: {
          title: f,
          description: o,
          image: r
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
ap.displayName = "OKShareButton";
function I8(c, n) {
  window.OK || (window.OK = {
    Share: {
      count: function(f, m) {
        var d, p;
        (p = (d = window.OK.callbacks)[f]) == null || p.call(d, m);
      }
    },
    callbacks: []
  });
  const s = "https://connect.ok.ru/dk", o = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(r, f) {
      var m, d;
      const p = r === "" ? 0 : parseInt(r.replace("react-share-", ""), 10);
      (d = (m = window.OK.callbacks)[p]) == null || d.call(m, f === "" ? void 0 : parseInt(f, 10));
    }
  }, window.OK.callbacks.push(n), Ln(
    s + He({
      "st.cmd": "extLike",
      uid: `react-share-${o}`,
      ref: c
    })
  );
}
_n(I8);
function K8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#E60023" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function A8(c, { media: n, description: s, pinId: o }) {
  return o ? `https://pinterest.com/pin/${o}/repin/x/` : (Ke(c, "pinterest.url"), Ke(n, "pinterest.media"), "https://pinterest.com/pin/create/button/" + He({
    url: c,
    media: n,
    description: s
  }));
}
const np = P.forwardRef(
  (c, n) => {
    var s = c, { description: o, media: r, pinId: f } = s, m = Ye(s, ["description", "media", "pinId"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, m), {
        forwardedRef: n,
        networkName: "pinterest",
        networkLink: A8,
        opts: {
          media: r,
          description: o,
          pinId: f
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
np.displayName = "PinterestShareButton";
function F8(c, n) {
  Ln(
    "https://api.pinterest.com/v1/urls/count.json" + He({
      url: c
    }),
    (o, r) => {
      n(r ? r.count : void 0);
    }
  );
}
_n(F8);
function P8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#EF3F56" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function X8(c, { title: n }) {
  return Ke(c, "pocket.url"), "https://getpocket.com/save" + He({
    url: c,
    title: n
  });
}
const lp = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "pocket",
        networkLink: X8,
        opts: { title: o },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
lp.displayName = "PocketShareButton";
function V8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#FF4500" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function W8(c, { title: n }) {
  return Ke(c, "reddit.url"), "https://www.reddit.com/submit" + He({
    url: c,
    title: n
  });
}
const sp = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "reddit",
        networkLink: W8,
        opts: { title: o },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
sp.displayName = "RedditShareButton";
function Q8(c, { title: n }) {
  return Ke(c, "gab.url"), "https://gab.com/compose" + He({
    url: c,
    text: n
  });
}
const op = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "gab",
        networkLink: Q8,
        opts: { title: o },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
op.displayName = "GabShareButton";
function q8(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#00d178" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function $8(c, n) {
  const s = `https://www.reddit.com/api/info.json?limit=1&url=${c}`;
  Ln(s, { param: "jsonp" }, (o, r) => {
    n(
      !o && r && r.data && r.data.children.length > 0 && r.data.children[0].data.score ? r.data.children[0].data.score : void 0
    );
  });
}
_n($8);
function e6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#26A5E4" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function t6(c, { title: n }) {
  return Ke(c, "telegram.url"), "https://telegram.me/share/url" + He({
    url: c,
    text: n
  });
}
const up = P.forwardRef(
  (c, n) => {
    var s = c, { title: o } = s, r = Ye(s, ["title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, r), {
        forwardedRef: n,
        networkName: "telegram",
        networkLink: t6,
        opts: { title: o },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
up.displayName = "TelegramShareButton";
function i6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#000000" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function a6(c, { title: n }) {
  return Ke(c, "threads.url"), "https://threads.net/intent/post" + He({
    url: c,
    text: n
  });
}
const rp = P.forwardRef(
  (c, n) => {
    var s = c, { hashtags: o, related: r, title: f, via: m } = s, d = Ye(s, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, d), {
        forwardedRef: n,
        networkName: "threads",
        networkLink: a6,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
rp.displayName = "ThreadsShareButton";
function n6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#36465D" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function l6(c, {
  title: n,
  caption: s,
  tags: o,
  posttype: r
}) {
  return Ke(c, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + He({
    canonicalUrl: c,
    title: n,
    caption: s,
    tags: o,
    posttype: r
  });
}
const cp = P.forwardRef(
  (c, n) => {
    var s = c, { caption: o, posttype: r, tags: f, title: m } = s, d = Ye(s, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, d), {
        forwardedRef: n,
        networkName: "tumblr",
        networkLink: l6,
        opts: {
          title: m,
          tags: (f || []).join(","),
          caption: o,
          posttype: r || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
cp.displayName = "TumblrShareButton";
function s6(c, n) {
  return Ln(
    "https://api.tumblr.com/v2/share/stats" + He({
      url: c
    }),
    (o, r) => {
      n(!o && r && r.response ? r.response.note_count : void 0);
    }
  );
}
_n(s6);
function o6(c, {
  title: n,
  via: s,
  hashtags: o = [],
  related: r = []
}) {
  return Ke(c, "x.url"), Ke(Array.isArray(o), "x.hashtags is not an array"), Ke(Array.isArray(r), "x.related is not an array"), "https://twitter.com/intent/tweet" + He({
    url: c,
    text: n,
    via: s,
    hashtags: o.length > 0 ? o.join(",") : void 0,
    related: r.length > 0 ? r.join(",") : void 0
  });
}
const fp = P.forwardRef(
  (c, n) => {
    var s = c, { hashtags: o, related: r, title: f, via: m } = s, d = Ye(s, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, d), {
        forwardedRef: n,
        networkName: "twitter",
        networkLink: o6,
        opts: {
          hashtags: o,
          title: f,
          via: m,
          related: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
fp.displayName = "XShareButton";
const mp = P.forwardRef((c, n) => /* @__PURE__ */ T.jsx(fp, me(ue({}, c), { ref: n })));
mp.displayName = "TwitterShareButton";
function u6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#7360F2" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function r6(c, { title: n, separator: s }) {
  return Ke(c, "viber.url"), "viber://forward" + He({
    text: n ? n + s + c : c
  });
}
const hp = P.forwardRef(
  (c, n) => {
    var s = c, { separator: o, title: r } = s, f = Ye(s, ["separator", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "viber",
        networkLink: r6,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
hp.displayName = "ViberShareButton";
function c6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#0077FF" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function f6(c, { title: n, image: s, noParse: o, noVkLinks: r }) {
  return Ke(c, "vk.url"), "https://vk.com/share.php" + He({
    url: c,
    title: n,
    image: s,
    noparse: o ? 1 : 0,
    no_vk_links: r ? 1 : 0
  });
}
const dp = P.forwardRef(
  (c, n) => {
    var s = c, { image: o, noParse: r, noVkLinks: f, title: m } = s, d = Ye(s, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, d), {
        forwardedRef: n,
        networkName: "vk",
        networkLink: f6,
        opts: {
          title: m,
          image: o,
          noParse: r,
          noVkLinks: f
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
dp.displayName = "VKShareButton";
function m6(c, n) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (r, f) => {
      var m, d;
      return (d = (m = window.VK.callbacks) == null ? void 0 : m[r]) == null ? void 0 : d.call(m, f);
    }
  }, window.VK.callbacks = [];
  const s = "https://vk.com/share.php", o = window.VK.callbacks.length;
  return window.VK.callbacks.push(n), Ln(
    s + He({
      act: "count",
      index: o,
      url: c
    })
  );
}
_n(m6);
function h6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#E6162D" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function d6(c, { title: n, image: s }) {
  return Ke(c, "weibo.url"), "http://service.weibo.com/share/share.php" + He({
    url: c,
    title: n,
    pic: s
  });
}
const pp = P.forwardRef(
  (c, n) => {
    var s = c, { image: o, title: r } = s, f = Ye(s, ["image", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "weibo",
        networkLink: d6,
        opts: {
          title: r,
          image: o
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
pp.displayName = "WeiboShareButton";
function p6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#25D366" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function g6(c, { title: n, separator: s }) {
  return Ke(c, "whatsapp.url"), "https://api.whatsapp.com/send" + He({
    text: n ? n + s + c : c
  });
}
const gp = P.forwardRef(
  (c, n) => {
    var s = c, { separator: o, title: r } = s, f = Ye(s, ["separator", "title"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "whatsapp",
        networkLink: g6,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
gp.displayName = "WhatsappShareButton";
function y6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#4526CE" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function x6(c, { quote: n, hashtag: s }) {
  return Ke(c, "workplace.url"), "https://work.facebook.com/sharer.php" + He({
    u: c,
    quote: n,
    hashtag: s
  });
}
const yp = P.forwardRef(
  (c, n) => {
    var s = c, { hashtag: o, quote: r } = s, f = Ye(s, ["hashtag", "quote"]);
    return /* @__PURE__ */ T.jsx(
      Ve,
      me(ue({}, f), {
        forwardedRef: n,
        networkName: "workplace",
        networkLink: x6,
        opts: {
          quote: r,
          hashtag: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
yp.displayName = "WorkplaceShareButton";
function b6(c) {
  return /* @__PURE__ */ T.jsx(nt, me(ue({ color: "#000000" }, c), { children: /* @__PURE__ */ T.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const T6 = "Modern Flash", S6 = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", v6 = "/modern-flash-og.png", _0 = "https://modern-flash.pro", w6 = (c) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", c), () => window.removeEventListener("popstate", c)), E6 = () => typeof window < "u" ? window.location.href : _0, R6 = () => _0, xp = [
  {
    name: "WhatsApp",
    Button: gp,
    Icon: p6,
    getProps: (c, n) => ({ url: c, title: n, separator: " - " })
  },
  {
    name: "Facebook",
    Button: W4,
    Icon: S8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Twitter",
    Button: mp,
    Icon: b6,
    getProps: (c, n, s) => ({ url: c, title: `${n} - ${s}` })
  },
  {
    name: "LinkedIn",
    Button: ep,
    Icon: L8,
    getProps: (c, n, s) => ({ url: c, title: n, summary: s })
  },
  {
    name: "Reddit",
    Button: sp,
    Icon: V8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Telegram",
    Button: up,
    Icon: e6,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Bluesky",
    Button: V4,
    Icon: c8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Threads",
    Button: rp,
    Icon: i6,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Pinterest",
    Button: np,
    Icon: K8,
    getProps: (c, n, s, o) => ({ url: c, media: o, description: n })
  },
  {
    name: "Pocket",
    Button: lp,
    Icon: P8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Tumblr",
    Button: cp,
    Icon: n6,
    getProps: (c, n, s) => ({ url: c, title: n, caption: s })
  },
  {
    name: "Line",
    Button: $4,
    Icon: Z8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Viber",
    Button: hp,
    Icon: u6,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "VK",
    Button: dp,
    Icon: c6,
    getProps: (c, n, s, o) => ({ url: c, title: n, description: s, image: o })
  },
  {
    name: "Weibo",
    Button: pp,
    Icon: h6,
    getProps: (c, n, s, o) => ({ url: c, title: n, image: o })
  },
  {
    name: "Workplace",
    Button: yp,
    Icon: y6,
    getProps: (c, n) => ({ url: c, quote: n })
  },
  {
    name: "Hatena",
    Button: Q4,
    Icon: j8,
    getProps: (c, n) => ({ url: c, title: n })
  },
  {
    name: "Instapaper",
    Button: q4,
    Icon: J8,
    getProps: (c, n, s) => ({ url: c, title: n, description: s })
  },
  {
    name: "LiveJournal",
    Button: tp,
    Icon: Y8,
    getProps: (c, n, s) => ({ url: c, title: n, description: s })
  },
  {
    name: "Mail.ru",
    Button: ip,
    Icon: B8,
    getProps: (c, n, s, o) => ({ url: c, title: n, description: s, imageUrl: o })
  },
  {
    name: "OK",
    Button: ap,
    Icon: U8,
    getProps: (c, n, s, o) => ({ url: c, title: n, description: s, image: o })
  },
  {
    name: "Gab",
    Button: op,
    Icon: q8,
    getProps: (c, n) => ({ url: c, title: n })
  }
], M6 = xp.slice(0, 4), k6 = xp.slice(4);
function j6(c, n) {
  if (/^https?:\/\//i.test(c)) return c;
  try {
    const s = new URL(n);
    return new URL(c, s.origin).toString();
  } catch {
    return c;
  }
}
function C6(c) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(c) : new Promise((n, s) => {
    try {
      const o = document.createElement("textarea");
      o.value = c, o.style.position = "fixed", o.style.opacity = "0", document.body.appendChild(o), o.select(), document.execCommand("copy"), document.body.removeChild(o), n();
    } catch (o) {
      s(o);
    }
  });
}
function z6({
  isOpen: c,
  onClose: n,
  url: s,
  title: o = T6,
  description: r = S6,
  image: f
}) {
  var I;
  const [m, d] = P.useState(!1), [p, y] = P.useState(!1), g = P.useRef(null), b = P.useSyncExternalStore(w6, E6, R6), S = s || b || _0, R = typeof document < "u" && ((I = document.querySelector('meta[property="og:image"]')) == null ? void 0 : I.getAttribute("content")) || void 0, C = f || R || v6, v = j6(C, S), k = (() => {
    try {
      return new URL(S).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (P.useEffect(() => {
    if (!c) return;
    const D = (Z) => {
      Z.key === "Escape" && (Z.stopPropagation(), n());
    };
    return window.addEventListener("keydown", D, !0), () => {
      window.removeEventListener("keydown", D, !0);
    };
  }, [c, n]), P.useEffect(() => () => {
    g.current !== null && window.clearTimeout(g.current);
  }, []), !c || typeof document > "u")
    return null;
  const H = async () => {
    try {
      await C6(S), d(!0), g.current !== null && window.clearTimeout(g.current), g.current = window.setTimeout(() => {
        d(!1);
      }, 2e3);
    } catch {
    }
  }, Y = ({ name: D, Button: Z, Icon: K, getProps: _ }) => {
    const B = _(S, o, r, v);
    return /* @__PURE__ */ T.jsx(
      Z,
      {
        ...B,
        className: "pd-share-network-btn",
        onClick: () => n(),
        children: /* @__PURE__ */ T.jsxs(
          "div",
          {
            title: `Share to ${D}`,
            "aria-label": `Share to ${D}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ T.jsx(K, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ T.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: D })
            ]
          }
        )
      },
      D
    );
  };
  return q3.createPortal(
    /* @__PURE__ */ T.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (D) => {
          D.target === D.currentTarget && n();
        },
        children: [
          /* @__PURE__ */ T.jsx("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(2, 6, 23, 0.78);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .pd-share-panel {
          width: 100%;
          max-width: 720px;
          max-height: min(88dvh, 720px);
          background: #0f172a;
          color: #f8fafc;
          border: 1px solid rgba(148, 163, 184, 0.25);
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .pd-share-body {
          padding: 20px;
          overflow-y: auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 680px) {
          .pd-share-body {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: start;
          }
          .pd-share-col-right {
            padding-left: 20px;
            border-left: 1px solid rgba(148, 163, 184, 0.2);
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.25);
          background: rgba(30, 41, 59, 0.9);
          color: #e2e8f0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: rgba(51, 65, 85, 0.95);
          color: #ffffff;
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid #17A1AC;
          outline-offset: 2px;
        }
        .pd-share-copy-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 10px;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.2);
          background: rgba(30, 41, 59, 0.65);
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: rgba(23, 161, 172, 0.55);
        }
        .pd-share-network-btn {
          display: flex !important;
          width: 100% !important;
          padding: 0 !important;
          border: none !important;
          background: transparent !important;
          border-radius: 12px;
        }
        .pd-share-network-row {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 12px;
          background: rgba(30, 41, 59, 0.72);
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: #f8fafc;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: rgba(51, 65, 85, 0.88);
          border-color: rgba(23, 161, 172, 0.5);
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid rgba(148, 163, 184, 0.2);
          background: rgba(30, 41, 59, 0.9);
          color: #cbd5e1;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: rgba(51, 65, 85, 0.95);
          color: #ffffff;
        }
      ` }),
          /* @__PURE__ */ T.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ T.jsxs(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
                  background: "rgba(15, 23, 42, 0.95)"
                },
                children: [
                  /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ T.jsx(
                      "div",
                      {
                        style: {
                          color: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ T.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ T.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ T.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ T.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ T.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ T.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ T.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: "#ffffff" }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ T.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: n,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ T.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ T.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ T.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ T.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ T.jsxs(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: "1px solid rgba(148, 163, 184, 0.25)",
                      background: "rgba(2, 6, 23, 0.65)",
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ T.jsxs(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: "#064e3b"
                          },
                          children: [
                            /* @__PURE__ */ T.jsx(
                              "img",
                              {
                                src: C,
                                alt: o,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ T.jsxs(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  top: "8px",
                                  left: "8px",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  padding: "3px 8px",
                                  borderRadius: "999px",
                                  background: "rgba(2, 6, 23, 0.78)",
                                  color: "#ffffff",
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: "1px solid rgba(255, 255, 255, 0.14)"
                                },
                                children: [
                                  /* @__PURE__ */ T.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ T.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ T.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ T.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ T.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                            background: "rgba(15, 23, 42, 0.9)"
                          },
                          children: [
                            /* @__PURE__ */ T.jsx(
                              "span",
                              {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.06em",
                                  color: "#94a3b8",
                                  display: "block"
                                },
                                children: k
                              }
                            ),
                            /* @__PURE__ */ T.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: o }),
                            r && /* @__PURE__ */ T.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: "#cbd5e1", lineHeight: 1.4 }, children: r })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ T.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: H,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ T.jsx(
                        "div",
                        {
                          style: {
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            background: m ? "#15868F" : "rgba(15, 23, 42, 0.85)",
                            color: "#ffffff"
                          },
                          children: m ? /* @__PURE__ */ T.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ T.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ T.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ T.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ T.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ T.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ T.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ T.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: m ? "Link Copied!" : "Copy Link" }),
                          m && /* @__PURE__ */ T.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: "#5eead4",
                                background: "rgba(21, 134, 143, 0.25)",
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: "1px solid rgba(21, 134, 143, 0.45)"
                              },
                              children: "Copied"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ T.jsx(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              color: "#94a3b8",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              marginTop: "2px"
                            },
                            children: S
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ T.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                M6.map(Y),
                /* @__PURE__ */ T.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => y((D) => !D),
                    "aria-expanded": p,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ T.jsx("span", { children: p ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ T.jsx(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          style: {
                            transform: p ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ T.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                p && /* @__PURE__ */ T.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: k6.map(Y) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function J6({ size: c = 20 }) {
  return /* @__PURE__ */ T.jsxs(
    "svg",
    {
      width: c,
      height: c,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ T.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ T.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ T.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ T.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ T.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const K2 = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, O6 = P.forwardRef(function({
  size: n = "md",
  onClick: s,
  ariaLabel: o = "Share",
  disabled: r = !1,
  className: f,
  style: m,
  soundEnabled: d = !0,
  url: p,
  title: y,
  description: g,
  image: b,
  tone: S = "light"
}, R) {
  const [C, v] = P.useState(!1), [k, H] = P.useState(!1), [Y, I] = P.useState(!1), [D, Z] = P.useState(!1), K = K2[n] ?? K2.md, _ = C || k, B = S === "dark" ? "#0F172A" : "#FFFFFF", X = S === "dark" ? "#0F172A" : "#FFFFFF", q = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: K.dimension,
    height: K.dimension,
    minWidth: K.dimension,
    minHeight: K.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: _ ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: _ ? "#000000" : "transparent",
    color: _ ? "#FFFFFF" : B,
    boxShadow: _ ? "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: k ? "scale(0.97)" : _ ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: r ? "not-allowed" : "pointer",
    opacity: r ? 0.4 : 1,
    outline: Y ? `2px solid ${X}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...m
  }, ne = () => {
    if (!r && (v(!0), d))
      try {
        h0("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, ce = (ge) => {
    if (!r) {
      if (d)
        try {
          h0("ui/click-01", { volume: 0.35 });
        } catch {
        }
      s ? s(ge) : Z(!0);
    }
  };
  return /* @__PURE__ */ T.jsxs(T.Fragment, { children: [
    /* @__PURE__ */ T.jsx(
      "button",
      {
        ref: R,
        type: "button",
        "aria-label": o,
        title: o,
        disabled: r,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: q,
        onClick: r ? void 0 : ce,
        onMouseEnter: ne,
        onMouseLeave: () => {
          v(!1), H(!1);
        },
        onMouseDown: () => !r && H(!0),
        onMouseUp: () => !r && H(!1),
        onFocus: () => I(!0),
        onBlur: () => {
          I(!1), H(!1);
        },
        children: /* @__PURE__ */ T.jsx(J6, { size: K.iconSize })
      }
    ),
    !s && /* @__PURE__ */ T.jsx(
      z6,
      {
        isOpen: D,
        onClose: () => Z(!1),
        url: p,
        title: y,
        description: g,
        image: b
      }
    )
  ] });
}), Z6 = /* @__PURE__ */ JSON.parse(`[{"id":"01_Playing_Football/01_Burrow_Entrance_Bulgaria","episode":"Playing Football","title":"Morning Exercises at the Burrow","description":"Few exercises in the morning toon you up for the day and down and up and down. Yeah, and lift forward stretch the boot. Oh dear.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/01_Burrow_Entrance_Bulgaria.jpg","src":"assets/mp4/01_Playing_Football/01_Burrow_Entrance_Bulgaria.mp4","length":11.56,"wombles":["Great Uncle Bulgaria"],"tags":["football","exercise","burrow"]},{"id":"01_Playing_Football/02_Bushes_Orinoco_Sleeping","episode":"Playing Football","title":"Orinoco Uses a Football as a Pillow","description":"Yeah, what's that? Oh, it's a football. Make a good pillow. And you want to go, roll to one.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/02_Bushes_Orinoco_Sleeping.jpg","src":"assets/mp4/01_Playing_Football/02_Bushes_Orinoco_Sleeping.mp4","length":10.92,"wombles":["Orinoco"],"tags":["football","bushes","sleeping"]},{"id":"01_Playing_Football/03_Burrow_Entrance_Walking_Stick","episode":"Playing Football","title":"Remembering Old Football Days","description":"Good heavens above a football. Oh, that takes me back. Yes, I was a demon. Yes.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/03_Burrow_Entrance_Walking_Stick.jpg","src":"assets/mp4/01_Playing_Football/03_Burrow_Entrance_Walking_Stick.mp4","length":13.28,"wombles":[],"tags":["football","burrow","walking stick","walking"]},{"id":"01_Playing_Football/04_Hilltop_Tree_View","episode":"Playing Football","title":"Checking on Great Uncle Bulgaria","description":"Are you all right, Great Uncle Bulgaria?","thumbnail":"assets/jpg/thumbs/01_Playing_Football/04_Hilltop_Tree_View.jpg","src":"assets/mp4/01_Playing_Football/04_Hilltop_Tree_View.mp4","length":9.72,"wombles":["Great Uncle Bulgaria"],"tags":["football","hill","woods"]},{"id":"01_Playing_Football/05_Burrow_Entrance_Ball_Fall","episode":"Playing Football","title":"Getting On with Some Wombling","description":"Yes, perfectly alright. Yes, get on with your whumbling.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/05_Burrow_Entrance_Ball_Fall.jpg","src":"assets/mp4/01_Playing_Football/05_Burrow_Entrance_Ball_Fall.mp4","length":8.92,"wombles":[],"tags":["football","burrow","ball","crash"]},{"id":"01_Playing_Football/06_Bushes_Wombles_Peeking","episode":"Playing Football","title":"Wombles Peeking from the Bushes","description":"Yes, we better get on with that one, didn't it?","thumbnail":"assets/jpg/thumbs/01_Playing_Football/06_Bushes_Wombles_Peeking.jpg","src":"assets/mp4/01_Playing_Football/06_Bushes_Wombles_Peeking.mp4","length":5.12,"wombles":[],"tags":["football","bushes","peeking"]},{"id":"01_Playing_Football/07_Burrow_Entrance_Kicking_Ball","episode":"Playing Football","title":"Great Uncle Bulgaria Kicks the Ball","description":"No, let me see. Oh, yes. Actually, watch this then. Where's he gone? I must have kicked it out of-- Oh. Yeah. Let me see. I used to do this terribly-- Ah, ah, it's coming back. It's coming back. Are you all right, great Uncle Bulgaria? You know, I'm perfectly all right. Just doing a few exercises. You see the arms. Yeah. Yeah.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/07_Burrow_Entrance_Kicking_Ball.jpg","src":"assets/mp4/01_Playing_Football/07_Burrow_Entrance_Kicking_Ball.mp4","length":35.52,"wombles":["Great Uncle Bulgaria"],"tags":["football","exercise","burrow","ball"]},{"id":"01_Playing_Football/08_Bushes_Top_Hat_Womble","episode":"Playing Football","title":"Leaving Him to His Exercises","description":"I wondered, yes, all right, yes. Well, I'll leave you to it, shall I? Hmm.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/08_Bushes_Top_Hat_Womble.jpg","src":"assets/mp4/01_Playing_Football/08_Bushes_Top_Hat_Womble.mp4","length":7.64,"wombles":[],"tags":["football","bushes","hat"]},{"id":"01_Playing_Football/09_Burrow_Lawn_Ball_Practice","episode":"Playing Football","title":"Practising Headers on the Lawn","description":"No. I know. I practice my heading. Heading the ball into the net like a rocket. Oh dear. Goodness. They're making them heavier these days. Oh! What a brilliant shot.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/09_Burrow_Lawn_Ball_Practice.jpg","src":"assets/mp4/01_Playing_Football/09_Burrow_Lawn_Ball_Practice.mp4","length":15.56,"wombles":[],"tags":["football","burrow","lawn","ball"]},{"id":"01_Playing_Football/10_Common_Path_Orinoco_and_Bungo","episode":"Playing Football","title":"Orinoco and Bungo on the Common","description":"Oh, oh, oh, oh, oh, oh, oh, oh, oh, dear. All our wumbles.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/10_Common_Path_Orinoco_and_Bungo.jpg","src":"assets/mp4/01_Playing_Football/10_Common_Path_Orinoco_and_Bungo.mp4","length":8.96,"wombles":["Orinoco","Bungo"],"tags":["football","common"]},{"id":"01_Playing_Football/11_Open_Sky_Bulgaria_Closeup","episode":"Playing Football","title":"Forming the Womble United Team","description":"are getting far too little exercise, they can use that old mattress as a springboard, starting from now. Yes, from now. And when you're all fit, we can start a football team. Wumble United.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/11_Open_Sky_Bulgaria_Closeup.jpg","src":"assets/mp4/01_Playing_Football/11_Open_Sky_Bulgaria_Closeup.mp4","length":17.68,"wombles":["Great Uncle Bulgaria"],"tags":["football","exercise","sky","closeup"]},{"id":"01_Playing_Football/12_Burrow_Window_Bulgaria","episode":"Playing Football","title":"Bulgaria Declares Himself Captain","description":"And I... I shall be captain.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/12_Burrow_Window_Bulgaria.jpg","src":"assets/mp4/01_Playing_Football/12_Burrow_Window_Bulgaria.mp4","length":6.2,"wombles":["Great Uncle Bulgaria"],"tags":["football","burrow"]},{"id":"01_Playing_Football/13_Burrow_Lawn_Tomsk_and_Bungo","episode":"Playing Football","title":"Tomsk and Bungo Playing Conkers","description":"Got one! I won! My conquerors crack yours, Tumps! Now that puts me three ahead in the game. Do you want a game, Wellington?","thumbnail":"assets/jpg/thumbs/01_Playing_Football/13_Burrow_Lawn_Tomsk_and_Bungo.jpg","src":"assets/mp4/01_Playing_Football/13_Burrow_Lawn_Tomsk_and_Bungo.mp4","length":11.68,"wombles":["Tomsk","Bungo","Wellington"],"tags":["football","conkers","burrow","lawn"]},{"id":"01_Playing_Football/14_Bushes_Tobermory_Closeup","episode":"Playing Football","title":"Tobermory Declines a Game of Conkers","description":"No, I don't feel like playing with conquers today. Yeah, thank you.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/14_Bushes_Tobermory_Closeup.jpg","src":"assets/mp4/01_Playing_Football/14_Bushes_Tobermory_Closeup.mp4","length":4.96,"wombles":["Tobermory"],"tags":["football","bushes","closeup"]},{"id":"01_Playing_Football/15_Lawn_Wombles_Gathering","episode":"Playing Football","title":"Wombles Showing Off on the Lawn","description":"What a smasher. I bet that beats all of Bango's conkers. I bet it'll beat ten of his old conkers. Thank you, thank you, thank you. Hey, I'm conkers. Hey, I'm conkers as well. And fit, I am well-built muscular. Down. Did you see that controlled fall, then, did you? Straight over, Owen.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/15_Lawn_Wombles_Gathering.jpg","src":"assets/mp4/01_Playing_Football/15_Lawn_Wombles_Gathering.mp4","length":24.8,"wombles":["Bungo"],"tags":["football","conkers","lawn","crash"]},{"id":"01_Playing_Football/16_Burrow_Interior_Orinoco_Walks_In","episode":"Playing Football","title":"Orinoco Goes for a Quick Walk","description":"I know. I'll go for a quick walk. That'll get the pounds off on it. Yeah. Let's fight, let's fight, let's fight, let's fight, let's fight.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/16_Burrow_Interior_Orinoco_Walks_In.jpg","src":"assets/mp4/01_Playing_Football/16_Burrow_Interior_Orinoco_Walks_In.mp4","length":7.12,"wombles":["Orinoco"],"tags":["football","burrow","walking"]},{"id":"01_Playing_Football/17_Burrow_Entrance_Orinoco_Exits","episode":"Playing Football","title":"Orinoco Laughing Outside the Burrow","description":"Hah, hah, hah, hah, hah, hah, hah, hah, hah.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/17_Burrow_Entrance_Orinoco_Exits.jpg","src":"assets/mp4/01_Playing_Football/17_Burrow_Entrance_Orinoco_Exits.mp4","length":10.84,"wombles":["Orinoco"],"tags":["football","burrow"]},{"id":"01_Playing_Football/18_Hill_Path_Orinoco_and_Tobermory","episode":"Playing Football","title":"Skipping Supper for Exercise","description":"What are you doing? Do you know it's time for supper or a no-co? I know. I know it is. See that? As for the wrists. Yes. But I'm not having any supper. Yes. One, two, three, four.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/18_Hill_Path_Orinoco_and_Tobermory.jpg","src":"assets/mp4/01_Playing_Football/18_Hill_Path_Orinoco_and_Tobermory.mp4","length":20.92,"wombles":["Orinoco","Tobermory"],"tags":["football","hill","supper"]},{"id":"01_Playing_Football/19_Burrow_Interior_Orinoco_and_Bulgaria","episode":"Playing Football","title":"Orinoco Wins the Keep Fit Prize","description":"I'll get this in the door and I'll get some pans off. Oh! Oh! Oh! Oh, I'm pleased to say, Orinoco, that you have won the Keep The One Will Fit Prize. This entitles you to have a special meal and the day off. Whoops. Yes, I will say I'm rather surprised that you, Orinoco won the prize. Well, thank you, great Uncle Bulgaria, thank you.","thumbnail":"assets/jpg/thumbs/01_Playing_Football/19_Burrow_Interior_Orinoco_and_Bulgaria.jpg","src":"assets/mp4/01_Playing_Football/19_Burrow_Interior_Orinoco_and_Bulgaria.mp4","length":29.56,"wombles":["Great Uncle Bulgaria","Orinoco"],"tags":["football","exercise","burrow","supper"]},{"id":"02_Playing_Golf/01_Burrow_Entrance_Newspaper","episode":"Playing Golf","title":"Startled at the Burrow Entrance","description":"Oh!","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/01_Burrow_Entrance_Newspaper.jpg","src":"assets/mp4/02_Playing_Golf/01_Burrow_Entrance_Newspaper.mp4","length":4.56,"wombles":[],"tags":["golf","burrow","newspaper"]},{"id":"02_Playing_Golf/02_Golf_Ball_Closeup","episode":"Playing Golf","title":"Close-up of the Stray Golf Ball","description":"Look! Good!","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/02_Golf_Ball_Closeup.jpg","src":"assets/mp4/02_Playing_Golf/02_Golf_Ball_Closeup.mp4","length":3.01,"wombles":[],"tags":["golf","ball","closeup"]},{"id":"02_Playing_Golf/03_Burrow_Entrance_Bulgaria_Reading","episode":"Playing Golf","title":"Bulgaria Dodges a Stray Golf Ball","description":"this gracious me what a hail stone and not a cloud in the sky oh yes somebody's throwing balls about by the look of it yes that ball nearly hit me wait till I find him","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/03_Burrow_Entrance_Bulgaria_Reading.jpg","src":"assets/mp4/02_Playing_Golf/03_Burrow_Entrance_Bulgaria_Reading.mp4","length":16.42,"wombles":["Great Uncle Bulgaria"],"tags":["golf","burrow","sky","ball","reading"]},{"id":"02_Playing_Golf/04_Open_Hill_Path_Bulgaria_Golf_Ball","episode":"Playing Golf","title":"Hunting for the Golfer in the Bushes","description":"I'm giving him a piece of my mind through these lethal projectiles. No, see these bushes. Now then come out wherever you are. I won't stand for this shit. Oh, there's my hat. Yes. Let's get my hat. You can't walk about in this blazing sun without a hat. Yes, now. Ah, I look over here. It must be around here somewhere. Ah! THERE HE IS!","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/04_Open_Hill_Path_Bulgaria_Golf_Ball.jpg","src":"assets/mp4/02_Playing_Golf/04_Open_Hill_Path_Bulgaria_Golf_Ball.mp4","length":31.09,"wombles":["Great Uncle Bulgaria"],"tags":["golf","bushes","hill","ball","hat","walking"]},{"id":"02_Playing_Golf/05_Open_Hill_Tomsk_With_Club","episode":"Playing Golf","title":"Tomsk Practising His Golf Swing","description":"Take the club, swing it in the wrong shoulder over there and drive through it. It's a rock shot this year in the bottom. Have you lost?","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/05_Open_Hill_Tomsk_With_Club.jpg","src":"assets/mp4/02_Playing_Golf/05_Open_Hill_Tomsk_With_Club.mp4","length":10.81,"wombles":["Tomsk"],"tags":["golf","hill"]},{"id":"02_Playing_Golf/06_Tomsk_Closeup","episode":"Playing Golf","title":"Returning Tomsk's Golf Ball","description":"This, Tumsk? Oh, here they're my golf ball. Where'd you find it, Great Uncle Bulgaria?","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/06_Tomsk_Closeup.jpg","src":"assets/mp4/02_Playing_Golf/06_Tomsk_Closeup.mp4","length":6.02,"wombles":["Great Uncle Bulgaria","Tomsk"],"tags":["golf","ball","closeup"]},{"id":"02_Playing_Golf/07_Open_Hill_Bulgaria_and_Tomsk","episode":"Playing Golf","title":"Bulgaria Borrows the Five Wood","description":"It missed me by interest. Where did I find it? Oh God, if I think I'm just new to me, I borrow the club. What a lovely five wood. Yes, you've got a shout for before it, isn't it? That's part of the game. Really? Four!","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/07_Open_Hill_Bulgaria_and_Tomsk.jpg","src":"assets/mp4/02_Playing_Golf/07_Open_Hill_Bulgaria_and_Tomsk.mp4","length":20.01,"wombles":["Great Uncle Bulgaria","Tomsk"],"tags":["golf","hill"]},{"id":"02_Playing_Golf/08_Common_Deckchair_Wide","episode":"Playing Golf","title":"Orinoco Relaxing in His Deckchair","description":"(whistles)","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/08_Common_Deckchair_Wide.jpg","src":"assets/mp4/02_Playing_Golf/08_Common_Deckchair_Wide.mp4","length":1.73,"wombles":[],"tags":["golf","common","deckchair","whistling"]},{"id":"02_Playing_Golf/09_Blue_Sky_Trees","episode":"Playing Golf","title":"Golf Ball Whistling Through the Trees","description":"(whistling)","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/09_Blue_Sky_Trees.jpg","src":"assets/mp4/02_Playing_Golf/09_Blue_Sky_Trees.mp4","length":1.45,"wombles":[],"tags":["golf","woods","sky","whistling"]},{"id":"02_Playing_Golf/10_Common_Deckchair_Return","episode":"Playing Golf","title":"Orinoco Jolted Awake in the Deckchair","description":"(coughing) (grunting)","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/10_Common_Deckchair_Return.jpg","src":"assets/mp4/02_Playing_Golf/10_Common_Deckchair_Return.mp4","length":5.49,"wombles":[],"tags":["golf","common","deckchair"]},{"id":"02_Playing_Golf/11_Open_Hill_Teeing_Off","episode":"Playing Golf","title":"Lining Up the Tee Shot","description":"Oh, right. Come on, Thomas. Here, come in.","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/11_Open_Hill_Teeing_Off.jpg","src":"assets/mp4/02_Playing_Golf/11_Open_Hill_Teeing_Off.mp4","length":4.89,"wombles":["Tomsk"],"tags":["golf","hill"]},{"id":"02_Playing_Golf/12_Common_Deckchair_Golf_Ball","episode":"Playing Golf","title":"Orinoco Hit by a Golf Ball","description":"It's just lift the thing there. Ah, did the golf ball hit you or a no-hoo? Oh, that's a duck or a vulture or whatever.","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/12_Common_Deckchair_Golf_Ball.jpg","src":"assets/mp4/02_Playing_Golf/12_Common_Deckchair_Golf_Ball.mp4","length":36.32,"wombles":["Orinoco"],"tags":["golf","common","deckchair","ball"]},{"id":"02_Playing_Golf/13_Bushes_Bulgaria_Closeup","episode":"Playing Golf","title":"Using the Deckchair as a Backstop","description":"the birdie that's yes there you are Tom's you see now if we put Orenoko's deck chair behind the cup that will stop the ball from going","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/13_Bushes_Bulgaria_Closeup.jpg","src":"assets/mp4/02_Playing_Golf/13_Bushes_Bulgaria_Closeup.mp4","length":8.81,"wombles":["Great Uncle Bulgaria","Orinoco","Tomsk"],"tags":["golf","bushes","deckchair","ball","closeup"]},{"id":"02_Playing_Golf/14_Common_Path_Three_Wombles","episode":"Playing Golf","title":"Orinoco Objects to Being a Target","description":"too far when we hit it from over there. You see? Yes. Come on. Go on. To tee off. Don't worry, you should have called it in there. Yeah, just put that there. It's teeing off in our Uncle Bulgaria, not eating it. Yes, listen. What about my 40 winks? Hmm?","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/14_Common_Path_Three_Wombles.jpg","src":"assets/mp4/02_Playing_Golf/14_Common_Path_Three_Wombles.mp4","length":20.37,"wombles":["Great Uncle Bulgaria"],"tags":["golf","common","sleeping"]},{"id":"02_Playing_Golf/15_Hillside_Golf_Shot","episode":"Playing Golf","title":"Teeing Off Down the Hillside","description":"Now you tee off Uncle Boggari down the hill.","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/15_Hillside_Golf_Shot.jpg","src":"assets/mp4/02_Playing_Golf/15_Hillside_Golf_Shot.mp4","length":6.02,"wombles":["Great Uncle Bulgaria"],"tags":["golf","hill"]},{"id":"02_Playing_Golf/16_Deckchair_Orinoco_Recovering","episode":"Playing Golf","title":"Orinoco Recovering in the Deckchair","description":"What a","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/16_Deckchair_Orinoco_Recovering.jpg","src":"assets/mp4/02_Playing_Golf/16_Deckchair_Orinoco_Recovering.mp4","length":4.37,"wombles":["Orinoco"],"tags":["golf","deckchair"]},{"id":"02_Playing_Golf/17_Sky_Flying_Golf_Ball","episode":"Playing Golf","title":"Time to Tee Off and Have Tea","description":"I'm not going to stand here. I think I shall I think I shall tee off and have tea.","thumbnail":"assets/jpg/thumbs/02_Playing_Golf/17_Sky_Flying_Golf_Ball.jpg","src":"assets/mp4/02_Playing_Golf/17_Sky_Flying_Golf_Ball.mp4","length":13.84,"wombles":[],"tags":["golf","sky","ball","tea"]},{"id":"03_Snow_Skiing/01_Snow_Bank_Buried","episode":"Snow Skiing","title":"Making Skates on a Frozen Puddle","description":"Oh, good heavens, that little puddles all frozen. Look at it. Oh, it's all, oh, oh, oh, it's cold on the feet. I think I'd better put that on, make a skate. (laughing)","thumbnail":"assets/jpg/thumbs/03_Snow_Skiing/01_Snow_Bank_Buried.jpg","src":"assets/mp4/03_Snow_Skiing/01_Snow_Bank_Buried.mp4","length":16.37,"wombles":[],"tags":["skiing","snow","laughing"]},{"id":"03_Snow_Skiing/02_Snowy_Houses_Orinoco_Sitting","episode":"Snow Skiing","title":"Orinoco Turns a Tin Tray into a Sledge","description":"It's only an old tin tray. Still make a nice sledge. Nice sled, it'll make. Yes.","thumbnail":"assets/jpg/thumbs/03_Snow_Skiing/02_Snowy_Houses_Orinoco_Sitting.jpg","src":"assets/mp4/03_Snow_Skiing/02_Snowy_Houses_Orinoco_Sitting.mp4","length":12.06,"wombles":["Orinoco"],"tags":["skiing","toboggan","snow","tin tray"]},{"id":"03_Snow_Skiing/03_Snowy_Hilltop_Toboggan","episode":"Snow Skiing","title":"Climbing the Snowy Hilltop","description":"The light up to the top of the hill with his blood. The snow is late, Jan. The Christ around, the foreman Bob.","thumbnail":"assets/jpg/thumbs/03_Snow_Skiing/03_Snowy_Hilltop_Toboggan.jpg","src":"assets/mp4/03_Snow_Skiing/03_Snowy_Hilltop_Toboggan.mp4","length":8.33,"wombles":[],"tags":["skiing","toboggan","snow","hill"]},{"id":"03_Snow_Skiing/04_Snowy_Houses_Skiing","episode":"Snow Skiing","title":"Skiing Past the Snowy Houses","description":"(cheers)","thumbnail":"assets/jpg/thumbs/03_Snow_Skiing/04_Snowy_Houses_Skiing.jpg","src":"assets/mp4/03_Snow_Skiing/04_Snowy_Houses_Skiing.mp4","length":1.13,"wombles":[],"tags":["skiing","snow","cheering"]},{"id":"03_Snow_Skiing/05_Snowy_Trees_Crash","episode":"Snow Skiing","title":"Crashing into the Snowy Trees","description":"Ooh, ooh. (coughing)","thumbnail":"assets/jpg/thumbs/03_Snow_Skiing/05_Snowy_Trees_Crash.jpg","src":"assets/mp4/03_Snow_Skiing/05_Snowy_Trees_Crash.mp4","length":3.88,"wombles":[],"tags":["skiing","snow","woods","crash"]},{"id":"04_Pole_Vault/01_Lawn_Tomsk_With_Pole","episode":"Pole Vault","title":"Tomsk Digging Holes with the Pole","description":"Here's Tom's practicing his golf strokes. Ah, Tom's! You seem to be rather good at digging holes. If I go just the job for you, have a long, have a long day.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/01_Lawn_Tomsk_With_Pole.jpg","src":"assets/mp4/04_Pole_Vault/01_Lawn_Tomsk_With_Pole.mp4","length":18.8,"wombles":["Tomsk"],"tags":["golf","pole vault","lawn"]},{"id":"04_Pole_Vault/02_Pole_Vault_Bar_Setup","episode":"Pole Vault","title":"Setting Up the Pole Vault Bar","description":"Thank you. Thank you everyone. Bye.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/02_Pole_Vault_Bar_Setup.jpg","src":"assets/mp4/04_Pole_Vault/02_Pole_Vault_Bar_Setup.mp4","length":8.28,"wombles":[],"tags":["pole vault"]},{"id":"04_Pole_Vault/03_Sky_Tobermory_Vaulting","episode":"Pole Vault","title":"Tobermory Vaulting Through the Air","description":"Oh. Oh, goody, golly.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/03_Sky_Tobermory_Vaulting.jpg","src":"assets/mp4/04_Pole_Vault/03_Sky_Tobermory_Vaulting.mp4","length":5.62,"wombles":["Tobermory"],"tags":["pole vault","sky"]},{"id":"04_Pole_Vault/04_Path_Womble_Spectator","episode":"Pole Vault","title":"Spectator Watching from the Path","description":"Ah, ah, you good.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/04_Path_Womble_Spectator.jpg","src":"assets/mp4/04_Pole_Vault/04_Path_Womble_Spectator.mp4","length":1.81,"wombles":[],"tags":["pole vault"]},{"id":"04_Pole_Vault/05_Judges_Madame_Cholet_Closeup","episode":"Pole Vault","title":"Madame Cholet Worries for Wellington","description":"Oh, I'll be careful Wellington. Oh, oh dear. Oh, damn me.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/05_Judges_Madame_Cholet_Closeup.jpg","src":"assets/mp4/04_Pole_Vault/05_Judges_Madame_Cholet_Closeup.mp4","length":6.97,"wombles":["Madame Cholet","Wellington"],"tags":["pole vault","judges bench","closeup"]},{"id":"04_Pole_Vault/06_Pole_Vault_Landing","episode":"Pole Vault","title":"Shouting Warnings Before the Landing","description":"Be careful!","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/06_Pole_Vault_Landing.jpg","src":"assets/mp4/04_Pole_Vault/06_Pole_Vault_Landing.mp4","length":3.17,"wombles":[],"tags":["pole vault"]},{"id":"04_Pole_Vault/07_Pole_Vault_Mat_Fall","episode":"Pole Vault","title":"Tumbling onto the Landing Mat","description":"Oh, oh, sorry about that. That was good.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/07_Pole_Vault_Mat_Fall.jpg","src":"assets/mp4/04_Pole_Vault/07_Pole_Vault_Mat_Fall.mp4","length":5.98,"wombles":[],"tags":["pole vault","crash"]},{"id":"04_Pole_Vault/08_Judges_Bench_Watching","episode":"Pole Vault","title":"Judges Watching from the Bench","description":"- I'm cool. - I'm cool.","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/08_Judges_Bench_Watching.jpg","src":"assets/mp4/04_Pole_Vault/08_Judges_Bench_Watching.mp4","length":2.02,"wombles":[],"tags":["pole vault","judges bench"]},{"id":"04_Pole_Vault/09_Pole_Vault_Bar_Aftermath","episode":"Pole Vault","title":"Checking the Pole Vault Bar","description":"I can still have the extra...","thumbnail":"assets/jpg/thumbs/04_Pole_Vault/09_Pole_Vault_Bar_Aftermath.jpg","src":"assets/mp4/04_Pole_Vault/09_Pole_Vault_Bar_Aftermath.mp4","length":2.44,"wombles":[],"tags":["pole vault"]},{"id":"05_Weightlifting/01_Arena_Ringmaster_Weights","episode":"Weightlifting","title":"Introducing the Strongest Womble","description":"And now, the mighty tops! The strongest wumble in the world!","thumbnail":"assets/jpg/thumbs/05_Weightlifting/01_Arena_Ringmaster_Weights.jpg","src":"assets/mp4/05_Weightlifting/01_Arena_Ringmaster_Weights.mp4","length":6.76,"wombles":["Tomsk"],"tags":["weightlifting","arena"]},{"id":"05_Weightlifting/02_Judges_Bench_Reaction","episode":"Weightlifting","title":"Judges Amused by the Young Wombles","description":"full of fun these young","thumbnail":"assets/jpg/thumbs/05_Weightlifting/02_Judges_Bench_Reaction.jpg","src":"assets/mp4/05_Weightlifting/02_Judges_Bench_Reaction.mp4","length":1.92,"wombles":[],"tags":["weightlifting","judges bench"]},{"id":"05_Weightlifting/03_Arena_Ringmaster_Announcing","episode":"Weightlifting","title":"Ringmaster Announces the Wrong Side","description":"I'm blue. Please, comes. Comes. Hey, it's, uh, I'm here. I'm behind you. Hey, what? You've come on the wrong side, you twit. Oh, for that... I sort of got him under that arm as well. Oh! Oh!","thumbnail":"assets/jpg/thumbs/05_Weightlifting/03_Arena_Ringmaster_Announcing.jpg","src":"assets/mp4/05_Weightlifting/03_Arena_Ringmaster_Announcing.mp4","length":18.09,"wombles":[],"tags":["weightlifting","arena"]},{"id":"05_Weightlifting/04_Judges_Bench_Watching","episode":"Weightlifting","title":"Judges Impressed by His Strength","description":"Oh, he's so strong!","thumbnail":"assets/jpg/thumbs/05_Weightlifting/04_Judges_Bench_Watching.jpg","src":"assets/mp4/05_Weightlifting/04_Judges_Bench_Watching.mp4","length":2.22,"wombles":[],"tags":["weightlifting","judges bench"]},{"id":"05_Weightlifting/05_Arena_Lifting_Weights","episode":"Weightlifting","title":"Lifting Weights While Shooing a Fly","description":"Brilliant, brilliant. Oh, baby. Oh, buzz off, fly.","thumbnail":"assets/jpg/thumbs/05_Weightlifting/05_Arena_Lifting_Weights.jpg","src":"assets/mp4/05_Weightlifting/05_Arena_Lifting_Weights.mp4","length":15.64,"wombles":[],"tags":["weightlifting","arena"]},{"id":"05_Weightlifting/06_Judges_Bench_Cheering","episode":"Weightlifting","title":"Judges Cheering in the Stands","description":"Oh, oh!","thumbnail":"assets/jpg/thumbs/05_Weightlifting/06_Judges_Bench_Cheering.jpg","src":"assets/mp4/05_Weightlifting/06_Judges_Bench_Cheering.mp4","length":1.37,"wombles":[],"tags":["weightlifting","judges bench","cheering"]},{"id":"05_Weightlifting/07_Arena_Holding_Weights","episode":"Weightlifting","title":"Holding the Barbell Steady","description":"Come.","thumbnail":"assets/jpg/thumbs/05_Weightlifting/07_Arena_Holding_Weights.jpg","src":"assets/mp4/05_Weightlifting/07_Arena_Holding_Weights.mp4","length":2.4,"wombles":[],"tags":["weightlifting","arena"]},{"id":"05_Weightlifting/08_Arena_Overhead_Press","episode":"Weightlifting","title":"Pressing the Weights Overhead","description":"Pass off. Get off my nose. What about that? Yeah.","thumbnail":"assets/jpg/thumbs/05_Weightlifting/08_Arena_Overhead_Press.jpg","src":"assets/mp4/05_Weightlifting/08_Arena_Overhead_Press.mp4","length":9.22,"wombles":[],"tags":["weightlifting","arena"]},{"id":"05_Weightlifting/09_Judges_Bench_Applauding","episode":"Weightlifting","title":"Judges Applauding the Lift","description":"Oh, what a load of rubbish.","thumbnail":"assets/jpg/thumbs/05_Weightlifting/09_Judges_Bench_Applauding.jpg","src":"assets/mp4/05_Weightlifting/09_Judges_Bench_Applauding.mp4","length":2.41,"wombles":[],"tags":["weightlifting","judges bench","cheering"]},{"id":"05_Weightlifting/10_Arena_Dropped_Weight","episode":"Weightlifting","title":"Dropping the Heavy Weights","description":"(upbeat music)","thumbnail":"assets/jpg/thumbs/05_Weightlifting/10_Arena_Dropped_Weight.jpg","src":"assets/mp4/05_Weightlifting/10_Arena_Dropped_Weight.mp4","length":5.89,"wombles":[],"tags":["weightlifting","arena","crash","music"]},{"id":"05_Weightlifting/11_Judges_Bench_Shocked","episode":"Weightlifting","title":"Judges Reacting with Laughter","description":"(laughing) Yeah, that was it. Yeah, that was it.","thumbnail":"assets/jpg/thumbs/05_Weightlifting/11_Judges_Bench_Shocked.jpg","src":"assets/mp4/05_Weightlifting/11_Judges_Bench_Shocked.mp4","length":5.21,"wombles":[],"tags":["weightlifting","judges bench","laughing","shocked"]},{"id":"05_Weightlifting/12_Ringmaster_Closeup","episode":"Weightlifting","title":"Introducing Senor Orinoco El Womble","description":"And now, that fearless bearback rider, Senor Ounoko El Wombo!","thumbnail":"assets/jpg/thumbs/05_Weightlifting/12_Ringmaster_Closeup.jpg","src":"assets/mp4/05_Weightlifting/12_Ringmaster_Closeup.mp4","length":8.9,"wombles":["Orinoco"],"tags":["weightlifting","arena","closeup"]},{"id":"05_Weightlifting/13_Path_Womble_With_Tin","episode":"Weightlifting","title":"Womble Carrying a Tin Along the Path","description":"(upbeat music)","thumbnail":"assets/jpg/thumbs/05_Weightlifting/13_Path_Womble_With_Tin.jpg","src":"assets/mp4/05_Weightlifting/13_Path_Womble_With_Tin.mp4","length":0.88,"wombles":[],"tags":["weightlifting","tin tray","music"]},{"id":"05_Weightlifting/14_Judges_Bench_End","episode":"Weightlifting","title":"Judges Wrapping Up the Event","description":"Already","thumbnail":"assets/jpg/thumbs/05_Weightlifting/14_Judges_Bench_End.jpg","src":"assets/mp4/05_Weightlifting/14_Judges_Bench_End.mp4","length":0.88,"wombles":[],"tags":["weightlifting","judges bench"]},{"id":"06_Tricycle_Race/01_Empty_Track_Start","episode":"Tricycle Race","title":"Waiting at the Empty Race Track","description":"Oh, I know. I'm going to get it.","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/01_Empty_Track_Start.jpg","src":"assets/mp4/06_Tricycle_Race/01_Empty_Track_Start.mp4","length":20.08,"wombles":[],"tags":["tricycle","track"]},{"id":"06_Tricycle_Race/02_Judges_Bench_Watching","episode":"Tricycle Race","title":"Judges Watching the Track","description":"I knew he'd come a couple.","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/02_Judges_Bench_Watching.jpg","src":"assets/mp4/06_Tricycle_Race/02_Judges_Bench_Watching.mp4","length":2.45,"wombles":[],"tags":["tricycle","judges bench"]},{"id":"06_Tricycle_Race/03_Track_Orinoco_On_Tricycle","episode":"Tricycle Race","title":"Orinoco Pedalling the Tricycle","description":"Oh, hey, buddy. It's very funny. Too much money. Yes. Bitch. Bitch. Saddle. John Wayne. You're the fool. I'll be out of it. I'll be out of it himself.","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/03_Track_Orinoco_On_Tricycle.jpg","src":"assets/mp4/06_Tricycle_Race/03_Track_Orinoco_On_Tricycle.mp4","length":13.9,"wombles":["Orinoco"],"tags":["tricycle","track"]},{"id":"06_Tricycle_Race/04_Track_Bulgaria_Walking","episode":"Tricycle Race","title":"Bulgaria Hurrying Off the Track","description":"But now I shall have to leave quickly. Oh! Oh! Oh! Here, that boy.","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/04_Track_Bulgaria_Walking.jpg","src":"assets/mp4/06_Tricycle_Race/04_Track_Bulgaria_Walking.mp4","length":4.66,"wombles":["Great Uncle Bulgaria"],"tags":["tricycle","track","walking"]},{"id":"06_Tricycle_Race/05_Bushes_Wombles_With_Mallet","episode":"Tricycle Race","title":"Carrying Tobermory's Hammers to the Games","description":"Tom, what are you doing with Turbimore's best hammers? Well, I don't know, really. Matt Wombu said, bring him over here to Highland Flings, or something, and go to Froben. Highland Flings? The Highland Games, you know. [LAUGHING]","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/05_Bushes_Wombles_With_Mallet.jpg","src":"assets/mp4/06_Tricycle_Race/05_Bushes_Wombles_With_Mallet.mp4","length":16.53,"wombles":["Tomsk","Tobermory","MacWomble"],"tags":["tricycle","hammer throw","highland games","bushes","laughing"]},{"id":"06_Tricycle_Race/06_Judges_Bench_Watching_End","episode":"Tricycle Race","title":"Announcing the MacWimbledon Highland Games","description":"I'm proud, proud to be announcing the Mac Wimbledon Highland Games. First, we will have Orinoco, who will hull the hammer.","thumbnail":"assets/jpg/thumbs/06_Tricycle_Race/06_Judges_Bench_Watching_End.jpg","src":"assets/mp4/06_Tricycle_Race/06_Judges_Bench_Watching_End.mp4","length":10.8,"wombles":["Orinoco"],"tags":["tricycle","hammer throw","highland games","judges bench"]},{"id":"07_Hammer_Throw/01_Field_Orinoco_With_Mallets","episode":"Hammer Throw","title":"Orinoco Lines Up the Hammer Throw","description":"Yes, Fr. Hammer. Here we go. Oh, dear.","thumbnail":"assets/jpg/thumbs/07_Hammer_Throw/01_Field_Orinoco_With_Mallets.jpg","src":"assets/mp4/07_Hammer_Throw/01_Field_Orinoco_With_Mallets.mp4","length":11.28,"wombles":["Orinoco"],"tags":["hammer throw","field"]},{"id":"07_Hammer_Throw/02_Judges_Bench_Watching","episode":"Hammer Throw","title":"Admiring Tobermory's Best Hammers","description":"That's one of my embers, you know. Oh, yeah, it's one of your double moist embers. Good.","thumbnail":"assets/jpg/thumbs/07_Hammer_Throw/02_Judges_Bench_Watching.jpg","src":"assets/mp4/07_Hammer_Throw/02_Judges_Bench_Watching.mp4","length":5,"wombles":[],"tags":["hammer throw","judges bench"]},{"id":"07_Hammer_Throw/03_Field_Orinoco_Throwing_At_Tree","episode":"Hammer Throw","title":"Orinoco Hurls the Hammer at a Tree","description":"(baby cooing)","thumbnail":"assets/jpg/thumbs/07_Hammer_Throw/03_Field_Orinoco_Throwing_At_Tree.jpg","src":"assets/mp4/07_Hammer_Throw/03_Field_Orinoco_Throwing_At_Tree.mp4","length":1.93,"wombles":["Orinoco"],"tags":["hammer throw","field","woods"]},{"id":"07_Hammer_Throw/04_Judges_Bench_Reaction","episode":"Hammer Throw","title":"Judges Watching the Hammer Fly","description":"(whistles)","thumbnail":"assets/jpg/thumbs/07_Hammer_Throw/04_Judges_Bench_Reaction.jpg","src":"assets/mp4/07_Hammer_Throw/04_Judges_Bench_Reaction.mp4","length":2.17,"wombles":[],"tags":["hammer throw","judges bench","whistling"]},{"id":"07_Hammer_Throw/05_Tree_Stump_Orinoco_Stuck","episode":"Hammer Throw","title":"Orinoco Stuck in a Tree Stump","description":"Oh, sorry about that.","thumbnail":"assets/jpg/thumbs/07_Hammer_Throw/05_Tree_Stump_Orinoco_Stuck.jpg","src":"assets/mp4/07_Hammer_Throw/05_Tree_Stump_Orinoco_Stuck.mp4","length":7.56,"wombles":["Orinoco"],"tags":["hammer throw","woods","crash"]},{"id":"08_Tossing_the_Caber/01_Field_MacWomble_Bagpipes","episode":"Tossing the Caber","title":"MacWomble Plays Bagpipes for the Sword Dance","description":"I forgot to let go of the foolish lad. Well, next we have Wellington and Bongo doing the sword dance accompanied by me.","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/01_Field_MacWomble_Bagpipes.jpg","src":"assets/mp4/08_Tossing_the_Caber/01_Field_MacWomble_Bagpipes.mp4","length":12.4,"wombles":["Bungo","MacWomble","Wellington"],"tags":["caber","highland games","field"]},{"id":"08_Tossing_the_Caber/02_Field_Tobermory_and_Bungo","episode":"Tossing the Caber","title":"Wellington and Bungo's Sword Dance Mishap","description":"Oh, you're willing to win! Say, \\"Ahh!\\" Or because I got a fork stuck at you. Oh, sorry. Oh, dear. That'll hurt.","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/02_Field_Tobermory_and_Bungo.jpg","src":"assets/mp4/08_Tossing_the_Caber/02_Field_Tobermory_and_Bungo.mp4","length":16.38,"wombles":["Bungo","Tobermory"],"tags":["caber","field","crash"]},{"id":"08_Tossing_the_Caber/03_Field_MacWomble_Closeup","episode":"Tossing the Caber","title":"MacWomble Announces the Caber Toss","description":"Oh, you're supposed to dance, no. Oh, never mind. Next, we have \\"Tossing the Week\\" cable by Tom's. Here he is.","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/03_Field_MacWomble_Closeup.jpg","src":"assets/mp4/08_Tossing_the_Caber/03_Field_MacWomble_Closeup.mp4","length":9.86,"wombles":["Tomsk","MacWomble"],"tags":["caber","field","closeup"]},{"id":"08_Tossing_the_Caber/04_Lawn_Tomsk_With_Caber","episode":"Tossing the Caber","title":"Tomsk Struggles to Lift the Caber","description":"Yeah, at the Kyber, I don't know, go out of it. Hang on, let's go to this stand-up. Go to that stand-in. Oh, heavy at the top, innit?","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/04_Lawn_Tomsk_With_Caber.jpg","src":"assets/mp4/08_Tossing_the_Caber/04_Lawn_Tomsk_With_Caber.mp4","length":15.14,"wombles":["Tomsk"],"tags":["caber","lawn"]},{"id":"08_Tossing_the_Caber/05_Sky_Flying_Caber","episode":"Tossing the Caber","title":"The Caber Soars Through the Sky","description":"(whistling)","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/05_Sky_Flying_Caber.jpg","src":"assets/mp4/08_Tossing_the_Caber/05_Sky_Flying_Caber.mp4","length":3.62,"wombles":[],"tags":["caber","sky","whistling"]},{"id":"08_Tossing_the_Caber/06_Judges_Bench_Watching","episode":"Tossing the Caber","title":"Judges Screaming as the Caber Falls","description":"(screaming)","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/06_Judges_Bench_Watching.jpg","src":"assets/mp4/08_Tossing_the_Caber/06_Judges_Bench_Watching.mp4","length":1.9,"wombles":[],"tags":["caber","judges bench","shocked"]},{"id":"08_Tossing_the_Caber/07_Greenhouse_Caber_Impact_Closeup","episode":"Tossing the Caber","title":"Caber Smashes into the Greenhouse","description":"Oh! Oh! Stumps!","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/07_Greenhouse_Caber_Impact_Closeup.jpg","src":"assets/mp4/08_Tossing_the_Caber/07_Greenhouse_Caber_Impact_Closeup.mp4","length":3.66,"wombles":["Tomsk"],"tags":["caber","greenhouse","crash","closeup"]},{"id":"08_Tossing_the_Caber/08_Garden_Madame_Cholet_Greenhouse","episode":"Tossing the Caber","title":"Madame Cholet's Squashed Greenhouse","description":"You foolish boy! My springlet is all squashed!","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/08_Garden_Madame_Cholet_Greenhouse.jpg","src":"assets/mp4/08_Tossing_the_Caber/08_Garden_Madame_Cholet_Greenhouse.mp4","length":5.06,"wombles":["Madame Cholet"],"tags":["caber","garden","greenhouse","crash"]},{"id":"08_Tossing_the_Caber/09_Greenhouse_Wreckage_Closeup","episode":"Tossing the Caber","title":"Inspecting the Greenhouse Wreckage","description":"Oh look at that!","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/09_Greenhouse_Wreckage_Closeup.jpg","src":"assets/mp4/08_Tossing_the_Caber/09_Greenhouse_Wreckage_Closeup.mp4","length":2.48,"wombles":[],"tags":["caber","greenhouse","closeup"]},{"id":"08_Tossing_the_Caber/10_Garden_Madame_Cholet_Aftermath","episode":"Tossing the Caber","title":"Making Tea Before the Tug of War","description":"Oh, I'd better make some tea. It is safer. Oh, it was a very good throw in many ways. Hey. Oh, next. And finally, it's a great tug of war between me and all the young wumbles. [LAUGHS]","thumbnail":"assets/jpg/thumbs/08_Tossing_the_Caber/10_Garden_Madame_Cholet_Aftermath.jpg","src":"assets/mp4/08_Tossing_the_Caber/10_Garden_Madame_Cholet_Aftermath.mp4","length":15.44,"wombles":["Madame Cholet"],"tags":["caber","tug of war","garden","tea","laughing"]},{"id":"09_Tug_of_War/01_Field_Team_Pulling_Rope","episode":"Tug of War","title":"Young Wombles Pulling the Rope","description":"Yeah good girls. It's fine. Stay behind. Oh, I let go. Silly.","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/01_Field_Team_Pulling_Rope.jpg","src":"assets/mp4/09_Tug_of_War/01_Field_Team_Pulling_Rope.mp4","length":6.54,"wombles":[],"tags":["tug of war","field"]},{"id":"09_Tug_of_War/02_Field_MacWomble_Pulling","episode":"Tug of War","title":"MacWomble Gains the Upper Hand","description":"Ah, I got them!","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/02_Field_MacWomble_Pulling.jpg","src":"assets/mp4/09_Tug_of_War/02_Field_MacWomble_Pulling.mp4","length":1.58,"wombles":["MacWomble"],"tags":["tug of war","field"]},{"id":"09_Tug_of_War/03_Field_Team_Straining","episode":"Tug of War","title":"The Team Straining on the Rope","description":"Come on, are we okay?","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/03_Field_Team_Straining.jpg","src":"assets/mp4/09_Tug_of_War/03_Field_Team_Straining.mp4","length":2.18,"wombles":[],"tags":["tug of war","field"]},{"id":"09_Tug_of_War/04_Field_MacWomble_Heaving","episode":"Tug of War","title":"MacWomble Loses His Footing","description":"Oh, did it make a strong luck? Huh? Oh no. I'm going... Oh!","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/04_Field_MacWomble_Heaving.jpg","src":"assets/mp4/09_Tug_of_War/04_Field_MacWomble_Heaving.mp4","length":8.98,"wombles":["MacWomble"],"tags":["weightlifting","tug of war","field"]},{"id":"09_Tug_of_War/05_Burrow_Entrance_Madame_Cholet","episode":"Tug of War","title":"Madame Cholet Calls Half-Time for Tea","description":"Oh, half-time! Be-time! Be-time!","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/05_Burrow_Entrance_Madame_Cholet.jpg","src":"assets/mp4/09_Tug_of_War/05_Burrow_Entrance_Madame_Cholet.mp4","length":4.13,"wombles":["Madame Cholet"],"tags":["tug of war","burrow"]},{"id":"09_Tug_of_War/06_Field_Team_Near_Stump","episode":"Tug of War","title":"Tug of War Tactics Near the Stump","description":"See time we can't go and tug in a war and then I'm going, yeah please have a rear, can't get around there. Yes, cop out of that bunker, yes whipper, granny, a reef, not on top of him. It's really the way now go, it's really cool.","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/06_Field_Team_Near_Stump.jpg","src":"assets/mp4/09_Tug_of_War/06_Field_Team_Near_Stump.mp4","length":13.29,"wombles":[],"tags":["tug of war","field"]},{"id":"09_Tug_of_War/07_Field_MacWomble_End","episode":"Tug of War","title":"MacWomble Singing After the Match","description":"*sings*","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/07_Field_MacWomble_End.jpg","src":"assets/mp4/09_Tug_of_War/07_Field_MacWomble_End.mp4","length":3.5,"wombles":["MacWomble"],"tags":["tug of war","field","music"]},{"id":"09_Tug_of_War/08_Lawn_Camera_Crew_Arrival","episode":"Tug of War","title":"Setting Up Tomsk for Press-Ups","description":"Right, TomSka, would you do some press ups please? And when I say go, start. Right?","thumbnail":"assets/jpg/thumbs/09_Tug_of_War/08_Lawn_Camera_Crew_Arrival.jpg","src":"assets/mp4/09_Tug_of_War/08_Lawn_Camera_Crew_Arrival.mp4","length":5.17,"wombles":["Tomsk"],"tags":["tug of war","filming","exercise","lawn"]},{"id":"10_Filming_the_Games/01_Camera_Tobermory_Closeup","episode":"Filming the Games","title":"Tobermory Calls Action Behind the Camera","description":"Yes, good. Oh, go!","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/01_Camera_Tobermory_Closeup.jpg","src":"assets/mp4/10_Filming_the_Games/01_Camera_Tobermory_Closeup.mp4","length":2.54,"wombles":["Tobermory"],"tags":["filming","closeup"]},{"id":"10_Filming_the_Games/02_Lawn_Womble_Crawling","episode":"Filming the Games","title":"Struggling Through the Press-Ups","description":"Hey, one, two, three. Can't stop now. Please, because I'm tired.","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/02_Lawn_Womble_Crawling.jpg","src":"assets/mp4/10_Filming_the_Games/02_Lawn_Womble_Crawling.mp4","length":6.78,"wombles":[],"tags":["filming","lawn","crawling"]},{"id":"10_Filming_the_Games/03_Camera_Tobermory_Operating","episode":"Filming the Games","title":"Tobermory's Camera Malfunctions","description":"I... Sam, tell me, sorry. Camera wasn't working properly. Could you start again, please? Sorry, Tom's...","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/03_Camera_Tobermory_Operating.jpg","src":"assets/mp4/10_Filming_the_Games/03_Camera_Tobermory_Operating.mp4","length":9.05,"wombles":["Tomsk","Tobermory"],"tags":["filming"]},{"id":"10_Filming_the_Games/04_Lawn_Wide_Filming_Crew","episode":"Filming the Games","title":"Wide Shot of the Filming Crew","description":"*mumbling*","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/04_Lawn_Wide_Filming_Crew.jpg","src":"assets/mp4/10_Filming_the_Games/04_Lawn_Wide_Filming_Crew.mp4","length":3.77,"wombles":[],"tags":["filming","lawn"]},{"id":"10_Filming_the_Games/05_Camera_Two_Wombles_Closeup","episode":"Filming the Games","title":"Asking the Wombles to Smile for the Camera","description":"Could you smile? Who's both? Who's Tomsie? Smile and...","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/05_Camera_Two_Wombles_Closeup.jpg","src":"assets/mp4/10_Filming_the_Games/05_Camera_Two_Wombles_Closeup.mp4","length":3.33,"wombles":["Tomsk"],"tags":["filming","closeup"]},{"id":"10_Filming_the_Games/06_Lawn_Wide_Filming_End","episode":"Filming the Games","title":"Wrapping Up the Filming Session","description":"Press up at the same page. It's a difficult word.","thumbnail":"assets/jpg/thumbs/10_Filming_the_Games/06_Lawn_Wide_Filming_End.jpg","src":"assets/mp4/10_Filming_the_Games/06_Lawn_Wide_Filming_End.mp4","length":4.89,"wombles":[],"tags":["filming","exercise","lawn"]},{"id":"11_Building_a_Bicycle/01_Autumn_Hill_Tomsk_Tricycle","episode":"Building a Bicycle","title":"Tomsk Attempts to Ride the Tricycle","description":"Hey, look out. I'm gonna try and ride this bicycle. Hmph. Gonna get on there and it's to the front.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/01_Autumn_Hill_Tomsk_Tricycle.jpg","src":"assets/mp4/11_Building_a_Bicycle/01_Autumn_Hill_Tomsk_Tricycle.mp4","length":8.6,"wombles":["Tomsk"],"tags":["tricycle","bicycle","hill","autumn"]},{"id":"11_Building_a_Bicycle/02_Autumn_Woods_Leaves_Path","episode":"Building a Bicycle","title":"Speeding Down the Leafy Path","description":"Whoa!","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/02_Autumn_Woods_Leaves_Path.jpg","src":"assets/mp4/11_Building_a_Bicycle/02_Autumn_Woods_Leaves_Path.mp4","length":2.1,"wombles":[],"tags":["bicycle","woods","autumn"]},{"id":"11_Building_a_Bicycle/03_Autumn_Orinoco_Closeup","episode":"Building a Bicycle","title":"Orinoco Watching in Doubt","description":"Oh, I don't know.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/03_Autumn_Orinoco_Closeup.jpg","src":"assets/mp4/11_Building_a_Bicycle/03_Autumn_Orinoco_Closeup.mp4","length":2.76,"wombles":["Orinoco"],"tags":["bicycle","autumn","closeup"]},{"id":"11_Building_a_Bicycle/04_Autumn_Hill_Leaf_Pile_Crash","episode":"Building a Bicycle","title":"Crashing into a Pile of Autumn Leaves","description":"Oh my stomach!","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/04_Autumn_Hill_Leaf_Pile_Crash.jpg","src":"assets/mp4/11_Building_a_Bicycle/04_Autumn_Hill_Leaf_Pile_Crash.mp4","length":2.65,"wombles":[],"tags":["bicycle","hill","autumn","crash"]},{"id":"11_Building_a_Bicycle/05_Autumn_Hill_Tobermory_Wheel","episode":"Building a Bicycle","title":"Finding Orinoco Buried in the Leaves","description":"What a super real super runner. And good heavens. I say what a long rumble. Orenoka did you know you grown your","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/05_Autumn_Hill_Tobermory_Wheel.jpg","src":"assets/mp4/11_Building_a_Bicycle/05_Autumn_Hill_Tobermory_Wheel.mp4","length":12.52,"wombles":["Tobermory"],"tags":["bicycle","hill","autumn","wheel"]},{"id":"11_Building_a_Bicycle/06_Leaf_Pile_Tobermory_and_Orinoco","episode":"Building a Bicycle","title":"Discussing the Leaf Pile Problem","description":"Who are from there to that nittest as tall as a human being? Where'd my boss say, \\"I can't ride, but back with all these leaves.\\"","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/06_Leaf_Pile_Tobermory_and_Orinoco.jpg","src":"assets/mp4/11_Building_a_Bicycle/06_Leaf_Pile_Tobermory_and_Orinoco.mp4","length":13.05,"wombles":["Orinoco","Tobermory"],"tags":["bicycle","autumn"]},{"id":"11_Building_a_Bicycle/07_Leaf_Pile_Tobermory_Thinking","episode":"Building a Bicycle","title":"Tobermory Plans a Leaf-Collecting Bike","description":"Hmm, here's a bike. Well, you know, it's a tricycle, tricycle, tricycle, and what else would we need? Oh!","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/07_Leaf_Pile_Tobermory_Thinking.jpg","src":"assets/mp4/11_Building_a_Bicycle/07_Leaf_Pile_Tobermory_Thinking.mp4","length":7.7,"wombles":["Tobermory"],"tags":["tricycle","bicycle","autumn","thinking"]},{"id":"11_Building_a_Bicycle/08_Bicycle_Wheel_In_Leaves_Closeup","episode":"Building a Bicycle","title":"Spotting the Spare Bicycle Wheel","description":"The wheel, of course.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/08_Bicycle_Wheel_In_Leaves_Closeup.jpg","src":"assets/mp4/11_Building_a_Bicycle/08_Bicycle_Wheel_In_Leaves_Closeup.mp4","length":1.57,"wombles":[],"tags":["bicycle","autumn","wheel","closeup"]},{"id":"11_Building_a_Bicycle/09_Leaf_Pile_Two_Wombles_Talking","episode":"Building a Bicycle","title":"Examining the Thick Pile of Leaves","description":"It is thick. It's thick. What is it? It's thick. How can they even think it?","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/09_Leaf_Pile_Two_Wombles_Talking.jpg","src":"assets/mp4/11_Building_a_Bicycle/09_Leaf_Pile_Two_Wombles_Talking.mp4","length":4.84,"wombles":[],"tags":["bicycle","autumn"]},{"id":"11_Building_a_Bicycle/10_Workshop_Bicycle_Plans","episode":"Building a Bicycle","title":"Drawing Up Bicycle Plans in the Workshop","description":"Then we had this weird hair which... Look, Tom's don't make so much noise, please. I'm sorry I got a loud hammer.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/10_Workshop_Bicycle_Plans.jpg","src":"assets/mp4/11_Building_a_Bicycle/10_Workshop_Bicycle_Plans.mp4","length":8.64,"wombles":["Tomsk"],"tags":["bicycle","hammer throw","workshop"]},{"id":"11_Building_a_Bicycle/11_Workshop_Orinoco_Carrying_Parts","episode":"Building a Bicycle","title":"Orinoco Brings Wood to the Workshop","description":"oh he got the wood yes I got the wood here yeah good now we've got the wood and we're gonna wheel","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/11_Workshop_Orinoco_Carrying_Parts.jpg","src":"assets/mp4/11_Building_a_Bicycle/11_Workshop_Orinoco_Carrying_Parts.mp4","length":5.74,"wombles":["Orinoco"],"tags":["bicycle","workshop","wheel"]},{"id":"11_Building_a_Bicycle/12_Workshop_Tobermory_Building","episode":"Building a Bicycle","title":"Using Knitting Needles as Wheel Spikes","description":"Never mind, these old knitting needles here, they'll do a spice, you see, through there. Oh, got a wiggle on that. Oh, don't do me.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/12_Workshop_Tobermory_Building.jpg","src":"assets/mp4/11_Building_a_Bicycle/12_Workshop_Tobermory_Building.mp4","length":8.4,"wombles":["Tobermory"],"tags":["bicycle","workshop","knitting needles"]},{"id":"11_Building_a_Bicycle/13_Burrow_Entrance_Autumn_Leaves","episode":"Building a Bicycle","title":"Autumn Leaves Outside the Burrow","description":"He's now heard. Dear me. Dear me, what is this?","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/13_Burrow_Entrance_Autumn_Leaves.jpg","src":"assets/mp4/11_Building_a_Bicycle/13_Burrow_Entrance_Autumn_Leaves.mp4","length":7.24,"wombles":[],"tags":["bicycle","burrow","autumn"]},{"id":"11_Building_a_Bicycle/14_Workshop_Bulgaria_Inspecting","episode":"Building a Bicycle","title":"Great Uncle Bulgaria Inspects the Invention","description":"What is that, dear boy?","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/14_Workshop_Bulgaria_Inspecting.jpg","src":"assets/mp4/11_Building_a_Bicycle/14_Workshop_Bulgaria_Inspecting.mp4","length":4.42,"wombles":["Great Uncle Bulgaria"],"tags":["bicycle","workshop"]},{"id":"11_Building_a_Bicycle/15_Autumn_Woods_Orinoco_Basket","episode":"Building a Bicycle","title":"Testing the Leaf-Picker Contraption","description":"There's a leaf picker up out of grapes Uncle Bob goes she picks up leaves like that is the leaf pick them up off the barrel keep pedaling","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/15_Autumn_Woods_Orinoco_Basket.jpg","src":"assets/mp4/11_Building_a_Bicycle/15_Autumn_Woods_Orinoco_Basket.mp4","length":8,"wombles":["Great Uncle Bulgaria","Orinoco"],"tags":["bicycle","woods","autumn","basket"]},{"id":"11_Building_a_Bicycle/16_Autumn_Tree_Trunk_Leaves","episode":"Building a Bicycle","title":"Picking Up Leaves on the Spiked Wheel","description":"Tom set it, keep going round, let's go. All these spikes, you see, they stick in the leaves and come up and I get hold of them and I'm","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/16_Autumn_Tree_Trunk_Leaves.jpg","src":"assets/mp4/11_Building_a_Bicycle/16_Autumn_Tree_Trunk_Leaves.mp4","length":8.46,"wombles":["Tomsk"],"tags":["bicycle","woods","autumn"]},{"id":"11_Building_a_Bicycle/17_Bicycle_Wheel_Rolling_Closeup","episode":"Building a Bicycle","title":"Counting Thousands of Collected Leaves","description":"We'll count them a month, chief. Well, I don't count them all because there's thousands of millions and trillions in zillion.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/17_Bicycle_Wheel_Rolling_Closeup.jpg","src":"assets/mp4/11_Building_a_Bicycle/17_Bicycle_Wheel_Rolling_Closeup.mp4","length":5.29,"wombles":[],"tags":["bicycle","wheel","closeup"]},{"id":"11_Building_a_Bicycle/18_Autumn_Path_Orinoco_Walking","episode":"Building a Bicycle","title":"Orinoco Walking Along the Autumn Path","description":"How are we doing over here? Oh fine. I've got one tip. I love these.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/18_Autumn_Path_Orinoco_Walking.jpg","src":"assets/mp4/11_Building_a_Bicycle/18_Autumn_Path_Orinoco_Walking.mp4","length":5.58,"wombles":["Orinoco"],"tags":["bicycle","autumn","walking"]},{"id":"11_Building_a_Bicycle/19_Autumn_Woods_Tandem_Ride","episode":"Building a Bicycle","title":"Riding the Tandem Through the Autumn Woods","description":"I think we'll go back over that bit, please talk? Yeah, right, we'll go back over that bit on that.","thumbnail":"assets/jpg/thumbs/11_Building_a_Bicycle/19_Autumn_Woods_Tandem_Ride.jpg","src":"assets/mp4/11_Building_a_Bicycle/19_Autumn_Woods_Tandem_Ride.mp4","length":7.75,"wombles":[],"tags":["bicycle","woods","autumn"]}]`), Lu = ({
  label: c,
  icon: n,
  mode: s = "light",
  size: o = 48,
  disabled: r = !1,
  onClick: f
}) => {
  const m = P.useRef(null), [d, p] = P.useState(!1), [y, g] = P.useState(!1);
  P.useEffect(() => {
    const k = m.current;
    return () => {
      k && Xe.killTweensOf(k);
    };
  }, []);
  const b = s === "dark", S = d ? b ? "#1e293b" : "#f1f5f9" : b ? "#0f172a" : "#ffffff", R = b ? "#334155" : "#2A2A2A", C = b ? "#f8fafc" : "#0f172a", v = b ? "#020617" : "#2A2A2A";
  return /* @__PURE__ */ T.jsx(
    "button",
    {
      ref: m,
      type: "button",
      disabled: r,
      "aria-label": c,
      title: c,
      onClick: () => {
        r || (K4(m.current), f());
      },
      onPointerEnter: () => {
        r || (p(!0), Xu(m.current));
      },
      onPointerLeave: () => {
        p(!1), Vu(m.current);
      },
      onPointerDown: () => {
        r || m0(m.current);
      },
      onFocus: (k) => {
        k.currentTarget.matches(":focus-visible") && g(!0), r || Xu(m.current);
      },
      onBlur: () => {
        g(!1), Vu(m.current);
      },
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: o,
        height: o,
        minWidth: 44,
        minHeight: 44,
        padding: 0,
        margin: 0,
        borderRadius: Math.round(o * 0.25),
        background: S,
        color: C,
        border: `2px solid ${R}`,
        boxShadow: `3px 3px 0px 0px ${v}`,
        cursor: r ? "not-allowed" : "pointer",
        opacity: r ? 0.45 : 1,
        outline: y ? "3px solid #15868F" : "none",
        outlineOffset: 3,
        willChange: "transform"
      },
      children: n
    }
  );
}, G6 = ({
  videoRef: c,
  videoUrl: n,
  title: s,
  hasStarted: o,
  isFullscreen: r = !1,
  isMuted: f = !1,
  clipNumber: m,
  mode: d = "light",
  surroundSrc: p,
  onTogglePlay: y,
  onToggleFullscreen: g,
  onPlayStateChange: b,
  onEnded: S
}) => {
  const [R, C] = P.useState(
    () => typeof window < "u" ? window.matchMedia("(max-width: 560px)").matches : !1
  ), [v, k] = P.useState(
    () => typeof window < "u" ? window.innerHeight > window.innerWidth : !1
  ), H = P.useRef(null), Y = P.useRef(!1);
  P.useEffect(() => {
    if (typeof window > "u") return;
    const Z = window.matchMedia("(max-width: 560px)");
    C(Z.matches);
    const K = (_) => C(_.matches);
    return Z.addEventListener("change", K), () => Z.removeEventListener("change", K);
  }, []), P.useEffect(() => {
    if (typeof window > "u") return;
    const Z = () => {
      k(window.innerHeight > window.innerWidth);
    };
    return Z(), window.addEventListener("resize", Z), window.addEventListener("orientationchange", Z), () => {
      window.removeEventListener("resize", Z), window.removeEventListener("orientationchange", Z);
    };
  }, []), P.useEffect(() => {
    var K, _;
    const Z = H.current;
    if (Z)
      if (r)
        en() || Xe.fromTo(
          Z,
          { scale: 0.72, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity"
          }
        ), typeof Z.requestFullscreen == "function" && Z.requestFullscreen().then(() => {
          var X, q;
          Y.current = !0;
          const B = screen.orientation;
          (q = (X = B == null ? void 0 : B.lock) == null ? void 0 : X.call(B, "landscape")) == null || q.catch(() => {
          });
        }).catch(() => {
          Y.current = !1;
        });
      else {
        typeof document < "u" && document.fullscreenElement === Z && (Y.current = !1, (K = document.exitFullscreen) == null || K.call(document).catch(() => {
        }));
        try {
          const B = screen.orientation;
          (_ = B == null ? void 0 : B.unlock) == null || _.call(B);
        } catch {
        }
      }
  }, [r]), P.useEffect(() => {
    if (!r || typeof document > "u") return;
    const Z = () => {
      Y.current && !document.fullscreenElement && (Y.current = !1, g == null || g());
    }, K = (_) => {
      _.key === "Escape" && !document.fullscreenElement && (g == null || g());
    };
    return document.addEventListener("fullscreenchange", Z), window.addEventListener("keydown", K), () => {
      document.removeEventListener("fullscreenchange", Z), window.removeEventListener("keydown", K);
    };
  }, [r, g]);
  const D = d === "dark" ? "rgba(2, 6, 23, 0.72)" : "rgba(42, 27, 16, 0.36)";
  return /* @__PURE__ */ T.jsxs(
    "div",
    {
      style: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%"
      },
      children: [
        /* @__PURE__ */ T.jsxs(
          "svg",
          {
            viewBox: "0 0 220 46",
            width: 196,
            height: 41,
            "aria-hidden": "true",
            style: { display: "block", marginBottom: -4, zIndex: 2 },
            children: [
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 102 38 Q 84 22 48 9",
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: "3.2",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 102 38 Q 84 22 48 9",
                  fill: "none",
                  stroke: "#cbd5e1",
                  strokeWidth: "1",
                  strokeLinecap: "round",
                  opacity: "0.65"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 118 38 Q 140 20 176 11",
                  fill: "none",
                  stroke: "#64748b",
                  strokeWidth: "3.2",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 118 38 Q 140 20 176 11",
                  fill: "none",
                  stroke: "#cbd5e1",
                  strokeWidth: "1",
                  strokeLinecap: "round",
                  opacity: "0.65"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 65 15 L 55 21 L 60 25 Z",
                  fill: "#c83e2b",
                  stroke: "#5c1a12",
                  strokeWidth: "1",
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "path",
                {
                  d: "M 65 15 L 72 24 L 66 26 Z",
                  fill: "#d94e3a",
                  stroke: "#5c1a12",
                  strokeWidth: "1",
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ T.jsx("circle", { cx: "65", cy: "15", r: "2.8", fill: "#b02f1e", stroke: "#5c1a12", strokeWidth: "1" }),
              /* @__PURE__ */ T.jsx("circle", { cx: "48", cy: "9", r: "4.2", fill: "#d4a24c", stroke: "#4a3210", strokeWidth: "1.4" }),
              /* @__PURE__ */ T.jsx("circle", { cx: "47", cy: "8", r: "1.2", fill: "#fef08a", opacity: "0.7" }),
              /* @__PURE__ */ T.jsx("circle", { cx: "176", cy: "11", r: "4.2", fill: "#d4a24c", stroke: "#4a3210", strokeWidth: "1.4" }),
              /* @__PURE__ */ T.jsx("circle", { cx: "175", cy: "10", r: "1.2", fill: "#fef08a", opacity: "0.7" }),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "84",
                  y: "33",
                  width: "52",
                  height: "11",
                  rx: "4",
                  fill: "#7a4b2a",
                  stroke: "#2a1b10",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ T.jsx("rect", { x: "92", y: "31", width: "36", height: "4", rx: "2", fill: "#b78344", stroke: "#2a1b10", strokeWidth: "1.4" })
            ]
          }
        ),
        /* @__PURE__ */ T.jsxs(
          "div",
          {
            style: {
              position: "relative",
              width: "100%",
              padding: "clamp(8px, 2.2vw, 16px) clamp(8px, 2.2vw, 16px) clamp(10px, 2.6vw, 20px)",
              boxSizing: "border-box",
              borderRadius: 20,
              backgroundColor: "#7a4b2a",
              backgroundImage: [
                // Subtle reclaimed timber grain lines
                "repeating-linear-gradient(2deg, rgba(42, 27, 16, 0.08) 0px, rgba(42, 27, 16, 0.08) 2px, transparent 2px, transparent 11px)",
                "repeating-linear-gradient(-1deg, rgba(255, 228, 186, 0.06) 0px, rgba(255, 228, 186, 0.06) 1px, transparent 1px, transparent 17px)",
                "linear-gradient(155deg, #986238 0%, #754624 52%, #553016 100%)"
              ].join(", "),
              border: "3px solid #2a1b10",
              boxShadow: `0 12px 24px ${D}, 5px 6px 0px 0px #2a1b10, inset 0 2px 0 rgba(255, 232, 198, 0.28), inset 0 -3px 0 rgba(42, 27, 16, 0.45)`,
              display: "grid",
              gridTemplateColumns: R ? "1fr" : "1fr clamp(58px, 14vw, 78px)",
              gap: R ? 0 : "clamp(8px, 2vw, 14px)",
              alignItems: "stretch"
            },
            children: [
              p && /* @__PURE__ */ T.jsx(
                "img",
                {
                  src: p,
                  alt: "",
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "fill",
                    pointerEvents: "none",
                    zIndex: 4
                  }
                }
              ),
              [
                { top: 6, left: 6 },
                { top: 6, right: 6 },
                { bottom: 6, left: 6 },
                { bottom: 6, right: 6 }
              ].map((Z, K) => /* @__PURE__ */ T.jsx(
                "div",
                {
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    ...Z,
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 35%, #f3d27a 0%, #c08a32 65%, #7c5316 100%)",
                    border: "1.5px solid #2a1b10",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
                    zIndex: 2,
                    pointerEvents: "none"
                  }
                },
                K
              )),
              /* @__PURE__ */ T.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: R ? 6 : "clamp(5px, 1.4vw, 8px)",
                    padding: R ? 0 : "clamp(6px, 1.8vw, 10px) clamp(6px, 1.8vw, 10px) clamp(5px, 1.5vw, 8px)",
                    borderRadius: R ? 0 : 16,
                    background: R ? "transparent" : "linear-gradient(165deg, #efe4c8 0%, #dfd0ab 60%, #cbb98f 100%)",
                    border: R ? "none" : "2.5px solid #2a1b10",
                    boxShadow: R ? "none" : "inset 0 2px 0 rgba(255, 255, 255, 0.55), inset 0 -2px 4px rgba(92, 68, 36, 0.28), 0 2px 4px rgba(0, 0, 0, 0.25)",
                    minWidth: 0
                  },
                  children: [
                    /* @__PURE__ */ T.jsxs(
                      "button",
                      {
                        ref: H,
                        type: "button",
                        onClick: g ?? y,
                        "aria-label": r ? `Exit full screen for ${s}` : `Play ${s} full screen`,
                        style: r ? {
                          position: "fixed",
                          inset: 0,
                          width: "100vw",
                          height: "100dvh",
                          padding: 0,
                          margin: 0,
                          borderRadius: 0,
                          border: "none",
                          background: "#000000",
                          overflow: "hidden",
                          cursor: "pointer",
                          boxShadow: "none",
                          zIndex: 9999,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          outlineOffset: -3
                        } : {
                          position: "relative",
                          width: "100%",
                          aspectRatio: "4 / 3",
                          padding: 0,
                          margin: 0,
                          borderRadius: 14,
                          border: "4px solid #2a1b10",
                          background: "#0b0f14",
                          overflow: "hidden",
                          cursor: "pointer",
                          boxShadow: "inset 0 0 22px rgba(0, 0, 0, 0.9)",
                          outlineOffset: 3
                        },
                        children: [
                          !o && /* @__PURE__ */ T.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                background: "radial-gradient(circle at 50% 45%, #1e293b 0%, #090d14 100%)"
                              },
                              children: /* @__PURE__ */ T.jsxs(
                                "svg",
                                {
                                  viewBox: "0 0 240 180",
                                  width: "100%",
                                  height: "100%",
                                  "aria-hidden": "true",
                                  style: { display: "block" },
                                  children: [
                                    /* @__PURE__ */ T.jsx("rect", { x: "24", y: "24", width: "32", height: "84", fill: "#e2e8f0", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "56", y: "24", width: "32", height: "84", fill: "#f59e0b", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "88", y: "24", width: "32", height: "84", fill: "#14b8a6", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "120", y: "24", width: "32", height: "84", fill: "#22c55e", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "152", y: "24", width: "32", height: "84", fill: "#a855f7", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "184", y: "24", width: "32", height: "84", fill: "#ef4444", opacity: "0.85" }),
                                    /* @__PURE__ */ T.jsx(
                                      "circle",
                                      {
                                        cx: "120",
                                        cy: "90",
                                        r: "48",
                                        fill: "rgba(15, 23, 42, 0.72)",
                                        stroke: "#f8fafc",
                                        strokeWidth: "2.5"
                                      }
                                    ),
                                    /* @__PURE__ */ T.jsx("line", { x1: "120", y1: "42", x2: "120", y2: "138", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                    /* @__PURE__ */ T.jsx("line", { x1: "72", y1: "90", x2: "168", y2: "90", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                    /* @__PURE__ */ T.jsx("rect", { x: "64", y: "132", width: "112", height: "24", rx: "4", fill: "#0f172a", stroke: "#475569", strokeWidth: "1.5" }),
                                    /* @__PURE__ */ T.jsx(
                                      "text",
                                      {
                                        x: "120",
                                        y: "148",
                                        textAnchor: "middle",
                                        fill: "#f8fafc",
                                        fontSize: "11",
                                        fontWeight: "700",
                                        letterSpacing: "2",
                                        fontFamily: "system-ui, -apple-system, sans-serif",
                                        children: "STAND BY"
                                      }
                                    )
                                  ]
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ T.jsx(
                            "video",
                            {
                              ref: c,
                              src: n,
                              muted: f,
                              playsInline: !0,
                              preload: "metadata",
                              onPlay: () => b(!0),
                              onPause: () => {
                                var Z;
                                (Z = c.current) != null && Z.ended || b(!1);
                              },
                              onEnded: S,
                              style: r ? {
                                display: "block",
                                width: v ? "100dvh" : "100%",
                                height: v ? "100vw" : "100%",
                                maxWidth: "none",
                                maxHeight: "none",
                                flexShrink: 0,
                                transform: v ? "rotate(90deg)" : "none",
                                objectFit: "contain",
                                objectPosition: "center",
                                opacity: o ? 1 : 0
                              } : {
                                display: "block",
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "center",
                                opacity: o ? 1 : 0
                              }
                            }
                          ),
                          !r && /* @__PURE__ */ T.jsx(
                            "span",
                            {
                              "aria-hidden": "true",
                              style: {
                                position: "absolute",
                                inset: 0,
                                pointerEvents: "none",
                                background: "radial-gradient(ellipse 95% 85% at 22% 14%, rgba(255, 250, 235, 0.14) 0%, transparent 52%), radial-gradient(circle at 50% 50%, transparent 62%, rgba(0, 0, 0, 0.34) 100%)"
                              }
                            }
                          ),
                          !r && m !== void 0 && /* @__PURE__ */ T.jsx(
                            "span",
                            {
                              "aria-label": `Clip ${m}`,
                              style: {
                                position: "absolute",
                                left: "clamp(6px, 2vw, 12px)",
                                bottom: "clamp(6px, 2vw, 12px)",
                                width: "clamp(36px, 10vw, 64px)",
                                height: "clamp(36px, 10vw, 64px)",
                                borderRadius: "50%",
                                background: "rgba(15, 23, 42, 0.76)",
                                border: "2.5px solid rgba(255, 250, 235, 0.45)",
                                boxShadow: "0 2px 6px rgba(0, 0, 0, 0.45)",
                                color: "#fffbeb",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                                fontSize: "clamp(14px, 3.8vw, 24px)",
                                fontWeight: 800,
                                fontVariantNumeric: "tabular-nums",
                                lineHeight: 1,
                                pointerEvents: "none",
                                zIndex: 2
                              },
                              children: m
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ T.jsx(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8
                        },
                        children: /* @__PURE__ */ T.jsx(
                          "span",
                          {
                            style: {
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 6,
                              padding: "2px clamp(6px, 2vw, 10px)",
                              borderRadius: 4,
                              background: "linear-gradient(180deg, #e5bf67 0%, #b8832c 100%)",
                              border: "1.5px solid #2a1b10",
                              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
                              fontFamily: 'Georgia, "Times New Roman", Times, serif',
                              fontSize: "clamp(7.5px, 2vw, 10px)",
                              fontWeight: 700,
                              letterSpacing: "0.12em",
                              color: "#2a1b10",
                              textTransform: "uppercase",
                              whiteSpace: "nowrap"
                            },
                            children: "Wimbledon Common"
                          }
                        )
                      }
                    )
                  ]
                }
              ),
              !R && /* @__PURE__ */ T.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px clamp(4px, 1.4vw, 8px)",
                    borderRadius: 12,
                    background: "linear-gradient(180deg, #3a2417 0%, #2a1910 100%)",
                    border: "2px solid #1c110b",
                    boxShadow: "inset 0 2px 6px rgba(0, 0, 0, 0.55)",
                    gap: 10
                  },
                  children: [
                    /* @__PURE__ */ T.jsx(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 8
                        },
                        children: /* @__PURE__ */ T.jsx(
                          "div",
                          {
                            style: {
                              width: 34,
                              height: 34,
                              borderRadius: "50%",
                              background: "radial-gradient(circle at 32% 32%, #f1e6cc 0%, #cab891 65%, #9c885f 100%)",
                              border: "2px solid #1c110b",
                              boxShadow: "0 2px 4px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.6)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center"
                            },
                            children: /* @__PURE__ */ T.jsx(
                              "div",
                              {
                                style: {
                                  width: 4,
                                  height: 16,
                                  borderRadius: 2,
                                  background: "#2a1b10",
                                  transform: "rotate(28deg)"
                                }
                              }
                            )
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ T.jsx(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          width: "100%",
                          flex: "1 1 auto",
                          minHeight: 54,
                          borderRadius: 8,
                          border: "2px solid #1c110b",
                          backgroundColor: "#b99d73",
                          backgroundImage: [
                            "repeating-linear-gradient(0deg, rgba(168, 42, 34, 0.34) 0px, rgba(168, 42, 34, 0.34) 3px, transparent 3px, transparent 14px)",
                            "repeating-linear-gradient(90deg, rgba(168, 42, 34, 0.34) 0px, rgba(168, 42, 34, 0.34) 3px, transparent 3px, transparent 14px)",
                            "repeating-linear-gradient(0deg, rgba(31, 78, 55, 0.36) 6px, rgba(31, 78, 55, 0.36) 8px, transparent 8px, transparent 14px)",
                            "repeating-linear-gradient(90deg, rgba(31, 78, 55, 0.36) 6px, rgba(31, 78, 55, 0.36) 8px, transparent 8px, transparent 14px)"
                          ].join(", "),
                          boxShadow: "inset 0 2px 6px rgba(28, 17, 11, 0.55)"
                        }
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ T.jsx(
          "div",
          {
            "aria-hidden": "true",
            style: {
              display: "flex",
              justifyContent: "space-between",
              width: "82%",
              padding: "0 8px",
              boxSizing: "border-box"
            },
            children: [0, 1].map((Z) => /* @__PURE__ */ T.jsx(
              "div",
              {
                style: {
                  width: 34,
                  height: 10,
                  borderRadius: "0 0 8px 8px",
                  background: "linear-gradient(180deg, #5c361b 0%, #3a200e 100%)",
                  border: "2px solid #2a1b10",
                  borderTop: "none",
                  boxShadow: `0 4px 8px ${D}`
                }
              },
              Z
            ))
          }
        )
      ]
    }
  );
}, A2 = "data:image/jpeg;base64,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";
function L6({
  width: c = "min(380px, 86vw)",
  height: n = "auto",
  mode: s = "light",
  className: o,
  style: r,
  ariaLabel: f = "The Womblator",
  decorative: m = !1
}) {
  const d = P.useId().replace(/:/g, ""), p = `${d}-word`, y = `${d}-wood`, g = `${d}-pill`, b = `${d}-pill-border`, S = `${d}-the-pill`, R = `${d}-scanlines`, C = `${d}-crt-clip`, v = `${d}-nose-clip`, k = s === "dark";
  return /* @__PURE__ */ T.jsx(
    "div",
    {
      className: o,
      style: {
        position: "relative",
        display: "inline-block",
        width: c,
        height: n === "auto" ? void 0 : n,
        aspectRatio: "480 / 96",
        overflow: "visible",
        ...r
      },
      role: m ? void 0 : "img",
      "aria-label": m ? void 0 : f,
      "aria-hidden": m ? !0 : void 0,
      children: /* @__PURE__ */ T.jsxs(
        "svg",
        {
          viewBox: "0 0 480 96",
          width: "100%",
          height: "100%",
          style: { display: "block", overflow: "visible", pointerEvents: "none" },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ T.jsxs("defs", { children: [
              /* @__PURE__ */ T.jsxs("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ T.jsx("stop", { offset: "0%", stopColor: "#ffffff" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "48%", stopColor: k ? "#fff3c4" : "#fde047" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "100%", stopColor: k ? "#fde047" : "#f59e0b" })
              ] }),
              /* @__PURE__ */ T.jsxs("linearGradient", { id: y, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                /* @__PURE__ */ T.jsx("stop", { offset: "0%", stopColor: "#7c4d2b" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "55%", stopColor: "#5c371d" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "100%", stopColor: "#3d2210" })
              ] }),
              /* @__PURE__ */ T.jsxs("linearGradient", { id: g, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ T.jsx("stop", { offset: "0%", stopColor: "#1e4d3b" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "55%", stopColor: "#133528" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "100%", stopColor: "#0b2219" })
              ] }),
              /* @__PURE__ */ T.jsxs("linearGradient", { id: b, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
                /* @__PURE__ */ T.jsx("stop", { offset: "0%", stopColor: "#f59e0b", stopOpacity: "0.9" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "50%", stopColor: "#fde68a", stopOpacity: "0.95" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "100%", stopColor: "#d97706", stopOpacity: "0.9" })
              ] }),
              /* @__PURE__ */ T.jsxs("linearGradient", { id: S, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ T.jsx("stop", { offset: "0%", stopColor: "#c94132" }),
                /* @__PURE__ */ T.jsx("stop", { offset: "100%", stopColor: "#852016" })
              ] }),
              /* @__PURE__ */ T.jsx("clipPath", { id: C, children: /* @__PURE__ */ T.jsx("rect", { x: "10", y: "26", width: "40", height: "36", rx: "4.5" }) }),
              /* @__PURE__ */ T.jsx("clipPath", { id: v, children: /* @__PURE__ */ T.jsx("ellipse", { cx: "52.5", cy: "46.2", rx: "6.5", ry: "4.4" }) }),
              /* @__PURE__ */ T.jsx("pattern", { id: R, width: "4", height: "3", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ T.jsx("rect", { x: "0", y: "0", width: "4", height: "1.2", fill: "#000000", fillOpacity: "0.38" }) })
            ] }),
            /* @__PURE__ */ T.jsxs("g", { transform: "translate(0, 1) scale(1.2)", children: [
              /* @__PURE__ */ T.jsx(
                "line",
                {
                  x1: "38",
                  y1: "18",
                  x2: "20",
                  y2: "3",
                  stroke: k ? "#cbd5e1" : "#475569",
                  strokeWidth: "2.8",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "line",
                {
                  x1: "38",
                  y1: "18",
                  x2: "56",
                  y2: "3",
                  stroke: k ? "#cbd5e1" : "#475569",
                  strokeWidth: "2.8",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ T.jsx("rect", { x: "6", y: "21", width: "68", height: "54", rx: "10", fill: "#14100d" }),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "2",
                  y: "17",
                  width: "68",
                  height: "54",
                  rx: "10",
                  fill: `url(#${y})`,
                  stroke: "#2b2118",
                  strokeWidth: "2.5"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "8",
                  y: "24",
                  width: "44",
                  height: "40",
                  rx: "6",
                  fill: "#0b0f14",
                  stroke: "#1e1b18",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ T.jsxs("g", { clipPath: `url(#${C})`, children: [
                /* @__PURE__ */ T.jsx(
                  "image",
                  {
                    href: A2,
                    x: "-4",
                    y: "9",
                    width: "140",
                    height: "140",
                    preserveAspectRatio: "xMidYMid slice"
                  }
                ),
                /* @__PURE__ */ T.jsx("rect", { x: "10", y: "26", width: "40", height: "36", fill: `url(#${R})`, opacity: "0.4" }),
                /* @__PURE__ */ T.jsx(
                  "path",
                  {
                    d: "M11 27 H36 L20 45 H11 Z",
                    fill: "#ffffff",
                    fillOpacity: "0.12"
                  }
                )
              ] }),
              /* @__PURE__ */ T.jsx("circle", { cx: "60", cy: "32", r: "3.5", fill: "#22c55e" }),
              /* @__PURE__ */ T.jsx("rect", { x: "56", y: "42", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ T.jsx("rect", { x: "56", y: "48", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ T.jsx("rect", { x: "56", y: "54", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ T.jsx(
                "ellipse",
                {
                  cx: "53.2",
                  cy: "47.2",
                  rx: "6.2",
                  ry: "4.2",
                  fill: "#000000",
                  fillOpacity: "0.35"
                }
              ),
              /* @__PURE__ */ T.jsx("g", { clipPath: `url(#${v})`, children: /* @__PURE__ */ T.jsx(
                "image",
                {
                  href: A2,
                  x: "-4",
                  y: "9",
                  width: "140",
                  height: "140",
                  preserveAspectRatio: "xMidYMid slice"
                }
              ) })
            ] }),
            /* @__PURE__ */ T.jsxs("g", { transform: "translate(106, 0)", children: [
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "-10",
                  y: "28",
                  width: "376",
                  height: "58",
                  rx: "14",
                  fill: "#000000",
                  fillOpacity: "0.42",
                  transform: "translate(0, 3)"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "-10",
                  y: "28",
                  width: "376",
                  height: "58",
                  rx: "14",
                  fill: `url(#${g})`,
                  stroke: `url(#${b})`,
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "text",
                {
                  x: "178",
                  y: "73",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.45",
                  transform: "translate(0, 2)",
                  style: {
                    fontFamily: 'Georgia, "Times New Roman", Times, serif',
                    fontSize: 46,
                    fontWeight: 900,
                    letterSpacing: "0.03em"
                  },
                  children: "WOMBLATOR"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "text",
                {
                  x: "178",
                  y: "73",
                  textAnchor: "middle",
                  fill: `url(#${p})`,
                  stroke: "#1c140d",
                  strokeWidth: "2",
                  strokeLinejoin: "round",
                  paintOrder: "stroke fill",
                  style: {
                    fontFamily: 'Georgia, "Times New Roman", Times, serif',
                    fontSize: 46,
                    fontWeight: 900,
                    letterSpacing: "0.03em"
                  },
                  children: "WOMBLATOR"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "141",
                  y: "12",
                  width: "74",
                  height: "22",
                  rx: "7",
                  fill: "#000000",
                  fillOpacity: "0.4",
                  transform: "translate(0, 2)"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "rect",
                {
                  x: "141",
                  y: "12",
                  width: "74",
                  height: "22",
                  rx: "7",
                  fill: `url(#${S})`,
                  stroke: `url(#${b})`,
                  strokeWidth: "1.6"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "text",
                {
                  x: "178",
                  y: "27.5",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.4",
                  transform: "translate(0, 1)",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: "0.26em"
                  },
                  children: "THE"
                }
              ),
              /* @__PURE__ */ T.jsx(
                "text",
                {
                  x: "178",
                  y: "27.5",
                  textAnchor: "middle",
                  fill: "#ffffff",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: "0.26em"
                  },
                  children: "THE"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
const dt = Z6, F2 = !1, _6 = !1, bp = "womblator:current-clip";
function Y6() {
  if (typeof window > "u") return dt[0];
  try {
    const c = window.localStorage.getItem(bp);
    return c ? dt.find((n) => n.id === c) ?? dt[0] : dt[0];
  } catch {
    return dt[0];
  }
}
function H6(c) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(bp, c);
    } catch {
    }
}
function B6(c) {
  const s = `/womblator/mp4/${c.replace(/^\.\//, "").replace(/^assets\/mp4\//, "")}`;
  if (typeof window < "u") {
    const { hostname: o, port: r } = window.location;
    if (!(o === "modern-flash.pro" || o === "studio.modern-flash.pro" || (o === "localhost" || o === "127.0.0.1") && (r === "3800" || r === "3830" || r === "3880")))
      return `https://modern-flash.pro${s}`;
  }
  return s;
}
function P2() {
  var c;
  if (typeof document < "u") {
    const n = [document.documentElement, document.body].filter(Boolean);
    for (const s of n) {
      const o = s.getAttribute("data-theme");
      if (s.classList.contains("dark") || o === "dark") return "dark";
      if (s.classList.contains("light") || o === "light") return "light";
    }
  }
  return typeof window < "u" && ((c = window.matchMedia) != null && c.call(window, "(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
const N6 = ({
  width: c = "100%",
  height: n = "100%",
  mode: s,
  theme: o,
  autoPlay: r = !0,
  loop: f = !0,
  speed: m = 1,
  onComplete: d,
  className: p,
  style: y,
  shareRightOffset: g
}) => {
  const { isMuted: b } = Q3(), S = () => s || o || P2(), [R, C] = P.useState(S), [v, k] = P.useState(!1), [H, Y] = P.useState(!1), [I, D] = P.useState(b), [Z, K] = P.useState(() => Y6()), [_, B] = P.useState(!1), [X, q] = P.useState(
    () => typeof window < "u" ? window.matchMedia("(min-width: 1201px)").matches : !1
  ), [ne, ce] = P.useState(
    () => typeof window < "u" ? window.matchMedia("(max-width: 560px)").matches : !1
  ), ge = P.useRef(null), de = P.useRef(null), re = P.useRef(null), F = P.useRef(null), V = P.useRef(null), ee = P.useRef(r), Te = P.useRef(r), pe = Math.max(
    0,
    dt.findIndex(($) => $.id === Z.id)
  );
  [
    ...dt.slice(pe),
    ...dt.slice(0, pe)
  ], P.useEffect(() => {
    s ? C(s) : o && C(o);
  }, [s, o]), P.useEffect(() => {
    if (typeof window > "u") return;
    const $ = (ie) => {
      const Ae = ie;
      if (typeof Ae.detail == "string")
        (Ae.detail === "dark" || Ae.detail === "light") && C(Ae.detail);
      else if (Ae.detail) {
        const ki = Ae.detail.mode ?? Ae.detail.theme;
        (ki === "dark" || ki === "light") && C(ki);
      }
    };
    window.addEventListener("flash:theme", $), window.addEventListener("flash:mode", $);
    const W = new MutationObserver(() => {
      !s && !o && C(P2());
    });
    return W.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), () => {
      window.removeEventListener("flash:theme", $), window.removeEventListener("flash:mode", $), W.disconnect();
    };
  }, [s, o]), P.useEffect(() => {
    if (typeof window > "u") return;
    const $ = window.matchMedia("(min-width: 1201px)"), W = window.matchMedia("(max-width: 560px)");
    q($.matches), ce(W.matches);
    const ie = (ki) => q(ki.matches), Ae = (ki) => ce(ki.matches);
    return $.addEventListener("change", ie), W.addEventListener("change", Ae), () => {
      $.removeEventListener("change", ie), W.removeEventListener("change", Ae);
    };
  }, []), P.useEffect(() => {
    var ie;
    const $ = de.current;
    if (!$) return;
    if ((ie = V.current) == null || ie.kill(), en()) {
      Xe.set($, {
        opacity: 1,
        scale: 1,
        y: 0
      });
      return;
    }
    const W = Xe.timeline({
      paused: !r,
      onComplete: () => {
        Xe.set($, { clearProps: "transform" }), d == null || d();
      }
    });
    return W.timeScale(m), Xe.set($, {
      transformOrigin: "50% 50%",
      scale: 0.9,
      opacity: 0,
      y: 12
    }), W.to($, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.55,
      ease: "back.out(1.4)"
    }), V.current = W, () => {
      W.kill(), V.current = null;
    };
  }, [r, f, m, d]);
  const We = R === "dark", lt = We ? "#050814" : "#f8fafc", Yt = We ? "#f8fafc" : "#0f172a", E = B6(Z.src);
  P.useEffect(() => {
    const $ = F.current;
    if (!$) return;
    if ($.currentTime = 0, !ee.current) {
      $.pause(), k(!1);
      return;
    }
    const W = $.play();
    W && typeof W.catch == "function" && W.catch(() => {
      k(!1);
    });
  }, [Z.id, E]), P.useEffect(() => {
    var $;
    H6(Z.id), ($ = re.current) == null || $.scrollTo({
      top: 0,
      behavior: en() ? "auto" : "smooth"
    });
  }, [Z.id]);
  const A = ($) => {
    if (dt.length === 0) return;
    ee.current = !0;
    const W = (pe + $ + dt.length) % dt.length;
    K(dt[W]);
  }, se = () => {
    if (dt.length === 0) return;
    ee.current = !0;
    const $ = dt[0];
    if (Z.id === $.id) {
      const W = F.current;
      if (W) {
        W.currentTime = 0;
        const ie = W.play();
        ie && typeof ie.catch == "function" && ie.catch(() => {
          k(!1);
        });
      }
      return;
    }
    K($);
  }, le = () => {
    const $ = F.current;
    if ($)
      if ($.paused || $.ended) {
        $.ended && ($.currentTime = 0);
        const W = $.play();
        W && typeof W.catch == "function" && W.catch(() => {
          k(!1);
        });
      } else
        $.pause();
  }, Re = () => {
    Y(($) => {
      const W = !$;
      if (W) {
        const ie = F.current;
        if (ie && (ie.paused || ie.ended)) {
          ie.ended && (ie.currentTime = 0);
          const Ae = ie.play();
          Ae && typeof Ae.catch == "function" && Ae.catch(() => {
            k(!1);
          });
        }
      }
      return W;
    });
  };
  P.useEffect(() => {
    Te.current = !1, D(b), F.current && (F.current.muted = b);
  }, [b]);
  const ke = () => {
    if (k(!1), !r || dt.length === 0) return;
    const W = dt.findIndex((ie) => ie.id === Z.id) + 1;
    if (W >= dt.length) {
      if (!f) return;
      ee.current = !0, K(dt[0]);
      return;
    }
    ee.current = !0, K(dt[W]);
  };
  return /* @__PURE__ */ T.jsxs(
    "div",
    {
      ref: ge,
      "data-testid": "womblator-movie-clip",
      "data-playing": v ? "true" : "false",
      className: p,
      style: {
        position: "relative",
        width: c,
        height: n,
        background: lt,
        color: Yt,
        overflow: "hidden",
        userSelect: "none",
        ...y
      },
      children: [
        /* @__PURE__ */ T.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "clamp(12px, 2vh, 20px)",
              right: g ?? "clamp(12px, 2vw, 24px)",
              zIndex: 36,
              display: "flex",
              justifyContent: "flex-end"
            },
            children: /* @__PURE__ */ T.jsx(
              O6,
              {
                size: "fat",
                tone: We ? "light" : "dark",
                title: "The Womblator",
                description: "1970s PAL-era Womblator television with classic Wombles clips."
              }
            )
          }
        ),
        /* @__PURE__ */ T.jsxs(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 1,
              width: "100%",
              height: "100%",
              overflowX: "hidden",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              padding: ne ? "12px 10px 24px" : "16px 16px 24px",
              boxSizing: "border-box",
              gap: 12
            },
            children: [
              /* @__PURE__ */ T.jsx(
                "header",
                {
                  "data-testid": "womblator-logo-header",
                  style: {
                    position: "relative",
                    zIndex: 1,
                    marginTop: ne ? "clamp(8px, 2vh, 18px)" : "clamp(16px, 3.5vh, 36px)",
                    display: "flex",
                    justifyContent: "center",
                    width: X ? "min(1220px, 94vw)" : "min(1000px, 92vw)"
                  },
                  children: /* @__PURE__ */ T.jsx(L6, { mode: R, width: "min(340px, 82vw)" })
                }
              ),
              /* @__PURE__ */ T.jsxs(
                "div",
                {
                  style: {
                    position: "relative",
                    zIndex: 1,
                    marginTop: ne ? "clamp(10px, 2.5vh, 24px)" : "clamp(24px, 5vh, 56px)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                    width: "min(1000px, 100%)"
                  },
                  children: [
                    /* @__PURE__ */ T.jsxs(
                      "div",
                      {
                        ref: de,
                        style: {
                          width: ne ? "100%" : "90%",
                          flex: void 0,
                          minWidth: 0,
                          maxWidth: X ? 684 : 900
                        },
                        children: [
                          /* @__PURE__ */ T.jsx(
                            G6,
                            {
                              videoRef: F,
                              videoUrl: E,
                              title: Z.title,
                              hasStarted: !0,
                              isFullscreen: H,
                              isMuted: I,
                              clipNumber: pe + 1,
                              mode: R,
                              onTogglePlay: le,
                              onToggleFullscreen: Re,
                              onPlayStateChange: k,
                              onEnded: ke
                            }
                          ),
                          _6
                        ]
                      }
                    ),
                    /* @__PURE__ */ T.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 10,
                          width: ne ? "100%" : "90%",
                          maxWidth: X && !F2 ? 684 : 900,
                          paddingTop: 0,
                          flexShrink: void 0
                        },
                        children: [
                          /* @__PURE__ */ T.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexWrap: "wrap",
                                gap: 14,
                                width: "100%"
                              },
                              children: [
                                /* @__PURE__ */ T.jsx(
                                  Lu,
                                  {
                                    label: "Previous clip",
                                    mode: R,
                                    size: 60,
                                    onClick: () => A(-1),
                                    icon: /* @__PURE__ */ T.jsx(
                                      "svg",
                                      {
                                        width: "26",
                                        height: "26",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.4",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        "aria-hidden": "true",
                                        children: /* @__PURE__ */ T.jsx("polyline", { points: "15 18 9 12 15 6" })
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ T.jsx(
                                  Lu,
                                  {
                                    label: v ? `Pause ${Z.title}` : `Play ${Z.title}`,
                                    mode: R,
                                    size: 60,
                                    onClick: le,
                                    icon: v ? /* @__PURE__ */ T.jsxs(
                                      "svg",
                                      {
                                        width: "26",
                                        height: "26",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        "aria-hidden": "true",
                                        children: [
                                          /* @__PURE__ */ T.jsx("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
                                          /* @__PURE__ */ T.jsx("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
                                        ]
                                      }
                                    ) : /* @__PURE__ */ T.jsx(
                                      "svg",
                                      {
                                        width: "26",
                                        height: "26",
                                        viewBox: "0 0 24 24",
                                        fill: "currentColor",
                                        "aria-hidden": "true",
                                        children: /* @__PURE__ */ T.jsx("polygon", { points: "6 4 20 12 6 20 6 4" })
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ T.jsx(
                                  Lu,
                                  {
                                    label: "Restart from clip 1",
                                    mode: R,
                                    size: 60,
                                    onClick: se,
                                    icon: /* @__PURE__ */ T.jsxs(
                                      "svg",
                                      {
                                        width: "26",
                                        height: "26",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.4",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        "aria-hidden": "true",
                                        children: [
                                          /* @__PURE__ */ T.jsx("path", { d: "M3 12a9 9 0 1 0 3-6.7L3 8" }),
                                          /* @__PURE__ */ T.jsx("polyline", { points: "3 3 3 8 8 8" })
                                        ]
                                      }
                                    )
                                  }
                                ),
                                /* @__PURE__ */ T.jsx(
                                  Lu,
                                  {
                                    label: "Next clip",
                                    mode: R,
                                    size: 60,
                                    onClick: () => A(1),
                                    icon: /* @__PURE__ */ T.jsx(
                                      "svg",
                                      {
                                        width: "26",
                                        height: "26",
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.4",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        "aria-hidden": "true",
                                        children: /* @__PURE__ */ T.jsx("polyline", { points: "9 18 15 12 9 6" })
                                      }
                                    )
                                  }
                                )
                              ]
                            }
                          ),
                          F2
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}, d0 = {
  id: "womblator",
  name: "Womblator Flash Movie",
  version: "1.0.0",
  description: "GSAP-orchestrated Womblator vector stage MovieClip.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 700,
    aspectRatio: "1200/700",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !0,
    speed: 1
  }
};
function U6(c) {
  const n = c.container, s = R5.createRoot(n);
  let o = {
    ...d0.defaultProps,
    ...c.props,
    onComplete: () => {
      var f;
      (f = c.onComplete) == null || f.call(c), c.dispatchEvent("flash:complete", { id: d0.id });
    }
  };
  const r = (f) => {
    s.render(b5.createElement(N6, f));
  };
  return r(o), {
    play() {
      o = { ...o, autoPlay: !0 }, r(o);
    },
    pause() {
      o = { ...o, autoPlay: !1, loop: !1 }, r(o);
    },
    stop() {
      o = { ...o, autoPlay: !1, loop: !1 }, r(o);
    },
    destroy() {
      try {
        s.unmount();
      } catch (f) {
        console.warn("[WomblatorMovie] Error during root unmount:", f);
      }
    },
    setProps(f) {
      o = {
        ...o,
        ...f
      }, r(o);
    }
  };
}
const D6 = {
  manifest: d0,
  mount: U6
};
if (typeof window < "u") {
  const c = window;
  c.FlashPlayer && typeof c.FlashPlayer.registerMovie == "function" && c.FlashPlayer.registerMovie(D6);
}
export {
  D6 as default,
  D6 as definition,
  d0 as manifest,
  U6 as mount
};

var U8 = Object.defineProperty;
var H8 = (c, i, l) => i in c ? U8(c, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : c[i] = l;
var sa = (c, i, l) => H8(c, typeof i != "symbol" ? i + "" : i, l);
function X1(c) {
  return c && c.__esModule && Object.prototype.hasOwnProperty.call(c, "default") ? c.default : c;
}
var f1 = { exports: {} }, _e = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ld;
function Q8() {
  if (Ld) return _e;
  Ld = 1;
  var c = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), h = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), T = Symbol.iterator;
  function E(w) {
    return w === null || typeof w != "object" ? null : (w = T && w[T] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var S = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, A = Object.assign, k = {};
  function U(w, G, re) {
    this.props = w, this.context = G, this.refs = k, this.updater = re || S;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(w, G) {
    if (typeof w != "object" && typeof w != "function" && w != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, w, G, "setState");
  }, U.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function D() {
  }
  D.prototype = U.prototype;
  function q(w, G, re) {
    this.props = w, this.context = G, this.refs = k, this.updater = re || S;
  }
  var H = q.prototype = new D();
  H.constructor = q, A(H, U.prototype), H.isPureReactComponent = !0;
  var J = Array.isArray;
  function F() {
  }
  var V = { H: null, A: null, T: null, S: null }, K = Object.prototype.hasOwnProperty;
  function P(w, G, re) {
    var te = re.ref;
    return {
      $$typeof: c,
      type: w,
      key: G,
      ref: te !== void 0 ? te : null,
      props: re
    };
  }
  function he(w, G) {
    return P(w.type, G, w.props);
  }
  function ue(w) {
    return typeof w == "object" && w !== null && w.$$typeof === c;
  }
  function se(w) {
    var G = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(re) {
      return G[re];
    });
  }
  var de = /\/+/g;
  function ie(w, G) {
    return typeof w == "object" && w !== null && w.key != null ? se("" + w.key) : G.toString(36);
  }
  function X(w) {
    switch (w.status) {
      case "fulfilled":
        return w.value;
      case "rejected":
        throw w.reason;
      default:
        switch (typeof w.status == "string" ? w.then(F, F) : (w.status = "pending", w.then(
          function(G) {
            w.status === "pending" && (w.status = "fulfilled", w.value = G);
          },
          function(G) {
            w.status === "pending" && (w.status = "rejected", w.reason = G);
          }
        )), w.status) {
          case "fulfilled":
            return w.value;
          case "rejected":
            throw w.reason;
        }
    }
    throw w;
  }
  function Z(w, G, re, te, be) {
    var Ce = typeof w;
    (Ce === "undefined" || Ce === "boolean") && (w = null);
    var Te = !1;
    if (w === null) Te = !0;
    else
      switch (Ce) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (w.$$typeof) {
            case c:
            case i:
              Te = !0;
              break;
            case y:
              return Te = w._init, Z(
                Te(w._payload),
                G,
                re,
                te,
                be
              );
          }
      }
    if (Te)
      return be = be(w), Te = te === "" ? "." + ie(w, 0) : te, J(be) ? (re = "", Te != null && (re = Te.replace(de, "$&/") + "/"), Z(be, G, re, "", function(Je) {
        return Je;
      })) : be != null && (ue(be) && (be = he(
        be,
        re + (be.key == null || w && w.key === be.key ? "" : ("" + be.key).replace(
          de,
          "$&/"
        ) + "/") + Te
      )), G.push(be)), 1;
    Te = 0;
    var $ = te === "" ? "." : te + ":";
    if (J(w))
      for (var ne = 0; ne < w.length; ne++)
        te = w[ne], Ce = $ + ie(te, ne), Te += Z(
          te,
          G,
          re,
          Ce,
          be
        );
    else if (ne = E(w), typeof ne == "function")
      for (w = ne.call(w), ne = 0; !(te = w.next()).done; )
        te = te.value, Ce = $ + ie(te, ne++), Te += Z(
          te,
          G,
          re,
          Ce,
          be
        );
    else if (Ce === "object") {
      if (typeof w.then == "function")
        return Z(
          X(w),
          G,
          re,
          te,
          be
        );
      throw G = String(w), Error(
        "Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function ee(w, G, re) {
    if (w == null) return w;
    var te = [], be = 0;
    return Z(w, te, "", "", function(Ce) {
      return G.call(re, Ce, be++);
    }), te;
  }
  function xe(w) {
    if (w._status === -1) {
      var G = w._result, re = G();
      re.then(
        function(te) {
          (w._status === 0 || w._status === -1) && (w._status = 1, w._result = te, re.status === void 0 && (re.status = "fulfilled", re.value = te));
        },
        function(te) {
          (w._status === 0 || w._status === -1) && (w._status = 2, w._result = te, re.status === void 0 && (re.status = "rejected", re.reason = te));
        }
      ), w._status === -1 && (w._status = 0, w._result = re);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(w) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var G = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof w == "object" && w !== null && typeof w.message == "string" ? String(w.message) : String(w),
        error: w
      });
      if (!window.dispatchEvent(G)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", w);
      return;
    }
    console.error(w);
  };
  function ct(w) {
    var G = V.T, re = {};
    re.types = G !== null ? G.types : null, V.T = re;
    try {
      var te = w(), be = V.S;
      be !== null && be(re, te), typeof te == "object" && te !== null && typeof te.then == "function" && te.then(F, ve);
    } catch (Ce) {
      ve(Ce);
    } finally {
      G !== null && re.types !== null && (G.types = re.types), V.T = G;
    }
  }
  function ht(w) {
    var G = V.T;
    if (G !== null) {
      var re = G.types;
      re === null ? G.types = [w] : re.indexOf(w) === -1 && re.push(w);
    } else ct(ht.bind(null, w));
  }
  var lt = {
    map: ee,
    forEach: function(w, G, re) {
      ee(
        w,
        function() {
          G.apply(this, arguments);
        },
        re
      );
    },
    count: function(w) {
      var G = 0;
      return ee(w, function() {
        G++;
      }), G;
    },
    toArray: function(w) {
      return ee(w, function(G) {
        return G;
      }) || [];
    },
    only: function(w) {
      if (!ue(w))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return w;
    }
  };
  return _e.Activity = v, _e.Children = lt, _e.Component = U, _e.Fragment = l, _e.Profiler = o, _e.PureComponent = q, _e.StrictMode = u, _e.Suspense = p, _e.ViewTransition = b, _e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, _e.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(w) {
      return V.H.useMemoCache(w);
    }
  }, _e.addTransitionType = ht, _e.cache = function(w) {
    return function() {
      return w.apply(null, arguments);
    };
  }, _e.cacheSignal = function() {
    return null;
  }, _e.cloneElement = function(w, G, re) {
    if (w == null)
      throw Error(
        "The argument must be a React element, but you passed " + w + "."
      );
    var te = A({}, w.props), be = w.key;
    if (G != null)
      for (Ce in G.key !== void 0 && (be = "" + G.key), G)
        !K.call(G, Ce) || Ce === "key" || Ce === "__self" || Ce === "__source" || Ce === "ref" && G.ref === void 0 || (te[Ce] = G[Ce]);
    var Ce = arguments.length - 2;
    if (Ce === 1) te.children = re;
    else if (1 < Ce) {
      for (var Te = Array(Ce), $ = 0; $ < Ce; $++)
        Te[$] = arguments[$ + 2];
      te.children = Te;
    }
    return P(w.type, be, te);
  }, _e.createContext = function(w) {
    return w = {
      $$typeof: d,
      _currentValue: w,
      _currentValue2: w,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, w.Provider = w, w.Consumer = {
      $$typeof: f,
      _context: w
    }, w;
  }, _e.createElement = function(w, G, re) {
    var te, be = {}, Ce = null;
    if (G != null)
      for (te in G.key !== void 0 && (Ce = "" + G.key), G)
        K.call(G, te) && te !== "key" && te !== "__self" && te !== "__source" && (be[te] = G[te]);
    var Te = arguments.length - 2;
    if (Te === 1) be.children = re;
    else if (1 < Te) {
      for (var $ = Array(Te), ne = 0; ne < Te; ne++)
        $[ne] = arguments[ne + 2];
      be.children = $;
    }
    if (w && w.defaultProps)
      for (te in Te = w.defaultProps, Te)
        be[te] === void 0 && (be[te] = Te[te]);
    return P(w, Ce, be);
  }, _e.createRef = function() {
    return { current: null };
  }, _e.forwardRef = function(w) {
    return { $$typeof: h, render: w };
  }, _e.isValidElement = ue, _e.lazy = function(w) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: w },
      _init: xe
    };
  }, _e.memo = function(w, G) {
    return {
      $$typeof: g,
      type: w,
      compare: G === void 0 ? null : G
    };
  }, _e.startTransition = ct, _e.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, _e.use = function(w) {
    return V.H.use(w);
  }, _e.useActionState = function(w, G, re) {
    return V.H.useActionState(w, G, re);
  }, _e.useCallback = function(w, G) {
    return V.H.useCallback(w, G);
  }, _e.useContext = function(w) {
    return V.H.useContext(w);
  }, _e.useDebugValue = function() {
  }, _e.useDeferredValue = function(w, G) {
    return V.H.useDeferredValue(w, G);
  }, _e.useEffect = function(w, G) {
    return V.H.useEffect(w, G);
  }, _e.useEffectEvent = function(w) {
    return V.H.useEffectEvent(w);
  }, _e.useId = function() {
    return V.H.useId();
  }, _e.useImperativeHandle = function(w, G, re) {
    return V.H.useImperativeHandle(w, G, re);
  }, _e.useInsertionEffect = function(w, G) {
    return V.H.useInsertionEffect(w, G);
  }, _e.useLayoutEffect = function(w, G) {
    return V.H.useLayoutEffect(w, G);
  }, _e.useMemo = function(w, G) {
    return V.H.useMemo(w, G);
  }, _e.useOptimistic = function(w, G) {
    return V.H.useOptimistic(w, G);
  }, _e.useReducer = function(w, G, re) {
    return V.H.useReducer(w, G, re);
  }, _e.useRef = function(w) {
    return V.H.useRef(w);
  }, _e.useState = function(w) {
    return V.H.useState(w);
  }, _e.useSyncExternalStore = function(w, G, re) {
    return V.H.useSyncExternalStore(
      w,
      G,
      re
    );
  }, _e.useTransition = function() {
    return V.H.useTransition();
  }, _e.version = "19.3.1", _e;
}
var Dd;
function Z1() {
  return Dd || (Dd = 1, f1.exports = Q8()), f1.exports;
}
var B = Z1();
const Y8 = /* @__PURE__ */ X1(B);
var d1 = { exports: {} }, cu = {}, m1 = { exports: {} }, h1 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nd;
function q8() {
  return Nd || (Nd = 1, (function(c) {
    function i(X, Z) {
      var ee = X.length;
      X.push(Z);
      e: for (; 0 < ee; ) {
        var xe = ee - 1 >>> 1, ve = X[xe];
        if (0 < o(ve, Z))
          X[xe] = Z, X[ee] = ve, ee = xe;
        else break e;
      }
    }
    function l(X) {
      return X.length === 0 ? null : X[0];
    }
    function u(X) {
      if (X.length === 0) return null;
      var Z = X[0], ee = X.pop();
      if (ee !== Z) {
        X[0] = ee;
        e: for (var xe = 0, ve = X.length, ct = ve >>> 1; xe < ct; ) {
          var ht = 2 * (xe + 1) - 1, lt = X[ht], w = ht + 1, G = X[w];
          if (0 > o(lt, ee))
            w < ve && 0 > o(G, lt) ? (X[xe] = G, X[w] = ee, xe = w) : (X[xe] = lt, X[ht] = ee, xe = ht);
          else if (w < ve && 0 > o(G, ee))
            X[xe] = G, X[w] = ee, xe = w;
          else break e;
        }
      }
      return Z;
    }
    function o(X, Z) {
      var ee = X.sortIndex - Z.sortIndex;
      return ee !== 0 ? ee : X.id - Z.id;
    }
    if (c.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      c.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, h = d.now();
      c.unstable_now = function() {
        return d.now() - h;
      };
    }
    var p = [], g = [], y = 1, v = null, b = 3, T = !1, E = !1, S = !1, A = !1, k = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, D = typeof setImmediate < "u" ? setImmediate : null;
    function q(X) {
      for (var Z = l(g); Z !== null; ) {
        if (Z.callback === null) u(g);
        else if (Z.startTime <= X)
          u(g), Z.sortIndex = Z.expirationTime, i(p, Z);
        else break;
        Z = l(g);
      }
    }
    function H(X) {
      if (S = !1, q(X), !E)
        if (l(p) !== null)
          E = !0, J || (J = !0, ue());
        else {
          var Z = l(g);
          Z !== null && ie(H, Z.startTime - X);
        }
    }
    var J = !1, F = -1, V = 5, K = -1;
    function P() {
      return A ? !0 : !(c.unstable_now() - K < V);
    }
    function he() {
      if (A = !1, J) {
        var X = c.unstable_now();
        K = X;
        var Z = !0;
        try {
          e: {
            E = !1, S && (S = !1, U(F), F = -1), T = !0;
            var ee = b;
            try {
              t: {
                for (q(X), v = l(p); v !== null && !(v.expirationTime > X && P()); ) {
                  var xe = v.callback;
                  if (typeof xe == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var ve = xe(
                      v.expirationTime <= X
                    );
                    if (X = c.unstable_now(), typeof ve == "function") {
                      v.callback = ve, q(X), Z = !0;
                      break t;
                    }
                    v === l(p) && u(p), q(X);
                  } else u(p);
                  v = l(p);
                }
                if (v !== null) Z = !0;
                else {
                  var ct = l(g);
                  ct !== null && ie(
                    H,
                    ct.startTime - X
                  ), Z = !1;
                }
              }
              break e;
            } finally {
              v = null, b = ee, T = !1;
            }
            Z = void 0;
          }
        } finally {
          Z ? ue() : J = !1;
        }
      }
    }
    var ue;
    if (typeof D == "function")
      ue = function() {
        D(he);
      };
    else if (typeof MessageChannel < "u") {
      var se = new MessageChannel(), de = se.port2;
      se.port1.onmessage = he, ue = function() {
        de.postMessage(null);
      };
    } else
      ue = function() {
        k(he, 0);
      };
    function ie(X, Z) {
      F = k(function() {
        X(c.unstable_now());
      }, Z);
    }
    c.unstable_IdlePriority = 5, c.unstable_ImmediatePriority = 1, c.unstable_LowPriority = 4, c.unstable_NormalPriority = 3, c.unstable_Profiling = null, c.unstable_UserBlockingPriority = 2, c.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, c.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < X ? Math.floor(1e3 / X) : 5;
    }, c.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, c.unstable_next = function(X) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var Z = 3;
          break;
        default:
          Z = b;
      }
      var ee = b;
      b = Z;
      try {
        return X();
      } finally {
        b = ee;
      }
    }, c.unstable_requestPaint = function() {
      A = !0;
    }, c.unstable_runWithPriority = function(X, Z) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var ee = b;
      b = X;
      try {
        return Z();
      } finally {
        b = ee;
      }
    }, c.unstable_scheduleCallback = function(X, Z, ee) {
      var xe = c.unstable_now();
      switch (typeof ee == "object" && ee !== null ? (ee = ee.delay, ee = typeof ee == "number" && 0 < ee ? xe + ee : xe) : ee = xe, X) {
        case 1:
          var ve = -1;
          break;
        case 2:
          ve = 250;
          break;
        case 5:
          ve = 1073741823;
          break;
        case 4:
          ve = 1e4;
          break;
        default:
          ve = 5e3;
      }
      return ve = ee + ve, X = {
        id: y++,
        callback: Z,
        priorityLevel: X,
        startTime: ee,
        expirationTime: ve,
        sortIndex: -1
      }, ee > xe ? (X.sortIndex = ee, i(g, X), l(p) === null && X === l(g) && (S ? (U(F), F = -1) : S = !0, ie(H, ee - xe))) : (X.sortIndex = ve, i(p, X), E || T || (E = !0, J || (J = !0, ue()))), X;
    }, c.unstable_shouldYield = P, c.unstable_wrapCallback = function(X) {
      var Z = b;
      return function() {
        var ee = b;
        b = Z;
        try {
          return X.apply(this, arguments);
        } finally {
          b = ee;
        }
      };
    };
  })(h1)), h1;
}
var kd;
function V8() {
  return kd || (kd = 1, m1.exports = q8()), m1.exports;
}
var p1 = { exports: {} }, Zt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fd;
function G8() {
  if (Fd) return Zt;
  Fd = 1;
  var c = Z1();
  function i(y) {
    var v = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + y + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var u = {
    d: {
      f: l,
      r: function() {
        throw Error(i(522));
      },
      D: l,
      C: l,
      L: l,
      m: l,
      X: l,
      S: l,
      M: l
    },
    p: 0,
    findDOMNode: null
  }, o = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function h(y, v, b) {
    var T = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: o,
      key: T == null ? null : T === d ? d : "" + T,
      children: y,
      containerInfo: v,
      implementation: b
    };
  }
  var p = c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, v) {
    if (y === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Zt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, Zt.browser = function(y) {
    return { $$typeof: f, _reason: y };
  }, Zt.createPortal = function(y, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return h(y, v, null, b);
  }, Zt.flushSync = function(y) {
    var v = p.T, b = u.p;
    try {
      if (p.T = null, u.p = 2, y) return y();
    } finally {
      p.T = v, u.p = b, u.d.f();
    }
  }, Zt.preconnect = function(y, v) {
    typeof y == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(y, v));
  }, Zt.prefetchDNS = function(y) {
    typeof y == "string" && u.d.D(y);
  }, Zt.preinit = function(y, v) {
    if (typeof y == "string" && v && typeof v.as == "string") {
      var b = v.as, T = g(b, v.crossOrigin), E = typeof v.integrity == "string" ? v.integrity : void 0, S = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? u.d.S(
        y,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: T,
          integrity: E,
          fetchPriority: S
        }
      ) : b === "script" && u.d.X(y, {
        crossOrigin: T,
        integrity: E,
        fetchPriority: S,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Zt.preinitModule = function(y, v) {
    if (typeof y == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = g(
            v.as,
            v.crossOrigin
          );
          u.d.M(y, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && u.d.M(y);
  }, Zt.preload = function(y, v) {
    if (typeof y == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, T = g(b, v.crossOrigin);
      u.d.L(y, b, {
        crossOrigin: T,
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
  }, Zt.preloadModule = function(y, v) {
    if (typeof y == "string")
      if (v) {
        var b = g(v.as, v.crossOrigin);
        u.d.m(y, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else u.d.m(y);
  }, Zt.requestFormReset = function(y) {
    u.d.r(y);
  }, Zt.unstable_batchedUpdates = function(y, v) {
    return y(v);
  }, Zt.useFormState = function(y, v, b) {
    return p.H.useFormState(y, v, b);
  }, Zt.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Zt.version = "19.3.1", Zt;
}
var Ud;
function w5() {
  if (Ud) return p1.exports;
  Ud = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), p1.exports = G8(), p1.exports;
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
var Hd;
function K8() {
  if (Hd) return cu;
  Hd = 1;
  var c = V8(), i = Z1(), l = w5();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function h(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (f(e) !== e)
      throw Error(u(188));
  }
  function g(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var r = n.return;
      if (r === null) break;
      var s = r.alternate;
      if (s === null) {
        if (a = r.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (r.child === s.child) {
        for (s = r.child; s; ) {
          if (s === n) return p(r), e;
          if (s === a) return p(r), t;
          s = s.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== a.return) n = r, a = s;
      else {
        for (var m = !1, x = r.child; x; ) {
          if (x === n) {
            m = !0, n = r, a = s;
            break;
          }
          if (x === a) {
            m = !0, a = r, n = s;
            break;
          }
          x = x.sibling;
        }
        if (!m) {
          for (x = s.child; x; ) {
            if (x === n) {
              m = !0, n = s, a = r;
              break;
            }
            if (x === a) {
              m = !0, a = s, n = r;
              break;
            }
            x = x.sibling;
          }
          if (!m) throw Error(u(189));
        }
      }
      if (n.alternate !== a) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
  }
  function y(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = y(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, r, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, r, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        r,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function T(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function E(e) {
    var t = [null, null], n = b(e);
    return n === null || S(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function S(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && S(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function A(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(u(559));
    }
  }
  var k = null, U = null;
  function D(e, t, n) {
    return e === n ? !0 : e === t ? (k = e, !0) : !1;
  }
  function q(e, t, n) {
    return e === n ? (U = e, !1) : e === t ? (U !== null && (k = e), !0) : !1;
  }
  function H(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function J(e, t, n) {
    for (var a = 0, r = e; r; r = n(r)) a++;
    r = 0;
    for (var s = t; s; s = n(s)) r++;
    for (; 0 < a - r; ) e = n(e), a--;
    for (; 0 < r - a; ) t = n(t), r--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var F = Object.assign, V = Symbol.for("react.element"), K = Symbol.for("react.transitional.element"), P = Symbol.for("react.portal"), he = Symbol.for("react.fragment"), ue = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), ie = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), xe = Symbol.for("react.memo"), ve = Symbol.for("react.lazy"), ct = Symbol.for("react.activity"), ht = Symbol.for("react.legacy_hidden"), lt = Symbol.for("react.memo_cache_sentinel"), w = Symbol.for("react.view_transition"), G = Symbol.for("react.recoverable"), re = Symbol.iterator;
  function te(e) {
    return e === null || typeof e != "object" ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function Ce(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case he:
        return "Fragment";
      case se:
        return "Profiler";
      case ue:
        return "StrictMode";
      case Z:
        return "Suspense";
      case ee:
        return "SuspenseList";
      case ct:
        return "Activity";
      case w:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case P:
          return "Portal";
        case ie:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case xe:
          return t = e.displayName || null, t !== null ? t : Ce(e.type) || "Memo";
        case ve:
          t = e._payload, e = e._init;
          try {
            return Ce(e(t));
          } catch {
          }
      }
    return null;
  }
  var Te = Array.isArray, $ = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ne = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Je = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, It = [], Et = -1;
  function nt(e) {
    return { current: e };
  }
  function We(e) {
    0 > Et || (e.current = It[Et], It[Et] = null, Et--);
  }
  function Se(e, t) {
    Et++, It[Et] = e.current, e.current = t;
  }
  var Ie = nt(null), Nt = nt(null), Rt = nt(null), xn = nt(null);
  function ta(e, t) {
    switch (Se(Rt, t), Se(Nt, e), Se(Ie, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? q3(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = q3(t), e = V3(t, e);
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
    We(Ie), Se(Ie, e);
  }
  function Qn() {
    We(Ie), We(Nt), We(Rt);
  }
  function oa(e) {
    var t = e.memoizedState;
    t !== null && (nr._currentValue = t.memoizedState, Se(xn, e)), t = Ie.current;
    var n = V3(t, e.type);
    t !== n && (Se(Nt, e), Se(Ie, n));
  }
  function bn(e) {
    Nt.current === e && (We(Ie), We(Nt)), xn.current === e && (We(xn), nr._currentValue = Je);
  }
  var Aa, Za;
  function Sn(e) {
    if (Aa === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Aa = t && t[1] || "", Za = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Aa + e + Za;
  }
  var me = !1;
  function ye(e, t) {
    if (!e || me) return "";
    me = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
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
                } catch (I) {
                  var R = I;
                }
                Reflect.construct(e, [], Y);
              } else {
                try {
                  Y.call();
                } catch (I) {
                  R = I;
                }
                Y = !1;
                try {
                  var L = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new e();
                } finally {
                  Y && (L !== void 0 ? Object.defineProperty(e.prototype, "props", L) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (I) {
                R = I;
              }
              (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (I) {
            if (I && R && typeof I.stack == "string")
              return [I.stack, R.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = a.DetermineComponentFrameRoot(), m = s[0], x = s[1];
      if (m && x) {
        var C = m.split(`
`), O = x.split(`
`);
        for (r = a = 0; a < C.length && !C[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; r < O.length && !O[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (a === C.length || r === O.length)
          for (a = C.length - 1, r = O.length - 1; 1 <= a && 0 <= r && C[a] !== O[r]; )
            r--;
        for (; 1 <= a && 0 <= r; a--, r--)
          if (C[a] !== O[r]) {
            if (a !== 1 || r !== 1)
              do
                if (a--, r--, 0 > r || C[a] !== O[r]) {
                  var N = `
` + C[a].replace(" at new ", " at ");
                  return e.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", e.displayName)), N;
                }
              while (1 <= a && 0 <= r);
            break;
          }
      }
    } finally {
      me = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Sn(n) : "";
  }
  function Fe(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Sn(e.type);
      case 16:
        return Sn("Lazy");
      case 13:
        return e.child !== t && t !== null ? Sn("Suspense Fallback") : Sn("Suspense");
      case 19:
        return Sn("SuspenseList");
      case 0:
      case 15:
        return ye(e.type, !1);
      case 11:
        return ye(e.type.render, !1);
      case 1:
        return ye(e.type, !0);
      case 31:
        return Sn("Activity");
      case 30:
        return Sn("ViewTransition");
      default:
        return "";
    }
  }
  function Ue(e) {
    try {
      var t = "", n = null;
      do
        t += Fe(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var xt = Object.prototype.hasOwnProperty, qe = c.unstable_scheduleCallback, pt = c.unstable_cancelCallback, st = c.unstable_shouldYield, Ve = c.unstable_requestPaint, Le = c.unstable_now, W = c.unstable_getCurrentPriorityLevel, oe = c.unstable_ImmediatePriority, Re = c.unstable_UserBlockingPriority, Ge = c.unstable_NormalPriority, Cn = c.unstable_LowPriority, Yn = c.unstable_IdlePriority, yr = c.log, Bs = c.unstable_setDisableYieldValue, Oi = null, tn = null;
  function ca(e) {
    if (typeof yr == "function" && Bs(e), tn && typeof tn.setStrictMode == "function")
      try {
        tn.setStrictMode(Oi, e);
      } catch {
      }
  }
  var nn = Math.clz32 ? Math.clz32 : Ns, Ls = Math.log, Ds = Math.LN2;
  function Ns(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ls(e) / Ds | 0) | 0;
  }
  var Ja = 256, ji = 262144, Bi = 4194304;
  function fa(e) {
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
  function ku(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var r = 0, s = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var x = a & 134217727;
    return x !== 0 ? (a = x & ~s, a !== 0 ? r = fa(a) : (m &= x, m !== 0 ? r = fa(m) : n || (n = x & ~e, n !== 0 && (r = fa(n))))) : (x = a & ~s, x !== 0 ? r = fa(x) : m !== 0 ? r = fa(m) : n || (n = a & ~e, n !== 0 && (r = fa(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & s) === 0 && (s = r & -r, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function vr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function h2(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - nn(n), r = 1 << a;
        t |= e[a], n &= ~r;
      }
    return t;
  }
  function $6(e, t) {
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
  function p2() {
    var e = Bi;
    return Bi <<= 1, (Bi & 62914560) === 0 && (Bi = 4194304), e;
  }
  function ks(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function _r(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function em(e, t, n, a, r, s) {
    var m = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var x = e.entanglements, C = e.expirationTimes, O = e.hiddenUpdates;
    for (n = m & ~n; 0 < n; ) {
      var N = 31 - nn(n), Y = 1 << N;
      x[N] = 0, C[N] = -1;
      var R = O[N];
      if (R !== null)
        for (O[N] = null, N = 0; N < R.length; N++) {
          var L = R[N];
          L !== null && (L.lane &= -536870913);
        }
      n &= ~Y;
    }
    a !== 0 && g2(e, a, 0), s !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function g2(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - nn(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function y2(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - nn(n), r = 1 << a;
      r & t | e[a] & t && (e[a] |= t), n &= ~r;
    }
  }
  function v2(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Fs(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Fs(e) {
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
  function Us(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _2() {
    var e = ne.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ad(e.type));
  }
  function x2(e, t) {
    var n = ne.p;
    try {
      return ne.p = e, t();
    } finally {
      ne.p = n;
    }
  }
  var Ea = Math.random().toString(36).slice(2), Yt = "__reactFiber$" + Ea, sn = "__reactProps$" + Ea, gl = "__reactContainer$" + Ea, b2 = "__reactEvents$" + Ea, tm = "__reactListeners$" + Ea, nm = "__reactHandles$" + Ea, S2 = "__reactResources$" + Ea, xr = "__reactMarker$" + Ea, Fu = "__reactLoad$" + Ea;
  function Uu(e) {
    delete e[Yt], delete e[sn], delete e[tm], delete e[nm];
  }
  function Li(e) {
    var t;
    if (t = e[Yt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[gl] || n[Yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = ud(e); e !== null; ) {
            if (n = e[Yt]) return n;
            e = ud(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function yl(e) {
    if (e = e[Yt] || e[gl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function br(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function vl(e) {
    var t = e[S2];
    return t || (t = e[S2] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function kt(e) {
    e[xr] = !0;
  }
  function C2(e) {
    e[Fu] = void 0;
  }
  var T2 = /* @__PURE__ */ new Set(), w2 = {};
  function Di(e, t) {
    _l(e, t), _l(e + "Capture", t);
  }
  function _l(e, t) {
    for (w2[e] = t, e = 0; e < t.length; e++)
      T2.add(t[e]);
  }
  var am = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), z2 = {}, A2 = {};
  function im(e) {
    return xt.call(A2, e) ? !0 : xt.call(z2, e) ? !1 : am.test(e) ? A2[e] = !0 : (z2[e] = !0, !1);
  }
  var He = !1;
  function E2() {
    var e = He;
    return He = !1, e;
  }
  function Hu(e, t, n) {
    if (im(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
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
        e.setAttribute(t, n);
      }
  }
  function Qu(e, t, n) {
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
  function Ra(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Tn(e) {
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
  function R2(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function lm(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var r = a.get, s = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(m) {
          n = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(m) {
          n = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Hs(e) {
    if (!e._valueTracker) {
      var t = R2(e) ? "checked" : "value";
      e._valueTracker = lm(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function M2(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = R2(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var rm = /[\n"\\]/g;
  function qn(e) {
    return e.replace(
      rm,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qs(e, t, n, a, r, s, m, x) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Tn(t)) : e.value !== "" + Tn(t) && (e.value = "" + Tn(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? Ys(e, Tn(e.value)) : Ys(e, Tn(t)) : n != null ? Ys(e, Tn(n)) : a != null && e.removeAttribute("value"), r == null && s != null && (e.defaultChecked = !!s), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? e.name = "" + Tn(x) : e.removeAttribute("name");
  }
  function O2(e, t, n, a, r, s, m, x) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Hs(e);
        return;
      }
      n = n != null ? "" + Tn(n) : "", t = t != null ? "" + Tn(t) : n, x || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? r, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = x ? e.checked : !!a, e.defaultChecked = !!a, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Hs(e);
  }
  function Ys(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function xl(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Tn(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, a && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function j2(e, t, n) {
    if (t != null && (t = "" + Tn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Tn(n) : "";
  }
  function B2(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(u(92));
        if (Te(a)) {
          if (1 < a.length) throw Error(u(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Tn(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Hs(e);
  }
  function bl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var um = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function L2(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || um.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function D2(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", He = !0);
      for (var r in t)
        a = t[r], t.hasOwnProperty(r) && n[r] !== a && (L2(e, r, a), He = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && L2(e, s, t[s]);
  }
  function qs(e) {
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
  var sm = /* @__PURE__ */ new Map([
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
  ]), om = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Yu(e) {
    return om.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function da() {
  }
  var Vs = null;
  function Gs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Sl = null, Cl = null;
  function N2(e) {
    var t = yl(e);
    if (t && (e = t.stateNode)) {
      var n = e[sn] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Qs(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + qn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var r = a[sn] || null;
                if (!r) throw Error(u(90));
                Qs(
                  a,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && M2(a);
          }
          break e;
        case "textarea":
          j2(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && xl(e, !!n.multiple, t, !1);
      }
    }
  }
  var Ks = !1;
  function k2(e, t, n) {
    if (Ks) return e(t, n);
    Ks = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ks = !1, (Sl !== null || Cl !== null) && (Y0(), Sl && (t = Sl, e = Cl, Cl = Sl = null, N2(t), e)))
        for (t = 0; t < e.length; t++) N2(e[t]);
    }
  }
  function Sr(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[sn] || null;
    if (a === null) return null;
    n = a[t];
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
    if (n && typeof n != "function")
      throw Error(
        u(231, t, typeof n)
      );
    return n;
  }
  var Ma = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Xs = !1;
  if (Ma)
    try {
      var Cr = {};
      Object.defineProperty(Cr, "passive", {
        get: function() {
          Xs = !0;
        }
      }), window.addEventListener("test", Cr, Cr), window.removeEventListener("test", Cr, Cr);
    } catch {
      Xs = !1;
    }
  var Wa = null, Zs = null, qu = null;
  function F2() {
    if (qu) return qu;
    var e, t = Zs, n = t.length, a, r = "value" in Wa ? Wa.value : Wa.textContent, s = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var m = n - e;
    for (a = 1; a <= m && t[n - a] === r[s - a]; a++) ;
    return qu = r.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Vu(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Gu() {
    return !0;
  }
  function U2() {
    return !1;
  }
  function an(e) {
    function t(n, a, r, s, m) {
      this._reactName = n, this._targetInst = r, this.type = a, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var x in e)
        e.hasOwnProperty(x) && (n = e[x], this[x] = n ? n(s) : s[x]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Gu : U2, this.isPropagationStopped = U2, this;
    }
    return F(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Gu);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Gu);
      },
      persist: function() {
      },
      isPersistent: Gu
    }), t;
  }
  var Ia = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ku = an(Ia), Tr = F({}, Ia, { view: 0, detail: 0 }), cm = an(Tr), Js, Ws, wr, Xu = F({}, Tr, {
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
    getModifierState: Ps,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== wr && (wr && e.type === "mousemove" ? (Js = e.screenX - wr.screenX, Ws = e.screenY - wr.screenY) : Ws = Js = 0, wr = e), Js);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ws;
    }
  }), H2 = an(Xu), fm = F({}, Xu, { dataTransfer: 0 }), dm = an(fm), mm = F({}, Tr, { relatedTarget: 0 }), Is = an(mm), hm = F({}, Ia, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pm = an(hm), gm = F({}, Ia, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ym = an(gm), vm = F({}, Ia, { data: 0 }), Q2 = an(vm), _m = {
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
  }, xm = {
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
  }, bm = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Sm(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = bm[e]) ? !!t[e] : !1;
  }
  function Ps() {
    return Sm;
  }
  var Cm = F({}, Tr, {
    key: function(e) {
      if (e.key) {
        var t = _m[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Vu(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xm[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ps,
    charCode: function(e) {
      return e.type === "keypress" ? Vu(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Vu(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Tm = an(Cm), wm = F({}, Xu, {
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
  }), Y2 = an(wm), zm = F({}, Ia, { submitter: 0 }), Am = an(zm), Em = F({}, Tr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ps
  }), Rm = an(Em), Mm = F({}, Ia, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Om = an(Mm), jm = F({}, Xu, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Bm = an(jm), Lm = F({}, Ia, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Dm = an(Lm), Nm = [9, 13, 27, 32], $s = Ma && "CompositionEvent" in window, zr = null;
  Ma && "documentMode" in document && (zr = document.documentMode);
  var km = Ma && "TextEvent" in window && !zr, q2 = Ma && (!$s || zr && 8 < zr && 11 >= zr), V2 = " ", G2 = !1;
  function K2(e, t) {
    switch (e) {
      case "keyup":
        return Nm.indexOf(t.keyCode) !== -1;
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
  function X2(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Tl = !1;
  function Fm(e, t) {
    switch (e) {
      case "compositionend":
        return X2(t);
      case "keypress":
        return t.which !== 32 ? null : (G2 = !0, V2);
      case "textInput":
        return e = t.data, e === V2 && G2 ? null : e;
      default:
        return null;
    }
  }
  function Um(e, t) {
    if (Tl)
      return e === "compositionend" || !$s && K2(e, t) ? (e = F2(), qu = Zs = Wa = null, Tl = !1, e) : null;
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
        return q2 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Hm = {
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
  function Z2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Hm[e.type] : t === "textarea";
  }
  function J2(e, t, n, a) {
    Sl ? Cl ? Cl.push(a) : Cl = [a] : Sl = a, t = Z0(t, "onChange"), 0 < t.length && (n = new Ku(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Ar = null, Er = null;
  function Qm(e) {
    k3(e, 0);
  }
  function Zu(e) {
    var t = br(e);
    if (M2(t)) return e;
  }
  function W2(e, t) {
    if (e === "change") return t;
  }
  var I2 = !1;
  if (Ma) {
    var eo;
    if (Ma) {
      var to = "oninput" in document;
      if (!to) {
        var P2 = document.createElement("div");
        P2.setAttribute("oninput", "return;"), to = typeof P2.oninput == "function";
      }
      eo = to;
    } else eo = !1;
    I2 = eo && (!document.documentMode || 9 < document.documentMode);
  }
  function $2() {
    Ar && (Ar.detachEvent("onpropertychange", ef), Er = Ar = null);
  }
  function ef(e) {
    if (e.propertyName === "value" && Zu(Er)) {
      var t = [];
      J2(
        t,
        Er,
        e,
        Gs(e)
      ), k2(Qm, t);
    }
  }
  function Ym(e, t, n) {
    e === "focusin" ? ($2(), Ar = t, Er = n, Ar.attachEvent("onpropertychange", ef)) : e === "focusout" && $2();
  }
  function qm(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Zu(Er);
  }
  function Vm(e, t) {
    if (e === "click") return Zu(t);
  }
  function Gm(e, t) {
    if (e === "input" || e === "change")
      return Zu(t);
  }
  function Km(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var wn = typeof Object.is == "function" ? Object.is : Km;
  function Rr(e, t) {
    if (wn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var r = n[a];
      if (!xt.call(t, r) || !wn(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function no(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function tf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function nf(e, t) {
    var n = tf(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = tf(n);
    }
  }
  function af(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? af(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function lf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = no(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = no(e.document);
    }
    return t;
  }
  function ao(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Xm = Ma && "documentMode" in document && 11 >= document.documentMode, wl = null, io = null, Mr = null, lo = !1;
  function rf(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    lo || wl == null || wl !== no(a) || (a = wl, "selectionStart" in a && ao(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Mr && Rr(Mr, a) || (Mr = a, a = Z0(io, "onSelect"), 0 < a.length && (t = new Ku(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = wl)));
  }
  function Ni(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var zl = {
    animationend: Ni("Animation", "AnimationEnd"),
    animationiteration: Ni("Animation", "AnimationIteration"),
    animationstart: Ni("Animation", "AnimationStart"),
    transitionrun: Ni("Transition", "TransitionRun"),
    transitionstart: Ni("Transition", "TransitionStart"),
    transitioncancel: Ni("Transition", "TransitionCancel"),
    transitionend: Ni("Transition", "TransitionEnd")
  }, ro = {}, uf = {};
  Ma && (uf = document.createElement("div").style, "AnimationEvent" in window || (delete zl.animationend.animation, delete zl.animationiteration.animation, delete zl.animationstart.animation), "TransitionEvent" in window || delete zl.transitionend.transition);
  function ki(e) {
    if (ro[e]) return ro[e];
    if (!zl[e]) return e;
    var t = zl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in uf)
        return ro[e] = t[n];
    return e;
  }
  var sf = ki("animationend"), of = ki("animationiteration"), cf = ki("animationstart"), Zm = ki("transitionrun"), Jm = ki("transitionstart"), Wm = ki("transitioncancel"), ff = ki("transitionend"), df = /* @__PURE__ */ new Map(), uo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  uo.push("scrollEnd");
  function na(e, t) {
    df.set(e, t), Di(t, [e]);
  }
  var Im = 0;
  function Oa(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = ra.identifierPrefix;
    var n = Im++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function mf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Kl;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = e[n[a]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function ja(e, t) {
    return e = mf(e), t = mf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ju = typeof reportError == "function" ? reportError : function(e) {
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
  }, Vn = [], Al = 0, so = 0;
  function Wu() {
    for (var e = Al, t = so = Al = 0; t < e; ) {
      var n = Vn[t];
      Vn[t++] = null;
      var a = Vn[t];
      Vn[t++] = null;
      var r = Vn[t];
      Vn[t++] = null;
      var s = Vn[t];
      if (Vn[t++] = null, a !== null && r !== null) {
        var m = a.pending;
        m === null ? r.next = r : (r.next = m.next, m.next = r), a.pending = r;
      }
      s !== 0 && hf(n, r, s);
    }
  }
  function Iu(e, t, n, a) {
    Vn[Al++] = e, Vn[Al++] = t, Vn[Al++] = n, Vn[Al++] = a, so |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function oo(e, t, n, a) {
    return Iu(e, t, n, a), Pu(e);
  }
  function Fi(e, t) {
    return Iu(e, null, null, t), Pu(e);
  }
  function hf(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var r = !1, s = e.return; s !== null; )
      s.childLanes |= n, a = s.alternate, a !== null && (a.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (r = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, r && t !== null && (r = 31 - nn(n), e = s.hiddenUpdates, a = e[r], a === null ? e[r] = [t] : a.push(t), t.lane = n | 536870912), s) : null;
  }
  function Pu(e) {
    if (50 < Pr)
      throw Pr = 0, Q0 = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var El = {};
  function Pm(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function on(e, t, n, a) {
    return new Pm(e, t, n, a);
  }
  function co(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Ba(e, t) {
    var n = e.alternate;
    return n === null ? (n = on(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function pf(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function $u(e, t, n, a, r, s) {
    var m = 0;
    if (a = e, typeof a == "function") co(a) && (m = 1);
    else if (typeof a == "string")
      m = z8(
        e,
        n,
        Ie.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case ct:
          return e = on(31, n, t, r), e.elementType = ct, e.lanes = s, e;
        case he:
          return Ui(n.children, r, s, t);
        case ue:
          m = 8, r |= 24;
          break;
        case se:
          return e = on(12, n, t, r | 2), e.elementType = se, e.lanes = s, e;
        case Z:
          return e = on(13, n, t, r), e.elementType = Z, e.lanes = s, e;
        case ee:
          return e = on(19, n, t, r), e.elementType = ee, e.lanes = s, e;
        case ht:
        case w:
          return e = r | 32, e = on(30, n, t, e), e.elementType = w, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ie:
                m = 10;
                break e;
              case de:
                m = 9;
                break e;
              case X:
                m = 11;
                break e;
              case xe:
                m = 14;
                break e;
              case ve:
                m = 16, a = null;
                break e;
            }
          m = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = on(m, n, t, r), t.elementType = e, t.type = a, t.lanes = s, t;
  }
  function Ui(e, t, n, a) {
    return e = on(7, e, a, t), e.lanes = n, e;
  }
  function fo(e, t, n) {
    return e = on(6, e, null, t), e.lanes = n, e;
  }
  function gf(e) {
    var t = on(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function mo(e, t, n) {
    return t = on(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var yf = /* @__PURE__ */ new WeakMap();
  function Gn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = yf.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Ue(t)
      }, yf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ue(t)
    };
  }
  var Rl = [], Ml = 0, e0 = null, Or = 0, Kn = [], Xn = 0, Pa = null, ma = 1, ha = "";
  function La(e, t) {
    Rl[Ml++] = Or, Rl[Ml++] = e0, e0 = e, Or = t;
  }
  function vf(e, t, n) {
    Kn[Xn++] = ma, Kn[Xn++] = ha, Kn[Xn++] = Pa, Pa = e;
    var a = ma;
    e = ha;
    var r = 32 - nn(a) - 1;
    a &= ~(1 << r), n += 1;
    var s = 32 - nn(t) + r;
    if (30 < s) {
      var m = r - r % 5;
      s = (a & (1 << m) - 1).toString(32), a >>= m, r -= m, ma = 1 << 32 - nn(t) + r | n << r | a, ha = s + e;
    } else
      ma = 1 << s | n << r | a, ha = e;
  }
  function t0(e) {
    e.return !== null && (La(e, 1), vf(e, 1, 0));
  }
  function ho(e) {
    for (; e === e0; )
      e0 = Rl[--Ml], Rl[Ml] = null, Or = Rl[--Ml], Rl[Ml] = null;
    for (; e === Pa; )
      Pa = Kn[--Xn], Kn[Xn] = null, ha = Kn[--Xn], Kn[Xn] = null, ma = Kn[--Xn], Kn[Xn] = null;
  }
  function _f(e, t) {
    Kn[Xn++] = ma, Kn[Xn++] = ha, Kn[Xn++] = Pa, ma = t.id, ha = t.overflow, Pa = e;
  }
  var Ft = null, rt = null, Ee = !1, $a = null, Zn = !1, po = Error(u(519));
  function ei(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw jr(Gn(t, e)), po;
  }
  function xf(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[Yt] = e, t[sn] = a, n) {
      case "dialog":
        Oe("cancel", t), Oe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Oe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < eu.length; n++)
          Oe(eu[n], t);
        break;
      case "source":
        Oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Oe("error", t), Oe("load", t);
        break;
      case "details":
        Oe("toggle", t);
        break;
      case "input":
        Oe("invalid", t), O2(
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
        Oe("invalid", t);
        break;
      case "textarea":
        Oe("invalid", t), B2(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Q3(t.textContent, n) ? (a.popover != null && (Oe("beforetoggle", t), Oe("toggle", t)), a.onScroll != null && Oe("scroll", t), a.onScrollEnd != null && Oe("scrollend", t), a.onClick != null && (t.onclick = da), t = !0) : t = !1, t || ei(e, !0);
  }
  function n0(e) {
    for (Ft = e.return; Ft; )
      switch (Ft.tag) {
        case 5:
        case 31:
        case 13:
          Zn = !1;
          return;
        case 27:
        case 3:
          Zn = !0;
          return;
        default:
          Ft = Ft.return;
      }
  }
  function Ol(e) {
    if (e !== Ft) return !1;
    if (!Ee) return n0(e), Ee = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Gc(e.type, e.memoizedProps)), n = !n), n && rt && ei(e), n0(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      rt = rd(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      rt = rd(e);
    } else
      t === 27 ? (t = rt, gi(e.type) ? (e = e1, e1 = null, rt = e) : rt = t) : rt = Ft ? Wn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Hi() {
    rt = Ft = null, Ee = !1;
  }
  function go() {
    var e = $a;
    return e !== null && (dn === null ? dn = e : dn.push.apply(
      dn,
      e
    ), $a = null), e;
  }
  function jr(e) {
    $a === null ? $a = [e] : $a.push(e);
  }
  var yo = nt(null), Qi = null, Da = null;
  function ti(e, t, n) {
    Se(yo, t._currentValue), t._currentValue = n;
  }
  function Na(e) {
    e._currentValue = yo.current, We(yo);
  }
  function a0(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function vo(e, t, n, a) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var s = r.dependencies;
      if (s !== null) {
        var m = r.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var x = s;
          s = r;
          for (var C = 0; C < t.length; C++)
            if (x.context === t[C]) {
              s.lanes |= n, x = s.alternate, x !== null && (x.lanes |= n), a0(
                s.return,
                n,
                e
              ), a || (m = null);
              break e;
            }
          s = x.next;
        }
      } else if (r.tag === 18) {
        if (m = r.return, m === null) throw Error(u(341));
        m.lanes |= n, s = m.alternate, s !== null && (s.lanes |= n), a0(m, n, e), m = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, m = r.alternate, m !== null && (m.lanes |= n), a0(
          r.return,
          n,
          e
        ), m = r.child, m = m !== null ? m.sibling : null) : m = r.child;
      if (m !== null) m.return = r;
      else
        for (m = r; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (r = m.sibling, r !== null) {
            r.return = m.return, m = r;
            break;
          }
          m = m.return;
        }
      r = m;
    }
  }
  function Yi(e, t, n, a) {
    e = null;
    for (var r = t, s = !1; r !== null; ) {
      if (!s) {
        if ((r.flags & 524288) !== 0) s = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var m = r.alternate;
        if (m === null) throw Error(u(387));
        if (m = m.memoizedProps, m !== null) {
          var x = r.type;
          wn(r.pendingProps.value, m.value) || (e !== null ? e.push(x) : e = [x]);
        }
      } else if (r === xn.current) {
        if (m = r.alternate, m === null) throw Error(u(387));
        m.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(nr) : e = [nr]);
      }
      r = r.return;
    }
    return e !== null && vo(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function i0(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!wn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function qi(e) {
    Qi = e, Da = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function qt(e) {
    return bf(Qi, e);
  }
  function l0(e, t) {
    return Qi === null && qi(e), bf(e, t);
  }
  function bf(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Da === null) {
      if (e === null) throw Error(u(308));
      Da = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Da = Da.next = t;
    return n;
  }
  var $m = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, eh = c.unstable_scheduleCallback, th = c.unstable_NormalPriority, Mt = {
    $$typeof: ie,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function _o() {
    return {
      controller: new $m(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Br(e) {
    e.refCount--, e.refCount === 0 && eh(th, function() {
      e.controller.abort();
    });
  }
  function Sf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Lr = null;
  function nh(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Dr = null, xo = 0, Vi = 0, jl = null;
  function ah(e, t) {
    if (Dr === null) {
      var n = Dr = [];
      xo = 0, Vi = Nc(), jl = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return xo++, t.then(Cf, Cf), t;
  }
  function Cf() {
    if (--xo === 0 && (Lr = null, Dr !== null)) {
      jl !== null && (jl.status = "fulfilled");
      var e = Dr;
      Dr = null, Vi = 0, jl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function ih(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        n.push(r);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var r = 0; r < n.length; r++) (0, n[r])(t);
      },
      function(r) {
        for (a.status = "rejected", a.reason = r, r = 0; r < n.length; r++)
          (0, n[r])(void 0);
      }
    ), a;
  }
  var Tf = $.S;
  $.S = function(e, t) {
    if (g3 = Le(), typeof t == "object" && t !== null && typeof t.then == "function" && ah(e, t), Lr !== null)
      for (var n = Wl; n !== null; )
        Sf(n, Lr), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Wl; a !== null; )
        Sf(a, n), a = a.next;
      if (Vi !== 0) {
        a = Lr, a === null && (a = Lr = []);
        for (var r = 0; r < n.length; r++) {
          var s = n[r];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    Tf !== null && Tf(e, t);
  };
  var Gi = nt(null);
  function bo() {
    var e = Gi.current;
    return e !== null ? e : at.pooledCache;
  }
  function r0(e, t) {
    t === null ? Se(Gi, Gi.current) : Se(Gi, t.pool);
  }
  function wf() {
    var e = bo();
    return e === null ? null : { parent: Mt._currentValue, pool: e };
  }
  var Bl = Error(u(460)), So = Error(u(474)), u0 = Error(u(542)), s0 = { then: function() {
  } };
  function zf(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Af(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(da, da), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Rf(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(da, da);
        else {
          if (e = at, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Rf(e), e;
        }
        throw Xi = t, Bl;
    }
  }
  function Ki(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Xi = n, Bl) : n;
    }
  }
  var Xi = null;
  function Ef() {
    if (Xi === null) throw Error(u(459));
    var e = Xi;
    return Xi = null, e;
  }
  function Rf(e) {
    if (e === Bl || e === u0)
      throw Error(u(483));
  }
  var Ll = null, Nr = 0;
  function o0(e) {
    var t = Nr;
    return Nr += 1, Ll === null && (Ll = []), Af(Ll, e, t);
  }
  function ni(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function c0(e, t) {
    throw t.$$typeof === V ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Mf(e) {
    function t(M, z) {
      if (e) {
        var j = M.deletions;
        j === null ? (M.deletions = [z], M.flags |= 16) : j.push(z);
      }
    }
    function n(M, z) {
      if (!e) return null;
      for (; z !== null; )
        t(M, z), z = z.sibling;
      return null;
    }
    function a(M) {
      for (var z = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? z.set(M.index, M) : z.set(M.key, M), M = M.sibling;
      return z;
    }
    function r(M, z) {
      return M = Ba(M, z), M.index = 0, M.sibling = null, M;
    }
    function s(M, z, j) {
      return M.index = j, e ? (j = M.alternate, j !== null ? (j = j.index, j < z ? (M.flags |= 2, z) : j) : (M.flags |= 134217730, z)) : (M.flags |= 1048576, z);
    }
    function m(M) {
      return e && M.alternate === null && (M.flags |= 134217730), M;
    }
    function x(M, z, j, Q) {
      return z === null || z.tag !== 6 ? (z = fo(j, M.mode, Q), z.return = M, z) : (z = r(z, j), z.return = M, z);
    }
    function C(M, z, j, Q) {
      var ae = j.type;
      return ae === he ? (M = N(
        M,
        z,
        j.props.children,
        Q,
        j.key
      ), ni(M, j), M) : z !== null && (z.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === ve && Ki(ae) === z.type) ? (z = r(z, j.props), ni(z, j), z.return = M, z) : (z = $u(
        j.type,
        j.key,
        j.props,
        null,
        M.mode,
        Q
      ), ni(z, j), z.return = M, z);
    }
    function O(M, z, j, Q) {
      return z === null || z.tag !== 4 || z.stateNode.containerInfo !== j.containerInfo || z.stateNode.implementation !== j.implementation ? (z = mo(j, M.mode, Q), z.return = M, z) : (z = r(z, j.children || []), z.return = M, z);
    }
    function N(M, z, j, Q, ae) {
      return z === null || z.tag !== 7 ? (z = Ui(
        j,
        M.mode,
        Q,
        ae
      ), z.return = M, z) : (z = r(z, j), z.return = M, z);
    }
    function Y(M, z, j) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return z = fo(
          "" + z,
          M.mode,
          j
        ), z.return = M, z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case K:
            return j = $u(
              z.type,
              z.key,
              z.props,
              null,
              M.mode,
              j
            ), ni(j, z), j.return = M, j;
          case P:
            return z = mo(
              z,
              M.mode,
              j
            ), z.return = M, z;
          case ve:
            return z = Ki(z), Y(M, z, j);
        }
        if (Te(z) || te(z))
          return z = Ui(
            z,
            M.mode,
            j,
            null
          ), z.return = M, z;
        if (typeof z.then == "function")
          return Y(M, o0(z), j);
        if (z.$$typeof === ie)
          return Y(
            M,
            l0(M, z),
            j
          );
        c0(M, z);
      }
      return null;
    }
    function R(M, z, j, Q) {
      var ae = z !== null ? z.key : null;
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return ae !== null ? null : x(M, z, "" + j, Q);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case K:
            return j.key === ae ? C(M, z, j, Q) : null;
          case P:
            return j.key === ae ? O(M, z, j, Q) : null;
          case ve:
            return j = Ki(j), R(M, z, j, Q);
        }
        if (Te(j) || te(j))
          return ae !== null ? null : N(M, z, j, Q, null);
        if (typeof j.then == "function")
          return R(
            M,
            z,
            o0(j),
            Q
          );
        if (j.$$typeof === ie)
          return R(
            M,
            z,
            l0(M, j),
            Q
          );
        c0(M, j);
      }
      return null;
    }
    function L(M, z, j, Q, ae) {
      if (typeof Q == "string" && Q !== "" || typeof Q == "number" || typeof Q == "bigint")
        return M = M.get(j) || null, x(z, M, "" + Q, ae);
      if (typeof Q == "object" && Q !== null) {
        switch (Q.$$typeof) {
          case K:
            return M = M.get(
              Q.key === null ? j : Q.key
            ) || null, C(z, M, Q, ae);
          case P:
            return M = M.get(
              Q.key === null ? j : Q.key
            ) || null, O(z, M, Q, ae);
          case ve:
            return Q = Ki(Q), L(
              M,
              z,
              j,
              Q,
              ae
            );
        }
        if (Te(Q) || te(Q))
          return M = M.get(j) || null, N(z, M, Q, ae, null);
        if (typeof Q.then == "function")
          return L(
            M,
            z,
            j,
            o0(Q),
            ae
          );
        if (Q.$$typeof === ie)
          return L(
            M,
            z,
            j,
            l0(z, Q),
            ae
          );
        c0(z, Q);
      }
      return null;
    }
    function I(M, z, j, Q) {
      for (var ae = null, Be = null, ce = z, pe = z = 0, Bt = null; ce !== null && pe < j.length; pe++) {
        ce.index > pe ? (Bt = ce, ce = null) : Bt = ce.sibling;
        var ke = R(
          M,
          ce,
          j[pe],
          Q
        );
        if (ke === null) {
          ce === null && (ce = Bt);
          break;
        }
        e && ce && ke.alternate === null && t(M, ce), z = s(ke, z, pe), Be === null ? ae = ke : Be.sibling = ke, Be = ke, ce = Bt;
      }
      if (pe === j.length)
        return n(M, ce), Ee && La(M, pe), ae;
      if (ce === null) {
        for (; pe < j.length; pe++)
          ce = Y(M, j[pe], Q), ce !== null && (z = s(
            ce,
            z,
            pe
          ), Be === null ? ae = ce : Be.sibling = ce, Be = ce);
        return Ee && La(M, pe), ae;
      }
      for (ce = a(ce); pe < j.length; pe++)
        Bt = L(
          ce,
          M,
          pe,
          j[pe],
          Q
        ), Bt !== null && (e && (ke = Bt.alternate, ke !== null && ce.delete(ke.key === null ? pe : ke.key)), z = s(
          Bt,
          z,
          pe
        ), Be === null ? ae = Bt : Be.sibling = Bt, Be = Bt);
      return e && ce.forEach(function(bi) {
        return t(M, bi);
      }), Ee && La(M, pe), ae;
    }
    function le(M, z, j, Q) {
      if (j == null) throw Error(u(151));
      for (var ae = null, Be = null, ce = z, pe = z = 0, Bt = null, ke = j.next(); ce !== null && !ke.done; pe++, ke = j.next()) {
        ce.index > pe ? (Bt = ce, ce = null) : Bt = ce.sibling;
        var bi = R(M, ce, ke.value, Q);
        if (bi === null) {
          ce === null && (ce = Bt);
          break;
        }
        e && ce && bi.alternate === null && t(M, ce), z = s(bi, z, pe), Be === null ? ae = bi : Be.sibling = bi, Be = bi, ce = Bt;
      }
      if (ke.done)
        return n(M, ce), Ee && La(M, pe), ae;
      if (ce === null) {
        for (; !ke.done; pe++, ke = j.next())
          ke = Y(M, ke.value, Q), ke !== null && (z = s(ke, z, pe), Be === null ? ae = ke : Be.sibling = ke, Be = ke);
        return Ee && La(M, pe), ae;
      }
      for (ce = a(ce); !ke.done; pe++, ke = j.next())
        ke = L(ce, M, pe, ke.value, Q), ke !== null && (e && (Bt = ke.alternate, Bt !== null && ce.delete(
          Bt.key === null ? pe : Bt.key
        )), z = s(ke, z, pe), Be === null ? ae = ke : Be.sibling = ke, Be = ke);
      return e && ce.forEach(function(F8) {
        return t(M, F8);
      }), Ee && La(M, pe), ae;
    }
    function ze(M, z, j, Q) {
      if (typeof j == "object" && j !== null && j.type === he && j.key === null && j.props.ref === void 0 && (j = j.props.children), typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case K:
            e: {
              for (var ae = j.key; z !== null; ) {
                if (z.key === ae) {
                  if (ae = j.type, ae === he) {
                    if (z.tag === 7) {
                      n(
                        M,
                        z.sibling
                      ), Q = r(
                        z,
                        j.props.children
                      ), ni(Q, j), Q.return = M, M = Q;
                      break e;
                    }
                  } else if (z.elementType === ae || typeof ae == "object" && ae !== null && ae.$$typeof === ve && Ki(ae) === z.type) {
                    n(
                      M,
                      z.sibling
                    ), Q = r(z, j.props), ni(Q, j), Q.return = M, M = Q;
                    break e;
                  }
                  n(M, z);
                  break;
                } else t(M, z);
                z = z.sibling;
              }
              j.type === he ? (Q = Ui(
                j.props.children,
                M.mode,
                Q,
                j.key
              ), ni(Q, j), Q.return = M, M = Q) : (Q = $u(
                j.type,
                j.key,
                j.props,
                null,
                M.mode,
                Q
              ), ni(Q, j), Q.return = M, M = Q);
            }
            return m(M);
          case P:
            e: {
              for (ae = j.key; z !== null; ) {
                if (z.key === ae)
                  if (z.tag === 4 && z.stateNode.containerInfo === j.containerInfo && z.stateNode.implementation === j.implementation) {
                    n(
                      M,
                      z.sibling
                    ), Q = r(z, j.children || []), Q.return = M, M = Q;
                    break e;
                  } else {
                    n(M, z);
                    break;
                  }
                else t(M, z);
                z = z.sibling;
              }
              Q = mo(j, M.mode, Q), Q.return = M, M = Q;
            }
            return m(M);
          case ve:
            return j = Ki(j), ze(
              M,
              z,
              j,
              Q
            );
        }
        if (Te(j))
          return I(
            M,
            z,
            j,
            Q
          );
        if (te(j)) {
          if (ae = te(j), typeof ae != "function") throw Error(u(150));
          return j = ae.call(j), le(
            M,
            z,
            j,
            Q
          );
        }
        if (typeof j.then == "function")
          return ze(
            M,
            z,
            o0(j),
            Q
          );
        if (j.$$typeof === ie)
          return ze(
            M,
            z,
            l0(M, j),
            Q
          );
        c0(M, j);
      }
      return typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint" ? (j = "" + j, z !== null && z.tag === 6 ? (n(M, z.sibling), Q = r(z, j), Q.return = M, M = Q) : (n(M, z), Q = fo(j, M.mode, Q), Q.return = M, M = Q), m(M)) : n(M, z);
    }
    return function(M, z, j, Q) {
      try {
        Nr = 0;
        var ae = ze(
          M,
          z,
          j,
          Q
        );
        return Ll = null, ae;
      } catch (ce) {
        if (ce === Bl || ce === u0) throw ce;
        var Be = on(29, ce, null, M.mode);
        return Be.lanes = Q, Be.return = M, Be;
      } finally {
      }
    };
  }
  var Zi = Mf(!0), Of = Mf(!1), ai = !1;
  function Co(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function To(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ii(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function li(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Qe & 2) !== 0) {
      var r = a.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), a.pending = t, t = Pu(e), hf(e, null, n), t;
    }
    return Iu(e, a, t, n), Pu(e);
  }
  function kr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, y2(e, n);
    }
  }
  function wo(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var r = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var m = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? r = s = m : s = s.next = m, n = n.next;
        } while (n !== null);
        s === null ? r = s = t : s = s.next = t;
      } else r = s = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var zo = !1;
  function Fr() {
    if (zo) {
      var e = jl;
      if (e !== null) throw e;
    }
  }
  function Ur(e, t, n, a) {
    zo = !1;
    var r = e.updateQueue;
    ai = !1;
    var s = r.firstBaseUpdate, m = r.lastBaseUpdate, x = r.shared.pending;
    if (x !== null) {
      r.shared.pending = null;
      var C = x, O = C.next;
      C.next = null, m === null ? s = O : m.next = O, m = C;
      var N = e.alternate;
      N !== null && (N = N.updateQueue, x = N.lastBaseUpdate, x !== m && (x === null ? N.firstBaseUpdate = O : x.next = O, N.lastBaseUpdate = C));
    }
    if (s !== null) {
      var Y = r.baseState;
      m = 0, N = O = C = null, x = s;
      do {
        var R = x.lane & -536870913, L = R !== x.lane;
        if (L ? (je & R) === R : (a & R) === R) {
          R !== 0 && R === Vi && (zo = !0), N !== null && (N = N.next = {
            lane: 0,
            tag: x.tag,
            payload: x.payload,
            callback: null,
            next: null
          });
          e: {
            var I = e, le = x;
            R = t;
            var ze = n;
            switch (le.tag) {
              case 1:
                if (I = le.payload, typeof I == "function") {
                  Y = I.call(ze, Y, R);
                  break e;
                }
                Y = I;
                break e;
              case 3:
                I.flags = I.flags & -65537 | 128;
              case 0:
                if (I = le.payload, R = typeof I == "function" ? I.call(ze, Y, R) : I, R == null) break e;
                Y = F({}, Y, R);
                break e;
              case 2:
                ai = !0;
            }
          }
          R = x.callback, R !== null && (e.flags |= 64, L && (e.flags |= 8192), L = r.callbacks, L === null ? r.callbacks = [R] : L.push(R));
        } else
          L = {
            lane: R,
            tag: x.tag,
            payload: x.payload,
            callback: x.callback,
            next: null
          }, N === null ? (O = N = L, C = Y) : N = N.next = L, m |= R;
        if (x = x.next, x === null) {
          if (x = r.shared.pending, x === null)
            break;
          L = x, x = L.next, L.next = null, r.lastBaseUpdate = L, r.shared.pending = null;
        }
      } while (!0);
      N === null && (C = Y), r.baseState = C, r.firstBaseUpdate = O, r.lastBaseUpdate = N, s === null && (r.shared.lanes = 0), di |= m, e.lanes = m, e.memoizedState = Y;
    }
  }
  function jf(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function Bf(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        jf(n[e], t);
  }
  var ri = nt(null), f0 = nt(0);
  function Lf(e, t) {
    e = Qa, Se(f0, e), Se(ri, t), Qa = e | t.baseLanes;
  }
  function Ao() {
    Se(f0, Qa), Se(ri, ri.current);
  }
  function Eo() {
    Qa = f0.current, We(ri), We(f0);
  }
  var Vt = nt(null), Pt = null;
  function ui(e) {
    var t = e.alternate;
    Se(Gt, Gt.current & 1), Se(Vt, e), Pt === null && (t === null || ri.current !== null || t.memoizedState !== null) && (Pt = e);
  }
  function Ro(e) {
    Se(Gt, Gt.current), Se(Vt, e), Pt === null && (Pt = e);
  }
  function Df(e) {
    e.tag === 22 ? (Se(Gt, Gt.current), Se(Vt, e), Pt === null && (Pt = e)) : si();
  }
  function si() {
    Se(Gt, Gt.current), Se(Vt, Vt.current);
  }
  function zn(e) {
    We(Vt), Pt === e && (Pt = null), We(Gt);
  }
  var Gt = nt(0);
  function Hr(e, t) {
    Se(Vt, Vt.current), Se(Gt, t);
  }
  function Mo(e) {
    We(Gt), We(Vt), Pt === e && (Pt = null);
  }
  function d0(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Pc(n) || $c(n)))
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
  var ka = 0, we = null, Pe = null, Ot = null, m0 = !1, Dl = !1, Ji = !1, h0 = 0, Qr = 0, Nl = null, lh = 0;
  function bt() {
    throw Error(u(321));
  }
  function Oo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!wn(e[n], t[n])) return !1;
    return !0;
  }
  function jo(e, t, n, a, r, s) {
    return ka = s, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, $.H = e === null || e.memoizedState === null ? v4 : _4, Ji = !1, s = n(a, r), Ji = !1, Dl && (s = kf(
      t,
      n,
      a,
      r
    )), Nf(e), s;
  }
  function Nf(e) {
    $.H = b0;
    var t = Pe !== null && Pe.next !== null;
    if (ka = 0, Ot = Pe = we = null, m0 = !1, Qr = 0, Nl = null, t) throw Error(u(300));
    e === null || jt || (e = e.dependencies, e !== null && i0(e) && (jt = !0));
  }
  function kf(e, t, n, a) {
    we = e;
    var r = 0;
    do {
      if (Dl && (Nl = null), Qr = 0, Dl = !1, 25 <= r) throw Error(u(301));
      if (r += 1, Ot = Pe = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      $.H = mh, s = t(n, a);
    } while (Dl);
    return s;
  }
  function rh() {
    var e = $.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Yr(t) : t, e = e.useState()[0], (Pe !== null ? Pe.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function Bo() {
    var e = h0 !== 0;
    return h0 = 0, e;
  }
  function Lo(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function Do(e) {
    if (m0) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      m0 = !1;
    }
    ka = 0, Ot = Pe = we = null, Dl = !1, Qr = h0 = 0, Nl = null;
  }
  function ln() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ot === null ? we.memoizedState = Ot = e : Ot = Ot.next = e, Ot;
  }
  function wt() {
    if (Pe === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = Ot === null ? we.memoizedState : Ot.next;
    if (t !== null)
      Ot = t, Pe = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(u(467)) : Error(u(310));
      Pe = e, e = {
        memoizedState: Pe.memoizedState,
        baseState: Pe.baseState,
        baseQueue: Pe.baseQueue,
        queue: Pe.queue,
        next: null
      }, Ot === null ? we.memoizedState = Ot = e : Ot = Ot.next = e;
    }
    return Ot;
  }
  function p0() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Yr(e) {
    var t = Qr;
    return Qr += 1, Nl === null && (Nl = []), e = Af(Nl, e, t), t = we, (Ot === null ? t.memoizedState : Ot.next) === null && (t = t.alternate, $.H = t === null || t.memoizedState === null ? v4 : _4), e;
  }
  function g0(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Yr(e);
      if (e.$$typeof === G) return;
      if (e.$$typeof === ie) return qt(e);
    }
    throw Error(u(438, String(e)));
  }
  function No(e) {
    var t = null, n = we.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = we.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = p0(), we.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = lt;
    return t.index++, n;
  }
  function Fa(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function y0(e) {
    var t = wt();
    return ko(t, Pe, e);
  }
  function ko(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(u(311));
    a.lastRenderedReducer = n;
    var r = e.baseQueue, s = a.pending;
    if (s !== null) {
      if (r !== null) {
        var m = r.next;
        r.next = s.next, s.next = m;
      }
      t.baseQueue = r = s, a.pending = null;
    }
    if (s = e.baseState, r === null) e.memoizedState = s;
    else {
      t = r.next;
      var x = m = null, C = null, O = t, N = !1;
      do {
        var Y = O.lane & -536870913;
        if (Y !== O.lane ? (je & Y) === Y : (ka & Y) === Y) {
          var R = O.revertLane;
          if (R === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), Y === Vi && (N = !0);
          else if ((ka & R) === R) {
            O = O.next, R === Vi && (N = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, C === null ? (x = C = Y, m = s) : C = C.next = Y, we.lanes |= R, di |= R;
          Y = O.action, Ji && n(s, Y), s = O.hasEagerState ? O.eagerState : n(s, Y);
        } else
          R = {
            lane: Y,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, C === null ? (x = C = R, m = s) : C = C.next = R, we.lanes |= Y, di |= Y;
        O = O.next;
      } while (O !== null && O !== t);
      if (C === null ? m = s : C.next = x, !wn(s, e.memoizedState) && (jt = !0, N && (n = jl, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = m, e.baseQueue = C, a.lastRenderedState = s;
    }
    return r === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Fo(e) {
    var t = wt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, r = n.pending, s = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var m = r = r.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== r);
      wn(s, t.memoizedState) || (jt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, a];
  }
  function Ff(e, t, n) {
    var a = we, r = wt(), s = Ee;
    if (s) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var m = !wn(
      (Pe || r).memoizedState,
      n
    );
    if (m && (r.memoizedState = n, jt = !0), r = r.queue, Qo(Qf.bind(null, a, r, e), [
      e
    ]), e = r.getSnapshot !== t || m || Ot !== null && (Ot.memoizedState.tag & 1) !== 0, kl(
      e ? 9 : 8,
      { destroy: void 0 },
      Hf.bind(null, a, r, n, t),
      null
    ), e) {
      if (a.flags |= 2048, at === null) throw Error(u(349));
      s || (ka & 127) !== 0 || Uf(a, t, n);
    }
    return n;
  }
  function Uf(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = we.updateQueue, t === null ? (t = p0(), we.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function Hf(e, t, n, a) {
    t.value = n, t.getSnapshot = a, Yf(t) && qf(e);
  }
  function Qf(e, t, n) {
    return n(function() {
      Yf(t) && qf(e);
    });
  }
  function Yf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !wn(e, n);
    } catch {
      return !0;
    }
  }
  function qf(e) {
    var t = Fi(e, 2);
    t !== null && mn(t, e, 2);
  }
  function Uo(e) {
    var t = ln();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Ji) {
        ca(!0);
        try {
          n();
        } finally {
          ca(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Fa,
      lastRenderedState: e
    }, t;
  }
  function Vf(e, t, n, a) {
    return e.baseState = n, ko(
      e,
      Pe,
      typeof a == "function" ? a : Fa
    );
  }
  function uh(e, t, n, a, r) {
    if (x0(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          s.listeners.push(m);
        }
      };
      $.T !== null ? n(!0) : s.isTransition = !1, a(s), n = t.pending, n === null ? (s.next = t.pending = s, Gf(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function Gf(e, t) {
    var n = t.action, a = t.payload, r = e.state;
    if (t.isTransition) {
      var s = $.T, m = {};
      m.types = s !== null ? s.types : null, $.T = m;
      try {
        var x = n(r, a), C = $.S;
        C !== null && C(m, x), Kf(e, t, x);
      } catch (O) {
        Ho(e, t, O);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), $.T = s;
      }
    } else
      try {
        s = n(r, a), Kf(e, t, s);
      } catch (O) {
        Ho(e, t, O);
      }
  }
  function Kf(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Xf(e, t, a);
      },
      function(a) {
        return Ho(e, t, a);
      }
    ) : Xf(e, t, n);
  }
  function Xf(e, t, n) {
    t.status = "fulfilled", t.value = n, Zf(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Gf(e, n)));
  }
  function Ho(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Zf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Zf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Jf(e, t) {
    return t;
  }
  function Wf(e, t) {
    if (Ee) {
      var n = at.formState;
      if (n !== null) {
        e: {
          var a = we;
          if (Ee) {
            if (rt) {
              t: {
                for (var r = rt, s = Zn; r.nodeType !== 8; ) {
                  if (!s) {
                    r = null;
                    break t;
                  }
                  if (r = Wn(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                s = r.data, r = s === "F!" || s === "F" ? r : null;
              }
              if (r) {
                rt = Wn(
                  r.nextSibling
                ), a = r.data === "F!";
                break e;
              }
            }
            ei(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = ln(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Jf,
      lastRenderedState: t
    }, n.queue = a, n = p4.bind(
      null,
      we,
      a
    ), a.dispatch = n, a = Uo(!1), s = Ko.bind(
      null,
      we,
      !1,
      a.queue
    ), a = ln(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = r, n = uh.bind(
      null,
      we,
      r,
      s,
      n
    ), r.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function If(e) {
    var t = wt();
    return Pf(t, Pe, e);
  }
  function Pf(e, t, n) {
    if (t = ko(
      e,
      t,
      Jf
    )[0], e = y0(Fa)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Yr(t);
      } catch (m) {
        throw m === Bl ? u0 : m;
      }
    else a = t;
    t = wt();
    var r = t.queue, s = r.dispatch;
    return n !== t.memoizedState && (we.flags |= 2048, kl(
      9,
      { destroy: void 0 },
      sh.bind(null, r, n),
      null
    )), [a, s, e];
  }
  function sh(e, t) {
    e.action = t;
  }
  function $f(e) {
    var t = wt(), n = Pe;
    if (n !== null)
      return Pf(t, n, e);
    wt(), t = t.memoizedState, n = wt();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function kl(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = we.updateQueue, t === null && (t = p0(), we.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function e4() {
    return wt().memoizedState;
  }
  function v0(e, t, n, a) {
    var r = ln();
    we.flags |= e, r.memoizedState = kl(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function _0(e, t, n, a) {
    var r = wt();
    a = a === void 0 ? null : a;
    var s = r.memoizedState.inst;
    Pe !== null && a !== null && Oo(a, Pe.memoizedState.deps) ? r.memoizedState = kl(t, s, n, a) : (we.flags |= e, r.memoizedState = kl(
      1 | t,
      s,
      n,
      a
    ));
  }
  function t4(e, t) {
    v0(8390656, 8, e, t);
  }
  function Qo(e, t) {
    _0(2048, 8, e, t);
  }
  function oh(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = p0(), we.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function n4(e) {
    var t = wt().memoizedState;
    return oh({ ref: t, nextImpl: e }), function() {
      if ((Qe & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function a4(e, t) {
    return _0(4, 2, e, t);
  }
  function i4(e, t) {
    return _0(4, 4, e, t);
  }
  function l4(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function r4(e, t, n) {
    n = n != null ? n.concat([e]) : null, _0(4, 4, l4.bind(null, t, e), n);
  }
  function Yo() {
  }
  function u4(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Oo(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function s4(e, t) {
    var n = wt();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Oo(t, a[1]))
      return a[0];
    if (a = e(), Ji) {
      ca(!0);
      try {
        e();
      } finally {
        ca(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function qo(e, t, n) {
    return n === void 0 || (ka & 1073741824) !== 0 && (je & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = v3(), we.lanes |= e, di |= e, n);
  }
  function o4(e, t, n, a) {
    return wn(n, t) ? n : ri.current !== null ? (e = qo(e, n, a), wn(e, t) || (jt = !0), e) : (ka & 106) === 0 || (ka & 1073741824) !== 0 && (je & 261930) === 0 ? (jt = !0, e.memoizedState = n) : (e = v3(), we.lanes |= e, di |= e, t);
  }
  function c4(e, t, n, a, r) {
    var s = ne.p;
    ne.p = s !== 0 && 8 > s ? s : 8;
    var m = $.T, x = {};
    x.types = m !== null ? m.types : null, $.T = x, Ko(e, !1, t, n);
    try {
      var C = r(), O = $.S;
      if (O !== null && O(x, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var N = ih(
          C,
          a
        );
        qr(
          e,
          t,
          N,
          Mn(e)
        );
      } else
        qr(
          e,
          t,
          a,
          Mn(e)
        );
    } catch (Y) {
      qr(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Y },
        Mn()
      );
    } finally {
      ne.p = s, m !== null && x.types !== null && (m.types = x.types), $.T = m;
    }
  }
  function ch() {
  }
  function Vo(e, t, n, a) {
    if (e.tag !== 5) throw Error(u(476));
    var r = f4(e).queue;
    c4(
      e,
      r,
      t,
      Je,
      n === null ? ch : function() {
        return d4(e), n(a);
      }
    );
  }
  function f4(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Je,
      baseState: Je,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fa,
        lastRenderedState: Je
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
        lastRenderedReducer: Fa,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function d4(e) {
    var t = f4(e);
    t.next === null && (t = e.alternate.memoizedState), qr(
      e,
      t.next.queue,
      {},
      Mn()
    );
  }
  function Go() {
    return qt(nr);
  }
  function m4() {
    return wt().memoizedState;
  }
  function h4() {
    return wt().memoizedState;
  }
  function fh(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Mn();
          e = ii(n);
          var a = li(t, e, n);
          a !== null && (mn(a, t, n), kr(a, t, n)), t = { cache: _o() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function dh(e, t, n) {
    var a = Mn();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, x0(e) ? g4(t, n) : (n = oo(e, t, n, a), n !== null && (mn(n, e, a), y4(n, t, a)));
  }
  function p4(e, t, n) {
    var a = Mn();
    qr(e, t, n, a);
  }
  function qr(e, t, n, a) {
    var r = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (x0(e)) g4(t, r);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, x = s(m, n);
          if (r.hasEagerState = !0, r.eagerState = x, wn(x, m))
            return Iu(e, t, r, 0), at === null && Wu(), !1;
        } catch {
        } finally {
        }
      if (n = oo(e, t, r, a), n !== null)
        return mn(n, e, a), y4(n, t, a), !0;
    }
    return !1;
  }
  function Ko(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Nc(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, x0(e)) {
      if (t) throw Error(u(479));
    } else
      t = oo(
        e,
        n,
        a,
        2
      ), t !== null && mn(t, e, 2);
  }
  function x0(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function g4(e, t) {
    Dl = m0 = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function y4(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, y2(e, n);
    }
  }
  var b0 = {
    readContext: qt,
    use: g0,
    useCallback: bt,
    useContext: bt,
    useEffect: bt,
    useImperativeHandle: bt,
    useLayoutEffect: bt,
    useInsertionEffect: bt,
    useMemo: bt,
    useReducer: bt,
    useRef: bt,
    useState: bt,
    useDebugValue: bt,
    useDeferredValue: bt,
    useTransition: bt,
    useSyncExternalStore: bt,
    useId: bt,
    useHostTransitionStatus: bt,
    useFormState: bt,
    useActionState: bt,
    useOptimistic: bt,
    useMemoCache: bt,
    useCacheRefresh: bt,
    useEffectEvent: bt
  }, v4 = {
    readContext: qt,
    use: g0,
    useCallback: function(e, t) {
      return ln().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: qt,
    useEffect: t4,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, v0(
        4194308,
        4,
        l4.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return v0(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      v0(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = ln();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ji) {
        ca(!0);
        try {
          e();
        } finally {
          ca(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = ln();
      if (n !== void 0) {
        var r = n(t);
        if (Ji) {
          ca(!0);
          try {
            n(t);
          } finally {
            ca(!1);
          }
        }
      } else r = t;
      return a.memoizedState = a.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, a.queue = e, e = e.dispatch = dh.bind(
        null,
        we,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ln();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Uo(e);
      var t = e.queue, n = p4.bind(null, we, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = ln();
      return qo(n, e, t);
    },
    useTransition: function() {
      var e = Uo(!1);
      return e = c4.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), ln().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = we, r = ln();
      if (Ee) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), at === null)
          throw Error(u(349));
        (je & 127) !== 0 || Uf(a, t, n);
      }
      r.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return r.queue = s, t4(Qf.bind(null, a, s, e), [
        e
      ]), a.flags |= 2048, kl(
        9,
        { destroy: void 0 },
        Hf.bind(
          null,
          a,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = ln(), t = at.identifierPrefix;
      if (Ee) {
        var n = ha, a = ma;
        n = (a & ~(1 << 32 - nn(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = h0++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = lh++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Go,
    useFormState: Wf,
    useActionState: Wf,
    useOptimistic: function(e) {
      var t = ln();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Ko.bind(
        null,
        we,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: No,
    useCacheRefresh: function() {
      return ln().memoizedState = fh.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = ln(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Qe & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, _4 = {
    readContext: qt,
    use: g0,
    useCallback: u4,
    useContext: qt,
    useEffect: Qo,
    useImperativeHandle: r4,
    useInsertionEffect: a4,
    useLayoutEffect: i4,
    useMemo: s4,
    useReducer: y0,
    useRef: e4,
    useState: function() {
      return y0(Fa);
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = wt();
      return o4(
        n,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = y0(Fa)[0], t = wt().memoizedState;
      return [
        typeof e == "boolean" ? e : Yr(e),
        t
      ];
    },
    useSyncExternalStore: Ff,
    useId: m4,
    useHostTransitionStatus: Go,
    useFormState: If,
    useActionState: If,
    useOptimistic: function(e, t) {
      var n = wt();
      return Vf(n, Pe, e, t);
    },
    useMemoCache: No,
    useCacheRefresh: h4,
    useEffectEvent: n4
  }, mh = {
    readContext: qt,
    use: g0,
    useCallback: u4,
    useContext: qt,
    useEffect: Qo,
    useImperativeHandle: r4,
    useInsertionEffect: a4,
    useLayoutEffect: i4,
    useMemo: s4,
    useReducer: Fo,
    useRef: e4,
    useState: function() {
      return Fo(Fa);
    },
    useDebugValue: Yo,
    useDeferredValue: function(e, t) {
      var n = wt();
      return Pe === null ? qo(n, e, t) : o4(
        n,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Fo(Fa)[0], t = wt().memoizedState;
      return [
        typeof e == "boolean" ? e : Yr(e),
        t
      ];
    },
    useSyncExternalStore: Ff,
    useId: m4,
    useHostTransitionStatus: Go,
    useFormState: $f,
    useActionState: $f,
    useOptimistic: function(e, t) {
      var n = wt();
      return Pe !== null ? Vf(n, Pe, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: No,
    useCacheRefresh: h4,
    useEffectEvent: n4
  };
  function Xo(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : F({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Zo = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mn(), r = ii(a);
      r.payload = t, n != null && (r.callback = n), t = li(e, r, a), t !== null && (mn(t, e, a), kr(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mn(), r = ii(a);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = li(e, r, a), t !== null && (mn(t, e, a), kr(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Mn(), a = ii(n);
      a.tag = 2, t != null && (a.callback = t), t = li(e, a, n), t !== null && (mn(t, e, n), kr(t, e, n));
    }
  };
  function x4(e, t, n, a, r, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, s, m) : t.prototype && t.prototype.isPureReactComponent ? !Rr(n, a) || !Rr(r, s) : !0;
  }
  function b4(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Zo.enqueueReplaceState(t, t.state, null);
  }
  function Wi(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = F({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function S4(e) {
    Ju(e);
  }
  function C4(e) {
    console.error(e);
  }
  function T4(e) {
    Ju(e);
  }
  function S0(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function w4(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Jo(e, t, n) {
    return n = ii(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      S0(e, t);
    }, n;
  }
  function z4(e) {
    return e = ii(e), e.tag = 3, e;
  }
  function A4(e, t, n, a) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var s = a.value;
      e.payload = function() {
        return r(s);
      }, e.callback = function() {
        w4(t, n, a);
      };
    }
    var m = n.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      w4(t, n, a), typeof r != "function" && (mi === null ? mi = /* @__PURE__ */ new Set([this]) : mi.add(this));
      var x = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: x !== null ? x : ""
      });
    });
  }
  function hh(e, t, n, a, r) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Yi(
        t,
        n,
        r,
        !0
      ), n = Vt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Pt === null ? q0() : n.alternate === null && St === 0 && (St = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, a === s0 ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Bc(e, a, r)), !1;
          case 22:
            return n.flags |= 65536, a === s0 ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Bc(e, a, r)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return Bc(e, a, r), q0(), !1;
    }
    if (Ee)
      return t = Vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, a !== po && (e = Error(u(422), { cause: a }), jr(Gn(e, n)))) : (a !== po && (t = Error(u(423), {
        cause: a
      }), jr(
        Gn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, a = Gn(a, n), r = Jo(
        e.stateNode,
        a,
        r
      ), wo(e, r), St !== 4 && (St = 2)), !1;
    var s = Error(u(520), { cause: a });
    if (s = Gn(s, n), Ir === null ? Ir = [s] : Ir.push(s), St !== 4 && (St = 2), t === null) return !0;
    a = Gn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = Jo(n.stateNode, a, e), wo(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (mi === null || !mi.has(s))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = z4(r), A4(
              r,
              e,
              n,
              a
            ), wo(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Wo = Error(u(461)), jt = !1;
  function Dt(e, t, n, a) {
    t.child = e === null ? Of(t, null, n, a) : Zi(
      t,
      e.child,
      n,
      a
    );
  }
  function E4(e, t, n, a, r) {
    n = n.render;
    var s = t.ref;
    if ("ref" in a) {
      var m = {};
      for (var x in a)
        x !== "ref" && (m[x] = a[x]);
    } else m = a;
    return qi(t), a = jo(
      e,
      t,
      n,
      m,
      s,
      r
    ), x = Bo(), e !== null && !jt ? (Lo(e, t, r), Ua(e, t, r)) : (Ee && x && t0(t), t.flags |= 1, Dt(e, t, a, r), t.child);
  }
  function R4(e, t, n, a, r) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !co(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, M4(
        e,
        t,
        s,
        a,
        r
      )) : (e = $u(
        n.type,
        null,
        a,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !ic(e, r)) {
      var m = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Rr, n(m, a) && e.ref === t.ref)
        return Ua(e, t, r);
    }
    return t.flags |= 1, e = Ba(s, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function M4(e, t, n, a, r) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Rr(s, a) && e.ref === t.ref)
        if (jt = !1, t.pendingProps = a = s, ic(e, r))
          (e.flags & 131072) !== 0 && (jt = !0);
        else
          return t.lanes = e.lanes, Ua(e, t, r);
    }
    return Io(
      e,
      t,
      n,
      a,
      r
    );
  }
  function O4(e, t, n, a) {
    var r = a.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, r = 0; a !== null; )
            r = r | a.lanes | a.childLanes, a = a.sibling;
          a = r & ~s;
        } else a = 0, t.child = null;
        return j4(
          e,
          t,
          s,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && r0(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? Lf(t, s) : Ao(), Df(t);
      else
        return a = t.lanes = 536870912, j4(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          a
        );
    } else
      s !== null ? (r0(t, s.cachePool), Lf(t, s), si(), t.memoizedState = null) : (e !== null && r0(t, null), Ao(), si());
    return Dt(e, t, r, n), t.child;
  }
  function Vr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function j4(e, t, n, a, r) {
    var s = bo();
    return s = s === null ? null : { parent: Mt._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && r0(t, null), Ao(), Df(t), e !== null && Yi(e, t, a, !0), t.childLanes = r, null;
  }
  function C0(e, t) {
    return t = T0(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function B4(e, t, n) {
    return Zi(t, e.child, null, n), e = C0(t, t.pendingProps), e.flags |= 2, zn(t), t.memoizedState = null, e;
  }
  function ph(e, t, n) {
    var a = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ee) {
        if (a.mode === "hidden")
          return e = C0(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Vr(null, e);
        if (Ro(t), (e = rt) ? (e = ld(
          e,
          Zn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pa !== null ? { id: ma, overflow: ha } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = gf(e), n.return = t, t.child = n, Ft = t, rt = null)) : e = null, e === null) throw ei(t);
        return t.lanes = 536870912, null;
      }
      return C0(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Ro(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = B4(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (jt || Yi(e, t, n, !1), r = (n & e.childLanes) !== 0, jt || r) {
        if (ri.current === null) {
          if (a = at, a !== null && (m = v2(a, n), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Fi(e, m), mn(a, e, m), Wo;
          q0();
        }
        t = B4(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, rt = Wn(m.nextSibling), Ft = t, Ee = !0, $a = null, Zn = !1, e !== null && _f(t, e), t = C0(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Ba(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Fl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Io(e, t, n, a, r) {
    return qi(t), n = jo(
      e,
      t,
      n,
      a,
      void 0,
      r
    ), a = Bo(), e !== null && !jt ? (Lo(e, t, r), Ua(e, t, r)) : (Ee && a && t0(t), t.flags |= 1, Dt(e, t, n, r), t.child);
  }
  function L4(e, t, n, a, r, s) {
    return qi(t), t.updateQueue = null, n = kf(
      t,
      a,
      n,
      r
    ), Nf(e), a = Bo(), e !== null && !jt ? (Lo(e, t, s), Ua(e, t, s)) : (Ee && a && t0(t), t.flags |= 1, Dt(e, t, n, s), t.child);
  }
  function D4(e, t, n, a, r) {
    if (qi(t), t.stateNode === null) {
      var s = El, m = n.contextType;
      typeof m == "object" && m !== null && (s = qt(m)), s = new n(a, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = Zo, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = a, s.state = t.memoizedState, s.refs = {}, Co(t), m = n.contextType, s.context = typeof m == "object" && m !== null ? qt(m) : El, s.state = t.memoizedState, m = n.getDerivedStateFromProps, typeof m == "function" && (Xo(
        t,
        n,
        m,
        a
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && Zo.enqueueReplaceState(s, s.state, null), Ur(t, a, s, r), Fr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      s = t.stateNode;
      var x = t.memoizedProps, C = Wi(n, x);
      s.props = C;
      var O = s.context, N = n.contextType;
      m = El, typeof N == "object" && N !== null && (m = qt(N));
      var Y = n.getDerivedStateFromProps;
      N = typeof Y == "function" || typeof s.getSnapshotBeforeUpdate == "function", x = t.pendingProps !== x, N || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (x || O !== m) && b4(
        t,
        s,
        a,
        m
      ), ai = !1;
      var R = t.memoizedState;
      s.state = R, Ur(t, a, s, r), Fr(), O = t.memoizedState, x || R !== O || ai ? (typeof Y == "function" && (Xo(
        t,
        n,
        Y,
        a
      ), O = t.memoizedState), (C = ai || x4(
        t,
        n,
        C,
        a,
        R,
        O,
        m
      )) ? (N || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = O), s.props = a, s.state = O, s.context = m, a = C) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      s = t.stateNode, To(e, t), m = t.memoizedProps, N = Wi(n, m), s.props = N, Y = t.pendingProps, R = s.context, O = n.contextType, C = El, typeof O == "object" && O !== null && (C = qt(O)), x = n.getDerivedStateFromProps, (O = typeof x == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== Y || R !== C) && b4(
        t,
        s,
        a,
        C
      ), ai = !1, R = t.memoizedState, s.state = R, Ur(t, a, s, r), Fr();
      var L = t.memoizedState;
      m !== Y || R !== L || ai || e !== null && e.dependencies !== null && i0(e.dependencies) ? (typeof x == "function" && (Xo(
        t,
        n,
        x,
        a
      ), L = t.memoizedState), (N = ai || x4(
        t,
        n,
        N,
        a,
        R,
        L,
        C
      ) || e !== null && e.dependencies !== null && i0(e.dependencies)) ? (O || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, L, C), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        L,
        C
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = L), s.props = a, s.state = L, s.context = C, a = N) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return s = a, Fl(e, t), a = (t.flags & 128) !== 0, s || a ? (s = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && a ? (t.child = Zi(
      t,
      e.child,
      null,
      r
    ), t.child = Zi(
      t,
      null,
      n,
      r
    )) : Dt(e, t, n, r), t.memoizedState = s.state, e = t.child) : e = Ua(
      e,
      t,
      r
    ), e;
  }
  function N4(e, t, n, a) {
    return Hi(), t.flags |= 256, Dt(e, t, n, a), t.child;
  }
  var Po = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function $o(e) {
    return { baseLanes: e, cachePool: wf() };
  }
  function ec(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Rn), e;
  }
  function k4(e, t, n) {
    var a = t.pendingProps, r = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (Gt.current & 2) !== 0), m && (r = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ee) {
        if (r ? ui(t) : si(), (e = rt) ? (e = ld(
          e,
          Zn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pa !== null ? { id: ma, overflow: ha } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = gf(e), n.return = t, t.child = n, Ft = t, rt = null)) : e = null, e === null) throw ei(t);
        return $c(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = a.children, a = a.fallback, r ? (si(), r = t.mode, s = T0(
        { mode: "hidden", children: s },
        r
      ), a = Ui(
        a,
        r,
        n,
        null
      ), s.return = t, a.return = t, s.sibling = a, t.child = s, a = t.child, a.memoizedState = $o(n), a.childLanes = ec(
        e,
        m,
        n
      ), t.memoizedState = Po, Vr(null, a)) : (ui(t), tc(t, s));
    }
    var x = e.memoizedState;
    if (x !== null) {
      var C = x.dehydrated;
      if (C !== null)
        return gh(
          e,
          t,
          s,
          m,
          a,
          C,
          x,
          n
        );
    }
    return r ? (si(), r = a.fallback, s = t.mode, x = e.child, C = x.sibling, a = Ba(x, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = x.subtreeFlags & 1206910976, C !== null ? r = Ba(C, r) : (r = Ui(
      r,
      s,
      n,
      null
    ), r.flags |= 2), r.return = t, a.return = t, a.sibling = r, t.child = a, Vr(null, a), a = t.child, r = e.child.memoizedState, r === null ? r = $o(n) : (s = r.cachePool, s !== null ? (x = Mt._currentValue, s = s.parent !== x ? { parent: x, pool: x } : s) : s = wf(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: s
    }), a.memoizedState = r, a.childLanes = ec(
      e,
      m,
      n
    ), t.memoizedState = Po, Vr(e.child, a)) : (ui(t), n = e.child, e = n.sibling, n = Ba(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function tc(e, t) {
    return t = T0(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function T0(e, t) {
    return e = on(22, e, null, t), e.lanes = 0, e;
  }
  function w0(e, t, n) {
    return Zi(t, e.child, null, n), e = tc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function gh(e, t, n, a, r, s, m, x) {
    if (n)
      return t.flags & 256 ? (ui(t), t.flags &= -257, w0(
        e,
        t,
        x
      )) : t.memoizedState !== null ? (si(), t.child = e.child, t.flags |= 128, null) : (si(), s = r.fallback, m = t.mode, r = T0(
        { mode: "visible", children: r.children },
        m
      ), s = Ui(
        s,
        m,
        x,
        null
      ), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, Zi(t, e.child, null, x), r = t.child, r.memoizedState = $o(x), r.childLanes = ec(
        e,
        a,
        x
      ), t.memoizedState = Po, Vr(null, r));
    if (ui(t), $c(s)) {
      if (a = s.nextSibling && s.nextSibling.dataset, a) var C = a.dgst;
      return a = C, a !== "" && (r = Error(u(419)), r.stack = "", r.digest = a, jr({ value: r, source: null, stack: null })), w0(
        e,
        t,
        x
      );
    }
    if (jt || Yi(e, t, x, !1), a = (x & e.childLanes) !== 0, jt || a) {
      if (ri.current !== null)
        return w0(
          e,
          t,
          x
        );
      if (a = at, a !== null && (r = v2(
        a,
        x
      ), r !== 0 && r !== m.retryLane))
        throw m.retryLane = r, Fi(e, r), mn(a, e, r), Wo;
      return Pc(s) || q0(), w0(
        e,
        t,
        x
      );
    }
    return Pc(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, rt = Wn(s.nextSibling), Ft = t, Ee = !0, $a = null, Zn = !1, e !== null && _f(t, e), t = tc(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function F4(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), a0(e.return, t, n);
  }
  function U4(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && d0(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function z0(e, t, n, a, r, s) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: r,
      treeForkCount: s
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = a, m.tail = n, m.tailMode = r, m.treeForkCount = s);
  }
  function nc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function ac(e, t, n) {
    var a = t.pendingProps, r = a.revealOrder, s = a.tail;
    a = a.children;
    var m = Gt.current;
    if (t.flags & 128)
      return Hr(t, m), null;
    var x = (m & 2) !== 0;
    if (x ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Hr(t, m), r === "backwards" && e !== null ? (nc(e), Dt(e, t, a, n), nc(e)) : Dt(e, t, a, n), a = Ee ? Or : 0, !x && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && F4(e, n, t);
        else if (e.tag === 19)
          F4(e, n, t);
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
    switch (r) {
      case "backwards":
        n = U4(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, nc(t)), z0(
          t,
          !0,
          r,
          null,
          s,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && d0(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        z0(
          t,
          !0,
          n,
          null,
          s,
          a
        );
        break;
      case "together":
        z0(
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
        n = U4(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), z0(
          t,
          !1,
          r,
          n,
          s,
          a
        );
    }
    return t.child;
  }
  function H4(e, t, n) {
    var a = t.pendingProps;
    return ti(t, t.type, a.value), Dt(e, t, a.children, n), t.child;
  }
  function Ua(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), di |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Yi(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(u(153));
    if (t.child !== null) {
      for (e = t.child, n = Ba(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Ba(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function ic(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && i0(e)));
  }
  function yh(e, t, n) {
    switch (t.tag) {
      case 3:
        ta(t, t.stateNode.containerInfo), ti(t, Mt, e.memoizedState.cache), Hi();
        break;
      case 27:
      case 5:
        oa(t);
        break;
      case 4:
        ta(t, t.stateNode.containerInfo);
        break;
      case 10:
        ti(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ro(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ui(t), t.flags |= 128, null;
          a = Yi(
            e,
            t,
            n,
            !1
          );
          var r = t.child.childLanes;
          return a || (n & r) !== 0 ? k4(e, t, n) : (ui(t), e = Ua(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        ui(t);
        break;
      case 19:
        if (t.flags & 128)
          return ac(
            e,
            t,
            n
          );
        if (r = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Yi(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), r) {
          if (a)
            return ac(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), Hr(t, Gt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, O4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ti(t, Mt, e.memoizedState.cache);
    }
    return Ua(e, t, n);
  }
  function Q4(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        jt = !0;
      else {
        if (!ic(e, n) && (t.flags & 128) === 0)
          return jt = !1, yh(
            e,
            t,
            n
          );
        jt = (e.flags & 131072) !== 0;
      }
    else
      jt = !1, Ee && (t.flags & 1048576) !== 0 && vf(t, Or, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ki(t.elementType), t.type = e, typeof e == "function")
            co(e) ? (a = Wi(e, a), t.tag = 1, t = D4(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = Io(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === X) {
                t.tag = 11, t = E4(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (r === xe) {
                t.tag = 14, t = R4(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (r === ie) {
                t.tag = 10, t.type = e, t = H4(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Ce(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return Io(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, r = Wi(
          a,
          t.pendingProps
        ), D4(
          e,
          t,
          a,
          r,
          n
        );
      case 3:
        e: {
          if (ta(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          r = s.element, To(e, t), Ur(t, a, null, n);
          var m = t.memoizedState;
          if (a = m.cache, ti(t, Mt, a), a !== s.cache && vo(
            t,
            [Mt],
            n,
            !0
          ), Fr(), a = m.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = N4(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== r) {
              r = Gn(
                Error(u(424)),
                t
              ), jr(r), t = N4(
                e,
                t,
                a,
                n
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
              for (rt = Wn(e.firstChild), Ft = t, Ee = !0, $a = null, Zn = !0, n = Of(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Hi(), a === r) {
              t = Ua(
                e,
                t,
                n
              );
              break e;
            }
            Dt(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Fl(e, t), e === null ? (n = dd(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : Ee || (t.stateNode = G3(
          t.type,
          t.pendingProps,
          Rt.current,
          t
        )) : t.memoizedState = dd(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return oa(t), e === null && Ee && (a = t.stateNode = sd(
          t.type,
          t.pendingProps,
          Rt.current
        ), Ft = t, Zn = !0, r = rt, gi(t.type) ? (e1 = r, rt = Wn(a.firstChild)) : rt = r), Dt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Fl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ee && ((r = a = rt) && (a = f8(
          a,
          t.type,
          t.pendingProps,
          Zn
        ), a !== null ? (t.stateNode = a, Ft = t, rt = Wn(a.firstChild), Zn = !1, r = !0) : r = !1), r || ei(t)), oa(t), r = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, a = s.children, Gc(r, s) ? a = null : m !== null && Gc(r, m) && (t.flags |= 32), t.memoizedState !== null && (r = jo(
          e,
          t,
          rh,
          null,
          null,
          n
        ), nr._currentValue = r), Fl(e, t), Dt(e, t, a, n), t.child;
      case 6:
        return e === null && Ee && ((e = n = rt) && (n = d8(
          n,
          t.pendingProps,
          Zn
        ), n !== null ? (t.stateNode = n, Ft = t, rt = null, e = !0) : e = !1), e || ei(t)), null;
      case 13:
        return k4(e, t, n);
      case 4:
        return ta(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Zi(
          t,
          null,
          a,
          n
        ) : Dt(e, t, a, n), t.child;
      case 11:
        return E4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Fl(e, t), Dt(e, t, a, n), t.child;
      case 8:
        return Dt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Dt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return H4(e, t, n);
      case 9:
        return r = t.type._context, a = t.pendingProps.children, qi(t), r = qt(r), a = a(r), t.flags |= 1, Dt(e, t, a, n), t.child;
      case 14:
        return R4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return M4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return ac(e, t, n);
      case 31:
        return ph(e, t, n);
      case 22:
        return O4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return qi(t), a = qt(Mt), e === null ? (r = bo(), r === null && (r = at, s = _o(), r.pooledCache = s, s.refCount++, s !== null && (r.pooledCacheLanes |= n), r = s), t.memoizedState = { parent: a, cache: r }, Co(t), ti(t, Mt, r)) : ((e.lanes & n) !== 0 && (To(e, t), Ur(t, null, null, n), Fr()), r = e.memoizedState, s = t.memoizedState, r.parent !== a ? (r = { parent: a, cache: a }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), ti(t, Mt, a)) : (a = s.cache, ti(t, Mt, a), a !== r.cache && vo(
          t,
          [Mt],
          n,
          !0
        ))), Dt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ee && t0(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Fl(e, t), Dt(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Ha(e) {
    e.flags |= 4;
  }
  function lc(e, t, n, a, r) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? gd(t, a) : gd(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (S3()) e.flags |= 8192;
        else
          throw Xi = s0, So;
    } else e.flags &= -16777217;
  }
  function Y4(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !yd(t))
      if (S3()) e.flags |= 8192;
      else
        throw Xi = s0, So;
  }
  function A0(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? p2() : 536870912, e.lanes |= t, ql |= t);
  }
  function Gr(e, t) {
    if (!Ee)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function ut(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, a |= r.subtreeFlags & 1206910976, a |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, a |= r.subtreeFlags, a |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function vh(e, t, n) {
    var a = t.pendingProps;
    switch (ho(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ut(t), null;
      case 1:
        return ut(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Na(Mt), Qn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ol(t) ? Ha(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, go())), ut(t), null;
      case 26:
        var r = t.type, s = t.memoizedState;
        return e === null ? (Ha(t), s !== null ? (ut(t), Y4(t, s)) : (ut(t), lc(
          t,
          r,
          null,
          a,
          n
        ))) : s ? s !== e.memoizedState ? (Ha(t), ut(t), Y4(t, s)) : (ut(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Ha(t), ut(t), lc(
          t,
          r,
          e,
          a,
          n
        )), null;
      case 27:
        if (bn(t), n = Rt.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ha(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return ut(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ie.current, Ol(t) ? xf(t) : (e = sd(r, a, n), t.stateNode = e, Ha(t));
        }
        return ut(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (bn(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Ha(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(u(166));
            return ut(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Ie.current, Ol(t))
            xf(t);
          else {
            var m = nu(
              Rt.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? m.createElement("select", {
                      is: a.is
                    }) : m.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? m.createElement(r, { is: a.is }) : m.createElement(r);
                }
            }
            s[Yt] = t, s[sn] = a;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = s;
            e: switch (Xt(s, r, a), r) {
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
            a && Ha(t);
          }
        }
        return ut(t), t.subtreeFlags &= -33554433, lc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Ha(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = Rt.current, Ol(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, r = Ft, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  a = r.memoizedProps;
              }
            e[Yt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Q3(e.nodeValue, n)), e || ei(t, !0);
          } else
            e = nu(e).createTextNode(
              a
            ), e[Yt] = t, t.stateNode = e;
        }
        return ut(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ol(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[Yt] = t;
            } else
              Hi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ut(t), e = !1;
          } else
            n = go(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (zn(t), t) : (zn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return ut(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = Ol(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(u(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(u(317));
              r[Yt] = t;
            } else
              Hi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ut(t), r = !1;
          } else
            r = go(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (zn(t), t) : (zn(t), null);
        }
        return zn(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, r = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (r = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== r && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), A0(t, t.updateQueue), ut(t), null);
      case 4:
        return Qn(), e === null && Hc(t.stateNode.containerInfo), t.flags |= 67108864, ut(t), null;
      case 10:
        return Na(t.type), ut(t), null;
      case 19:
        if (Mo(t), a = t.memoizedState, a === null) return ut(t), null;
        if (r = (t.flags & 128) !== 0, s = a.rendering, s === null)
          if (r) Gr(a, !1);
          else {
            if (St !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = d0(e), s !== null) {
                  for (t.flags |= 128, Gr(a, !1), e = s.updateQueue, t.updateQueue = e, A0(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    pf(n, e), n = n.sibling;
                  return Hr(
                    t,
                    Gt.current & 1 | 2
                  ), Ee && La(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Le() > U0 && (t.flags |= 128, r = !0, Gr(a, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = d0(s), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, A0(t, e), Gr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !s.alternate && !Ee)
                return ut(t), null;
            } else
              2 * Le() - a.renderingStartTime > U0 && n !== 536870912 && (t.flags |= 128, r = !0, Gr(a, !1), t.lanes = 4194304);
          a.isBackwards ? (s.sibling = t.child, t.child = s) : (e = a.last, e !== null ? e.sibling = s : t.child = s, a.last = s);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Le(), e.sibling = null, s = Gt.current, s = r ? s & 1 | 2 : s & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || Ee ? Hr(t, s) : (n = s, Se(Vt, t), Se(Gt, n), Pt === null && (Pt = t)), Ee && La(t, a.treeForkCount), e;
        }
        return ut(t), null;
      case 22:
      case 23:
        return zn(t), Eo(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (ut(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ut(t), n = t.updateQueue, n !== null && A0(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && We(Gi), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Na(Mt), ut(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, ut(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function _h(e, t) {
    switch (ho(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Na(Mt), Qn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return bn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (zn(t), t.alternate === null)
            throw Error(u(340));
          Hi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (zn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          Hi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Mo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Qn(), null;
      case 10:
        return Na(t.type), null;
      case 22:
      case 23:
        return zn(t), Eo(), e !== null && We(Gi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Na(Mt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function q4(e, t) {
    switch (ho(t), t.tag) {
      case 3:
        Na(Mt), Qn();
        break;
      case 26:
      case 27:
      case 5:
        bn(t);
        break;
      case 4:
        Qn();
        break;
      case 31:
        t.memoizedState !== null && zn(t);
        break;
      case 13:
        zn(t);
        break;
      case 19:
        Mo(t);
        break;
      case 10:
        Na(t.type);
        break;
      case 22:
      case 23:
        zn(t), Eo(), e !== null && We(Gi);
        break;
      case 24:
        Na(Mt);
    }
  }
  function Kr(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var r = a.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var s = n.create, m = n.inst;
            a = s(), m.destroy = a;
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (x) {
      Xe(t, t.return, x);
    }
  }
  function oi(e, t, n) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var s = r.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var m = a.inst, x = m.destroy;
            if (x !== void 0) {
              m.destroy = void 0, r = t;
              var C = n, O = x;
              try {
                O();
              } catch (N) {
                Xe(
                  r,
                  C,
                  N
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (N) {
      Xe(t, t.return, N);
    }
  }
  function V4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Bf(t, n);
      } catch (a) {
        Xe(e, e.return, a);
      }
    }
  }
  function G4(e, t, n) {
    n.props = Wi(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Xe(e, t, a);
    }
  }
  function pa(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var r = e.stateNode, s = Oa(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== s) && (r.ref = P3(s)), a = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new On(e);
              v(
                e.child,
                !1,
                o8,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (x) {
      Xe(e, t, x);
    }
  }
  function Kt(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (r) {
          Xe(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Xe(e, t, r);
        }
      else n.current = null;
  }
  function E0(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        id(
          e.stateNode,
          t[n]
        );
  }
  function K4(e) {
    for (var t = e.return; t !== null && (uc(t) && id(e.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function Xr(e) {
    for (var t = e.return; t !== null && (uc(t) && c8(e.stateNode, t.stateNode), !rc(t)); )
      t = t.return;
  }
  function rc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function uc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function sc(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function oc(e, t, n) {
    try {
      var a = e.stateNode;
      Gh(a, e.type, n, t), a[sn] = t;
    } catch (r) {
      Xe(e, e.return, r);
    }
  }
  function X4(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && gi(e.type) || e.tag === 4;
  }
  function cc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || X4(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && gi(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function fc(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = da)), E0(e, a), He = !0;
    else if (r !== 4 && (r === 27 && (E0(e, a), a = null, gi(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (fc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        fc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function R0(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), E0(e, a), He = !0;
    else if (r !== 4 && (r === 27 && (E0(e, a), a = null, gi(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (R0(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        R0(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Z4(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      Xt(t, a, n), t[Yt] = e, t[sn] = n;
    } catch (s) {
      Xe(e, e.return, s);
    }
  }
  var M0 = !1, An = null;
  function J4(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (M0 = !0);
  }
  var ga = null;
  function W4() {
    var e = ga;
    return ga = null, e;
  }
  var cn = 0;
  function Ul(e, t, n, a, r) {
    return cn = 0, I4(
      e.child,
      t,
      n,
      a,
      r
    );
  }
  function I4(e, t, n, a, r) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (a !== null) {
          var x = Zc(m);
          a.push(x), x.view && (s = !0);
        } else
          s || Zc(m).view && (s = !0);
        M0 = !0, W3(
          m,
          cn === 0 ? t : t + "_" + cn,
          n
        ), cn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || I4(
        e.child,
        t,
        n,
        a,
        r
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function ya(e, t) {
    for (; e !== null; )
      e.tag === 5 ? I3(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ya(
        e.child,
        t
      )), e = e.sibling;
  }
  function O0(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (O0(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = ja(t.default, t.share), t !== "none" && (Ul(
            e,
            n,
            t,
            null,
            !1
          ) || ya(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function dc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, r = Oa(a, n), s = ja(
        a.default,
        n.paired ? a.share : a.enter
      );
      s !== "none" ? Ul(e, r, s, null, !1) ? (O0(e), n.paired || t || Xl(e, a.onEnter)) : ya(e.child, !1) : O0(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        dc(e, t), e = e.sibling;
    else O0(e);
  }
  function mc(e) {
    if (An !== null && An.size !== 0) {
      var t = An;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var r = t.get(a);
                if (r !== void 0) {
                  var s = ja(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Ul(
                    e,
                    a,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, r.paired = s, s.paired = r, Xl(e, n.onShare)) : ya(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            mc(e);
          }
          e = e.sibling;
        }
    }
  }
  function hc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Oa(t, e.stateNode), a = An !== null ? An.get(n) : void 0, r = ja(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      r !== "none" && (Ul(e, n, r, null, !1) ? a !== void 0 ? (r = e.stateNode, a.paired = r, r.paired = a, An.delete(n), Xl(e, t.onShare)) : Xl(e, t.onExit) : ya(e.child, !1)), An !== null && mc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        hc(e), e = e.sibling;
    else
      An !== null && mc(e);
  }
  function P4(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Oa(t, e.stateNode);
        t = ja(t.default, t.update), e.flags &= -5, t !== "none" && Ul(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && P4(e);
      e = e.sibling;
    }
  }
  function pc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ya(e.child, !1));
          }
          pc(e);
        }
        e = e.sibling;
      }
  }
  function j0(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ya(e.child, !1), pc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        j0(e), e = e.sibling;
    else pc(e);
  }
  function $4(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ya(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && $4(e), e = e.sibling;
  }
  function gc(e, t, n, a, r, s, m) {
    for (var x = !1; t !== null; ) {
      if (t.tag === 5) {
        var C = t.stateNode;
        if (s !== null && cn < s.length) {
          var O = s[cn], N = Zc(C);
          (O.view || N.view) && (x = !0);
          var Y;
          if (Y = (e.flags & 4) === 0)
            if (N.clip) Y = !0;
            else {
              Y = O.rect;
              var R = N.rect;
              Y = Y.y !== R.y || Y.x !== R.x || Y.height !== R.height || Y.width !== R.width;
            }
          Y && (e.flags |= 4), N.abs ? N = !O.abs : (O = O.rect, N = N.rect, N = O.height !== N.height || O.width !== N.width), N && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && W3(
          C,
          cn === 0 ? n : n + "_" + cn,
          r
        ), x && (e.flags & 4) !== 0 || (ga === null && (ga = []), ga.push(
          C,
          cn === 0 ? a : a + "_" + cn,
          t.memoizedProps
        )), cn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : gc(
        e,
        t.child,
        n,
        a,
        r,
        s,
        m
      ) && (x = !0));
      t = t.sibling;
    }
    return x;
  }
  function e3(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, r = Oa(n, a), s = ja(n.default, n.update), m;
        m = e.memoizedState, e.memoizedState = null, a = e;
        var x = e.child;
        cn = 0, r = gc(
          a,
          x,
          r,
          r,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && r && Xl(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && e3(e);
      e = e.sibling;
    }
  }
  var Ut = !1, Ye = !1, va = !1, yc = !1, t3 = typeof WeakSet == "function" ? WeakSet : Set, Ht = null, _a = !1, Zr = !1, B0 = !1, vc = !1;
  function xh(e, t, n) {
    if (e = e.containerInfo, qc = ar, e = lf(e), ao(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var s = r.anchorOffset, m = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, m.nodeType;
            } catch {
              a = null;
              break e;
            }
            var x = 0, C = -1, O = -1, N = 0, Y = 0, R = e, L = null;
            t: for (; ; ) {
              for (var I; R !== a || s !== 0 && R.nodeType !== 3 || (C = x + s), R !== m || r !== 0 && R.nodeType !== 3 || (O = x + r), R.nodeType === 3 && (x += R.nodeValue.length), (I = R.firstChild) !== null; )
                L = R, R = I;
              for (; ; ) {
                if (R === e) break t;
                if (L === a && ++N === s && (C = x), L === m && ++Y === r && (O = x), (I = R.nextSibling) !== null) break;
                R = L, L = R.parentNode;
              }
              R = I;
            }
            a = C === -1 || O === -1 ? null : { start: C, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Vc = { focusedElem: e, selectionRange: a }, ar = !1, n = (n & 335544064) === n, Ht = t, t = n ? 9270 : 1024; Ht !== null; ) {
      if (e = Ht, n && (a = e.deletions, a !== null))
        for (s = 0; s < a.length; s++)
          n && hc(a[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && J4(e), L0(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && hc(a), L0(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && J4(e), L0(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Ht = a) : (n && P4(e), L0(n));
      }
    }
    An = null;
  }
  function L0(e) {
    for (; Ht !== null; ) {
      var t = Ht, n = e, a = t.alternate, r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && a !== null) {
            n = void 0, r = a.memoizedProps, a = a.memoizedState;
            var s = t.stateNode;
            try {
              var m = Wi(
                t.type,
                r
              );
              n = s.getSnapshotBeforeUpdate(
                m,
                a
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (x) {
              Xe(t, t.return, x);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              Ic(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ic(a);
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
          n && a !== null && (n = Oa(
            a.memoizedProps,
            a.stateNode
          ), r = t.memoizedProps, r = ja(r.default, r.update), r !== "none" && Ul(
            a,
            n,
            r,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(u(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Ht = a;
        break;
      }
      Ht = t.return;
    }
  }
  function n3(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        xa(e, n), a & 4 && Kr(5, n);
        break;
      case 1:
        if (xa(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Xe(n, n.return, m);
            }
          else {
            var r = Wi(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (m) {
              Xe(
                n,
                n.return,
                m
              );
            }
          }
        a & 64 && V4(n), a & 512 && pa(n, n.return);
        break;
      case 3:
        if (xa(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Bf(e, t);
          } catch (m) {
            Xe(n, n.return, m);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Z4(n);
      case 26:
      case 5:
        xa(e, n), t === null && a & 4 && sc(n), a & 512 && pa(n, n.return);
        break;
      case 12:
        xa(e, n);
        break;
      case 31:
        xa(e, n), a & 4 && r3(e, n);
        break;
      case 13:
        xa(e, n), a & 4 && u3(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = jh.bind(
          null,
          n
        ), m8(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Ut, !a) {
          var s = t !== null && t.memoizedState !== null || Ye;
          t = Ut, r = Ye, Ut = a, (Ye = s) && !r ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), la(
            e,
            n,
            a
          )) : xa(e, n), Ut = t, Ye = r;
        }
        break;
      case 30:
        xa(e, n), a & 512 && pa(n, n.return);
        break;
      case 7:
        a & 512 && pa(n, n.return);
      default:
        xa(e, n);
    }
  }
  function _c(e, t) {
    for (e = e.child; e !== null; )
      a3(e, t), e = e.sibling;
  }
  function a3(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var r = e.stateNode, s = e.memoizedProps.style, m = s != null && s.hasOwnProperty("display") ? s.display : null;
            r.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (C) {
          Xe(e, e.return, C);
        }
        xc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, He = !0;
        } catch (C) {
          Xe(e, e.return, C);
        }
        break;
      case 18:
        try {
          var x = e.stateNode;
          t ? J3(x, !0) : J3(e.stateNode, !1);
        } catch (C) {
          Xe(e, e.return, C);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && _c(e, t);
        break;
      default:
        _c(e, t);
    }
  }
  function xc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              a3(n, a);
              break e;
            case 22:
              n.memoizedState === null && xc(n, a);
              break e;
            default:
              xc(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function i3(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, i3(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Uu(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var ft = null, fn = !1;
  function aa(e, t, n) {
    for (n = n.child; n !== null; )
      l3(e, t, n), n = n.sibling;
  }
  function l3(e, t, n) {
    if (tn && typeof tn.onCommitFiberUnmount == "function")
      try {
        tn.onCommitFiberUnmount(Oi, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ye || Kt(n, t), aa(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ye && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ye || Kt(n, t), Xr(n);
        var a = ft, r = fn;
        gi(n.type) && (ft = n.stateNode, fn = !1), aa(
          e,
          t,
          n
        ), od(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), ft = a, fn = r;
        break;
      case 5:
        Ye || Kt(n, t), Xr(n);
      case 6:
        if (n.tag === 6 && Xr(n), a = ft, r = fn, ft = null, aa(
          e,
          t,
          n
        ), ft = a, fn = r, ft !== null)
          if (fn)
            try {
              (ft.nodeType === 9 ? ft.body : ft.nodeName === "HTML" ? ft.ownerDocument.body : ft).removeChild(n.stateNode), He = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
          else
            try {
              ft.removeChild(n.stateNode), He = !0;
            } catch (s) {
              Xe(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        ft !== null && (fn ? (e = ft, Z3(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), ir(e)) : Z3(ft, n.stateNode));
        break;
      case 4:
        a = ft, r = fn, ft = n.stateNode.containerInfo, fn = !0, aa(
          e,
          t,
          n
        ), ft = a, fn = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        oi(2, n, t), Ye || oi(4, n, t), aa(
          e,
          t,
          n
        );
        break;
      case 1:
        Ye || (Kt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && G4(
          n,
          t,
          a
        )), aa(
          e,
          t,
          n
        );
        break;
      case 21:
        aa(
          e,
          t,
          n
        );
        break;
      case 22:
        Ye = (a = Ye) || n.memoizedState !== null, aa(
          e,
          t,
          n
        ), Ye = a;
        break;
      case 30:
        Kt(n, t), aa(
          e,
          t,
          n
        );
        break;
      case 7:
        Ye || Kt(n, t), aa(
          e,
          t,
          n
        );
        break;
      default:
        aa(
          e,
          t,
          n
        );
    }
  }
  function r3(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ir(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
    }
  }
  function u3(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ir(e);
      } catch (n) {
        Xe(t, t.return, n);
      }
  }
  function bh(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new t3()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new t3()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function D0(e, t) {
    var n = bh(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var r = Bh.bind(null, e, a);
        a.then(r, r);
      }
    });
  }
  function rn(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var s = a[r], m = e, x = t, C = x;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (gi(C.type)) {
                ft = C.stateNode, fn = !1;
                break e;
              }
              break;
            case 5:
              ft = C.stateNode, fn = !1;
              break e;
            case 3:
            case 4:
              ft = C.stateNode.containerInfo, fn = !0;
              break e;
          }
          C = C.return;
        }
        if (ft === null) throw Error(u(160));
        l3(m, x, s), ft = null, fn = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        s3(t, e, n), t = t.sibling;
  }
  var ia = null;
  function s3(e, t, n) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var s = 0; s < a.length; s++) {
            var m = a[s];
            m.ref.impl = m.nextImpl;
          }
        rn(t, e, n), un(e), r & 4 && (oi(3, e, e.return), Kr(3, e), oi(5, e, e.return));
        break;
      case 1:
        rn(t, e, n), un(e), r & 512 && (Ye || a === null || Kt(a, a.return)), r & 64 && Ut && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (s = ia, rn(t, e, n), un(e), r & 512 && (Ye || a === null || Kt(a, a.return)), r & 4)
          if (r = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (Ut)
                  e.stateNode = G3(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, r = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        a = r.getElementsByTagName("title")[0], (!a || a[xr] || a[Yt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = r.createElement(t), r.head.insertBefore(
                          a,
                          r.querySelector("head > title")
                        )), Xt(a, t, n), a[Yt] = e, kt(a), t = a;
                        break e;
                      case "link":
                        if (s = pd(
                          "link",
                          "href",
                          r
                        ).get(t + (n.href || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = r.createElement(t), Xt(a, t, n), r.head.appendChild(a);
                        break;
                      case "meta":
                        if (s = pd(
                          "meta",
                          "content",
                          r
                        ).get(t + (n.content || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = r.createElement(t), Xt(a, t, n), r.head.appendChild(a);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    a[Yt] = e, kt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                Ut || i1(s, e.type, e.stateNode);
            else
              e.stateNode = hd(
                s,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = a.stateNode, t === null || Ye || t.parentNode.removeChild(t)) : r.count--, n === null ? Ut || i1(s, e.type, e.stateNode) : hd(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && oc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        rn(t, e, n), un(e), r & 512 && (Ye || a === null || Kt(a, a.return)), a !== null && r & 4 && oc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (s = va, va = !1, rn(t, e, n), va = s, un(e), r & 512 && (Ye || a === null || Kt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            bl(t, ""), He = !0;
          } catch (N) {
            Xe(e, e.return, N);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, oc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), r & 1024 && (yc = !0);
        break;
      case 6:
        if (rn(t, e, n), un(e), r & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, He = !0;
          } catch (N) {
            Xe(e, e.return, N);
          }
        }
        break;
      case 3:
        if (He = !1, W0 = null, s = ia, ia = au(t.containerInfo), rn(t, e, n), ia = s, un(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            ir(t.containerInfo);
          } catch (N) {
            Xe(e, e.return, N);
          }
        yc && (yc = !1, o3(e)), He = !1;
        break;
      case 4:
        r = va, va = Ut, a = E2(), s = ia, ia = au(
          e.stateNode.containerInfo
        ), rn(t, e, n), un(e), ia = s, He && Zr && (B0 = !0), He = a, va = r;
        break;
      case 12:
        rn(t, e, n), un(e);
        break;
      case 31:
        rn(t, e, n), un(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, D0(e, t)));
        break;
      case 13:
        rn(t, e, n), un(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (F0 = Le()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, D0(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = a !== null && a.memoizedState !== null;
        var x = Ut, C = Ye, O = va;
        Ut = x || s, va = O || s, Ye = C || m, rn(t, e, n), Ye = C, va = O, Ut = x, un(e), r & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || a === null || m || Ut || Ye || (t = m || Ye, n = Ut, a = Ye, Ut = s || Ut, Ye = t, ci(e, 2), Ut = n, Ye = a), !s && va || _c(e, s)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, D0(e, n))));
        break;
      case 19:
        rn(t, e, n), un(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, D0(e, t)));
        break;
      case 30:
        r & 512 && (Ye || a === null || Kt(a, a.return)), r = E2(), s = Zr, m = (n & 335544064) === n, x = e.memoizedProps, Zr = m && ja(
          x.default,
          x.update
        ) !== "none", rn(t, e, n), un(e), m && a !== null && He && (e.flags |= 4), Zr = s, He = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (Ye || a === null || Kt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        rn(t, e, n), un(e);
    }
  }
  function un(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (X4(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var r = e.return; r !== null; ) {
          if (uc(r)) {
            var s = r.stateNode;
            a === null ? a = [s] : a.push(s);
          }
          if (rc(r)) break;
          r = r.return;
        }
        var m = a;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var x = n.stateNode, C = cc(e);
            R0(
              e,
              C,
              x,
              m
            );
            break;
          case 5:
            var O = n.stateNode;
            n.flags & 32 && (bl(O, ""), n.flags &= -33);
            var N = cc(e);
            R0(
              e,
              N,
              O,
              m
            );
            break;
          case 3:
          case 4:
            var Y = n.stateNode.containerInfo, R = cc(e);
            fc(
              e,
              R,
              Y,
              m
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (L) {
        Xe(e, e.return, L);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function o3(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        o3(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ar = !0, t.reset(), ar = !1), e = e.sibling;
      }
  }
  function Hl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        c3(t, e), t = t.sibling;
    else e3(t);
  }
  function c3(e, t) {
    var n = e.alternate;
    if (n === null) dc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (vc = _a = !1, W4(), Hl(t, e), !_a && !B0) {
            if (e = ga, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var r = e[a + 1];
                I3(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + r + ")"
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
            )), vc = !0;
          }
          ga = null;
          break;
        case 5:
          Hl(t, e);
          break;
        case 4:
          a = _a, _a = !1, Hl(t, e), _a && (B0 = !0), _a = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? dc(e, !1) : Hl(t, e));
          break;
        case 30:
          a = _a, r = W4(), _a = !1, Hl(t, e), _a && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = Oa(s, m), m = Oa(n.memoizedProps, m);
          var x = ja(s.default, s.update);
          x === "none" ? t = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, cn = 0, t = gc(
            e,
            n,
            t,
            m,
            x,
            s,
            !0
          ), cn !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Xl(
            e,
            e.memoizedProps.onUpdate
          ), ga = r) : r !== null && (r.push.apply(r, ga), ga = r), _a = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Hl(t, e);
      }
  }
  function xa(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        n3(e, t.alternate, t), t = t.sibling;
  }
  function ci(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          oi(4, n, n.return), ci(
            n,
            a
          );
          break;
        case 1:
          Kt(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && G4(
            n,
            n.return,
            r
          ), ci(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && od(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Kt(n, n.return), n.tag !== 5 && n.tag !== 27 || Xr(n), ci(
            n,
            a
          );
          break;
        case 6:
          Xr(n);
          break;
        case 26:
          Kt(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || Ye || r.parentNode.removeChild(r), ci(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ci(
            n,
            a
          );
          break;
        case 30:
          Kt(n, n.return), ci(
            n,
            a
          );
          break;
        case 7:
          Kt(n, n.return);
        default:
          ci(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function la(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, r = e, s = t, m = s.flags, x = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          la(
            r,
            s,
            n
          ), Kr(4, s);
          break;
        case 1:
          if (la(
            r,
            s,
            n
          ), a = s, r = a.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (N) {
              Xe(a, a.return, N);
            }
          if (a = s, r = a.updateQueue, r !== null) {
            var C = a.stateNode;
            try {
              var O = r.shared.hiddenCallbacks;
              if (O !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < O.length; r++)
                  jf(O[r], C);
            } catch (N) {
              Xe(a, a.return, N);
            }
          }
          x && m & 64 && V4(s), pa(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && Z4(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || K4(s), la(
            r,
            s,
            n
          ), x && a === null && m & 4 && sc(s), pa(s, s.return);
          break;
        case 6:
          K4(s);
          break;
        case 26:
          C = s.stateNode, s.memoizedState !== null || C === null || Ut || i1(
            au(C.ownerDocument),
            s.type,
            C
          ), la(
            r,
            s,
            n
          ), x && a === null && m & 4 && sc(s), pa(s, s.return);
          break;
        case 12:
          la(
            r,
            s,
            n
          );
          break;
        case 31:
          la(
            r,
            s,
            n
          ), x && m & 4 && r3(r, s);
          break;
        case 13:
          la(
            r,
            s,
            n
          ), x && m & 4 && u3(r, s);
          break;
        case 22:
          s.memoizedState === null && la(
            r,
            s,
            n
          ), pa(s, s.return);
          break;
        case 30:
          la(
            r,
            s,
            n
          ), pa(s, s.return);
          break;
        case 7:
          pa(s, s.return);
        default:
          la(
            r,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function bc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Br(n));
  }
  function Sc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Br(e));
  }
  function Jn(e, t, n, a) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        f3(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else r && $4(t);
  }
  function f3(e, t, n, a) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && j0(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Jn(
          e,
          t,
          n,
          a
        ), s & 2048 && Kr(9, t);
        break;
      case 1:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Jn(
          e,
          t,
          n,
          a
        ), r && vc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Br(s)));
        break;
      case 12:
        if (s & 2048) {
          Jn(
            e,
            t,
            n,
            a
          ), s = t.stateNode;
          try {
            var m = t.memoizedProps, x = m.id, C = m.onPostCommit;
            typeof C == "function" && C(
              x,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Xe(t, t.return, O);
          }
        } else
          Jn(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Jn(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, x = t.alternate, t.memoizedState !== null ? (r && x !== null && x.memoizedState === null && j0(x), m._visibility & 2 ? Jn(
          e,
          t,
          n,
          a
        ) : Jr(
          e,
          t
        )) : (r && x !== null && x.memoizedState !== null && j0(t), m._visibility & 2 ? Jn(
          e,
          t,
          n,
          a
        ) : (m._visibility |= 2, Ql(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && bc(x, t);
        break;
      case 24:
        Jn(
          e,
          t,
          n,
          a
        ), s & 2048 && Sc(t.alternate, t);
        break;
      case 30:
        r && (s = t.alternate, s !== null && (ya(s.child, !0), ya(t.child, !0))), Jn(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Jn(
          e,
          t,
          n,
          a
        );
    }
  }
  function Ql(e, t, n, a, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, m = t, x = n, C = a, O = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Ql(
            s,
            m,
            x,
            C,
            r
          ), Kr(8, m);
          break;
        case 23:
          break;
        case 22:
          var N = m.stateNode;
          m.memoizedState !== null ? N._visibility & 2 ? Ql(
            s,
            m,
            x,
            C,
            r
          ) : Jr(
            s,
            m
          ) : (N._visibility |= 2, Ql(
            s,
            m,
            x,
            C,
            r
          )), r && O & 2048 && bc(
            m.alternate,
            m
          );
          break;
        case 24:
          Ql(
            s,
            m,
            x,
            C,
            r
          ), r && O & 2048 && Sc(m.alternate, m);
          break;
        default:
          Ql(
            s,
            m,
            x,
            C,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Jr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, r = a.flags;
        switch (a.tag) {
          case 22:
            Jr(n, a), r & 2048 && bc(
              a.alternate,
              a
            );
            break;
          case 24:
            Jr(n, a), r & 2048 && Sc(a.alternate, a);
            break;
          default:
            Jr(n, a);
        }
        t = t.sibling;
      }
  }
  var Ii = 8192;
  function Pi(e, t, n) {
    if (e.subtreeFlags & Ii)
      for (e = e.child; e !== null; )
        d3(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function d3(e, t, n) {
    switch (e.tag) {
      case 26:
        Pi(
          e,
          t,
          n
        ), e.flags & Ii && (e.memoizedState !== null ? A8(
          n,
          ia,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && _d(n, e)));
        break;
      case 5:
        Pi(
          e,
          t,
          n
        ), e.flags & Ii && (e = e.stateNode, (t & 335544128) === t && _d(n, e));
        break;
      case 3:
      case 4:
        var a = ia;
        ia = au(e.stateNode.containerInfo), Pi(
          e,
          t,
          n
        ), ia = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Ii, Ii = 16777216, Pi(
          e,
          t,
          n
        ), Ii = a) : Pi(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Ii) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var r = e.stateNode;
          r.paired = null, An === null && (An = /* @__PURE__ */ new Map()), An.set(a, r);
        }
        Pi(
          e,
          t,
          n
        );
        break;
      default:
        Pi(
          e,
          t,
          n
        );
    }
  }
  function m3(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Wr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Ht = a, p3(
            a,
            e
          );
        }
      m3(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        h3(e), e = e.sibling;
  }
  function h3(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Wr(e), e.flags & 2048 && oi(9, e, e.return);
        break;
      case 3:
        Wr(e);
        break;
      case 12:
        Wr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, N0(e)) : Wr(e);
        break;
      default:
        Wr(e);
    }
  }
  function N0(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Ht = a, p3(
            a,
            e
          );
        }
      m3(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          oi(8, t, t.return), N0(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, N0(t));
          break;
        default:
          N0(t);
      }
      e = e.sibling;
    }
  }
  function p3(e, t) {
    for (; Ht !== null; ) {
      var n = Ht;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          oi(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Br(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Ht = a;
      else
        e: for (n = e; Ht !== null; ) {
          a = Ht;
          var r = a.sibling, s = a.return;
          if (i3(a), a === n) {
            Ht = null;
            break e;
          }
          if (r !== null) {
            r.return = s, Ht = r;
            break e;
          }
          Ht = s;
        }
    }
  }
  var Sh = {
    getCacheForType: function(e) {
      var t = qt(Mt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return qt(Mt).controller.signal;
    }
  }, Ch = typeof WeakMap == "function" ? WeakMap : Map, Qe = 0, at = null, Me = null, je = 0, Ke = 0, En = null, fi = !1, Yl = !1, Cc = !1, Qa = 0, St = 0, di = 0, $i = 0, k0 = 0, Rn = 0, ql = 0, Ir = null, dn = null, Tc = !1, F0 = 0, g3 = 0, U0 = 1 / 0, H0 = null, mi = null, gt = 0, ra = null, el = null, ba = 0, wc = 0, zc = null, y3 = null, Vl = null, Gl = null, Kl = null, Pr = 0, Q0 = null;
  function Mn() {
    return (Qe & 2) !== 0 && je !== 0 ? je & -je : $.T !== null ? Nc() : _2();
  }
  function v3() {
    if (Rn === 0)
      if ((je & 536870912) === 0 || Ee) {
        var e = ji;
        ji <<= 1, (ji & 3932160) === 0 && (ji = 262144), Rn = e;
      } else Rn = 536870912;
    return e = Vt.current, e !== null && (e.flags |= 32), Rn;
  }
  function Xl(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = P3(
        Oa(e.memoizedProps, n)
      )), Gl === null && (Gl = []), Gl.push(t.bind(null, a));
    }
  }
  function mn(e, t, n) {
    (e === at && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null) && (Zl(e, 0), hi(
      e,
      je,
      Rn,
      !1
    )), _r(e, n), ((Qe & 2) === 0 || e !== at) && (e === at && ((Qe & 2) === 0 && ($i |= n), St === 4 && hi(
      e,
      je,
      Rn,
      !1
    )), Sa(e));
  }
  function _3(e, t, n) {
    if ((Qe & 6) !== 0) throw Error(u(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || vr(e, t), r = a ? zh(e, t) : Ec(e, t, !0), s = a;
    do {
      if (r === 0) {
        Yl && !a && hi(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Th(n)) {
          r = Ec(e, t, !1), s = !1;
          continue;
        }
        if (r === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var x = e;
              r = Ir;
              var C = x.current.memoizedState.isDehydrated;
              if (C && (Zl(x, m).flags |= 256), m = Ec(
                x,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Cc && !C) {
                  x.errorRecoveryDisabledLanes |= s, $i |= s, r = 4;
                  break e;
                }
                s = dn, dn = r, s !== null && (dn === null ? dn = s : dn.push.apply(
                  dn,
                  s
                ));
              }
              r = m;
            }
            if (s = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          Zl(e, 0), hi(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, s = r, s) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              hi(
                a,
                t,
                Rn,
                !fi
              );
              break e;
            case 2:
              dn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (r = F0 + 300 - Le(), 10 < r)) {
            if (hi(
              a,
              t,
              Rn,
              !fi
            ), ku(a, 0, !0) !== 0) break e;
            ba = t, a.timeoutHandle = Xc(
              x3.bind(
                null,
                a,
                n,
                dn,
                H0,
                Tc,
                t,
                Rn,
                $i,
                ql,
                fi,
                s,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          x3(
            a,
            n,
            dn,
            H0,
            Tc,
            t,
            Rn,
            $i,
            ql,
            fi,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sa(e);
  }
  function x3(e, t, n, a, r, s, m, x, C, O, N, Y, R, L) {
    e.timeoutHandle = -1;
    var I = t.subtreeFlags, le = (s & 335544064) === s;
    if (Y = null, (le || I & 8192 || (I & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: da
    }, An = null, d3(
      t,
      s,
      Y
    ), le && (I = Y, le = e.containerInfo, le = (le.nodeType === 9 ? le : le.ownerDocument).__reactViewTransition, le != null && (I.count++, I.waitingForViewTransition = !0, I = ru.bind(I), le.finished.then(I, I))), I = (s & 62914560) === s ? F0 - Le() : (s & 4194048) === s ? g3 - Le() : 0, I = E8(
      Y,
      I
    ), I !== null)) {
      ba = s, e.cancelPendingCommit = I(
        E3.bind(
          null,
          e,
          t,
          s,
          n,
          a,
          r,
          m,
          x,
          C,
          O,
          N,
          Y,
          null,
          R,
          L
        )
      ), hi(e, s, m, !O);
      return;
    }
    E3(
      e,
      t,
      s,
      n,
      a,
      r,
      m,
      x,
      C,
      O,
      N,
      Y
    );
  }
  function Th(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var r = n[a], s = r.getSnapshot;
          r = r.value;
          try {
            if (!wn(s(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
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
  function hi(e, t, n, a) {
    t = h2(e, t), t &= ~k0, t &= ~$i, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var s = 31 - nn(r), m = 1 << s;
      a[s] = -1, r &= ~m;
    }
    n !== 0 && g2(e, n, t);
  }
  function Y0() {
    return (Qe & 6) === 0 ? ($r(0), !1) : !0;
  }
  function Ac() {
    if (Me !== null) {
      if (Ke === 0)
        var e = Me.return;
      else
        e = Me, Da = Qi = null, Do(e), Ll = null, Nr = 0, e = Me;
      for (; e !== null; )
        q4(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function Zl(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, Zh(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), ba = 0, Ac(), at = e, Me = n = Ba(e.current, null), je = t, Ke = 0, En = null, fi = !1, Yl = vr(e, t), Cc = !1, ql = Rn = k0 = $i = di = St = 0, dn = Ir = null, Tc = !1, Qa = h2(e, t), Wu(), n;
  }
  function b3(e, t) {
    we = null, $.H = b0, t === Bl || t === u0 ? (t = Ef(), Ke = 3) : t === So ? (t = Ef(), Ke = 4) : Ke = t === Wo ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, En = t, Me === null && (St = 1, S0(
      e,
      Gn(t, e.current)
    ));
  }
  function S3() {
    var e = Vt.current;
    return e === null ? !0 : (je & 4194048) === je ? Pt === null : (je & 62914560) === je || (je & 536870912) !== 0 ? e === Pt : !1;
  }
  function C3() {
    var e = $.H;
    return $.H = b0, e === null ? b0 : e;
  }
  function T3() {
    var e = $.A;
    return $.A = Sh, e;
  }
  function q0() {
    St = 4, fi || (je & 4194048) !== je && Vt.current !== null || (Yl = !0), (di & 134217727) === 0 && ($i & 134217727) === 0 || at === null || hi(
      at,
      je,
      Rn,
      !1
    );
  }
  function Ec(e, t, n) {
    var a = Qe;
    Qe |= 2;
    var r = C3(), s = T3();
    (at !== e || je !== t) && (H0 = null, Zl(e, t)), t = !1;
    var m = St;
    e: do
      try {
        if (Ke !== 0 && Me !== null) {
          var x = Me, C = En;
          switch (Ke) {
            case 8:
              Ac(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Vt.current === null && (t = !0);
              var O = Ke;
              if (Ke = 0, En = null, Jl(e, x, C, O), n && Yl) {
                m = 0;
                break e;
              }
              break;
            default:
              O = Ke, Ke = 0, En = null, Jl(e, x, C, O);
          }
        }
        wh(), m = St;
        break;
      } catch (N) {
        b3(e, N);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Da = Qi = null, Qe = a, $.H = r, $.A = s, Me === null && (at = null, je = 0, Wu()), m;
  }
  function wh() {
    for (; Me !== null; ) w3(Me);
  }
  function zh(e, t) {
    var n = Qe;
    Qe |= 2;
    var a = C3(), r = T3();
    at !== e || je !== t ? (H0 = null, U0 = Le() + 500, Zl(e, t)) : Yl = vr(
      e,
      t
    );
    e: do
      try {
        if (Ke !== 0 && Me !== null) {
          t = Me;
          var s = En;
          t: switch (Ke) {
            case 1:
              Ke = 0, En = null, Jl(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (zf(s)) {
                Ke = 0, En = null, z3(t);
                break;
              }
              t = function() {
                Ke !== 2 && Ke !== 9 || at !== e || (Ke = 7), Sa(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ke = 7;
              break e;
            case 4:
              Ke = 5;
              break e;
            case 7:
              zf(s) ? (Ke = 0, En = null, z3(t)) : (Ke = 0, En = null, Jl(e, t, s, 7));
              break;
            case 5:
              var m = null;
              switch (Me.tag) {
                case 26:
                  m = Me.memoizedState;
                case 5:
                case 27:
                  var x = Me;
                  if (m ? yd(m) : x.stateNode.complete) {
                    Ke = 0, En = null;
                    var C = x.sibling;
                    if (C !== null) Me = C;
                    else {
                      var O = x.return;
                      O !== null ? (Me = O, V0(O)) : Me = null;
                    }
                    break t;
                  }
              }
              Ke = 0, En = null, Jl(e, t, s, 5);
              break;
            case 6:
              Ke = 0, En = null, Jl(e, t, s, 6);
              break;
            case 8:
              Ac(), St = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        Ah();
        break;
      } catch (N) {
        b3(e, N);
      }
    while (!0);
    return Da = Qi = null, $.H = a, $.A = r, Qe = n, Me !== null ? 0 : (at = null, je = 0, Wu(), St);
  }
  function Ah() {
    for (; Me !== null && !st(); )
      w3(Me);
  }
  function w3(e) {
    var t = Q4(e.alternate, e, Qa);
    e.memoizedProps = e.pendingProps, t === null ? V0(e) : Me = t;
  }
  function z3(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = L4(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          je
        );
        break;
      case 11:
        t = L4(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          je
        );
        break;
      case 5:
        Do(t);
        var a = t;
        a === Ft && (Ee ? (n0(a), a.tag === 5 && a.stateNode != null && (rt = a.stateNode)) : (n0(a), Ee = !0));
      default:
        q4(n, t), t = Me = pf(t, Qa), t = Q4(n, t, Qa);
    }
    e.memoizedProps = e.pendingProps, t === null ? V0(e) : Me = t;
  }
  function Jl(e, t, n, a) {
    Da = Qi = null, Do(t), Ll = null, Nr = 0;
    var r = t.return;
    try {
      if (hh(
        e,
        r,
        t,
        n,
        je
      )) {
        St = 1, S0(
          e,
          Gn(n, e.current)
        ), Me = null;
        return;
      }
    } catch (s) {
      if (r !== null) throw Me = r, s;
      St = 1, S0(
        e,
        Gn(n, e.current)
      ), Me = null;
      return;
    }
    t.flags & 32768 ? (Ee || a === 1 ? e = !0 : Yl || (je & 536870912) !== 0 ? e = !1 : (fi = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Vt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), A3(t, e)) : V0(t);
  }
  function V0(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        A3(
          t,
          fi
        );
        return;
      }
      e = t.return;
      var n = vh(
        t.alternate,
        t,
        Qa
      );
      if (n !== null) {
        Me = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    St === 0 && (St = 5);
  }
  function A3(e, t) {
    do {
      var n = _h(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, Me = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        Me = e;
        return;
      }
      Me = e = n;
    } while (e !== null);
    St = 6, Me = null;
  }
  function E3(e, t, n, a, r, s, m, x, C, O, N, Y) {
    e.cancelPendingCommit = null;
    do
      G0();
    while (gt !== 0);
    if ((Qe & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === at && (Me = at = null, je = 0), el = t, ra = e, ba = n, zc = r, y3 = a, Eh(
        e,
        t,
        n,
        m,
        x,
        C,
        Y
      );
    }
  }
  function Eh(e, t, n, a, r, s, m) {
    var x = t.lanes | t.childLanes;
    if (wc = x, x |= so, em(
      e,
      n,
      x,
      a,
      r,
      s
    ), Gl = null, (n & 335544064) === n ? (Kl = nh(e), a = 10262) : (Kl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Lh(Ge, function() {
      return jc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), M0 = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = $.T, $.T = null, r = ne.p, ne.p = 2, s = Qe, Qe |= 4;
      try {
        xh(e, t, n);
      } finally {
        Qe = s, ne.p = r, $.T = a;
      }
    }
    gt = 1, M0 ? Vl = e8(
      m,
      e.containerInfo,
      Kl,
      Rc,
      Mc,
      Mh,
      Oc,
      jc,
      Rh
    ) : (Rc(), Mc(), Oc());
  }
  function Rh(e) {
    if (gt !== 0) {
      var t = ra.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Mh() {
    gt === 3 && (gt = 0, c3(el, ra), gt = 4);
  }
  function Rc() {
    if (gt === 1) {
      gt = 0;
      var e = ra, t = el, n = ba, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = $.T, $.T = null;
        var r = ne.p;
        ne.p = 2;
        var s = Qe;
        Qe |= 4;
        try {
          Zr = B0 = !1, s3(t, e, n), n = Vc;
          var m = lf(e.containerInfo), x = n.focusedElem, C = n.selectionRange;
          if (m !== x && x && x.ownerDocument && af(
            x.ownerDocument.documentElement,
            x
          )) {
            if (C !== null && ao(x)) {
              var O = C.start, N = C.end;
              if (N === void 0 && (N = O), "selectionStart" in x)
                x.selectionStart = O, x.selectionEnd = Math.min(
                  N,
                  x.value.length
                );
              else {
                var Y = x.ownerDocument || document, R = Y && Y.defaultView || window;
                if (R.getSelection) {
                  var L = R.getSelection(), I = x.textContent.length, le = Math.min(C.start, I), ze = C.end === void 0 ? le : Math.min(C.end, I);
                  !L.extend && le > ze && (m = ze, ze = le, le = m);
                  var M = nf(
                    x,
                    le
                  ), z = nf(
                    x,
                    ze
                  );
                  if (M && z && (L.rangeCount !== 1 || L.anchorNode !== M.node || L.anchorOffset !== M.offset || L.focusNode !== z.node || L.focusOffset !== z.offset)) {
                    var j = Y.createRange();
                    j.setStart(M.node, M.offset), L.removeAllRanges(), le > ze ? (L.addRange(j), L.extend(z.node, z.offset)) : (j.setEnd(z.node, z.offset), L.addRange(j));
                  }
                }
              }
            }
            for (Y = [], L = x; L = L.parentNode; )
              L.nodeType === 1 && Y.push({
                element: L,
                left: L.scrollLeft,
                top: L.scrollTop
              });
            for (typeof x.focus == "function" && x.focus(), x = 0; x < Y.length; x++) {
              var Q = Y[x];
              Q.element.scrollLeft = Q.left, Q.element.scrollTop = Q.top;
            }
          }
          ar = !!qc, Vc = qc = null;
        } finally {
          Qe = s, ne.p = r, $.T = a;
        }
      }
      e.current = t, gt = 2;
    }
  }
  function Mc() {
    if (gt === 2) {
      gt = 0;
      var e = ra, t = el, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = $.T, $.T = null;
        var a = ne.p;
        ne.p = 2;
        var r = Qe;
        Qe |= 4;
        try {
          n3(e, t.alternate, t);
        } finally {
          Qe = r, ne.p = a, $.T = n;
        }
      }
      gt = 3;
    }
  }
  function Oc() {
    if (gt === 4 || gt === 3) {
      gt = 0;
      var e = Vl;
      Vl = null, Ve();
      var t = ra, n = el, a = ba, r = y3, s = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? gt = 5 : (gt = 0, el = ra = null, R3(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (mi = null), Us(a), n = n.stateNode, tn && typeof tn.onCommitFiberRoot == "function")
        try {
          tn.onCommitFiberRoot(
            Oi,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = $.T, s = ne.p, ne.p = 2, $.T = null;
        try {
          for (var m = t.onRecoverableError, x = 0; x < r.length; x++) {
            var C = r[x];
            m(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          $.T = n, ne.p = s;
        }
      }
      if (r = Gl, m = Kl, Kl = null, r !== null && (Gl = null, m === null && (m = []), e !== null))
        for (C = 0; C < r.length; C++)
          n = (0, r[C])(
            m
          ), n !== void 0 && e.finished.finally(n);
      (ba & 3) !== 0 && G0(), Sa(t), s = t.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? t === Q0 ? Pr++ : (Pr = 0, Q0 = t) : (Pr = 0, Q0 = null), $r(0);
    }
  }
  function R3(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Br(t)));
  }
  function G0() {
    return Vl !== null && (Vl.skipTransition(), Vl = null), Rc(), Mc(), Oc(), jc();
  }
  function jc() {
    if (gt !== 5) return !1;
    var e = ra, t = wc;
    wc = 0;
    var n = Us(ba), a = $.T, r = ne.p;
    try {
      ne.p = 32 > n ? 32 : n, $.T = null, n = zc, zc = null;
      var s = ra, m = ba;
      if (gt = 0, el = ra = null, ba = 0, (Qe & 6) !== 0) throw Error(u(331));
      var x = Qe;
      if (Qe |= 4, h3(s.current), f3(
        s,
        s.current,
        m,
        n
      ), Qe = x, $r(0, !1), tn && typeof tn.onPostCommitFiberRoot == "function")
        try {
          tn.onPostCommitFiberRoot(Oi, s);
        } catch {
        }
      return !0;
    } finally {
      ne.p = r, $.T = a, R3(e, t);
    }
  }
  function M3(e, t, n) {
    t = Gn(n, t), t = Jo(e.stateNode, t, 2), e = li(e, t, 2), e !== null && (_r(e, 2), Sa(e));
  }
  function Xe(e, t, n) {
    if (e.tag === 3)
      M3(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          M3(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (mi === null || !mi.has(a))) {
            e = Gn(n, e), n = z4(2), a = li(t, n, 2), a !== null && (A4(
              n,
              a,
              t,
              e
            ), _r(a, 2), Sa(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Bc(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Ch();
      var r = /* @__PURE__ */ new Set();
      a.set(t, r);
    } else
      r = a.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), a.set(t, r));
    r.has(n) || (Cc = !0, r.add(n), e = Oh.bind(null, e, t, n), t.then(e, e));
  }
  function Oh(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, at === e && (je & n) === n && ((St === 4 || St === 3 && (je & 62914560) === je && 300 > Le() - F0) && (Qe & 2) === 0 ? Zl(e, 0) : k0 |= n, ql === je && (ql = 0)), Sa(e);
  }
  function O3(e, t) {
    t === 0 && (t = p2()), e = Fi(e, t), e !== null && (_r(e, t), Sa(e));
  }
  function jh(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), O3(e, n);
  }
  function Bh(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    a !== null && a.delete(t), O3(e, n);
  }
  function Lh(e, t) {
    return qe(e, t);
  }
  var Wl = null, Il = null, Lc = !1, K0 = !1, Dc = !1, pi = 0;
  function Sa(e) {
    e !== Il && e.next === null && (Il === null ? Wl = Il = e : Il = Il.next = e), K0 = !0, Lc || (Lc = !0, Nh());
  }
  function $r(e, t) {
    if (!Dc && K0) {
      Dc = !0;
      do
        for (var n = !1, a = Wl; a !== null; ) {
          if (e !== 0) {
            var r = a.pendingLanes;
            if (r === 0) var s = 0;
            else {
              var m = a.suspendedLanes, x = a.pingedLanes;
              s = (1 << 31 - nn(42 | e) + 1) - 1, s &= r & ~(m & ~x), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, D3(a, s));
          } else
            s = je, s = ku(
              a,
              a === at ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || vr(a, s) || (n = !0, D3(a, s));
          a = a.next;
        }
      while (n);
      Dc = !1;
    }
  }
  function Dh() {
    j3();
  }
  function j3() {
    K0 = Lc = !1;
    var e = 0;
    pi !== 0 && Xh() && (e = pi);
    for (var t = Le(), n = null, a = Wl; a !== null; ) {
      var r = a.next, s = B3(a, t);
      s === 0 ? (a.next = null, n === null ? Wl = r : n.next = r, r === null && (Il = n)) : (n = a, (e !== 0 || (s & 3) !== 0) && (K0 = !0)), a = r;
    }
    gt !== 0 && gt !== 5 || $r(e), pi !== 0 && (pi = 0);
  }
  function B3(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, r = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - nn(s), x = 1 << m, C = r[m];
      C === -1 ? ((x & n) === 0 || (x & a) !== 0) && (r[m] = $6(x, t)) : C <= t && (e.expiredLanes |= x), s &= ~x;
    }
    if (t = at, n = je, n = ku(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Ke === 2 || Ke === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && pt(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || vr(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && pt(a), Us(n)) {
        case 2:
        case 8:
          n = Re;
          break;
        case 32:
          n = Ge;
          break;
        case 268435456:
          n = Yn;
          break;
        default:
          n = Ge;
      }
      return a = L3.bind(null, e), n = qe(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && pt(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function L3(e, t) {
    if (gt !== 0 && gt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (G0() && e.callbackNode !== n)
      return null;
    var a = je;
    return a = ku(
      e,
      e === at ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (_3(e, a, t), B3(e, Le()), e.callbackNode != null && e.callbackNode === n ? L3.bind(null, e) : null);
  }
  function D3(e, t) {
    if (G0()) return null;
    _3(e, t, !0);
  }
  function Nh() {
    Jh(function() {
      (Qe & 6) !== 0 ? qe(
        oe,
        Dh
      ) : j3();
    });
  }
  function Nc() {
    if (pi === 0) {
      var e = Vi;
      e === 0 && (e = Ja, Ja <<= 1, (Ja & 261888) === 0 && (Ja = 256)), pi = e;
    }
    return pi;
  }
  function N3(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Yu(e);
  }
  function kh(e, t, n, a, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var s = N3(
        (r[sn] || null).action
      ), m = a.submitter;
      m && (t = (t = m[sn] || null) ? N3(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var x = new Ku(
        "action",
        "action",
        null,
        a,
        r
      );
      e.push({
        event: x,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (pi !== 0) {
                  var C = new FormData(r, m);
                  Vo(
                    n,
                    {
                      pending: !0,
                      data: C,
                      method: r.method,
                      action: s
                    },
                    null,
                    C
                  );
                }
              } else
                typeof s == "function" && (x.preventDefault(), C = new FormData(r, m), Vo(
                  n,
                  {
                    pending: !0,
                    data: C,
                    method: r.method,
                    action: s
                  },
                  s,
                  C
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var kc = 0; kc < uo.length; kc++) {
    var Fc = uo[kc], Fh = Fc.toLowerCase(), Uh = Fc[0].toUpperCase() + Fc.slice(1);
    na(
      Fh,
      "on" + Uh
    );
  }
  na(sf, "onAnimationEnd"), na(of, "onAnimationIteration"), na(cf, "onAnimationStart"), na("dblclick", "onDoubleClick"), na("focusin", "onFocus"), na("focusout", "onBlur"), na(Zm, "onTransitionRun"), na(Jm, "onTransitionStart"), na(Wm, "onTransitionCancel"), na(ff, "onTransitionEnd"), _l("onMouseEnter", ["mouseout", "mouseover"]), _l("onMouseLeave", ["mouseout", "mouseover"]), _l("onPointerEnter", ["pointerout", "pointerover"]), _l("onPointerLeave", ["pointerout", "pointerover"]), Di(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Di(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Di("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Di(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Di(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var eu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Hh = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eu)
  );
  function k3(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], r = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var m = a.length - 1; 0 <= m; m--) {
            var x = a[m], C = x.instance, O = x.currentTarget;
            if (x = x.listener, C !== s && r.isPropagationStopped())
              break e;
            s = x, r.currentTarget = O;
            try {
              s(r);
            } catch (N) {
              Ju(N);
            }
            r.currentTarget = null, s = C;
          }
        else
          for (m = 0; m < a.length; m++) {
            if (x = a[m], C = x.instance, O = x.currentTarget, x = x.listener, C !== s && r.isPropagationStopped())
              break e;
            s = x, r.currentTarget = O;
            try {
              s(r);
            } catch (N) {
              Ju(N);
            }
            r.currentTarget = null, s = C;
          }
      }
    }
  }
  function Oe(e, t) {
    var n = t[b2];
    n === void 0 && (n = t[b2] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (F3(t, e, 2, !1), n.add(a));
  }
  function Uc(e, t, n) {
    var a = 0;
    t && (a |= 4), F3(
      n,
      e,
      a,
      t
    );
  }
  var X0 = "_reactListening" + Math.random().toString(36).slice(2);
  function Hc(e) {
    if (!e[X0]) {
      e[X0] = !0, T2.forEach(function(n) {
        n !== "selectionchange" && (Hh.has(n) || Uc(n, !1, e), Uc(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[X0] || (t[X0] = !0, Uc("selectionchange", !1, t));
    }
  }
  function F3(e, t, n, a) {
    switch (Ad(t)) {
      case 2:
        var r = j8;
        break;
      case 8:
        r = B8;
        break;
      default:
        r = r1;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !Xs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), a ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function Qc(e, t, n, a, r) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var m = a.tag;
        if (m === 3 || m === 4) {
          var x = a.stateNode.containerInfo;
          if (x === r) break;
          if (m === 4)
            for (m = a.return; m !== null; ) {
              var C = m.tag;
              if ((C === 3 || C === 4) && m.stateNode.containerInfo === r)
                return;
              m = m.return;
            }
          for (; x !== null; ) {
            if (m = Li(x), m === null) return;
            if (C = m.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              a = s = m;
              continue e;
            }
            x = x.parentNode;
          }
        }
        a = a.return;
      }
    k2(function() {
      var O = s, N = Gs(n), Y = [];
      e: {
        var R = df.get(e);
        if (R !== void 0) {
          var L = Ku, I = e;
          switch (e) {
            case "keypress":
              if (Vu(n) === 0) break e;
            case "keydown":
            case "keyup":
              L = Tm;
              break;
            case "focusin":
              I = "focus", L = Is;
              break;
            case "focusout":
              I = "blur", L = Is;
              break;
            case "beforeblur":
            case "afterblur":
              L = Is;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              L = H2;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              L = dm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              L = Rm;
              break;
            case sf:
            case of:
            case cf:
              L = pm;
              break;
            case ff:
              L = Om;
              break;
            case "scroll":
            case "scrollend":
              L = cm;
              break;
            case "wheel":
              L = Bm;
              break;
            case "copy":
            case "cut":
            case "paste":
              L = ym;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              L = Y2;
              break;
            case "submit":
              L = Am;
              break;
            case "toggle":
            case "beforetoggle":
              L = Dm;
          }
          var le = (t & 4) !== 0, ze = !le && (e === "scroll" || e === "scrollend"), M = le ? R !== null ? R + "Capture" : null : R;
          le = [];
          for (var z = O, j; z !== null; ) {
            var Q = z;
            if (j = Q.stateNode, Q = Q.tag, Q !== 5 && Q !== 26 && Q !== 27 || j === null || M === null || (Q = Sr(z, M), Q != null && le.push(
              tu(z, Q, j)
            )), ze) break;
            z = z.return;
          }
          0 < le.length && (R = new L(
            R,
            I,
            null,
            n,
            N
          ), Y.push({ event: R, listeners: le }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (L = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", L && n !== Vs && (I = n.relatedTarget || n.fromElement) && (Li(I) || I[gl]))
            break e;
          (R || L) && (I = N.window === N ? N : (L = N.ownerDocument) ? L.defaultView || L.parentWindow : window, R ? (L = n.relatedTarget || n.toElement, R = O, L = L ? Li(L) : null, L !== null && (ze = f(L), le = L.tag, L !== ze || le !== 5 && le !== 27 && le !== 6) && (L = null)) : (R = null, L = O), R !== L && (le = H2, Q = "onMouseLeave", M = "onMouseEnter", z = "mouse", (e === "pointerout" || e === "pointerover") && (le = Y2, Q = "onPointerLeave", M = "onPointerEnter", z = "pointer"), ze = R == null ? I : br(R), j = L == null ? I : br(L), I = new le(
            Q,
            z + "leave",
            R,
            n,
            N
          ), I.target = ze, I.relatedTarget = j, Q = null, Li(N) === O && (le = new le(
            M,
            z + "enter",
            L,
            n,
            N
          ), le.target = j, le.relatedTarget = ze, Q = le), ze = Q, le = R && L ? J(
            R,
            L,
            Qh
          ) : null, R !== null && U3(
            Y,
            I,
            R,
            le,
            !1
          ), L !== null && ze !== null && U3(
            Y,
            ze,
            L,
            le,
            !0
          )));
        }
        e: {
          if (R = O ? br(O) : window, L = R.nodeName && R.nodeName.toLowerCase(), L === "select" || L === "input" && R.type === "file")
            var ae = W2;
          else if (Z2(R))
            if (I2)
              ae = Gm;
            else {
              ae = qm;
              var Be = Ym;
            }
          else
            L = R.nodeName, !L || L.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? O && qs(O.elementType) && (ae = W2) : ae = Vm;
          if (ae && (ae = ae(e, O))) {
            J2(
              Y,
              ae,
              n,
              N
            );
            break e;
          }
          Be && Be(e, R, O);
        }
        switch (Be = O ? br(O) : window, e) {
          case "focusin":
            (Z2(Be) || Be.contentEditable === "true") && (wl = Be, io = O, Mr = null);
            break;
          case "focusout":
            Mr = io = wl = null;
            break;
          case "mousedown":
            lo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            lo = !1, rf(Y, n, N);
            break;
          case "selectionchange":
            if (Xm) break;
          case "keydown":
          case "keyup":
            rf(Y, n, N);
        }
        var ce;
        if ($s)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          Tl ? K2(e, n) && (pe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (pe = "onCompositionStart");
        pe && (q2 && n.locale !== "ko" && (Tl || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && Tl && (ce = F2()) : (Wa = N, Zs = "value" in Wa ? Wa.value : Wa.textContent, Tl = !0)), Be = Z0(O, pe), 0 < Be.length && (pe = new Q2(
          pe,
          e,
          null,
          n,
          N
        ), Y.push({ event: pe, listeners: Be }), ce ? pe.data = ce : (ce = X2(n), ce !== null && (pe.data = ce)))), (ce = km ? Fm(e, n) : Um(e, n)) && (pe = Z0(O, "onBeforeInput"), 0 < pe.length && (Be = new Q2(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          N
        ), Y.push({
          event: Be,
          listeners: pe
        }), Be.data = ce)), kh(
          Y,
          e,
          O,
          n,
          N
        );
      }
      k3(Y, t);
    });
  }
  function tu(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Z0(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var r = e, s = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || s === null || (r = Sr(e, n), r != null && a.unshift(
        tu(e, r, s)
      ), r = Sr(e, t), r != null && a.push(
        tu(e, r, s)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Qh(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function U3(e, t, n, a, r) {
    for (var s = t._reactName, m = []; n !== null && n !== a; ) {
      var x = n, C = x.alternate, O = x.stateNode;
      if (x = x.tag, C !== null && C === a) break;
      x !== 5 && x !== 26 && x !== 27 || O === null || (C = O, r ? (O = Sr(n, s), O != null && m.unshift(
        tu(n, O, C)
      )) : r || (O = Sr(n, s), O != null && m.push(
        tu(n, O, C)
      ))), n = n.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var Yh = /\r\n?/g, qh = /\u0000|\uFFFD/g;
  function H3(e) {
    return (typeof e == "string" ? e : "" + e).replace(Yh, `
`).replace(qh, "");
  }
  function Q3(e, t) {
    return t = H3(t), H3(e) === t;
  }
  function Ze(e, t, n, a, r, s) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || bl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && bl(e, "" + a);
        else return;
        break;
      case "className":
        Qu(e, "class", a);
        break;
      case "tabIndex":
        Qu(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Qu(e, n, a);
        break;
      case "style":
        D2(e, a, s);
        return;
      case "data":
        if (t !== "object") {
          Qu(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Yu(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (t !== "input" && Ze(e, t, "name", r.name, r, null), Ze(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), Ze(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), Ze(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (Ze(e, t, "encType", r.encType, r, null), Ze(e, t, "method", r.method, r, null), Ze(e, t, "target", r.target, r, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Yu(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = da);
        return;
      case "onScroll":
        a != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Oe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (r.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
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
        n = Yu(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        Oe("beforetoggle", e), Oe("toggle", e), Hu(e, "popover", a);
        break;
      case "xlinkActuate":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ra(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ra(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Hu(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = sm.get(n) || n, Hu(e, n, a);
        else return;
    }
    He = !0;
  }
  function Yc(e, t, n, a, r, s) {
    switch (n) {
      case "style":
        D2(e, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(u(61));
          if (n = a.__html, n != null) {
            if (r.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") bl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          bl(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Oe("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = da);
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
        if (!w2.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), s = n.slice(2, r ? n.length - 7 : void 0), t = e[sn] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(s, t, r), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, a, r);
              break e;
            }
            He = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Hu(e, n, a);
          }
        return;
    }
    He = !0;
  }
  function Xt(e, t, n) {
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
        Oe("error", e), Oe("load", e);
        var a = !1, r = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var m = n[s];
            if (m != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Ze(e, t, s, m, n, null);
              }
          }
        r && Ze(e, t, "srcSet", n.srcSet, n, null), a && Ze(e, t, "src", n.src, n, null);
        return;
      case "input":
        Oe("invalid", e);
        var x = s = m = r = null, C = null, O = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var N = n[a];
            if (N != null)
              switch (a) {
                case "name":
                  r = N;
                  break;
                case "type":
                  m = N;
                  break;
                case "checked":
                  C = N;
                  break;
                case "defaultChecked":
                  O = N;
                  break;
                case "value":
                  s = N;
                  break;
                case "defaultValue":
                  x = N;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (N != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Ze(e, t, a, N, n, null);
              }
          }
        O2(
          e,
          s,
          x,
          C,
          O,
          m,
          r,
          !1
        );
        return;
      case "select":
        Oe("invalid", e), a = m = s = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (x = n[r], x != null))
            switch (r) {
              case "value":
                s = x;
                break;
              case "defaultValue":
                m = x;
                break;
              case "multiple":
                a = x;
              default:
                Ze(e, t, r, x, n, null);
            }
        t = s, n = m, e.multiple = !!a, t != null ? xl(e, !!a, t, !1) : n != null && xl(e, !!a, n, !0);
        return;
      case "textarea":
        Oe("invalid", e), s = r = a = null;
        for (m in n)
          if (n.hasOwnProperty(m) && (x = n[m], x != null))
            switch (m) {
              case "value":
                a = x;
                break;
              case "defaultValue":
                r = x;
                break;
              case "children":
                s = x;
                break;
              case "dangerouslySetInnerHTML":
                if (x != null) throw Error(u(91));
                break;
              default:
                Ze(e, t, m, x, n, null);
            }
        B2(e, a, r, s);
        return;
      case "option":
        for (C in n)
          if (n.hasOwnProperty(C) && (a = n[C], a != null))
            switch (C) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ze(e, t, C, a, n, null);
            }
        return;
      case "dialog":
        Oe("beforetoggle", e), Oe("toggle", e), Oe("cancel", e), Oe("close", e);
        break;
      case "iframe":
      case "object":
        Oe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < eu.length; a++)
          Oe(eu[a], e);
        break;
      case "image":
        Oe("error", e), Oe("load", e);
        break;
      case "details":
        Oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Oe("error", e), Oe("load", e);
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
        for (O in n)
          if (n.hasOwnProperty(O) && (a = n[O], a != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Ze(e, t, O, a, n, null);
            }
        return;
      default:
        if (qs(t)) {
          for (N in n)
            n.hasOwnProperty(N) && (a = n[N], a !== void 0 && Yc(
              e,
              t,
              N,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (x in n)
      n.hasOwnProperty(x) && (a = n[x], a != null && Ze(e, t, x, a, n, null));
  }
  var Vh = {};
  function Gh(e, t, n, a) {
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
        var r = null, s = null, m = null, x = null, C = null, O = null, N = null;
        for (L in n) {
          var Y = n[L];
          if (n.hasOwnProperty(L) && Y != null)
            switch (L) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = Y;
              default:
                a.hasOwnProperty(L) || Ze(e, t, L, null, a, Y);
            }
        }
        for (var R in a) {
          var L = a[R];
          if (Y = n[R], a.hasOwnProperty(R) && (L != null || Y != null))
            switch (R) {
              case "type":
                L !== Y && (He = !0), s = L;
                break;
              case "name":
                L !== Y && (He = !0), r = L;
                break;
              case "checked":
                L !== Y && (He = !0), O = L;
                break;
              case "defaultChecked":
                L !== Y && (He = !0), N = L;
                break;
              case "value":
                L !== Y && (He = !0), m = L;
                break;
              case "defaultValue":
                L !== Y && (He = !0), x = L;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(u(137, t));
                break;
              default:
                L !== Y && Ze(
                  e,
                  t,
                  R,
                  L,
                  a,
                  Y
                );
            }
        }
        Qs(
          e,
          m,
          x,
          C,
          O,
          N,
          s,
          r
        );
        return;
      case "select":
        L = m = x = R = null;
        for (s in n)
          if (C = n[s], n.hasOwnProperty(s) && C != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                L = C;
              default:
                a.hasOwnProperty(s) || Ze(
                  e,
                  t,
                  s,
                  null,
                  a,
                  C
                );
            }
        for (r in a)
          if (s = a[r], C = n[r], a.hasOwnProperty(r) && (s != null || C != null))
            switch (r) {
              case "value":
                s !== C && (He = !0), R = s;
                break;
              case "defaultValue":
                s !== C && (He = !0), x = s;
                break;
              case "multiple":
                s !== C && (He = !0), m = s;
              default:
                s !== C && Ze(
                  e,
                  t,
                  r,
                  s,
                  a,
                  C
                );
            }
        t = x, n = m, a = L, R != null ? xl(e, !!n, R, !1) : !!a != !!n && (t != null ? xl(e, !!n, t, !0) : xl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        L = R = null;
        for (x in n)
          if (r = n[x], n.hasOwnProperty(x) && r != null && !a.hasOwnProperty(x))
            switch (x) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ze(e, t, x, null, a, r);
            }
        for (m in a)
          if (r = a[m], s = n[m], a.hasOwnProperty(m) && (r != null || s != null))
            switch (m) {
              case "value":
                r !== s && (He = !0), R = r;
                break;
              case "defaultValue":
                r !== s && (He = !0), L = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(u(91));
                break;
              default:
                r !== s && Ze(e, t, m, r, a, s);
            }
        j2(e, R, L);
        return;
      case "option":
        for (var I in n)
          if (R = n[I], n.hasOwnProperty(I) && R != null && !a.hasOwnProperty(I))
            switch (I) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ze(
                  e,
                  t,
                  I,
                  null,
                  a,
                  R
                );
            }
        for (C in a)
          if (R = a[C], L = n[C], a.hasOwnProperty(C) && R !== L && (R != null || L != null))
            switch (C) {
              case "selected":
                R !== L && (He = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Ze(
                  e,
                  t,
                  C,
                  R,
                  a,
                  L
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
        for (var le in n)
          R = n[le], n.hasOwnProperty(le) && R != null && !a.hasOwnProperty(le) && Ze(e, t, le, null, a, R);
        for (O in a)
          if (R = a[O], L = n[O], a.hasOwnProperty(O) && R !== L && (R != null || L != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(u(137, t));
                break;
              default:
                Ze(
                  e,
                  t,
                  O,
                  R,
                  a,
                  L
                );
            }
        return;
      default:
        if (qs(t)) {
          for (var ze in n)
            R = n[ze], n.hasOwnProperty(ze) && R !== void 0 && !a.hasOwnProperty(ze) && Yc(
              e,
              t,
              ze,
              void 0,
              a,
              R
            );
          for (N in a)
            R = a[N], L = n[N], !a.hasOwnProperty(N) || R === L || R === void 0 && L === void 0 || Yc(
              e,
              t,
              N,
              R,
              a,
              L
            );
          return;
        }
    }
    for (var M in n)
      R = n[M], n.hasOwnProperty(M) && R != null && !a.hasOwnProperty(M) && Ze(e, t, M, null, a, R);
    for (Y in a)
      R = a[Y], L = n[Y], !a.hasOwnProperty(Y) || R === L || R == null && L == null || Ze(e, t, Y, R, a, L);
  }
  function Y3(e) {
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
  function Kh() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var r = n[a], s = r.transferSize, m = r.initiatorType, x = r.duration;
        if (s && x && Y3(m)) {
          for (m = 0, x = r.responseEnd, a += 1; a < n.length; a++) {
            var C = n[a], O = C.startTime;
            if (O > x) break;
            var N = C.transferSize, Y = C.initiatorType;
            N && Y3(Y) && (C = C.responseEnd, m += N * (C < x ? 1 : (x - O) / (C - O)));
          }
          if (--a, t += 8 * (s + m) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var qc = null, Vc = null;
  function nu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function q3(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function V3(e, t) {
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
  function G3(e, t, n, a) {
    return n = nu(
      n
    ).createElement(e), n[Yt] = a, n[sn] = t, Xt(n, e, t), kt(n), n;
  }
  function Gc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Kc = null;
  function Xh() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Kc ? !1 : (Kc = e, !0) : (Kc = null, !1);
  }
  var Xc = typeof setTimeout == "function" ? setTimeout : void 0, Zh = typeof clearTimeout == "function" ? clearTimeout : void 0, K3 = typeof Promise == "function" ? Promise : void 0, X3 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Xc, Jh = typeof queueMicrotask == "function" ? queueMicrotask : typeof K3 < "u" ? function(e) {
    return K3.resolve(null).then(e).catch(Wh);
  } : Xc;
  function Wh(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function gi(e) {
    return e === "head";
  }
  function Z3(e, t) {
    var n = t, a = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(r), ir(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          t1(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, t1(n);
          for (var s = n.firstChild; s; ) {
            var m = s.nextSibling, x = s.nodeName;
            s[xr] || x === "SCRIPT" || x === "STYLE" || x === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = m;
          }
        } else
          n === "body" && t1(e.ownerDocument.body);
      n = r;
    } while (n);
    ir(t);
  }
  function J3(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function W3(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var r = a = 0; r < t.length; r++) {
          var s = t[r];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function I3(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Ih(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Zc(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Ih(t, n, e);
  }
  function Ph(e) {
    return e.documentElement.clientHeight;
  }
  function $h(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function e8(e, t, n, a, r, s, m, x, C) {
    var O = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var N = O.startViewTransition({
        update: function() {
          var R = O.defaultView, L = R.navigation && R.navigation.transition, I = O.fonts.status;
          a();
          var le = [];
          if (I === "loaded" && (Ph(O), O.fonts.status === "loading" && le.push(O.fonts.ready)), I = le.length, e !== null)
            for (var ze = e.suspenseyImages, M = 0, z = 0; z < ze.length; z++) {
              var j = ze[z];
              if (!j.complete) {
                var Q = j.getBoundingClientRect();
                if (0 < Q.bottom && 0 < Q.right && Q.top < R.innerHeight && Q.left < R.innerWidth) {
                  if (M += vd(j), M > I0) {
                    le.length = I;
                    break;
                  }
                  j = new Promise(
                    $h.bind(j)
                  ), le.push(j);
                }
              }
            }
          if (0 < le.length)
            return R = Promise.race([
              Promise.all(le),
              new Promise(function(ae) {
                return setTimeout(ae, 500);
              })
            ]).then(r, r), (L ? Promise.allSettled([L.finished, R]) : R).then(s, s);
          if (r(), L)
            return L.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      O.__reactViewTransition = N;
      var Y = [];
      return N.ready.then(
        function() {
          for (var R = O.documentElement.getAnimations({
            subtree: !0
          }), L = 0; L < R.length; L++) {
            var I = R[L], le = I.effect, ze = le.pseudoElement;
            if (ze != null && ze.startsWith("::view-transition")) {
              Y.push(I), I = le.getKeyframes();
              for (var M = ze = void 0, z = !0, j = 0; j < I.length; j++) {
                var Q = I[j], ae = Q.width;
                if (ze === void 0) ze = ae;
                else if (ze !== ae) {
                  z = !1;
                  break;
                }
                if (ae = Q.height, M === void 0) M = ae;
                else if (M !== ae) {
                  z = !1;
                  break;
                }
                delete Q.width, delete Q.height, Q.transform === "none" && delete Q.transform;
              }
              z && ze !== void 0 && M !== void 0 && (le.setKeyframes(I), z = getComputedStyle(
                le.target,
                le.pseudoElement
              ), z.width !== ze || z.height !== M) && (z = I[0], z.width = ze, z.height = M, z = I[I.length - 1], z.width = ze, z.height = M, le.setKeyframes(I));
            }
          }
          m();
        },
        function(R) {
          O.__reactViewTransition === N && (O.__reactViewTransition = null);
          try {
            if (typeof R == "object" && R !== null)
              switch (R.name) {
                case "InvalidStateError":
                  (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null);
              }
            R !== null && C(R);
          } finally {
            a(), r(), m();
          }
        }
      ), N.finished.finally(function() {
        for (var R = 0; R < Y.length; R++)
          Y[R].cancel();
        O.__reactViewTransition === N && (O.__reactViewTransition = null), x();
      }), N;
    } catch {
      return a(), r(), m(), null;
    }
  }
  function tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : F({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], r = 0; r < n.length; r++) {
      var s = n[r].effect;
      s !== null && s.target === e && s.pseudoElement === t && a.push(n[r]);
    }
    return a;
  }, tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function P3(e) {
    return {
      name: e,
      group: new tl("group", e),
      imagePair: new tl("image-pair", e),
      old: new tl("old", e),
      new: new tl("new", e)
    };
  }
  function On(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  On.prototype.addEventListener = function(e, t, n) {
    var a = null, r = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (ed(s, e, t, n) === -1) {
        var m = this, x = t;
        n != null && typeof n != "boolean" && n.once === !0 && (x = function(C) {
          m.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, C) : t.handleEvent(C);
        }), a !== null && (r = m.removeEventListener.bind(
          m,
          e,
          t,
          n
        ), a.addEventListener("abort", r, { once: !0 }), r = a.removeEventListener.bind(a, "abort", r)), a = Pl(n), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: x,
          cleanup: r
        }), v(
          this._fragmentFiber.child,
          !1,
          t8,
          e,
          x,
          a
        );
      }
      this._eventListeners = s;
    }
  };
  function t8(e, t, n, a) {
    return A(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  On.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = ed(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var r = a[t];
      n = r.attachedListener;
      var s = r.cleanup;
      r = Pl(r.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        n8,
        e,
        n,
        r
      ), a.splice(t, 1), s !== null && s();
    }
  };
  function n8(e, t, n, a) {
    return A(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Pl(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function $3(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ed(e, t, n, a) {
    if (e.length === 0) return -1;
    a = $3(a);
    for (var r = 0; r < e.length; r++) {
      var s = e[r];
      if (s.type === t && s.listener === n && $3(s.optionsOrUseCapture) === a)
        return r;
    }
    return -1;
  }
  On.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = A(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var s = n[r];
          a.addEventListener(
            s.type,
            s.attachedListener,
            Pl(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          s = n[r], a.removeEventListener(
            s.type,
            s.attachedListener,
            Pl(s.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, On.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      td,
      e,
      void 0,
      void 0
    );
  };
  function td(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), h8(e, t));
  }
  On.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      Jc,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !td(t[n], e); n--) ;
  };
  function Jc(e, t) {
    return t.push(e), !1;
  }
  On.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = A(e), e = nu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      a8,
      e,
      void 0,
      void 0
    ));
  };
  function a8(e, t) {
    return e.tag === 6 ? !1 : (e = A(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  On.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      i8,
      e,
      void 0,
      void 0
    );
  };
  function i8(e, t) {
    return e.tag === 6 || (e = A(e), t.observe(e)), !1;
  }
  On.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        l8,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < ua.length; n++) {
        var a = ua[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : ua[t++] = a;
      }
      ua.length = t;
    }
  };
  function l8(e, t) {
    return e.tag === 6 || (e = A(e), t.unobserve(e)), !1;
  }
  var ua = [], Wc = !1;
  function r8(e, t, n) {
    ua.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Wc || (Wc = !0, p8(function() {
      Wc = !1;
      var a = ua;
      ua = [];
      for (var r = 0; r < a.length; r++) {
        var s = a[r];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  On.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      u8,
      e,
      void 0,
      void 0
    ), e;
  };
  function u8(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = A(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  On.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : A(t).getRootNode(e);
  }, On.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      Jc,
      n,
      void 0,
      void 0
    );
    var a = A(t);
    if (n.length === 0) {
      if (n = a, T(this._fragmentFiber)) {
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
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var r = a = n.compareDocumentPosition(e);
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = E(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = A(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = A(n[0]), r = A(n[n.length - 1]);
    var s = T(this._fragmentFiber) ? t.parentElement : a;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), x = r.compareDocumentPosition(e), C = m & Node.DOCUMENT_POSITION_CONTAINED_BY || x & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return x = a && s && m & Node.DOCUMENT_POSITION_FOLLOWING && x & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || s && r === e || C || x ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !s && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || s8(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function s8(e, t, n, a, r) {
    var s = Li(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              n = !0;
              break e;
            }
            s = s.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = r.ownerDocument, r === s || r === s.documentElement || r === s.body;
      e: {
        for (s = t, t = b(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === n) && (t = J(
      n,
      s,
      H
    ), t === null ? t = !1 : (v(
      t,
      !0,
      D,
      s,
      n
    ), s = k, k = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === a) && (t = J(
      a,
      s,
      H
    ), t === null ? t = !1 : (v(
      t,
      !0,
      q,
      s,
      a
    ), s = k, U = k = null, t = s !== null)), t) : !1;
  }
  function nd(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  On.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      Jc,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = E(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || b(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = A(a), nd(e, n);
        return;
      }
      if (a = A(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var r = t[a];
      r.tag === 6 ? (r = A(r), nd(r, n)) : A(r).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function o8(e, t) {
    return e = A(e), ad(e, t), !1;
  }
  function ad(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function id(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.addEventListener(
          r.type,
          r.attachedListener,
          Pl(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      for (var m = 0, x = 0; x < ua.length; x++) {
        var C = ua[x];
        (C.fragmentInstance !== t || C.observer !== s || C.instance !== e) && (ua[m++] = C);
      }
      ua.length = m, s.observe(e);
    }), ad(e, t));
  }
  function c8(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          Pl(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? r8(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ic(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ic(n), Uu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function f8(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[xr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = Wn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function d8(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ld(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Wn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Pc(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function $c(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function m8(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Wn(e) {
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
  var e1 = null;
  function rd(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Wn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ud(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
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
  function h8(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function p8(e) {
    X3(function() {
      X3(function(t) {
        return e(t);
      });
    });
  }
  function sd(e, t, n) {
    switch (t = nu(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(u(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(u(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(u(454));
        return e;
      default:
        throw Error(u(451));
    }
  }
  function od(e, t, n) {
    for (var a in n) {
      var r = n[a];
      n.hasOwnProperty(a) && r != null && Ze(e, t, a, null, Vh, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === da && (e.onclick = null), Uu(e);
  }
  function t1(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Uu(e);
  }
  var In = /* @__PURE__ */ new Map(), cd = /* @__PURE__ */ new Set();
  function au(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ya = ne.d;
  ne.d = {
    f: g8,
    r: y8,
    D: v8,
    C: _8,
    L: x8,
    m: b8,
    X: C8,
    S: S8,
    M: T8
  };
  function g8() {
    var e = Ya.f(), t = Y0();
    return e || t;
  }
  function y8(e) {
    var t = yl(e);
    t !== null && t.tag === 5 && t.type === "form" ? d4(t) : Ya.r(e);
  }
  var $l = typeof document > "u" ? null : document;
  function fd(e, t, n) {
    var a = $l;
    if (a && typeof t == "string" && t) {
      var r = qn(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), cd.has(r) || (cd.add(r), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(r) === null && (t = a.createElement("link"), Xt(t, "link", e), kt(t), a.head.appendChild(t)));
    }
  }
  function v8(e) {
    Ya.D(e), fd("dns-prefetch", e, null);
  }
  function _8(e, t) {
    Ya.C(e, t), fd("preconnect", e, t);
  }
  function x8(e, t, n) {
    Ya.L(e, t, n);
    var a = $l;
    if (a && e && t) {
      var r = 'link[rel="preload"][as="' + qn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + qn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + qn(
        n.imageSizes
      ) + '"]')) : r += '[href="' + qn(e) + '"]';
      var s = r;
      switch (t) {
        case "style":
          s = er(e);
          break;
        case "script":
          s = tr(e);
      }
      if (!(In.has(s) || (e = F(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), In.set(s, e), a.querySelector(r) !== null || t === "style" && a.querySelector(iu(s)) || t === "script" && a.querySelector(lu(s))))) {
        var m = a.createElement("link");
        Xt(m, "link", e), t === "style" && (m[Fu] = !0, m.onload = m.onerror = function() {
          C2(m);
        }), kt(m), a.head.appendChild(m);
      }
    }
  }
  function b8(e, t) {
    Ya.m(e, t);
    var n = $l;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + qn(a) + '"][href="' + qn(e) + '"]', s = r;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = tr(e);
      }
      if (!In.has(s) && (e = F({ rel: "modulepreload", href: e }, t), In.set(s, e), n.querySelector(r) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(lu(s)))
              return;
        }
        a = n.createElement("link"), Xt(a, "link", e), kt(a), n.head.appendChild(a);
      }
    }
  }
  function S8(e, t, n) {
    Ya.S(e, t, n);
    var a = $l;
    if (a && e) {
      var r = vl(a).hoistableStyles, s = er(e);
      t = t || "default";
      var m = r.get(s);
      if (!m) {
        var x = { loading: 0, preload: null };
        if (m = a.querySelector(
          iu(s)
        ))
          x.loading = 5;
        else {
          e = F(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = In.get(s)) && n1(e, n);
          var C = m = a.createElement("link");
          kt(C), Xt(C, "link", e), C._p = new Promise(function(O, N) {
            C.onload = O, C.onerror = N;
          }), C.addEventListener("load", function() {
            x.loading |= 1;
          }), C.addEventListener("error", function() {
            x.loading |= 2;
          }), x.loading |= 4, J0(m, t, a);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: x
        }, r.set(s, m);
      }
    }
  }
  function C8(e, t) {
    Ya.X(e, t);
    var n = $l;
    if (n && e) {
      var a = vl(n).hoistableScripts, r = tr(e), s = a.get(r);
      s || (s = n.querySelector(lu(r)), s || (e = F({ src: e, async: !0 }, t), (t = In.get(r)) && a1(e, t), s = n.createElement("script"), kt(s), Xt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(r, s));
    }
  }
  function T8(e, t) {
    Ya.M(e, t);
    var n = $l;
    if (n && e) {
      var a = vl(n).hoistableScripts, r = tr(e), s = a.get(r);
      s || (s = n.querySelector(lu(r)), s || (e = F({ src: e, async: !0, type: "module" }, t), (t = In.get(r)) && a1(e, t), s = n.createElement("script"), kt(s), Xt(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(r, s));
    }
  }
  function dd(e, t, n, a) {
    var r = (r = Rt.current) ? au(r) : null;
    if (!r) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = er(n.href), t = vl(
          r
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = er(n.href);
          var s = vl(
            r
          ).hoistableStyles, m = s.get(e);
          if (m || (r = r.ownerDocument || r, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, m), (s = r.querySelector(
            iu(e)
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = In.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, In.set(e, s)), w8(
            r,
            e,
            s,
            m.state
          ))), t && a === null)
            throw Error(u(528, ""));
          return m;
        }
        if (t && a !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = tr(n), t = vl(
          r
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function er(e) {
    return 'href="' + qn(e) + '"';
  }
  function iu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function md(e) {
    return F({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function w8(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Fu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Fu] = !0, t.onload = t.onerror = C2.bind(null, t), Xt(t, "link", n), kt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function tr(e) {
    return '[src="' + qn(e) + '"]';
  }
  function lu(e) {
    return "script[async]" + e;
  }
  function hd(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + qn(n.href) + '"]'
          );
          if (a)
            return t.instance = a, kt(a), a;
          var r = F({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), kt(a), Xt(a, "style", r), J0(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          r = er(n.href);
          var s = e.querySelector(
            iu(r)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, kt(s), s;
          a = md(n), (r = In.get(r)) && n1(a, r), s = (e.ownerDocument || e).createElement("link"), kt(s);
          var m = s;
          return m._p = new Promise(function(x, C) {
            m.onload = x, m.onerror = C;
          }), Xt(s, "link", a), t.state.loading |= 4, J0(s, n.precedence, e), t.instance = s;
        case "script":
          return s = tr(n.src), (r = e.querySelector(
            lu(s)
          )) ? (t.instance = r, kt(r), r) : (a = n, (r = In.get(s)) && (a = F({}, n), a1(a, r)), e = e.ownerDocument || e, r = e.createElement("script"), kt(r), Xt(r, "link", a), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, J0(a, n.precedence, e));
    return t.instance;
  }
  function J0(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = a.length ? a[a.length - 1] : null, s = r, m = 0; m < a.length; m++) {
      var x = a[m];
      if (x.dataset.precedence === t) s = x;
      else if (s !== r) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function n1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function a1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var W0 = null;
  function pd(e, t, n) {
    if (W0 === null) {
      var a = /* @__PURE__ */ new Map(), r = W0 = /* @__PURE__ */ new Map();
      r.set(n, a);
    } else
      r = W0, a = r.get(n), a || (a = /* @__PURE__ */ new Map(), r.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var s = n[r];
      if (!(s[xr] || s[Yt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(t) || "";
        m = e + m;
        var x = a.get(m);
        x ? x.push(s) : a.set(m, [s]);
      }
    }
    return a;
  }
  function i1(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function z8(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function gd(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function yd(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function vd(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function _d(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += vd(t), e.suspenseyImages.push(t)), e = R8.bind(e), t.decode().then(e, e));
  }
  function A8(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = er(a.href), s = t.querySelector(
          iu(r)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ru.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, kt(s);
          return;
        }
        s = t.ownerDocument || t, a = md(a), (r = In.get(r)) && n1(a, r), s = s.createElement("link"), kt(s);
        var m = s;
        m._p = new Promise(function(x, C) {
          m.onload = x, m.onerror = C;
        }), Xt(s, "link", a), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = ru.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var I0 = 0;
  function E8(e, t) {
    return e.stylesheets && e.count === 0 && $0(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && $0(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && I0 === 0 && (I0 = 62500 * Kh());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $0(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > I0 ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(r);
      };
    } : null;
  }
  function xd(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) $0(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ru() {
    this.count--, xd(this);
  }
  function R8() {
    this.imgCount--, xd(this);
  }
  var P0 = null;
  function $0(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, P0 = /* @__PURE__ */ new Map(), t.forEach(M8, e), P0 = null, ru.call(e));
  }
  function M8(e, t) {
    if (!(t.state.loading & 4)) {
      var n = P0.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), P0.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < r.length; s++) {
          var m = r[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (n.set(m.dataset.precedence, m), a = m);
        }
        a && n.set(null, a);
      }
      r = t.instance, m = r.getAttribute("data-precedence"), s = n.get(m) || a, s === a && n.set(null, r), n.set(m, r), this.count++, a = ru.bind(this), r.addEventListener("load", a), r.addEventListener("error", a), s ? s.parentNode.insertBefore(r, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var nr = {
    $$typeof: ie,
    Provider: null,
    Consumer: null,
    _currentValue: Je,
    _currentValue2: Je,
    _threadCount: 0
  };
  function O8(e, t, n, a, r, s, m, x, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ks(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ks(0), this.hiddenUpdates = ks(null), this.identifierPrefix = a, this.onUncaughtError = r, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function bd(e, t, n, a, r, s, m, x, C, O, N, Y) {
    return e = new O8(
      e,
      t,
      n,
      m,
      C,
      O,
      N,
      Y,
      x
    ), t = 1, s === !0 && (t |= 24), s = on(3, null, null, t), e.current = s, s.stateNode = e, t = _o(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Co(s), e;
  }
  function Sd(e) {
    return e ? (e = El, e) : El;
  }
  function Cd(e, t, n, a, r, s) {
    r = Sd(r), a.context === null ? a.context = r : a.pendingContext = r, a = ii(t), a.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (a.callback = s), n = li(e, a, t), n !== null && (mn(n, e, t), kr(n, e, t));
  }
  function Td(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function l1(e, t) {
    Td(e, t), (e = e.alternate) && Td(e, t);
  }
  function wd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Fi(e, 67108864);
      t !== null && mn(t, e, 67108864), l1(e, 67108864);
    }
  }
  function zd(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mn();
      t = Fs(t);
      var n = Fi(e, t);
      n !== null && mn(n, e, t), l1(e, t);
    }
  }
  var ar = !0;
  function j8(e, t, n, a) {
    var r = $.T;
    $.T = null;
    var s = ne.p;
    try {
      ne.p = 2, r1(e, t, n, a);
    } finally {
      ne.p = s, $.T = r;
    }
  }
  function B8(e, t, n, a) {
    var r = $.T;
    $.T = null;
    var s = ne.p;
    try {
      ne.p = 8, r1(e, t, n, a);
    } finally {
      ne.p = s, $.T = r;
    }
  }
  function r1(e, t, n, a) {
    if (ar) {
      var r = u1(a);
      if (r === null)
        Qc(
          e,
          t,
          a,
          es,
          n
        ), Ed(e, a);
      else if (D8(
        r,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Ed(e, a), t & 4 && -1 < L8.indexOf(e)) {
        for (; r !== null; ) {
          var s = yl(r);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = fa(s.pendingLanes);
                  if (m !== 0) {
                    var x = s;
                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; m; ) {
                      var C = 1 << 31 - nn(m);
                      x.entanglements[1] |= C, m &= ~C;
                    }
                    Sa(s), (Qe & 6) === 0 && (U0 = Le() + 500, $r(0));
                  }
                }
                break;
              case 31:
              case 13:
                x = Fi(s, 2), x !== null && mn(x, s, 2), Y0(), l1(s, 2);
            }
          if (s = u1(a), s === null && Qc(
            e,
            t,
            a,
            es,
            n
          ), s === r) break;
          r = s;
        }
        r !== null && a.stopPropagation();
      } else
        Qc(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function u1(e) {
    return e = Gs(e), s1(e);
  }
  var es = null;
  function s1(e) {
    if (es = null, e = Li(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return es = e, null;
  }
  function Ad(e) {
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
        switch (W()) {
          case oe:
            return 2;
          case Re:
            return 8;
          case Ge:
          case Cn:
            return 32;
          case Yn:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var o1 = !1, yi = null, vi = null, _i = null, uu = /* @__PURE__ */ new Map(), su = /* @__PURE__ */ new Map(), xi = [], L8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ed(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        yi = null;
        break;
      case "dragenter":
      case "dragleave":
        vi = null;
        break;
      case "mouseover":
      case "mouseout":
        _i = null;
        break;
      case "pointerover":
      case "pointerout":
        uu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        su.delete(t.pointerId);
    }
  }
  function ou(e, t, n, a, r, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [r]
    }, t !== null && (t = yl(t), t !== null && wd(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function D8(e, t, n, a, r) {
    switch (t) {
      case "focusin":
        return yi = ou(
          yi,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "dragenter":
        return vi = ou(
          vi,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "mouseover":
        return _i = ou(
          _i,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "pointerover":
        var s = r.pointerId;
        return uu.set(
          s,
          ou(
            uu.get(s) || null,
            e,
            t,
            n,
            a,
            r
          )
        ), !0;
      case "gotpointercapture":
        return s = r.pointerId, su.set(
          s,
          ou(
            su.get(s) || null,
            e,
            t,
            n,
            a,
            r
          )
        ), !0;
    }
    return !1;
  }
  function Rd(e) {
    var t = Li(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, x2(e.priority, function() {
              zd(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, x2(e.priority, function() {
              zd(n);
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
  function ts(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = u1(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Vs = a, n.target.dispatchEvent(a), Vs = null;
      } else
        return t = yl(n), t !== null && wd(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Md(e, t, n) {
    ts(e) && n.delete(t);
  }
  function N8() {
    o1 = !1, yi !== null && ts(yi) && (yi = null), vi !== null && ts(vi) && (vi = null), _i !== null && ts(_i) && (_i = null), uu.forEach(Md), su.forEach(Md);
  }
  function ns(e, t) {
    e.blockedOn === t && (e.blockedOn = null, o1 || (o1 = !0, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      N8
    )));
  }
  var as = null;
  function Od(e) {
    as !== e && (as = e, c.unstable_scheduleCallback(
      c.unstable_NormalPriority,
      function() {
        as === e && (as = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], r = e[t + 2];
          if (typeof a != "function") {
            if (s1(a || n) === null)
              continue;
            break;
          }
          var s = yl(n);
          s !== null && (e.splice(t, 3), t -= 3, Vo(
            s,
            {
              pending: !0,
              data: r,
              method: n.method,
              action: a
            },
            a,
            r
          ));
        }
      }
    ));
  }
  function ir(e) {
    function t(C) {
      return ns(C, e);
    }
    yi !== null && ns(yi, e), vi !== null && ns(vi, e), _i !== null && ns(_i, e), uu.forEach(t), su.forEach(t);
    for (var n = 0; n < xi.length; n++) {
      var a = xi[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < xi.length && (n = xi[0], n.blockedOn === null); )
      Rd(n), n.blockedOn === null && xi.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var r = n[a], s = n[a + 1], m = r[sn] || null;
        if (typeof s == "function")
          m || Od(n);
        else if (m) {
          var x = null;
          if (s && s.hasAttribute("formAction")) {
            if (r = s, m = s[sn] || null)
              x = m.formAction;
            else if (s1(r) !== null) continue;
          } else x = m.action;
          typeof x == "function" ? n[a + 1] = x : (n.splice(a, 3), a -= 3), Od(n);
        }
      }
  }
  function jd() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return r = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function c1(e) {
    this._internalRoot = e;
  }
  is.prototype.render = c1.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, a = Mn();
    Cd(n, a, e, t, null, null);
  }, is.prototype.unmount = c1.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Cd(e.current, 2, null, e, null, null), Y0(), t[gl] = null;
    }
  };
  function is(e) {
    this._internalRoot = e;
  }
  is.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _2();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < xi.length && t !== 0 && t < xi[n].priority; n++) ;
      xi.splice(n, 0, e), n === 0 && Rd(e);
    }
  };
  var Bd = i.version;
  if (Bd !== "19.3.1")
    throw Error(
      u(
        527,
        Bd,
        "19.3.1"
      )
    );
  ne.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = g(t), e = e !== null ? y(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var k8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: $,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ls.isDisabled && ls.supportsFiber)
      try {
        Oi = ls.inject(
          k8
        ), tn = ls;
      } catch {
      }
  }
  return cu.createRoot = function(e, t) {
    if (!o(e)) throw Error(u(299));
    var n = !1, a = "", r = S4, s = C4, m = T4;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = bd(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      r,
      s,
      m,
      jd
    ), e[gl] = t.current, Hc(e), new c1(t);
  }, cu.hydrateRoot = function(e, t, n) {
    if (!o(e)) throw Error(u(299));
    var a = !1, r = "", s = S4, m = C4, x = T4, C = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (m = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.formState !== void 0 && (C = n.formState)), t = bd(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      r,
      C,
      s,
      m,
      x,
      jd
    ), t.context = Sd(null), n = t.current, a = Mn(), a = Fs(a), r = ii(a), r.callback = null, li(n, r, a), n = a, t.current.lanes = n, _r(t, n), Sa(t), e[gl] = t.current, Hc(e), new is(t);
  }, cu.version = "19.3.1", cu;
}
var Qd;
function X8() {
  if (Qd) return d1.exports;
  Qd = 1;
  function c() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c);
      } catch (i) {
        console.error(i);
      }
  }
  return c(), d1.exports = K8(), d1.exports;
}
var Z8 = X8(), g1 = { exports: {} }, fu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yd;
function J8() {
  if (Yd) return fu;
  Yd = 1;
  var c = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function l(u, o, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), o.key !== void 0 && (d = "" + o.key), "key" in o) {
      f = {};
      for (var h in o)
        h !== "key" && (f[h] = o[h]);
    } else f = o;
    return o = f.ref, {
      $$typeof: c,
      type: u,
      key: d,
      ref: o !== void 0 ? o : null,
      props: f
    };
  }
  return fu.Fragment = i, fu.jsx = l, fu.jsxs = l, fu;
}
var qd;
function W8() {
  return qd || (qd = 1, g1.exports = J8()), g1.exports;
}
var _ = W8();
function Va(c) {
  if (c === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return c;
}
function z5(c, i) {
  c.prototype = Object.create(i.prototype), c.prototype.constructor = c, c.__proto__ = i;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Fn = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Au = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, J1, Wt, dt, $n = 1e8, $e = 1 / $n, j1 = Math.PI * 2, I8 = j1 / 4, P8 = 0, A5 = Math.sqrt, $8 = Math.cos, e7 = Math.sin, Qt = function(i) {
  return typeof i == "string";
}, Ct = function(i) {
  return typeof i == "function";
}, Ka = function(i) {
  return typeof i == "number";
}, W1 = function(i) {
  return typeof i > "u";
}, za = function(i) {
  return typeof i == "object";
}, pn = function(i) {
  return i !== !1;
}, I1 = function() {
  return typeof window < "u";
}, rs = function(i) {
  return Ct(i) || Qt(i);
}, E5 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, en = Array.isArray, t7 = /random\([^)]+\)/g, n7 = /,\s*/g, Vd = /(?:-?\.?\d|\.)+/gi, R5 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, ur = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, y1 = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, M5 = /[+-]=-?[.\d]+/, a7 = /[^,'"\[\]\s]+/gi, i7 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, vt, Ca, B1, P1, Un = {}, ps = {}, O5, j5 = function(i) {
  return (ps = dr(i, Un)) && _n;
}, $1 = function(i, l) {
  return console.warn("Invalid property", i, "set to", l, "Missing plugin? gsap.registerPlugin()");
}, Eu = function(i, l) {
  return !l && console.warn(i);
}, B5 = function(i, l) {
  return i && (Un[i] = l) && ps && (ps[i] = l) || Un;
}, Ru = function() {
  return 0;
}, l7 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, ds = {
  suppressEvents: !0,
  kill: !1
}, r7 = {
  suppressEvents: !0
}, e2 = {}, wi = [], L1 = {}, L5, Bn = {}, v1 = {}, Gd = 30, ms = [], t2 = "", n2 = function(i) {
  var l = i[0], u, o;
  if (za(l) || Ct(l) || (i = [i]), !(u = (l._gsap || {}).harness)) {
    for (o = ms.length; o-- && !ms[o].targetTest(l); )
      ;
    u = ms[o];
  }
  for (o = i.length; o--; )
    i[o] && (i[o]._gsap || (i[o]._gsap = new n6(i[o], u))) || i.splice(o, 1);
  return i;
}, ol = function(i) {
  return i._gsap || n2(ea(i))[0]._gsap;
}, D5 = function(i, l, u) {
  return (u = i[l]) && Ct(u) ? i[l]() : W1(u) && i.getAttribute && i.getAttribute(l) || u;
}, gn = function(i, l) {
  return (i = i.split(",")).forEach(l) || i;
}, At = function(i) {
  return Math.round(i * 1e5) / 1e5 || 0;
}, yt = function(i) {
  return Math.round(i * 1e7) / 1e7 || 0;
}, or = function(i, l) {
  var u = l.charAt(0), o = parseFloat(l.substr(2));
  return i = parseFloat(i), u === "+" ? i + o : u === "-" ? i - o : u === "*" ? i * o : i / o;
}, u7 = function(i, l) {
  for (var u = l.length, o = 0; i.indexOf(l[o]) < 0 && ++o < u; )
    ;
  return o < u;
}, gs = function() {
  var i = wi.length, l = wi.slice(0), u, o;
  for (L1 = {}, wi.length = 0, u = 0; u < i; u++)
    o = l[u], o && o._lazy && (o.render(o._lazy[0], o._lazy[1], !0)._lazy = 0);
}, a2 = function(i) {
  return !!(i._initted || i._startAt || i.add);
}, N5 = function(i, l, u, o) {
  wi.length && !Wt && gs(), i.render(l, u, !!(Wt && l < 0 && a2(i))), wi.length && !Wt && gs();
}, k5 = function(i) {
  var l = parseFloat(i);
  return (l || l === 0) && (i + "").match(a7).length < 2 ? l : Qt(i) ? i.trim() : i;
}, F5 = function(i) {
  return i;
}, Hn = function(i, l) {
  for (var u in l)
    u in i || (i[u] = l[u]);
  return i;
}, s7 = function(i) {
  return function(l, u) {
    for (var o in u)
      o in l || o === "duration" && i || o === "ease" || (l[o] = u[o]);
  };
}, dr = function(i, l) {
  for (var u in l)
    i[u] = l[u];
  return i;
}, Kd = function c(i, l) {
  for (var u in l)
    u !== "__proto__" && u !== "constructor" && u !== "prototype" && (i[u] = za(l[u]) ? c(i[u] || (i[u] = {}), l[u]) : l[u]);
  return i;
}, ys = function(i, l) {
  var u = {}, o;
  for (o in i)
    o in l || (u[o] = i[o]);
  return u;
}, Su = function(i) {
  var l = i.parent || vt, u = i.keyframes ? s7(en(i.keyframes)) : Hn;
  if (pn(i.inherit))
    for (; l; )
      u(i, l.vars.defaults), l = l.parent || l._dp;
  return i;
}, o7 = function(i, l) {
  for (var u = i.length, o = u === l.length; o && u-- && i[u] === l[u]; )
    ;
  return u < 0;
}, U5 = function(i, l, u, o, f) {
  var d = i[o], h;
  if (f)
    for (h = l[f]; d && d[f] > h; )
      d = d._prev;
  return d ? (l._next = d._next, d._next = l) : (l._next = i[u], i[u] = l), l._next ? l._next._prev = l : i[o] = l, l._prev = d, l.parent = l._dp = i, l;
}, Es = function(i, l, u, o) {
  u === void 0 && (u = "_first"), o === void 0 && (o = "_last");
  var f = l._prev, d = l._next;
  f ? f._next = d : i[u] === l && (i[u] = d), d ? d._prev = f : i[o] === l && (i[o] = f), l._next = l._prev = l.parent = null;
}, Ai = function(i, l) {
  i.parent && (!l || i.parent.autoRemoveChildren) && i.parent.remove && i.parent.remove(i), i._act = 0;
}, cl = function(i, l) {
  if (i && (!l || l._end > i._dur || l._start < 0))
    for (var u = i; u; )
      u._dirty = 1, u = u.parent;
  return i;
}, c7 = function(i) {
  for (var l = i.parent; l && l.parent; )
    l._dirty = 1, l.totalDuration(), l = l.parent;
  return i;
}, D1 = function(i, l, u, o) {
  return i._startAt && (Wt ? i._startAt.revert(ds) : i.vars.immediateRender && !i.vars.autoRevert || i._startAt.render(l, !0, o));
}, f7 = function c(i) {
  return !i || i._ts && c(i.parent);
}, Xd = function(i) {
  return i._repeat ? mr(i._tTime, i = i.duration() + i._rDelay) * i : 0;
}, mr = function(i, l) {
  var u = Math.floor(i = yt(i / l));
  return i && u === i ? u - 1 : u;
}, vs = function(i, l) {
  return (i - l._start) * l._ts + (l._ts >= 0 ? 0 : l._dirty ? l.totalDuration() : l._tDur);
}, Rs = function(i) {
  return i._end = yt(i._start + (i._tDur / Math.abs(i._ts || i._rts || $e) || 0));
}, Ms = function(i, l) {
  var u = i._dp;
  return u && u.smoothChildTiming && i._ts && (i._start = yt(u._time - (i._ts > 0 ? l / i._ts : ((i._dirty ? i.totalDuration() : i._tDur) - l) / -i._ts)), Rs(i), u._dirty || cl(u, i)), i;
}, H5 = function(i, l) {
  var u;
  if ((l._time || !l._dur && l._initted || l._start < i._time && (l._dur || !l.add)) && (u = vs(i.rawTime(), l), (!l._dur || Nu(0, l.totalDuration(), u) - l._tTime > $e) && l.render(u, !0)), cl(i, l)._dp && i._initted && i._time >= i._dur && i._ts) {
    if (i._dur < i.duration())
      for (u = i; u._dp; )
        u.rawTime() >= 0 && u.totalTime(u._tTime), u = u._dp;
    i._zTime = -$e;
  }
}, Ta = function(i, l, u, o) {
  return l.parent && Ai(l), l._start = yt((Ka(u) ? u : !u && _s(l) && (!i._last || i._last._start >= i._time) ? i._last ? i._last._start : i._time : u || i !== vt ? Pn(i, u, l) : i._time) + l._delay), l._end = yt(l._start + (l.totalDuration() / Math.abs(l.timeScale()) || 0)), U5(i, l, "_first", "_last", i._sort ? "_start" : 0), _s(l) || (i._recent = l), o || H5(i, l), i._ts < 0 && Ms(i, i._tTime), i;
}, Q5 = function(i, l) {
  return (Un.ScrollTrigger || $1("scrollTrigger", l)) && Un.ScrollTrigger.create(l, i);
}, Y5 = function(i, l, u, o, f) {
  if (l2(i, l, f), !i._initted)
    return 1;
  if (!u && i._pt && !Wt && (i._dur && i.vars.lazy !== !1 || !i._dur && i.vars.lazy) && L5 !== Ln.frame)
    return wi.push(i), i._lazy = [f, o], 1;
}, d7 = function c(i) {
  var l = i.parent;
  return l && l._ts && l._initted && !l._lock && (l.rawTime() < 0 || c(l));
}, _s = function(i) {
  var l = i.data;
  return l === "isFromStart" || l === "isStart";
}, m7 = function(i, l, u, o) {
  var f = i.ratio, d = l < 0 || !l && (!i._start && d7(i) && !(!i._initted && _s(i)) || (i._ts < 0 || i._dp._ts < 0) && !_s(i)) ? 0 : 1, h = i._rDelay, p = 0, g, y, v;
  if (h && i._repeat && (p = Nu(0, i._tDur, l), y = mr(p, h), i._yoyo && y & 1 && (d = 1 - d), y !== mr(i._tTime, h) && (f = 1 - d, i.vars.repeatRefresh && i._initted && i.invalidate())), d !== f || Wt || o || i._zTime === $e || !l && i._zTime) {
    if (!i._initted && Y5(i, l, o, u, p))
      return;
    for (v = i._zTime, i._zTime = l || (u ? $e : 0), u || (u = l && !v), i.ratio = d, i._from && (d = 1 - d), i._time = 0, i._tTime = p, g = i._pt; g; )
      g.r(d, g.d), g = g._next;
    l < 0 && D1(i, l, u, !0), i._onUpdate && !u && Nn(i, "onUpdate"), p && i._repeat && !u && i.parent && Nn(i, "onRepeat"), (l >= i._tDur || l < 0) && i.ratio === d && (d && Ai(i, 1), !u && !Wt && (Nn(i, d ? "onComplete" : "onReverseComplete", !0), i._prom && i._prom()));
  } else i._zTime || (i._zTime = l);
}, h7 = function(i, l, u) {
  var o;
  if (u > l)
    for (o = i._first; o && o._start <= u; ) {
      if (o.data === "isPause" && o._start > l)
        return o;
      o = o._next;
    }
  else
    for (o = i._last; o && o._start >= u; ) {
      if (o.data === "isPause" && o._start < l)
        return o;
      o = o._prev;
    }
}, hr = function(i, l, u, o) {
  var f = i._repeat, d = yt(l) || 0, h = i._tTime / i._tDur;
  return h && !o && (i._time *= d / i._dur), i._dur = d, i._tDur = f ? f < 0 ? 1e10 : yt(d * (f + 1) + i._rDelay * f) : d, h > 0 && !o && Ms(i, i._tTime = i._tDur * h), i.parent && Rs(i), u || cl(i.parent, i), i;
}, Zd = function(i) {
  return i instanceof hn ? cl(i) : hr(i, i._dur);
}, p7 = {
  _start: 0,
  endTime: Ru,
  totalDuration: Ru
}, Pn = function c(i, l, u) {
  var o = i.labels, f = i._recent || p7, d = i.duration() >= $n ? f.endTime(!1) : i._dur, h, p, g;
  return Qt(l) && (isNaN(l) || l in o) ? (p = l.charAt(0), g = l.substr(-1) === "%", h = l.indexOf("="), p === "<" || p === ">" ? (h >= 0 && (l = l.replace(/=/, "")), (p === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(l.substr(1)) || 0) * (g ? (h < 0 ? f : u).totalDuration() / 100 : 1)) : h < 0 ? (l in o || (o[l] = d), o[l]) : (p = parseFloat(l.charAt(h - 1) + l.substr(h + 1)), g && u && (p = p / 100 * (en(u) ? u[0] : u).totalDuration()), h > 1 ? c(i, l.substr(0, h - 1), u) + p : d + p)) : l == null ? d : +l;
}, Cu = function(i, l, u) {
  var o = Ka(l[1]), f = (o ? 2 : 1) + (i < 2 ? 0 : 1), d = l[f], h, p;
  if (o && (d.duration = l[1]), d.parent = u, i) {
    for (h = d, p = u; p && !("immediateRender" in h); )
      h = p.vars.defaults || {}, p = pn(p.vars.inherit) && p.parent;
    d.immediateRender = pn(h.immediateRender), i < 2 ? d.runBackwards = 1 : d.startAt = l[f - 1];
  }
  return new Lt(l[0], d, l[f + 1]);
}, Mi = function(i, l) {
  return i || i === 0 ? l(i) : l;
}, Nu = function(i, l, u) {
  return u < i ? i : u > l ? l : u;
}, $t = function(i, l) {
  return !Qt(i) || !(l = i7.exec(i)) ? "" : l[1];
}, g7 = function(i, l, u) {
  return Mi(u, function(o) {
    return Nu(i, l, o);
  });
}, N1 = [].slice, q5 = function(i, l) {
  return i && za(i) && "length" in i && (!l && !i.length || i.length - 1 in i && za(i[0])) && !i.nodeType && i !== Ca;
}, y7 = function(i, l, u) {
  return u === void 0 && (u = []), i.forEach(function(o) {
    var f;
    return Qt(o) && !l || q5(o, 1) ? (f = u).push.apply(f, ea(o)) : u.push(o);
  }) || u;
}, ea = function(i, l, u) {
  return dt && !l && dt.selector ? dt.selector(i) : Qt(i) && !u && (B1 || !pr()) ? N1.call((l || P1).querySelectorAll(i), 0) : en(i) ? y7(i, u) : q5(i) ? N1.call(i, 0) : i ? [i] : [];
}, k1 = function(i) {
  return i = ea(i)[0] || Eu("Invalid scope") || {}, function(l) {
    var u = i.current || i.nativeElement || i;
    return ea(l, u.querySelectorAll ? u : u === i ? Eu("Invalid scope") || P1.createElement("div") : i);
  };
}, V5 = function(i) {
  return i.sort(function() {
    return 0.5 - Math.random();
  });
}, G5 = function(i) {
  if (Ct(i))
    return i;
  var l = za(i) ? i : {
    each: i
  }, u = fl(l.ease), o = l.from || 0, f = parseFloat(l.base) || 0, d = {}, h = o > 0 && o < 1, p = isNaN(o) || h, g = l.axis, y = o, v = o;
  return Qt(o) ? y = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[o] || 0 : !h && p && (y = o[0], v = o[1]), function(b, T, E) {
    var S = (E || l).length, A = d[S], k, U, D, q, H, J, F, V, K;
    if (!A) {
      if (K = l.grid === "auto" ? 0 : (l.grid || [1, $n])[1], !K) {
        for (F = -$n; F < (F = E[K++].getBoundingClientRect().left) && K < S; )
          ;
        K < S && K--;
      }
      for (A = d[S] = [], k = p ? Math.min(K, S) * y - 0.5 : o % K, U = K === $n ? 0 : p ? S * v / K - 0.5 : o / K | 0, F = 0, V = $n, J = 0; J < S; J++)
        D = J % K - k, q = U - (J / K | 0), A[J] = H = g ? Math.abs(g === "y" ? q : D) : A5(D * D + q * q), H > F && (F = H), H < V && (V = H);
      o === "random" && V5(A), A.max = F - V, A.min = V, A.v = S = (parseFloat(l.amount) || parseFloat(l.each) * (K > S ? S - 1 : g ? g === "y" ? S / K : K : Math.max(K, S / K)) || 0) * (o === "edges" ? -1 : 1), A.b = S < 0 ? f - S : f, A.u = $t(l.amount || l.each) || 0, u = u && S < 0 ? M7(u) : u;
    }
    return S = (A[b] - A.min) / A.max || 0, yt(A.b + (u ? u(S) : S) * A.v) + A.u;
  };
}, F1 = function(i) {
  var l = Math.pow(10, ((i + "").split(".")[1] || "").length);
  return function(u) {
    var o = yt(Math.round(parseFloat(u) / i) * i * l);
    return (o - o % 1) / l + (Ka(u) ? 0 : $t(u));
  };
}, K5 = function(i, l) {
  var u = en(i), o, f;
  return !u && za(i) && (o = u = i.radius || $n, i.values ? (i = ea(i.values), (f = !Ka(i[0])) && (o *= o)) : i = F1(i.increment)), Mi(l, u ? Ct(i) ? function(d) {
    return f = i(d), Math.abs(f - d) <= o ? f : d;
  } : function(d) {
    for (var h = parseFloat(f ? d.x : d), p = parseFloat(f ? d.y : 0), g = $n, y = 0, v = i.length, b, T; v--; )
      f ? (b = i[v].x - h, T = i[v].y - p, b = b * b + T * T) : b = Math.abs(i[v] - h), b < g && (g = b, y = v);
    return y = !o || g <= o ? i[y] : d, f || y === d || Ka(d) ? y : y + $t(d);
  } : F1(i));
}, X5 = function(i, l, u, o) {
  return Mi(en(i) ? !l : u === !0 ? !!(u = 0) : !o, function() {
    return en(i) ? i[~~(Math.random() * i.length)] : (u = u || 1e-5) && (o = u < 1 ? Math.pow(10, (u + "").length - 2) : 1) && Math.floor(Math.round((i - u / 2 + Math.random() * (l - i + u * 0.99)) / u) * u * o) / o;
  });
}, v7 = function() {
  for (var i = arguments.length, l = new Array(i), u = 0; u < i; u++)
    l[u] = arguments[u];
  return function(o) {
    return l.reduce(function(f, d) {
      return d(f);
    }, o);
  };
}, _7 = function(i, l) {
  return function(u) {
    return i(parseFloat(u)) + (l || $t(u));
  };
}, x7 = function(i, l, u) {
  return J5(i, l, 0, 1, u);
}, Z5 = function(i, l, u) {
  return Mi(u, function(o) {
    return i[~~l(o)];
  });
}, b7 = function c(i, l, u) {
  var o = l - i;
  return en(i) ? Z5(i, c(0, i.length), l) : Mi(u, function(f) {
    return (o + (f - i) % o) % o + i;
  });
}, S7 = function c(i, l, u) {
  var o = l - i, f = o * 2;
  return en(i) ? Z5(i, c(0, i.length - 1), l) : Mi(u, function(d) {
    return d = (f + (d - i) % f) % f || 0, i + (d > o ? f - d : d);
  });
}, Mu = function(i) {
  return i.replace(t7, function(l) {
    var u = l.indexOf("[") + 1, o = l.substring(u || 7, u ? l.indexOf("]") : l.length - 1).split(n7);
    return X5(u ? o : +o[0], u ? 0 : +o[1], +o[2] || 1e-5);
  });
}, J5 = function(i, l, u, o, f) {
  var d = l - i, h = o - u;
  return Mi(f, function(p) {
    return u + ((p - i) / d * h || 0);
  });
}, C7 = function c(i, l, u, o) {
  var f = isNaN(i + l) ? 0 : function(T) {
    return (1 - T) * i + T * l;
  };
  if (!f) {
    var d = Qt(i), h = {}, p, g, y, v, b;
    if (u === !0 && (o = 1) && (u = null), d)
      i = {
        p: i
      }, l = {
        p: l
      };
    else if (en(i) && !en(l)) {
      for (y = [], v = i.length, b = v - 2, g = 1; g < v; g++)
        y.push(c(i[g - 1], i[g]));
      v--, f = function(E) {
        E *= v;
        var S = Math.min(b, ~~E);
        return y[S](E - S);
      }, u = l;
    } else o || (i = dr(en(i) ? [] : {}, i));
    if (!y) {
      for (p in l)
        i2.call(h, i, p, "get", l[p]);
      f = function(E) {
        return s2(E, h) || (d ? i.p : i);
      };
    }
  }
  return Mi(u, f);
}, Jd = function(i, l, u) {
  var o = i.labels, f = $n, d, h, p;
  for (d in o)
    h = o[d] - l, h < 0 == !!u && h && f > (h = Math.abs(h)) && (p = d, f = h);
  return p;
}, Nn = function(i, l, u) {
  var o = i.vars, f = o[l], d = dt, h = i._ctx, p, g, y;
  if (f)
    return p = o[l + "Params"], g = o.callbackScope || i, u && wi.length && gs(), h && (dt = h), y = p ? f.apply(g, p) : f.call(g), dt = d, y;
}, yu = function(i) {
  return Ai(i), i.scrollTrigger && i.scrollTrigger.kill(!!Wt), i.progress() < 1 && Nn(i, "onInterrupt"), i;
}, sr, W5 = [], I5 = function(i) {
  if (i)
    if (i = !i.name && i.default || i, I1() || i.headless) {
      var l = i.name, u = Ct(i), o = l && !u && i.init ? function() {
        this._props = [];
      } : i, f = {
        init: Ru,
        render: s2,
        add: i2,
        kill: H7,
        modifier: U7,
        rawVars: 0
      }, d = {
        targetTest: 0,
        get: 0,
        getSetter: u2,
        aliases: {},
        register: 0
      };
      if (pr(), i !== o) {
        if (Bn[l])
          return;
        Hn(o, Hn(ys(i, f), d)), dr(o.prototype, dr(f, ys(i, d))), Bn[o.prop = l] = o, i.targetTest && (ms.push(o), e2[l] = 1), l = (l === "css" ? "CSS" : l.charAt(0).toUpperCase() + l.substr(1)) + "Plugin";
      }
      B5(l, o), i.register && i.register(_n, o, yn);
    } else
      W5.push(i);
}, it = 255, vu = {
  aqua: [0, it, it],
  lime: [0, it, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, it],
  navy: [0, 0, 128],
  white: [it, it, it],
  olive: [128, 128, 0],
  yellow: [it, it, 0],
  orange: [it, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [it, 0, 0],
  pink: [it, 192, 203],
  cyan: [0, it, it],
  transparent: [it, it, it, 0]
}, _1 = function(i, l, u) {
  return i += i < 0 ? 1 : i > 1 ? -1 : 0, (i * 6 < 1 ? l + (u - l) * i * 6 : i < 0.5 ? u : i * 3 < 2 ? l + (u - l) * (2 / 3 - i) * 6 : l) * it + 0.5 | 0;
}, P5 = function(i, l, u) {
  var o = i ? Ka(i) ? [i >> 16, i >> 8 & it, i & it] : 0 : vu.black, f, d, h, p, g, y, v, b, T, E;
  if (!o) {
    if (i.substr(-1) === "," && (i = i.substr(0, i.length - 1)), vu[i])
      o = vu[i];
    else if (i.charAt(0) === "#") {
      if (i.length < 6 && (f = i.charAt(1), d = i.charAt(2), h = i.charAt(3), i = "#" + f + f + d + d + h + h + (i.length === 5 ? i.charAt(4) + i.charAt(4) : "")), i.length === 9)
        return o = parseInt(i.substr(1, 6), 16), [o >> 16, o >> 8 & it, o & it, parseInt(i.substr(7), 16) / 255];
      i = parseInt(i.substr(1), 16), o = [i >> 16, i >> 8 & it, i & it];
    } else if (i.substr(0, 3) === "hsl") {
      if (o = E = i.match(Vd), !l)
        p = +o[0] % 360 / 360, g = +o[1] / 100, y = +o[2] / 100, d = y <= 0.5 ? y * (g + 1) : y + g - y * g, f = y * 2 - d, o.length > 3 && (o[3] *= 1), o[0] = _1(p + 1 / 3, f, d), o[1] = _1(p, f, d), o[2] = _1(p - 1 / 3, f, d);
      else if (~i.indexOf("="))
        return o = i.match(R5), u && o.length < 4 && (o[3] = 1), o;
    } else
      o = i.match(Vd) || vu.transparent;
    o = o.map(Number);
  }
  return l && !E && (f = o[0] / it, d = o[1] / it, h = o[2] / it, v = Math.max(f, d, h), b = Math.min(f, d, h), y = (v + b) / 2, v === b ? p = g = 0 : (T = v - b, g = y > 0.5 ? T / (2 - v - b) : T / (v + b), p = v === f ? (d - h) / T + (d < h ? 6 : 0) : v === d ? (h - f) / T + 2 : (f - d) / T + 4, p *= 60), o[0] = ~~(p + 0.5), o[1] = ~~(g * 100 + 0.5), o[2] = ~~(y * 100 + 0.5)), u && o.length < 4 && (o[3] = 1), o;
}, $5 = function(i) {
  var l = [], u = [], o = -1;
  return i.split(zi).forEach(function(f) {
    var d = f.match(ur) || [];
    l.push.apply(l, d), u.push(o += d.length + 1);
  }), l.c = u, l;
}, Wd = function(i, l, u) {
  var o = "", f = (i + o).match(zi), d = l ? "hsla(" : "rgba(", h = 0, p, g, y, v;
  if (!f)
    return i;
  if (f = f.map(function(b) {
    return (b = P5(b, l, 1)) && d + (l ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), u && (y = $5(i), p = u.c, p.join(o) !== y.c.join(o)))
    for (g = i.replace(zi, "1").split(ur), v = g.length - 1; h < v; h++)
      o += g[h] + (~p.indexOf(h) ? f.shift() || d + "0,0,0,0)" : (y.length ? y : f.length ? f : u).shift());
  if (!g)
    for (g = i.split(zi), v = g.length - 1; h < v; h++)
      o += g[h] + f[h];
  return o + g[v];
}, zi = (function() {
  var c = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", i;
  for (i in vu)
    c += "|" + i + "\\b";
  return new RegExp(c + ")", "gi");
})(), T7 = /hsl[a]?\(/, e6 = function(i) {
  var l = i.join(" "), u;
  if (zi.lastIndex = 0, zi.test(l))
    return u = T7.test(l), i[1] = Wd(i[1], u), i[0] = Wd(i[0], u, $5(i[1])), !0;
}, Ou, Ln = (function() {
  var c = Date.now, i = 500, l = 33, u = c(), o = u, f = 1e3 / 240, d = f, h = [], p, g, y, v, b, T, E = function S(A) {
    var k = c() - o, U = A === !0, D, q, H, J;
    if ((k > i || k < 0) && (u += k - l), o += k, H = o - u, D = H - d, (D > 0 || U) && (J = ++v.frame, b = H - v.time * 1e3, v.time = H = H / 1e3, d += D + (D >= f ? 0 : f - D), q = 1), U || (p = g(S)), q)
      for (T = 0; T < h.length; T++)
        h[T](H, b, J, A);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      E(!0);
    },
    deltaRatio: function(A) {
      return b / (1e3 / (A || 60));
    },
    wake: function() {
      O5 && (!B1 && I1() && (Ca = B1 = window, P1 = Ca.document || {}, Un.gsap = _n, (Ca.gsapVersions || (Ca.gsapVersions = [])).push(_n.version), j5(ps || Ca.GreenSockGlobals || !Ca.gsap && Ca || {}), W5.forEach(I5)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, p && v.sleep(), g = y || function(A) {
        return setTimeout(A, d - v.time * 1e3 + 1 | 0);
      }, Ou = 1, E(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(p), Ou = 0, g = Ru;
    },
    lagSmoothing: function(A, k) {
      i = A || 1 / 0, l = Math.min(k || 33, i);
    },
    fps: function(A) {
      f = 1e3 / (A || 240), d = v.time * 1e3 + f;
    },
    add: function(A, k, U) {
      var D = k ? function(q, H, J, F) {
        A(q, H, J, F), v.remove(D);
      } : A;
      return v.remove(A), h[U ? "unshift" : "push"](D), pr(), D;
    },
    remove: function(A, k) {
      ~(k = h.indexOf(A)) && h.splice(k, 1) && T >= k && T--;
    },
    _listeners: h
  }, v;
})(), pr = function() {
  return !Ou && Ln.wake();
}, Ne = {}, w7 = /^[\d.\-M][\d.\-,\s]/, z7 = /["']/g, A7 = function(i) {
  for (var l = {}, u = i.substr(1, i.length - 3).split(":"), o = u[0], f = 1, d = u.length, h, p, g; f < d; f++)
    p = u[f], h = f !== d - 1 ? p.lastIndexOf(",") : p.length, g = p.substr(0, h), l[o] = isNaN(g) ? g.replace(z7, "").trim() : +g, o = p.substr(h + 1).trim();
  return l;
}, E7 = function(i) {
  var l = i.indexOf("(") + 1, u = i.indexOf(")"), o = i.indexOf("(", l);
  return i.substring(l, ~o && o < u ? i.indexOf(")", u + 1) : u);
}, R7 = function(i) {
  var l = (i + "").split("("), u = Ne[l[0]];
  return u && l.length > 1 && u.config ? u.config.apply(null, ~i.indexOf("{") ? [A7(l[1])] : E7(i).split(",").map(k5)) : Ne._CE && w7.test(i) ? Ne._CE("", i) : u;
}, M7 = function(i) {
  return function(l) {
    return 1 - i(1 - l);
  };
}, fl = function(i, l) {
  return i && (Ct(i) ? i : Ne[i] || R7(i)) || l;
}, ml = function(i, l, u, o) {
  u === void 0 && (u = function(p) {
    return 1 - l(1 - p);
  }), o === void 0 && (o = function(p) {
    return p < 0.5 ? l(p * 2) / 2 : 1 - l((1 - p) * 2) / 2;
  });
  var f = {
    easeIn: l,
    easeOut: u,
    easeInOut: o
  }, d;
  return gn(i, function(h) {
    Ne[h] = Un[h] = f, Ne[d = h.toLowerCase()] = u;
    for (var p in f)
      Ne[d + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = Ne[h + "." + p] = f[p];
  }), f;
}, t6 = function(i) {
  return function(l) {
    return l < 0.5 ? (1 - i(1 - l * 2)) / 2 : 0.5 + i((l - 0.5) * 2) / 2;
  };
}, x1 = function c(i, l, u) {
  var o = l >= 1 ? l : 1, f = (u || (i ? 0.3 : 0.45)) / (l < 1 ? l : 1), d = f / j1 * (Math.asin(1 / o) || 0), h = function(y) {
    return y === 1 ? 1 : o * Math.pow(2, -10 * y) * e7((y - d) * f) + 1;
  }, p = i === "out" ? h : i === "in" ? function(g) {
    return 1 - h(1 - g);
  } : t6(h);
  return f = j1 / f, p.config = function(g, y) {
    return c(i, g, y);
  }, p;
}, b1 = function c(i, l) {
  l === void 0 && (l = 1.70158);
  var u = function(d) {
    return d ? --d * d * ((l + 1) * d + l) + 1 : 0;
  }, o = i === "out" ? u : i === "in" ? function(f) {
    return 1 - u(1 - f);
  } : t6(u);
  return o.config = function(f) {
    return c(i, f);
  }, o;
};
gn("Linear,Quad,Cubic,Quart,Quint,Strong", function(c, i) {
  var l = i < 5 ? i + 1 : i;
  ml(c + ",Power" + (l - 1), i ? function(u) {
    return Math.pow(u, l);
  } : function(u) {
    return u;
  }, function(u) {
    return 1 - Math.pow(1 - u, l);
  }, function(u) {
    return u < 0.5 ? Math.pow(u * 2, l) / 2 : 1 - Math.pow((1 - u) * 2, l) / 2;
  });
});
Ne.Linear.easeNone = Ne.none = Ne.Linear.easeIn;
ml("Elastic", x1("in"), x1("out"), x1());
(function(c, i) {
  var l = 1 / i, u = 2 * l, o = 2.5 * l, f = function(h) {
    return h < l ? c * h * h : h < u ? c * Math.pow(h - 1.5 / i, 2) + 0.75 : h < o ? c * (h -= 2.25 / i) * h + 0.9375 : c * Math.pow(h - 2.625 / i, 2) + 0.984375;
  };
  ml("Bounce", function(d) {
    return 1 - f(1 - d);
  }, f);
})(7.5625, 2.75);
ml("Expo", function(c) {
  return Math.pow(2, 10 * (c - 1)) * c + c * c * c * c * c * c * (1 - c);
});
ml("Circ", function(c) {
  return -(A5(1 - c * c) - 1);
});
ml("Sine", function(c) {
  return c === 1 ? 1 : -$8(c * I8) + 1;
});
ml("Back", b1("in"), b1("out"), b1());
Ne.SteppedEase = Ne.steps = Un.SteppedEase = {
  config: function(i, l) {
    i === void 0 && (i = 1);
    var u = 1 / i, o = i + (l ? 0 : 1), f = l ? 1 : 0, d = 1 - $e;
    return function(h) {
      return ((o * Nu(0, d, h) | 0) + f) * u;
    };
  }
};
Au.ease = Ne["quad.out"];
gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(c) {
  return t2 += c + "," + c + "Params,";
});
var n6 = function(i, l) {
  this.id = P8++, i._gsap = this, this.target = i, this.harness = l, this.get = l ? l.get : D5, this.set = l ? l.getSetter : u2;
}, ju = /* @__PURE__ */ (function() {
  function c(l) {
    this.vars = l, this._delay = +l.delay || 0, (this._repeat = l.repeat === 1 / 0 ? -2 : l.repeat || 0) && (this._rDelay = l.repeatDelay || 0, this._yoyo = !!l.yoyo || !!l.yoyoEase), this._ts = 1, hr(this, +l.duration, 1, 1), this.data = l.data, dt && (this._ctx = dt, dt.data.push(this)), Ou || Ln.wake();
  }
  var i = c.prototype;
  return i.delay = function(u) {
    return u || u === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + u - this._delay), this._delay = u, this) : this._delay;
  }, i.duration = function(u) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? u + (u + this._rDelay) * this._repeat : u) : this.totalDuration() && this._dur;
  }, i.totalDuration = function(u) {
    return arguments.length ? (this._dirty = 0, hr(this, this._repeat < 0 ? u : (u - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, i.totalTime = function(u, o) {
    if (pr(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for (Ms(this, u), !f._dp || f.parent || H5(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && u < this._tDur || this._ts < 0 && u > 0 || !this._tDur && !u) && Ta(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== u || !this._dur && !o || this._initted && Math.abs(this._zTime) === $e || !this._initted && this._dur && u || !u && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = u), N5(this, u, o)), this;
  }, i.time = function(u, o) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), u + Xd(this)) % (this._dur + this._rDelay) || (u ? this._dur : 0), o) : this._time;
  }, i.totalProgress = function(u, o) {
    return arguments.length ? this.totalTime(this.totalDuration() * u, o) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, i.progress = function(u, o) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - u : u) + Xd(this), o) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, i.iteration = function(u, o) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (u - 1) * f, o) : this._repeat ? mr(this._tTime, f) + 1 : 1;
  }, i.timeScale = function(u, o) {
    if (!arguments.length)
      return this._rts === -$e ? 0 : this._rts;
    if (this._rts === u)
      return this;
    var f = this.parent && this._ts ? vs(this.parent._time, this) : this._tTime, d = this._rts < 0;
    this._rts = +u || 0, this._ts = this._ps || u === -$e ? 0 : this._rts;
    var h = this.totalDuration();
    return (d !== this._rts < 0 || f > 0 && f < h) && this.totalTime(Nu(-Math.abs(this._delay), h, f), o !== !1), Rs(this), c7(this);
  }, i.paused = function(u) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== u)
      if (this._ps = u, u)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        pr(), this._ts = this._rts;
        var o = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== $e, d;
        if (f)
          for (this._tTime -= $e, d = this._first; d; ) {
            if (!d._dur && d._zTime < 0 && d._ts && d._start <= o + $e) {
              f = !1;
              break;
            }
            d = d._next;
          }
        this.totalTime(o, f);
      }
    return this;
  }, i.startTime = function(u) {
    if (arguments.length) {
      this._start = yt(u);
      var o = this.parent || this._dp;
      return o && (o._sort || !this.parent) && Ta(o, this, this._start - this._delay), this;
    }
    return this._start;
  }, i.endTime = function(u) {
    return this._start + (pn(u) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, i.rawTime = function(u) {
    var o = this.parent || this._dp;
    return o ? u && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? vs(o.rawTime(u), this) : this._tTime : this._tTime;
  }, i.revert = function(u) {
    u === void 0 && (u = r7);
    var o = Wt;
    return Wt = u, a2(this) && (this.timeline && this.timeline.revert(u), this.totalTime(-0.01, u.suppressEvents)), this.data !== "nested" && u.kill !== !1 && this.kill(), Wt = o, this;
  }, i.globalTime = function(u) {
    for (var o = this, f = arguments.length ? u : o.rawTime(); o; )
      f = o._start + f / (Math.abs(o._ts) || 1), o = o._dp;
    return !this.parent && this._sat ? this._sat.globalTime(u) : f;
  }, i.repeat = function(u) {
    return arguments.length ? (this._repeat = u === 1 / 0 ? -2 : u, Zd(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, i.repeatDelay = function(u) {
    if (arguments.length) {
      var o = this._time;
      return this._rDelay = u, Zd(this), o ? this.time(o) : this;
    }
    return this._rDelay;
  }, i.yoyo = function(u) {
    return arguments.length ? (this._yoyo = u, this) : this._yoyo;
  }, i.seek = function(u, o) {
    return this.totalTime(Pn(this, u), pn(o));
  }, i.restart = function(u, o) {
    return this.play().totalTime(u ? -this._delay : 0, pn(o)), this._dur || (this._zTime = -$e), this;
  }, i.play = function(u, o) {
    return u != null && this.seek(u, o), this.reversed(!1).paused(!1);
  }, i.reverse = function(u, o) {
    return u != null && this.seek(u || this.totalDuration(), o), this.reversed(!0).paused(!1);
  }, i.pause = function(u, o) {
    return u != null && this.seek(u, o), this.paused(!0);
  }, i.resume = function() {
    return this.paused(!1);
  }, i.reversed = function(u) {
    return arguments.length ? (!!u !== this.reversed() && this.timeScale(-this._rts || (u ? -$e : 0)), this) : this._rts < 0;
  }, i.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -$e, this;
  }, i.isActive = function() {
    var u = this.parent || this._dp, o = this._start, f;
    return !!(!u || this._ts && this._initted && u.isActive() && (f = u.rawTime(!0)) >= o && f < this.endTime(!0) - $e);
  }, i.eventCallback = function(u, o, f) {
    var d = this.vars;
    return arguments.length > 1 ? (o ? (d[u] = o, f && (d[u + "Params"] = f), u === "onUpdate" && (this._onUpdate = o)) : delete d[u], this) : d[u];
  }, i.then = function(u) {
    var o = this, f = o._prom;
    return new Promise(function(d) {
      var h = Ct(u) ? u : F5, p = function() {
        var y = o.then;
        o.then = null, f && f(), Ct(h) && (h = h(o)) && (h.then || h === o) && (o.then = y), d(h), o.then = y;
      };
      o._initted && o.totalProgress() === 1 && o._ts >= 0 || !o._tTime && o._ts < 0 ? p() : o._prom = p;
    });
  }, i.kill = function() {
    yu(this);
  }, c;
})();
Hn(ju.prototype, {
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
  _zTime: -$e,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var hn = /* @__PURE__ */ (function(c) {
  z5(i, c);
  function i(u, o) {
    var f;
    return u === void 0 && (u = {}), f = c.call(this, u) || this, f.labels = {}, f.smoothChildTiming = !!u.smoothChildTiming, f.autoRemoveChildren = !!u.autoRemoveChildren, f._sort = pn(u.sortChildren), vt && Ta(u.parent || vt, Va(f), o), u.reversed && f.reverse(), u.paused && f.paused(!0), u.scrollTrigger && Q5(Va(f), u.scrollTrigger), f;
  }
  var l = i.prototype;
  return l.to = function(o, f, d) {
    return Cu(0, arguments, this), this;
  }, l.from = function(o, f, d) {
    return Cu(1, arguments, this), this;
  }, l.fromTo = function(o, f, d, h) {
    return Cu(2, arguments, this), this;
  }, l.set = function(o, f, d) {
    return f.duration = 0, f.parent = this, Su(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new Lt(o, f, Pn(this, d), 1), this;
  }, l.call = function(o, f, d) {
    return Ta(this, Lt.delayedCall(0, o, f), d);
  }, l.staggerTo = function(o, f, d, h, p, g, y) {
    return d.duration = f, d.stagger = d.stagger || h, d.onComplete = g, d.onCompleteParams = y, d.parent = this, new Lt(o, d, Pn(this, p)), this;
  }, l.staggerFrom = function(o, f, d, h, p, g, y) {
    return d.runBackwards = 1, Su(d).immediateRender = pn(d.immediateRender), this.staggerTo(o, f, d, h, p, g, y);
  }, l.staggerFromTo = function(o, f, d, h, p, g, y, v) {
    return h.startAt = d, Su(h).immediateRender = pn(h.immediateRender), this.staggerTo(o, f, h, p, g, y, v);
  }, l.render = function(o, f, d) {
    var h = this._time, p = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = o <= 0 ? 0 : yt(o), v = this._zTime < 0 != o < 0 && (this._initted || !g), b, T, E, S, A, k, U, D, q, H, J, F;
    if (this !== vt && y > p && o >= 0 && (y = p), y !== this._tTime || d || v) {
      if (h !== this._time && g && (y += this._time - h, o += this._time - h), b = y, q = this._start, D = this._ts, k = !D, v && (g || (h = this._zTime), (o || !f) && (this._zTime = o)), this._repeat) {
        if (J = this._yoyo, A = g + this._rDelay, this._repeat < -1 && o < 0)
          return this.totalTime(A * 100 + o, f, d);
        if (b = yt(y % A), y === p ? (S = this._repeat, b = g) : (H = yt(y / A), S = ~~H, S && S === H && (b = g, S--), b > g && (b = g)), H = mr(this._tTime, A), !h && this._tTime && H !== S && this._tTime - H * A - this._dur <= 0 && (H = S), J && S & 1 && (b = g - b, F = 1), S !== H && !this._lock) {
          var V = J && H & 1, K = V === (J && S & 1);
          if (S < H && (V = !V), h = V ? 0 : y % g ? g : y, this._lock = 1, this.render(h || (F ? 0 : yt(S * A)), f, !g)._lock = 0, this._tTime = y, !f && this.parent && Nn(this, "onRepeat"), this.vars.repeatRefresh && !F && (this.invalidate()._lock = 1, H = S), h && h !== this._time || k !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, p = this._tDur, K && (this._lock = 2, h = V ? g : -1e-4, this.render(h, !0), this.vars.repeatRefresh && !F && this.invalidate()), this._lock = 0, !this._ts && !k)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (U = h7(this, yt(h), yt(b)), U && (y -= b - (b = U._start))), this._tTime = y, this._time = b, this._act = !!D, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = o, h = 0), !h && y && g && !f && !H && (Nn(this, "onStart"), this._tTime !== y))
        return this;
      if (b >= h && o >= 0)
        for (T = this._first; T; ) {
          if (E = T._next, (T._act || b >= T._start) && T._ts && U !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (b - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (b - T._start) * T._ts, f, d), b !== this._time || !this._ts && !k) {
              U = 0, E && (y += this._zTime = -$e);
              break;
            }
          }
          T = E;
        }
      else {
        T = this._last;
        for (var P = o < 0 ? o : b; T; ) {
          if (E = T._prev, (T._act || P <= T._end) && T._ts && U !== T) {
            if (T.parent !== this)
              return this.render(o, f, d);
            if (T.render(T._ts > 0 ? (P - T._start) * T._ts : (T._dirty ? T.totalDuration() : T._tDur) + (P - T._start) * T._ts, f, d || Wt && a2(T)), b !== this._time || !this._ts && !k) {
              U = 0, E && (y += this._zTime = P ? -$e : $e);
              break;
            }
          }
          T = E;
        }
      }
      if (U && !f && (this.pause(), U.render(b >= h ? 0 : -$e)._zTime = b >= h ? 1 : -1, this._ts))
        return this._start = q, Rs(this), this.render(o, f, d);
      this._onUpdate && !f && Nn(this, "onUpdate", !0), (y === p && this._tTime >= this.totalDuration() || !y && h) && (q === this._start || Math.abs(D) !== Math.abs(this._ts)) && (this._lock || ((o || !g) && (y === p && this._ts > 0 || !y && this._ts < 0) && Ai(this, 1), !f && !(o < 0 && !h) && (y || h || !p) && (Nn(this, y === p && o >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < p && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, l.add = function(o, f) {
    var d = this;
    if (Ka(f) || (f = Pn(this, f, o)), !(o instanceof ju)) {
      if (en(o))
        return o.forEach(function(h) {
          return d.add(h, f);
        }), this;
      if (Qt(o))
        return this.addLabel(o, f);
      if (Ct(o))
        o = Lt.delayedCall(0, o);
      else
        return this;
    }
    return this !== o ? Ta(this, o, f) : this;
  }, l.getChildren = function(o, f, d, h) {
    o === void 0 && (o = !0), f === void 0 && (f = !0), d === void 0 && (d = !0), h === void 0 && (h = -$n);
    for (var p = [], g = this._first; g; )
      g._start >= h && (g instanceof Lt ? f && p.push(g) : (d && p.push(g), o && p.push.apply(p, g.getChildren(!0, f, d)))), g = g._next;
    return p;
  }, l.getById = function(o) {
    for (var f = this.getChildren(1, 1, 1), d = f.length; d--; )
      if (f[d].vars.id === o)
        return f[d];
  }, l.remove = function(o) {
    return Qt(o) ? this.removeLabel(o) : Ct(o) ? this.killTweensOf(o) : (o.parent === this && Es(this, o), o === this._recent && (this._recent = this._last), cl(this));
  }, l.totalTime = function(o, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = yt(Ln.time - (this._ts > 0 ? o / this._ts : (this.totalDuration() - o) / -this._ts))), c.prototype.totalTime.call(this, o, f), this._forcing = 0, this) : this._tTime;
  }, l.addLabel = function(o, f) {
    return this.labels[o] = Pn(this, f), this;
  }, l.removeLabel = function(o) {
    return delete this.labels[o], this;
  }, l.addPause = function(o, f, d) {
    var h = Lt.delayedCall(0, f || Ru, d);
    return h.data = "isPause", this._hasPause = 1, Ta(this, h, Pn(this, o));
  }, l.removePause = function(o) {
    var f = this._first;
    for (o = Pn(this, o); f; )
      f._start === o && f.data === "isPause" && Ai(f), f = f._next;
  }, l.killTweensOf = function(o, f, d) {
    for (var h = this.getTweensOf(o, d), p = h.length; p--; )
      Si !== h[p] && h[p].kill(o, f);
    return this;
  }, l.getTweensOf = function(o, f) {
    for (var d = [], h = ea(o), p = this._first, g = Ka(f), y; p; )
      p instanceof Lt ? u7(p._targets, h) && (g ? (!Si || p._initted && p._ts) && p.globalTime(0) <= f && p.globalTime(p.totalDuration()) > f : !f || p.isActive()) && d.push(p) : (y = p.getTweensOf(h, f)).length && d.push.apply(d, y), p = p._next;
    return d;
  }, l.tweenTo = function(o, f) {
    f = f || {};
    var d = this, h = Pn(d, o), p = f, g = p.startAt, y = p.onStart, v = p.onStartParams, b = p.immediateRender, T, E = Lt.to(d, Hn({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: h,
      overwrite: "auto",
      duration: f.duration || Math.abs((h - (g && "time" in g ? g.time : d._time)) / d.timeScale()) || $e,
      onStart: function() {
        if (d.pause(), !T) {
          var A = f.duration || Math.abs((h - (g && "time" in g ? g.time : d._time)) / d.timeScale());
          E._dur !== A && hr(E, A, 0, 1).render(E._time, !0, !0), T = 1;
        }
        y && y.apply(E, v || []);
      }
    }, f));
    return b ? E.render(0) : E;
  }, l.tweenFromTo = function(o, f, d) {
    return this.tweenTo(f, Hn({
      startAt: {
        time: Pn(this, o)
      }
    }, d));
  }, l.recent = function() {
    return this._recent;
  }, l.nextLabel = function(o) {
    return o === void 0 && (o = this._time), Jd(this, Pn(this, o));
  }, l.previousLabel = function(o) {
    return o === void 0 && (o = this._time), Jd(this, Pn(this, o), 1);
  }, l.currentLabel = function(o) {
    return arguments.length ? this.seek(o, !0) : this.previousLabel(this._time + $e);
  }, l.shiftChildren = function(o, f, d) {
    d === void 0 && (d = 0);
    var h = this._first, p = this.labels, g;
    for (o = yt(o); h; )
      h._start >= d && (h._start += o, h._end += o), h = h._next;
    if (f)
      for (g in p)
        p[g] >= d && (p[g] += o);
    return cl(this);
  }, l.invalidate = function(o) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(o), f = f._next;
    return c.prototype.invalidate.call(this, o);
  }, l.clear = function(o) {
    o === void 0 && (o = !0);
    for (var f = this._first, d; f; )
      d = f._next, this.remove(f), f = d;
    return this._dp && (this._time = this._tTime = this._pTime = 0), o && (this.labels = {}), cl(this);
  }, l.totalDuration = function(o) {
    var f = 0, d = this, h = d._last, p = $n, g, y, v;
    if (arguments.length)
      return d.timeScale((d._repeat < 0 ? d.duration() : d.totalDuration()) / (d.reversed() ? -o : o));
    if (d._dirty) {
      for (v = d.parent; h; )
        g = h._prev, h._dirty && h.totalDuration(), y = h._start, y > p && d._sort && h._ts && !d._lock ? (d._lock = 1, Ta(d, h, y - h._delay, 1)._lock = 0) : p = y, y < 0 && h._ts && (f -= y, (!v && !d._dp || v && v.smoothChildTiming) && (d._start += yt(y / d._ts), d._time -= y, d._tTime -= y), d.shiftChildren(-y, !1, -1 / 0), p = 0), h._end > f && h._ts && (f = h._end), h = g;
      hr(d, d === vt && d._time > f ? d._time : f, 1, 1), d._dirty = 0;
    }
    return d._tDur;
  }, i.updateRoot = function(o) {
    if (vt._ts && (N5(vt, vs(o, vt)), L5 = Ln.frame), Ln.frame >= Gd) {
      Gd += Fn.autoSleep || 120;
      var f = vt._first;
      if ((!f || !f._ts) && Fn.autoSleep && Ln._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || Ln.sleep();
      }
    }
  }, i;
})(ju);
Hn(hn.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var O7 = function(i, l, u, o, f, d, h) {
  var p = new yn(this._pt, i, l, 0, 1, u6, null, f), g = 0, y = 0, v, b, T, E, S, A, k, U;
  for (p.b = u, p.e = o, u += "", o += "", (k = ~o.indexOf("random(")) && (o = Mu(o)), d && (U = [u, o], d(U, i, l), u = U[0], o = U[1]), b = u.match(y1) || []; v = y1.exec(o); )
    E = v[0], S = o.substring(g, v.index), T ? T = (T + 1) % 5 : S.substr(-5) === "rgba(" && (T = 1), E !== b[y++] && (A = parseFloat(b[y - 1]) || 0, p._pt = {
      _next: p._pt,
      p: S || y === 1 ? S : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: A,
      c: E.charAt(1) === "=" ? or(A, E) - A : parseFloat(E) - A,
      m: T && T < 4 ? Math.round : 0
    }, g = y1.lastIndex);
  return p.c = g < o.length ? o.substring(g, o.length) : "", p.fp = h, (M5.test(o) || k) && (p.e = 0), this._pt = p, p;
}, i2 = function(i, l, u, o, f, d, h, p, g, y) {
  Ct(o) && (o = o(f || 0, i, d));
  var v = i[l], b = u !== "get" ? u : Ct(v) ? g ? i[l.indexOf("set") || !Ct(i["get" + l.substr(3)]) ? l : "get" + l.substr(3)](g) : i[l]() : v, T = Ct(v) ? g ? N7 : l6 : r2, E;
  if (Qt(o) && (~o.indexOf("random(") && (o = Mu(o)), o.charAt(1) === "=" && (E = or(b, o) + ($t(b) || 0), (E || E === 0) && (o = E))), !y || b !== o || U1)
    return !isNaN(b * o) && o !== "" ? (E = new yn(this._pt, i, l, +b || 0, o - (b || 0), typeof v == "boolean" ? F7 : r6, 0, T), g && (E.fp = g), h && E.modifier(h, this, i), this._pt = E) : (!v && !(l in i) && $1(l, o), O7.call(this, i, l, b, o, T, p || Fn.stringFilter, g));
}, j7 = function(i, l, u, o, f) {
  if (Ct(i) && (i = Tu(i, f, l, u, o)), !za(i) || i.style && i.nodeType || en(i) || E5(i))
    return Qt(i) ? Tu(i, f, l, u, o) : i;
  var d = {}, h;
  for (h in i)
    d[h] = Tu(i[h], f, l, u, o);
  return d;
}, a6 = function(i, l, u, o, f, d) {
  var h, p, g, y;
  if (Bn[i] && (h = new Bn[i]()).init(f, h.rawVars ? l[i] : j7(l[i], o, f, d, u), u, o, d) !== !1 && (u._pt = p = new yn(u._pt, f, i, 0, 1, h.render, h, 0, h.priority), u !== sr))
    for (g = u._ptLookup[u._targets.indexOf(f)], y = h._props.length; y--; )
      g[h._props[y]] = p;
  return h;
}, Si, U1, l2 = function c(i, l, u) {
  var o = i.vars, f = o.ease, d = o.startAt, h = o.immediateRender, p = o.lazy, g = o.onUpdate, y = o.runBackwards, v = o.yoyoEase, b = o.keyframes, T = o.autoRevert, E = i._dur, S = i._startAt, A = i._targets, k = i.parent, U = k && k.data === "nested" ? k.vars.targets : A, D = i._overwrite === "auto" && !J1, q = i.timeline, H = o.easeReverse || v, J, F, V, K, P, he, ue, se, de, ie, X, Z, ee;
  if (q && (!b || !f) && (f = "none"), i._ease = fl(f, Au.ease), i._rEase = H && (fl(H) || i._ease), i._from = !q && !!o.runBackwards, i._from && (i.ratio = 1), !q || b && !o.stagger) {
    if (se = A[0] ? ol(A[0]).harness : 0, Z = se && o[se.prop], J = ys(o, e2), S && (S._zTime < 0 && S.progress(1), l < 0 && y && h && !T ? S.render(-1, !0) : S.revert(y && E ? ds : l7), S._lazy = 0), d) {
      if (Ai(i._startAt = Lt.set(A, Hn({
        data: "isStart",
        overwrite: !1,
        parent: k,
        immediateRender: !0,
        lazy: !S && pn(p),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return Nn(i, "onUpdate");
        },
        stagger: 0
      }, d))), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (Wt || !h && !T) && i._startAt.revert(ds), h && E && l <= 0 && u <= 0) {
        l && (i._zTime = l);
        return;
      }
    } else if (y && E && !S) {
      if (l && (h = !1), V = Hn({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: h && !S && pn(p),
        immediateRender: h,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: k
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), Z && (V[se.prop] = Z), Ai(i._startAt = Lt.set(A, V)), i._startAt._dp = 0, i._startAt._sat = i, l < 0 && (Wt ? i._startAt.revert(ds) : i._startAt.render(-1, !0)), i._zTime = l, !h)
        c(i._startAt, $e, $e);
      else if (!l)
        return;
    }
    for (i._pt = i._ptCache = 0, p = E && pn(p) || p && !E, F = 0; F < A.length; F++) {
      if (P = A[F], ue = P._gsap || n2(A)[F]._gsap, i._ptLookup[F] = ie = {}, L1[ue.id] && wi.length && gs(), X = U === A ? F : U.indexOf(P), se && (de = new se()).init(P, Z || J, i, X, U) !== !1 && (i._pt = K = new yn(i._pt, P, de.name, 0, 1, de.render, de, 0, de.priority), de._props.forEach(function(xe) {
        ie[xe] = K;
      }), de.priority && (he = 1)), !se || Z)
        for (V in J)
          Bn[V] && (de = a6(V, J, i, X, P, U)) ? de.priority && (he = 1) : ie[V] = K = i2.call(i, P, V, "get", J[V], X, U, 0, o.stringFilter);
      i._op && i._op[F] && i.kill(P, i._op[F]), D && i._pt && (Si = i, vt.killTweensOf(P, ie, i.globalTime(l)), ee = !i.parent, Si = 0), i._pt && p && (L1[ue.id] = 1);
    }
    he && s6(i), i._onInit && i._onInit(i);
  }
  i._onUpdate = g, i._initted = (!i._op || i._pt) && !ee, b && l <= 0 && q.render($n, !0, !0);
}, B7 = function(i, l, u, o, f, d, h, p) {
  var g = (i._pt && i._ptCache || (i._ptCache = {}))[l], y, v, b, T;
  if (!g)
    for (g = i._ptCache[l] = [], b = i._ptLookup, T = i._targets.length; T--; ) {
      if (y = b[T][l], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== l && y.fp !== l; )
          y = y._next;
      if (!y)
        return U1 = 1, i.vars[l] = "+=0", l2(i, h), U1 = 0, p ? Eu(l + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (T = g.length; T--; )
    v = g[T], y = v._pt || v, y.s = (o || o === 0) && !f ? o : y.s + (o || 0) + d * y.c, y.c = u - y.s, v.e && (v.e = At(u) + $t(v.e)), v.b && (v.b = y.s + $t(v.b));
}, L7 = function(i, l) {
  var u = i[0] ? ol(i[0]).harness : 0, o = u && u.aliases, f, d, h, p;
  if (!o)
    return l;
  f = dr({}, l);
  for (d in o)
    if (d in f)
      for (p = o[d].split(","), h = p.length; h--; )
        f[p[h]] = f[d];
  return f;
}, D7 = function(i, l, u, o) {
  var f = l.ease || o || "power1.inOut", d, h;
  if (en(l))
    h = u[i] || (u[i] = []), l.forEach(function(p, g) {
      return h.push({
        t: g / (l.length - 1) * 100,
        v: p,
        e: f
      });
    });
  else
    for (d in l)
      h = u[d] || (u[d] = []), d === "ease" || h.push({
        t: parseFloat(i),
        v: l[d],
        e: f
      });
}, Tu = function(i, l, u, o, f) {
  return Ct(i) ? i.call(l, u, o, f) : Qt(i) && ~i.indexOf("random(") ? Mu(i) : i;
}, xs = t2 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", i6 = {};
gn(xs + ",id,stagger,delay,duration,paused,scrollTrigger", function(c) {
  return i6[c] = 1;
});
xs = xs.split(",");
var Lt = /* @__PURE__ */ (function(c) {
  z5(i, c);
  function i(u, o, f, d) {
    var h;
    typeof o == "number" && (f.duration = o, o = f, f = null), h = c.call(this, d ? o : Su(o)) || this;
    var p = h.vars, g = p.duration, y = p.delay, v = p.immediateRender, b = p.stagger, T = p.overwrite, E = p.keyframes, S = p.defaults, A = p.scrollTrigger, k = o.parent || vt, U = (en(u) || E5(u) ? Ka(u[0]) : "length" in o) ? [u] : ea(u), D, q, H, J, F, V, K, P;
    if (h._targets = U.length ? n2(U) : Eu("GSAP target " + u + " not found. https://gsap.com", !Fn.nullTargetWarn) || [], h._ptLookup = [], h._overwrite = T, E || b || rs(g) || rs(y)) {
      o = h.vars;
      var he = o.easeReverse || o.yoyoEase;
      if (D = h.timeline = new hn({
        data: "nested",
        defaults: S || {},
        targets: k && k.data === "nested" ? k.vars.targets : U
      }), D.kill(), D.parent = D._dp = Va(h), D._start = 0, b || rs(g) || rs(y)) {
        if (J = U.length, K = b && G5(b), za(b))
          for (F in b)
            ~xs.indexOf(F) && (P || (P = {}), P[F] = b[F]);
        for (q = 0; q < J; q++)
          H = ys(o, i6), H.stagger = 0, he && (H.easeReverse = he), P && dr(H, P), V = U[q], H.duration = +Tu(g, Va(h), q, V, U), H.delay = (+Tu(y, Va(h), q, V, U) || 0) - h._delay, !b && J === 1 && H.delay && (h._delay = y = H.delay, h._start += y, H.delay = 0), D.to(V, H, K ? K(q, V, U) : 0), D._ease = Ne.none;
        D.duration() ? g = y = 0 : h.timeline = 0;
      } else if (E) {
        Su(Hn(D.vars.defaults, {
          ease: "none"
        })), D._ease = fl(E.ease || o.ease || "none");
        var ue = 0, se, de, ie;
        if (en(E))
          E.forEach(function(X) {
            return D.to(U, X, ">");
          }), D.duration();
        else {
          H = {};
          for (F in E)
            F === "ease" || F === "easeEach" || D7(F, E[F], H, E.easeEach);
          for (F in H)
            for (se = H[F].sort(function(X, Z) {
              return X.t - Z.t;
            }), ue = 0, q = 0; q < se.length; q++)
              de = se[q], ie = {
                ease: de.e,
                duration: (de.t - (q ? se[q - 1].t : 0)) / 100 * g
              }, ie[F] = de.v, D.to(U, ie, ue), ue += ie.duration;
          D.duration() < g && D.to({}, {
            duration: g - D.duration()
          });
        }
      }
      g || h.duration(g = D.duration());
    } else
      h.timeline = 0;
    return T === !0 && !J1 && (Si = Va(h), vt.killTweensOf(U), Si = 0), Ta(k, Va(h), f), o.reversed && h.reverse(), o.paused && h.paused(!0), (v || !g && !E && h._start === yt(k._time) && pn(v) && f7(Va(h)) && k.data !== "nested") && (h._tTime = -$e, h.render(Math.max(0, -y) || 0)), A && Q5(Va(h), A), h;
  }
  var l = i.prototype;
  return l.render = function(o, f, d) {
    var h = this._time, p = this._tDur, g = this._dur, y = o < 0, v = o > p - $e && !y ? p : o < $e ? 0 : o, b, T, E, S, A, k, U, D;
    if (!g)
      m7(this, o, f, d);
    else if (v !== this._tTime || !o || d || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (b = v, D = this.timeline, this._repeat) {
        if (S = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(S * 100 + o, f, d);
        if (b = yt(v % S), v === p ? (E = this._repeat, b = g) : (A = yt(v / S), E = ~~A, E && E === A ? (b = g, E--) : b > g && (b = g)), k = this._yoyo && E & 1, k && (b = g - b), A = mr(this._tTime, S), b === h && !d && this._initted && E === A)
          return this._tTime = v, this;
        E !== A && this.vars.repeatRefresh && !k && !this._lock && b !== S && this._initted && (this._lock = d = 1, this.render(yt(S * E), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Y5(this, y ? o : b, d, f, v))
          return this._tTime = 0, this;
        if (h !== this._time && !(d && this.vars.repeatRefresh && E !== A))
          return this;
        if (g !== this._dur)
          return this.render(o, f, d);
      }
      if (this._rEase) {
        var q = b < h;
        if (q !== this._inv) {
          var H = q ? h : g - h;
          this._inv = q, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = h, this._invRecip = H ? (q ? -1 : 1) / H : 0, this._invScale = q ? -this.ratio : 1 - this.ratio, this._invEase = q ? this._rEase : this._ease;
        }
        this.ratio = U = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = U = this._ease(b / g);
      if (this._from && (this.ratio = U = 1 - U), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !h && v && !f && !A && (Nn(this, "onStart"), this._tTime !== v))
        return this;
      for (T = this._pt; T; )
        T.r(U, T.d), T = T._next;
      D && D.render(o < 0 ? o : D._dur * D._ease(b / this._dur), f, d) || this._startAt && (this._zTime = o), this._onUpdate && !f && (y && D1(this, o, f, d), Nn(this, "onUpdate")), this._repeat && E !== A && this.vars.onRepeat && !f && this.parent && Nn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (y && !this._onUpdate && D1(this, o, !0, !0), (o || !g) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Ai(this, 1), !f && !(y && !h) && (v || h || k) && (Nn(this, v === p ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < p && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, l.targets = function() {
    return this._targets;
  }, l.invalidate = function(o) {
    return (!o || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(o), c.prototype.invalidate.call(this, o);
  }, l.resetTo = function(o, f, d, h, p) {
    Ou || Ln.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || l2(this, g), y = this._ease(g / this._dur), B7(this, o, f, d, h, y, g, p) ? this.resetTo(o, f, d, h, 1) : (Ms(this, 0), this.parent || U5(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, l.kill = function(o, f) {
    if (f === void 0 && (f = "all"), !o && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? yu(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Wt), this;
    if (this.timeline) {
      var d = this.timeline.totalDuration();
      return this.timeline.killTweensOf(o, f, Si && Si.vars.overwrite !== !0)._first || yu(this), this.parent && d !== this.timeline.totalDuration() && hr(this, this._dur * this.timeline._tDur / d, 0, 1), this;
    }
    var h = this._targets, p = o ? ea(o) : h, g = this._ptLookup, y = this._pt, v, b, T, E, S, A, k;
    if ((!f || f === "all") && o7(h, p))
      return f === "all" && (this._pt = 0), yu(this);
    for (v = this._op = this._op || [], f !== "all" && (Qt(f) && (S = {}, gn(f, function(U) {
      return S[U] = 1;
    }), f = S), f = L7(h, f)), k = h.length; k--; )
      if (~p.indexOf(h[k])) {
        b = g[k], f === "all" ? (v[k] = f, E = b, T = {}) : (T = v[k] = v[k] || {}, E = f);
        for (S in E)
          A = b && b[S], A && ((!("kill" in A.d) || A.d.kill(S) === !0) && Es(this, A, "_pt"), delete b[S]), T !== "all" && (T[S] = 1);
      }
    return this._initted && !this._pt && y && yu(this), this;
  }, i.to = function(o, f) {
    return new i(o, f, arguments[2]);
  }, i.from = function(o, f) {
    return Cu(1, arguments);
  }, i.delayedCall = function(o, f, d, h) {
    return new i(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: o,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: d,
      onReverseCompleteParams: d,
      callbackScope: h
    });
  }, i.fromTo = function(o, f, d) {
    return Cu(2, arguments);
  }, i.set = function(o, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new i(o, f);
  }, i.killTweensOf = function(o, f, d) {
    return vt.killTweensOf(o, f, d);
  }, i;
})(ju);
Hn(Lt.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
gn("staggerTo,staggerFrom,staggerFromTo", function(c) {
  Lt[c] = function() {
    var i = new hn(), l = N1.call(arguments, 0);
    return l.splice(c === "staggerFromTo" ? 5 : 4, 0, 0), i[c].apply(i, l);
  };
});
var r2 = function(i, l, u) {
  return i[l] = u;
}, l6 = function(i, l, u) {
  return i[l](u);
}, N7 = function(i, l, u, o) {
  return i[l](o.fp, u);
}, k7 = function(i, l, u) {
  return i.setAttribute(l, u);
}, u2 = function(i, l) {
  return Ct(i[l]) ? l6 : W1(i[l]) && i.setAttribute ? k7 : r2;
}, r6 = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e6) / 1e6, l);
}, F7 = function(i, l) {
  return l.set(l.t, l.p, !!(l.s + l.c * i), l);
}, u6 = function(i, l) {
  var u = l._pt, o = "";
  if (!i && l.b)
    o = l.b;
  else if (i === 1 && l.e)
    o = l.e;
  else {
    for (; u; )
      o = u.p + (u.m ? u.m(u.s + u.c * i) : Math.round((u.s + u.c * i) * 1e4) / 1e4) + o, u = u._next;
    o += l.c;
  }
  l.set(l.t, l.p, o, l);
}, s2 = function(i, l) {
  for (var u = l._pt; u; )
    u.r(i, u.d), u = u._next;
}, U7 = function(i, l, u, o) {
  for (var f = this._pt, d; f; )
    d = f._next, f.p === o && f.modifier(i, l, u), f = d;
}, H7 = function(i) {
  for (var l = this._pt, u, o; l; )
    o = l._next, l.p === i && !l.op || l.op === i ? Es(this, l, "_pt") : l.dep || (u = 1), l = o;
  return !u;
}, Q7 = function(i, l, u, o) {
  o.mSet(i, l, o.m.call(o.tween, u, o.mt), o);
}, s6 = function(i) {
  for (var l = i._pt, u, o, f, d; l; ) {
    for (u = l._next, o = f; o && o.pr > l.pr; )
      o = o._next;
    (l._prev = o ? o._prev : d) ? l._prev._next = l : f = l, (l._next = o) ? o._prev = l : d = l, l = u;
  }
  i._pt = f;
}, yn = /* @__PURE__ */ (function() {
  function c(l, u, o, f, d, h, p, g, y) {
    this.t = u, this.s = f, this.c = d, this.p = o, this.r = h || r6, this.d = p || this, this.set = g || r2, this.pr = y || 0, this._next = l, l && (l._prev = this);
  }
  var i = c.prototype;
  return i.modifier = function(u, o, f) {
    this.mSet = this.mSet || this.set, this.set = Q7, this.m = u, this.mt = f, this.tween = o;
  }, c;
})();
gn(t2 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(c) {
  return e2[c] = 1;
});
Un.TweenMax = Un.TweenLite = Lt;
Un.TimelineLite = Un.TimelineMax = hn;
vt = new hn({
  sortChildren: !1,
  defaults: Au,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Fn.stringFilter = e6;
var dl = [], hs = {}, Y7 = [], Id = 0, q7 = 0, S1 = function(i) {
  return (hs[i] || Y7).map(function(l) {
    return l();
  });
}, Bu = function() {
  var i = Date.now(), l = [];
  i - Id > 2 && (S1("matchMediaInit"), dl.forEach(function(u) {
    var o = u.queries, f = u.conditions, d, h, p, g;
    for (h in o)
      d = Ca.matchMedia(o[h]).matches, d && (p = 1), d !== f[h] && (f[h] = d, g = 1);
    g && (u.revert(), p && l.push(u));
  }), S1("matchMediaRevert"), l.forEach(function(u) {
    return u.onMatch(u, function(o) {
      return u.add(null, o);
    });
  }), Id = i, S1("matchMedia"));
}, o6 = /* @__PURE__ */ (function() {
  function c(l, u) {
    this.selector = u && k1(u), this.data = [], this._r = [], this.isReverted = !1, this.id = q7++, l && this.add(l);
  }
  var i = c.prototype;
  return i.add = function(u, o, f) {
    Ct(u) && (f = o, o = u, u = Ct);
    var d = this, h = function() {
      var g = dt, y = d.selector, v;
      return g && g !== d && g.data.push(d), f && (d.selector = k1(f)), dt = d, v = o.apply(d, arguments), Ct(v) && d._r.push(v), dt = g, d.selector = y, d.isReverted = !1, v;
    };
    return d.last = h, u === Ct ? h(d, function(p) {
      return d.add(null, p);
    }) : u ? d[u] = h : h;
  }, i.ignore = function(u) {
    var o = dt;
    dt = null, u(this), dt = o;
  }, i.getTweens = function() {
    var u = [];
    return this.data.forEach(function(o) {
      return o instanceof c ? u.push.apply(u, o.getTweens()) : o instanceof Lt && !(o.parent && o.parent.data === "nested") && u.push(o);
    }), u;
  }, i.clear = function() {
    this._r.length = this.data.length = 0;
  }, i.kill = function(u, o) {
    var f = this;
    if (u ? (function() {
      for (var h = f.getTweens(), p = f.data.length, g; p--; )
        g = f.data[p], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(y) {
          return h.splice(h.indexOf(y), 1);
        }));
      for (h.map(function(y) {
        return {
          g: y._dur || y._delay || y._sat && !y._sat.vars.immediateRender ? y.globalTime(0) : -1 / 0,
          t: y
        };
      }).sort(function(y, v) {
        return v.g - y.g || -1 / 0;
      }).forEach(function(y) {
        return y.t.revert(u);
      }), p = f.data.length; p--; )
        g = f.data[p], g instanceof hn ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof Lt) && g.revert && g.revert(u);
      f._r.forEach(function(y) {
        return y(u, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(h) {
      return h.kill && h.kill();
    }), this.clear(), o) {
      for (var d = dl.length; d--; )
        dl[d].id === this.id && dl.splice(d, 1);
      this._mqs && this._mqs.forEach(function(h) {
        return h.removeListener ? h.removeListener(Bu) : h.removeEventListener("change", Bu);
      }), this._mqs = null;
    }
  }, i.revert = function(u) {
    this.kill(u || {});
  }, c;
})(), V7 = /* @__PURE__ */ (function() {
  function c(l) {
    this.contexts = [], this.scope = l, dt && dt.data.push(this);
  }
  var i = c.prototype;
  return i.add = function(u, o, f) {
    za(u) || (u = {
      matches: u
    });
    var d = new o6(0, f || this.scope), h = d.conditions = {}, p, g, y;
    dt && !d.selector && (d.selector = dt.selector), this.contexts.push(d), o = d.add("onMatch", o), d.queries = u;
    for (g in u)
      g === "all" ? y = 1 : (p = Ca.matchMedia(u[g]), p && (dl.indexOf(d) < 0 && dl.push(d), (h[g] = p.matches) && (y = 1), p.addListener ? p.addListener(Bu) : p.addEventListener("change", Bu), (d._mqs || (d._mqs = [])).push(p)));
    return y && o(d, function(v) {
      return d.add(null, v);
    }), this;
  }, i.revert = function(u) {
    this.kill(u || {});
  }, i.kill = function(u) {
    this.contexts.forEach(function(o) {
      return o.kill(u, !0);
    });
  }, c;
})(), bs = {
  registerPlugin: function() {
    for (var i = arguments.length, l = new Array(i), u = 0; u < i; u++)
      l[u] = arguments[u];
    l.forEach(function(o) {
      return I5(o);
    });
  },
  timeline: function(i) {
    return new hn(i);
  },
  getTweensOf: function(i, l) {
    return vt.getTweensOf(i, l);
  },
  getProperty: function(i, l, u, o) {
    Qt(i) && (i = ea(i)[0]);
    var f = ol(i || {}).get, d = u ? F5 : k5;
    return u === "native" && (u = ""), i && (l ? d((Bn[l] && Bn[l].get || f)(i, l, u, o)) : function(h, p, g) {
      return d((Bn[h] && Bn[h].get || f)(i, h, p, g));
    });
  },
  quickSetter: function(i, l, u) {
    if (i = ea(i), i.length > 1) {
      var o = i.map(function(y) {
        return _n.quickSetter(y, l, u);
      }), f = o.length;
      return function(y) {
        for (var v = f; v--; )
          o[v](y);
      };
    }
    i = i[0] || {};
    var d = Bn[l], h = ol(i), p = h.harness && (h.harness.aliases || {})[l] || l, g = d ? function(y) {
      var v = new d();
      sr._pt = 0, v.init(i, u ? y + u : y, sr, 0, [i]), v.render(1, v), sr._pt && s2(1, sr);
    } : h.set(i, p);
    return d ? g : function(y) {
      return g(i, p, u ? y + u : y, h, 1);
    };
  },
  quickTo: function(i, l, u) {
    var o, f = _n.to(i, Hn((o = {}, o[l] = "+=0.1", o.paused = !0, o.stagger = 0, o), u || {})), d = function(p, g, y) {
      return f.resetTo(l, p, g, y);
    };
    return d.tween = f, d;
  },
  isTweening: function(i) {
    return vt.getTweensOf(i, !0).length > 0;
  },
  defaults: function(i) {
    return i && i.ease && (i.ease = fl(i.ease, Au.ease)), Kd(Au, i || {});
  },
  config: function(i) {
    return Kd(Fn, i || {});
  },
  registerEffect: function(i) {
    var l = i.name, u = i.effect, o = i.plugins, f = i.defaults, d = i.extendTimeline;
    (o || "").split(",").forEach(function(h) {
      return h && !Bn[h] && !Un[h] && Eu(l + " effect requires " + h + " plugin.");
    }), v1[l] = function(h, p, g) {
      return u(ea(h), Hn(p || {}, f), g);
    }, d && (hn.prototype[l] = function(h, p, g) {
      return this.add(v1[l](h, za(p) ? p : (g = p) && {}, this), g);
    });
  },
  registerEase: function(i, l) {
    Ne[i] = fl(l);
  },
  parseEase: function(i, l) {
    return arguments.length ? fl(i, l) : Ne;
  },
  getById: function(i) {
    return vt.getById(i);
  },
  exportRoot: function(i, l) {
    i === void 0 && (i = {});
    var u = new hn(i), o, f;
    for (u.smoothChildTiming = pn(i.smoothChildTiming), vt.remove(u), u._dp = 0, u._time = u._tTime = vt._time, o = vt._first; o; )
      f = o._next, (l || !(!o._dur && o instanceof Lt && o.vars.onComplete === o._targets[0])) && Ta(u, o, o._start - o._delay), o = f;
    return Ta(vt, u, 0), u;
  },
  context: function(i, l) {
    return i ? new o6(i, l) : dt;
  },
  matchMedia: function(i) {
    return new V7(i);
  },
  matchMediaRefresh: function() {
    return dl.forEach(function(i) {
      var l = i.conditions, u, o;
      for (o in l)
        l[o] && (l[o] = !1, u = 1);
      u && i.revert();
    }) || Bu();
  },
  addEventListener: function(i, l) {
    var u = hs[i] || (hs[i] = []);
    ~u.indexOf(l) || u.push(l);
  },
  removeEventListener: function(i, l) {
    var u = hs[i], o = u && u.indexOf(l);
    o >= 0 && u.splice(o, 1);
  },
  utils: {
    wrap: b7,
    wrapYoyo: S7,
    distribute: G5,
    random: X5,
    snap: K5,
    normalize: x7,
    getUnit: $t,
    clamp: g7,
    splitColor: P5,
    toArray: ea,
    selector: k1,
    mapRange: J5,
    pipe: v7,
    unitize: _7,
    interpolate: C7,
    shuffle: V5
  },
  install: j5,
  effects: v1,
  ticker: Ln,
  updateRoot: hn.updateRoot,
  plugins: Bn,
  globalTimeline: vt,
  core: {
    PropTween: yn,
    globals: B5,
    Tween: Lt,
    Timeline: hn,
    Animation: ju,
    getCache: ol,
    _removeLinkedListItem: Es,
    reverting: function() {
      return Wt;
    },
    context: function(i) {
      return i && dt && (dt.data.push(i), i._ctx = dt), dt;
    },
    suppressOverwrites: function(i) {
      return J1 = i;
    }
  }
};
gn("to,from,fromTo,delayedCall,set,killTweensOf", function(c) {
  return bs[c] = Lt[c];
});
Ln.add(hn.updateRoot);
sr = bs.to({}, {
  duration: 0
});
var G7 = function(i, l) {
  for (var u = i._pt; u && u.p !== l && u.op !== l && u.fp !== l; )
    u = u._next;
  return u;
}, K7 = function(i, l) {
  var u = i._targets, o, f, d;
  for (o in l)
    for (f = u.length; f--; )
      d = i._ptLookup[f][o], d && (d = d.d) && (d._pt && (d = G7(d, o)), d && d.modifier && d.modifier(l[o], i, u[f], o));
}, C1 = function(i, l) {
  return {
    name: i,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(o, f, d) {
      d._onInit = function(h) {
        var p, g;
        if (Qt(f) && (p = {}, gn(f, function(y) {
          return p[y] = 1;
        }), f = p), l) {
          p = {};
          for (g in f)
            p[g] = l(f[g]);
          f = p;
        }
        K7(h, f);
      };
    }
  };
}, _n = bs.registerPlugin({
  name: "attr",
  init: function(i, l, u, o, f) {
    var d, h, p;
    this.tween = u;
    for (d in l)
      p = i.getAttribute(d) || "", h = this.add(i, "setAttribute", (p || 0) + "", l[d], o, f, 0, 0, d), h.op = d, h.b = p, this._props.push(d);
  },
  render: function(i, l) {
    for (var u = l._pt; u; )
      Wt ? u.set(u.t, u.p, u.b, u) : u.r(i, u.d), u = u._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(i, l) {
    for (var u = l.length; u--; )
      this.add(i, u, i[u] || 0, l[u], 0, 0, 0, 0, 0, 1);
  }
}, C1("roundProps", F1), C1("modifiers"), C1("snap", K5)) || bs;
Lt.version = hn.version = _n.version = "3.15.1";
O5 = 1;
I1() && pr();
Ne.Power0;
Ne.Power1;
Ne.Power2;
Ne.Power3;
Ne.Power4;
Ne.Linear;
Ne.Quad;
Ne.Cubic;
Ne.Quart;
Ne.Quint;
Ne.Strong;
Ne.Elastic;
Ne.Back;
Ne.SteppedEase;
Ne.Bounce;
Ne.Sine;
Ne.Expo;
Ne.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Pd, Ci, cr, o2, ul, $d, c2, X7 = function() {
  return typeof window < "u";
}, Xa = {}, rl = 180 / Math.PI, fr = Math.PI / 180, lr = Math.atan2, e5 = 1e8, f2 = /([A-Z])/g, Z7 = /(left|right|width|margin|padding|x)/i, J7 = /[\s,\(]\S/, wa = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, H1 = function(i, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, W7 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u, l);
}, I7 = function(i, l) {
  return l.set(l.t, l.p, i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, P7 = function(i, l) {
  return l.set(l.t, l.p, i === 1 ? l.e : i ? Math.round((l.s + l.c * i) * 1e4) / 1e4 + l.u : l.b, l);
}, $7 = function(i, l) {
  var u = l.s + l.c * i;
  l.set(l.t, l.p, ~~(u + (u < 0 ? -0.5 : 0.5)) + l.u, l);
}, c6 = function(i, l) {
  return l.set(l.t, l.p, i ? l.e : l.b, l);
}, f6 = function(i, l) {
  return l.set(l.t, l.p, i !== 1 ? l.b : l.e, l);
}, e9 = function(i, l, u) {
  return i.style[l] = u;
}, t9 = function(i, l, u) {
  return i.style.setProperty(l, u);
}, n9 = function(i, l, u) {
  return i._gsap[l] = u;
}, a9 = function(i, l, u) {
  return i._gsap.scaleX = i._gsap.scaleY = u;
}, i9 = function(i, l, u, o, f) {
  var d = i._gsap;
  d.scaleX = d.scaleY = u, d.renderTransform(f, d);
}, l9 = function(i, l, u, o, f) {
  var d = i._gsap;
  d[l] = u, d.renderTransform(f, d);
}, _t = "transform", vn = _t + "Origin", r9 = function c(i, l) {
  var u = this, o = this.target, f = o.style, d = o._gsap;
  if (i in Xa && f) {
    if (this.tfm = this.tfm || {}, i !== "transform")
      i = wa[i] || i, ~i.indexOf(",") ? i.split(",").forEach(function(h) {
        return u.tfm[h] = Ga(o, h);
      }) : this.tfm[i] = d.x ? d[i] : Ga(o, i), i === vn && (this.tfm.zOrigin = d.zOrigin);
    else
      return wa.transform.split(",").forEach(function(h) {
        return c.call(u, h, l);
      });
    if (this.props.indexOf(_t) >= 0)
      return;
    d.svg && (this.svgo = o.getAttribute("data-svg-origin"), this.props.push(vn, l, "")), i = _t;
  }
  (f || l) && this.props.push(i, l, f[i]);
}, d6 = function(i) {
  i.translate && (i.removeProperty("translate"), i.removeProperty("scale"), i.removeProperty("rotate"));
}, u9 = function() {
  var i = this.props, l = this.target, u = l.style, o = l._gsap, f, d;
  for (f = 0; f < i.length; f += 3)
    i[f + 1] ? i[f + 1] === 2 ? l[i[f]](i[f + 2]) : l[i[f]] = i[f + 2] : i[f + 2] ? u[i[f]] = i[f + 2] : u.removeProperty(i[f].substr(0, 2) === "--" ? i[f] : i[f].replace(f2, "-$1").toLowerCase());
  if (this.tfm) {
    for (d in this.tfm)
      o[d] = this.tfm[d];
    o.svg && (o.renderTransform(), l.setAttribute("data-svg-origin", this.svgo || "")), f = c2(), (!f || !f.isStart) && !u[_t] && (d6(u), o.zOrigin && u[vn] && (u[vn] += " " + o.zOrigin + "px", o.zOrigin = 0, o.renderTransform()), o.uncache = 1);
  }
}, m6 = function(i, l) {
  var u = {
    target: i,
    props: [],
    revert: u9,
    save: r9
  };
  return i._gsap || _n.core.getCache(i), l && i.style && i.nodeType && l.split(",").forEach(function(o) {
    return u.save(o);
  }), u;
}, h6, Q1 = function(i, l) {
  var u = Ci.createElementNS ? Ci.createElementNS((l || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), i) : Ci.createElement(i);
  return u && u.style ? u : Ci.createElement(i);
}, kn = function c(i, l, u) {
  var o = getComputedStyle(i);
  return o[l] || o.getPropertyValue(l.replace(f2, "-$1").toLowerCase()) || o.getPropertyValue(l) || !u && c(i, gr(l) || l, 1) || "";
}, t5 = "O,Moz,ms,Ms,Webkit".split(","), gr = function(i, l, u) {
  var o = l || ul, f = o.style, d = 5;
  if (i in f && !u)
    return i;
  for (i = i.charAt(0).toUpperCase() + i.substr(1); d-- && !(t5[d] + i in f); )
    ;
  return d < 0 ? null : (d === 3 ? "ms" : d >= 0 ? t5[d] : "") + i;
}, Y1 = function() {
  X7() && window.document && (Pd = window, Ci = Pd.document, cr = Ci.documentElement, ul = Q1("div") || {
    style: {}
  }, Q1("div"), _t = gr(_t), vn = _t + "Origin", ul.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", h6 = !!gr("perspective"), c2 = _n.core.reverting, o2 = 1);
}, n5 = function(i) {
  var l = i.ownerSVGElement, u = Q1("svg", l && l.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), o = i.cloneNode(!0), f;
  o.style.display = "block", u.appendChild(o), cr.appendChild(u);
  try {
    f = o.getBBox();
  } catch {
  }
  return u.removeChild(o), cr.removeChild(u), f;
}, a5 = function(i, l) {
  for (var u = l.length; u--; )
    if (i.hasAttribute(l[u]))
      return i.getAttribute(l[u]);
}, p6 = function(i) {
  var l, u;
  try {
    l = i.getBBox();
  } catch {
    l = n5(i), u = 1;
  }
  return l && (l.width || l.height) || u || (l = n5(i)), l && !l.width && !l.x && !l.y ? {
    x: +a5(i, ["x", "cx", "x1"]) || 0,
    y: +a5(i, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : l;
}, g6 = function(i) {
  return !!(i.getCTM && (!i.parentNode || i.ownerSVGElement) && p6(i));
}, Ei = function(i, l) {
  if (l) {
    var u = i.style, o;
    l in Xa && l !== vn && (l = _t), u.removeProperty ? (o = l.substr(0, 2), (o === "ms" || l.substr(0, 6) === "webkit") && (l = "-" + l), u.removeProperty(o === "--" ? l : l.replace(f2, "-$1").toLowerCase())) : u.removeAttribute(l);
  }
}, Ti = function(i, l, u, o, f, d) {
  var h = new yn(i._pt, l, u, 0, 1, d ? f6 : c6);
  return i._pt = h, h.b = o, h.e = f, i._props.push(u), h;
}, i5 = {
  deg: 1,
  rad: 1,
  turn: 1
}, s9 = {
  grid: 1,
  flex: 1
}, Ri = function c(i, l, u, o) {
  var f = parseFloat(u) || 0, d = (u + "").trim().substr((f + "").length) || "px", h = ul.style, p = Z7.test(l), g = i.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (p ? "Width" : "Height"), v = 100, b = o === "px", T = o === "%", E, S, A, k;
  if (o === d || !f || i5[o] || i5[d])
    return f;
  if (d !== "px" && !b && (f = c(i, l, u, "px")), k = i.getCTM && g6(i), (T || d === "%") && (Xa[l] || ~l.indexOf("adius")))
    return E = k ? i.getBBox()[p ? "width" : "height"] : i[y], At(T ? f / E * v : f / 100 * E);
  if (h[p ? "width" : "height"] = v + (b ? d : o), S = o !== "rem" && ~l.indexOf("adius") || o === "em" && i.appendChild && !g ? i : i.parentNode, k && (S = (i.ownerSVGElement || {}).parentNode), (!S || S === Ci || !S.appendChild) && (S = Ci.body), A = S._gsap, A && T && A.width && p && A.time === Ln.time && !A.uncache)
    return At(f / A.width * v);
  if (T && (l === "height" || l === "width")) {
    var U = i.style[l];
    i.style[l] = v + o, E = i[y], U ? i.style[l] = U : Ei(i, l);
  } else
    (T || d === "%") && !s9[kn(S, "display")] && (h.position = kn(i, "position")), S === i && (h.position = "static"), S.appendChild(ul), E = ul[y], S.removeChild(ul), h.position = "absolute";
  return p && T && (A = ol(S), A.time = Ln.time, A.width = S[y]), At(b ? E * f / v : E && f ? v / E * f : 0);
}, Ga = function(i, l, u, o) {
  var f;
  return o2 || Y1(), l in wa && l !== "transform" && (l = wa[l], ~l.indexOf(",") && (l = l.split(",")[0])), Xa[l] && l !== "transform" ? (f = Du(i, o), f = l !== "transformOrigin" ? f[l] : f.svg ? f.origin : Cs(kn(i, vn)) + " " + f.zOrigin + "px") : (f = i.style[l], (!f || f === "auto" || o || ~(f + "").indexOf("calc(")) && (f = Ss[l] && Ss[l](i, l, u) || kn(i, l) || D5(i, l) || (l === "opacity" ? 1 : 0))), u && !~(f + "").trim().indexOf(" ") ? Ri(i, l, f, u) + u : f;
}, o9 = function(i, l, u, o) {
  if (!u || u === "none") {
    var f = gr(l, i, 1), d = f && kn(i, f, 1);
    d && d !== u ? (l = f, u = d) : l === "borderColor" && (u = kn(i, "borderTopColor"));
  }
  var h = new yn(this._pt, i.style, l, 0, 1, u6), p = 0, g = 0, y, v, b, T, E, S, A, k, U, D, q, H;
  if (h.b = u, h.e = o, u += "", o += "", o.substring(0, 6) === "var(--" && (o = kn(i, o.substring(4, o.indexOf(")")))), o === "auto" && (S = i.style[l], i.style[l] = o, o = kn(i, l) || o, S ? i.style[l] = S : Ei(i, l)), y = [u, o], e6(y), u = y[0], o = y[1], b = u.match(ur) || [], H = o.match(ur) || [], H.length) {
    for (; v = ur.exec(o); )
      A = v[0], U = o.substring(p, v.index), E ? E = (E + 1) % 5 : (U.substr(-5) === "rgba(" || U.substr(-5) === "hsla(") && (E = 1), A !== (S = b[g++] || "") && (T = parseFloat(S) || 0, q = S.substr((T + "").length), A.charAt(1) === "=" && (A = or(T, A) + q), k = parseFloat(A), D = A.substr((k + "").length), p = ur.lastIndex - D.length, D || (D = D || Fn.units[l] || q, p === o.length && (o += D, h.e += D)), q !== D && (T = Ri(i, l, S, D) || 0), h._pt = {
        _next: h._pt,
        p: U || g === 1 ? U : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: T,
        c: k - T,
        m: E && E < 4 || l === "zIndex" ? Math.round : 0
      });
    h.c = p < o.length ? o.substring(p, o.length) : "";
  } else
    h.r = l === "display" && o === "none" ? f6 : c6;
  return M5.test(o) && (h.e = 0), this._pt = h, h;
}, l5 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, c9 = function(i) {
  var l = i.split(" "), u = l[0], o = l[1] || "50%";
  return (u === "top" || u === "bottom" || o === "left" || o === "right") && (i = u, u = o, o = i), l[0] = l5[u] || u, l[1] = l5[o] || o, l.join(" ");
}, f9 = function(i, l) {
  if (l.tween && l.tween._time === l.tween._dur) {
    var u = l.t, o = u.style, f = l.u, d = u._gsap, h, p, g;
    if (f === "all" || f === !0)
      o.cssText = "", p = 1;
    else
      for (f = f.split(","), g = f.length; --g > -1; )
        h = f[g], Xa[h] && (p = 1, h = h === "transformOrigin" ? vn : _t), Ei(u, h);
    p && (Ei(u, _t), d && (d.svg && u.removeAttribute("transform"), o.scale = o.rotate = o.translate = "none", Du(u, 1), d.uncache = 1, d6(o)));
  }
}, Ss = {
  clearProps: function(i, l, u, o, f) {
    if (f.data !== "isFromStart") {
      var d = i._pt = new yn(i._pt, l, u, 0, 0, f9);
      return d.u = o, d.pr = -10, d.tween = f, i._props.push(u), 1;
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
}, Lu = [1, 0, 0, 1, 0, 0], y6 = {}, v6 = function(i) {
  return i === "matrix(1, 0, 0, 1, 0, 0)" || i === "none" || !i;
}, r5 = function(i) {
  var l = kn(i, _t);
  return v6(l) ? Lu : l.substr(7).match(R5).map(At);
}, d2 = function(i, l) {
  var u = i._gsap || ol(i), o = i.style, f = r5(i), d, h, p, g;
  return u.svg && i.getAttribute("transform") ? (p = i.transform.baseVal.consolidate().matrix, f = [p.a, p.b, p.c, p.d, p.e, p.f], f.join(",") === "1,0,0,1,0,0" ? Lu : f) : (f === Lu && !i.offsetParent && i !== cr && !u.svg && (p = o.display, o.display = "block", d = i.parentNode, (!d || !i.offsetParent && !i.getBoundingClientRect().width) && (g = 1, h = i.nextElementSibling, cr.appendChild(i)), f = r5(i), p ? o.display = p : Ei(i, "display"), g && (h ? d.insertBefore(i, h) : d ? d.appendChild(i) : cr.removeChild(i))), l && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, q1 = function(i, l, u, o, f, d) {
  var h = i._gsap, p = f || d2(i, !0), g = h.xOrigin || 0, y = h.yOrigin || 0, v = h.xOffset || 0, b = h.yOffset || 0, T = p[0], E = p[1], S = p[2], A = p[3], k = p[4], U = p[5], D = l.split(" "), q = parseFloat(D[0]) || 0, H = parseFloat(D[1]) || 0, J, F, V, K;
  u ? p !== Lu && (F = T * A - E * S) && (V = q * (A / F) + H * (-S / F) + (S * U - A * k) / F, K = q * (-E / F) + H * (T / F) - (T * U - E * k) / F, q = V, H = K) : (J = p6(i), q = J.x + (~D[0].indexOf("%") ? q / 100 * J.width : q), H = J.y + (~(D[1] || D[0]).indexOf("%") ? H / 100 * J.height : H)), o || o !== !1 && h.smooth ? (k = q - g, U = H - y, h.xOffset = v + (k * T + U * S) - k, h.yOffset = b + (k * E + U * A) - U) : h.xOffset = h.yOffset = 0, h.xOrigin = q, h.yOrigin = H, h.smooth = !!o, h.origin = l, h.originIsAbsolute = !!u, i.style[vn] = "0px 0px", d && (Ti(d, h, "xOrigin", g, q), Ti(d, h, "yOrigin", y, H), Ti(d, h, "xOffset", v, h.xOffset), Ti(d, h, "yOffset", b, h.yOffset)), i.setAttribute("data-svg-origin", q + " " + H);
}, Du = function(i, l) {
  var u = i._gsap || new n6(i);
  if ("x" in u && !l && !u.uncache)
    return u;
  var o = i.style, f = u.scaleX < 0, d = "px", h = "deg", p = getComputedStyle(i), g = kn(i, vn) || "0", y, v, b, T, E, S, A, k, U, D, q, H, J, F, V, K, P, he, ue, se, de, ie, X, Z, ee, xe, ve, ct, ht, lt, w, G;
  return y = v = b = S = A = k = U = D = q = 0, T = E = 1, u.svg = !!(i.getCTM && g6(i)), p.translate && ((p.translate !== "none" || p.scale !== "none" || p.rotate !== "none") && (o[_t] = (p.translate !== "none" ? "translate3d(" + (p.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (p.rotate !== "none" ? "rotate(" + p.rotate + ") " : "") + (p.scale !== "none" ? "scale(" + p.scale.split(" ").join(",") + ") " : "") + (p[_t] !== "none" ? p[_t] : "")), o.scale = o.rotate = o.translate = "none"), F = d2(i, u.svg), u.svg && (u.uncache ? (ee = i.getBBox(), g = u.xOrigin - ee.x + "px " + (u.yOrigin - ee.y) + "px", Z = "") : Z = !l && i.getAttribute("data-svg-origin"), q1(i, Z || g, !!Z || u.originIsAbsolute, u.smooth !== !1, F)), H = u.xOrigin || 0, J = u.yOrigin || 0, F !== Lu && (he = F[0], ue = F[1], se = F[2], de = F[3], y = ie = F[4], v = X = F[5], F.length === 6 ? (T = Math.sqrt(he * he + ue * ue), E = Math.sqrt(de * de + se * se), S = he || ue ? lr(ue, he) * rl : 0, U = se || de ? lr(se, de) * rl + S : 0, U && (E *= Math.abs(Math.cos(U * fr))), u.svg && (y -= H - (H * he + J * se), v -= J - (H * ue + J * de))) : (G = F[6], lt = F[7], ve = F[8], ct = F[9], ht = F[10], w = F[11], y = F[12], v = F[13], b = F[14], V = lr(G, ht), A = V * rl, V && (K = Math.cos(-V), P = Math.sin(-V), Z = ie * K + ve * P, ee = X * K + ct * P, xe = G * K + ht * P, ve = ie * -P + ve * K, ct = X * -P + ct * K, ht = G * -P + ht * K, w = lt * -P + w * K, ie = Z, X = ee, G = xe), V = lr(-se, ht), k = V * rl, V && (K = Math.cos(-V), P = Math.sin(-V), Z = he * K - ve * P, ee = ue * K - ct * P, xe = se * K - ht * P, w = de * P + w * K, he = Z, ue = ee, se = xe), V = lr(ue, he), S = V * rl, V && (K = Math.cos(V), P = Math.sin(V), Z = he * K + ue * P, ee = ie * K + X * P, ue = ue * K - he * P, X = X * K - ie * P, he = Z, ie = ee), A && Math.abs(A) + Math.abs(S) > 359.9 && (A = S = 0, k = 180 - k), T = At(Math.sqrt(he * he + ue * ue + se * se)), E = At(Math.sqrt(X * X + G * G)), V = lr(ie, X), U = Math.abs(V) > 2e-4 ? V * rl : 0, q = w ? 1 / (w < 0 ? -w : w) : 0), u.svg && (Z = i.getAttribute("transform"), u.forceCSS = i.setAttribute("transform", "") || !v6(kn(i, _t)), Z && i.setAttribute("transform", Z))), Math.abs(U) > 90 && Math.abs(U) < 270 && (f ? (T *= -1, U += S <= 0 ? 180 : -180, S += S <= 0 ? 180 : -180) : (E *= -1, U += U <= 0 ? 180 : -180)), l = l || u.uncache, u.x = y - ((u.xPercent = y && (!l && u.xPercent || (Math.round(i.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? i.offsetWidth * u.xPercent / 100 : 0) + d, u.y = v - ((u.yPercent = v && (!l && u.yPercent || (Math.round(i.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? i.offsetHeight * u.yPercent / 100 : 0) + d, u.z = b + d, u.scaleX = At(T), u.scaleY = At(E), u.rotation = At(S) + h, u.rotationX = At(A) + h, u.rotationY = At(k) + h, u.skewX = U + h, u.skewY = D + h, u.transformPerspective = q + d, (u.zOrigin = parseFloat(g.split(" ")[2]) || !l && u.zOrigin || 0) && (o[vn] = Cs(g)), u.xOffset = u.yOffset = 0, u.force3D = Fn.force3D, u.renderTransform = u.svg ? m9 : h6 ? _6 : d9, u.uncache = 0, u;
}, Cs = function(i) {
  return (i = i.split(" "))[0] + " " + i[1];
}, T1 = function(i, l, u) {
  var o = $t(l);
  return At(parseFloat(l) + parseFloat(Ri(i, "x", u + "px", o))) + o;
}, d9 = function(i, l) {
  l.z = "0px", l.rotationY = l.rotationX = "0deg", l.force3D = 0, _6(i, l);
}, nl = "0deg", du = "0px", al = ") ", _6 = function(i, l) {
  var u = l || this, o = u.xPercent, f = u.yPercent, d = u.x, h = u.y, p = u.z, g = u.rotation, y = u.rotationY, v = u.rotationX, b = u.skewX, T = u.skewY, E = u.scaleX, S = u.scaleY, A = u.transformPerspective, k = u.force3D, U = u.target, D = u.zOrigin, q = "", H = k === "auto" && i && i !== 1 || k === !0;
  if (D && (v !== nl || y !== nl)) {
    var J = parseFloat(y) * fr, F = Math.sin(J), V = Math.cos(J), K;
    J = parseFloat(v) * fr, K = Math.cos(J), d = T1(U, d, F * K * -D), h = T1(U, h, -Math.sin(J) * -D), p = T1(U, p, V * K * -D + D);
  }
  A !== du && (q += "perspective(" + A + al), (o || f) && (q += "translate(" + o + "%, " + f + "%) "), (H || d !== du || h !== du || p !== du) && (q += p !== du || H ? "translate3d(" + d + ", " + h + ", " + p + ") " : "translate(" + d + ", " + h + al), g !== nl && (q += "rotate(" + g + al), y !== nl && (q += "rotateY(" + y + al), v !== nl && (q += "rotateX(" + v + al), (b !== nl || T !== nl) && (q += "skew(" + b + ", " + T + al), (E !== 1 || S !== 1) && (q += "scale(" + E + ", " + S + al), U.style[_t] = q || "translate(0, 0)";
}, m9 = function(i, l) {
  var u = l || this, o = u.xPercent, f = u.yPercent, d = u.x, h = u.y, p = u.rotation, g = u.skewX, y = u.skewY, v = u.scaleX, b = u.scaleY, T = u.target, E = u.xOrigin, S = u.yOrigin, A = u.xOffset, k = u.yOffset, U = u.forceCSS, D = parseFloat(d), q = parseFloat(h), H, J, F, V, K;
  p = parseFloat(p), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, p += y), p || g ? (p *= fr, g *= fr, H = Math.cos(p) * v, J = Math.sin(p) * v, F = Math.sin(p - g) * -b, V = Math.cos(p - g) * b, g && (y *= fr, K = Math.tan(g - y), K = Math.sqrt(1 + K * K), F *= K, V *= K, y && (K = Math.tan(y), K = Math.sqrt(1 + K * K), H *= K, J *= K)), H = At(H), J = At(J), F = At(F), V = At(V)) : (H = v, V = b, J = F = 0), (D && !~(d + "").indexOf("px") || q && !~(h + "").indexOf("px")) && (D = Ri(T, "x", d, "px"), q = Ri(T, "y", h, "px")), (E || S || A || k) && (D = At(D + E - (E * H + S * F) + A), q = At(q + S - (E * J + S * V) + k)), (o || f) && (K = T.getBBox(), D = At(D + o / 100 * K.width), q = At(q + f / 100 * K.height)), K = "matrix(" + H + "," + J + "," + F + "," + V + "," + D + "," + q + ")", T.setAttribute("transform", K), U && (T.style[_t] = K);
}, h9 = function(i, l, u, o, f) {
  var d = 360, h = Qt(f), p = parseFloat(f) * (h && ~f.indexOf("rad") ? rl : 1), g = p - o, y = o + g + "deg", v, b;
  return h && (v = f.split("_")[1], v === "short" && (g %= d, g !== g % (d / 2) && (g += g < 0 ? d : -d)), v === "cw" && g < 0 ? g = (g + d * e5) % d - ~~(g / d) * d : v === "ccw" && g > 0 && (g = (g - d * e5) % d - ~~(g / d) * d)), i._pt = b = new yn(i._pt, l, u, o, g, W7), b.e = y, b.u = "deg", i._props.push(u), b;
}, u5 = function(i, l) {
  for (var u in l)
    i[u] = l[u];
  return i;
}, p9 = function(i, l, u) {
  var o = u5({}, u._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", d = u.style, h, p, g, y, v, b, T, E;
  o.svg ? (g = u.getAttribute("transform"), u.setAttribute("transform", ""), d[_t] = l, h = Du(u, 1), Ei(u, _t), u.setAttribute("transform", g)) : (g = getComputedStyle(u)[_t], d[_t] = l, h = Du(u, 1), d[_t] = g);
  for (p in Xa)
    g = o[p], y = h[p], g !== y && f.indexOf(p) < 0 && (T = $t(g), E = $t(y), v = T !== E ? Ri(u, p, g, E) : parseFloat(g), b = parseFloat(y), i._pt = new yn(i._pt, h, p, v, b - v, H1), i._pt.u = E || 0, i._props.push(p));
  u5(h, o);
};
gn("padding,margin,Width,Radius", function(c, i) {
  var l = "Top", u = "Right", o = "Bottom", f = "Left", d = (i < 3 ? [l, u, o, f] : [l + f, l + u, o + u, o + f]).map(function(h) {
    return i < 2 ? c + h : "border" + h + c;
  });
  Ss[i > 1 ? "border" + c : c] = function(h, p, g, y, v) {
    var b, T;
    if (arguments.length < 4)
      return b = d.map(function(E) {
        return Ga(h, E, g);
      }), T = b.join(" "), T.split(b[0]).length === 5 ? b[0] : T;
    b = (y + "").split(" "), T = {}, d.forEach(function(E, S) {
      return T[E] = b[S] = b[S] || b[(S - 1) / 2 | 0];
    }), h.init(p, T, v);
  };
});
var x6 = {
  name: "css",
  register: Y1,
  targetTest: function(i) {
    return i.style && i.nodeType;
  },
  init: function(i, l, u, o, f) {
    var d = this._props, h = i.style, p = u.vars.startAt, g, y, v, b, T, E, S, A, k, U, D, q, H, J, F, V, K;
    o2 || Y1(), this.styles = this.styles || m6(i), V = this.styles.props, this.tween = u;
    for (S in l)
      if (S !== "autoRound" && (y = l[S], !(Bn[S] && a6(S, l, u, o, i, f)))) {
        if (T = typeof y, E = Ss[S], T === "function" && (y = y.call(u, o, i, f), T = typeof y), T === "string" && ~y.indexOf("random(") && (y = Mu(y)), E)
          E(this, i, S, y, u) && (F = 1);
        else if (S.substr(0, 2) === "--")
          g = (getComputedStyle(i).getPropertyValue(S) + "").trim(), y += "", zi.lastIndex = 0, zi.test(g) || (A = $t(g), k = $t(y), k ? A !== k && (g = Ri(i, S, g, k) + k) : A && (y += A)), this.add(h, "setProperty", g, y, o, f, 0, 0, S), d.push(S), V.push(S, 0, h[S]);
        else if (T !== "undefined") {
          if (p && S in p ? (g = typeof p[S] == "function" ? p[S].call(u, o, i, f) : p[S], Qt(g) && ~g.indexOf("random(") && (g = Mu(g)), $t(g + "") || g === "auto" || (g += Fn.units[S] || $t(Ga(i, S)) || ""), (g + "").charAt(1) === "=" && (g = Ga(i, S))) : g = Ga(i, S), b = parseFloat(g), U = T === "string" && y.charAt(1) === "=" && y.substr(0, 2), U && (y = y.substr(2)), v = parseFloat(y), S in wa && (S === "autoAlpha" && (b === 1 && Ga(i, "visibility") === "hidden" && v && (b = 0), V.push("visibility", 0, h.visibility), Ti(this, h, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), S !== "scale" && S !== "transform" && (S = wa[S], ~S.indexOf(",") && (S = S.split(",")[0]))), D = S in Xa, D) {
            if (this.styles.save(S), K = y, T === "string" && y.substring(0, 6) === "var(--") {
              if (y = kn(i, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var P = i.style.perspective;
                i.style.perspective = y, y = kn(i, "perspective"), P ? i.style.perspective = P : Ei(i, "perspective");
              }
              v = parseFloat(y);
            }
            if (q || (H = i._gsap, H.renderTransform && !l.parseTransform || Du(i, l.parseTransform), J = l.smoothOrigin !== !1 && H.smooth, q = this._pt = new yn(this._pt, h, _t, 0, 1, H.renderTransform, H, 0, -1), q.dep = 1), S === "scale")
              this._pt = new yn(this._pt, H, "scaleY", H.scaleY, (U ? or(H.scaleY, U + v) : v) - H.scaleY || 0, H1), this._pt.u = 0, d.push("scaleY", S), S += "X";
            else if (S === "transformOrigin") {
              V.push(vn, 0, h[vn]), y = c9(y), H.svg ? q1(i, y, 0, J, 0, this) : (k = parseFloat(y.split(" ")[2]) || 0, k !== H.zOrigin && Ti(this, H, "zOrigin", H.zOrigin, k), Ti(this, h, S, Cs(g), Cs(y)));
              continue;
            } else if (S === "svgOrigin") {
              q1(i, y, 1, J, 0, this);
              continue;
            } else if (S in y6) {
              h9(this, H, S, b, U ? or(b, U + y) : y);
              continue;
            } else if (S === "smoothOrigin") {
              Ti(this, H, "smooth", H.smooth, y);
              continue;
            } else if (S === "force3D") {
              H[S] = y;
              continue;
            } else if (S === "transform") {
              p9(this, y, i);
              continue;
            }
          } else S in h || (S = gr(S) || S);
          if (D || (v || v === 0) && (b || b === 0) && !J7.test(y) && S in h)
            A = (g + "").substr((b + "").length), v || (v = 0), k = $t(y) || (S in Fn.units ? Fn.units[S] : A), A !== k && (b = Ri(i, S, g, k)), this._pt = new yn(this._pt, D ? H : h, S, b, (U ? or(b, U + v) : v) - b, !D && (k === "px" || S === "zIndex") && l.autoRound !== !1 ? $7 : H1), this._pt.u = k || 0, D && K !== y ? (this._pt.b = g, this._pt.e = K, this._pt.r = P7) : A !== k && k !== "%" && (this._pt.b = g, this._pt.r = I7);
          else if (S in h)
            o9.call(this, i, S, g, U ? U + y : y);
          else if (S in i)
            this.add(i, S, g || i[S], U ? U + y : y, o, f);
          else if (S !== "parseTransform") {
            $1(S, y);
            continue;
          }
          D || (S in h ? V.push(S, 0, h[S]) : typeof i[S] == "function" ? V.push(S, 2, i[S]()) : V.push(S, 1, g || i[S])), d.push(S);
        }
      }
    F && s6(this);
  },
  render: function(i, l) {
    if (l.tween._time || !c2())
      for (var u = l._pt; u; )
        u.r(i, u.d), u = u._next;
    else
      l.styles.revert();
  },
  get: Ga,
  aliases: wa,
  getSetter: function(i, l, u) {
    var o = wa[l];
    return o && o.indexOf(",") < 0 && (l = o), l in Xa && l !== vn && (i._gsap.x || Ga(i, "x")) ? u && $d === u ? l === "scale" ? a9 : n9 : ($d = u || {}) && (l === "scale" ? i9 : l9) : i.style && !W1(i.style[l]) ? e9 : ~l.indexOf("-") ? t9 : u2(i, l);
  },
  core: {
    _removeProperty: Ei,
    _getMatrix: d2
  }
};
_n.utils.checkPrefix = gr;
_n.core.getStyleSaver = m6;
(function(c, i, l, u) {
  var o = gn(c + "," + i + "," + l, function(f) {
    Xa[f] = 1;
  });
  gn(i, function(f) {
    Fn.units[f] = "deg", y6[f] = 1;
  }), wa[o[13]] = c + "," + i, gn(u, function(f) {
    var d = f.split(":");
    wa[d[1]] = o[d[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(c) {
  Fn.units[c] = "px";
});
_n.registerPlugin(x6);
var De = _n.registerPlugin(x6) || _n;
De.core.Tween;
const g9 = "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 L231.719826,93.0257201 Z M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 L232.110696,89 Z M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 L175.724742,132.41536 Z M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 L270,115 Z", s5 = g9, Ae = {
  palette: {
    primary: "#FCFF20",
    surfaceFrosted: "rgba(255, 255, 255, 0.08)",
    textPrimary: "#000000",
    focusRing: "rgba(252, 255, 32, 0.55)"
  },
  spacing: {
    md: "16px"
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    monoFontFamily: 'SF Mono, Menlo, Monaco, Consolas, "Courier New", monospace',
    weights: {
      semibold: 600,
      bold: 700
    }
  },
  radii: {
    md: "12px",
    lg: "18px",
    pill: "9999px"
  },
  shadows: {
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, Os = {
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
function js() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function Ts(c) {
  if (!c) return null;
  if (De.killTweensOf(c), js())
    return De.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: i } = Os, l = De.timeline();
  return l.to(c, {
    scaleX: i.squashScaleX,
    scaleY: i.squashScaleY,
    y: i.squashY,
    duration: i.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: i.targetScaleX,
    scaleY: i.targetScaleY,
    y: i.targetY,
    duration: i.reboundDuration,
    ease: i.ease,
    transformOrigin: "center center"
  }), l;
}
function V1(c) {
  if (!c) return null;
  if (De.killTweensOf(c), js())
    return De.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: i } = Os;
  return De.to(c, {
    scaleX: i.scaleX,
    scaleY: i.scaleY,
    y: i.y,
    duration: i.duration,
    ease: i.ease,
    transformOrigin: "center center"
  });
}
function y9(c, i = !1) {
  if (!c) return null;
  if (De.killTweensOf(c), js())
    return De.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: l, hover: u } = Os, o = i ? u.targetScaleX : 1, f = i ? u.targetScaleY : 1, d = i ? u.targetY : 0, h = De.timeline();
  return h.to(c, {
    scaleX: l.squashScaleX,
    scaleY: l.squashScaleY,
    y: l.squashY,
    duration: l.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(c, {
    scaleX: o,
    scaleY: f,
    y: d,
    duration: l.reboundDuration,
    ease: l.ease,
    transformOrigin: "center center"
  }), h;
}
function wu(c) {
  if (!c) return null;
  if (De.killTweensOf(c), js())
    return De.set(c, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: i } = Os;
  return De.to(c, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: i.duration,
    ease: i.ease,
    transformOrigin: "center center"
  });
}
const Dn = B.forwardRef(function({
  variant: i = "primary",
  size: l = "fat",
  label: u,
  children: o,
  onClick: f,
  className: d,
  style: h,
  disabled: p = !1,
  ariaLabel: g,
  leadingIcon: y,
  trailingIcon: v,
  selected: b = !1,
  onMouseEnter: T,
  onMouseLeave: E
}, S) {
  const [A, k] = B.useState(!1), [U, D] = B.useState(!1), [q, H] = B.useState(!1), J = B.useRef(null), F = B.useRef(b), V = B.useCallback(
    (Z) => {
      J.current = Z, typeof S == "function" ? S(Z) : S && (S.current = Z);
    },
    [S]
  );
  B.useEffect(() => {
    const Z = F.current;
    F.current = b, !(p || !J.current) && (b && !Z ? Ts(J.current) : !b && Z && !A && wu(J.current));
  }, [b, p, A]), B.useEffect(() => () => {
    J.current && De.killTweensOf(J.current);
  }, []);
  const K = {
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
  }, P = K[l] ?? K.fat, he = b || A || U;
  let ue = "#FCFF20";
  const se = "#000000";
  let de = "1px solid rgba(0, 0, 0, 0.12)", ie = "0 3px 12px rgba(252, 255, 32, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.5)";
  i === "primary" ? p ? (ue = "rgba(252, 255, 32, 0.3)", de = "1px solid rgba(0, 0, 0, 0.08)", ie = "none") : he ? (ue = "#FFFFFF", ie = "0 4px 18px rgba(255, 255, 255, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.8)") : ue = "linear-gradient(180deg, #fdfd5e 0%, #FCFF20 100%)" : i === "secondary" ? (ue = he ? "#f5f5f7" : "#FFFFFF", de = "1px solid rgba(0, 0, 0, 0.12)", ie = he ? "0 4px 16px rgba(255, 255, 255, 0.5)" : "0 2px 8px rgba(0, 0, 0, 0.1)") : i === "frosted" ? (ue = he ? "rgba(255, 255, 255, 0.45)" : "rgba(252, 255, 32, 0.25)", de = "1px solid rgba(0, 0, 0, 0.15)", ie = "0 4px 20px rgba(0, 0, 0, 0.2)") : i === "outline" && (ue = he ? "#FFFFFF" : "transparent", de = "2px solid #FCFF20", ie = "none"), q && !p && (ie = `${ie ? `${ie}, ` : ""}0 0 0 4px ${Ae.palette.focusRing}`);
  const X = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: P.minHeight,
    padding: P.padding,
    borderRadius: Ae.radii.pill,
    fontFamily: Ae.typography.headlineFontFamily,
    fontSize: P.fontSize,
    fontWeight: P.fontWeight,
    letterSpacing: P.letterSpacing,
    lineHeight: 1.2,
    color: p ? "rgba(0, 0, 0, 0.35)" : se,
    background: ue,
    border: de,
    boxShadow: ie,
    transformOrigin: "center center",
    willChange: "transform",
    gap: P.gap,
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
    ...h
  };
  return /* @__PURE__ */ _.jsxs(
    "button",
    {
      ref: V,
      type: "button",
      className: `modern-flash-theme-apple-button ${d ?? ""}`.trim(),
      style: X,
      onClick: () => {
        p || (y9(J.current, A || b), f == null || f());
      },
      onMouseEnter: (Z) => {
        p || (k(!0), Ts(J.current)), T == null || T(Z);
      },
      onMouseLeave: (Z) => {
        k(!1), D(!1), !p && !b && wu(J.current), E == null || E(Z);
      },
      onMouseDown: () => {
        p || (D(!0), V1(J.current));
      },
      onMouseUp: () => {
        p || D(!1);
      },
      onKeyDown: (Z) => {
        !p && (Z.key === "Enter" || Z.key === " ") && (D(!0), V1(J.current));
      },
      onKeyUp: (Z) => {
        !p && (Z.key === "Enter" || Z.key === " ") && D(!1);
      },
      onFocus: (Z) => H(!0),
      onBlur: () => H(!1),
      disabled: p,
      role: b !== void 0 ? "menuitem" : void 0,
      "aria-selected": b,
      "aria-label": g ?? (typeof u == "string" ? u : void 0),
      children: [
        y && /* @__PURE__ */ _.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: y }),
        /* @__PURE__ */ _.jsx(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: u ?? o
          }
        ),
        v && /* @__PURE__ */ _.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: v })
      ]
    }
  );
}), w1 = Math.PI / 180, b6 = [
  {
    id: "front",
    center: { x: 0, y: 0, z: -1 },
    normal: { x: 0, y: 0, z: -1 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "back",
    center: { x: 0, y: 0, z: 1 },
    normal: { x: 0, y: 0, z: 1 },
    u: { x: -1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "right",
    center: { x: 1, y: 0, z: 0 },
    normal: { x: 1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: 1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "left",
    center: { x: -1, y: 0, z: 0 },
    normal: { x: -1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: -1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "top",
    center: { x: 0, y: -1, z: 0 },
    normal: { x: 0, y: -1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: -1 }
  },
  {
    id: "bottom",
    center: { x: 0, y: 1, z: 0 },
    normal: { x: 0, y: 1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: 1 }
  }
], o5 = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, G1 = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, v9 = _9({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function il(c, i) {
  return { x: c.x + i.x, y: c.y + i.y, z: c.z + i.z };
}
function mu(c, i) {
  return { x: c.x - i.x, y: c.y - i.y, z: c.z - i.z };
}
function z1(c, i) {
  return { x: c.x * i, y: c.y * i, z: c.z * i };
}
function c5(c, i) {
  return c.x * i.x + c.y * i.y + c.z * i.z;
}
function _9(c) {
  const i = Math.hypot(c.x, c.y, c.z);
  return i === 0 ? { x: 0, y: 0, z: -1 } : { x: c.x / i, y: c.y / i, z: c.z / i };
}
function _u(c, i) {
  const l = i.rx * w1, u = i.ry * w1, o = i.rz * w1, f = Math.cos(l), d = Math.sin(l), h = Math.cos(u), p = Math.sin(u), g = Math.cos(o), y = Math.sin(o), v = c.y * f - c.z * d, b = c.y * d + c.z * f, T = c.x, E = T * h + b * p, S = -T * p + b * h, A = v, k = E * g - A * y, U = E * y + A * g;
  return { x: k, y: U, z: S };
}
function ll(c, i) {
  const l = Math.max(1, i.distance + c.z), u = i.focalLength / l;
  return {
    x: i.cx + c.x * u,
    y: i.cy + c.y * u
  };
}
function ws(c, i, l) {
  return {
    x: c.x + (i.x - c.x) * l,
    y: c.y + (i.y - c.y) * l
  };
}
function x9(c, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0) {
    const [f, d, h, p] = c;
    return `M${f.x.toFixed(2)},${f.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${h.x.toFixed(2)},${h.y.toFixed(2)} L${p.x.toFixed(2)},${p.y.toFixed(2)} Z`;
  }
  const u = c.map((f, d) => {
    const h = c[(d + 3) % 4], p = c[(d + 1) % 4];
    return {
      curr: f,
      inPt: ws(f, h, l),
      outPt: ws(f, p, l)
    };
  }), o = [
    `M${u[0].outPt.x.toFixed(2)},${u[0].outPt.y.toFixed(2)}`
  ];
  for (let f = 1; f <= 4; f++) {
    const d = u[f % 4];
    o.push(`L${d.inPt.x.toFixed(2)},${d.inPt.y.toFixed(2)}`), o.push(
      `Q${d.curr.x.toFixed(2)},${d.curr.y.toFixed(2)} ${d.outPt.x.toFixed(2)},${d.outPt.y.toFixed(2)}`
    );
  }
  return o.push("Z"), o.join(" ");
}
function f5(c, i) {
  const l = c.x - i.x, u = c.y - i.y;
  return l * l + u * u;
}
function b9(c, i = 0.14) {
  const l = Math.max(0, Math.min(0.35, i));
  if (l === 0 || c.length < 2)
    return [];
  const u = /* @__PURE__ */ new Map();
  for (const f of c)
    for (let d = 0; d < 4; d++) {
      const h = f.corners[d], p = f.corners[(d + 3) % 4], g = f.corners[(d + 1) % 4], y = `${Math.round(h.x * 10)},${Math.round(h.y * 10)}`, v = {
        face: f,
        curr: h,
        inPt: ws(h, p, l),
        outPt: ws(h, g, l)
      }, b = u.get(y);
      b ? b.push(v) : u.set(y, [v]);
    }
  const o = [];
  for (const [f, d] of u.entries())
    if (d.length === 2) {
      const [h, p] = d, g = [h.inPt, h.outPt], y = [p.inPt, p.outPt];
      let v = 0, b = 0, T = 1 / 0;
      for (let U = 0; U < 2; U++)
        for (let D = 0; D < 2; D++) {
          const q = f5(g[U], y[D]);
          q < T && (T = q, v = U, b = D);
        }
      const E = g[v], S = g[1 - v], A = y[1 - b], k = h.curr;
      o.push({
        key: `bevel-2-${f}`,
        path: `M${S.x.toFixed(2)},${S.y.toFixed(2)} Q${k.x.toFixed(2)},${k.y.toFixed(2)} ${A.x.toFixed(2)},${A.y.toFixed(2)} L${E.x.toFixed(2)},${E.y.toFixed(2)} Z`,
        lightIntensity: (h.face.lightIntensity + p.face.lightIntensity) / 2,
        primaryFaceId: p.face.id
      });
    } else if (d.length >= 3) {
      const h = [];
      for (const p of d)
        for (const g of [p.inPt, p.outPt])
          h.some((y) => f5(y, g) < 1) || h.push(g);
      if (h.length >= 3) {
        const [p, g, y] = h, v = d.reduce((b, T) => b + T.face.lightIntensity, 0) / d.length;
        o.push({
          key: `bevel-3-${f}`,
          path: `M${p.x.toFixed(2)},${p.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} L${y.x.toFixed(2)},${y.y.toFixed(2)} Z`,
          lightIntensity: v,
          primaryFaceId: d[d.length - 1].face.id
        });
      }
    }
  return o;
}
function S9({
  halfSize: c,
  rotation: i,
  camera: l = G1,
  lightDir: u = v9,
  offset: o = { x: 0, y: 0, z: 0 },
  cornerRatio: f = 0.14
}) {
  const d = { x: 0, y: 0, z: -l.distance }, h = [];
  for (const p of b6) {
    const g = _u(p.normal, i), y = _u(p.u, i), v = _u(p.v, i), b = il(
      z1(_u(p.center, i), c),
      o
    ), T = mu(d, b);
    if (!(c5(g, T) > 0))
      continue;
    const S = z1(y, c), A = z1(v, c), k = mu(mu(b, S), A), U = mu(il(b, S), A), D = il(il(b, S), A), q = il(mu(b, S), A), H = ll(k, l), J = ll(U, l), F = ll(D, l), V = ll(q, l), K = ll(b, l), P = ll(il(b, S), l), he = ll(il(b, A), l), ue = (P.x - K.x) / 50, se = (P.y - K.y) / 50, de = (he.x - K.x) / 50, ie = (he.y - K.y) / 50, X = K.x - 50 * ue - 50 * de, Z = K.y - 50 * se - 50 * ie, ee = `matrix(${ue.toFixed(4)}, ${se.toFixed(4)}, ${de.toFixed(4)}, ${ie.toFixed(4)}, ${X.toFixed(2)}, ${Z.toFixed(2)})`, xe = `${H.x.toFixed(2)},${H.y.toFixed(2)} ${J.x.toFixed(2)},${J.y.toFixed(2)} ${F.x.toFixed(2)},${F.y.toFixed(2)} ${V.x.toFixed(2)},${V.y.toFixed(2)}`, ve = [H, J, F, V], ct = x9(ve, f), ht = c5(g, u), lt = Math.max(0.84, Math.min(1, 0.9 + ht * 0.14));
    h.push({
      id: p.id,
      corners: ve,
      pointsString: xe,
      roundedPath: ct,
      center: K,
      depth: b.z,
      normal: g,
      lightIntensity: lt,
      svgMatrix: ee,
      visible: !0
    });
  }
  return h.sort((p, g) => g.depth - p.depth), h;
}
function A1(c) {
  let i = "front", l = 1 / 0;
  for (const u of b6) {
    const o = _u(u.normal, c);
    o.z < l && (l = o.z, i = u.id);
  }
  return i;
}
function d5(c, i) {
  const l = c.replace("#", "").trim(), u = l.length === 3 ? l.split("").map((p) => p + p).join("") : l;
  if (!/^[0-9a-fA-F]{6}$/.test(u))
    return c;
  const o = (p) => Math.max(0, Math.min(255, Math.round(p))), f = o(parseInt(u.slice(0, 2), 16) * i), d = o(parseInt(u.slice(2, 4), 16) * i), h = o(parseInt(u.slice(4, 6), 16) * i);
  return `rgb(${f}, ${d}, ${h})`;
}
const jn = ({ card: c, ...i }, l) => /* @__PURE__ */ _.jsx("svg", { ...i, viewBox: "0 0 15 25", children: l });
function m5(c) {
  let i = "#000000", l = "A";
  const { card: u } = c;
  switch (u && (u.color && (i = u.color), u.rank && (l = u.rank)), l) {
    case "A":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return jn(
        c,
        /* @__PURE__ */ _.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ _.jsx("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ _.jsx("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return jn(
        c,
        /* @__PURE__ */ _.jsxs("g", { fill: i, children: [
          /* @__PURE__ */ _.jsx("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ _.jsx("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ _.jsx("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return jn(
        c,
        /* @__PURE__ */ _.jsx("g", { fill: i, children: /* @__PURE__ */ _.jsx("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const us = ({ card: c, ...i }, l) => /* @__PURE__ */ _.jsx("svg", { ...i, viewBox: "0 0 512 512", children: l });
function C9(c) {
  let i = "#000000", l = "S";
  const { card: u } = c;
  switch (u && (u.color && (i = u.color), u.suit && (l = u.suit)), l) {
    case "S":
      return us(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return us(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return us(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return us(
        c,
        /* @__PURE__ */ _.jsx(
          "path",
          {
            fill: i,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const T9 = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72]
  ],
  3: [
    [26, 26],
    [50, 50],
    [74, 74]
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72]
  ],
  5: [
    [27, 27],
    [73, 27],
    [50, 50],
    [27, 73],
    [73, 73]
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76]
  ]
}, w9 = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, z9 = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, A9 = {
  9: [
    { x: 32, y: 17 },
    { x: 56, y: 17 },
    { x: 32, y: 34 },
    { x: 56, y: 34 },
    { x: 44, y: 44 },
    { x: 32, y: 54, invert: !0 },
    { x: 56, y: 54, invert: !0 },
    { x: 32, y: 71, invert: !0 },
    { x: 56, y: 71, invert: !0 }
  ],
  10: [
    { x: 31, y: 16 },
    { x: 57, y: 16 },
    { x: 44, y: 25 },
    { x: 31, y: 34 },
    { x: 57, y: 34 },
    { x: 31, y: 54, invert: !0 },
    { x: 57, y: 54, invert: !0 },
    { x: 44, y: 63, invert: !0 },
    { x: 31, y: 72, invert: !0 },
    { x: 57, y: 72, invert: !0 }
  ]
};
function ss({
  suit: c,
  color: i,
  x: l,
  y: u,
  size: o,
  invert: f = !1
}) {
  const d = c === "S" !== f, h = l + o / 2, p = u + o / 2;
  return /* @__PURE__ */ _.jsx("g", { transform: d ? `rotate(180 ${h} ${p})` : void 0, children: /* @__PURE__ */ _.jsx(
    C9,
    {
      card: { rank: "A", suit: c, color: i },
      x: l,
      y: u,
      width: o,
      height: o
    }
  ) });
}
function E9({
  faceId: c,
  value: i,
  lightIntensity: l,
  pipColor: u
}) {
  if (typeof i == "object" && i !== null) {
    if (i.render)
      return /* @__PURE__ */ _.jsx(_.Fragment, { children: i.render({ faceId: c, lightIntensity: l, pipColor: i.pipColor ?? u }) });
    const h = i.color ?? u ?? "#0F172A";
    return /* @__PURE__ */ _.jsxs("g", { children: [
      /* @__PURE__ */ _.jsx(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: h,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      i.label && /* @__PURE__ */ _.jsx(
        "text",
        {
          x: "50",
          y: i.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: h,
          fontSize: i.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: i.label
        }
      ),
      i.sublabel && /* @__PURE__ */ _.jsx(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: h,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: i.sublabel
        }
      )
    ] });
  }
  if (typeof i == "number") {
    const h = T9[i], p = i === 1, g = u ?? (p ? "#DC2626" : "#0F172A"), y = p ? 13.5 : 8.5;
    return /* @__PURE__ */ _.jsx("g", { children: h.map(([v, b], T) => /* @__PURE__ */ _.jsxs("g", { children: [
      /* @__PURE__ */ _.jsx("circle", { cx: v, cy: b, r: y, fill: g }),
      /* @__PURE__ */ _.jsx(
        "circle",
        {
          cx: v - y * 0.25,
          cy: b - y * 0.25,
          r: y * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, T)) });
  }
  const o = z9[i], f = u ?? o.accent, d = { rank: i, suit: o.suit, color: f };
  return /* @__PURE__ */ _.jsxs("g", { children: [
    /* @__PURE__ */ _.jsx(m5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ _.jsx(ss, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ _.jsxs("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ _.jsx(m5, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ _.jsx(ss, { suit: o.suit, color: f, x: 10.75, y: 28.5, size: 10 })
    ] }),
    i === "A" && /* @__PURE__ */ _.jsx(ss, { suit: o.suit, color: f, x: 24, y: 24, size: 52 }),
    (i === "K" || i === "Q" || i === "J") && /* @__PURE__ */ _.jsx("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ _.jsx(
      "path",
      {
        d: w9[i],
        fill: f,
        fillRule: "nonzero"
      }
    ) }),
    (i === "9" || i === "10") && /* @__PURE__ */ _.jsx("g", { children: A9[i].map((h, p) => /* @__PURE__ */ _.jsx(
      ss,
      {
        suit: o.suit,
        color: f,
        x: h.x,
        y: h.y,
        size: 12,
        invert: h.invert
      },
      p
    )) })
  ] });
}
const h5 = "M122.59,25.00 L150.32,25.00 Q159.38,25.00 163.90,28.19 Q168.41,31.38 168.41,37.28 Q168.41,43.34 163.49,46.75 Q158.57,50.16 148.48,50.16 L139.35,50.16 L139.35,65.00 L122.59,65.00 L122.59,25.00 Z M139.35,42.05 L143.43,42.05 Q148.26,42.05 150.21,40.81 Q152.16,39.57 152.16,37.63 Q152.16,35.75 150.47,34.44 Q148.78,33.13 144.10,33.13 L139.35,33.13 L139.35,42.05 Z M183.14,45.03 Q183.14,35.23 190.51,29.77 Q197.88,24.32 211.03,24.32 Q224.51,24.32 231.80,29.68 Q239.09,35.04 239.09,44.70 Q239.09,51.71 235.91,56.20 Q232.72,60.69 226.70,63.19 Q220.68,65.68 211.69,65.68 Q202.55,65.68 196.57,63.53 Q190.58,61.37 186.86,56.71 Q183.14,52.04 183.14,45.03 Z M199.83,45.08 Q199.83,51.14 202.87,53.79 Q205.91,56.43 211.14,56.43 Q216.52,56.43 219.46,53.84 Q222.41,51.25 222.41,44.54 Q222.41,38.89 219.33,36.28 Q216.26,33.68 210.99,33.68 Q205.94,33.68 202.89,36.32 Q199.83,38.97 199.83,45.08 Z M256.26,25.00 L272.95,25.00 L272.95,40.12 L290.44,25.00 L312.62,25.00 L292.95,40.09 L313.50,65.00 L292.95,65.00 L281.57,48.55 L272.95,55.23 L272.95,65.00 L256.26,65.00 L256.26,25.00 Z M327.09,25.00 L371.81,25.00 L371.81,33.54 L343.82,33.54 L343.82,39.90 L369.79,39.90 L369.79,48.06 L343.82,48.06 L343.82,55.94 L372.62,55.94 L372.62,65.00 L327.09,65.00 L327.09,25.00 Z M389.93,65.00 L389.93,25.00 L417.74,25.00 Q425.48,25.00 429.57,25.98 Q433.66,26.96 436.16,29.62 Q438.67,32.29 438.67,36.11 Q438.67,39.43 436.75,41.85 Q434.84,44.26 431.48,45.76 Q429.35,46.72 425.63,47.35 Q428.61,48.08 429.97,48.82 Q430.89,49.31 432.64,50.92 Q434.39,52.53 434.98,53.40 L443.05,65.00 L424.19,65.00 L415.28,52.78 Q413.58,50.40 412.26,49.69 Q410.45,48.77 408.17,48.77 L406.69,48.77 L406.69,65.00 L389.93,65.00 Z M406.69,41.21 L413.73,41.21 Q414.87,41.21 418.15,40.66 Q419.81,40.42 420.86,39.41 Q421.91,38.40 421.91,37.09 Q421.91,35.15 420.25,34.11 Q418.59,33.08 414.02,33.08 L406.69,33.08 L406.69,41.21 Z", p5 = "M216.26,72.00 L230.03,72.00 Q234.10,72.00 236.61,72.88 Q239.11,73.77 240.75,75.42 Q242.39,77.08 243.12,79.27 Q243.86,81.46 243.86,83.92 Q243.86,87.77 242.77,89.89 Q241.67,92.01 239.73,93.44 Q237.78,94.87 235.55,95.35 Q232.50,96.00 230.03,96.00 L216.26,96.00 L216.26,72.00 Z M225.53,77.44 L225.53,90.55 L227.80,90.55 Q230.70,90.55 231.93,90.03 Q233.16,89.52 233.85,88.23 Q234.55,86.95 234.55,84.07 Q234.55,80.25 232.99,78.84 Q231.44,77.44 227.84,77.44 L225.53,77.44 Z M256.47,72.00 L265.76,72.00 L265.76,96.00 L256.47,96.00 L256.47,72.00 Z M299.75,86.19 L307.87,88.16 Q307.05,90.89 305.29,92.73 Q303.53,94.56 300.92,95.49 Q298.32,96.43 294.28,96.43 Q289.39,96.43 286.29,95.29 Q283.19,94.15 280.94,91.29 Q278.69,88.42 278.69,83.95 Q278.69,77.99 282.65,74.79 Q286.61,71.59 293.85,71.59 Q299.52,71.59 302.77,73.42 Q306.01,75.26 307.59,79.06 L299.40,80.51 Q298.97,79.42 298.50,78.91 Q297.72,78.06 296.60,77.60 Q295.47,77.14 294.08,77.14 Q290.93,77.14 289.25,79.17 Q287.98,80.68 287.98,83.90 Q287.98,87.90 289.50,89.38 Q291.01,90.86 293.75,90.86 Q296.41,90.86 297.77,89.66 Q299.13,88.47 299.75,86.19 Z M319.72,72.00 L344.56,72.00 L344.56,77.12 L329.01,77.12 L329.01,80.94 L343.44,80.94 L343.44,85.83 L329.01,85.83 L329.01,90.56 L345.01,90.56 L345.01,96.00 L319.72,96.00 L319.72,72.00 Z";
function S6({
  width: c = "100%",
  height: i = "auto",
  className: l,
  style: u,
  ariaLabel: o = "Poker Dice",
  decorative: f = !1,
  interactiveDice: d = !0
}) {
  const h = B.useId().replace(/:/g, ""), p = `${h}-gold`, g = `${h}-word-gold`, y = `${h}-crimson`, v = B.useRef(null), b = B.useRef(null), T = [
    {
      key: "left",
      ref: v,
      label: "Roll left Poker die",
      positionStyle: { left: "0%" },
      initialRotation: { rx: -22, ry: 38, rz: -14 },
      autoSpinSpeed: { rx: -30, ry: -46, rz: -18 }
    },
    {
      key: "right",
      ref: b,
      label: "Roll right Poker die",
      positionStyle: { right: "0%" },
      initialRotation: { rx: 22, ry: -38, rz: 14 },
      autoSpinSpeed: { rx: 32, ry: 48, rz: 18 }
    }
  ];
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      className: l,
      style: {
        position: "relative",
        display: "inline-block",
        width: c,
        height: i === "auto" ? void 0 : i,
        aspectRatio: "720 / 122",
        overflow: "visible",
        ...u
      },
      role: f ? void 0 : "img",
      "aria-label": f ? void 0 : o,
      "aria-hidden": f ? !0 : void 0,
      children: [
        /* @__PURE__ */ _.jsxs(
          "svg",
          {
            viewBox: "0 -10 720 122",
            width: "100%",
            height: "100%",
            style: { display: "block", overflow: "visible", pointerEvents: "none" },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ _.jsxs("defs", { children: [
                /* @__PURE__ */ _.jsxs("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#FEF3C7" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "30%", stopColor: "#F59E0B" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "60%", stopColor: "#B45309" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#FDE68A" })
                ] }),
                /* @__PURE__ */ _.jsxs("linearGradient", { id: g, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#FFFFFF" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "48%", stopColor: "#FEF08A" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#F59E0B" })
                ] }),
                /* @__PURE__ */ _.jsxs("linearGradient", { id: y, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#EF4444" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "55%", stopColor: "#DC2626" }),
                  /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#991B1B" })
                ] })
              ] }),
              /* @__PURE__ */ _.jsxs("g", { transform: "translate(360, 0) scale(1.18) translate(-282.82, -18)", children: [
                /* @__PURE__ */ _.jsx("path", { d: h5, fill: "#000000", fillOpacity: "0.68", transform: "translate(0, 2.5)" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: h5,
                    fill: `url(#${g})`,
                    fillRule: "nonzero",
                    stroke: "#050811",
                    strokeWidth: "4.5",
                    strokeLinejoin: "round",
                    paintOrder: "stroke fill"
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsxs("g", { transform: "translate(0, 4)", children: [
                /* @__PURE__ */ _.jsx(
                  "rect",
                  {
                    x: "254",
                    y: "67",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: "#000000",
                    fillOpacity: "0.45",
                    transform: "translate(0, 2)"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "rect",
                  {
                    x: "254",
                    y: "66",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: `url(#${y})`,
                    stroke: `url(#${p})`,
                    strokeWidth: "1.8"
                  }
                ),
                /* @__PURE__ */ _.jsxs("g", { transform: "translate(360, 86) scale(1.24) translate(-280.64, -84)", children: [
                  /* @__PURE__ */ _.jsx("path", { d: p5, fill: "#000000", fillOpacity: "0.45", transform: "translate(0, 1.4)" }),
                  /* @__PURE__ */ _.jsx("path", { d: p5, fill: "#FFFFFF", fillRule: "nonzero" })
                ] })
              ] })
            ]
          }
        ),
        T.map((E) => {
          const S = {
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            width: "21%",
            aspectRatio: "1 / 1",
            padding: 0,
            margin: 0,
            border: "none",
            background: "transparent",
            cursor: d ? "pointer" : "inherit",
            pointerEvents: d ? "auto" : "none",
            ...E.positionStyle
          }, A = /* @__PURE__ */ _.jsx("div", { style: { width: "100%", height: "100%", pointerEvents: "none" }, children: /* @__PURE__ */ _.jsx(
            As,
            {
              ref: E.ref,
              width: "100%",
              height: "100%",
              autoSpin: !0,
              autoSpinSpeed: E.autoSpinSpeed,
              interactive: !1,
              showControls: !1,
              initialRotation: E.initialRotation
            }
          ) });
          return d ? /* @__PURE__ */ _.jsx(
            "button",
            {
              type: "button",
              "aria-label": E.label,
              onClick: () => {
                var k;
                return (k = E.ref.current) == null ? void 0 : k.roll();
              },
              style: S,
              children: A
            },
            E.key
          ) : /* @__PURE__ */ _.jsx("div", { style: S, "aria-hidden": "true", children: A }, E.key);
        })
      ]
    }
  );
}
const R9 = [
  { rank: "Five of a Kind", example: "A A A A A" },
  { rank: "Four of a Kind", example: "K K K K 9" },
  { rank: "Full House", example: "Q Q Q J J" },
  { rank: "Straight", example: "A K Q J 10" },
  { rank: "Three of a Kind", example: "J J J 10 9" },
  { rank: "Two Pair", example: "K K Q Q 10" },
  { rank: "One Pair", example: "A A K Q 9" },
  { rank: "High Card", example: "A K Q 10 9" }
];
function M9({
  onBack: c,
  onStart: i,
  onHomeFocusChange: l,
  onExit: u,
  isResume: o = !1
}) {
  const f = B.useRef(null), d = B.useRef(null), h = B.useRef(!1), [p, g] = B.useState("start");
  B.useEffect(() => {
    const v = f.current;
    if (!v)
      return;
    const b = De.timeline();
    return b.fromTo(
      v,
      {
        scale: 0.97,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity"
      }
    ), d.current && b.fromTo(
      d.current.children,
      { opacity: 0, y: 6 },
      {
        opacity: 1,
        y: 0,
        duration: 0.18,
        stagger: 0.025,
        ease: "power2.out",
        clearProps: "transform,opacity"
      },
      "-=0.12"
    ), () => {
      b.kill();
    };
  }, []), B.useEffect(() => {
    l == null || l(p === "home");
  }, [p, l]);
  const y = (v, b = "back") => {
    if (h.current)
      return;
    h.current = !0;
    const T = f.current;
    if (!T) {
      v();
      return;
    }
    De.to(T, {
      opacity: 0,
      scale: 0.98,
      duration: 0.18,
      ease: "power2.out",
      onComplete: v
    });
  };
  return B.useEffect(() => {
    const v = (b) => {
      switch (b.key) {
        case "ArrowLeft":
        case "ArrowUp":
        case "ArrowRight":
        case "ArrowDown": {
          b.preventDefault(), g((T) => T === "start" ? "home" : "start");
          break;
        }
        case "Enter":
        case " ": {
          b.preventDefault(), p === "start" ? y(() => i == null ? void 0 : i(), "forward") : p === "home" && (u == null || u());
          break;
        }
        case "Escape":
        case "Backspace": {
          b.preventDefault(), c ? y(c, "back") : u && u();
          break;
        }
      }
    };
    return window.addEventListener("keydown", v), () => window.removeEventListener("keydown", v);
  }, [p, c, u, i]), /* @__PURE__ */ _.jsx(
    "div",
    {
      style: {
        flex: 1,
        width: "100%",
        minHeight: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px 20px 94px",
        boxSizing: "border-box"
      },
      children: /* @__PURE__ */ _.jsx(
        "section",
        {
          ref: f,
          "aria-label": "Poker Dice Rules",
          style: {
            width: "min(600px, 100%)",
            maxHeight: "100%",
            padding: "clamp(18px, 3vw, 28px)",
            borderRadius: Ae.radii.lg,
            border: "1.5px solid rgba(255, 255, 255, 0.2)",
            background: "rgba(24, 24, 28, 0.88)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: Ae.shadows.elevated,
            color: "#FFFFFF",
            fontFamily: Ae.typography.fontFamily,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column"
          },
          children: /* @__PURE__ */ _.jsxs(
            "div",
            {
              ref: d,
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "14px"
              },
              children: [
                /* @__PURE__ */ _.jsx(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      marginBottom: "10px"
                    },
                    children: /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          width: "clamp(220px, 52vw, 310px)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ _.jsx(S6, { width: "100%", height: "auto" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                  /* @__PURE__ */ _.jsx(
                    "p",
                    {
                      style: {
                        margin: 0,
                        fontSize: "12px",
                        color: "rgba(255, 255, 255, 0.62)",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase"
                      },
                      children: "How to Play"
                    }
                  ),
                  /* @__PURE__ */ _.jsxs(
                    "ol",
                    {
                      style: {
                        margin: 0,
                        padding: "0 0 0 18px",
                        display: "block",
                        fontSize: "clamp(13px, 1.8vw, 14px)",
                        lineHeight: 1.45,
                        color: "rgba(255, 255, 255, 0.88)"
                      },
                      children: [
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Roll five dice:" }),
                          " Each die carries six poker ranks from Ace down to 9."
                        ] }),
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Hold and re-roll:" }),
                          " You get up to three rolls per round. Lock any dice you want to keep, then roll the rest."
                        ] }),
                        /* @__PURE__ */ _.jsxs("li", { style: { marginBottom: 0 }, children: [
                          /* @__PURE__ */ _.jsx("strong", { style: { color: "#FFFFFF" }, children: "Build the best hand:" }),
                          " Aim for the highest-ranking poker hand before your third roll ends."
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ _.jsxs(
                  "div",
                  {
                    style: {
                      padding: "10px 12px",
                      borderRadius: Ae.radii.md,
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    },
                    children: [
                      /* @__PURE__ */ _.jsx(
                        "span",
                        {
                          style: {
                            fontSize: "11px",
                            fontWeight: Ae.typography.weights.bold,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: Ae.palette.primary
                          },
                          children: "Hand Rankings (Highest to Lowest)"
                        }
                      ),
                      /* @__PURE__ */ _.jsx(
                        "div",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: "6px 12px"
                          },
                          children: R9.map(({ rank: v, example: b }, T) => /* @__PURE__ */ _.jsxs(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "6px",
                                fontSize: "12px"
                              },
                              children: [
                                /* @__PURE__ */ _.jsxs("span", { style: { color: "rgba(255, 255, 255, 0.9)", whiteSpace: "nowrap" }, children: [
                                  T + 1,
                                  ". ",
                                  v
                                ] }),
                                /* @__PURE__ */ _.jsx(
                                  "span",
                                  {
                                    style: {
                                      fontFamily: Ae.typography.monoFontFamily,
                                      fontSize: "11px",
                                      color: "rgba(255, 255, 255, 0.55)",
                                      whiteSpace: "nowrap"
                                    },
                                    children: b
                                  }
                                )
                              ]
                            },
                            v
                          ))
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "div",
                  {
                    style: {
                      flexShrink: 0,
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                      paddingTop: "6px"
                    },
                    children: /* @__PURE__ */ _.jsx(
                      Dn,
                      {
                        variant: "primary",
                        size: "fat",
                        label: o ? "Resume" : "Play",
                        onMouseEnter: () => g("start"),
                        onClick: () => y(() => i == null ? void 0 : i(), "forward"),
                        style: {
                          minWidth: "160px",
                          fontWeight: 800,
                          fontSize: "16px",
                          letterSpacing: "0.02em",
                          background: "linear-gradient(180deg, #fdfd5e 0%, #FCFF20 100%)",
                          color: "#000000",
                          boxShadow: p === "start" ? "0 0 0 3px rgba(255, 255, 255, 0.45), 0 4px 16px rgba(252, 255, 32, 0.45)" : "0 3px 12px rgba(252, 255, 32, 0.35)"
                        }
                      }
                    )
                  }
                )
              ]
            }
          )
        }
      )
    }
  );
}
const C6 = {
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
}, hu = Object.fromEntries(
  C6.sounds.map((c) => [c.id, c])
);
let Jt = null, zu = null, xu = !0;
function O9() {
  if (typeof window > "u") return null;
  if (!Jt) {
    const c = window.AudioContext || window.webkitAudioContext;
    if (c) {
      Jt = new c();
      const i = Jt.createDynamicsCompressor();
      i.threshold.setValueAtTime(-10, Jt.currentTime), i.knee.setValueAtTime(8, Jt.currentTime), i.ratio.setValueAtTime(4, Jt.currentTime), i.attack.setValueAtTime(3e-3, Jt.currentTime), i.release.setValueAtTime(0.2, Jt.currentTime), i.connect(Jt.destination), zu = Jt.createGain(), zu.gain.setValueAtTime(xu ? 0 : 0.8, Jt.currentTime), zu.connect(i);
    }
  }
  return Jt && Jt.state === "suspended" && Jt.resume().catch(() => {
  }), Jt;
}
function j9(c) {
  return xu = c, zu && Jt && zu.gain.setValueAtTime(xu ? 0 : 0.8, Jt.currentTime), xu || O9(), xu;
}
class B9 {
  constructor() {
    sa(this, "audioCtx", null);
    sa(this, "masterGain", null);
    sa(this, "compressor", null);
    sa(this, "bufferCache", /* @__PURE__ */ new Map());
    sa(this, "pendingFetches", /* @__PURE__ */ new Map());
    sa(this, "activeInstances", /* @__PURE__ */ new Set());
    sa(this, "categoryGains", /* @__PURE__ */ new Map());
    sa(this, "masterVolume", 0.8);
    sa(this, "basePath", "");
    sa(this, "muted", !1);
    if (typeof window < "u") {
      const i = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", i), window.removeEventListener("keydown", i);
      };
      window.addEventListener("pointerdown", i, { once: !0 }), window.addEventListener("keydown", i, { once: !0 });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(i) {
    this.basePath = i.endsWith("/") ? i.slice(0, -1) : i;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const i = window.AudioContext || window.webkitAudioContext;
      if (i) {
        this.audioCtx = new i(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
        const l = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(l, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(i) {
    const l = this.getAudioContext();
    if (!l || !this.masterGain) return null;
    if (!this.categoryGains.has(i)) {
      const u = l.createGain();
      u.gain.setValueAtTime(1, l.currentTime), u.connect(this.masterGain), this.categoryGains.set(i, u);
    }
    return this.categoryGains.get(i) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(i) {
    const l = hu[i];
    if (!l)
      return console.warn(`[Modern Flash Sound] Sound id "${i}" not found in catalog.`), null;
    if (this.bufferCache.has(l.path))
      return this.bufferCache.get(l.path);
    if (this.pendingFetches.has(l.path))
      return this.pendingFetches.get(l.path);
    const u = (async () => {
      try {
        const o = this.getAudioContext();
        if (!o) return null;
        const f = this.basePath ? `${this.basePath}${l.path}` : l.path, d = await fetch(f);
        if (!d.ok)
          throw new Error(`HTTP ${d.status} loading ${f}`);
        const h = await d.arrayBuffer(), p = await o.decodeAudioData(h);
        return this.bufferCache.set(l.path, p), p;
      } catch (o) {
        return console.warn(`[Modern Flash Sound] Failed to load "${l.path}":`, o), null;
      } finally {
        this.pendingFetches.delete(l.path);
      }
    })();
    return this.pendingFetches.set(l.path, u), u;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(i) {
    const l = Object.keys(hu).filter(
      (u) => hu[u].category === i
    );
    await Promise.all(l.map((u) => this.loadSound(u)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(i, l = {}) {
    const u = this.getAudioContext();
    if (!u || this.isMuted()) return null;
    const o = await this.loadSound(i);
    if (!o) return null;
    const f = hu[i], d = this.getCategoryGain(f.category);
    if (!d) return null;
    const h = u.currentTime, p = u.createBufferSource();
    p.buffer = o, p.loop = l.loop ?? !1, l.playbackRate !== void 0 && p.playbackRate.setValueAtTime(l.playbackRate, h);
    const g = u.createGain(), y = Math.max(0, Math.min(1, l.volume ?? 1));
    g.gain.setValueAtTime(y, h);
    let v;
    l.pan !== void 0 && typeof u.createStereoPanner == "function" ? (v = u.createStereoPanner(), v.pan.setValueAtTime(Math.max(-1, Math.min(1, l.pan)), h), p.connect(g), g.connect(v), v.connect(d)) : (p.connect(g), g.connect(d));
    const b = {
      source: p,
      gainNode: g,
      pannerNode: v,
      stop: () => {
        try {
          p.stop(), p.disconnect();
        } catch {
        }
        this.activeInstances.delete(b);
      }
    };
    return p.onended = () => {
      var T;
      this.activeInstances.delete(b), (T = l.onEnded) == null || T.call(l);
    }, this.activeInstances.add(b), p.start(h, Math.max(0, l.offset ?? 0)), b;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const i of Array.from(this.activeInstances))
      i.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(i) {
    this.masterVolume = Math.max(0, Math.min(1, i)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(i) {
    return this.muted = i, j9(i), this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(i ? 0 : this.masterVolume, this.audioCtx.currentTime), i || this.getAudioContext(), i;
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const i = !this.isMuted();
    return this.setMuted(i);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(i, l) {
    const u = this.getCategoryGain(i);
    u && this.audioCtx && u.gain.setValueAtTime(Math.max(0, Math.min(1, l)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return C6;
  }
  getCatalog() {
    return hu;
  }
}
const L9 = new B9();
function zt(c, i) {
  return L9.play(c, i);
}
const g5 = [
  "#FCFF20",
  // Flash Gold
  "#22C55E",
  // Emerald Victory
  "#38BDF8",
  // Sky Cyan
  "#EC4899",
  // Hot Pink
  "#F59E0B",
  // Amber Gold
  "#A855F7",
  // Royal Purple
  "#FFFFFF"
  // Crisp White
], D9 = ({
  active: c,
  count: i = 110,
  durationMs: l = 3600
}) => {
  const u = B.useRef(null), o = B.useRef(null);
  return B.useEffect(() => {
    if (!c) {
      o.current !== null && (cancelAnimationFrame(o.current), o.current = null);
      const E = u.current;
      if (E) {
        const S = E.getContext("2d");
        S && S.clearRect(0, 0, E.width, E.height);
      }
      return;
    }
    const f = u.current;
    if (!f) return;
    const d = f.getContext("2d");
    if (!d) return;
    const h = window.devicePixelRatio || 1, p = f.getBoundingClientRect(), g = p.width || window.innerWidth, y = p.height || window.innerHeight;
    f.width = g * h, f.height = y * h, d.scale(h, h);
    const v = performance.now(), b = Array.from({ length: i }, () => {
      const E = Math.PI * 0.15 + Math.random() * Math.PI * 0.7, S = 6 + Math.random() * 14, A = Math.random(), k = A < 0.6 ? "rect" : A < 0.85 ? "ribbon" : "circle";
      return {
        x: g * 0.5 + (Math.random() - 0.5) * (g * 0.4),
        y: y * 0.25 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 12 + Math.cos(E) * S * 0.4,
        vy: -Math.sin(E) * S,
        w: k === "ribbon" ? 6 + Math.random() * 6 : 8 + Math.random() * 6,
        h: k === "ribbon" ? 14 + Math.random() * 12 : 8 + Math.random() * 6,
        colour: g5[Math.floor(Math.random() * g5.length)],
        rotationX: Math.random() * Math.PI * 2,
        rotationY: Math.random() * Math.PI * 2,
        rotationZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 0.2,
        vRotY: (Math.random() - 0.5) * 0.2,
        vRotZ: (Math.random() - 0.5) * 0.1,
        opacity: 1,
        shape: k
      };
    }), T = (E) => {
      const S = E - v, A = Math.min(1, S / l);
      d.clearRect(0, 0, g, y);
      let k = 0;
      for (let U = 0; U < b.length; U += 1) {
        const D = b[U];
        if (D.x += D.vx, D.y += D.vy, D.vy += 0.32, D.vx *= 0.985, D.vy *= 0.99, D.rotationX += D.vRotX, D.rotationY += D.vRotY, D.rotationZ += D.vRotZ, A > 0.65 && (D.opacity = Math.max(0, 1 - (A - 0.65) / 0.35)), D.y < y + 40 && D.opacity > 0.01) {
          k += 1, d.save(), d.translate(D.x, D.y), d.rotate(D.rotationZ);
          const q = Math.cos(D.rotationY), H = Math.cos(D.rotationX);
          d.scale(q, H), d.globalAlpha = D.opacity, d.fillStyle = D.colour, D.shape === "circle" ? (d.beginPath(), d.arc(0, 0, D.w * 0.5, 0, Math.PI * 2), d.fill()) : d.fillRect(-D.w * 0.5, -D.h * 0.5, D.w, D.h), d.restore();
        }
      }
      k > 0 && A < 1 ? o.current = requestAnimationFrame(T) : (d.clearRect(0, 0, g, y), o.current = null);
    };
    return o.current = requestAnimationFrame(T), () => {
      o.current !== null && (cancelAnimationFrame(o.current), o.current = null);
    };
  }, [c, i, l]), /* @__PURE__ */ _.jsx(
    "canvas",
    {
      ref: u,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 60
      }
    }
  );
};
function N9({
  momentum: c,
  isKnockout: i,
  winner: l,
  p1Wins: u,
  p2Wins: o,
  roundNumber: f,
  onExit: d
}) {
  const h = B.useRef(null), p = Math.max(-2, Math.min(2, c)), g = Math.round((p + 2) / 4 * 100);
  return B.useEffect(() => {
    h.current && De.fromTo(
      h.current,
      { x: c > 0 ? 6 : c < 0 ? -6 : 0, scale: 1.02 },
      { x: 0, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.4)" }
    );
  }, [c, i]), /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: h,
      role: "meter",
      "aria-valuenow": p,
      "aria-valuemin": -2,
      "aria-valuemax": 2,
      "aria-label": "Knockout Tug of War Momentum",
      style: {
        width: "100%",
        maxWidth: "600px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ _.jsxs(
          "div",
          {
            style: {
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 4px",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif"
            },
            children: [
              /* @__PURE__ */ _.jsxs(
                "span",
                {
                  style: {
                    color: "#FCFF20",
                    textShadow: p > 0 ? "0 0 10px rgba(252, 255, 32, 0.8)" : "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px"
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs("span", { children: [
                      "You ",
                      typeof u == "number" ? `(${u})` : ""
                    ] }),
                    /* @__PURE__ */ _.jsx("span", { style: { fontSize: "9px", opacity: 0.7 }, children: p > 0 ? `+${p}` : "" })
                  ]
                }
              ),
              /* @__PURE__ */ _.jsx(
                "span",
                {
                  style: {
                    color: i ? "#EF4444" : "#FFFFFF",
                    fontSize: "11px",
                    fontWeight: 900,
                    letterSpacing: "0.12em"
                  },
                  children: i ? "K.O." : "VS"
                }
              ),
              /* @__PURE__ */ _.jsxs(
                "span",
                {
                  style: {
                    color: "#38BDF8",
                    textShadow: p < 0 ? "0 0 10px rgba(56, 189, 248, 0.8)" : "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px"
                  },
                  children: [
                    /* @__PURE__ */ _.jsx("span", { style: { fontSize: "9px", opacity: 0.7 }, children: p < 0 ? `+${Math.abs(p)}` : "" }),
                    /* @__PURE__ */ _.jsxs("span", { children: [
                      typeof o == "number" ? `(${o}) ` : "",
                      "Computer"
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "div",
          {
            style: {
              width: "100%",
              height: "16px",
              background: "#0F1117",
              border: "2px solid #27272A",
              borderRadius: "4px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.5)"
            },
            children: [
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    width: `${g}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #CA8A04 0%, #FCFF20 100%)",
                    boxShadow: p > 0 ? "0 0 12px rgba(252, 255, 32, 0.6)" : "none",
                    transition: "width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    height: "100%",
                    background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
                    boxShadow: p < 0 ? "0 0 12px rgba(56, 189, 248, 0.6)" : "none",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    pointerEvents: "none"
                  },
                  children: Array.from({ length: 3 }).map((y, v) => /* @__PURE__ */ _.jsx(
                    "div",
                    {
                      style: {
                        borderRight: v === 1 ? "2px solid #FFFFFF" : "1px solid rgba(0, 0, 0, 0.5)",
                        height: "100%",
                        opacity: v === 1 ? 0.9 : 0.45
                      }
                    },
                    v
                  ))
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: `${g}%`,
                    width: "4px",
                    height: "100%",
                    background: "#FFFFFF",
                    boxShadow: "0 0 8px #FFFFFF",
                    transform: "translateX(-50%)",
                    transition: "left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    pointerEvents: "none"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "div",
          {
            style: {
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 2px"
            },
            children: [
              /* @__PURE__ */ _.jsx("div", { style: { display: "flex", gap: "4px" }, children: [2, 1].map((y) => {
                const v = p >= y;
                return /* @__PURE__ */ _.jsx(
                  "span",
                  {
                    style: {
                      width: "6px",
                      height: "4px",
                      borderRadius: "1px",
                      background: v ? "#FCFF20" : "rgba(255, 255, 255, 0.15)",
                      boxShadow: v ? "0 0 6px #FCFF20" : "none",
                      transition: "background 0.25s ease"
                    }
                  },
                  y
                );
              }) }),
              /* @__PURE__ */ _.jsx(
                "span",
                {
                  style: {
                    fontSize: "9px",
                    color: "rgba(255, 255, 255, 0.35)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase"
                  },
                  children: i ? l === "p1" ? "YOU KNOCKOUT" : "COMPUTER KNOCKOUT" : "2 IN A ROW FOR K.O."
                }
              ),
              /* @__PURE__ */ _.jsx("div", { style: { display: "flex", gap: "4px" }, children: [1, 2].map((y) => {
                const v = p <= -y;
                return /* @__PURE__ */ _.jsx(
                  "span",
                  {
                    style: {
                      width: "6px",
                      height: "4px",
                      borderRadius: "1px",
                      background: v ? "#38BDF8" : "rgba(255, 255, 255, 0.15)",
                      boxShadow: v ? "0 0 6px #38BDF8" : "none",
                      transition: "background 0.25s ease"
                    }
                  },
                  y
                );
              }) })
            ]
          }
        )
      ]
    }
  );
}
function T6() {
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        background: "radial-gradient(ellipse 95% 90% at 50% 50%, #156239 0%, #0d4426 42%, #072a17 80%, #03140a 100%)",
        boxShadow: "inset 0 0 120px rgba(0, 0, 0, 0.85), inset 0 0 40px rgba(0, 0, 0, 0.95), inset 0 0 0 4px #1c130c, inset 0 0 0 6px rgba(0, 0, 0, 0.6)"
      },
      children: [
        /* @__PURE__ */ _.jsxs(
          "svg",
          {
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: 0.14,
              mixBlendMode: "overlay"
            },
            children: [
              /* @__PURE__ */ _.jsxs("filter", { id: "pokerBaizeNoise", children: [
                /* @__PURE__ */ _.jsx(
                  "feTurbulence",
                  {
                    type: "fractalNoise",
                    baseFrequency: "0.75",
                    numOctaves: "3",
                    stitchTiles: "stitch"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "feColorMatrix",
                  {
                    type: "matrix",
                    values: "0 0 0 0 0.1   0 0 0 0 0.5   0 0 0 0 0.2   0 0 0 0.6 0"
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsx("rect", { width: "100%", height: "100%", filter: "url(#pokerBaizeNoise)" })
            ]
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              position: "absolute",
              top: "25%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80%",
              height: "65%",
              background: "radial-gradient(ellipse at center, rgba(34, 197, 94, 0.15) 0%, rgba(21, 98, 57, 0.05) 55%, transparent 75%)",
              filter: "blur(32px)"
            }
          }
        )
      ]
    }
  );
}
function k9({
  outcome: c,
  isKnockout: i = !1,
  onNextRound: l,
  onExit: u
}) {
  const o = B.useRef(null), f = B.useRef(null);
  B.useEffect(() => {
    if (!o.current || !f.current) return;
    const v = De.context(() => {
      De.fromTo(
        o.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }
      ), c === "p1" ? De.fromTo(
        f.current,
        { scale: 0.2, rotation: -20 },
        { scale: 1, rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.45)" }
      ) : c === "p2" ? De.fromTo(
        f.current,
        { scale: 0.4, y: -24 },
        { scale: 1, y: 0, duration: 0.45, ease: "bounce.out" }
      ) : De.fromTo(
        f.current,
        { scale: 0.5, rotation: 15 },
        { scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" }
      );
    }, o);
    return () => v.revert();
  }, [c]);
  const d = c === "p1", h = c === "p2", p = d ? "#FCFF20" : h ? "#EF4444" : "#94A3B8", g = d ? "rgba(252, 255, 32, 0.14)" : h ? "rgba(239, 68, 68, 0.16)" : "rgba(148, 163, 184, 0.14)", y = d ? "rgba(252, 255, 32, 0.6)" : h ? "rgba(239, 68, 68, 0.6)" : "rgba(148, 163, 184, 0.4)";
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: o,
      role: "dialog",
      "aria-label": d ? "Victory" : h ? "Computer Wins" : "Draw",
      style: {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 28px",
        borderRadius: Ae.radii.lg,
        background: "rgba(14, 14, 18, 0.92)",
        border: `2px solid ${y}`,
        boxShadow: `0 0 32px ${g}, 0 20px 40px rgba(0, 0, 0, 0.85)`,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        gap: "12px",
        minWidth: "220px"
      },
      children: [
        /* @__PURE__ */ _.jsx(
          "svg",
          {
            ref: f,
            viewBox: "0 0 120 120",
            width: "96",
            height: "96",
            style: { overflow: "visible", filter: `drop-shadow(0 0 14px ${p}88)` },
            children: d ? (
              /* Winner Graphic: Radiant Stars & Golden Trophy / Crown */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "48", fill: "none", stroke: "#FCFF20", strokeWidth: "1", strokeDasharray: "4 6", opacity: "0.4" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "38", fill: "rgba(252, 255, 32, 0.15)" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 24 30 L 26 34 L 30 36 L 26 38 L 24 42 L 22 38 L 18 36 L 22 34 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 96 26 L 98 30 L 102 32 L 98 34 L 96 38 L 94 34 L 90 32 L 94 30 Z", fill: "#22C55E" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 90 84 L 92 87 L 95 88 L 92 89 L 90 92 L 88 89 L 85 88 L 88 87 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 30 74 C 26 58 32 42 42 34 M 90 74 C 94 58 88 42 78 34",
                    fill: "none",
                    stroke: "#22C55E",
                    strokeWidth: "3.5",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 36 78 L 32 46 L 48 58 L 60 40 L 72 58 L 88 46 L 84 78 Z",
                    fill: "#FCFF20",
                    stroke: "#2A2A2A",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx("rect", { x: "36", y: "78", width: "48", height: "8", rx: "3", fill: "#EAB308", stroke: "#2A2A2A", strokeWidth: "2" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "82", r: "2.5", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "48", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "72", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "32", cy: "46", r: "3", fill: "#FFFFFF" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "40", r: "3.5", fill: "#FFFFFF" }),
                /* @__PURE__ */ _.jsx("circle", { cx: "88", cy: "46", r: "3", fill: "#FFFFFF" })
              ] })
            ) : h ? (
              /* Loser Graphic: Shattered Skull / Broken Crown */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "44", fill: "rgba(239, 68, 68, 0.12)", stroke: "#EF4444", strokeWidth: "1.5", strokeDasharray: "3 3", opacity: "0.6" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 40 46 C 40 32 80 32 80 46 C 80 56 74 64 72 72 L 48 72 C 46 64 40 56 40 46 Z",
                    fill: "#1F2937",
                    stroke: "#EF4444",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 60 34 L 56 44 L 64 52 L 58 62",
                    fill: "none",
                    stroke: "#EF4444",
                    strokeWidth: "2",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ _.jsx("ellipse", { cx: "50", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("ellipse", { cx: "70", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "52", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "58", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx("rect", { x: "64", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ _.jsx(
                  "path",
                  {
                    d: "M 32 84 L 88 84 M 36 80 L 40 88 M 84 80 L 80 88",
                    fill: "none",
                    stroke: "#6B7280",
                    strokeWidth: "2.5",
                    strokeLinecap: "round"
                  }
                )
              ] })
            ) : (
              /* Tie Graphic: Balanced Scales */
              /* @__PURE__ */ _.jsxs("g", { children: [
                /* @__PURE__ */ _.jsx("circle", { cx: "60", cy: "60", r: "42", fill: "rgba(148, 163, 184, 0.1)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("line", { x1: "60", y1: "30", x2: "60", y2: "84", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ _.jsx("line", { x1: "36", y1: "46", x2: "84", y2: "46", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ _.jsx("polygon", { points: "60,26 56,32 64,32", fill: "#94A3B8" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 36 46 L 28 66 L 44 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("path", { d: "M 84 46 L 76 66 L 92 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ _.jsx("rect", { x: "46", y: "84", width: "28", height: "6", rx: "2", fill: "#94A3B8" })
              ] })
            )
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              fontSize: i ? "26px" : "22px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: p,
              fontFamily: Ae.typography.monoFontFamily,
              textShadow: `0 0 16px ${p}88`
            },
            children: i ? d ? "K.O. VICTORY" : "K.O. DEFEAT" : d ? "ROUND WON" : h ? "COMPUTER WINS" : "DRAW"
          }
        ),
        /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", gap: "8px", marginTop: "6px", alignItems: "center" }, children: [
          u && /* @__PURE__ */ _.jsx(
            Dn,
            {
              variant: "outline",
              size: "md",
              label: "Exit",
              onClick: u,
              style: {
                background: "transparent",
                border: "1.5px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                boxShadow: "none",
                minWidth: "90px",
                fontWeight: 700
              }
            }
          ),
          /* @__PURE__ */ _.jsx(
            Dn,
            {
              variant: "primary",
              size: "md",
              label: i ? "New Match" : "Next Round",
              onClick: l,
              style: {
                minWidth: "130px",
                fontWeight: 800
              }
            }
          )
        ] })
      ]
    }
  );
}
const sl = {
  A: 6,
  K: 5,
  Q: 4,
  J: 3,
  10: 2,
  9: 1,
  6: 6,
  5: 5,
  4: 4,
  3: 3,
  2: 2,
  1: 1
}, pu = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
};
function bu(c) {
  var f, d, h;
  const i = /* @__PURE__ */ new Map();
  c.forEach((p, g) => {
    const y = String(p), v = i.get(y);
    v ? v.push(g) : i.set(y, [g]);
  });
  const l = Array.from(i.entries()).sort((p, g) => g[1].length !== p[1].length ? g[1].length - p[1].length : (sl[g[0]] ?? 0) - (sl[p[0]] ?? 0)), u = l.map(([, p]) => p.length), o = sl[((f = l[0]) == null ? void 0 : f[0]) ?? "9"] ?? 1;
  if (u[0] === 5)
    return {
      rank: "five-of-a-kind",
      label: `Five of a Kind (${l[0][0]}s)`,
      tier: 8,
      points: 500 + o * 10,
      matchingIndices: l[0][1]
    };
  if (u[0] === 4)
    return {
      rank: "four-of-a-kind",
      label: `Four of a Kind (${l[0][0]}s)`,
      tier: 7,
      points: 400 + o * 10,
      matchingIndices: l[0][1]
    };
  if (u[0] === 3 && u[1] === 2)
    return {
      rank: "full-house",
      label: `Full House (${l[0][0]}s full of ${l[1][0]}s)`,
      tier: 6,
      points: 300 + o * 10,
      matchingIndices: [...l[0][1], ...l[1][1]]
    };
  if (l.length === 5) {
    const p = l.map(([v]) => sl[v] ?? 0).sort((v, b) => b - v), g = p[0] === 6 && p[1] === 5 && p[2] === 4 && p[3] === 3 && p[4] === 2, y = p[0] === 5 && p[1] === 4 && p[2] === 3 && p[3] === 2 && p[4] === 1;
    if (g || y)
      return {
        rank: "straight",
        label: g ? "Ace-High Straight" : "King-High Straight",
        tier: 5,
        points: g ? 275 : 250,
        matchingIndices: [0, 1, 2, 3, 4]
      };
  }
  return u[0] === 3 ? {
    rank: "three-of-a-kind",
    label: `Three of a Kind (${l[0][0]}s)`,
    tier: 4,
    points: 200 + o * 10,
    matchingIndices: l[0][1]
  } : u[0] === 2 && u[1] === 2 ? {
    rank: "two-pair",
    label: `Two Pair (${l[0][0]}s & ${l[1][0]}s)`,
    tier: 3,
    points: 150 + o * 5,
    matchingIndices: [...l[0][1], ...l[1][1]]
  } : u[0] === 2 ? {
    rank: "one-pair",
    label: `Pair of ${l[0][0]}s`,
    tier: 2,
    points: 100 + o * 5,
    matchingIndices: l[0][1]
  } : {
    rank: "high-card",
    label: `High Card (${((d = l[0]) == null ? void 0 : d[0]) ?? "9"})`,
    tier: 1,
    points: 50 + o * 5,
    matchingIndices: ((h = l[0]) == null ? void 0 : h[1]) ?? [0]
  };
}
function F9(c, i) {
  return c.tier !== i.tier ? c.tier > i.tier ? 1 : -1 : c.points !== i.points ? c.points > i.points ? 1 : -1 : 0;
}
function U9(c) {
  const i = bu(c), l = [!1, !1, !1, !1, !1];
  if (i.tier >= 5)
    return [!0, !0, !0, !0, !0];
  if (i.tier === 4 || i.tier === 3)
    return i.matchingIndices.forEach((g) => {
      l[g] = !0;
    }), l;
  if (i.tier === 2)
    return i.matchingIndices.forEach((g) => {
      l[g] = !0;
    }), l;
  const u = c.map((g) => sl[String(g)] ?? 0), o = Array.from(new Set(u)).sort((g, y) => y - g), f = [6, 5, 4, 3].every((g) => o.includes(g)), d = [5, 4, 3, 2].every((g) => o.includes(g));
  if (f || d) {
    const g = f ? [6, 5, 4, 3] : [5, 4, 3, 2], y = /* @__PURE__ */ new Set();
    return c.forEach((v, b) => {
      const T = sl[String(v)] ?? 0;
      g.includes(T) && !y.has(T) && (l[b] = !0, y.add(T));
    }), l;
  }
  let h = 0, p = -1;
  return c.forEach((g, y) => {
    const v = sl[String(g)] ?? 0;
    v > h && (h = v, p = y);
  }), h >= 5 && p >= 0 && (l[p] = !0), l;
}
const gu = 5, qa = 3, os = 2, H9 = ["front", "right", "top", "left", "bottom"], Q9 = ["top", "left", "front", "bottom", "right"];
function Y9({
  onShowRules: c,
  onExit: i,
  onExitToSplash: l,
  onHomeFocusChange: u
}) {
  const o = B.useRef(null), f = B.useRef([]), d = B.useRef([null, null, null, null, null]), h = B.useRef([null, null, null, null, null]), p = B.useRef([null, null, null, null, null]), g = B.useRef([null, null, null, null, null]), y = B.useRef(null), [v, b] = B.useState("p1-ready"), [T, E] = B.useState(1), [S, A] = B.useState(0), [k, U] = B.useState(0), [D, q] = B.useState(null), [H, J] = B.useState(0), [F, V] = B.useState(!1), [K, P] = B.useState(null), he = B.useRef(H);
  he.current = H;
  const [ue, se] = B.useState(H9), [de, ie] = B.useState([!1, !1, !1, !1, !1]), [X, Z] = B.useState(0), [ee, xe] = B.useState(!1), [ve, ct] = B.useState(Q9), [ht, lt] = B.useState([!1, !1, !1, !1, !1]), [w, G] = B.useState(0), [re, te] = B.useState(!1), be = B.useRef(ue);
  be.current = ue;
  const Ce = B.useRef(ve);
  Ce.current = ve;
  const Te = B.useRef(X);
  Te.current = X;
  const $ = B.useRef(w);
  $.current = w;
  const ne = B.useRef(ee);
  ne.current = ee;
  const Je = B.useRef(re);
  Je.current = re;
  const It = B.useCallback(() => {
    f.current.forEach((me) => window.clearTimeout(me)), f.current = [];
  }, []);
  B.useEffect(() => (u == null || u(!1), () => {
    It();
  }), [It, u]), B.useEffect(() => {
    if (y.current && (v === "p1-ready" || v === "p1-decision")) {
      const me = De.to(y.current, {
        scale: 1.08,
        duration: 0.65,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      });
      return () => {
        me.kill(), y.current && De.set(y.current, { scale: 1 });
      };
    }
  }, [v]);
  const Et = B.useMemo(() => X === 0 ? null : bu(ue.map((me) => pu[me])), [ue, X]), nt = B.useMemo(() => w === 0 ? null : bu(ve.map((me) => pu[me])), [ve, w]), We = B.useCallback(
    (me, ye, Fe, Ue) => {
      It(), zt("ui/hover-01", { volume: 0.28 });
      const xt = me === "p1" ? [...be.current] : [...Ce.current], qe = me === "p1" ? d.current : h.current, pt = [...xt];
      let st = 0, Ve = !1;
      for (let W = 0; W < gu; W += 1) {
        if (ye[W])
          continue;
        Ve = !0;
        const oe = W * 40, Re = 0.72 + W % 3 * 0.08, Ge = oe + Re * 1e3;
        Ge > st && (st = Ge);
        const Cn = window.setTimeout(() => {
          const Yn = qe[W];
          if (Yn) {
            const yr = Yn.roll({
              duration: Re,
              spins: 2,
              tilt: { rx: 0, ry: 0, rz: 0 }
            });
            pt[W] = yr;
          }
        }, oe);
        f.current.push(Cn);
      }
      if (!Ve) {
        Ue(pt);
        return;
      }
      const Le = window.setTimeout(() => {
        me === "p1" ? (Te.current = Fe, se([...pt]), Z(Fe)) : ($.current = Fe, ct([...pt]), G(Fe)), Ue(pt);
      }, st + 50);
      f.current.push(Le);
    },
    [It]
  ), Se = B.useCallback(
    (me, ye) => {
      const Fe = bu(me.map((st) => pu[st])), Ue = bu(ye.map((st) => pu[st])), xt = F9(Fe, Ue);
      let qe;
      const pt = he.current;
      if (xt > 0) {
        qe = "p1", A((Ve) => Ve + 1);
        const st = Math.min(os, pt + 1);
        J(st), ie((Ve) => {
          const Le = [...Ve];
          return Fe.matchingIndices.forEach((W) => {
            Le[W] = !0;
          }), Le;
        }), Fe.matchingIndices.forEach((Ve) => {
          const Le = p.current[Ve];
          Le && De.fromTo(
            Le,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), st >= os ? (V(!0), P("p1"), zt("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          zt("jingles/win", { volume: 0.5 }), zt("arcade/kerching-01", { volume: 0.45 });
        }, 350)) : (zt("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          zt("pickups/coin-01", { volume: 0.4 });
        }, 200));
      } else if (xt < 0) {
        qe = "p2", U((Ve) => Ve + 1);
        const st = Math.max(-os, pt - 1);
        J(st), lt((Ve) => {
          const Le = [...Ve];
          return Ue.matchingIndices.forEach((W) => {
            Le[W] = !0;
          }), Le;
        }), Ue.matchingIndices.forEach((Ve) => {
          const Le = g.current[Ve];
          Le && De.fromTo(
            Le,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), st <= -os ? (V(!0), P("p2"), zt("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          zt("jingles/gameover", { volume: 0.5 }), zt("impact/hurt-01", { volume: 0.4 });
        }, 350)) : (zt("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          zt("ui/hover-01", { volume: 0.3 });
        }, 200));
      } else
        qe = "tie", zt("ui/confirm-01", { volume: 0.4 }), ie((st) => {
          const Ve = [...st];
          return Fe.matchingIndices.forEach((Le) => {
            Ve[Le] = !0;
          }), Ve;
        }), lt((st) => {
          const Ve = [...st];
          return Ue.matchingIndices.forEach((Le) => {
            Ve[Le] = !0;
          }), Ve;
        });
      q(qe), b("showdown");
    },
    []
  ), Ie = B.useCallback(() => {
    const me = $.current, ye = ne.current || Te.current >= qa;
    if (Je.current || me >= qa) {
      ye ? Se(be.current, Ce.current) : b("p1-decision");
      return;
    }
    b("p2-thinking"), zt("arcade/beep-01", { volume: 0.2 });
    const Ue = window.setTimeout(() => {
      const xt = Ce.current.map((pt) => pu[pt]), qe = U9(xt);
      if (lt(qe), qe.every(Boolean)) {
        te(!0), Je.current = !0, zt("ui/confirm-01", { volume: 0.3 }), ne.current || Te.current >= qa ? Se(be.current, Ce.current) : b("p1-decision");
        return;
      }
      b("p2-rolling"), We("p2", qe, me + 1, (pt) => {
        const st = me + 1;
        $.current = st;
        const Ve = ne.current || Te.current >= qa, Le = Je.current || st >= qa || qe.every(Boolean);
        Ve && Le ? Se(be.current, pt) : Ve ? Ie() : b("p1-decision");
      });
    }, 650);
    f.current.push(Ue);
  }, [We, Se]), Nt = B.useCallback(() => {
    const me = ne.current || Te.current >= qa, ye = Je.current || $.current >= qa;
    if (me && ye) {
      Se(be.current, Ce.current);
      return;
    }
    Ie();
  }, [Se, Ie]), Rt = B.useCallback(() => {
    It(), q(null), ie([!1, !1, !1, !1, !1]), lt([!1, !1, !1, !1, !1]), Z(0), G(0), Te.current = 0, $.current = 0, xe(!1), te(!1), ne.current = !1, Je.current = !1, zt("jingles/start", { volume: 0.45 });
    const me = ["front", "back", "right", "left", "top", "bottom"], ye = () => me[Math.floor(Math.random() * me.length)], Fe = Array.from({ length: gu }, () => ye()), Ue = Array.from({ length: gu }, () => ye());
    se(Fe), ct(Ue), be.current = Fe, Ce.current = Ue, b("p1-ready");
  }, [It]), xn = B.useCallback(() => {
    v === "p1-ready" && (b("p1-rolling"), We("p1", [!1, !1, !1, !1, !1], 1, () => {
      b("p2-roll1");
      const me = window.setTimeout(() => {
        We("p2", [!1, !1, !1, !1, !1], 1, () => {
          b("p1-decision");
        });
      }, 300);
      f.current.push(me);
    }));
  }, [We, v]);
  B.useEffect(() => (Rt(), o.current && De.fromTo(
    o.current,
    { opacity: 0 },
    { opacity: 1, duration: 0.22, ease: "power2.out", clearProps: "opacity" }
  ), () => {
    It();
  }), [It, Rt]);
  const ta = B.useCallback(
    (me) => {
      v === "p1-decision" && ie((ye) => {
        const Fe = [...ye];
        Fe[me] = !Fe[me];
        const Ue = p.current[me];
        return Ue && De.fromTo(
          Ue,
          { scale: Fe[me] ? 0.94 : 1.05 },
          { scale: 1, duration: 0.2, ease: "back.out(2)" }
        ), zt(Fe[me] ? "ui/toggle-on" : "ui/toggle-off", { volume: 0.22 }), Fe;
      });
    },
    [v]
  ), Qn = B.useCallback(() => {
    if (v !== "p1-decision") return;
    if (de.every(Boolean)) {
      xe(!0), ne.current = !0, zt("ui/confirm-01", { volume: 0.3 }), Nt();
      return;
    }
    const me = Te.current;
    if (me >= qa) {
      xe(!0), ne.current = !0, Nt();
      return;
    }
    b("p1-rolling"), We("p1", de, me + 1, () => {
      Nt();
    });
  }, [We, de, Nt, v]), oa = B.useCallback(() => {
    v === "p1-decision" && (xe(!0), ne.current = !0, zt("ui/confirm-01", { volume: 0.35 }), Nt());
  }, [Nt, v]), bn = B.useCallback(() => {
    It(), zt("ui/confirm-01", { volume: 0.3 }), l ? l() : c ? c() : i && i();
  }, [It, i, l, c]);
  B.useEffect(() => {
    const me = (ye) => {
      if (ye.key >= "1" && ye.key <= "5") {
        ye.preventDefault(), ta(Number(ye.key) - 1);
        return;
      }
      switch (ye.key) {
        case " ":
        case "Enter":
          ye.preventDefault(), v === "p1-ready" ? xn() : v === "p1-decision" ? Qn() : v === "showdown" && (F ? (J(0), V(!1), P(null), E(1)) : E((Fe) => Fe + 1), Rt());
          break;
        case "s":
        case "S":
          v === "p1-decision" && (ye.preventDefault(), oa());
          break;
        case "Escape":
          ye.preventDefault(), bn();
          break;
      }
    };
    return window.addEventListener("keydown", me), () => window.removeEventListener("keydown", me);
  }, [
    bn,
    xn,
    Qn,
    oa,
    ta,
    F,
    v,
    Rt
  ]);
  const Aa = v === "p1-ready" || v === "p1-decision" || v === "p1-rolling", Za = v === "p2-roll1" || v === "p2-thinking" || v === "p2-rolling", Sn = Math.max(0, qa - X);
  return /* @__PURE__ */ _.jsxs(
    "div",
    {
      ref: o,
      role: "region",
      "aria-label": "Poker Dice Head to Head Table",
      style: {
        flex: 1,
        width: "100%",
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
        userSelect: "none",
        fontFamily: Ae.typography.fontFamily,
        color: "#FFFFFF",
        padding: "20px clamp(6px, 1.5vw, 16px) 94px",
        gap: "8px",
        position: "relative"
      },
      children: [
        /* @__PURE__ */ _.jsx(T6, {}),
        v === "showdown" && D && /* @__PURE__ */ _.jsx(
          k9,
          {
            outcome: D,
            isKnockout: F,
            onExit: bn,
            onNextRound: () => {
              F ? (J(0), V(!1), P(null), E(1)) : E((me) => me + 1), Rt();
            }
          }
        ),
        /* @__PURE__ */ _.jsx(D9, { active: v === "showdown" && (D === "p1" || K === "p1") }),
        /* @__PURE__ */ _.jsx(
          "header",
          {
            style: {
              flexShrink: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              padding: "2px 4px 10px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            },
            children: /* @__PURE__ */ _.jsx(
              "div",
              {
                style: {
                  width: "clamp(230px, 44vw, 320px)",
                  display: "flex",
                  justifyContent: "center"
                },
                children: /* @__PURE__ */ _.jsx(S6, { width: "100%", height: "auto" })
              }
            )
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "main",
          {
            style: {
              flex: 1,
              minHeight: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(8px, 1.8vw, 16px)",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
              zIndex: 2
            },
            children: [
              /* @__PURE__ */ _.jsxs(
                "section",
                {
                  "aria-label": "Player 1 Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: Ae.radii.lg,
                    background: Aa ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: Aa ? `1.5px solid ${Ae.palette.primary}` : D === "p1" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((me) => /* @__PURE__ */ _.jsx(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: me <= X ? Ae.palette.primary : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: me <= X ? "0 0 6px rgba(252, 255, 32, 0.5)" : "none"
                                  }
                                },
                                me
                              ))
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: Et ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: Et ? Et.label : "..."
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: gu }).map((me, ye) => {
                          const Fe = de[ye], Ue = v === "showdown" && (D === "p1" || D === "tie") && ((Et == null ? void 0 : Et.matchingIndices.includes(ye)) ?? !1), xt = Fe || Ue, qe = v === "p1-decision";
                          return /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              ref: (pt) => {
                                p.current[ye] = pt;
                              },
                              type: "button",
                              disabled: !qe,
                              onClick: () => ta(ye),
                              "aria-pressed": xt,
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: Ue ? "rgba(34, 197, 94, 0.28)" : xt ? "rgba(252, 255, 32, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: Ue ? "2px solid #22C55E" : xt ? `2px solid ${Ae.palette.primary}` : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: Ae.radii.md,
                                padding: "2px",
                                cursor: qe ? "pointer" : "default",
                                boxShadow: Ue ? "0 0 22px rgba(34, 197, 94, 0.65), inset 0 0 10px rgba(34, 197, 94, 0.35)" : xt ? "0 0 16px rgba(252, 255, 32, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ _.jsx(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ _.jsx(
                                    As,
                                    {
                                      ref: (pt) => {
                                        d.current[ye] = pt;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - ye * 5 % 10,
                                        ry: (ye % 2 === 0 ? 1 : -1) * (24 + ye * 7 % 12),
                                        rz: ye * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            ye
                          );
                        })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ _.jsxs(
                "section",
                {
                  "aria-label": "Computer Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: Ae.radii.lg,
                    background: Za ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: Za ? "1.5px solid #38BDF8" : D === "p2" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: nt ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: nt ? nt.label : "..."
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                right: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((me) => /* @__PURE__ */ _.jsx(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: me <= w ? "#38BDF8" : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: me <= w ? "0 0 6px rgba(56, 189, 248, 0.5)" : "none"
                                  }
                                },
                                me
                              ))
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: gu }).map((me, ye) => {
                          const Fe = ht[ye], Ue = v === "showdown" && (D === "p2" || D === "tie") && ((nt == null ? void 0 : nt.matchingIndices.includes(ye)) ?? !1), xt = Fe || Ue;
                          return /* @__PURE__ */ _.jsx(
                            "div",
                            {
                              ref: (qe) => {
                                g.current[ye] = qe;
                              },
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: Ue ? "rgba(56, 189, 248, 0.28)" : xt ? "rgba(56, 189, 248, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: Ue || xt ? "2px solid #38BDF8" : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: Ae.radii.md,
                                padding: "2px",
                                boxShadow: Ue ? "0 0 22px rgba(56, 189, 248, 0.65), inset 0 0 10px rgba(56, 189, 248, 0.35)" : xt ? "0 0 16px rgba(56, 189, 248, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ _.jsx(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ _.jsx(
                                    As,
                                    {
                                      ref: (qe) => {
                                        h.current[ye] = qe;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - (ye + 2) * 5 % 10,
                                        ry: ((ye + 1) % 2 === 0 ? 1 : -1) * (24 + (ye + 3) * 7 % 12),
                                        rz: (ye + 2) * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            ye
                          );
                        })
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsxs(
          "footer",
          {
            style: {
              flexShrink: 0,
              height: "64px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              paddingTop: "6px",
              paddingBottom: "10px",
              position: "relative",
              zIndex: 2
            },
            children: [
              v === "p1-ready" && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(
                  Dn,
                  {
                    variant: "outline",
                    size: "md",
                    label: "Exit",
                    onClick: bn,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700
                    }
                  }
                ),
                /* @__PURE__ */ _.jsx("div", { ref: y, style: { display: "inline-flex" }, children: /* @__PURE__ */ _.jsx(
                  Dn,
                  {
                    variant: "primary",
                    size: "md",
                    label: "Roll",
                    onClick: xn,
                    style: { minWidth: "130px", fontWeight: 800 }
                  }
                ) })
              ] }),
              v === "p1-decision" && Sn > 0 && !ee && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
                /* @__PURE__ */ _.jsx(
                  Dn,
                  {
                    variant: "outline",
                    size: "md",
                    label: "Exit",
                    onClick: bn,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700
                    }
                  }
                ),
                /* @__PURE__ */ _.jsx(
                  Dn,
                  {
                    variant: "outline",
                    size: "md",
                    label: "Stand",
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.3)",
                      color: "rgba(255, 255, 255, 0.85)",
                      boxShadow: "none",
                      minWidth: "90px"
                    },
                    onClick: oa
                  }
                ),
                /* @__PURE__ */ _.jsx("div", { ref: y, style: { display: "inline-flex" }, children: /* @__PURE__ */ _.jsx(
                  Dn,
                  {
                    variant: "primary",
                    size: "md",
                    label: `Roll (${Sn})`,
                    onClick: Qn,
                    style: { minWidth: "120px", fontWeight: 800 }
                  }
                ) })
              ] }),
              v === "p1-rolling" && /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: Ae.radii.pill,
                    background: "rgba(255, 255, 255, 0.08)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(255, 255, 255, 0.75)"
                  },
                  children: "Rolling..."
                }
              ),
              (v === "p2-roll1" || v === "p2-rolling" || v === "p2-thinking") && /* @__PURE__ */ _.jsx(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: Ae.radii.pill,
                    background: "rgba(56, 189, 248, 0.12)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#38BDF8",
                    letterSpacing: "0.04em"
                  },
                  children: "Computer Turn..."
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ _.jsx(
          "div",
          {
            style: {
              flexShrink: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              padding: "0 4px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2
            },
            children: /* @__PURE__ */ _.jsx(
              N9,
              {
                momentum: H,
                isKnockout: F,
                winner: K,
                p1Wins: S,
                p2Wins: k,
                roundNumber: T
              }
            )
          }
        )
      ]
    }
  );
}
var q9 = w5(), E1 = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var y5;
function V9() {
  return y5 || (y5 = 1, (function(c) {
    (function() {
      var i = {}.hasOwnProperty;
      function l() {
        for (var f = "", d = 0; d < arguments.length; d++) {
          var h = arguments[d];
          h && (f = o(f, u(h)));
        }
        return f;
      }
      function u(f) {
        if (typeof f == "string" || typeof f == "number")
          return f;
        if (typeof f != "object")
          return "";
        if (Array.isArray(f))
          return l.apply(null, f);
        if (f.toString !== Object.prototype.toString && !f.toString.toString().includes("[native code]"))
          return f.toString();
        var d = "";
        for (var h in f)
          i.call(f, h) && f[h] && (d = o(d, h));
        return d;
      }
      function o(f, d) {
        return d ? f ? f + " " + d : f + d : f;
      }
      c.exports ? (l.default = l, c.exports = l) : window.classNames = l;
    })();
  })(E1)), E1.exports;
}
var G9 = V9();
const w6 = /* @__PURE__ */ X1(G9);
var cs = { exports: {} }, fs = { exports: {} }, R1, v5;
function K9() {
  if (v5) return R1;
  v5 = 1;
  var c = 1e3, i = c * 60, l = i * 60, u = l * 24, o = u * 365.25;
  R1 = function(g, y) {
    y = y || {};
    var v = typeof g;
    if (v === "string" && g.length > 0)
      return f(g);
    if (v === "number" && isNaN(g) === !1)
      return y.long ? h(g) : d(g);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(g)
    );
  };
  function f(g) {
    if (g = String(g), !(g.length > 100)) {
      var y = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        g
      );
      if (y) {
        var v = parseFloat(y[1]), b = (y[2] || "ms").toLowerCase();
        switch (b) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return v * o;
          case "days":
          case "day":
          case "d":
            return v * u;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return v * l;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return v * i;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return v * c;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return v;
          default:
            return;
        }
      }
    }
  }
  function d(g) {
    return g >= u ? Math.round(g / u) + "d" : g >= l ? Math.round(g / l) + "h" : g >= i ? Math.round(g / i) + "m" : g >= c ? Math.round(g / c) + "s" : g + "ms";
  }
  function h(g) {
    return p(g, u, "day") || p(g, l, "hour") || p(g, i, "minute") || p(g, c, "second") || g + " ms";
  }
  function p(g, y, v) {
    if (!(g < y))
      return g < y * 1.5 ? Math.floor(g / y) + " " + v : Math.ceil(g / y) + " " + v + "s";
  }
  return R1;
}
var _5;
function X9() {
  return _5 || (_5 = 1, (function(c, i) {
    i = c.exports = o.debug = o.default = o, i.coerce = p, i.disable = d, i.enable = f, i.enabled = h, i.humanize = K9(), i.names = [], i.skips = [], i.formatters = {};
    var l;
    function u(g) {
      var y = 0, v;
      for (v in g)
        y = (y << 5) - y + g.charCodeAt(v), y |= 0;
      return i.colors[Math.abs(y) % i.colors.length];
    }
    function o(g) {
      function y() {
        if (y.enabled) {
          var v = y, b = +/* @__PURE__ */ new Date(), T = b - (l || b);
          v.diff = T, v.prev = l, v.curr = b, l = b;
          for (var E = new Array(arguments.length), S = 0; S < E.length; S++)
            E[S] = arguments[S];
          E[0] = i.coerce(E[0]), typeof E[0] != "string" && E.unshift("%O");
          var A = 0;
          E[0] = E[0].replace(/%([a-zA-Z%])/g, function(U, D) {
            if (U === "%%") return U;
            A++;
            var q = i.formatters[D];
            if (typeof q == "function") {
              var H = E[A];
              U = q.call(v, H), E.splice(A, 1), A--;
            }
            return U;
          }), i.formatArgs.call(v, E);
          var k = y.log || i.log || console.log.bind(console);
          k.apply(v, E);
        }
      }
      return y.namespace = g, y.enabled = i.enabled(g), y.useColors = i.useColors(), y.color = u(g), typeof i.init == "function" && i.init(y), y;
    }
    function f(g) {
      i.save(g), i.names = [], i.skips = [];
      for (var y = (typeof g == "string" ? g : "").split(/[\s,]+/), v = y.length, b = 0; b < v; b++)
        y[b] && (g = y[b].replace(/\*/g, ".*?"), g[0] === "-" ? i.skips.push(new RegExp("^" + g.substr(1) + "$")) : i.names.push(new RegExp("^" + g + "$")));
    }
    function d() {
      i.enable("");
    }
    function h(g) {
      var y, v;
      for (y = 0, v = i.skips.length; y < v; y++)
        if (i.skips[y].test(g))
          return !1;
      for (y = 0, v = i.names.length; y < v; y++)
        if (i.names[y].test(g))
          return !0;
      return !1;
    }
    function p(g) {
      return g instanceof Error ? g.stack || g.message : g;
    }
  })(fs, fs.exports)), fs.exports;
}
var x5;
function Z9() {
  return x5 || (x5 = 1, (function(c, i) {
    i = c.exports = X9(), i.log = o, i.formatArgs = u, i.save = f, i.load = d, i.useColors = l, i.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : h(), i.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function l() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    i.formatters.j = function(p) {
      try {
        return JSON.stringify(p);
      } catch (g) {
        return "[UnexpectedJSONParseError]: " + g.message;
      }
    };
    function u(p) {
      var g = this.useColors;
      if (p[0] = (g ? "%c" : "") + this.namespace + (g ? " %c" : " ") + p[0] + (g ? "%c " : " ") + "+" + i.humanize(this.diff), !!g) {
        var y = "color: " + this.color;
        p.splice(1, 0, y, "color: inherit");
        var v = 0, b = 0;
        p[0].replace(/%[a-zA-Z%]/g, function(T) {
          T !== "%%" && (v++, T === "%c" && (b = v));
        }), p.splice(b, 0, y);
      }
    }
    function o() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function f(p) {
      try {
        p == null ? i.storage.removeItem("debug") : i.storage.debug = p;
      } catch {
      }
    }
    function d() {
      var p;
      try {
        p = i.storage.debug;
      } catch {
      }
      return !p && typeof process < "u" && "env" in process && (p = process.env.DEBUG), p;
    }
    i.enable(d());
    function h() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(cs, cs.exports)), cs.exports;
}
var M1, b5;
function J9() {
  if (b5) return M1;
  b5 = 1;
  var c = Z9()("jsonp");
  M1 = u;
  var i = 0;
  function l() {
  }
  function u(o, f, d) {
    typeof f == "function" && (d = f, f = {}), f || (f = {});
    var h = f.prefix || "__jp", p = f.name || h + i++, g = f.param || "callback", y = f.timeout != null ? f.timeout : 6e4, v = encodeURIComponent, b = document.getElementsByTagName("script")[0] || document.head, T, E;
    y && (E = setTimeout(function() {
      S(), d && d(new Error("Timeout"));
    }, y));
    function S() {
      T.parentNode && T.parentNode.removeChild(T), window[p] = l, E && clearTimeout(E);
    }
    function A() {
      window[p] && S();
    }
    return window[p] = function(k) {
      c("jsonp got", k), S(), d && d(null, k);
    }, o += (~o.indexOf("?") ? "&" : "?") + g + "=" + v(p), o = o.replace("?&", "?"), c('jsonp req "%s"', o), T = document.createElement("script"), T.src = o, b.parentNode.insertBefore(T, b), A;
  }
  return M1;
}
var W9 = J9();
const hl = /* @__PURE__ */ X1(W9);
var I9 = Object.defineProperty, P9 = Object.defineProperties, $9 = Object.getOwnPropertyDescriptors, zs = Object.getOwnPropertySymbols, z6 = Object.prototype.hasOwnProperty, A6 = Object.prototype.propertyIsEnumerable, S5 = (c, i, l) => i in c ? I9(c, i, { enumerable: !0, configurable: !0, writable: !0, value: l }) : c[i] = l, fe = (c, i) => {
  for (var l in i || (i = {}))
    z6.call(i, l) && S5(c, l, i[l]);
  if (zs)
    for (var l of zs(i))
      A6.call(i, l) && S5(c, l, i[l]);
  return c;
}, ge = (c, i) => P9(c, $9(i)), et = (c, i) => {
  var l = {};
  for (var u in c)
    z6.call(c, u) && i.indexOf(u) < 0 && (l[u] = c[u]);
  if (c != null && zs)
    for (var u of zs(c))
      i.indexOf(u) < 0 && A6.call(c, u) && (l[u] = c[u]);
  return l;
};
function ep(c, i) {
  return B.Children.map(c, (l) => !B.isValidElement(l) || l.props.fill !== void 0 ? l : B.cloneElement(l, { fill: i }));
}
function Tt(c) {
  var i = c, {
    bgStyle: l = {},
    borderRadius: u = 0,
    children: o,
    color: f,
    iconFillColor: d = "white",
    round: h = !1,
    size: p = 64
  } = i, g = et(i, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const y = ep(o, d);
  return /* @__PURE__ */ _.jsxs("svg", ge(fe({ viewBox: "0 0 64 64", width: p, height: p }, g), { children: [
    h ? /* @__PURE__ */ _.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: l }) : /* @__PURE__ */ _.jsx(
      "rect",
      {
        width: "64",
        height: "64",
        rx: u,
        ry: u,
        fill: f,
        style: l
      }
    ),
    y
  ] }));
}
function tp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#1185FE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class np extends Error {
  constructor(i) {
    super(i), this.name = "AssertionError";
  }
}
function ot(c, i) {
  if (!c)
    throw new np(i);
}
function tt(c) {
  const i = Object.entries(c).filter(([, l]) => l != null).map(([l, u]) => `${encodeURIComponent(l)}=${encodeURIComponent(String(u))}`);
  return i.length > 0 ? `?${i.join("&")}` : "";
}
const ap = {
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
}, ip = (c) => !!c && (typeof c == "object" || typeof c == "function") && "then" in c && typeof c.then == "function", lp = (c, i) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - c / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - i / 2
}), rp = (c, i) => ({
  top: (window.screen.height - i) / 2,
  left: (window.screen.width - c) / 2
});
function up(c) {
  var i;
  const l = B.Children.toArray(c);
  if (l.length !== 1)
    return;
  const [u] = l;
  if (B.isValidElement(u))
    return u.props.round ? "50%" : (i = u.props.borderRadius) != null ? i : 0;
}
function E6(c) {
  return B.Children.toArray(c).some((i) => typeof i == "string" ? i.trim().length > 0 : typeof i == "number" ? !0 : B.isValidElement(i) ? E6(i.props.children) : !1);
}
function sp(c, i, l) {
  var u = i, { height: o, width: f } = u, d = et(u, ["height", "width"]);
  const h = fe({
    height: o,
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
  }, d), p = window.open(
    c,
    "",
    Object.keys(h).map((g) => `${g}=${h[g]}`).join(", ")
  );
  if (l) {
    const g = window.setInterval(() => {
      try {
        (p === null || p.closed) && (window.clearInterval(g), l(p));
      } catch (y) {
        console.error(y);
      }
    }, 1e3);
  }
  return p;
}
function mt(c) {
  var i = c, {
    "aria-label": l,
    "aria-labelledby": u,
    beforeOnClick: o,
    children: f,
    className: d,
    disabled: h,
    disabledStyle: p = { opacity: 0.6 },
    forwardedRef: g,
    htmlTitle: y,
    networkLink: v,
    networkName: b,
    onClick: T,
    onShareWindowClose: E,
    openShareDialogOnClick: S = !0,
    opts: A,
    resetButtonStyle: k = !0,
    style: U,
    title: D,
    type: q = "button",
    url: H,
    windowHeight: J = 400,
    windowPosition: F = "windowCenter",
    windowWidth: V = 550
  } = i, K = et(i, [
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
  const P = up(f), he = !l && !u && !E6(f) ? ap[b] : void 0, ue = async (ie) => {
    if (h)
      return;
    const X = v(H, A);
    if (ie.preventDefault(), o) {
      const Z = o();
      ip(Z) && await Z;
    }
    if (S) {
      const Z = fe({
        height: J,
        width: V
      }, F === "windowCenter" ? lp(V, J) : rp(V, J));
      sp(X, Z, E);
    }
    T && T(ie, X);
  }, se = w6(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!h,
      disabled: !!h
    },
    d
  ), de = fe(fe(k ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: P,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, U), h && p);
  return /* @__PURE__ */ _.jsx(
    "button",
    ge(fe({}, K), {
      "aria-label": l || he,
      "aria-labelledby": u,
      className: se,
      disabled: h,
      onClick: ue,
      ref: g,
      style: de,
      title: y,
      type: q,
      children: f
    })
  );
}
function op(c, { title: i, separator: l }) {
  return ot(c, "bluesky.url"), "https://bsky.app/intent/compose" + tt({
    text: i ? i + l + c : c
  });
}
const R6 = B.forwardRef(
  (c, i) => {
    var l = c, { separator: u, title: o } = l, f = et(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "bluesky",
        networkLink: op,
        opts: {
          title: o,
          separator: u || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
R6.displayName = "BlueskyShareButton";
function cp(c, { subject: i, body: l, separator: u }) {
  return "mailto:" + tt({ subject: i, body: l ? l + u + c : c });
}
const fp = B.forwardRef(
  (c, i) => {
    var l = c, { body: u, separator: o, subject: f } = l, d = et(l, ["body", "separator", "subject"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, d), {
        forwardedRef: i,
        networkName: "email",
        networkLink: cp,
        onClick: (h, p) => {
          window.location.href = p;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: f,
          body: u,
          separator: o || " "
        }
      })
    );
  }
);
fp.displayName = "EmailShareButton";
function dp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#0866FF" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function mp(c, { appId: i, redirectUri: l, to: u }) {
  return "https://www.facebook.com/dialog/send" + tt({
    link: c,
    redirect_uri: l || c,
    app_id: i,
    to: u
  });
}
const hp = B.forwardRef((c, i) => {
  var l = c, { appId: u, redirectUri: o, to: f } = l, d = et(l, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ _.jsx(
    mt,
    ge(fe({}, d), {
      forwardedRef: i,
      networkName: "facebookmessenger",
      networkLink: mp,
      opts: {
        appId: u,
        redirectUri: o,
        to: f
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
hp.displayName = "FacebookMessengerShareButton";
function pp(c, { hashtag: i }) {
  return ot(c, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + tt({ u: c, hashtag: i });
}
const M6 = B.forwardRef(
  (c, i) => {
    var l = c, { hashtag: u } = l, o = et(l, ["hashtag"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "facebook",
        networkLink: pp,
        opts: { hashtag: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
M6.displayName = "FacebookShareButton";
function gp() {
  const c = B.useRef(!1);
  return B.useEffect(() => (c.current = !0, () => {
    c.current = !1;
  }), []), B.useCallback(() => c.current, []);
}
function yp(c) {
  var i = c, {
    children: l = (b) => b,
    className: u,
    getCount: o,
    url: f
  } = i, d = et(i, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const h = gp(), [p, g] = B.useState(void 0), [y, v] = B.useState(!1);
  return B.useEffect(() => {
    v(!0), o(f, (b) => {
      h() && (g(b), v(!1));
    });
  }, [f]), /* @__PURE__ */ _.jsx("span", ge(fe({ className: w6("react-share__ShareCount", u) }, d), { children: !y && p !== void 0 && l(p) }));
}
function pl(c) {
  const i = (l) => /* @__PURE__ */ _.jsx(yp, fe({ getCount: c }, l));
  return i.displayName = `ShareCount(${c.name})`, i;
}
function vp(c, i) {
  const l = `https://graph.facebook.com/?id=${c}&fields=og_object{engagement}`;
  hl(l, (u, o) => {
    i(
      !u && o && o.og_object && o.og_object.engagement ? o.og_object.engagement.count : void 0
    );
  });
}
pl(vp);
function _p(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#00A4DE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function xp(c, { title: i }) {
  return ot(c, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${c}&title=${i}`;
}
const O6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "hatena",
        networkLink: xp,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
O6.displayName = "HatenaShareButton";
function bp(c, i) {
  hl(
    "https://bookmark.hatenaapis.com/count/entry" + tt({
      url: c
    }),
    (u, o) => {
      i(o ?? void 0);
    }
  );
}
pl(bp);
function Sp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#1F1F1F" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function Cp(c, { title: i, description: l }) {
  return ot(c, "instapaper.url"), "http://www.instapaper.com/hello2" + tt({
    url: c,
    title: i,
    description: l
  });
}
const j6 = B.forwardRef(
  (c, i) => {
    var l = c, { description: u, title: o } = l, f = et(l, ["description", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "instapaper",
        networkLink: Cp,
        opts: {
          title: o,
          description: u
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
j6.displayName = "InstapaperShareButton";
function Tp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#06C755" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function wp(c, { title: i }) {
  return ot(c, "line.url"), "https://social-plugins.line.me/lineit/share" + tt({
    url: c,
    text: i
  });
}
const B6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "line",
        networkLink: wp,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
B6.displayName = "LineShareButton";
function zp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#0077B5" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function Ap(c, { title: i, summary: l, source: u }) {
  return ot(c, "linkedin.url"), "https://linkedin.com/shareArticle" + tt({ url: c, mini: "true", title: i, summary: l, source: u });
}
const L6 = B.forwardRef(
  (c, i) => {
    var l = c, { source: u, summary: o, title: f } = l, d = et(l, ["source", "summary", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, d), {
        forwardedRef: i,
        networkName: "linkedin",
        networkLink: Ap,
        opts: { title: f, summary: o, source: u },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
L6.displayName = "LinkedinShareButton";
function Ep(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#00B0EA" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function Rp(c, { title: i, description: l }) {
  return ot(c, "livejournal.url"), "https://www.livejournal.com/update.bml" + tt({
    subject: i,
    event: l
  });
}
const D6 = B.forwardRef(
  (c, i) => {
    var l = c, { description: u, title: o } = l, f = et(l, ["description", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "livejournal",
        networkLink: Rp,
        opts: {
          title: o,
          description: u
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
D6.displayName = "LivejournalShareButton";
function Mp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#005FF9" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function Op(c, { title: i, description: l, imageUrl: u }) {
  return ot(c, "mailru.url"), "https://connect.mail.ru/share" + tt({
    url: c,
    title: i,
    description: l,
    image_url: u
  });
}
const N6 = B.forwardRef(
  (c, i) => {
    var l = c, { description: u, imageUrl: o, title: f } = l, d = et(l, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, d), {
        forwardedRef: i,
        networkName: "mailru",
        networkLink: Op,
        opts: {
          title: f,
          description: u,
          imageUrl: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
N6.displayName = "MailruShareButton";
function jp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#FF7700" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function Bp(c, { title: i, description: l, image: u }) {
  return ot(c, "ok.url"), "https://connect.ok.ru/offer" + tt({
    url: c,
    title: i,
    description: l,
    imageUrl: u
  });
}
const k6 = B.forwardRef(
  (c, i) => {
    var l = c, { description: u, image: o, title: f } = l, d = et(l, ["description", "image", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, d), {
        forwardedRef: i,
        networkName: "ok",
        networkLink: Bp,
        opts: {
          title: f,
          description: u,
          image: o
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
k6.displayName = "OKShareButton";
function Lp(c, i) {
  window.OK || (window.OK = {
    Share: {
      count: function(f, d) {
        var h, p;
        (p = (h = window.OK.callbacks)[f]) == null || p.call(h, d);
      }
    },
    callbacks: []
  });
  const l = "https://connect.ok.ru/dk", u = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(o, f) {
      var d, h;
      const p = o === "" ? 0 : parseInt(o.replace("react-share-", ""), 10);
      (h = (d = window.OK.callbacks)[p]) == null || h.call(d, f === "" ? void 0 : parseInt(f, 10));
    }
  }, window.OK.callbacks.push(i), hl(
    l + tt({
      "st.cmd": "extLike",
      uid: `react-share-${u}`,
      ref: c
    })
  );
}
pl(Lp);
function Dp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#E60023" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function Np(c, { media: i, description: l, pinId: u }) {
  return u ? `https://pinterest.com/pin/${u}/repin/x/` : (ot(c, "pinterest.url"), ot(i, "pinterest.media"), "https://pinterest.com/pin/create/button/" + tt({
    url: c,
    media: i,
    description: l
  }));
}
const F6 = B.forwardRef(
  (c, i) => {
    var l = c, { description: u, media: o, pinId: f } = l, d = et(l, ["description", "media", "pinId"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, d), {
        forwardedRef: i,
        networkName: "pinterest",
        networkLink: Np,
        opts: {
          media: o,
          description: u,
          pinId: f
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
F6.displayName = "PinterestShareButton";
function kp(c, i) {
  hl(
    "https://api.pinterest.com/v1/urls/count.json" + tt({
      url: c
    }),
    (u, o) => {
      i(o ? o.count : void 0);
    }
  );
}
pl(kp);
function Fp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#EF3F56" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Up(c, { title: i }) {
  return ot(c, "pocket.url"), "https://getpocket.com/save" + tt({
    url: c,
    title: i
  });
}
const U6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "pocket",
        networkLink: Up,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
U6.displayName = "PocketShareButton";
function Hp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#FF4500" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function Qp(c, { title: i }) {
  return ot(c, "reddit.url"), "https://www.reddit.com/submit" + tt({
    url: c,
    title: i
  });
}
const H6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "reddit",
        networkLink: Qp,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
H6.displayName = "RedditShareButton";
function Yp(c, { title: i }) {
  return ot(c, "gab.url"), "https://gab.com/compose" + tt({
    url: c,
    text: i
  });
}
const Q6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "gab",
        networkLink: Yp,
        opts: { title: u },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Q6.displayName = "GabShareButton";
function qp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#00d178" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Vp(c, i) {
  const l = `https://www.reddit.com/api/info.json?limit=1&url=${c}`;
  hl(l, { param: "jsonp" }, (u, o) => {
    i(
      !u && o && o.data && o.data.children.length > 0 && o.data.children[0].data.score ? o.data.children[0].data.score : void 0
    );
  });
}
pl(Vp);
function Gp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#26A5E4" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function Kp(c, { title: i }) {
  return ot(c, "telegram.url"), "https://telegram.me/share/url" + tt({
    url: c,
    text: i
  });
}
const Y6 = B.forwardRef(
  (c, i) => {
    var l = c, { title: u } = l, o = et(l, ["title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, o), {
        forwardedRef: i,
        networkName: "telegram",
        networkLink: Kp,
        opts: { title: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Y6.displayName = "TelegramShareButton";
function Xp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#000000" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function Zp(c, { title: i }) {
  return ot(c, "threads.url"), "https://threads.net/intent/post" + tt({
    url: c,
    text: i
  });
}
const q6 = B.forwardRef(
  (c, i) => {
    var l = c, { hashtags: u, related: o, title: f, via: d } = l, h = et(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, h), {
        forwardedRef: i,
        networkName: "threads",
        networkLink: Zp,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
q6.displayName = "ThreadsShareButton";
function Jp(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#36465D" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function Wp(c, {
  title: i,
  caption: l,
  tags: u,
  posttype: o
}) {
  return ot(c, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + tt({
    canonicalUrl: c,
    title: i,
    caption: l,
    tags: u,
    posttype: o
  });
}
const V6 = B.forwardRef(
  (c, i) => {
    var l = c, { caption: u, posttype: o, tags: f, title: d } = l, h = et(l, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, h), {
        forwardedRef: i,
        networkName: "tumblr",
        networkLink: Wp,
        opts: {
          title: d,
          tags: (f || []).join(","),
          caption: u,
          posttype: o || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
V6.displayName = "TumblrShareButton";
function Ip(c, i) {
  return hl(
    "https://api.tumblr.com/v2/share/stats" + tt({
      url: c
    }),
    (u, o) => {
      i(!u && o && o.response ? o.response.note_count : void 0);
    }
  );
}
pl(Ip);
function Pp(c, {
  title: i,
  via: l,
  hashtags: u = [],
  related: o = []
}) {
  return ot(c, "x.url"), ot(Array.isArray(u), "x.hashtags is not an array"), ot(Array.isArray(o), "x.related is not an array"), "https://twitter.com/intent/tweet" + tt({
    url: c,
    text: i,
    via: l,
    hashtags: u.length > 0 ? u.join(",") : void 0,
    related: o.length > 0 ? o.join(",") : void 0
  });
}
const G6 = B.forwardRef(
  (c, i) => {
    var l = c, { hashtags: u, related: o, title: f, via: d } = l, h = et(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, h), {
        forwardedRef: i,
        networkName: "twitter",
        networkLink: Pp,
        opts: {
          hashtags: u,
          title: f,
          via: d,
          related: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
G6.displayName = "XShareButton";
const K6 = B.forwardRef((c, i) => /* @__PURE__ */ _.jsx(G6, ge(fe({}, c), { ref: i })));
K6.displayName = "TwitterShareButton";
function $p(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#7360F2" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function eg(c, { title: i, separator: l }) {
  return ot(c, "viber.url"), "viber://forward" + tt({
    text: i ? i + l + c : c
  });
}
const X6 = B.forwardRef(
  (c, i) => {
    var l = c, { separator: u, title: o } = l, f = et(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "viber",
        networkLink: eg,
        opts: {
          title: o,
          separator: u || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
X6.displayName = "ViberShareButton";
function tg(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#0077FF" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function ng(c, { title: i, image: l, noParse: u, noVkLinks: o }) {
  return ot(c, "vk.url"), "https://vk.com/share.php" + tt({
    url: c,
    title: i,
    image: l,
    noparse: u ? 1 : 0,
    no_vk_links: o ? 1 : 0
  });
}
const Z6 = B.forwardRef(
  (c, i) => {
    var l = c, { image: u, noParse: o, noVkLinks: f, title: d } = l, h = et(l, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, h), {
        forwardedRef: i,
        networkName: "vk",
        networkLink: ng,
        opts: {
          title: d,
          image: u,
          noParse: o,
          noVkLinks: f
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Z6.displayName = "VKShareButton";
function ag(c, i) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (o, f) => {
      var d, h;
      return (h = (d = window.VK.callbacks) == null ? void 0 : d[o]) == null ? void 0 : h.call(d, f);
    }
  }, window.VK.callbacks = [];
  const l = "https://vk.com/share.php", u = window.VK.callbacks.length;
  return window.VK.callbacks.push(i), hl(
    l + tt({
      act: "count",
      index: u,
      url: c
    })
  );
}
pl(ag);
function ig(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#E6162D" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function lg(c, { title: i, image: l }) {
  return ot(c, "weibo.url"), "http://service.weibo.com/share/share.php" + tt({
    url: c,
    title: i,
    pic: l
  });
}
const J6 = B.forwardRef(
  (c, i) => {
    var l = c, { image: u, title: o } = l, f = et(l, ["image", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "weibo",
        networkLink: lg,
        opts: {
          title: o,
          image: u
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
J6.displayName = "WeiboShareButton";
function rg(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#25D366" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function ug(c, { title: i, separator: l }) {
  return ot(c, "whatsapp.url"), "https://api.whatsapp.com/send" + tt({
    text: i ? i + l + c : c
  });
}
const W6 = B.forwardRef(
  (c, i) => {
    var l = c, { separator: u, title: o } = l, f = et(l, ["separator", "title"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "whatsapp",
        networkLink: ug,
        opts: {
          title: o,
          separator: u || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
W6.displayName = "WhatsappShareButton";
function sg(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#4526CE" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function og(c, { quote: i, hashtag: l }) {
  return ot(c, "workplace.url"), "https://work.facebook.com/sharer.php" + tt({
    u: c,
    quote: i,
    hashtag: l
  });
}
const I6 = B.forwardRef(
  (c, i) => {
    var l = c, { hashtag: u, quote: o } = l, f = et(l, ["hashtag", "quote"]);
    return /* @__PURE__ */ _.jsx(
      mt,
      ge(fe({}, f), {
        forwardedRef: i,
        networkName: "workplace",
        networkLink: og,
        opts: {
          quote: o,
          hashtag: u
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
I6.displayName = "WorkplaceShareButton";
function cg(c) {
  return /* @__PURE__ */ _.jsx(Tt, ge(fe({ color: "#000000" }, c), { children: /* @__PURE__ */ _.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const fg = "Modern Flash", dg = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", mg = "/modern-flash-og.png", m2 = "https://modern-flash.pro", hg = (c) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", c), () => window.removeEventListener("popstate", c)), pg = () => typeof window < "u" ? window.location.href : m2, gg = () => m2, P6 = [
  {
    name: "Facebook",
    Button: M6,
    Icon: dp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Twitter",
    Button: K6,
    Icon: cg,
    getProps: (c, i, l) => ({ url: c, title: `${i} - ${l}` })
  },
  {
    name: "LinkedIn",
    Button: L6,
    Icon: zp,
    getProps: (c, i, l) => ({ url: c, title: i, summary: l })
  },
  {
    name: "WhatsApp",
    Button: W6,
    Icon: rg,
    getProps: (c, i) => ({ url: c, title: i, separator: " - " })
  },
  {
    name: "Reddit",
    Button: H6,
    Icon: Hp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Telegram",
    Button: Y6,
    Icon: Gp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Bluesky",
    Button: R6,
    Icon: tp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Threads",
    Button: q6,
    Icon: Xp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Pinterest",
    Button: F6,
    Icon: Dp,
    getProps: (c, i, l, u) => ({ url: c, media: u, description: i })
  },
  {
    name: "Pocket",
    Button: U6,
    Icon: Fp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Tumblr",
    Button: V6,
    Icon: Jp,
    getProps: (c, i, l) => ({ url: c, title: i, caption: l })
  },
  {
    name: "Line",
    Button: B6,
    Icon: Tp,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Viber",
    Button: X6,
    Icon: $p,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "VK",
    Button: Z6,
    Icon: tg,
    getProps: (c, i, l, u) => ({ url: c, title: i, description: l, image: u })
  },
  {
    name: "Weibo",
    Button: J6,
    Icon: ig,
    getProps: (c, i, l, u) => ({ url: c, title: i, image: u })
  },
  {
    name: "Workplace",
    Button: I6,
    Icon: sg,
    getProps: (c, i) => ({ url: c, quote: i })
  },
  {
    name: "Hatena",
    Button: O6,
    Icon: _p,
    getProps: (c, i) => ({ url: c, title: i })
  },
  {
    name: "Instapaper",
    Button: j6,
    Icon: Sp,
    getProps: (c, i, l) => ({ url: c, title: i, description: l })
  },
  {
    name: "LiveJournal",
    Button: D6,
    Icon: Ep,
    getProps: (c, i, l) => ({ url: c, title: i, description: l })
  },
  {
    name: "Mail.ru",
    Button: N6,
    Icon: Mp,
    getProps: (c, i, l, u) => ({ url: c, title: i, description: l, imageUrl: u })
  },
  {
    name: "OK",
    Button: k6,
    Icon: jp,
    getProps: (c, i, l, u) => ({ url: c, title: i, description: l, image: u })
  },
  {
    name: "Gab",
    Button: Q6,
    Icon: qp,
    getProps: (c, i) => ({ url: c, title: i })
  }
], yg = P6.slice(0, 4), vg = P6.slice(4);
function _g(c, i) {
  if (/^https?:\/\//i.test(c)) return c;
  try {
    const l = new URL(i);
    return new URL(c, l.origin).toString();
  } catch {
    return c;
  }
}
function xg(c) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(c) : new Promise((i, l) => {
    try {
      const u = document.createElement("textarea");
      u.value = c, u.style.position = "fixed", u.style.opacity = "0", document.body.appendChild(u), u.select(), document.execCommand("copy"), document.body.removeChild(u), i();
    } catch (u) {
      l(u);
    }
  });
}
function bg({
  isOpen: c,
  onClose: i,
  url: l,
  title: u = fg,
  description: o = dg,
  image: f = mg
}) {
  const [d, h] = B.useState(!1), [p, g] = B.useState(!1), y = B.useRef(null), v = B.useSyncExternalStore(hg, pg, gg), b = l || v || m2, T = _g(f, b), E = (() => {
    try {
      return new URL(b).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (B.useEffect(() => {
    if (!c) return;
    const k = (U) => {
      U.key === "Escape" && (U.stopPropagation(), i());
    };
    return window.addEventListener("keydown", k, !0), () => {
      window.removeEventListener("keydown", k, !0);
    };
  }, [c, i]), B.useEffect(() => () => {
    y.current !== null && window.clearTimeout(y.current);
  }, []), !c || typeof document > "u")
    return null;
  const S = async () => {
    try {
      await xg(b), h(!0), y.current !== null && window.clearTimeout(y.current), y.current = window.setTimeout(() => {
        h(!1);
      }, 2e3);
    } catch {
    }
  }, A = ({ name: k, Button: U, Icon: D, getProps: q }) => {
    const H = q(b, u, o, T);
    return /* @__PURE__ */ _.jsx(
      U,
      {
        ...H,
        className: "pd-share-network-btn",
        onClick: () => i(),
        children: /* @__PURE__ */ _.jsxs(
          "div",
          {
            title: `Share to ${k}`,
            "aria-label": `Share to ${k}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ _.jsx(D, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ _.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: k })
            ]
          }
        )
      },
      k
    );
  };
  return q9.createPortal(
    /* @__PURE__ */ _.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (k) => {
          k.target === k.currentTarget && i();
        },
        children: [
          /* @__PURE__ */ _.jsx("style", { children: `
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
          /* @__PURE__ */ _.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ _.jsxs(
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
                  /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          width: "32px",
                          height: "32px",
                          borderRadius: "10px",
                          background: "#15868F",
                          color: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ _.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ _.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ _.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ _.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ _.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: "#ffffff" }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: i,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ _.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ _.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ _.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ _.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: S,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ _.jsx(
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
                            background: d ? "#15868F" : "rgba(15, 23, 42, 0.85)",
                            color: "#ffffff"
                          },
                          children: d ? /* @__PURE__ */ _.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ _.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ _.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ _.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ _.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ _.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ _.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ _.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: d ? "Link Copied!" : "Copy Link" }),
                          d && /* @__PURE__ */ _.jsx(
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
                        /* @__PURE__ */ _.jsx(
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
                            children: b
                          }
                        )
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ _.jsxs(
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
                      /* @__PURE__ */ _.jsxs(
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
                            /* @__PURE__ */ _.jsx(
                              "img",
                              {
                                src: f,
                                alt: u,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ _.jsxs(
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
                                  /* @__PURE__ */ _.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ _.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ _.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ _.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ _.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                            background: "rgba(15, 23, 42, 0.9)"
                          },
                          children: [
                            /* @__PURE__ */ _.jsx(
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
                                children: E
                              }
                            ),
                            /* @__PURE__ */ _.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: u }),
                            o && /* @__PURE__ */ _.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: "#cbd5e1", lineHeight: 1.4 }, children: o })
                          ]
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ _.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                yg.map(A),
                /* @__PURE__ */ _.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => g((k) => !k),
                    "aria-expanded": p,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ _.jsx("span", { children: p ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ _.jsx(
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
                          children: /* @__PURE__ */ _.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                p && /* @__PURE__ */ _.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: vg.map(A) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function Sg({ size: c = 20 }) {
  return /* @__PURE__ */ _.jsxs(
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
        /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ _.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ _.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ _.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ _.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const C5 = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, Cg = B.forwardRef(function({
  size: i = "md",
  onClick: l,
  ariaLabel: u = "Share",
  disabled: o = !1,
  className: f,
  style: d,
  soundEnabled: h = !0,
  url: p,
  title: g,
  description: y,
  image: v
}, b) {
  const [T, E] = B.useState(!1), [S, A] = B.useState(!1), [k, U] = B.useState(!1), [D, q] = B.useState(!1), H = C5[i] ?? C5.md, J = T || S, F = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: H.dimension,
    height: H.dimension,
    minWidth: H.dimension,
    minHeight: H.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: J ? "1px solid rgba(0, 0, 0, 0.16)" : "1px solid transparent",
    backgroundColor: J ? "#FFFFFF" : "#000000",
    color: J ? "#000000" : "#FFFFFF",
    boxShadow: J ? "0 4px 18px rgba(255, 255, 255, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.8)" : "none",
    transform: S ? "scale(0.97)" : J ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: o ? "not-allowed" : "pointer",
    opacity: o ? 0.4 : 1,
    outline: k ? "2px solid #FFFFFF" : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, V = () => {
    if (!o && (E(!0), h))
      try {
        zt("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, K = (P) => {
    if (!o) {
      if (h)
        try {
          zt("ui/click-01", { volume: 0.35 });
        } catch {
        }
      l ? l(P) : q(!0);
    }
  };
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx(
      "button",
      {
        ref: b,
        type: "button",
        "aria-label": u,
        title: u,
        disabled: o,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: F,
        onClick: o ? void 0 : K,
        onMouseEnter: V,
        onMouseLeave: () => {
          E(!1), A(!1);
        },
        onMouseDown: () => !o && A(!0),
        onMouseUp: () => !o && A(!1),
        onFocus: () => U(!0),
        onBlur: () => {
          U(!1), A(!1);
        },
        children: /* @__PURE__ */ _.jsx(Sg, { size: H.iconSize })
      }
    ),
    !l && /* @__PURE__ */ _.jsx(
      bg,
      {
        isOpen: D,
        onClose: () => q(!1),
        url: p,
        title: g,
        description: y,
        image: v
      }
    )
  ] });
}), Tg = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
}, wg = {
  front: 1,
  back: 6,
  right: 2,
  left: 5,
  top: 3,
  bottom: 4
}, O1 = [
  "front",
  "right",
  "top",
  "left",
  "bottom",
  "back"
], rr = 320, zg = 58, As = B.forwardRef(
  function({
    size: i = 320,
    width: l = "100%",
    height: u = "100%",
    className: o,
    style: f,
    color: d = "#FFFFFF",
    pipColor: h,
    strokeColor: p,
    cornerRadius: g = 12,
    faces: y,
    initialRotation: v,
    rotation: b,
    focalLength: T = G1.focalLength,
    cameraDistance: E = G1.distance,
    autoSpin: S = !0,
    autoSpinSpeed: A,
    interactive: k = !0,
    showControls: U = !0,
    onRollComplete: D,
    onFaceChange: q,
    onHomeFocusChange: H,
    onPlay: J,
    onComplete: F
  }, V) {
    const [K, P] = B.useState("poker"), [he, ue] = B.useState(S), [se, de] = B.useState(!1), [ie, X] = B.useState(!1), [Z, ee] = B.useState("settings"), [xe, ve] = B.useState(!1), [ct, ht] = B.useState(0), [lt, w] = B.useState(U ? "splash" : "showcase"), G = `pokerDiceFloorShadow-${B.useId().replace(/:/g, "")}`, re = B.useRef(null), te = B.useRef(null), be = B.useRef(null), Ce = B.useRef(null), Te = B.useRef(null), $ = B.useMemo(() => ({ ...K === "poker" ? Tg : wg, ...y }), [K, y]), ne = B.useRef({
      rx: (v == null ? void 0 : v.rx) ?? -24,
      ry: (v == null ? void 0 : v.ry) ?? 34,
      rz: (v == null ? void 0 : v.rz) ?? 0,
      liftY: 0,
      scale: 1
    }), [Je, It] = B.useState(() => ({
      ...ne.current
    })), Et = B.useRef(null), nt = B.useRef({
      active: !1,
      pointerId: -1,
      lastX: 0,
      lastY: 0
    }), We = B.useRef(
      A1(ne.current)
    ), Se = B.useCallback(() => {
      const W = { ...ne.current };
      It(W);
      const oe = A1(W);
      oe !== We.current && (We.current = oe, q == null || q(oe));
    }, [q]), Ie = B.useCallback(() => {
      Et.current && (Et.current.kill(), Et.current = null);
    }, []), Nt = B.useCallback(
      (W, oe = 0.75) => {
        Ie(), ue(!1);
        const Re = ne.current;
        Et.current = De.to(Re, {
          rx: W.rx ?? Re.rx,
          ry: W.ry ?? Re.ry,
          rz: W.rz ?? Re.rz,
          liftY: 0,
          scale: 1,
          duration: oe,
          ease: "power3.out",
          onUpdate: Se
        });
      },
      [Ie, Se]
    ), Rt = B.useCallback(
      (W, oe = 90, Re = 0.55) => {
        Ie(), ue(!1);
        const Ge = ne.current, Cn = W === "x" ? "rx" : W === "y" ? "ry" : "rz";
        Et.current = De.to(Ge, {
          [Cn]: Ge[Cn] + oe,
          duration: Re,
          ease: "power2.inOut",
          onUpdate: Se
        });
      },
      [Ie, Se]
    ), xn = B.useCallback(
      (W, oe) => {
        var ji, Bi, fa;
        Ie(), ue(!1);
        const Re = (oe == null ? void 0 : oe.duration) ?? 1.15, Ge = (oe == null ? void 0 : oe.spins) ?? 2, Cn = o5[W], Yn = ne.current, yr = Math.round(Yn.rx / 360), Bs = Math.round(Yn.ry / 360), Oi = Math.round(Yn.rz / 360), tn = ((ji = oe == null ? void 0 : oe.tilt) == null ? void 0 : ji.rx) ?? 0, ca = ((Bi = oe == null ? void 0 : oe.tilt) == null ? void 0 : Bi.ry) ?? 0, nn = ((fa = oe == null ? void 0 : oe.tilt) == null ? void 0 : fa.rz) ?? 0, Ls = (yr + Ge) * 360 + Cn.rx + tn, Ds = (Bs + Ge) * 360 + Cn.ry + ca, Ns = (Oi + (Ge > 0 ? 1 : 0)) * 360 + Cn.rz + nn, Ja = De.timeline({
          onUpdate: Se,
          onComplete: () => {
            D == null || D(W, $[W]);
          }
        });
        Ja.to(
          Yn,
          {
            rx: Ls,
            ry: Ds,
            rz: Ns,
            duration: Re,
            ease: "power3.out"
          },
          0
        ), Ja.to(
          Yn,
          {
            liftY: -36,
            scale: 1.08,
            duration: Re * 0.42,
            ease: "power2.out"
          },
          0
        ).to(
          Yn,
          {
            liftY: 0,
            scale: 1,
            duration: Re * 0.58,
            ease: "bounce.out"
          },
          Re * 0.42
        ), Et.current = Ja;
      },
      [$, D, Ie, Se]
    ), ta = B.useCallback(
      (W) => {
        const oe = O1[Math.floor(Math.random() * O1.length)];
        return xn(oe, W), oe;
      },
      [xn]
    ), Qn = B.useCallback(() => {
      xe ? w("playing") : F == null || F();
    }, [xe, F]), oa = B.useCallback(() => {
      ve(!1), w("splash");
    }, []);
    B.useImperativeHandle(
      V,
      () => ({
        spinTo: Nt,
        spinAxis: Rt,
        roll: ta,
        rollToFace: xn,
        getRotation: () => ({
          rx: ne.current.rx,
          ry: ne.current.ry,
          rz: ne.current.rz
        }),
        stop: Ie
      }),
      [ta, xn, Rt, Nt, Ie]
    ), B.useEffect(() => {
      b && Nt(b, 0.4);
    }, [b == null ? void 0 : b.rx, b == null ? void 0 : b.ry, b == null ? void 0 : b.rz, Nt]);
    const bn = (A == null ? void 0 : A.rx) ?? 32, Aa = (A == null ? void 0 : A.ry) ?? 48, Za = (A == null ? void 0 : A.rz) ?? 18;
    B.useEffect(() => {
      if (!he)
        return;
      Ie();
      const W = (oe, Re) => {
        const Ge = Math.min(Re, 50) / 1e3;
        ne.current.rx += bn * Ge, ne.current.ry += Aa * Ge, ne.current.rz += Za * Ge, Se();
      };
      return De.ticker.add(W), () => {
        De.ticker.remove(W);
      };
    }, [he, bn, Aa, Za, Ie, Se]), B.useEffect(() => () => {
      Ie();
    }, [Ie]), B.useEffect(() => {
      be.current && De.to(be.current, {
        rotation: se ? 45 : 0,
        scale: se ? 1.08 : 1,
        duration: 0.28,
        ease: "back.out(1.7)"
      }), se && re.current && De.fromTo(
        re.current,
        { xPercent: -50, opacity: 0, y: 12, scale: 0.94 },
        { xPercent: -50, opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power3.out" }
      );
    }, [se]), B.useEffect(() => {
      lt === "showcase" && (H == null || H(Z === "home"), te.current && (Z === "settings" ? Ts(te.current) : ie || wu(te.current)));
    }, [Z, H, lt, ie]), B.useEffect(() => () => {
      H == null || H(!1);
    }, [H]), B.useEffect(() => {
      if (!U || lt !== "showcase")
        return;
      const W = (oe) => {
        switch (oe.key) {
          case "ArrowLeft":
          case "ArrowUp":
          case "Backspace": {
            if (oe.preventDefault(), se) {
              de(!1), ee("settings");
              return;
            }
            if (oe.key === "Backspace" && Z === "home") {
              F == null || F();
              return;
            }
            ee((Re) => Re === "settings" ? "home" : "settings");
            break;
          }
          case "ArrowRight":
          case "ArrowDown": {
            oe.preventDefault(), se && de(!1), ee((Re) => Re === "home" ? "settings" : "home");
            break;
          }
          case "Enter":
          case " ": {
            oe.preventDefault(), Z === "settings" ? de((Re) => !Re) : Z === "home" && (de(!1), F == null || F());
            break;
          }
          case "Escape": {
            oe.preventDefault(), se ? de(!1) : F == null || F();
            break;
          }
        }
      };
      return window.addEventListener("keydown", W), () => window.removeEventListener("keydown", W);
    }, [se, Z, F, U, lt]), B.useEffect(() => {
      if (!se)
        return;
      const W = (oe) => {
        var Ge, Cn;
        const Re = oe.target;
        Re && !((Ge = re.current) != null && Ge.contains(Re)) && !((Cn = te.current) != null && Cn.contains(Re)) && de(!1);
      };
      return window.addEventListener("pointerdown", W), () => {
        window.removeEventListener("pointerdown", W);
      };
    }, [se]);
    const Sn = (W) => {
      k && (Ie(), ue(!1), W.currentTarget.setPointerCapture(W.pointerId), nt.current = {
        active: !0,
        pointerId: W.pointerId,
        lastX: W.clientX,
        lastY: W.clientY
      });
    }, me = (W) => {
      if (!nt.current.active)
        return;
      const oe = W.clientX - nt.current.lastX, Re = W.clientY - nt.current.lastY;
      nt.current.lastX = W.clientX, nt.current.lastY = W.clientY, W.shiftKey ? ne.current.rz += oe * 0.7 : (ne.current.ry -= oe * 0.65, ne.current.rx += Re * 0.65), Se();
    }, ye = (W) => {
      nt.current.active && nt.current.pointerId === W.pointerId && (nt.current.active = !1, W.currentTarget.hasPointerCapture(W.pointerId) && W.currentTarget.releasePointerCapture(W.pointerId));
    }, Fe = Math.max(0, Math.min(0.28, g / 12 * 0.14)), Ue = B.useMemo(
      () => S9({
        halfSize: zg * Je.scale,
        rotation: Je,
        camera: {
          focalLength: T,
          distance: E,
          cx: rr / 2,
          cy: rr / 2 - 12
        },
        offset: { x: 0, y: Je.liftY, z: 0 },
        cornerRatio: Fe
      }),
      [E, Fe, T, Je]
    ), xt = B.useMemo(
      () => b9(Ue, Fe),
      [Ue, Fe]
    ), qe = B.useMemo(
      () => A1(Je),
      [Je]
    ), pt = Math.max(0.65, 1 + Je.liftY / 110), st = Math.max(0.18, 0.36 + Je.liftY / 160), Ve = (W) => `${(Math.round(W) % 360 + 360) % 360}°`, Le = (W) => ({
      minHeight: "36px",
      padding: "6px 8px",
      borderRadius: Ae.radii.pill,
      border: W ? `1px solid ${Ae.palette.primary}` : "1px solid rgba(255, 255, 255, 0.16)",
      background: W ? Ae.palette.primary : Ae.palette.surfaceFrosted,
      color: W ? Ae.palette.textPrimary : "#FFFFFF",
      fontSize: "13px",
      fontWeight: Ae.typography.weights.bold,
      fontFamily: Ae.typography.fontFamily,
      letterSpacing: "-0.01em",
      cursor: "pointer",
      boxShadow: W ? Ae.shadows.insetBevel : "none"
    });
    return /* @__PURE__ */ _.jsxs(
      "div",
      {
        className: `flash-poker-dice ${o ?? ""}`.trim(),
        role: "region",
        "aria-label": "3D Poker Dice Engine",
        style: {
          width: l,
          height: u,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          boxSizing: "border-box",
          userSelect: "none",
          overflow: "hidden",
          ...f
        },
        children: [
          lt !== "showcase" && /* @__PURE__ */ _.jsx(T6, {}),
          lt !== "showcase" && /* @__PURE__ */ _.jsx(
            "div",
            {
              style: {
                position: "absolute",
                top: "clamp(12px, 2vh, 20px)",
                left: "clamp(12px, 2vw, 24px)",
                zIndex: 36,
                display: "flex",
                justifyContent: "flex-start"
              },
              children: /* @__PURE__ */ _.jsx(
                Cg,
                {
                  size: "fat",
                  title: "Poker Dice",
                  description: "Interactive five-die poker dice stage with vector graphics, physics, and retro audio.",
                  image: "/poker-dice-og.png"
                }
              )
            }
          ),
          lt === "splash" ? /* @__PURE__ */ _.jsx(
            M9,
            {
              isResume: xe,
              onBack: Qn,
              onStart: () => {
                ve(!0), ht((W) => W + 1), w("playing"), J == null || J();
              },
              onHomeFocusChange: H,
              onExit: F
            }
          ) : lt === "playing" ? /* @__PURE__ */ _.jsx(
            Y9,
            {
              onExitToSplash: oa,
              onShowRules: oa,
              onHomeFocusChange: H,
              onExit: F
            },
            `poker-dice-game-${ct}`
          ) : /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
            /* @__PURE__ */ _.jsx(
              "div",
              {
                ref: Ce,
                style: {
                  flex: 1,
                  minHeight: 0,
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1
                },
                children: /* @__PURE__ */ _.jsxs(
                  "svg",
                  {
                    width: i,
                    height: i,
                    viewBox: `0 0 ${rr} ${rr}`,
                    role: "img",
                    "aria-label": `3D die showing ${String(
                      typeof $[qe] == "object" ? $[qe].label ?? qe : $[qe]
                    )}`,
                    onPointerDown: Sn,
                    onPointerMove: me,
                    onPointerUp: ye,
                    onPointerCancel: ye,
                    style: {
                      maxWidth: "100%",
                      maxHeight: "100%",
                      touchAction: "none",
                      cursor: k ? "grab" : "default",
                      overflow: "visible",
                      position: "relative",
                      zIndex: 1
                    },
                    children: [
                      /* @__PURE__ */ _.jsx("defs", { children: /* @__PURE__ */ _.jsxs("radialGradient", { id: G, cx: "50%", cy: "50%", r: "50%", children: [
                        /* @__PURE__ */ _.jsx("stop", { offset: "0%", stopColor: "#0F172A", stopOpacity: st }),
                        /* @__PURE__ */ _.jsx("stop", { offset: "65%", stopColor: "#0F172A", stopOpacity: st * 0.4 }),
                        /* @__PURE__ */ _.jsx("stop", { offset: "100%", stopColor: "#0F172A", stopOpacity: "0" })
                      ] }) }),
                      /* @__PURE__ */ _.jsx(
                        "ellipse",
                        {
                          cx: rr / 2,
                          cy: rr - 40,
                          rx: 86 * pt,
                          ry: 20 * pt,
                          fill: `url(#${G})`
                        }
                      ),
                      xt.length > 0 && /* @__PURE__ */ _.jsx("g", { children: xt.map((W) => {
                        const oe = $[W.primaryFaceId], Re = typeof oe == "object" && oe.background ? oe.background : d, Ge = d5(
                          Re,
                          Math.max(0.38, W.lightIntensity * 0.92)
                        );
                        return /* @__PURE__ */ _.jsx(
                          "path",
                          {
                            d: W.path,
                            fill: Ge,
                            stroke: Ge,
                            strokeWidth: 0.75,
                            strokeLinejoin: "round"
                          },
                          W.key
                        );
                      }) }),
                      /* @__PURE__ */ _.jsx("g", { children: Ue.map((W) => {
                        const oe = $[W.id], Re = typeof oe == "object" && oe.background ? oe.background : d, Ge = d5(Re, W.lightIntensity);
                        return /* @__PURE__ */ _.jsxs("g", { children: [
                          /* @__PURE__ */ _.jsx(
                            "path",
                            {
                              d: W.roundedPath,
                              fill: Ge,
                              stroke: p ?? Ge,
                              strokeWidth: p ? 2.5 : 0.75,
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ _.jsx("g", { transform: W.svgMatrix, children: /* @__PURE__ */ _.jsx(
                            E9,
                            {
                              faceId: W.id,
                              value: oe,
                              lightIntensity: W.lightIntensity,
                              pipColor: h
                            }
                          ) })
                        ] }, W.id);
                      }) })
                    ]
                  }
                )
              }
            ),
            U && /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
              se && /* @__PURE__ */ _.jsxs(
                "div",
                {
                  ref: re,
                  role: "dialog",
                  "aria-label": "3D Poker Dice Controls",
                  style: {
                    position: "absolute",
                    left: "50%",
                    bottom: "108px",
                    zIndex: 25,
                    width: "min(360px, calc(100vw - 32px))",
                    padding: Ae.spacing.md,
                    borderRadius: Ae.radii.lg,
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    background: "rgba(29, 29, 31, 0.5)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    boxShadow: Ae.shadows.elevated,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    color: "#FFFFFF",
                    fontFamily: Ae.typography.fontFamily
                  },
                  children: [
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                          paddingBottom: "10px",
                          borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: /* @__PURE__ */ _.jsx(
                            "svg",
                            {
                              width: "20",
                              height: "20",
                              viewBox: "160 32 192 164",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ _.jsx(
                                "path",
                                {
                                  d: s5,
                                  fill: Ae.palette.primary,
                                  fillRule: "nonzero"
                                }
                              )
                            }
                          ) }),
                          /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => de(!1),
                              "aria-label": "Close 3D Dice Controls",
                              style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: Ae.radii.pill,
                                border: "1px solid rgba(255, 255, 255, 0.18)",
                                background: Ae.palette.surfaceFrosted,
                                color: "#FFFFFF",
                                fontSize: "16px",
                                fontWeight: Ae.typography.weights.semibold,
                                lineHeight: 1,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              },
                              children: "×"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            Dn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin X",
                              onClick: () => Rt("x", 90)
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            Dn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Y",
                              onClick: () => Rt("y", 90)
                            }
                          ),
                          /* @__PURE__ */ _.jsx(
                            Dn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Z",
                              onClick: () => Rt("z", 90)
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: y ? "1fr" : "repeat(2, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ _.jsx(
                            Dn,
                            {
                              variant: he ? "primary" : "secondary",
                              size: "sm",
                              label: he ? "Stop Spin" : "Auto Spin",
                              onClick: () => ue((W) => !W)
                            }
                          ),
                          !y && /* @__PURE__ */ _.jsx(
                            Dn,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: K === "poker" ? "Pips (1-6)" : "Poker (A-9)",
                              onClick: () => P((W) => W === "poker" ? "pips" : "poker")
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ _.jsx(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(6, 1fr)",
                          gap: "6px"
                        },
                        children: O1.map((W) => {
                          const oe = $[W], Re = typeof oe == "object" ? oe.label ?? W : String(oe), Ge = W === qe;
                          return /* @__PURE__ */ _.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => Nt(o5[W], 0.65),
                              "aria-label": `Show ${W} face (${Re})`,
                              style: Le(Ge),
                              children: Re
                            },
                            W
                          );
                        })
                      }
                    ),
                    /* @__PURE__ */ _.jsxs(
                      "div",
                      {
                        style: {
                          fontSize: "11px",
                          fontFamily: Ae.typography.monoFontFamily,
                          color: "rgba(255, 255, 255, 0.65)",
                          letterSpacing: "0.02em",
                          textAlign: "center"
                        },
                        children: [
                          "X: ",
                          Ve(Je.rx),
                          " | Y: ",
                          Ve(Je.ry),
                          " | Z:",
                          " ",
                          Ve(Je.rz),
                          " | Face: ",
                          qe.toUpperCase()
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ _.jsx(
                "div",
                {
                  ref: Te,
                  style: {
                    flexShrink: 0,
                    zIndex: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    paddingBottom: "40px"
                  },
                  children: /* @__PURE__ */ _.jsx(
                    "button",
                    {
                      ref: te,
                      type: "button",
                      onClick: () => {
                        ee("settings"), de((W) => !W);
                      },
                      onMouseEnter: () => {
                        X(!0), ee("settings"), te.current && Ts(te.current);
                      },
                      onMouseLeave: () => {
                        X(!1), te.current && Z !== "settings" && wu(te.current);
                      },
                      onPointerDown: () => {
                        te.current && V1(te.current);
                      },
                      onPointerUp: () => {
                        te.current && wu(te.current);
                      },
                      "aria-label": se ? "Hide 3D Dice Controls" : "Show 3D Dice Controls",
                      "aria-expanded": se,
                      "aria-haspopup": "dialog",
                      style: {
                        width: "48px",
                        height: "48px",
                        padding: "9px",
                        borderRadius: Ae.radii.pill,
                        border: se || ie || Z === "settings" ? "1.5px solid rgba(255, 255, 255, 0.7)" : "1.5px solid rgba(255, 255, 255, 0.28)",
                        background: se || ie || Z === "settings" ? "rgba(255, 255, 255, 0.08)" : "transparent",
                        boxShadow: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        flexShrink: 0,
                        transition: "background 0.16s ease, border-color 0.16s ease"
                      },
                      children: /* @__PURE__ */ _.jsx(
                        "svg",
                        {
                          ref: be,
                          width: "26",
                          height: "26",
                          viewBox: "160 32 192 164",
                          "aria-hidden": "true",
                          style: { overflow: "visible" },
                          children: /* @__PURE__ */ _.jsx(
                            "path",
                            {
                              d: s5,
                              fill: se || ie || Z === "settings" ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.65)",
                              fillRule: "nonzero"
                            }
                          )
                        }
                      )
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    );
  }
), K1 = {
  id: "poker-dice",
  name: "Poker Dice Flash Movie",
  version: "1.0.0",
  description: "Interactive 3D SVG Poker Dice MovieClip and two-player showdown game with GSAP physics and balanced dual-die logo.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    showControls: !0,
    autoSpin: !0,
    interactive: !0
  }
};
function Ag(c) {
  const i = c.container, l = Z8.createRoot(i);
  let u = {
    ...K1.defaultProps,
    ...c.props,
    onComplete: () => {
      var f;
      (f = c.onComplete) == null || f.call(c), c.dispatchEvent("flash:complete", { id: K1.id });
    }
  };
  const o = (f) => {
    l.render(Y8.createElement(As, f));
  };
  return o(u), {
    play() {
      u = { ...u, autoSpin: !0 }, o(u);
    },
    pause() {
      u = { ...u, autoSpin: !1 }, o(u);
    },
    stop() {
      u = { ...u, autoSpin: !1 }, o(u);
    },
    destroy() {
      try {
        l.unmount();
      } catch (f) {
        console.warn("[PokerDiceMovie] Error during root unmount:", f);
      }
    },
    setProps(f) {
      u = {
        ...u,
        ...f
      }, o(u);
    }
  };
}
const Eg = {
  manifest: K1,
  mount: Ag
};
var T5;
typeof window < "u" && ((T5 = window.FlashPlayer) == null || T5.registerMovie(Eg));
export {
  Eg as default,
  Eg as definition,
  K1 as manifest,
  Ag as mount
};

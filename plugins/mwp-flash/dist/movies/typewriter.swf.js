function uS(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var vo = { exports: {} }, it = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Hm;
function aS() {
  if (Hm) return it;
  Hm = 1;
  var _ = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), v = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), E = Symbol.for("react.view_transition"), D = Symbol.iterator;
  function U(T) {
    return T === null || typeof T != "object" ? null : (T = D && T[D] || T["@@iterator"], typeof T == "function" ? T : null);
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
  }, x = Object.assign, L = {};
  function w(T, H, $) {
    this.props = T, this.context = H, this.refs = L, this.updater = $ || b;
  }
  w.prototype.isReactComponent = {}, w.prototype.setState = function(T, H) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, H, "setState");
  }, w.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function X() {
  }
  X.prototype = w.prototype;
  function V(T, H, $) {
    this.props = T, this.context = H, this.refs = L, this.updater = $ || b;
  }
  var G = V.prototype = new X();
  G.constructor = V, x(G, w.prototype), G.isPureReactComponent = !0;
  var k = Array.isArray;
  function q() {
  }
  var j = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function et(T, H, $) {
    var K = $.ref;
    return {
      $$typeof: _,
      type: T,
      key: H,
      ref: K !== void 0 ? K : null,
      props: $
    };
  }
  function _t(T, H) {
    return et(T.type, H, T.props);
  }
  function ht(T) {
    return typeof T == "object" && T !== null && T.$$typeof === _;
  }
  function St(T) {
    var H = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function($) {
      return H[$];
    });
  }
  var Ot = /\/+/g;
  function ot(T, H) {
    return typeof T == "object" && T !== null && T.key != null ? St("" + T.key) : H.toString(36);
  }
  function Q(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(q, q) : (T.status = "pending", T.then(
          function(H) {
            T.status === "pending" && (T.status = "fulfilled", T.value = H);
          },
          function(H) {
            T.status === "pending" && (T.status = "rejected", T.reason = H);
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
  function F(T, H, $, K, ut) {
    var ct = typeof T;
    (ct === "undefined" || ct === "boolean") && (T = null);
    var vt = !1;
    if (T === null) vt = !0;
    else
      switch (ct) {
        case "bigint":
        case "string":
        case "number":
          vt = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case _:
            case a:
              vt = !0;
              break;
            case y:
              return vt = T._init, F(
                vt(T._payload),
                H,
                $,
                K,
                ut
              );
          }
      }
    if (vt)
      return ut = ut(T), vt = K === "" ? "." + ot(T, 0) : K, k(ut) ? ($ = "", vt != null && ($ = vt.replace(Ot, "$&/") + "/"), F(ut, H, $, "", function(Ke) {
        return Ke;
      })) : ut != null && (ht(ut) && (ut = _t(
        ut,
        $ + (ut.key == null || T && T.key === ut.key ? "" : ("" + ut.key).replace(
          Ot,
          "$&/"
        ) + "/") + vt
      )), H.push(ut)), 1;
    vt = 0;
    var W = K === "" ? "." : K + ":";
    if (k(T))
      for (var nt = 0; nt < T.length; nt++)
        K = T[nt], ct = W + ot(K, nt), vt += F(
          K,
          H,
          $,
          ct,
          ut
        );
    else if (nt = U(T), typeof nt == "function")
      for (T = nt.call(T), nt = 0; !(K = T.next()).done; )
        K = K.value, ct = W + ot(K, nt++), vt += F(
          K,
          H,
          $,
          ct,
          ut
        );
    else if (ct === "object") {
      if (typeof T.then == "function")
        return F(
          Q(T),
          H,
          $,
          K,
          ut
        );
      throw H = String(T), Error(
        "Objects are not valid as a React child (found: " + (H === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : H) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return vt;
  }
  function I(T, H, $) {
    if (T == null) return T;
    var K = [], ut = 0;
    return F(T, K, "", "", function(ct) {
      return H.call($, ct, ut++);
    }), K;
  }
  function mt(T) {
    if (T._status === -1) {
      var H = T._result, $ = H();
      $.then(
        function(K) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = K, $.status === void 0 && ($.status = "fulfilled", $.value = K));
        },
        function(K) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = K, $.status === void 0 && ($.status = "rejected", $.reason = K));
        }
      ), T._status === -1 && (T._status = 0, T._result = $);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var ft = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var H = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(H)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function It(T) {
    var H = j.T, $ = {};
    $.types = H !== null ? H.types : null, j.T = $;
    try {
      var K = T(), ut = j.S;
      ut !== null && ut($, K), typeof K == "object" && K !== null && typeof K.then == "function" && K.then(q, ft);
    } catch (ct) {
      ft(ct);
    } finally {
      H !== null && $.types !== null && (H.types = $.types), j.T = H;
    }
  }
  function Pt(T) {
    var H = j.T;
    if (H !== null) {
      var $ = H.types;
      $ === null ? H.types = [T] : $.indexOf(T) === -1 && $.push(T);
    } else It(Pt.bind(null, T));
  }
  var hl = {
    map: I,
    forEach: function(T, H, $) {
      I(
        T,
        function() {
          H.apply(this, arguments);
        },
        $
      );
    },
    count: function(T) {
      var H = 0;
      return I(T, function() {
        H++;
      }), H;
    },
    toArray: function(T) {
      return I(T, function(H) {
        return H;
      }) || [];
    },
    only: function(T) {
      if (!ht(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return it.Activity = S, it.Children = hl, it.Component = w, it.Fragment = c, it.Profiler = r, it.PureComponent = V, it.StrictMode = f, it.Suspense = v, it.ViewTransition = E, it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, it.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return j.H.useMemoCache(T);
    }
  }, it.addTransitionType = Pt, it.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, it.cacheSignal = function() {
    return null;
  }, it.cloneElement = function(T, H, $) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var K = x({}, T.props), ut = T.key;
    if (H != null)
      for (ct in H.key !== void 0 && (ut = "" + H.key), H)
        !Z.call(H, ct) || ct === "key" || ct === "__self" || ct === "__source" || ct === "ref" && H.ref === void 0 || (K[ct] = H[ct]);
    var ct = arguments.length - 2;
    if (ct === 1) K.children = $;
    else if (1 < ct) {
      for (var vt = Array(ct), W = 0; W < ct; W++)
        vt[W] = arguments[W + 2];
      K.children = vt;
    }
    return et(T.type, ut, K);
  }, it.createContext = function(T) {
    return T = {
      $$typeof: h,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: s,
      _context: T
    }, T;
  }, it.createElement = function(T, H, $) {
    var K, ut = {}, ct = null;
    if (H != null)
      for (K in H.key !== void 0 && (ct = "" + H.key), H)
        Z.call(H, K) && K !== "key" && K !== "__self" && K !== "__source" && (ut[K] = H[K]);
    var vt = arguments.length - 2;
    if (vt === 1) ut.children = $;
    else if (1 < vt) {
      for (var W = Array(vt), nt = 0; nt < vt; nt++)
        W[nt] = arguments[nt + 2];
      ut.children = W;
    }
    if (T && T.defaultProps)
      for (K in vt = T.defaultProps, vt)
        ut[K] === void 0 && (ut[K] = vt[K]);
    return et(T, ct, ut);
  }, it.createRef = function() {
    return { current: null };
  }, it.forwardRef = function(T) {
    return { $$typeof: d, render: T };
  }, it.isValidElement = ht, it.lazy = function(T) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: T },
      _init: mt
    };
  }, it.memo = function(T, H) {
    return {
      $$typeof: g,
      type: T,
      compare: H === void 0 ? null : H
    };
  }, it.startTransition = It, it.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, it.use = function(T) {
    return j.H.use(T);
  }, it.useActionState = function(T, H, $) {
    return j.H.useActionState(T, H, $);
  }, it.useCallback = function(T, H) {
    return j.H.useCallback(T, H);
  }, it.useContext = function(T) {
    return j.H.useContext(T);
  }, it.useDebugValue = function() {
  }, it.useDeferredValue = function(T, H) {
    return j.H.useDeferredValue(T, H);
  }, it.useEffect = function(T, H) {
    return j.H.useEffect(T, H);
  }, it.useEffectEvent = function(T) {
    return j.H.useEffectEvent(T);
  }, it.useId = function() {
    return j.H.useId();
  }, it.useImperativeHandle = function(T, H, $) {
    return j.H.useImperativeHandle(T, H, $);
  }, it.useInsertionEffect = function(T, H) {
    return j.H.useInsertionEffect(T, H);
  }, it.useLayoutEffect = function(T, H) {
    return j.H.useLayoutEffect(T, H);
  }, it.useMemo = function(T, H) {
    return j.H.useMemo(T, H);
  }, it.useOptimistic = function(T, H) {
    return j.H.useOptimistic(T, H);
  }, it.useReducer = function(T, H, $) {
    return j.H.useReducer(T, H, $);
  }, it.useRef = function(T) {
    return j.H.useRef(T);
  }, it.useState = function(T) {
    return j.H.useState(T);
  }, it.useSyncExternalStore = function(T, H, $) {
    return j.H.useSyncExternalStore(
      T,
      H,
      $
    );
  }, it.useTransition = function() {
    return j.H.useTransition();
  }, it.version = "19.3.1", it;
}
var Bm;
function Zo() {
  return Bm || (Bm = 1, vo.exports = aS()), vo.exports;
}
var jt = Zo();
const iS = /* @__PURE__ */ uS(jt);
var yo = { exports: {} }, Ei = {}, go = { exports: {} }, So = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ym;
function fS() {
  return Ym || (Ym = 1, (function(_) {
    function a(Q, F) {
      var I = Q.length;
      Q.push(F);
      t: for (; 0 < I; ) {
        var mt = I - 1 >>> 1, ft = Q[mt];
        if (0 < r(ft, F))
          Q[mt] = F, Q[I] = ft, I = mt;
        else break t;
      }
    }
    function c(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function f(Q) {
      if (Q.length === 0) return null;
      var F = Q[0], I = Q.pop();
      if (I !== F) {
        Q[0] = I;
        t: for (var mt = 0, ft = Q.length, It = ft >>> 1; mt < It; ) {
          var Pt = 2 * (mt + 1) - 1, hl = Q[Pt], T = Pt + 1, H = Q[T];
          if (0 > r(hl, I))
            T < ft && 0 > r(H, hl) ? (Q[mt] = H, Q[T] = I, mt = T) : (Q[mt] = hl, Q[Pt] = I, mt = Pt);
          else if (T < ft && 0 > r(H, I))
            Q[mt] = H, Q[T] = I, mt = T;
          else break t;
        }
      }
      return F;
    }
    function r(Q, F) {
      var I = Q.sortIndex - F.sortIndex;
      return I !== 0 ? I : Q.id - F.id;
    }
    if (_.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var s = performance;
      _.unstable_now = function() {
        return s.now();
      };
    } else {
      var h = Date, d = h.now();
      _.unstable_now = function() {
        return h.now() - d;
      };
    }
    var v = [], g = [], y = 1, S = null, E = 3, D = !1, U = !1, b = !1, x = !1, L = typeof setTimeout == "function" ? setTimeout : null, w = typeof clearTimeout == "function" ? clearTimeout : null, X = typeof setImmediate < "u" ? setImmediate : null;
    function V(Q) {
      for (var F = c(g); F !== null; ) {
        if (F.callback === null) f(g);
        else if (F.startTime <= Q)
          f(g), F.sortIndex = F.expirationTime, a(v, F);
        else break;
        F = c(g);
      }
    }
    function G(Q) {
      if (b = !1, V(Q), !U)
        if (c(v) !== null)
          U = !0, k || (k = !0, ht());
        else {
          var F = c(g);
          F !== null && ot(G, F.startTime - Q);
        }
    }
    var k = !1, q = -1, j = 5, Z = -1;
    function et() {
      return x ? !0 : !(_.unstable_now() - Z < j);
    }
    function _t() {
      if (x = !1, k) {
        var Q = _.unstable_now();
        Z = Q;
        var F = !0;
        try {
          t: {
            U = !1, b && (b = !1, w(q), q = -1), D = !0;
            var I = E;
            try {
              e: {
                for (V(Q), S = c(v); S !== null && !(S.expirationTime > Q && et()); ) {
                  var mt = S.callback;
                  if (typeof mt == "function") {
                    S.callback = null, E = S.priorityLevel;
                    var ft = mt(
                      S.expirationTime <= Q
                    );
                    if (Q = _.unstable_now(), typeof ft == "function") {
                      S.callback = ft, V(Q), F = !0;
                      break e;
                    }
                    S === c(v) && f(v), V(Q);
                  } else f(v);
                  S = c(v);
                }
                if (S !== null) F = !0;
                else {
                  var It = c(g);
                  It !== null && ot(
                    G,
                    It.startTime - Q
                  ), F = !1;
                }
              }
              break t;
            } finally {
              S = null, E = I, D = !1;
            }
            F = void 0;
          }
        } finally {
          F ? ht() : k = !1;
        }
      }
    }
    var ht;
    if (typeof X == "function")
      ht = function() {
        X(_t);
      };
    else if (typeof MessageChannel < "u") {
      var St = new MessageChannel(), Ot = St.port2;
      St.port1.onmessage = _t, ht = function() {
        Ot.postMessage(null);
      };
    } else
      ht = function() {
        L(_t, 0);
      };
    function ot(Q, F) {
      q = L(function() {
        Q(_.unstable_now());
      }, F);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, _.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return E;
    }, _.unstable_next = function(Q) {
      switch (E) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = E;
      }
      var I = E;
      E = F;
      try {
        return Q();
      } finally {
        E = I;
      }
    }, _.unstable_requestPaint = function() {
      x = !0;
    }, _.unstable_runWithPriority = function(Q, F) {
      switch (Q) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Q = 3;
      }
      var I = E;
      E = Q;
      try {
        return F();
      } finally {
        E = I;
      }
    }, _.unstable_scheduleCallback = function(Q, F, I) {
      var mt = _.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? mt + I : mt) : I = mt, Q) {
        case 1:
          var ft = -1;
          break;
        case 2:
          ft = 250;
          break;
        case 5:
          ft = 1073741823;
          break;
        case 4:
          ft = 1e4;
          break;
        default:
          ft = 5e3;
      }
      return ft = I + ft, Q = {
        id: y++,
        callback: F,
        priorityLevel: Q,
        startTime: I,
        expirationTime: ft,
        sortIndex: -1
      }, I > mt ? (Q.sortIndex = I, a(g, Q), c(v) === null && Q === c(g) && (b ? (w(q), q = -1) : b = !0, ot(G, I - mt))) : (Q.sortIndex = ft, a(v, Q), U || D || (U = !0, k || (k = !0, ht()))), Q;
    }, _.unstable_shouldYield = et, _.unstable_wrapCallback = function(Q) {
      var F = E;
      return function() {
        var I = E;
        E = F;
        try {
          return Q.apply(this, arguments);
        } finally {
          E = I;
        }
      };
    };
  })(So)), So;
}
var qm;
function cS() {
  return qm || (qm = 1, go.exports = fS()), go.exports;
}
var po = { exports: {} }, Ee = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wm;
function rS() {
  if (wm) return Ee;
  wm = 1;
  var _ = Zo();
  function a(y) {
    var S = "https://react.dev/errors/" + y;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var E = 2; E < arguments.length; E++)
        S += "&args[]=" + encodeURIComponent(arguments[E]);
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
  function d(y, S, E) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: D == null ? null : D === h ? h : "" + D,
      children: y,
      containerInfo: S,
      implementation: E
    };
  }
  var v = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(y, S) {
    if (y === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return Ee.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, Ee.browser = function(y) {
    return { $$typeof: s, _reason: y };
  }, Ee.createPortal = function(y, S) {
    var E = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(a(299));
    return d(y, S, null, E);
  }, Ee.flushSync = function(y) {
    var S = v.T, E = f.p;
    try {
      if (v.T = null, f.p = 2, y) return y();
    } finally {
      v.T = S, f.p = E, f.d.f();
    }
  }, Ee.preconnect = function(y, S) {
    typeof y == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, f.d.C(y, S));
  }, Ee.prefetchDNS = function(y) {
    typeof y == "string" && f.d.D(y);
  }, Ee.preinit = function(y, S) {
    if (typeof y == "string" && S && typeof S.as == "string") {
      var E = S.as, D = g(E, S.crossOrigin), U = typeof S.integrity == "string" ? S.integrity : void 0, b = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      E === "style" ? f.d.S(
        y,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: D,
          integrity: U,
          fetchPriority: b
        }
      ) : E === "script" && f.d.X(y, {
        crossOrigin: D,
        integrity: U,
        fetchPriority: b,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, Ee.preinitModule = function(y, S) {
    if (typeof y == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var E = g(
            S.as,
            S.crossOrigin
          );
          f.d.M(y, {
            crossOrigin: E,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && f.d.M(y);
  }, Ee.preload = function(y, S) {
    if (typeof y == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var E = S.as, D = g(E, S.crossOrigin);
      f.d.L(y, E, {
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
  }, Ee.preloadModule = function(y, S) {
    if (typeof y == "string")
      if (S) {
        var E = g(S.as, S.crossOrigin);
        f.d.m(y, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: E,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else f.d.m(y);
  }, Ee.requestFormReset = function(y) {
    f.d.r(y);
  }, Ee.unstable_batchedUpdates = function(y, S) {
    return y(S);
  }, Ee.useFormState = function(y, S, E) {
    return v.H.useFormState(y, S, E);
  }, Ee.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, Ee.version = "19.3.1", Ee;
}
var Gm;
function sS() {
  if (Gm) return po.exports;
  Gm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), po.exports = rS(), po.exports;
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
var Lm;
function oS() {
  if (Lm) return Ei;
  Lm = 1;
  var _ = cS(), a = Zo(), c = sS();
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
        for (var o = !1, m = u.child; m; ) {
          if (m === l) {
            o = !0, l = u, n = i;
            break;
          }
          if (m === n) {
            o = !0, n = u, l = i;
            break;
          }
          m = m.sibling;
        }
        if (!o) {
          for (m = i.child; m; ) {
            if (m === l) {
              o = !0, l = i, n = u;
              break;
            }
            if (m === n) {
              o = !0, n = i, l = u;
              break;
            }
            m = m.sibling;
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
  function E(t) {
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
    var e = [null, null], l = E(t);
    return l === null || b(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function b(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && b(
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
  var L = null, w = null;
  function X(t, e, l) {
    return t === l ? !0 : t === e ? (L = t, !0) : !1;
  }
  function V(t, e, l) {
    return t === l ? (w = t, !1) : t === e ? (w !== null && (L = t), !0) : !1;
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
  var q = Object.assign, j = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), et = Symbol.for("react.portal"), _t = Symbol.for("react.fragment"), ht = Symbol.for("react.strict_mode"), St = Symbol.for("react.profiler"), Ot = Symbol.for("react.consumer"), ot = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), mt = Symbol.for("react.memo"), ft = Symbol.for("react.lazy"), It = Symbol.for("react.activity"), Pt = Symbol.for("react.legacy_hidden"), hl = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), H = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function K(t) {
    return t === null || typeof t != "object" ? null : (t = $ && t[$] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var ut = Symbol.for("react.client.reference");
  function ct(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ut ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case _t:
        return "Fragment";
      case St:
        return "Profiler";
      case ht:
        return "StrictMode";
      case F:
        return "Suspense";
      case I:
        return "SuspenseList";
      case It:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case et:
          return "Portal";
        case ot:
          return t.displayName || "Context";
        case Ot:
          return (t._context.displayName || "Context") + ".Consumer";
        case Q:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case mt:
          return e = t.displayName || null, e !== null ? e : ct(t.type) || "Memo";
        case ft:
          e = t._payload, t = t._init;
          try {
            return ct(t(e));
          } catch {
          }
      }
    return null;
  }
  var vt = Array.isArray, W = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, nt = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ke = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, dn = [], Lt = -1;
  function Ft(t) {
    return { current: t };
  }
  function le(t) {
    0 > Lt || (t.current = dn[Lt], dn[Lt] = null, Lt--);
  }
  function At(t, e) {
    Lt++, dn[Lt] = t.current, t.current = e;
  }
  var Dt = Ft(null), Gt = Ft(null), se = Ft(null), Ce = Ft(null);
  function ve(t, e) {
    switch (At(se, e), At(Gt, t), At(Dt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? V_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = V_(e), t = Q_(e, t);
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
    le(Dt), At(Dt, t);
  }
  function Je() {
    le(Dt), le(Gt), le(se);
  }
  function xl(t) {
    var e = t.memoizedState;
    e !== null && (va._currentValue = e.memoizedState, At(Ce, t)), e = Dt.current;
    var l = Q_(e, t.type);
    e !== l && (At(Gt, t), At(Dt, l));
  }
  function Cu(t) {
    Gt.current === t && (le(Dt), le(Gt)), Ce.current === t && (le(Ce), va._currentValue = Ke);
  }
  var Yc, s0;
  function _n(t) {
    if (Yc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Yc = e && e[1] || "", s0 = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Yc + t + s0;
  }
  var qc = !1;
  function wc(t, e) {
    if (!t || qc) return "";
    qc = !0;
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
      var i = n.DetermineComponentFrameRoot(), o = i[0], m = i[1];
      if (o && m) {
        var p = o.split(`
`), M = m.split(`
`);
        for (u = n = 0; n < p.length && !p[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; u < M.length && !M[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (n === p.length || u === M.length)
          for (n = p.length - 1, u = M.length - 1; 1 <= n && 0 <= u && p[n] !== M[u]; )
            u--;
        for (; 1 <= n && 0 <= u; n--, u--)
          if (p[n] !== M[u]) {
            if (n !== 1 || u !== 1)
              do
                if (n--, u--, 0 > u || p[n] !== M[u]) {
                  var R = `
` + p[n].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      qc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? _n(l) : "";
  }
  function c1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return _n(t.type);
      case 16:
        return _n("Lazy");
      case 13:
        return t.child !== e && e !== null ? _n("Suspense Fallback") : _n("Suspense");
      case 19:
        return _n("SuspenseList");
      case 0:
      case 15:
        return wc(t.type, !1);
      case 11:
        return wc(t.type.render, !1);
      case 1:
        return wc(t.type, !0);
      case 31:
        return _n("Activity");
      case 30:
        return _n("ViewTransition");
      default:
        return "";
    }
  }
  function o0(t) {
    try {
      var e = "", l = null;
      do
        e += c1(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Gc = Object.prototype.hasOwnProperty, Lc = _.unstable_scheduleCallback, Xc = _.unstable_cancelCallback, r1 = _.unstable_shouldYield, s1 = _.unstable_requestPaint, Fe = _.unstable_now, o1 = _.unstable_getCurrentPriorityLevel, h0 = _.unstable_ImmediatePriority, d0 = _.unstable_UserBlockingPriority, Vi = _.unstable_NormalPriority, h1 = _.unstable_LowPriority, _0 = _.unstable_IdlePriority, d1 = _.log, _1 = _.unstable_setDisableYieldValue, Na = null, ke = null;
  function mn(t) {
    if (typeof d1 == "function" && _1(t), ke && typeof ke.setStrictMode == "function")
      try {
        ke.setStrictMode(Na, t);
      } catch {
      }
  }
  var We = Math.clz32 ? Math.clz32 : y1, m1 = Math.log, v1 = Math.LN2;
  function y1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (m1(t) / v1 | 0) | 0;
  }
  var Qi = 256, Zi = 262144, Ki = 4194304;
  function $n(t) {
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
  function Ji(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var u = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~i, n !== 0 ? u = $n(n) : (o &= m, o !== 0 ? u = $n(o) : l || (l = m & ~t, l !== 0 && (u = $n(l))))) : (m = n & ~i, m !== 0 ? u = $n(m) : o !== 0 ? u = $n(o) : l || (l = n & ~t, l !== 0 && (u = $n(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & i) === 0 && (i = u & -u, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function xa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function m0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - We(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function g1(t, e) {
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
  function v0() {
    var t = Ki;
    return Ki <<= 1, (Ki & 62914560) === 0 && (Ki = 4194304), t;
  }
  function jc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ra(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function S1(t, e, l, n, u, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, p = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var R = 31 - We(l), Y = 1 << R;
      m[R] = 0, p[R] = -1;
      var z = M[R];
      if (z !== null)
        for (M[R] = null, R = 0; R < z.length; R++) {
          var N = z[R];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~Y;
    }
    n !== 0 && y0(t, n, 0), i !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function y0(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - We(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function g0(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - We(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function S0(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Vc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Vc(t) {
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
  function Qc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function p0() {
    var t = nt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Mm(t.type));
  }
  function T0(t, e) {
    var l = nt.p;
    try {
      return nt.p = t, e();
    } finally {
      nt.p = l;
    }
  }
  var Jl = Math.random().toString(36).slice(2), ye = "__reactFiber$" + Jl, He = "__reactProps$" + Jl, Nu = "__reactContainer$" + Jl, b0 = "__reactEvents$" + Jl, p1 = "__reactListeners$" + Jl, T1 = "__reactHandles$" + Jl, E0 = "__reactResources$" + Jl, Ua = "__reactMarker$" + Jl, Fi = "__reactLoad$" + Jl;
  function ki(t) {
    delete t[ye], delete t[He], delete t[p1], delete t[T1];
  }
  function In(t) {
    var e;
    if (e = t[ye]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Nu] || l[ye]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = fm(t); t !== null; ) {
            if (l = t[ye]) return l;
            t = fm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function xu(t) {
    if (t = t[ye] || t[Nu]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ha(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Ru(t) {
    var e = t[E0];
    return e || (e = t[E0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function oe(t) {
    t[Ua] = !0;
  }
  function O0(t) {
    t[Fi] = void 0;
  }
  var z0 = /* @__PURE__ */ new Set(), A0 = {};
  function Pn(t, e) {
    Uu(t, e), Uu(t + "Capture", e);
  }
  function Uu(t, e) {
    for (A0[t] = e, t = 0; t < e.length; t++)
      z0.add(e[t]);
  }
  var b1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), M0 = {}, D0 = {};
  function E1(t) {
    return Gc.call(D0, t) ? !0 : Gc.call(M0, t) ? !1 : b1.test(t) ? D0[t] = !0 : (M0[t] = !0, !1);
  }
  var zt = !1;
  function C0() {
    var t = zt;
    return zt = !1, t;
  }
  function Wi(t, e, l) {
    if (E1(e))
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
  function $i(t, e, l) {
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
  function Fl(t, e, l, n) {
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
  function $e(t) {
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
  function N0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function O1(t, e, l) {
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
  function Zc(t) {
    if (!t._valueTracker) {
      var e = N0(t) ? "checked" : "value";
      t._valueTracker = O1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function x0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = N0(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var z1 = /[\n"\\]/g;
  function dl(t) {
    return t.replace(
      z1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Kc(t, e, l, n, u, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + $e(e)) : t.value !== "" + $e(e) && (t.value = "" + $e(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Jc(t, $e(t.value)) : Jc(t, $e(e)) : l != null ? Jc(t, $e(l)) : n != null && t.removeAttribute("value"), u == null && i != null && (t.defaultChecked = !!i), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + $e(m) : t.removeAttribute("name");
  }
  function R0(t, e, l, n, u, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Zc(t);
        return;
      }
      l = l != null ? "" + $e(l) : "", e = e != null ? "" + $e(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Zc(t);
  }
  function Jc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Hu(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < l.length; u++)
        e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        u = e.hasOwnProperty("$" + t[l].value), t[l].selected !== u && (t[l].selected = u), u && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + $e(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function U0(t, e, l) {
    if (e != null && (e = "" + $e(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + $e(l) : "";
  }
  function H0(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (vt(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = $e(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Zc(t);
  }
  function Bu(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var A1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function B0(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || A1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Y0(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", zt = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (B0(t, u, n), zt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && B0(t, i, e[i]);
  }
  function Fc(t) {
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
  var M1 = /* @__PURE__ */ new Map([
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
  ]), D1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ii(t) {
    return D1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Rl() {
  }
  var kc = null;
  function Wc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Yu = null, qu = null;
  function q0(t) {
    var e = xu(t);
    if (e && (t = e.stateNode)) {
      var l = t[He] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Kc(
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
              'input[name="' + dl(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var u = n[He] || null;
                if (!u) throw Error(f(90));
                Kc(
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
              n = l[e], n.form === t.form && x0(n);
          }
          break t;
        case "textarea":
          U0(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Hu(t, !!l.multiple, e, !1);
      }
    }
  }
  var $c = !1;
  function w0(t, e, l) {
    if ($c) return t(e, l);
    $c = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if ($c = !1, (Yu !== null || qu !== null) && (Pf(), Yu && (e = Yu, t = qu, qu = Yu = null, q0(e), t)))
        for (e = 0; e < t.length; e++) q0(t[e]);
    }
  }
  function Ba(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[He] || null;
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
  var kl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ic = !1;
  if (kl)
    try {
      var Ya = {};
      Object.defineProperty(Ya, "passive", {
        get: function() {
          Ic = !0;
        }
      }), window.addEventListener("test", Ya, Ya), window.removeEventListener("test", Ya, Ya);
    } catch {
      Ic = !1;
    }
  var vn = null, Pc = null, Pi = null;
  function G0() {
    if (Pi) return Pi;
    var t, e = Pc, l = e.length, n, u = "value" in vn ? vn.value : vn.textContent, i = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === u[i - n]; n++) ;
    return Pi = u.slice(t, 1 < n ? 1 - n : void 0);
  }
  function tf(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ef() {
    return !0;
  }
  function L0() {
    return !1;
  }
  function Ne(t) {
    function e(l, n, u, i, o) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ef : L0, this.isPropagationStopped = L0, this;
    }
    return q(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ef);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ef);
      },
      persist: function() {
      },
      isPersistent: ef
    }), e;
  }
  var yn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, lf = Ne(yn), qa = q({}, yn, { view: 0, detail: 0 }), C1 = Ne(qa), tr, er, wa, nf = q({}, qa, {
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
    getModifierState: nr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== wa && (wa && t.type === "mousemove" ? (tr = t.screenX - wa.screenX, er = t.screenY - wa.screenY) : er = tr = 0, wa = t), tr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : er;
    }
  }), X0 = Ne(nf), N1 = q({}, nf, { dataTransfer: 0 }), x1 = Ne(N1), R1 = q({}, qa, { relatedTarget: 0 }), lr = Ne(R1), U1 = q({}, yn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), H1 = Ne(U1), B1 = q({}, yn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Y1 = Ne(B1), q1 = q({}, yn, { data: 0 }), j0 = Ne(q1), w1 = {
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
  }, G1 = {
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
  }, L1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function X1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = L1[t]) ? !!e[t] : !1;
  }
  function nr() {
    return X1;
  }
  var j1 = q({}, qa, {
    key: function(t) {
      if (t.key) {
        var e = w1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = tf(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? G1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: nr,
    charCode: function(t) {
      return t.type === "keypress" ? tf(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? tf(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), V1 = Ne(j1), Q1 = q({}, nf, {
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
  }), V0 = Ne(Q1), Z1 = q({}, yn, { submitter: 0 }), K1 = Ne(Z1), J1 = q({}, qa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: nr
  }), F1 = Ne(J1), k1 = q({}, yn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), W1 = Ne(k1), $1 = q({}, nf, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), I1 = Ne($1), P1 = q({}, yn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ty = Ne(P1), ey = [9, 13, 27, 32], ur = kl && "CompositionEvent" in window, Ga = null;
  kl && "documentMode" in document && (Ga = document.documentMode);
  var ly = kl && "TextEvent" in window && !Ga, Q0 = kl && (!ur || Ga && 8 < Ga && 11 >= Ga), Z0 = " ", K0 = !1;
  function J0(t, e) {
    switch (t) {
      case "keyup":
        return ey.indexOf(e.keyCode) !== -1;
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
  function F0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var wu = !1;
  function ny(t, e) {
    switch (t) {
      case "compositionend":
        return F0(e);
      case "keypress":
        return e.which !== 32 ? null : (K0 = !0, Z0);
      case "textInput":
        return t = e.data, t === Z0 && K0 ? null : t;
      default:
        return null;
    }
  }
  function uy(t, e) {
    if (wu)
      return t === "compositionend" || !ur && J0(t, e) ? (t = G0(), Pi = Pc = vn = null, wu = !1, t) : null;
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
        return Q0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var ay = {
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
    return e === "input" ? !!ay[t.type] : e === "textarea";
  }
  function W0(t, e, l, n) {
    Yu ? qu ? qu.push(n) : qu = [n] : Yu = n, e = ac(e, "onChange"), 0 < e.length && (l = new lf(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var La = null, Xa = null;
  function iy(t) {
    q_(t, 0);
  }
  function uf(t) {
    var e = Ha(t);
    if (x0(e)) return t;
  }
  function $0(t, e) {
    if (t === "change") return e;
  }
  var I0 = !1;
  if (kl) {
    var ar;
    if (kl) {
      var ir = "oninput" in document;
      if (!ir) {
        var P0 = document.createElement("div");
        P0.setAttribute("oninput", "return;"), ir = typeof P0.oninput == "function";
      }
      ar = ir;
    } else ar = !1;
    I0 = ar && (!document.documentMode || 9 < document.documentMode);
  }
  function th() {
    La && (La.detachEvent("onpropertychange", eh), Xa = La = null);
  }
  function eh(t) {
    if (t.propertyName === "value" && uf(Xa)) {
      var e = [];
      W0(
        e,
        Xa,
        t,
        Wc(t)
      ), w0(iy, e);
    }
  }
  function fy(t, e, l) {
    t === "focusin" ? (th(), La = e, Xa = l, La.attachEvent("onpropertychange", eh)) : t === "focusout" && th();
  }
  function cy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return uf(Xa);
  }
  function ry(t, e) {
    if (t === "click") return uf(e);
  }
  function sy(t, e) {
    if (t === "input" || t === "change")
      return uf(e);
  }
  function oy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ie = typeof Object.is == "function" ? Object.is : oy;
  function ja(t, e) {
    if (Ie(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!Gc.call(e, u) || !Ie(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function fr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function lh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function nh(t, e) {
    var l = lh(t);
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
      l = lh(l);
    }
  }
  function uh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? uh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ah(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = fr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = fr(t.document);
    }
    return e;
  }
  function cr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var hy = kl && "documentMode" in document && 11 >= document.documentMode, Gu = null, rr = null, Va = null, sr = !1;
  function ih(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    sr || Gu == null || Gu !== fr(n) || (n = Gu, "selectionStart" in n && cr(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Va && ja(Va, n) || (Va = n, n = ac(rr, "onSelect"), 0 < n.length && (e = new lf(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Gu)));
  }
  function tu(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Lu = {
    animationend: tu("Animation", "AnimationEnd"),
    animationiteration: tu("Animation", "AnimationIteration"),
    animationstart: tu("Animation", "AnimationStart"),
    transitionrun: tu("Transition", "TransitionRun"),
    transitionstart: tu("Transition", "TransitionStart"),
    transitioncancel: tu("Transition", "TransitionCancel"),
    transitionend: tu("Transition", "TransitionEnd")
  }, or = {}, fh = {};
  kl && (fh = document.createElement("div").style, "AnimationEvent" in window || (delete Lu.animationend.animation, delete Lu.animationiteration.animation, delete Lu.animationstart.animation), "TransitionEvent" in window || delete Lu.transitionend.transition);
  function eu(t) {
    if (or[t]) return or[t];
    if (!Lu[t]) return t;
    var e = Lu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in fh)
        return or[t] = e[l];
    return t;
  }
  var ch = eu("animationend"), rh = eu("animationiteration"), sh = eu("animationstart"), dy = eu("transitionrun"), _y = eu("transitionstart"), my = eu("transitioncancel"), oh = eu("transitionend"), hh = /* @__PURE__ */ new Map(), hr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hr.push("scrollEnd");
  function zl(t, e) {
    hh.set(t, e), Pn(e, [t]);
  }
  var vy = 0;
  function Wl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Cl.identifierPrefix;
    var l = vy++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function dh(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = ia;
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
  function $l(t, e) {
    return t = dh(t), e = dh(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var af = typeof reportError == "function" ? reportError : function(t) {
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
  }, _l = [], Xu = 0, dr = 0;
  function ff() {
    for (var t = Xu, e = dr = Xu = 0; e < t; ) {
      var l = _l[e];
      _l[e++] = null;
      var n = _l[e];
      _l[e++] = null;
      var u = _l[e];
      _l[e++] = null;
      var i = _l[e];
      if (_l[e++] = null, n !== null && u !== null) {
        var o = n.pending;
        o === null ? u.next = u : (u.next = o.next, o.next = u), n.pending = u;
      }
      i !== 0 && _h(l, u, i);
    }
  }
  function cf(t, e, l, n) {
    _l[Xu++] = t, _l[Xu++] = e, _l[Xu++] = l, _l[Xu++] = n, dr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function _r(t, e, l, n) {
    return cf(t, e, l, n), rf(t);
  }
  function lu(t, e) {
    return cf(t, null, null, e), rf(t);
  }
  function _h(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (u = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, u && e !== null && (u = 31 - We(l), t = i.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function rf(t) {
    if (50 < oi)
      throw oi = 0, If = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ju = {};
  function yy(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Be(t, e, l, n) {
    return new yy(t, e, l, n);
  }
  function mr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Il(t, e) {
    var l = t.alternate;
    return l === null ? (l = Be(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function mh(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function sf(t, e, l, n, u, i) {
    var o = 0;
    if (n = t, typeof n == "function") mr(n) && (o = 1);
    else if (typeof n == "string")
      o = Zg(
        t,
        l,
        Dt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case It:
          return t = Be(31, l, e, u), t.elementType = It, t.lanes = i, t;
        case _t:
          return nu(l.children, u, i, e);
        case ht:
          o = 8, u |= 24;
          break;
        case St:
          return t = Be(12, l, e, u | 2), t.elementType = St, t.lanes = i, t;
        case F:
          return t = Be(13, l, e, u), t.elementType = F, t.lanes = i, t;
        case I:
          return t = Be(19, l, e, u), t.elementType = I, t.lanes = i, t;
        case Pt:
        case T:
          return t = u | 32, t = Be(30, l, e, t), t.elementType = T, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case ot:
                o = 10;
                break t;
              case Ot:
                o = 9;
                break t;
              case Q:
                o = 11;
                break t;
              case mt:
                o = 14;
                break t;
              case ft:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Be(o, l, e, u), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function nu(t, e, l, n) {
    return t = Be(7, t, n, e), t.lanes = l, t;
  }
  function vr(t, e, l) {
    return t = Be(6, t, null, e), t.lanes = l, t;
  }
  function vh(t) {
    var e = Be(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function yr(t, e, l) {
    return e = Be(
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
  var yh = /* @__PURE__ */ new WeakMap();
  function ml(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = yh.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: o0(e)
      }, yh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: o0(e)
    };
  }
  var Vu = [], Qu = 0, of = null, Qa = 0, vl = [], yl = 0, gn = null, Ul = 1, Hl = "";
  function Pl(t, e) {
    Vu[Qu++] = Qa, Vu[Qu++] = of, of = t, Qa = e;
  }
  function gh(t, e, l) {
    vl[yl++] = Ul, vl[yl++] = Hl, vl[yl++] = gn, gn = t;
    var n = Ul;
    t = Hl;
    var u = 32 - We(n) - 1;
    n &= ~(1 << u), l += 1;
    var i = 32 - We(e) + u;
    if (30 < i) {
      var o = u - u % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, u -= o, Ul = 1 << 32 - We(e) + u | l << u | n, Hl = i + t;
    } else
      Ul = 1 << i | l << u | n, Hl = t;
  }
  function hf(t) {
    t.return !== null && (Pl(t, 1), gh(t, 1, 0));
  }
  function gr(t) {
    for (; t === of; )
      of = Vu[--Qu], Vu[Qu] = null, Qa = Vu[--Qu], Vu[Qu] = null;
    for (; t === gn; )
      gn = vl[--yl], vl[yl] = null, Hl = vl[--yl], vl[yl] = null, Ul = vl[--yl], vl[yl] = null;
  }
  function Sh(t, e) {
    vl[yl++] = Ul, vl[yl++] = Hl, vl[yl++] = gn, Ul = e.id, Hl = e.overflow, gn = t;
  }
  var he = null, qt = null, dt = !1, Sn = null, gl = !1, Sr = Error(f(519));
  function pn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Za(ml(e, t)), Sr;
  }
  function ph(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[ye] = t, e[He] = n, l) {
      case "dialog":
        gt("cancel", e), gt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        gt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < di.length; l++)
          gt(di[l], e);
        break;
      case "source":
        gt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        gt("error", e), gt("load", e);
        break;
      case "details":
        gt("toggle", e);
        break;
      case "input":
        gt("invalid", e), R0(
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
        gt("invalid", e);
        break;
      case "textarea":
        gt("invalid", e), H0(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || X_(e.textContent, l) ? (n.popover != null && (gt("beforetoggle", e), gt("toggle", e)), n.onScroll != null && gt("scroll", e), n.onScrollEnd != null && gt("scrollend", e), n.onClick != null && (e.onclick = Rl), e = !0) : e = !1, e || pn(t, !0);
  }
  function df(t) {
    for (he = t.return; he; )
      switch (he.tag) {
        case 5:
        case 31:
        case 13:
          gl = !1;
          return;
        case 27:
        case 3:
          gl = !0;
          return;
        default:
          he = he.return;
      }
  }
  function Zu(t) {
    if (t !== he) return !1;
    if (!dt) return df(t), dt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ks(t.type, t.memoizedProps)), l = !l), l && qt && pn(t), df(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = im(t);
    } else
      e === 27 ? (e = qt, Yn(t.type) ? (t = uo, uo = null, qt = t) : qt = e) : qt = he ? pl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function uu() {
    qt = he = null, dt = !1;
  }
  function pr() {
    var t = Sn;
    return t !== null && (we === null ? we = t : we.push.apply(
      we,
      t
    ), Sn = null), t;
  }
  function Za(t) {
    Sn === null ? Sn = [t] : Sn.push(t);
  }
  var Tr = Ft(null), au = null, tn = null;
  function Tn(t, e, l) {
    At(Tr, e._currentValue), e._currentValue = l;
  }
  function en(t) {
    t._currentValue = Tr.current, le(Tr);
  }
  function _f(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function br(t, e, l, n) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var i = u.dependencies;
      if (i !== null) {
        var o = u.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var m = i;
          i = u;
          for (var p = 0; p < e.length; p++)
            if (m.context === e[p]) {
              i.lanes |= l, m = i.alternate, m !== null && (m.lanes |= l), _f(
                i.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          i = m.next;
        }
      } else if (u.tag === 18) {
        if (o = u.return, o === null) throw Error(f(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), _f(o, l, t), o = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, o = u.alternate, o !== null && (o.lanes |= l), _f(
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
  function iu(t, e, l, n) {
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
          var m = u.type;
          Ie(u.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (u === Ce.current) {
        if (o = u.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(va) : t = [va]);
      }
      u = u.return;
    }
    return t !== null && br(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function mf(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ie(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function fu(t) {
    au = t, tn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ge(t) {
    return Th(au, t);
  }
  function vf(t, e) {
    return au === null && fu(t), Th(t, e);
  }
  function Th(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, tn === null) {
      if (t === null) throw Error(f(308));
      tn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else tn = tn.next = e;
    return l;
  }
  var gy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Sy = _.unstable_scheduleCallback, py = _.unstable_NormalPriority, ne = {
    $$typeof: ot,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Er() {
    return {
      controller: new gy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ka(t) {
    t.refCount--, t.refCount === 0 && Sy(py, function() {
      t.controller.abort();
    });
  }
  function bh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Ja = null;
  function Ty(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Fa = null, Or = 0, cu = 0, Ku = null;
  function by(t, e) {
    if (Fa === null) {
      var l = Fa = [];
      Or = 0, cu = Ls(), Ku = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Or++, e.then(Eh, Eh), e;
  }
  function Eh() {
    if (--Or === 0 && (Ja = null, Fa !== null)) {
      Ku !== null && (Ku.status = "fulfilled");
      var t = Fa;
      Fa = null, cu = 0, Ku = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Ey(t, e) {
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
  var Oh = W.S;
  W.S = function(t, e) {
    if (v_ = Fe(), typeof e == "object" && e !== null && typeof e.then == "function" && by(t, e), Ja !== null)
      for (var l = sa; l !== null; )
        bh(l, Ja), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = sa; n !== null; )
        bh(n, l), n = n.next;
      if (cu !== 0) {
        n = Ja, n === null && (n = Ja = []);
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    Oh !== null && Oh(t, e);
  };
  var ru = Ft(null);
  function zr() {
    var t = ru.current;
    return t !== null ? t : Bt.pooledCache;
  }
  function yf(t, e) {
    e === null ? At(ru, ru.current) : At(ru, e.pool);
  }
  function zh() {
    var t = zr();
    return t === null ? null : { parent: ne._currentValue, pool: t };
  }
  var Ju = Error(f(460)), Ar = Error(f(474)), gf = Error(f(542)), Sf = { then: function() {
  } };
  function Ah(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Mh(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Rl, Rl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Ch(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Rl, Rl);
        else {
          if (t = Bt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Ch(t), t;
        }
        throw ou = e, Ju;
    }
  }
  function su(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ou = l, Ju) : l;
    }
  }
  var ou = null;
  function Dh() {
    if (ou === null) throw Error(f(459));
    var t = ou;
    return ou = null, t;
  }
  function Ch(t) {
    if (t === Ju || t === gf)
      throw Error(f(483));
  }
  var Fu = null, ka = 0;
  function pf(t) {
    var e = ka;
    return ka += 1, Fu === null && (Fu = []), Mh(Fu, t, e);
  }
  function bn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Tf(t, e) {
    throw e.$$typeof === j ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Nh(t) {
    function e(A, O) {
      if (t) {
        var C = A.deletions;
        C === null ? (A.deletions = [O], A.flags |= 16) : C.push(O);
      }
    }
    function l(A, O) {
      if (!t) return null;
      for (; O !== null; )
        e(A, O), O = O.sibling;
      return null;
    }
    function n(A) {
      for (var O = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? O.set(A.index, A) : O.set(A.key, A), A = A.sibling;
      return O;
    }
    function u(A, O) {
      return A = Il(A, O), A.index = 0, A.sibling = null, A;
    }
    function i(A, O, C) {
      return A.index = C, t ? (C = A.alternate, C !== null ? (C = C.index, C < O ? (A.flags |= 2, O) : C) : (A.flags |= 134217730, O)) : (A.flags |= 1048576, O);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, O, C, B) {
      return O === null || O.tag !== 6 ? (O = vr(C, A.mode, B), O.return = A, O) : (O = u(O, C), O.return = A, O);
    }
    function p(A, O, C, B) {
      var P = C.type;
      return P === _t ? (A = R(
        A,
        O,
        C.props.children,
        B,
        C.key
      ), bn(A, C), A) : O !== null && (O.elementType === P || typeof P == "object" && P !== null && P.$$typeof === ft && su(P) === O.type) ? (O = u(O, C.props), bn(O, C), O.return = A, O) : (O = sf(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        B
      ), bn(O, C), O.return = A, O);
    }
    function M(A, O, C, B) {
      return O === null || O.tag !== 4 || O.stateNode.containerInfo !== C.containerInfo || O.stateNode.implementation !== C.implementation ? (O = yr(C, A.mode, B), O.return = A, O) : (O = u(O, C.children || []), O.return = A, O);
    }
    function R(A, O, C, B, P) {
      return O === null || O.tag !== 7 ? (O = nu(
        C,
        A.mode,
        B,
        P
      ), O.return = A, O) : (O = u(O, C), O.return = A, O);
    }
    function Y(A, O, C) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return O = vr(
          "" + O,
          A.mode,
          C
        ), O.return = A, O;
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Z:
            return C = sf(
              O.type,
              O.key,
              O.props,
              null,
              A.mode,
              C
            ), bn(C, O), C.return = A, C;
          case et:
            return O = yr(
              O,
              A.mode,
              C
            ), O.return = A, O;
          case ft:
            return O = su(O), Y(A, O, C);
        }
        if (vt(O) || K(O))
          return O = nu(
            O,
            A.mode,
            C,
            null
          ), O.return = A, O;
        if (typeof O.then == "function")
          return Y(A, pf(O), C);
        if (O.$$typeof === ot)
          return Y(
            A,
            vf(A, O),
            C
          );
        Tf(A, O);
      }
      return null;
    }
    function z(A, O, C, B) {
      var P = O !== null ? O.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return P !== null ? null : m(A, O, "" + C, B);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            return C.key === P ? p(A, O, C, B) : null;
          case et:
            return C.key === P ? M(A, O, C, B) : null;
          case ft:
            return C = su(C), z(A, O, C, B);
        }
        if (vt(C) || K(C))
          return P !== null ? null : R(A, O, C, B, null);
        if (typeof C.then == "function")
          return z(
            A,
            O,
            pf(C),
            B
          );
        if (C.$$typeof === ot)
          return z(
            A,
            O,
            vf(A, C),
            B
          );
        Tf(A, C);
      }
      return null;
    }
    function N(A, O, C, B, P) {
      if (typeof B == "string" && B !== "" || typeof B == "number" || typeof B == "bigint")
        return A = A.get(C) || null, m(O, A, "" + B, P);
      if (typeof B == "object" && B !== null) {
        switch (B.$$typeof) {
          case Z:
            return A = A.get(
              B.key === null ? C : B.key
            ) || null, p(O, A, B, P);
          case et:
            return A = A.get(
              B.key === null ? C : B.key
            ) || null, M(O, A, B, P);
          case ft:
            return B = su(B), N(
              A,
              O,
              C,
              B,
              P
            );
        }
        if (vt(B) || K(B))
          return A = A.get(C) || null, R(O, A, B, P, null);
        if (typeof B.then == "function")
          return N(
            A,
            O,
            C,
            pf(B),
            P
          );
        if (B.$$typeof === ot)
          return N(
            A,
            O,
            C,
            vf(O, B),
            P
          );
        Tf(O, B);
      }
      return null;
    }
    function J(A, O, C, B) {
      for (var P = null, Tt = null, lt = O, at = O = 0, ie = null; lt !== null && at < C.length; at++) {
        lt.index > at ? (ie = lt, lt = null) : ie = lt.sibling;
        var Et = z(
          A,
          lt,
          C[at],
          B
        );
        if (Et === null) {
          lt === null && (lt = ie);
          break;
        }
        t && lt && Et.alternate === null && e(A, lt), O = i(Et, O, at), Tt === null ? P = Et : Tt.sibling = Et, Tt = Et, lt = ie;
      }
      if (at === C.length)
        return l(A, lt), dt && Pl(A, at), P;
      if (lt === null) {
        for (; at < C.length; at++)
          lt = Y(A, C[at], B), lt !== null && (O = i(
            lt,
            O,
            at
          ), Tt === null ? P = lt : Tt.sibling = lt, Tt = lt);
        return dt && Pl(A, at), P;
      }
      for (lt = n(lt); at < C.length; at++)
        ie = N(
          lt,
          A,
          at,
          C[at],
          B
        ), ie !== null && (t && (Et = ie.alternate, Et !== null && lt.delete(Et.key === null ? at : Et.key)), O = i(
          ie,
          O,
          at
        ), Tt === null ? P = ie : Tt.sibling = ie, Tt = ie);
      return t && lt.forEach(function(Xn) {
        return e(A, Xn);
      }), dt && Pl(A, at), P;
    }
    function tt(A, O, C, B) {
      if (C == null) throw Error(f(151));
      for (var P = null, Tt = null, lt = O, at = O = 0, ie = null, Et = C.next(); lt !== null && !Et.done; at++, Et = C.next()) {
        lt.index > at ? (ie = lt, lt = null) : ie = lt.sibling;
        var Xn = z(A, lt, Et.value, B);
        if (Xn === null) {
          lt === null && (lt = ie);
          break;
        }
        t && lt && Xn.alternate === null && e(A, lt), O = i(Xn, O, at), Tt === null ? P = Xn : Tt.sibling = Xn, Tt = Xn, lt = ie;
      }
      if (Et.done)
        return l(A, lt), dt && Pl(A, at), P;
      if (lt === null) {
        for (; !Et.done; at++, Et = C.next())
          Et = Y(A, Et.value, B), Et !== null && (O = i(Et, O, at), Tt === null ? P = Et : Tt.sibling = Et, Tt = Et);
        return dt && Pl(A, at), P;
      }
      for (lt = n(lt); !Et.done; at++, Et = C.next())
        Et = N(lt, A, at, Et.value, B), Et !== null && (t && (ie = Et.alternate, ie !== null && lt.delete(
          ie.key === null ? at : ie.key
        )), O = i(Et, O, at), Tt === null ? P = Et : Tt.sibling = Et, Tt = Et);
      return t && lt.forEach(function(nS) {
        return e(A, nS);
      }), dt && Pl(A, at), P;
    }
    function st(A, O, C, B) {
      if (typeof C == "object" && C !== null && C.type === _t && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            t: {
              for (var P = C.key; O !== null; ) {
                if (O.key === P) {
                  if (P = C.type, P === _t) {
                    if (O.tag === 7) {
                      l(
                        A,
                        O.sibling
                      ), B = u(
                        O,
                        C.props.children
                      ), bn(B, C), B.return = A, A = B;
                      break t;
                    }
                  } else if (O.elementType === P || typeof P == "object" && P !== null && P.$$typeof === ft && su(P) === O.type) {
                    l(
                      A,
                      O.sibling
                    ), B = u(O, C.props), bn(B, C), B.return = A, A = B;
                    break t;
                  }
                  l(A, O);
                  break;
                } else e(A, O);
                O = O.sibling;
              }
              C.type === _t ? (B = nu(
                C.props.children,
                A.mode,
                B,
                C.key
              ), bn(B, C), B.return = A, A = B) : (B = sf(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                B
              ), bn(B, C), B.return = A, A = B);
            }
            return o(A);
          case et:
            t: {
              for (P = C.key; O !== null; ) {
                if (O.key === P)
                  if (O.tag === 4 && O.stateNode.containerInfo === C.containerInfo && O.stateNode.implementation === C.implementation) {
                    l(
                      A,
                      O.sibling
                    ), B = u(O, C.children || []), B.return = A, A = B;
                    break t;
                  } else {
                    l(A, O);
                    break;
                  }
                else e(A, O);
                O = O.sibling;
              }
              B = yr(C, A.mode, B), B.return = A, A = B;
            }
            return o(A);
          case ft:
            return C = su(C), st(
              A,
              O,
              C,
              B
            );
        }
        if (vt(C))
          return J(
            A,
            O,
            C,
            B
          );
        if (K(C)) {
          if (P = K(C), typeof P != "function") throw Error(f(150));
          return C = P.call(C), tt(
            A,
            O,
            C,
            B
          );
        }
        if (typeof C.then == "function")
          return st(
            A,
            O,
            pf(C),
            B
          );
        if (C.$$typeof === ot)
          return st(
            A,
            O,
            vf(A, C),
            B
          );
        Tf(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, O !== null && O.tag === 6 ? (l(A, O.sibling), B = u(O, C), B.return = A, A = B) : (l(A, O), B = vr(C, A.mode, B), B.return = A, A = B), o(A)) : l(A, O);
    }
    return function(A, O, C, B) {
      try {
        ka = 0;
        var P = st(
          A,
          O,
          C,
          B
        );
        return Fu = null, P;
      } catch (lt) {
        if (lt === Ju || lt === gf) throw lt;
        var Tt = Be(29, lt, null, A.mode);
        return Tt.lanes = B, Tt.return = A, Tt;
      } finally {
      }
    };
  }
  var hu = Nh(!0), xh = Nh(!1), En = !1;
  function Mr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Dr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function On(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function zn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Mt & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = rf(t), _h(t, null, l), e;
    }
    return cf(t, n, e, l), rf(t);
  }
  function Wa(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, g0(t, l);
    }
  }
  function Cr(t, e) {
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
  var Nr = !1;
  function $a() {
    if (Nr) {
      var t = Ku;
      if (t !== null) throw t;
    }
  }
  function Ia(t, e, l, n) {
    Nr = !1;
    var u = t.updateQueue;
    En = !1;
    var i = u.firstBaseUpdate, o = u.lastBaseUpdate, m = u.shared.pending;
    if (m !== null) {
      u.shared.pending = null;
      var p = m, M = p.next;
      p.next = null, o === null ? i = M : o.next = M, o = p;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== o && (m === null ? R.firstBaseUpdate = M : m.next = M, R.lastBaseUpdate = p));
    }
    if (i !== null) {
      var Y = u.baseState;
      o = 0, R = M = p = null, m = i;
      do {
        var z = m.lane & -536870913, N = z !== m.lane;
        if (N ? (pt & z) === z : (n & z) === z) {
          z !== 0 && z === cu && (Nr = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var J = t, tt = m;
            z = e;
            var st = l;
            switch (tt.tag) {
              case 1:
                if (J = tt.payload, typeof J == "function") {
                  Y = J.call(st, Y, z);
                  break t;
                }
                Y = J;
                break t;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = tt.payload, z = typeof J == "function" ? J.call(st, Y, z) : J, z == null) break t;
                Y = q({}, Y, z);
                break t;
              case 2:
                En = !0;
            }
          }
          z = m.callback, z !== null && (t.flags |= 64, N && (t.flags |= 8192), N = u.callbacks, N === null ? u.callbacks = [z] : N.push(z));
        } else
          N = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (M = R = N, p = Y) : R = R.next = N, o |= z;
        if (m = m.next, m === null) {
          if (m = u.shared.pending, m === null)
            break;
          N = m, m = N.next, N.next = null, u.lastBaseUpdate = N, u.shared.pending = null;
        }
      } while (!0);
      R === null && (p = Y), u.baseState = p, u.firstBaseUpdate = M, u.lastBaseUpdate = R, i === null && (u.shared.lanes = 0), Rn |= o, t.lanes = o, t.memoizedState = Y;
    }
  }
  function Rh(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Uh(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Rh(l[t], e);
  }
  var An = Ft(null), bf = Ft(0);
  function Hh(t, e) {
    t = fn, At(bf, t), At(An, e), fn = t | e.baseLanes;
  }
  function xr() {
    At(bf, fn), At(An, An.current);
  }
  function Rr() {
    fn = bf.current, le(An), le(bf);
  }
  var Se = Ft(null), ze = null;
  function Mn(t) {
    var e = t.alternate;
    At(pe, pe.current & 1), At(Se, t), ze === null && (e === null || An.current !== null || e.memoizedState !== null) && (ze = t);
  }
  function Ur(t) {
    At(pe, pe.current), At(Se, t), ze === null && (ze = t);
  }
  function Bh(t) {
    t.tag === 22 ? (At(pe, pe.current), At(Se, t), ze === null && (ze = t)) : Dn();
  }
  function Dn() {
    At(pe, pe.current), At(Se, Se.current);
  }
  function Pe(t) {
    le(Se), ze === t && (ze = null), le(pe);
  }
  var pe = Ft(0);
  function Pa(t, e) {
    At(Se, Se.current), At(pe, e);
  }
  function Hr(t) {
    le(pe), le(Se), ze === t && (ze = null);
  }
  function Ef(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || lo(l) || no(l)))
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
  var ln = 0, rt = null, Ut = null, ue = null, Of = !1, ku = !1, du = !1, zf = 0, ti = 0, Wu = null, Oy = 0;
  function kt() {
    throw Error(f(321));
  }
  function Br(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ie(t[l], e[l])) return !1;
    return !0;
  }
  function Yr(t, e, l, n, u, i) {
    return ln = i, rt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, W.H = t === null || t.memoizedState === null ? gd : Sd, du = !1, i = l(n, u), du = !1, ku && (i = qh(
      e,
      l,
      n,
      u
    )), Yh(t), i;
  }
  function Yh(t) {
    W.H = Rf;
    var e = Ut !== null && Ut.next !== null;
    if (ln = 0, ue = Ut = rt = null, Of = !1, ti = 0, Wu = null, e) throw Error(f(300));
    t === null || ae || (t = t.dependencies, t !== null && mf(t) && (ae = !0));
  }
  function qh(t, e, l, n) {
    rt = t;
    var u = 0;
    do {
      if (ku && (Wu = null), ti = 0, ku = !1, 25 <= u) throw Error(f(301));
      if (u += 1, ue = Ut = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      W.H = Ry, i = e(l, n);
    } while (ku);
    return i;
  }
  function zy() {
    var t = W.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ei(e) : e, t = t.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== t && (rt.flags |= 1024), e;
  }
  function qr() {
    var t = zf !== 0;
    return zf = 0, t;
  }
  function wr(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Gr(t) {
    if (Of) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Of = !1;
    }
    ln = 0, ue = Ut = rt = null, ku = !1, ti = zf = 0, Wu = null;
  }
  function xe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ue === null ? rt.memoizedState = ue = t : ue = ue.next = t, ue;
  }
  function te() {
    if (Ut === null) {
      var t = rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ut.next;
    var e = ue === null ? rt.memoizedState : ue.next;
    if (e !== null)
      ue = e, Ut = t;
    else {
      if (t === null)
        throw rt.alternate === null ? Error(f(467)) : Error(f(310));
      Ut = t, t = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, ue === null ? rt.memoizedState = ue = t : ue = ue.next = t;
    }
    return ue;
  }
  function Af() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ei(t) {
    var e = ti;
    return ti += 1, Wu === null && (Wu = []), t = Mh(Wu, t, e), e = rt, (ue === null ? e.memoizedState : ue.next) === null && (e = e.alternate, W.H = e === null || e.memoizedState === null ? gd : Sd), t;
  }
  function Mf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ei(t);
      if (t.$$typeof === H) return;
      if (t.$$typeof === ot) return ge(t);
    }
    throw Error(f(438, String(t)));
  }
  function Lr(t) {
    var e = null, l = rt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = rt.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Af(), rt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = hl;
    return e.index++, l;
  }
  function nn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Df(t) {
    var e = te();
    return Xr(e, Ut, t);
  }
  function Xr(t, e, l) {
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
      var m = o = null, p = null, M = e, R = !1;
      do {
        var Y = M.lane & -536870913;
        if (Y !== M.lane ? (pt & Y) === Y : (ln & Y) === Y) {
          var z = M.revertLane;
          if (z === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), Y === cu && (R = !0);
          else if ((ln & z) === z) {
            M = M.next, z === cu && (R = !0);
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
            }, p === null ? (m = p = Y, o = i) : p = p.next = Y, rt.lanes |= z, Rn |= z;
          Y = M.action, du && l(i, Y), i = M.hasEagerState ? M.eagerState : l(i, Y);
        } else
          z = {
            lane: Y,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, p === null ? (m = p = z, o = i) : p = p.next = z, rt.lanes |= Y, Rn |= Y;
        M = M.next;
      } while (M !== null && M !== e);
      if (p === null ? o = i : p.next = m, !Ie(i, t.memoizedState) && (ae = !0, R && (l = Ku, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = p, n.lastRenderedState = i;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function jr(t) {
    var e = te(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, i = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var o = u = u.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== u);
      Ie(i, e.memoizedState) || (ae = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function wh(t, e, l) {
    var n = rt, u = te(), i = dt;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Ie(
      (Ut || u).memoizedState,
      l
    );
    if (o && (u.memoizedState = l, ae = !0), u = u.queue, Zr(Xh.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || o || ue !== null && (ue.memoizedState.tag & 1) !== 0, $u(
      t ? 9 : 8,
      { destroy: void 0 },
      Lh.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Bt === null) throw Error(f(349));
      i || (ln & 127) !== 0 || Gh(n, e, l);
    }
    return l;
  }
  function Gh(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = rt.updateQueue, e === null ? (e = Af(), rt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Lh(t, e, l, n) {
    e.value = l, e.getSnapshot = n, jh(e) && Vh(t);
  }
  function Xh(t, e, l) {
    return l(function() {
      jh(e) && Vh(t);
    });
  }
  function jh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ie(t, l);
    } catch {
      return !0;
    }
  }
  function Vh(t) {
    var e = lu(t, 2);
    e !== null && Ge(e, t, 2);
  }
  function Vr(t) {
    var e = xe();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), du) {
        mn(!0);
        try {
          l();
        } finally {
          mn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: nn,
      lastRenderedState: t
    }, e;
  }
  function Qh(t, e, l, n) {
    return t.baseState = l, Xr(
      t,
      Ut,
      typeof n == "function" ? n : nn
    );
  }
  function Ay(t, e, l, n, u) {
    if (xf(t)) throw Error(f(485));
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
      W.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Zh(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Zh(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var i = W.T, o = {};
      o.types = i !== null ? i.types : null, W.T = o;
      try {
        var m = l(u, n), p = W.S;
        p !== null && p(o, m), Kh(t, e, m);
      } catch (M) {
        Qr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), W.T = i;
      }
    } else
      try {
        i = l(u, n), Kh(t, e, i);
      } catch (M) {
        Qr(t, e, M);
      }
  }
  function Kh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        Jh(t, e, n);
      },
      function(n) {
        return Qr(t, e, n);
      }
    ) : Jh(t, e, l);
  }
  function Jh(t, e, l) {
    e.status = "fulfilled", e.value = l, Fh(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Zh(t, l)));
  }
  function Qr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, Fh(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function Fh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function kh(t, e) {
    return e;
  }
  function Wh(t, e) {
    if (dt) {
      var l = Bt.formState;
      if (l !== null) {
        t: {
          var n = rt;
          if (dt) {
            if (qt) {
              e: {
                for (var u = qt, i = gl; u.nodeType !== 8; ) {
                  if (!i) {
                    u = null;
                    break e;
                  }
                  if (u = pl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                i = u.data, u = i === "F!" || i === "F" ? u : null;
              }
              if (u) {
                qt = pl(
                  u.nextSibling
                ), n = u.data === "F!";
                break t;
              }
            }
            pn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = xe(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: kh,
      lastRenderedState: e
    }, l.queue = n, l = md.bind(
      null,
      rt,
      n
    ), n.dispatch = l, n = Vr(!1), i = Wr.bind(
      null,
      rt,
      !1,
      n.queue
    ), n = xe(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = Ay.bind(
      null,
      rt,
      u,
      i,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function $h(t) {
    var e = te();
    return Ih(e, Ut, t);
  }
  function Ih(t, e, l) {
    if (e = Xr(
      t,
      e,
      kh
    )[0], t = Df(nn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = ei(e);
      } catch (o) {
        throw o === Ju ? gf : o;
      }
    else n = e;
    e = te();
    var u = e.queue, i = u.dispatch;
    return l !== e.memoizedState && (rt.flags |= 2048, $u(
      9,
      { destroy: void 0 },
      My.bind(null, u, l),
      null
    )), [n, i, t];
  }
  function My(t, e) {
    t.action = e;
  }
  function Ph(t) {
    var e = te(), l = Ut;
    if (l !== null)
      return Ih(e, l, t);
    te(), e = e.memoizedState, l = te();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function $u(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = rt.updateQueue, e === null && (e = Af(), rt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function td() {
    return te().memoizedState;
  }
  function Cf(t, e, l, n) {
    var u = xe();
    rt.flags |= t, u.memoizedState = $u(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Nf(t, e, l, n) {
    var u = te();
    n = n === void 0 ? null : n;
    var i = u.memoizedState.inst;
    Ut !== null && n !== null && Br(n, Ut.memoizedState.deps) ? u.memoizedState = $u(e, i, l, n) : (rt.flags |= t, u.memoizedState = $u(
      1 | e,
      i,
      l,
      n
    ));
  }
  function ed(t, e) {
    Cf(8390656, 8, t, e);
  }
  function Zr(t, e) {
    Nf(2048, 8, t, e);
  }
  function Dy(t) {
    rt.flags |= 4;
    var e = rt.updateQueue;
    if (e === null)
      e = Af(), rt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ld(t) {
    var e = te().memoizedState;
    return Dy({ ref: e, nextImpl: t }), function() {
      if ((Mt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function nd(t, e) {
    return Nf(4, 2, t, e);
  }
  function ud(t, e) {
    return Nf(4, 4, t, e);
  }
  function ad(t, e) {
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
  function id(t, e, l) {
    l = l != null ? l.concat([t]) : null, Nf(4, 4, ad.bind(null, e, t), l);
  }
  function Kr() {
  }
  function fd(t, e) {
    var l = te();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Br(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function cd(t, e) {
    var l = te();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Br(e, n[1]))
      return n[0];
    if (n = t(), du) {
      mn(!0);
      try {
        t();
      } finally {
        mn(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Jr(t, e, l) {
    return l === void 0 || (ln & 1073741824) !== 0 && (pt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = g_(), rt.lanes |= t, Rn |= t, l);
  }
  function rd(t, e, l, n) {
    return Ie(l, e) ? l : An.current !== null ? (t = Jr(t, l, n), Ie(t, e) || (ae = !0), t) : (ln & 106) === 0 || (ln & 1073741824) !== 0 && (pt & 261930) === 0 ? (ae = !0, t.memoizedState = l) : (t = g_(), rt.lanes |= t, Rn |= t, e);
  }
  function sd(t, e, l, n, u) {
    var i = nt.p;
    nt.p = i !== 0 && 8 > i ? i : 8;
    var o = W.T, m = {};
    m.types = o !== null ? o.types : null, W.T = m, Wr(t, !1, e, l);
    try {
      var p = u(), M = W.S;
      if (M !== null && M(m, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var R = Ey(
          p,
          n
        );
        li(
          t,
          e,
          R,
          nl(t)
        );
      } else
        li(
          t,
          e,
          n,
          nl(t)
        );
    } catch (Y) {
      li(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: Y },
        nl()
      );
    } finally {
      nt.p = i, o !== null && m.types !== null && (o.types = m.types), W.T = o;
    }
  }
  function Cy() {
  }
  function Fr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var u = od(t).queue;
    sd(
      t,
      u,
      e,
      Ke,
      l === null ? Cy : function() {
        return hd(t), l(n);
      }
    );
  }
  function od(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Ke,
      baseState: Ke,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: nn,
        lastRenderedState: Ke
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
        lastRenderedReducer: nn,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function hd(t) {
    var e = od(t);
    e.next === null && (e = t.alternate.memoizedState), li(
      t,
      e.next.queue,
      {},
      nl()
    );
  }
  function kr() {
    return ge(va);
  }
  function dd() {
    return te().memoizedState;
  }
  function _d() {
    return te().memoizedState;
  }
  function Ny(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = nl();
          t = On(l);
          var n = zn(e, t, l);
          n !== null && (Ge(n, e, l), Wa(n, e, l)), e = { cache: Er() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function xy(t, e, l) {
    var n = nl();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xf(t) ? vd(e, l) : (l = _r(t, e, l, n), l !== null && (Ge(l, t, n), yd(l, e, n)));
  }
  function md(t, e, l) {
    var n = nl();
    li(t, e, l, n);
  }
  function li(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (xf(t)) vd(e, u);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (u.hasEagerState = !0, u.eagerState = m, Ie(m, o))
            return cf(t, e, u, 0), Bt === null && ff(), !1;
        } catch {
        } finally {
        }
      if (l = _r(t, e, u, n), l !== null)
        return Ge(l, t, n), yd(l, e, n), !0;
    }
    return !1;
  }
  function Wr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Ls(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xf(t)) {
      if (e) throw Error(f(479));
    } else
      e = _r(
        t,
        l,
        n,
        2
      ), e !== null && Ge(e, t, 2);
  }
  function xf(t) {
    var e = t.alternate;
    return t === rt || e !== null && e === rt;
  }
  function vd(t, e) {
    ku = Of = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function yd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, g0(t, l);
    }
  }
  var Rf = {
    readContext: ge,
    use: Mf,
    useCallback: kt,
    useContext: kt,
    useEffect: kt,
    useImperativeHandle: kt,
    useLayoutEffect: kt,
    useInsertionEffect: kt,
    useMemo: kt,
    useReducer: kt,
    useRef: kt,
    useState: kt,
    useDebugValue: kt,
    useDeferredValue: kt,
    useTransition: kt,
    useSyncExternalStore: kt,
    useId: kt,
    useHostTransitionStatus: kt,
    useFormState: kt,
    useActionState: kt,
    useOptimistic: kt,
    useMemoCache: kt,
    useCacheRefresh: kt,
    useEffectEvent: kt
  }, gd = {
    readContext: ge,
    use: Mf,
    useCallback: function(t, e) {
      return xe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ge,
    useEffect: ed,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Cf(
        4194308,
        4,
        ad.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Cf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Cf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = xe();
      e = e === void 0 ? null : e;
      var n = t();
      if (du) {
        mn(!0);
        try {
          t();
        } finally {
          mn(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = xe();
      if (l !== void 0) {
        var u = l(e);
        if (du) {
          mn(!0);
          try {
            l(e);
          } finally {
            mn(!1);
          }
        }
      } else u = e;
      return n.memoizedState = n.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, n.queue = t, t = t.dispatch = xy.bind(
        null,
        rt,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = xe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Vr(t);
      var e = t.queue, l = md.bind(null, rt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Kr,
    useDeferredValue: function(t, e) {
      var l = xe();
      return Jr(l, t, e);
    },
    useTransition: function() {
      var t = Vr(!1);
      return t = sd.bind(
        null,
        rt,
        t.queue,
        !0,
        !1
      ), xe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = rt, u = xe();
      if (dt) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Bt === null)
          throw Error(f(349));
        (pt & 127) !== 0 || Gh(n, e, l);
      }
      u.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return u.queue = i, ed(Xh.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, $u(
        9,
        { destroy: void 0 },
        Lh.bind(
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
      var t = xe(), e = Bt.identifierPrefix;
      if (dt) {
        var l = Hl, n = Ul;
        l = (n & ~(1 << 32 - We(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = zf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Oy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: kr,
    useFormState: Wh,
    useActionState: Wh,
    useOptimistic: function(t) {
      var e = xe();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Wr.bind(
        null,
        rt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Lr,
    useCacheRefresh: function() {
      return xe().memoizedState = Ny.bind(
        null,
        rt
      );
    },
    useEffectEvent: function(t) {
      var e = xe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Mt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Sd = {
    readContext: ge,
    use: Mf,
    useCallback: fd,
    useContext: ge,
    useEffect: Zr,
    useImperativeHandle: id,
    useInsertionEffect: nd,
    useLayoutEffect: ud,
    useMemo: cd,
    useReducer: Df,
    useRef: td,
    useState: function() {
      return Df(nn);
    },
    useDebugValue: Kr,
    useDeferredValue: function(t, e) {
      var l = te();
      return rd(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Df(nn)[0], e = te().memoizedState;
      return [
        typeof t == "boolean" ? t : ei(t),
        e
      ];
    },
    useSyncExternalStore: wh,
    useId: dd,
    useHostTransitionStatus: kr,
    useFormState: $h,
    useActionState: $h,
    useOptimistic: function(t, e) {
      var l = te();
      return Qh(l, Ut, t, e);
    },
    useMemoCache: Lr,
    useCacheRefresh: _d,
    useEffectEvent: ld
  }, Ry = {
    readContext: ge,
    use: Mf,
    useCallback: fd,
    useContext: ge,
    useEffect: Zr,
    useImperativeHandle: id,
    useInsertionEffect: nd,
    useLayoutEffect: ud,
    useMemo: cd,
    useReducer: jr,
    useRef: td,
    useState: function() {
      return jr(nn);
    },
    useDebugValue: Kr,
    useDeferredValue: function(t, e) {
      var l = te();
      return Ut === null ? Jr(l, t, e) : rd(
        l,
        Ut.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = jr(nn)[0], e = te().memoizedState;
      return [
        typeof t == "boolean" ? t : ei(t),
        e
      ];
    },
    useSyncExternalStore: wh,
    useId: dd,
    useHostTransitionStatus: kr,
    useFormState: Ph,
    useActionState: Ph,
    useOptimistic: function(t, e) {
      var l = te();
      return Ut !== null ? Qh(l, Ut, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Lr,
    useCacheRefresh: _d,
    useEffectEvent: ld
  };
  function $r(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : q({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Ir = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = nl(), u = On(n);
      u.payload = e, l != null && (u.callback = l), e = zn(t, u, n), e !== null && (Ge(e, t, n), Wa(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = nl(), u = On(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = zn(t, u, n), e !== null && (Ge(e, t, n), Wa(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = nl(), n = On(l);
      n.tag = 2, e != null && (n.callback = e), e = zn(t, n, l), e !== null && (Ge(e, t, l), Wa(e, t, l));
    }
  };
  function pd(t, e, l, n, u, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !ja(l, n) || !ja(u, i) : !0;
  }
  function Td(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && Ir.enqueueReplaceState(e, e.state, null);
  }
  function _u(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = q({}, l));
      for (var u in t)
        l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function bd(t) {
    af(t);
  }
  function Ed(t) {
    console.error(t);
  }
  function Od(t) {
    af(t);
  }
  function Uf(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function zd(t, e, l) {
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
  function Pr(t, e, l) {
    return l = On(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Uf(t, e);
    }, l;
  }
  function Ad(t) {
    return t = On(t), t.tag = 3, t;
  }
  function Md(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var i = n.value;
      t.payload = function() {
        return u(i);
      }, t.callback = function() {
        zd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      zd(e, l, n), typeof u != "function" && (Un === null ? Un = /* @__PURE__ */ new Set([this]) : Un.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function Uy(t, e, l, n, u) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && iu(
        e,
        l,
        u,
        !0
      ), l = Se.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ze === null ? tc() : l.alternate === null && Wt === 0 && (Wt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === Sf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), qs(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === Sf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), qs(t, n, u)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return qs(t, n, u), tc(), !1;
    }
    if (dt)
      return e = Se.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== Sr && (t = Error(f(422), { cause: n }), Za(ml(t, l)))) : (n !== Sr && (e = Error(f(423), {
        cause: n
      }), Za(
        ml(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = ml(n, l), u = Pr(
        t.stateNode,
        n,
        u
      ), Cr(t, u), Wt !== 4 && (Wt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = ml(i, l), si === null ? si = [i] : si.push(i), Wt !== 4 && (Wt = 2), e === null) return !0;
    n = ml(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Pr(l.stateNode, n, t), Cr(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Un === null || !Un.has(i))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Ad(u), Md(
              u,
              t,
              l,
              n
            ), Cr(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ts = Error(f(461)), ae = !1;
  function ce(t, e, l, n) {
    e.child = t === null ? xh(e, null, l, n) : hu(
      e,
      t.child,
      l,
      n
    );
  }
  function Dd(t, e, l, n, u) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var m in n)
        m !== "ref" && (o[m] = n[m]);
    } else o = n;
    return fu(e), n = Yr(
      t,
      e,
      l,
      o,
      i,
      u
    ), m = qr(), t !== null && !ae ? (wr(t, e, u), un(t, e, u)) : (dt && m && hf(e), e.flags |= 1, ce(t, e, n, u), e.child);
  }
  function Cd(t, e, l, n, u) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !mr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Nd(
        t,
        e,
        i,
        n,
        u
      )) : (t = sf(
        l.type,
        null,
        n,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !cs(t, u)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ja, l(o, n) && t.ref === e.ref)
        return un(t, e, u);
    }
    return e.flags |= 1, t = Il(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Nd(t, e, l, n, u) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (ja(i, n) && t.ref === e.ref)
        if (ae = !1, e.pendingProps = n = i, cs(t, u))
          (t.flags & 131072) !== 0 && (ae = !0);
        else
          return e.lanes = t.lanes, un(t, e, u);
    }
    return es(
      t,
      e,
      l,
      n,
      u
    );
  }
  function xd(t, e, l, n) {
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
        return Rd(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && yf(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Hh(e, i) : xr(), Bh(e);
      else
        return n = e.lanes = 536870912, Rd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (yf(e, i.cachePool), Hh(e, i), Dn(), e.memoizedState = null) : (t !== null && yf(e, null), xr(), Dn());
    return ce(t, e, u, l), e.child;
  }
  function ni(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Rd(t, e, l, n, u) {
    var i = zr();
    return i = i === null ? null : { parent: ne._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && yf(e, null), xr(), Bh(e), t !== null && iu(t, e, n, !0), e.childLanes = u, null;
  }
  function Hf(t, e) {
    return e = Bf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ud(t, e, l) {
    return hu(e, t.child, null, l), t = Hf(e, e.pendingProps), t.flags |= 2, Pe(e), e.memoizedState = null, t;
  }
  function Hy(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (dt) {
        if (n.mode === "hidden")
          return t = Hf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, ni(null, t);
        if (Ur(e), (t = qt) ? (t = am(
          t,
          gl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: gn !== null ? { id: Ul, overflow: Hl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = vh(t), l.return = e, e.child = l, he = e, qt = null)) : t = null, t === null) throw pn(e);
        return e.lanes = 536870912, null;
      }
      return Hf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Ur(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = Ud(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (ae || iu(t, e, l, !1), u = (l & t.childLanes) !== 0, ae || u) {
        if (An.current === null) {
          if (n = Bt, n !== null && (o = S0(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, lu(t, o), Ge(n, t, o), ts;
          tc();
        }
        e = Ud(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, qt = pl(o.nextSibling), he = e, dt = !0, Sn = null, gl = !1, t !== null && Sh(e, t), e = Hf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Il(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Iu(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function es(t, e, l, n, u) {
    return fu(e), l = Yr(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = qr(), t !== null && !ae ? (wr(t, e, u), un(t, e, u)) : (dt && n && hf(e), e.flags |= 1, ce(t, e, l, u), e.child);
  }
  function Hd(t, e, l, n, u, i) {
    return fu(e), e.updateQueue = null, l = qh(
      e,
      n,
      l,
      u
    ), Yh(t), n = qr(), t !== null && !ae ? (wr(t, e, i), un(t, e, i)) : (dt && n && hf(e), e.flags |= 1, ce(t, e, l, i), e.child);
  }
  function Bd(t, e, l, n, u) {
    if (fu(e), e.stateNode === null) {
      var i = ju, o = l.contextType;
      typeof o == "object" && o !== null && (i = ge(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ir, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, Mr(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? ge(o) : ju, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && ($r(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Ir.enqueueReplaceState(i, i.state, null), Ia(e, n, i, u), $a(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, p = _u(l, m);
      i.props = p;
      var M = i.context, R = l.contextType;
      o = ju, typeof R == "object" && R !== null && (o = ge(R));
      var Y = l.getDerivedStateFromProps;
      R = typeof Y == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && Td(
        e,
        i,
        n,
        o
      ), En = !1;
      var z = e.memoizedState;
      i.state = z, Ia(e, n, i, u), $a(), M = e.memoizedState, m || z !== M || En ? (typeof Y == "function" && ($r(
        e,
        l,
        Y,
        n
      ), M = e.memoizedState), (p = En || pd(
        e,
        l,
        p,
        n,
        z,
        M,
        o
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = p) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Dr(t, e), o = e.memoizedProps, R = _u(l, o), i.props = R, Y = e.pendingProps, z = i.context, M = l.contextType, p = ju, typeof M == "object" && M !== null && (p = ge(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== Y || z !== p) && Td(
        e,
        i,
        n,
        p
      ), En = !1, z = e.memoizedState, i.state = z, Ia(e, n, i, u), $a();
      var N = e.memoizedState;
      o !== Y || z !== N || En || t !== null && t.dependencies !== null && mf(t.dependencies) ? (typeof m == "function" && ($r(
        e,
        l,
        m,
        n
      ), N = e.memoizedState), (R = En || pd(
        e,
        l,
        R,
        n,
        z,
        N,
        p
      ) || t !== null && t.dependencies !== null && mf(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, N, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        N,
        p
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = N), i.props = n, i.state = N, i.context = p, n = R) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Iu(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = hu(
      e,
      t.child,
      null,
      u
    ), e.child = hu(
      e,
      null,
      l,
      u
    )) : ce(t, e, l, u), e.memoizedState = i.state, t = e.child) : t = un(
      t,
      e,
      u
    ), t;
  }
  function Yd(t, e, l, n) {
    return uu(), e.flags |= 256, ce(t, e, l, n), e.child;
  }
  var ls = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ns(t) {
    return { baseLanes: t, cachePool: zh() };
  }
  function us(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= ll), t;
  }
  function qd(t, e, l) {
    var n = e.pendingProps, u = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (pe.current & 2) !== 0), o && (u = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (dt) {
        if (u ? Mn(e) : Dn(), (t = qt) ? (t = am(
          t,
          gl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: gn !== null ? { id: Ul, overflow: Hl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = vh(t), l.return = e, e.child = l, he = e, qt = null)) : t = null, t === null) throw pn(e);
        return no(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, u ? (Dn(), u = e.mode, i = Bf(
        { mode: "hidden", children: i },
        u
      ), n = nu(
        n,
        u,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = ns(l), n.childLanes = us(
        t,
        o,
        l
      ), e.memoizedState = ls, ni(null, n)) : (Mn(e), as(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var p = m.dehydrated;
      if (p !== null)
        return By(
          t,
          e,
          i,
          o,
          n,
          p,
          m,
          l
        );
    }
    return u ? (Dn(), u = n.fallback, i = e.mode, m = t.child, p = m.sibling, n = Il(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, p !== null ? u = Il(p, u) : (u = nu(
      u,
      i,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, ni(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = ns(l) : (i = u.cachePool, i !== null ? (m = ne._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = zh(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: i
    }), n.memoizedState = u, n.childLanes = us(
      t,
      o,
      l
    ), e.memoizedState = ls, ni(t.child, n)) : (Mn(e), l = t.child, t = l.sibling, l = Il(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function as(t, e) {
    return e = Bf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Bf(t, e) {
    return t = Be(22, t, null, e), t.lanes = 0, t;
  }
  function Yf(t, e, l) {
    return hu(e, t.child, null, l), t = as(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function By(t, e, l, n, u, i, o, m) {
    if (l)
      return e.flags & 256 ? (Mn(e), e.flags &= -257, Yf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (Dn(), e.child = t.child, e.flags |= 128, null) : (Dn(), i = u.fallback, o = e.mode, u = Bf(
        { mode: "visible", children: u.children },
        o
      ), i = nu(
        i,
        o,
        m,
        null
      ), i.flags |= 2, u.return = e, i.return = e, u.sibling = i, e.child = u, hu(e, t.child, null, m), u = e.child, u.memoizedState = ns(m), u.childLanes = us(
        t,
        n,
        m
      ), e.memoizedState = ls, ni(null, u));
    if (Mn(e), no(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var p = n.dgst;
      return n = p, n !== "" && (u = Error(f(419)), u.stack = "", u.digest = n, Za({ value: u, source: null, stack: null })), Yf(
        t,
        e,
        m
      );
    }
    if (ae || iu(t, e, m, !1), n = (m & t.childLanes) !== 0, ae || n) {
      if (An.current !== null)
        return Yf(
          t,
          e,
          m
        );
      if (n = Bt, n !== null && (u = S0(
        n,
        m
      ), u !== 0 && u !== o.retryLane))
        throw o.retryLane = u, lu(t, u), Ge(n, t, u), ts;
      return lo(i) || tc(), Yf(
        t,
        e,
        m
      );
    }
    return lo(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, qt = pl(i.nextSibling), he = e, dt = !0, Sn = null, gl = !1, t !== null && Sh(e, t), e = as(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function wd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), _f(t.return, e, l);
  }
  function Gd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Ef(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function qf(t, e, l, n, u, i) {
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
  function is(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function fs(t, e, l) {
    var n = e.pendingProps, u = n.revealOrder, i = n.tail;
    n = n.children;
    var o = pe.current;
    if (e.flags & 128)
      return Pa(e, o), null;
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Pa(e, o), u === "backwards" && t !== null ? (is(t), ce(t, e, n, l), is(t)) : ce(t, e, n, l), n = dt ? Qa : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && wd(t, l, e);
        else if (t.tag === 19)
          wd(t, l, e);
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
        l = Gd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, is(e)), qf(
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
          if (t = u.alternate, t !== null && Ef(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = l, l = u, u = t;
        }
        qf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        qf(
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
        l = Gd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), qf(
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
  function Ld(t, e, l) {
    var n = e.pendingProps;
    return Tn(e, e.type, n.value), ce(t, e, n.children, l), e.child;
  }
  function un(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Rn |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (iu(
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
      for (t = e.child, l = Il(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Il(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function cs(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && mf(t)));
  }
  function Yy(t, e, l) {
    switch (e.tag) {
      case 3:
        ve(e, e.stateNode.containerInfo), Tn(e, ne, t.memoizedState.cache), uu();
        break;
      case 27:
      case 5:
        xl(e);
        break;
      case 4:
        ve(e, e.stateNode.containerInfo);
        break;
      case 10:
        Tn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Ur(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Mn(e), e.flags |= 128, null;
          n = iu(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? qd(t, e, l) : (Mn(e), t = un(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Mn(e);
        break;
      case 19:
        if (e.flags & 128)
          return fs(
            t,
            e,
            l
          );
        if (u = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (iu(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), u) {
          if (n)
            return fs(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Pa(e, pe.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, xd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Tn(e, ne, t.memoizedState.cache);
    }
    return un(t, e, l);
  }
  function Xd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ae = !0;
      else {
        if (!cs(t, l) && (e.flags & 128) === 0)
          return ae = !1, Yy(
            t,
            e,
            l
          );
        ae = (t.flags & 131072) !== 0;
      }
    else
      ae = !1, dt && (e.flags & 1048576) !== 0 && gh(e, Qa, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = su(e.elementType), e.type = t, typeof t == "function")
            mr(t) ? (n = _u(t, n), e.tag = 1, e = Bd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = es(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === Q) {
                e.tag = 11, e = Dd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === mt) {
                e.tag = 14, e = Cd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ot) {
                e.tag = 10, e.type = t, e = Ld(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = ct(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return es(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, u = _u(
          n,
          e.pendingProps
        ), Bd(
          t,
          e,
          n,
          u,
          l
        );
      case 3:
        t: {
          if (ve(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          u = i.element, Dr(t, e), Ia(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, Tn(e, ne, n), n !== i.cache && br(
            e,
            [ne],
            l,
            !0
          ), $a(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Yd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== u) {
              u = ml(
                Error(f(424)),
                e
              ), Za(u), e = Yd(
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
              for (qt = pl(t.firstChild), he = e, dt = !0, Sn = null, gl = !0, l = xh(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (uu(), n === u) {
              e = un(
                t,
                e,
                l
              );
              break t;
            }
            ce(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Iu(t, e), t === null ? (l = hm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : dt || (e.stateNode = Z_(
          e.type,
          e.pendingProps,
          se.current,
          e
        )) : e.memoizedState = hm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return xl(e), t === null && dt && (n = e.stateNode = cm(
          e.type,
          e.pendingProps,
          se.current
        ), he = e, gl = !0, u = qt, Yn(e.type) ? (uo = u, qt = pl(n.firstChild)) : qt = u), ce(
          t,
          e,
          e.pendingProps.children,
          l
        ), Iu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && dt && ((u = n = qt) && (n = Ng(
          n,
          e.type,
          e.pendingProps,
          gl
        ), n !== null ? (e.stateNode = n, he = e, qt = pl(n.firstChild), gl = !1, u = !0) : u = !1), u || pn(e)), xl(e), u = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, ks(u, i) ? n = null : o !== null && ks(u, o) && (e.flags |= 32), e.memoizedState !== null && (u = Yr(
          t,
          e,
          zy,
          null,
          null,
          l
        ), va._currentValue = u), Iu(t, e), ce(t, e, n, l), e.child;
      case 6:
        return t === null && dt && ((t = l = qt) && (l = xg(
          l,
          e.pendingProps,
          gl
        ), l !== null ? (e.stateNode = l, he = e, qt = null, t = !0) : t = !1), t || pn(e)), null;
      case 13:
        return qd(t, e, l);
      case 4:
        return ve(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = hu(
          e,
          null,
          n,
          l
        ) : ce(t, e, n, l), e.child;
      case 11:
        return Dd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Iu(t, e), ce(t, e, n, l), e.child;
      case 8:
        return ce(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ce(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Ld(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, fu(e), u = ge(u), n = n(u), e.flags |= 1, ce(t, e, n, l), e.child;
      case 14:
        return Cd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Nd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return fs(t, e, l);
      case 31:
        return Hy(t, e, l);
      case 22:
        return xd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return fu(e), n = ge(ne), t === null ? (u = zr(), u === null && (u = Bt, i = Er(), u.pooledCache = i, i.refCount++, i !== null && (u.pooledCacheLanes |= l), u = i), e.memoizedState = { parent: n, cache: u }, Mr(e), Tn(e, ne, u)) : ((t.lanes & l) !== 0 && (Dr(t, e), Ia(e, null, null, l), $a()), u = t.memoizedState, i = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Tn(e, ne, n)) : (n = i.cache, Tn(e, ne, n), n !== u.cache && br(
          e,
          [ne],
          l,
          !0
        ))), ce(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : dt && hf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Iu(t, e), ce(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function an(t) {
    t.flags |= 4;
  }
  function rs(t, e, l, n, u) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? vm(e, n) : vm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (b_()) t.flags |= 8192;
        else
          throw ou = Sf, Ar;
    } else t.flags &= -16777217;
  }
  function jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ym(e))
      if (b_()) t.flags |= 8192;
      else
        throw ou = Sf, Ar;
  }
  function wf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? v0() : 536870912, t.lanes |= e, na |= e);
  }
  function ui(t, e) {
    if (!dt)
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
  function wt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags & 1206910976, n |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags, n |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function qy(t, e, l) {
    var n = e.pendingProps;
    switch (gr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return wt(e), null;
      case 1:
        return wt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), en(ne), Je(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Zu(e) ? an(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, pr())), wt(e), null;
      case 26:
        var u = e.type, i = e.memoizedState;
        return t === null ? (an(e), i !== null ? (wt(e), jd(e, i)) : (wt(e), rs(
          e,
          u,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (an(e), wt(e), jd(e, i)) : (wt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && an(e), wt(e), rs(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (Cu(e), l = se.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && an(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Dt.current, Zu(e) ? ph(e) : (t = cm(u, n, l), e.stateNode = t, an(e));
        }
        return wt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Cu(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && an(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return wt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Dt.current, Zu(e))
            ph(e);
          else {
            var o = mi(
              se.current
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
            i[ye] = e, i[He] = n;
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
            t: switch (be(i, u, n), u) {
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
            n && an(e);
          }
        }
        return wt(e), e.subtreeFlags &= -33554433, rs(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && an(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = se.current, Zu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = he, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[ye] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || X_(t.nodeValue, l)), t || pn(e, !0);
          } else
            t = mi(t).createTextNode(
              n
            ), t[ye] = e, e.stateNode = t;
        }
        return wt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Zu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[ye] = e;
            } else
              uu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), t = !1;
          } else
            l = pr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Pe(e), e) : (Pe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return wt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Zu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(f(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(f(317));
              u[ye] = e;
            } else
              uu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            wt(e), u = !1;
          } else
            u = pr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (Pe(e), e) : (Pe(e), null);
        }
        return Pe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), wf(e, e.updateQueue), wt(e), null);
      case 4:
        return Je(), t === null && Qs(e.stateNode.containerInfo), e.flags |= 67108864, wt(e), null;
      case 10:
        return en(e.type), wt(e), null;
      case 19:
        if (Hr(e), n = e.memoizedState, n === null) return wt(e), null;
        if (u = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (u) ui(n, !1);
          else {
            if (Wt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Ef(t), i !== null) {
                  for (e.flags |= 128, ui(n, !1), t = i.updateQueue, e.updateQueue = t, wf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    mh(l, t), l = l.sibling;
                  return Pa(
                    e,
                    pe.current & 1 | 2
                  ), dt && Pl(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Fe() > Wf && (e.flags |= 128, u = !0, ui(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Ef(i), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, wf(e, t), ui(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !dt)
                return wt(e), null;
            } else
              2 * Fe() - n.renderingStartTime > Wf && l !== 536870912 && (e.flags |= 128, u = !0, ui(n, !1), e.lanes = 4194304);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Fe(), t.sibling = null, i = pe.current, i = u ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || dt ? Pa(e, i) : (l = i, At(Se, e), At(pe, l), ze === null && (ze = e)), dt && Pl(e, n.treeForkCount), t;
        }
        return wt(e), null;
      case 22:
      case 23:
        return Pe(e), Rr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (wt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : wt(e), l = e.updateQueue, l !== null && wf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && le(ru), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), en(ne), wt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, wt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function wy(t, e) {
    switch (gr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return en(ne), Je(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Cu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Pe(e), e.alternate === null)
            throw Error(f(340));
          uu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Pe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          uu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Hr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Je(), null;
      case 10:
        return en(e.type), null;
      case 22:
      case 23:
        return Pe(e), Rr(), t !== null && le(ru), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return en(ne), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(t, e) {
    switch (gr(e), e.tag) {
      case 3:
        en(ne), Je();
        break;
      case 26:
      case 27:
      case 5:
        Cu(e);
        break;
      case 4:
        Je();
        break;
      case 31:
        e.memoizedState !== null && Pe(e);
        break;
      case 13:
        Pe(e);
        break;
      case 19:
        Hr(e);
        break;
      case 10:
        en(e.type);
        break;
      case 22:
      case 23:
        Pe(e), Rr(), t !== null && le(ru);
        break;
      case 24:
        en(ne);
    }
  }
  function ai(t, e) {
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
    } catch (m) {
      xt(e, e.return, m);
    }
  }
  function Cn(t, e, l) {
    try {
      var n = e.updateQueue, u = n !== null ? n.lastEffect : null;
      if (u !== null) {
        var i = u.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, m = o.destroy;
            if (m !== void 0) {
              o.destroy = void 0, u = e;
              var p = l, M = m;
              try {
                M();
              } catch (R) {
                xt(
                  u,
                  p,
                  R
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (R) {
      xt(e, e.return, R);
    }
  }
  function Qd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Uh(e, l);
      } catch (n) {
        xt(t, t.return, n);
      }
    }
  }
  function Zd(t, e, l) {
    l.props = _u(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      xt(t, e, n);
    }
  }
  function Bl(t, e) {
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
            var u = t.stateNode, i = Wl(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== i) && (u.ref = I_(i)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new ul(t);
              S(
                t.child,
                !1,
                Dg,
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
    } catch (m) {
      xt(t, e, m);
    }
  }
  function Te(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          xt(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          xt(t, e, u);
        }
      else l.current = null;
  }
  function Gf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        um(
          t.stateNode,
          e[l]
        );
  }
  function Kd(t) {
    for (var e = t.return; e !== null && (os(e) && um(t.stateNode, e.stateNode), !ss(e)); )
      e = e.return;
  }
  function ii(t) {
    for (var e = t.return; e !== null && (os(e) && Cg(t.stateNode, e.stateNode), !ss(e)); )
      e = e.return;
  }
  function ss(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function os(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function hs(t) {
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
      xt(t, t.return, u);
    }
  }
  function ds(t, e, l) {
    try {
      var n = t.stateNode;
      sg(n, t.type, l, e), n[He] = e;
    } catch (u) {
      xt(t, t.return, u);
    }
  }
  function Jd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Yn(t.type) || t.tag === 4;
  }
  function _s(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Jd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Yn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ms(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Rl)), Gf(t, n), zt = !0;
    else if (u !== 4 && (u === 27 && (Gf(t, n), n = null, Yn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (ms(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        ms(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Lf(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Gf(t, n), zt = !0;
    else if (u !== 4 && (u === 27 && (Gf(t, n), n = null, Yn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Lf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Lf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Fd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      be(e, n, l), e[ye] = t, e[He] = l;
    } catch (i) {
      xt(t, t.return, i);
    }
  }
  var Xf = !1, tl = null;
  function kd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Xf = !0);
  }
  var Yl = null;
  function Wd() {
    var t = Yl;
    return Yl = null, t;
  }
  var Ye = 0;
  function Pu(t, e, l, n, u) {
    return Ye = 0, $d(
      t.child,
      e,
      l,
      n,
      u
    );
  }
  function $d(t, e, l, n, u) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var m = Is(o);
          n.push(m), m.view && (i = !0);
        } else
          i || Is(o).view && (i = !0);
        Xf = !0, W_(
          o,
          Ye === 0 ? e : e + "_" + Ye,
          l
        ), Ye++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || $d(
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
  function ql(t, e) {
    for (; t !== null; )
      t.tag === 5 ? $_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ql(
        t.child,
        e
      )), t = t.sibling;
  }
  function jf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (jf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = $l(e.default, e.share), e !== "none" && (Pu(
            t,
            l,
            e,
            null,
            !1
          ) || ql(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function vs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, u = Wl(n, l), i = $l(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Pu(t, u, i, null, !1) ? (jf(t), l.paired || e || fa(t, n.onEnter)) : ql(t.child, !1) : jf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        vs(t, e), t = t.sibling;
    else jf(t);
  }
  function ys(t) {
    if (tl !== null && tl.size !== 0) {
      var e = tl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var u = e.get(n);
                if (u !== void 0) {
                  var i = $l(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Pu(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, u.paired = i, i.paired = u, fa(t, l.onShare)) : ql(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            ys(t);
          }
          t = t.sibling;
        }
    }
  }
  function gs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Wl(e, t.stateNode), n = tl !== null ? tl.get(l) : void 0, u = $l(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Pu(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, tl.delete(l), fa(t, e.onShare)) : fa(t, e.onExit) : ql(t.child, !1)), tl !== null && ys(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gs(t), t = t.sibling;
    else
      tl !== null && ys(t);
  }
  function Id(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Wl(e, t.stateNode);
        e = $l(e.default, e.update), t.flags &= -5, e !== "none" && Pu(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Id(t);
      t = t.sibling;
    }
  }
  function Ss(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ql(t.child, !1));
          }
          Ss(t);
        }
        t = t.sibling;
      }
  }
  function Vf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ql(t.child, !1), Ss(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vf(t), t = t.sibling;
    else Ss(t);
  }
  function Pd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ql(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Pd(t), t = t.sibling;
  }
  function ps(t, e, l, n, u, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null && Ye < i.length) {
          var M = i[Ye], R = Is(p);
          (M.view || R.view) && (m = !0);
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
        (t.flags & 4) !== 0 && W_(
          p,
          Ye === 0 ? l : l + "_" + Ye,
          u
        ), m && (t.flags & 4) !== 0 || (Yl === null && (Yl = []), Yl.push(
          p,
          Ye === 0 ? n : n + "_" + Ye,
          e.memoizedProps
        )), Ye++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : ps(
        t,
        e.child,
        l,
        n,
        u,
        i,
        o
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function t_(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = Wl(l, n), i = $l(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var m = t.child;
        Ye = 0, u = ps(
          n,
          m,
          u,
          u,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && u && fa(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && t_(t);
      t = t.sibling;
    }
  }
  var de = !1, Ct = !1, wl = !1, Ts = !1, e_ = typeof WeakSet == "function" ? WeakSet : Set, _e = null, Gl = !1, fi = !1, Qf = !1, bs = !1;
  function Gy(t, e, l) {
    if (t = t.containerInfo, Js = ya, t = ah(t), cr(t)) {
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
            var m = 0, p = -1, M = -1, R = 0, Y = 0, z = t, N = null;
            e: for (; ; ) {
              for (var J; z !== n || i !== 0 && z.nodeType !== 3 || (p = m + i), z !== o || u !== 0 && z.nodeType !== 3 || (M = m + u), z.nodeType === 3 && (m += z.nodeValue.length), (J = z.firstChild) !== null; )
                N = z, z = J;
              for (; ; ) {
                if (z === t) break e;
                if (N === n && ++R === i && (p = m), N === o && ++Y === u && (M = m), (J = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = J;
            }
            n = p === -1 || M === -1 ? null : { start: p, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Fs = { focusedElem: t, selectionRange: n }, ya = !1, l = (l & 335544064) === l, _e = e, e = l ? 9270 : 1024; _e !== null; ) {
      if (t = _e, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && gs(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && kd(t), Zf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && gs(n), Zf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && kd(t), Zf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, _e = n) : (l && Id(t), Zf(l));
      }
    }
    tl = null;
  }
  function Zf(t) {
    for (; _e !== null; ) {
      var e = _e, l = t, n = e.alternate, u = e.flags;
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
              var o = _u(
                e.type,
                u
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (m) {
              xt(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              eo(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  eo(n);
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
          l && n !== null && (l = Wl(
            n.memoizedProps,
            n.stateNode
          ), u = e.memoizedProps, u = $l(u.default, u.update), u !== "none" && Pu(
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
        n.return = e.return, _e = n;
        break;
      }
      _e = e.return;
    }
  }
  function l_(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ll(t, l), n & 4 && ai(5, l);
        break;
      case 1:
        if (Ll(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              xt(l, l.return, o);
            }
          else {
            var u = _u(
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
              xt(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && Qd(l), n & 512 && Bl(l, l.return);
        break;
      case 3:
        if (Ll(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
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
            Uh(t, e);
          } catch (o) {
            xt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && Fd(l);
      case 26:
      case 5:
        Ll(t, l), e === null && n & 4 && hs(l), n & 512 && Bl(l, l.return);
        break;
      case 12:
        Ll(t, l);
        break;
      case 31:
        Ll(t, l), n & 4 && i_(t, l);
        break;
      case 13:
        Ll(t, l), n & 4 && f_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = $y.bind(
          null,
          l
        ), Rg(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || de, !n) {
          var i = e !== null && e.memoizedState !== null || Ct;
          e = de, u = Ct, de = n, (Ct = i) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), Dl(
            t,
            l,
            n
          )) : Ll(t, l), de = e, Ct = u;
        }
        break;
      case 30:
        Ll(t, l), n & 512 && Bl(l, l.return);
        break;
      case 7:
        n & 512 && Bl(l, l.return);
      default:
        Ll(t, l);
    }
  }
  function Es(t, e) {
    for (t = t.child; t !== null; )
      n_(t, e), t = t.sibling;
  }
  function n_(t, e) {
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
        } catch (p) {
          xt(t, t.return, p);
        }
        Os(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, zt = !0;
        } catch (p) {
          xt(t, t.return, p);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? k_(m, !0) : k_(t.stateNode, !1);
        } catch (p) {
          xt(t, t.return, p);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Es(t, e);
        break;
      default:
        Es(t, e);
    }
  }
  function Os(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              n_(l, n);
              break t;
            case 22:
              l.memoizedState === null && Os(l, n);
              break t;
            default:
              Os(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function u_(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, u_(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ki(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, qe = !1;
  function Al(t, e, l) {
    for (l = l.child; l !== null; )
      a_(t, e, l), l = l.sibling;
  }
  function a_(t, e, l) {
    if (ke && typeof ke.onCommitFiberUnmount == "function")
      try {
        ke.onCommitFiberUnmount(Na, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ct || Te(l, e), Al(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ct && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ct || Te(l, e), ii(l);
        var n = Xt, u = qe;
        Yn(l.type) && (Xt = l.stateNode, qe = !1), Al(
          t,
          e,
          l
        ), rm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xt = n, qe = u;
        break;
      case 5:
        Ct || Te(l, e), ii(l);
      case 6:
        if (l.tag === 6 && ii(l), n = Xt, u = qe, Xt = null, Al(
          t,
          e,
          l
        ), Xt = n, qe = u, Xt !== null)
          if (qe)
            try {
              (Xt.nodeType === 9 ? Xt.body : Xt.nodeName === "HTML" ? Xt.ownerDocument.body : Xt).removeChild(l.stateNode), zt = !0;
            } catch (i) {
              xt(
                l,
                e,
                i
              );
            }
          else
            try {
              Xt.removeChild(l.stateNode), zt = !0;
            } catch (i) {
              xt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Xt !== null && (qe ? (t = Xt, F_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), ga(t)) : F_(Xt, l.stateNode));
        break;
      case 4:
        n = Xt, u = qe, Xt = l.stateNode.containerInfo, qe = !0, Al(
          t,
          e,
          l
        ), Xt = n, qe = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Cn(2, l, e), Ct || Cn(4, l, e), Al(
          t,
          e,
          l
        );
        break;
      case 1:
        Ct || (Te(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Zd(
          l,
          e,
          n
        )), Al(
          t,
          e,
          l
        );
        break;
      case 21:
        Al(
          t,
          e,
          l
        );
        break;
      case 22:
        Ct = (n = Ct) || l.memoizedState !== null, Al(
          t,
          e,
          l
        ), Ct = n;
        break;
      case 30:
        Te(l, e), Al(
          t,
          e,
          l
        );
        break;
      case 7:
        Ct || Te(l, e), Al(
          t,
          e,
          l
        );
        break;
      default:
        Al(
          t,
          e,
          l
        );
    }
  }
  function i_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        ga(t);
      } catch (l) {
        xt(e, e.return, l);
      }
    }
  }
  function f_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        ga(t);
      } catch (l) {
        xt(e, e.return, l);
      }
  }
  function Ly(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new e_()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new e_()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Kf(t, e) {
    var l = Ly(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = Iy.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function Re(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var i = n[u], o = t, m = e, p = m;
        t: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (Yn(p.type)) {
                Xt = p.stateNode, qe = !1;
                break t;
              }
              break;
            case 5:
              Xt = p.stateNode, qe = !1;
              break t;
            case 3:
            case 4:
              Xt = p.stateNode.containerInfo, qe = !0;
              break t;
          }
          p = p.return;
        }
        if (Xt === null) throw Error(f(160));
        a_(o, m, i), Xt = null, qe = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        c_(e, t, l), e = e.sibling;
  }
  var Ml = null;
  function c_(t, e, l) {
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
        Re(e, t, l), Ue(t), u & 4 && (Cn(3, t, t.return), ai(3, t), Cn(5, t, t.return));
        break;
      case 1:
        Re(e, t, l), Ue(t), u & 512 && (Ct || n === null || Te(n, n.return)), u & 64 && de && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Ml, Re(e, t, l), Ue(t), u & 512 && (Ct || n === null || Te(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (de)
                  t.stateNode = Z_(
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
                        n = u.getElementsByTagName("title")[0], (!n || n[Ua] || n[ye] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), be(n, e, l), n[ye] = t, oe(n), e = n;
                        break t;
                      case "link":
                        if (i = mm(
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
                        n = u.createElement(e), be(n, e, l), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = mm(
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
                        n = u.createElement(e), be(n, e, l), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[ye] = t, oe(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                de || co(i, t.type, t.stateNode);
            else
              t.stateNode = _m(
                i,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Ct || e.parentNode.removeChild(e)) : u.count--, l === null ? de || co(i, t.type, t.stateNode) : _m(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && ds(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Re(e, t, l), Ue(t), u & 512 && (Ct || n === null || Te(n, n.return)), n !== null && u & 4 && ds(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = wl, wl = !1, Re(e, t, l), wl = i, Ue(t), u & 512 && (Ct || n === null || Te(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Bu(e, ""), zt = !0;
          } catch (R) {
            xt(t, t.return, R);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, ds(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), u & 1024 && (Ts = !0);
        break;
      case 6:
        if (Re(e, t, l), Ue(t), u & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, zt = !0;
          } catch (R) {
            xt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (zt = !1, fc = null, i = Ml, Ml = vi(e.containerInfo), Re(e, t, l), Ml = i, Ue(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            ga(e.containerInfo);
          } catch (R) {
            xt(t, t.return, R);
          }
        Ts && (Ts = !1, r_(t)), zt = !1;
        break;
      case 4:
        u = wl, wl = de, n = C0(), i = Ml, Ml = vi(
          t.stateNode.containerInfo
        ), Re(e, t, l), Ue(t), Ml = i, zt && fi && (Qf = !0), zt = n, wl = u;
        break;
      case 12:
        Re(e, t, l), Ue(t);
        break;
      case 31:
        Re(e, t, l), Ue(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 13:
        Re(e, t, l), Ue(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (kf = Fe()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = de, p = Ct, M = wl;
        de = m || i, wl = M || i, Ct = p || o, Re(e, t, l), Ct = p, wl = M, de = m, Ue(t), u & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || de || Ct || (e = o || Ct, l = de, n = Ct, de = i || de, Ct = e, Nn(t, 2), de = l, Ct = n), !i && wl || Es(t, i)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Kf(t, l))));
        break;
      case 19:
        Re(e, t, l), Ue(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 30:
        u & 512 && (Ct || n === null || Te(n, n.return)), u = C0(), i = fi, o = (l & 335544064) === l, m = t.memoizedProps, fi = o && $l(
          m.default,
          m.update
        ) !== "none", Re(e, t, l), Ue(t), o && n !== null && zt && (t.flags |= 4), fi = i, zt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Ct || n === null || Te(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        Re(e, t, l), Ue(t);
    }
  }
  function Ue(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Jd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var u = t.return; u !== null; ) {
          if (os(u)) {
            var i = u.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (ss(u)) break;
          u = u.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var m = l.stateNode, p = _s(t);
            Lf(
              t,
              p,
              m,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Bu(M, ""), l.flags &= -33);
            var R = _s(t);
            Lf(
              t,
              R,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var Y = l.stateNode.containerInfo, z = _s(t);
            ms(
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
        xt(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function r_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        r_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ya = !0, e.reset(), ya = !1), t = t.sibling;
      }
  }
  function ta(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        s_(e, t), e = e.sibling;
    else t_(e);
  }
  function s_(t, e) {
    var l = t.alternate;
    if (l === null) vs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (bs = Gl = !1, Wd(), ta(e, t), !Gl && !Qf) {
            if (t = Yl, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var u = t[n + 1];
                $_(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), bs = !0;
          }
          Yl = null;
          break;
        case 5:
          ta(e, t);
          break;
        case 4:
          n = Gl, Gl = !1, ta(e, t), Gl && (Qf = !0), Gl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? vs(t, !1) : ta(e, t));
          break;
        case 30:
          n = Gl, u = Wd(), Gl = !1, ta(e, t), Gl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Wl(i, o), o = Wl(l.memoizedProps, o);
          var m = $l(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Ye = 0, e = ps(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), Ye !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (fa(
            t,
            t.memoizedProps.onUpdate
          ), Yl = u) : u !== null && (u.push.apply(u, Yl), Yl = u), Gl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          ta(e, t);
      }
  }
  function Ll(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        l_(t, e.alternate, e), e = e.sibling;
  }
  function Nn(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Cn(4, l, l.return), Nn(
            l,
            n
          );
          break;
        case 1:
          Te(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && Zd(
            l,
            l.return,
            u
          ), Nn(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && rm(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Te(l, l.return), l.tag !== 5 && l.tag !== 27 || ii(l), Nn(
            l,
            n
          );
          break;
        case 6:
          ii(l);
          break;
        case 26:
          Te(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Ct || u.parentNode.removeChild(u), Nn(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && Nn(
            l,
            n
          );
          break;
        case 30:
          Te(l, l.return), Nn(
            l,
            n
          );
          break;
        case 7:
          Te(l, l.return);
        default:
          Nn(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Dl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Dl(
            u,
            i,
            l
          ), ai(4, i);
          break;
        case 1:
          if (Dl(
            u,
            i,
            l
          ), n = i, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (R) {
              xt(n, n.return, R);
            }
          if (n = i, u = n.updateQueue, u !== null) {
            var p = n.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  Rh(M[u], p);
            } catch (R) {
              xt(n, n.return, R);
            }
          }
          m && o & 64 && Qd(i), Bl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Fd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Kd(i), Dl(
            u,
            i,
            l
          ), m && n === null && o & 4 && hs(i), Bl(i, i.return);
          break;
        case 6:
          Kd(i);
          break;
        case 26:
          p = i.stateNode, i.memoizedState !== null || p === null || de || co(
            vi(p.ownerDocument),
            i.type,
            p
          ), Dl(
            u,
            i,
            l
          ), m && n === null && o & 4 && hs(i), Bl(i, i.return);
          break;
        case 12:
          Dl(
            u,
            i,
            l
          );
          break;
        case 31:
          Dl(
            u,
            i,
            l
          ), m && o & 4 && i_(u, i);
          break;
        case 13:
          Dl(
            u,
            i,
            l
          ), m && o & 4 && f_(u, i);
          break;
        case 22:
          i.memoizedState === null && Dl(
            u,
            i,
            l
          ), Bl(i, i.return);
          break;
        case 30:
          Dl(
            u,
            i,
            l
          ), Bl(i, i.return);
          break;
        case 7:
          Bl(i, i.return);
        default:
          Dl(
            u,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function zs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Ka(l));
  }
  function As(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Ka(t));
  }
  function Sl(t, e, l, n) {
    var u = (l & 335544064) === l;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        o_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else u && Pd(e);
  }
  function o_(t, e, l, n) {
    var u = (l & 335544064) === l;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && Vf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Sl(
          t,
          e,
          l,
          n
        ), i & 2048 && ai(9, e);
        break;
      case 1:
        Sl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        Sl(
          t,
          e,
          l,
          n
        ), u && bs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Ka(i)));
        break;
      case 12:
        if (i & 2048) {
          Sl(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var o = e.memoizedProps, m = o.id, p = o.onPostCommit;
            typeof p == "function" && p(
              m,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (M) {
            xt(e, e.return, M);
          }
        } else
          Sl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        Sl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        Sl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (u && m !== null && m.memoizedState === null && Vf(m), o._visibility & 2 ? Sl(
          t,
          e,
          l,
          n
        ) : ci(
          t,
          e
        )) : (u && m !== null && m.memoizedState !== null && Vf(e), o._visibility & 2 ? Sl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, ea(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && zs(m, e);
        break;
      case 24:
        Sl(
          t,
          e,
          l,
          n
        ), i & 2048 && As(e.alternate, e);
        break;
      case 30:
        u && (i = e.alternate, i !== null && (ql(i.child, !0), ql(e.child, !0))), Sl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        Sl(
          t,
          e,
          l,
          n
        );
    }
  }
  function ea(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, p = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ea(
            i,
            o,
            m,
            p,
            u
          ), ai(8, o);
          break;
        case 23:
          break;
        case 22:
          var R = o.stateNode;
          o.memoizedState !== null ? R._visibility & 2 ? ea(
            i,
            o,
            m,
            p,
            u
          ) : ci(
            i,
            o
          ) : (R._visibility |= 2, ea(
            i,
            o,
            m,
            p,
            u
          )), u && M & 2048 && zs(
            o.alternate,
            o
          );
          break;
        case 24:
          ea(
            i,
            o,
            m,
            p,
            u
          ), u && M & 2048 && As(o.alternate, o);
          break;
        default:
          ea(
            i,
            o,
            m,
            p,
            u
          );
      }
      e = e.sibling;
    }
  }
  function ci(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            ci(l, n), u & 2048 && zs(
              n.alternate,
              n
            );
            break;
          case 24:
            ci(l, n), u & 2048 && As(n.alternate, n);
            break;
          default:
            ci(l, n);
        }
        e = e.sibling;
      }
  }
  var mu = 8192;
  function vu(t, e, l) {
    if (t.subtreeFlags & mu)
      for (t = t.child; t !== null; )
        h_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function h_(t, e, l) {
    switch (t.tag) {
      case 26:
        vu(
          t,
          e,
          l
        ), t.flags & mu && (t.memoizedState !== null ? Kg(
          l,
          Ml,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Sm(l, t)));
        break;
      case 5:
        vu(
          t,
          e,
          l
        ), t.flags & mu && (t = t.stateNode, (e & 335544128) === e && Sm(l, t));
        break;
      case 3:
      case 4:
        var n = Ml;
        Ml = vi(t.stateNode.containerInfo), vu(
          t,
          e,
          l
        ), Ml = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = mu, mu = 16777216, vu(
          t,
          e,
          l
        ), mu = n) : vu(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & mu) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var u = t.stateNode;
          u.paired = null, tl === null && (tl = /* @__PURE__ */ new Map()), tl.set(n, u);
        }
        vu(
          t,
          e,
          l
        );
        break;
      default:
        vu(
          t,
          e,
          l
        );
    }
  }
  function d_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ri(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          _e = n, m_(
            n,
            t
          );
        }
      d_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        __(t), t = t.sibling;
  }
  function __(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ri(t), t.flags & 2048 && Cn(9, t, t.return);
        break;
      case 3:
        ri(t);
        break;
      case 12:
        ri(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Jf(t)) : ri(t);
        break;
      default:
        ri(t);
    }
  }
  function Jf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          _e = n, m_(
            n,
            t
          );
        }
      d_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Cn(8, e, e.return), Jf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Jf(e));
          break;
        default:
          Jf(e);
      }
      t = t.sibling;
    }
  }
  function m_(t, e) {
    for (; _e !== null; ) {
      var l = _e;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Cn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Ka(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, _e = n;
      else
        t: for (l = t; _e !== null; ) {
          n = _e;
          var u = n.sibling, i = n.return;
          if (u_(n), n === l) {
            _e = null;
            break t;
          }
          if (u !== null) {
            u.return = i, _e = u;
            break t;
          }
          _e = i;
        }
    }
  }
  var Xy = {
    getCacheForType: function(t) {
      var e = ge(ne), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ge(ne).controller.signal;
    }
  }, jy = typeof WeakMap == "function" ? WeakMap : Map, Mt = 0, Bt = null, yt = null, pt = 0, Nt = 0, el = null, xn = !1, la = !1, Ms = !1, fn = 0, Wt = 0, Rn = 0, yu = 0, Ff = 0, ll = 0, na = 0, si = null, we = null, Ds = !1, kf = 0, v_ = 0, Wf = 1 / 0, $f = null, Un = null, Qt = 0, Cl = null, gu = null, Xl = 0, Cs = 0, Ns = null, y_ = null, ua = null, aa = null, ia = null, oi = 0, If = null;
  function nl() {
    return (Mt & 2) !== 0 && pt !== 0 ? pt & -pt : W.T !== null ? Ls() : p0();
  }
  function g_() {
    if (ll === 0)
      if ((pt & 536870912) === 0 || dt) {
        var t = Zi;
        Zi <<= 1, (Zi & 3932160) === 0 && (Zi = 262144), ll = t;
      } else ll = 536870912;
    return t = Se.current, t !== null && (t.flags |= 32), ll;
  }
  function fa(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = I_(
        Wl(t.memoizedProps, l)
      )), aa === null && (aa = []), aa.push(e.bind(null, n));
    }
  }
  function Ge(t, e, l) {
    (t === Bt && (Nt === 2 || Nt === 9) || t.cancelPendingCommit !== null) && (ca(t, 0), Hn(
      t,
      pt,
      ll,
      !1
    )), Ra(t, l), ((Mt & 2) === 0 || t !== Bt) && (t === Bt && ((Mt & 2) === 0 && (yu |= l), Wt === 4 && Hn(
      t,
      pt,
      ll,
      !1
    )), jl(t));
  }
  function S_(t, e, l) {
    if ((Mt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || xa(t, e), u = n ? Zy(t, e) : Rs(t, e, !0), i = n;
    do {
      if (u === 0) {
        la && !n && Hn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Vy(l)) {
          u = Rs(t, e, !1), i = !1;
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
              var m = t;
              u = si;
              var p = m.current.memoizedState.isDehydrated;
              if (p && (ca(m, o).flags |= 256), o = Rs(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Ms && !p) {
                  m.errorRecoveryDisabledLanes |= i, yu |= i, u = 4;
                  break t;
                }
                i = we, we = u, i !== null && (we === null ? we = i : we.push.apply(
                  we,
                  i
                ));
              }
              u = o;
            }
            if (i = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ca(t, 0), Hn(t, e, 0, !0);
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
              Hn(
                n,
                e,
                ll,
                !xn
              );
              break t;
            case 2:
              we = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (u = kf + 300 - Fe(), 10 < u)) {
            if (Hn(
              n,
              e,
              ll,
              !xn
            ), Ji(n, 0, !0) !== 0) break t;
            Xl = e, n.timeoutHandle = $s(
              p_.bind(
                null,
                n,
                l,
                we,
                $f,
                Ds,
                e,
                ll,
                yu,
                na,
                xn,
                i,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          p_(
            n,
            l,
            we,
            $f,
            Ds,
            e,
            ll,
            yu,
            na,
            xn,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    jl(t);
  }
  function p_(t, e, l, n, u, i, o, m, p, M, R, Y, z, N) {
    t.timeoutHandle = -1;
    var J = e.subtreeFlags, tt = (i & 335544064) === i;
    if (Y = null, (tt || J & 8192 || (J & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Rl
    }, tl = null, h_(
      e,
      i,
      Y
    ), tt && (J = Y, tt = t.containerInfo, tt = (tt.nodeType === 9 ? tt : tt.ownerDocument).__reactViewTransition, tt != null && (J.count++, J.waitingForViewTransition = !0, J = Si.bind(J), tt.finished.then(J, J))), J = (i & 62914560) === i ? kf - Fe() : (i & 4194048) === i ? v_ - Fe() : 0, J = Jg(
      Y,
      J
    ), J !== null)) {
      Xl = i, t.cancelPendingCommit = J(
        D_.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          u,
          o,
          m,
          p,
          M,
          R,
          Y,
          null,
          z,
          N
        )
      ), Hn(t, i, o, !M);
      return;
    }
    D_(
      t,
      e,
      i,
      l,
      n,
      u,
      o,
      m,
      p,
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
            if (!Ie(i(), u)) return !1;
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
  function Hn(t, e, l, n) {
    e = m0(t, e), e &= ~Ff, e &= ~yu, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var i = 31 - We(u), o = 1 << i;
      n[i] = -1, u &= ~o;
    }
    l !== 0 && y0(t, l, e);
  }
  function Pf() {
    return (Mt & 6) === 0 ? (hi(0), !1) : !0;
  }
  function xs() {
    if (yt !== null) {
      if (Nt === 0)
        var t = yt.return;
      else
        t = yt, tn = au = null, Gr(t), Fu = null, ka = 0, t = yt;
      for (; t !== null; )
        Vd(t.alternate, t), t = t.return;
      yt = null;
    }
  }
  function ca(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, dg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Xl = 0, xs(), Bt = t, yt = l = Il(t.current, null), pt = e, Nt = 0, el = null, xn = !1, la = xa(t, e), Ms = !1, na = ll = Ff = yu = Rn = Wt = 0, we = si = null, Ds = !1, fn = m0(t, e), ff(), l;
  }
  function T_(t, e) {
    rt = null, W.H = Rf, e === Ju || e === gf ? (e = Dh(), Nt = 3) : e === Ar ? (e = Dh(), Nt = 4) : Nt = e === ts ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, el = e, yt === null && (Wt = 1, Uf(
      t,
      ml(e, t.current)
    ));
  }
  function b_() {
    var t = Se.current;
    return t === null ? !0 : (pt & 4194048) === pt ? ze === null : (pt & 62914560) === pt || (pt & 536870912) !== 0 ? t === ze : !1;
  }
  function E_() {
    var t = W.H;
    return W.H = Rf, t === null ? Rf : t;
  }
  function O_() {
    var t = W.A;
    return W.A = Xy, t;
  }
  function tc() {
    Wt = 4, xn || (pt & 4194048) !== pt && Se.current !== null || (la = !0), (Rn & 134217727) === 0 && (yu & 134217727) === 0 || Bt === null || Hn(
      Bt,
      pt,
      ll,
      !1
    );
  }
  function Rs(t, e, l) {
    var n = Mt;
    Mt |= 2;
    var u = E_(), i = O_();
    (Bt !== t || pt !== e) && ($f = null, ca(t, e)), e = !1;
    var o = Wt;
    t: do
      try {
        if (Nt !== 0 && yt !== null) {
          var m = yt, p = el;
          switch (Nt) {
            case 8:
              xs(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Se.current === null && (e = !0);
              var M = Nt;
              if (Nt = 0, el = null, ra(t, m, p, M), l && la) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Nt, Nt = 0, el = null, ra(t, m, p, M);
          }
        }
        Qy(), o = Wt;
        break;
      } catch (R) {
        T_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, tn = au = null, Mt = n, W.H = u, W.A = i, yt === null && (Bt = null, pt = 0, ff()), o;
  }
  function Qy() {
    for (; yt !== null; ) z_(yt);
  }
  function Zy(t, e) {
    var l = Mt;
    Mt |= 2;
    var n = E_(), u = O_();
    Bt !== t || pt !== e ? ($f = null, Wf = Fe() + 500, ca(t, e)) : la = xa(
      t,
      e
    );
    t: do
      try {
        if (Nt !== 0 && yt !== null) {
          e = yt;
          var i = el;
          e: switch (Nt) {
            case 1:
              Nt = 0, el = null, ra(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Ah(i)) {
                Nt = 0, el = null, A_(e);
                break;
              }
              e = function() {
                Nt !== 2 && Nt !== 9 || Bt !== t || (Nt = 7), jl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Nt = 7;
              break t;
            case 4:
              Nt = 5;
              break t;
            case 7:
              Ah(i) ? (Nt = 0, el = null, A_(e)) : (Nt = 0, el = null, ra(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (yt.tag) {
                case 26:
                  o = yt.memoizedState;
                case 5:
                case 27:
                  var m = yt;
                  if (o ? ym(o) : m.stateNode.complete) {
                    Nt = 0, el = null;
                    var p = m.sibling;
                    if (p !== null) yt = p;
                    else {
                      var M = m.return;
                      M !== null ? (yt = M, ec(M)) : yt = null;
                    }
                    break e;
                  }
              }
              Nt = 0, el = null, ra(t, e, i, 5);
              break;
            case 6:
              Nt = 0, el = null, ra(t, e, i, 6);
              break;
            case 8:
              xs(), Wt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Ky();
        break;
      } catch (R) {
        T_(t, R);
      }
    while (!0);
    return tn = au = null, W.H = n, W.A = u, Mt = l, yt !== null ? 0 : (Bt = null, pt = 0, ff(), Wt);
  }
  function Ky() {
    for (; yt !== null && !r1(); )
      z_(yt);
  }
  function z_(t) {
    var e = Xd(t.alternate, t, fn);
    t.memoizedProps = t.pendingProps, e === null ? ec(t) : yt = e;
  }
  function A_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Hd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          pt
        );
        break;
      case 11:
        e = Hd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          pt
        );
        break;
      case 5:
        Gr(e);
        var n = e;
        n === he && (dt ? (df(n), n.tag === 5 && n.stateNode != null && (qt = n.stateNode)) : (df(n), dt = !0));
      default:
        Vd(l, e), e = yt = mh(e, fn), e = Xd(l, e, fn);
    }
    t.memoizedProps = t.pendingProps, e === null ? ec(t) : yt = e;
  }
  function ra(t, e, l, n) {
    tn = au = null, Gr(e), Fu = null, ka = 0;
    var u = e.return;
    try {
      if (Uy(
        t,
        u,
        e,
        l,
        pt
      )) {
        Wt = 1, Uf(
          t,
          ml(l, t.current)
        ), yt = null;
        return;
      }
    } catch (i) {
      if (u !== null) throw yt = u, i;
      Wt = 1, Uf(
        t,
        ml(l, t.current)
      ), yt = null;
      return;
    }
    e.flags & 32768 ? (dt || n === 1 ? t = !0 : la || (pt & 536870912) !== 0 ? t = !1 : (xn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Se.current, n !== null && n.tag === 13 && (n.flags |= 16384))), M_(e, t)) : ec(e);
  }
  function ec(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        M_(
          e,
          xn
        );
        return;
      }
      t = e.return;
      var l = qy(
        e.alternate,
        e,
        fn
      );
      if (l !== null) {
        yt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        yt = e;
        return;
      }
      yt = e = t;
    } while (e !== null);
    Wt === 0 && (Wt = 5);
  }
  function M_(t, e) {
    do {
      var l = wy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, yt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        yt = t;
        return;
      }
      yt = t = l;
    } while (t !== null);
    Wt = 6, yt = null;
  }
  function D_(t, e, l, n, u, i, o, m, p, M, R, Y) {
    t.cancelPendingCommit = null;
    do
      lc();
    while (Qt !== 0);
    if ((Mt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Bt && (yt = Bt = null, pt = 0), gu = e, Cl = t, Xl = l, Ns = u, y_ = n, Jy(
        t,
        e,
        l,
        o,
        m,
        p,
        Y
      );
    }
  }
  function Jy(t, e, l, n, u, i, o) {
    var m = e.lanes | e.childLanes;
    if (Cs = m, m |= dr, S1(
      t,
      l,
      m,
      n,
      u,
      i
    ), aa = null, (l & 335544064) === l ? (ia = Ty(t), n = 10262) : (ia = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Py(Vi, function() {
      return Ys(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Xf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = W.T, W.T = null, u = nt.p, nt.p = 2, i = Mt, Mt |= 4;
      try {
        Gy(t, e, l);
      } finally {
        Mt = i, nt.p = u, W.T = n;
      }
    }
    Qt = 1, Xf ? ua = Sg(
      o,
      t.containerInfo,
      ia,
      Us,
      Hs,
      ky,
      Bs,
      Ys,
      Fy
    ) : (Us(), Hs(), Bs());
  }
  function Fy(t) {
    if (Qt !== 0) {
      var e = Cl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ky() {
    Qt === 3 && (Qt = 0, s_(gu, Cl), Qt = 4);
  }
  function Us() {
    if (Qt === 1) {
      Qt = 0;
      var t = Cl, e = gu, l = Xl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = W.T, W.T = null;
        var u = nt.p;
        nt.p = 2;
        var i = Mt;
        Mt |= 4;
        try {
          fi = Qf = !1, c_(e, t, l), l = Fs;
          var o = ah(t.containerInfo), m = l.focusedElem, p = l.selectionRange;
          if (o !== m && m && m.ownerDocument && uh(
            m.ownerDocument.documentElement,
            m
          )) {
            if (p !== null && cr(m)) {
              var M = p.start, R = p.end;
              if (R === void 0 && (R = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  R,
                  m.value.length
                );
              else {
                var Y = m.ownerDocument || document, z = Y && Y.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), J = m.textContent.length, tt = Math.min(p.start, J), st = p.end === void 0 ? tt : Math.min(p.end, J);
                  !N.extend && tt > st && (o = st, st = tt, tt = o);
                  var A = nh(
                    m,
                    tt
                  ), O = nh(
                    m,
                    st
                  );
                  if (A && O && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== O.node || N.focusOffset !== O.offset)) {
                    var C = Y.createRange();
                    C.setStart(A.node, A.offset), N.removeAllRanges(), tt > st ? (N.addRange(C), N.extend(O.node, O.offset)) : (C.setEnd(O.node, O.offset), N.addRange(C));
                  }
                }
              }
            }
            for (Y = [], N = m; N = N.parentNode; )
              N.nodeType === 1 && Y.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < Y.length; m++) {
              var B = Y[m];
              B.element.scrollLeft = B.left, B.element.scrollTop = B.top;
            }
          }
          ya = !!Js, Fs = Js = null;
        } finally {
          Mt = i, nt.p = u, W.T = n;
        }
      }
      t.current = e, Qt = 2;
    }
  }
  function Hs() {
    if (Qt === 2) {
      Qt = 0;
      var t = Cl, e = gu, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = W.T, W.T = null;
        var n = nt.p;
        nt.p = 2;
        var u = Mt;
        Mt |= 4;
        try {
          l_(t, e.alternate, e);
        } finally {
          Mt = u, nt.p = n, W.T = l;
        }
      }
      Qt = 3;
    }
  }
  function Bs() {
    if (Qt === 4 || Qt === 3) {
      Qt = 0;
      var t = ua;
      ua = null, s1();
      var e = Cl, l = gu, n = Xl, u = y_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Qt = 5 : (Qt = 0, gu = Cl = null, C_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Un = null), Qc(n), l = l.stateNode, ke && typeof ke.onCommitFiberRoot == "function")
        try {
          ke.onCommitFiberRoot(
            Na,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = W.T, i = nt.p, nt.p = 2, W.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < u.length; m++) {
            var p = u[m];
            o(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          W.T = l, nt.p = i;
        }
      }
      if (u = aa, o = ia, ia = null, u !== null && (aa = null, o === null && (o = []), t !== null))
        for (p = 0; p < u.length; p++)
          l = (0, u[p])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Xl & 3) !== 0 && lc(), jl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === If ? oi++ : (oi = 0, If = e) : (oi = 0, If = null), hi(0);
    }
  }
  function C_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Ka(e)));
  }
  function lc() {
    return ua !== null && (ua.skipTransition(), ua = null), Us(), Hs(), Bs(), Ys();
  }
  function Ys() {
    if (Qt !== 5) return !1;
    var t = Cl, e = Cs;
    Cs = 0;
    var l = Qc(Xl), n = W.T, u = nt.p;
    try {
      nt.p = 32 > l ? 32 : l, W.T = null, l = Ns, Ns = null;
      var i = Cl, o = Xl;
      if (Qt = 0, gu = Cl = null, Xl = 0, (Mt & 6) !== 0) throw Error(f(331));
      var m = Mt;
      if (Mt |= 4, __(i.current), o_(
        i,
        i.current,
        o,
        l
      ), Mt = m, hi(0, !1), ke && typeof ke.onPostCommitFiberRoot == "function")
        try {
          ke.onPostCommitFiberRoot(Na, i);
        } catch {
        }
      return !0;
    } finally {
      nt.p = u, W.T = n, C_(t, e);
    }
  }
  function N_(t, e, l) {
    e = ml(l, e), e = Pr(t.stateNode, e, 2), t = zn(t, e, 2), t !== null && (Ra(t, 2), jl(t));
  }
  function xt(t, e, l) {
    if (t.tag === 3)
      N_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          N_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Un === null || !Un.has(n))) {
            t = ml(l, t), l = Ad(2), n = zn(e, l, 2), n !== null && (Md(
              l,
              n,
              e,
              t
            ), Ra(n, 2), jl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function qs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new jy();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (Ms = !0, u.add(l), t = Wy.bind(null, t, e, l), e.then(t, t));
  }
  function Wy(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Bt === t && (pt & l) === l && ((Wt === 4 || Wt === 3 && (pt & 62914560) === pt && 300 > Fe() - kf) && (Mt & 2) === 0 ? ca(t, 0) : Ff |= l, na === pt && (na = 0)), jl(t);
  }
  function x_(t, e) {
    e === 0 && (e = v0()), t = lu(t, e), t !== null && (Ra(t, e), jl(t));
  }
  function $y(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), x_(t, l);
  }
  function Iy(t, e) {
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
    n !== null && n.delete(e), x_(t, l);
  }
  function Py(t, e) {
    return Lc(t, e);
  }
  var sa = null, oa = null, ws = !1, nc = !1, Gs = !1, Bn = 0;
  function jl(t) {
    t !== oa && t.next === null && (oa === null ? sa = oa = t : oa = oa.next = t), nc = !0, ws || (ws = !0, eg());
  }
  function hi(t, e) {
    if (!Gs && nc) {
      Gs = !0;
      do
        for (var l = !1, n = sa; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var i = 0;
            else {
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - We(42 | t) + 1) - 1, i &= u & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, B_(n, i));
          } else
            i = pt, i = Ji(
              n,
              n === Bt ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || xa(n, i) || (l = !0, B_(n, i));
          n = n.next;
        }
      while (l);
      Gs = !1;
    }
  }
  function tg() {
    R_();
  }
  function R_() {
    nc = ws = !1;
    var t = 0;
    Bn !== 0 && hg() && (t = Bn);
    for (var e = Fe(), l = null, n = sa; n !== null; ) {
      var u = n.next, i = U_(n, e);
      i === 0 ? (n.next = null, l === null ? sa = u : l.next = u, u === null && (oa = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (nc = !0)), n = u;
    }
    Qt !== 0 && Qt !== 5 || hi(t), Bn !== 0 && (Bn = 0);
  }
  function U_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - We(i), m = 1 << o, p = u[o];
      p === -1 ? ((m & l) === 0 || (m & n) !== 0) && (u[o] = g1(m, e)) : p <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Bt, l = pt, l = Ji(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Nt === 2 || Nt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Xc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || xa(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Xc(n), Qc(l)) {
        case 2:
        case 8:
          l = d0;
          break;
        case 32:
          l = Vi;
          break;
        case 268435456:
          l = _0;
          break;
        default:
          l = Vi;
      }
      return n = H_.bind(null, t), l = Lc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Xc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function H_(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (lc() && t.callbackNode !== l)
      return null;
    var n = pt;
    return n = Ji(
      t,
      t === Bt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (S_(t, n, e), U_(t, Fe()), t.callbackNode != null && t.callbackNode === l ? H_.bind(null, t) : null);
  }
  function B_(t, e) {
    if (lc()) return null;
    S_(t, e, !0);
  }
  function eg() {
    _g(function() {
      (Mt & 6) !== 0 ? Lc(
        h0,
        tg
      ) : R_();
    });
  }
  function Ls() {
    if (Bn === 0) {
      var t = cu;
      t === 0 && (t = Qi, Qi <<= 1, (Qi & 261888) === 0 && (Qi = 256)), Bn = t;
    }
    return Bn;
  }
  function Y_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ii(t);
  }
  function lg(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var i = Y_(
        (u[He] || null).action
      ), o = n.submitter;
      o && (e = (e = o[He] || null) ? Y_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var m = new lf(
        "action",
        "action",
        null,
        n,
        u
      );
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Bn !== 0) {
                  var p = new FormData(u, o);
                  Fr(
                    l,
                    {
                      pending: !0,
                      data: p,
                      method: u.method,
                      action: i
                    },
                    null,
                    p
                  );
                }
              } else
                typeof i == "function" && (m.preventDefault(), p = new FormData(u, o), Fr(
                  l,
                  {
                    pending: !0,
                    data: p,
                    method: u.method,
                    action: i
                  },
                  i,
                  p
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Xs = 0; Xs < hr.length; Xs++) {
    var js = hr[Xs], ng = js.toLowerCase(), ug = js[0].toUpperCase() + js.slice(1);
    zl(
      ng,
      "on" + ug
    );
  }
  zl(ch, "onAnimationEnd"), zl(rh, "onAnimationIteration"), zl(sh, "onAnimationStart"), zl("dblclick", "onDoubleClick"), zl("focusin", "onFocus"), zl("focusout", "onBlur"), zl(dy, "onTransitionRun"), zl(_y, "onTransitionStart"), zl(my, "onTransitionCancel"), zl(oh, "onTransitionEnd"), Uu("onMouseEnter", ["mouseout", "mouseover"]), Uu("onMouseLeave", ["mouseout", "mouseover"]), Uu("onPointerEnter", ["pointerout", "pointerover"]), Uu("onPointerLeave", ["pointerout", "pointerover"]), Pn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Pn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Pn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Pn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Pn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Pn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var di = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ag = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(di)
  );
  function q_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], u = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var m = n[o], p = m.instance, M = m.currentTarget;
            if (m = m.listener, p !== i && u.isPropagationStopped())
              break t;
            i = m, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              af(R);
            }
            u.currentTarget = null, i = p;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (m = n[o], p = m.instance, M = m.currentTarget, m = m.listener, p !== i && u.isPropagationStopped())
              break t;
            i = m, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              af(R);
            }
            u.currentTarget = null, i = p;
          }
      }
    }
  }
  function gt(t, e) {
    var l = e[b0];
    l === void 0 && (l = e[b0] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (w_(e, t, 2, !1), l.add(n));
  }
  function Vs(t, e, l) {
    var n = 0;
    e && (n |= 4), w_(
      l,
      t,
      n,
      e
    );
  }
  var uc = "_reactListening" + Math.random().toString(36).slice(2);
  function Qs(t) {
    if (!t[uc]) {
      t[uc] = !0, z0.forEach(function(l) {
        l !== "selectionchange" && (ag.has(l) || Vs(l, !1, t), Vs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[uc] || (e[uc] = !0, Vs("selectionchange", !1, e));
    }
  }
  function w_(t, e, l, n) {
    switch (Mm(e)) {
      case 2:
        var u = $g;
        break;
      case 8:
        u = Ig;
        break;
      default:
        u = so;
    }
    l = u.bind(
      null,
      e,
      l,
      t
    ), u = void 0, !Ic || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), n ? u !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, l, !0) : u !== void 0 ? t.addEventListener(e, l, {
      passive: u
    }) : t.addEventListener(e, l, !1);
  }
  function Zs(t, e, l, n, u) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var m = n.stateNode.containerInfo;
          if (m === u) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var p = o.tag;
              if ((p === 3 || p === 4) && o.stateNode.containerInfo === u)
                return;
              o = o.return;
            }
          for (; m !== null; ) {
            if (o = In(m), o === null) return;
            if (p = o.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    w0(function() {
      var M = i, R = Wc(l), Y = [];
      t: {
        var z = hh.get(t);
        if (z !== void 0) {
          var N = lf, J = t;
          switch (t) {
            case "keypress":
              if (tf(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = V1;
              break;
            case "focusin":
              J = "focus", N = lr;
              break;
            case "focusout":
              J = "blur", N = lr;
              break;
            case "beforeblur":
            case "afterblur":
              N = lr;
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
              N = X0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = x1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = F1;
              break;
            case ch:
            case rh:
            case sh:
              N = H1;
              break;
            case oh:
              N = W1;
              break;
            case "scroll":
            case "scrollend":
              N = C1;
              break;
            case "wheel":
              N = I1;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = Y1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = V0;
              break;
            case "submit":
              N = K1;
              break;
            case "toggle":
            case "beforetoggle":
              N = ty;
          }
          var tt = (e & 4) !== 0, st = !tt && (t === "scroll" || t === "scrollend"), A = tt ? z !== null ? z + "Capture" : null : z;
          tt = [];
          for (var O = M, C; O !== null; ) {
            var B = O;
            if (C = B.stateNode, B = B.tag, B !== 5 && B !== 26 && B !== 27 || C === null || A === null || (B = Ba(O, A), B != null && tt.push(
              _i(O, B, C)
            )), st) break;
            O = O.return;
          }
          0 < tt.length && (z = new N(
            z,
            J,
            null,
            l,
            R
          ), Y.push({ event: z, listeners: tt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== kc && (J = l.relatedTarget || l.fromElement) && (In(J) || J[Nu]))
            break t;
          (z || N) && (J = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? In(N) : null, N !== null && (st = s(N), tt = N.tag, N !== st || tt !== 5 && tt !== 27 && tt !== 6) && (N = null)) : (z = null, N = M), z !== N && (tt = X0, B = "onMouseLeave", A = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (tt = V0, B = "onPointerLeave", A = "onPointerEnter", O = "pointer"), st = z == null ? J : Ha(z), C = N == null ? J : Ha(N), J = new tt(
            B,
            O + "leave",
            z,
            l,
            R
          ), J.target = st, J.relatedTarget = C, B = null, In(R) === M && (tt = new tt(
            A,
            O + "enter",
            N,
            l,
            R
          ), tt.target = C, tt.relatedTarget = st, B = tt), st = B, tt = z && N ? k(
            z,
            N,
            ig
          ) : null, z !== null && G_(
            Y,
            J,
            z,
            tt,
            !1
          ), N !== null && st !== null && G_(
            Y,
            st,
            N,
            tt,
            !0
          )));
        }
        t: {
          if (z = M ? Ha(M) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var P = $0;
          else if (k0(z))
            if (I0)
              P = sy;
            else {
              P = cy;
              var Tt = fy;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Fc(M.elementType) && (P = $0) : P = ry;
          if (P && (P = P(t, M))) {
            W0(
              Y,
              P,
              l,
              R
            );
            break t;
          }
          Tt && Tt(t, z, M);
        }
        switch (Tt = M ? Ha(M) : window, t) {
          case "focusin":
            (k0(Tt) || Tt.contentEditable === "true") && (Gu = Tt, rr = M, Va = null);
            break;
          case "focusout":
            Va = rr = Gu = null;
            break;
          case "mousedown":
            sr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sr = !1, ih(Y, l, R);
            break;
          case "selectionchange":
            if (hy) break;
          case "keydown":
          case "keyup":
            ih(Y, l, R);
        }
        var lt;
        if (ur)
          t: {
            switch (t) {
              case "compositionstart":
                var at = "onCompositionStart";
                break t;
              case "compositionend":
                at = "onCompositionEnd";
                break t;
              case "compositionupdate":
                at = "onCompositionUpdate";
                break t;
            }
            at = void 0;
          }
        else
          wu ? J0(t, l) && (at = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (at = "onCompositionStart");
        at && (Q0 && l.locale !== "ko" && (wu || at !== "onCompositionStart" ? at === "onCompositionEnd" && wu && (lt = G0()) : (vn = R, Pc = "value" in vn ? vn.value : vn.textContent, wu = !0)), Tt = ac(M, at), 0 < Tt.length && (at = new j0(
          at,
          t,
          null,
          l,
          R
        ), Y.push({ event: at, listeners: Tt }), lt ? at.data = lt : (lt = F0(l), lt !== null && (at.data = lt)))), (lt = ly ? ny(t, l) : uy(t, l)) && (at = ac(M, "onBeforeInput"), 0 < at.length && (Tt = new j0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), Y.push({
          event: Tt,
          listeners: at
        }), Tt.data = lt)), lg(
          Y,
          t,
          M,
          l,
          R
        );
      }
      q_(Y, e);
    });
  }
  function _i(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ac(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, i = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || i === null || (u = Ba(t, l), u != null && n.unshift(
        _i(t, u, i)
      ), u = Ba(t, e), u != null && n.push(
        _i(t, u, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ig(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function G_(t, e, l, n, u) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var m = l, p = m.alternate, M = m.stateNode;
      if (m = m.tag, p !== null && p === n) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (p = M, u ? (M = Ba(l, i), M != null && o.unshift(
        _i(l, M, p)
      )) : u || (M = Ba(l, i), M != null && o.push(
        _i(l, M, p)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var fg = /\r\n?/g, cg = /\u0000|\uFFFD/g;
  function L_(t) {
    return (typeof t == "string" ? t : "" + t).replace(fg, `
`).replace(cg, "");
  }
  function X_(t, e) {
    return e = L_(e), L_(t) === e;
  }
  function Rt(t, e, l, n, u, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Bu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Bu(t, "" + n);
        else return;
        break;
      case "className":
        $i(t, "class", n);
        break;
      case "tabIndex":
        $i(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        $i(t, l, n);
        break;
      case "style":
        Y0(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          $i(t, "data", n);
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
        n = Ii(n), t.setAttribute(l, n);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Rt(t, e, "name", u.name, u, null), Rt(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Rt(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Rt(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Rt(t, e, "encType", u.encType, u, null), Rt(t, e, "method", u.method, u, null), Rt(t, e, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Ii(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = Rl);
        return;
      case "onScroll":
        n != null && gt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && gt("scrollend", t);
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
        l = Ii(n), t.setAttributeNS(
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
        gt("beforetoggle", t), gt("toggle", t), Wi(t, "popover", n);
        break;
      case "xlinkActuate":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Fl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Fl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Wi(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = M1.get(l) || l, Wi(t, l, n);
        else return;
    }
    zt = !0;
  }
  function Ks(t, e, l, n, u, i) {
    switch (l) {
      case "style":
        Y0(t, n, i);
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
        if (typeof n == "string") Bu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Bu(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && gt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && gt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Rl);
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
        if (!A0.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), i = l.slice(2, u ? l.length - 7 : void 0), e = t[He] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, u);
              break t;
            }
            zt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Wi(t, l, n);
          }
        return;
    }
    zt = !0;
  }
  function be(t, e, l) {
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
        gt("error", t), gt("load", t);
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
                  Rt(t, e, i, o, l, null);
              }
          }
        u && Rt(t, e, "srcSet", l.srcSet, l, null), n && Rt(t, e, "src", l.src, l, null);
        return;
      case "input":
        gt("invalid", t);
        var m = i = o = u = null, p = null, M = null;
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
                  p = R;
                  break;
                case "defaultChecked":
                  M = R;
                  break;
                case "value":
                  i = R;
                  break;
                case "defaultValue":
                  m = R;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (R != null)
                    throw Error(f(137, e));
                  break;
                default:
                  Rt(t, e, n, R, l, null);
              }
          }
        R0(
          t,
          i,
          m,
          p,
          M,
          o,
          u,
          !1
        );
        return;
      case "select":
        gt("invalid", t), n = o = i = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (m = l[u], m != null))
            switch (u) {
              case "value":
                i = m;
                break;
              case "defaultValue":
                o = m;
                break;
              case "multiple":
                n = m;
              default:
                Rt(t, e, u, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Hu(t, !!n, e, !1) : l != null && Hu(t, !!n, l, !0);
        return;
      case "textarea":
        gt("invalid", t), i = u = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (m = l[o], m != null))
            switch (o) {
              case "value":
                n = m;
                break;
              case "defaultValue":
                u = m;
                break;
              case "children":
                i = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(f(91));
                break;
              default:
                Rt(t, e, o, m, l, null);
            }
        H0(t, n, u, i);
        return;
      case "option":
        for (p in l)
          if (l.hasOwnProperty(p) && (n = l[p], n != null))
            switch (p) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Rt(t, e, p, n, l, null);
            }
        return;
      case "dialog":
        gt("beforetoggle", t), gt("toggle", t), gt("cancel", t), gt("close", t);
        break;
      case "iframe":
      case "object":
        gt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < di.length; n++)
          gt(di[n], t);
        break;
      case "image":
        gt("error", t), gt("load", t);
        break;
      case "details":
        gt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        gt("error", t), gt("load", t);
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
                Rt(t, e, M, n, l, null);
            }
        return;
      default:
        if (Fc(e)) {
          for (R in l)
            l.hasOwnProperty(R) && (n = l[R], n !== void 0 && Ks(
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
    for (m in l)
      l.hasOwnProperty(m) && (n = l[m], n != null && Rt(t, e, m, n, l, null));
  }
  var rg = {};
  function sg(t, e, l, n) {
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
        var u = null, i = null, o = null, m = null, p = null, M = null, R = null;
        for (N in l) {
          var Y = l[N];
          if (l.hasOwnProperty(N) && Y != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = Y;
              default:
                n.hasOwnProperty(N) || Rt(t, e, N, null, n, Y);
            }
        }
        for (var z in n) {
          var N = n[z];
          if (Y = l[z], n.hasOwnProperty(z) && (N != null || Y != null))
            switch (z) {
              case "type":
                N !== Y && (zt = !0), i = N;
                break;
              case "name":
                N !== Y && (zt = !0), u = N;
                break;
              case "checked":
                N !== Y && (zt = !0), M = N;
                break;
              case "defaultChecked":
                N !== Y && (zt = !0), R = N;
                break;
              case "value":
                N !== Y && (zt = !0), o = N;
                break;
              case "defaultValue":
                N !== Y && (zt = !0), m = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(f(137, e));
                break;
              default:
                N !== Y && Rt(
                  t,
                  e,
                  z,
                  N,
                  n,
                  Y
                );
            }
        }
        Kc(
          t,
          o,
          m,
          p,
          M,
          R,
          i,
          u
        );
        return;
      case "select":
        N = o = m = z = null;
        for (i in l)
          if (p = l[i], l.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = p;
              default:
                n.hasOwnProperty(i) || Rt(
                  t,
                  e,
                  i,
                  null,
                  n,
                  p
                );
            }
        for (u in n)
          if (i = n[u], p = l[u], n.hasOwnProperty(u) && (i != null || p != null))
            switch (u) {
              case "value":
                i !== p && (zt = !0), z = i;
                break;
              case "defaultValue":
                i !== p && (zt = !0), m = i;
                break;
              case "multiple":
                i !== p && (zt = !0), o = i;
              default:
                i !== p && Rt(
                  t,
                  e,
                  u,
                  i,
                  n,
                  p
                );
            }
        e = m, l = o, n = N, z != null ? Hu(t, !!l, z, !1) : !!n != !!l && (e != null ? Hu(t, !!l, e, !0) : Hu(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = z = null;
        for (m in l)
          if (u = l[m], l.hasOwnProperty(m) && u != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Rt(t, e, m, null, n, u);
            }
        for (o in n)
          if (u = n[o], i = l[o], n.hasOwnProperty(o) && (u != null || i != null))
            switch (o) {
              case "value":
                u !== i && (zt = !0), z = u;
                break;
              case "defaultValue":
                u !== i && (zt = !0), N = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== i && Rt(t, e, o, u, n, i);
            }
        U0(t, z, N);
        return;
      case "option":
        for (var J in l)
          if (z = l[J], l.hasOwnProperty(J) && z != null && !n.hasOwnProperty(J))
            switch (J) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Rt(
                  t,
                  e,
                  J,
                  null,
                  n,
                  z
                );
            }
        for (p in n)
          if (z = n[p], N = l[p], n.hasOwnProperty(p) && z !== N && (z != null || N != null))
            switch (p) {
              case "selected":
                z !== N && (zt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Rt(
                  t,
                  e,
                  p,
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
        for (var tt in l)
          z = l[tt], l.hasOwnProperty(tt) && z != null && !n.hasOwnProperty(tt) && Rt(t, e, tt, null, n, z);
        for (M in n)
          if (z = n[M], N = l[M], n.hasOwnProperty(M) && z !== N && (z != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                Rt(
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
        if (Fc(e)) {
          for (var st in l)
            z = l[st], l.hasOwnProperty(st) && z !== void 0 && !n.hasOwnProperty(st) && Ks(
              t,
              e,
              st,
              void 0,
              n,
              z
            );
          for (R in n)
            z = n[R], N = l[R], !n.hasOwnProperty(R) || z === N || z === void 0 && N === void 0 || Ks(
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
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Rt(t, e, A, null, n, z);
    for (Y in n)
      z = n[Y], N = l[Y], !n.hasOwnProperty(Y) || z === N || z == null && N == null || Rt(t, e, Y, z, n, N);
  }
  function j_(t) {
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
  function og() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], i = u.transferSize, o = u.initiatorType, m = u.duration;
        if (i && m && j_(o)) {
          for (o = 0, m = u.responseEnd, n += 1; n < l.length; n++) {
            var p = l[n], M = p.startTime;
            if (M > m) break;
            var R = p.transferSize, Y = p.initiatorType;
            R && j_(Y) && (p = p.responseEnd, o += R * (p < m ? 1 : (m - M) / (p - M)));
          }
          if (--n, e += 8 * (i + o) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Js = null, Fs = null;
  function mi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function V_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Q_(t, e) {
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
  function Z_(t, e, l, n) {
    return l = mi(
      l
    ).createElement(t), l[ye] = n, l[He] = e, be(l, t, e), oe(l), l;
  }
  function ks(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ws = null;
  function hg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ws ? !1 : (Ws = t, !0) : (Ws = null, !1);
  }
  var $s = typeof setTimeout == "function" ? setTimeout : void 0, dg = typeof clearTimeout == "function" ? clearTimeout : void 0, K_ = typeof Promise == "function" ? Promise : void 0, J_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : $s, _g = typeof queueMicrotask == "function" ? queueMicrotask : typeof K_ < "u" ? function(t) {
    return K_.resolve(null).then(t).catch(mg);
  } : $s;
  function mg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Yn(t) {
    return t === "head";
  }
  function F_(t, e) {
    var l = e, n = 0;
    do {
      var u = l.nextSibling;
      if (t.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(u), ga(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          ao(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, ao(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, m = i.nodeName;
            i[Ua] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && ao(t.ownerDocument.body);
      l = u;
    } while (l);
    ga(e);
  }
  function k_(t, e) {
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
  function W_(t, e, l) {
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
  function $_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function vg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Is(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return vg(e, l, t);
  }
  function yg(t) {
    return t.documentElement.clientHeight;
  }
  function gg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Sg(t, e, l, n, u, i, o, m, p) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var z = M.defaultView, N = z.navigation && z.navigation.transition, J = M.fonts.status;
          n();
          var tt = [];
          if (J === "loaded" && (yg(M), M.fonts.status === "loading" && tt.push(M.fonts.ready)), J = tt.length, t !== null)
            for (var st = t.suspenseyImages, A = 0, O = 0; O < st.length; O++) {
              var C = st[O];
              if (!C.complete) {
                var B = C.getBoundingClientRect();
                if (0 < B.bottom && 0 < B.right && B.top < z.innerHeight && B.left < z.innerWidth) {
                  if (A += gm(C), A > cc) {
                    tt.length = J;
                    break;
                  }
                  C = new Promise(
                    gg.bind(C)
                  ), tt.push(C);
                }
              }
            }
          if (0 < tt.length)
            return z = Promise.race([
              Promise.all(tt),
              new Promise(function(P) {
                return setTimeout(P, 500);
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
            var J = z[N], tt = J.effect, st = tt.pseudoElement;
            if (st != null && st.startsWith("::view-transition")) {
              Y.push(J), J = tt.getKeyframes();
              for (var A = st = void 0, O = !0, C = 0; C < J.length; C++) {
                var B = J[C], P = B.width;
                if (st === void 0) st = P;
                else if (st !== P) {
                  O = !1;
                  break;
                }
                if (P = B.height, A === void 0) A = P;
                else if (A !== P) {
                  O = !1;
                  break;
                }
                delete B.width, delete B.height, B.transform === "none" && delete B.transform;
              }
              O && st !== void 0 && A !== void 0 && (tt.setKeyframes(J), O = getComputedStyle(
                tt.target,
                tt.pseudoElement
              ), O.width !== st || O.height !== A) && (O = J[0], O.width = st, O.height = A, O = J[J.length - 1], O.width = st, O.height = A, tt.setKeyframes(J));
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
            z !== null && p(z);
          } finally {
            n(), u(), o();
          }
        }
      ), R.finished.finally(function() {
        for (var z = 0; z < Y.length; z++)
          Y[z].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), m();
      }), R;
    } catch {
      return n(), u(), o(), null;
    }
  }
  function Su(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Su.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : q({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Su.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var i = l[u].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, Su.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function I_(t) {
    return {
      name: t,
      group: new Su("group", t),
      imagePair: new Su("image-pair", t),
      old: new Su("old", t),
      new: new Su("new", t)
    };
  }
  function ul(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  ul.prototype.addEventListener = function(t, e, l) {
    var n = null, u = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (tm(i, t, e, l) === -1) {
        var o = this, m = e;
        l != null && typeof l != "boolean" && l.once === !0 && (m = function(p) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, p) : e.handleEvent(p);
        }), n !== null && (u = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = ha(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          pg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function pg(t, e, l, n) {
    return x(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  ul.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = tm(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var u = n[e];
      l = u.attachedListener;
      var i = u.cleanup;
      u = ha(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        Tg,
        t,
        l,
        u
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function Tg(t, e, l, n) {
    return x(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function ha(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function P_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function tm(t, e, l, n) {
    if (t.length === 0) return -1;
    n = P_(n);
    for (var u = 0; u < t.length; u++) {
      var i = t[u];
      if (i.type === e && i.listener === l && P_(i.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  ul.prototype.dispatchEvent = function(t) {
    var e = E(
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
            ha(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          i = l[u], n.removeEventListener(
            i.type,
            i.attachedListener,
            ha(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, ul.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      em,
      t,
      void 0,
      void 0
    );
  };
  function em(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), Ug(t, e));
  }
  ul.prototype.focusLast = function(t) {
    var e = [];
    S(
      this._fragmentFiber.child,
      !0,
      Ps,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !em(e[l], t); l--) ;
  };
  function Ps(t, e) {
    return e.push(t), !1;
  }
  ul.prototype.blur = function() {
    var t = E(
      this._fragmentFiber
    );
    t !== null && (t = x(t), t = mi(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    ));
  };
  function bg(t, e) {
    return t.tag === 6 ? !1 : (t = x(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  ul.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      Eg,
      t,
      void 0,
      void 0
    );
  };
  function Eg(t, e) {
    return t.tag === 6 || (t = x(t), e.observe(t)), !1;
  }
  ul.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        Og,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Nl.length; l++) {
        var n = Nl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Nl[e++] = n;
      }
      Nl.length = e;
    }
  };
  function Og(t, e) {
    return t.tag === 6 || (t = x(t), e.unobserve(t)), !1;
  }
  var Nl = [], to = !1;
  function zg(t, e, l) {
    Nl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), to || (to = !0, Hg(function() {
      to = !1;
      var n = Nl;
      Nl = [];
      for (var u = 0; u < n.length; u++) {
        var i = n[u];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  ul.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      Ag,
      t,
      void 0,
      void 0
    ), t;
  };
  function Ag(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = x(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  ul.prototype.getRootNode = function(t) {
    var e = E(
      this._fragmentFiber
    );
    return e === null ? this : x(e).getRootNode(t);
  }, ul.prototype.compareDocumentPosition = function(t) {
    var e = E(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    S(
      this._fragmentFiber.child,
      !1,
      Ps,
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
    var o = e.compareDocumentPosition(t), m = u.compareDocumentPosition(t), p = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && u === t || p || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Mg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Mg(t, e, l, n, u) {
    var i = In(u);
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
        for (i = e, e = E(e); i !== null; ) {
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
      X,
      i,
      l
    ), i = L, L = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = k(
      n,
      i,
      G
    ), e === null ? e = !1 : (S(
      e,
      !0,
      V,
      i,
      n
    ), i = L, w = L = null, e = i !== null)), e) : !1;
  }
  function lm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  ul.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    S(
      this._fragmentFiber.child,
      !1,
      Ps,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var n = U(
        this._fragmentFiber
      );
      if (n = l ? n[1] || n[0] || E(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = x(n), lm(t, l);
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
      u.tag === 6 ? (u = x(u), lm(u, l)) : x(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Dg(t, e) {
    return t = x(t), nm(t, e), !1;
  }
  function nm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function um(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.addEventListener(
          u.type,
          u.attachedListener,
          ha(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, m = 0; m < Nl.length; m++) {
        var p = Nl[m];
        (p.fragmentInstance !== e || p.observer !== i || p.instance !== t) && (Nl[o++] = p);
      }
      Nl.length = o, i.observe(t);
    }), nm(t, e));
  }
  function Cg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          ha(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? zg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function eo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          eo(l), ki(l);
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
  function Ng(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Ua])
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
      if (t = pl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function xg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = pl(t.nextSibling), t === null)) return null;
    return t;
  }
  function am(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = pl(t.nextSibling), t === null)) return null;
    return t;
  }
  function lo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function no(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Rg(t, e) {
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
  function pl(t) {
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
  var uo = null;
  function im(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return pl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function fm(t) {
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
  function Ug(t, e) {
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
  function Hg(t) {
    J_(function() {
      J_(function(e) {
        return t(e);
      });
    });
  }
  function cm(t, e, l) {
    switch (e = mi(l), t) {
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
  function rm(t, e, l) {
    for (var n in l) {
      var u = l[n];
      l.hasOwnProperty(n) && u != null && Rt(t, e, n, null, rg, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Rl && (t.onclick = null), ki(t);
  }
  function ao(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ki(t);
  }
  var Tl = /* @__PURE__ */ new Map(), sm = /* @__PURE__ */ new Set();
  function vi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var cn = nt.d;
  nt.d = {
    f: Bg,
    r: Yg,
    D: qg,
    C: wg,
    L: Gg,
    m: Lg,
    X: jg,
    S: Xg,
    M: Vg
  };
  function Bg() {
    var t = cn.f(), e = Pf();
    return t || e;
  }
  function Yg(t) {
    var e = xu(t);
    e !== null && e.tag === 5 && e.type === "form" ? hd(e) : cn.r(t);
  }
  var da = typeof document > "u" ? null : document;
  function om(t, e, l) {
    var n = da;
    if (n && typeof e == "string" && e) {
      var u = dl(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), sm.has(u) || (sm.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), be(e, "link", t), oe(e), n.head.appendChild(e)));
    }
  }
  function qg(t) {
    cn.D(t), om("dns-prefetch", t, null);
  }
  function wg(t, e) {
    cn.C(t, e), om("preconnect", t, e);
  }
  function Gg(t, e, l) {
    cn.L(t, e, l);
    var n = da;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + dl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + dl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + dl(
        l.imageSizes
      ) + '"]')) : u += '[href="' + dl(t) + '"]';
      var i = u;
      switch (e) {
        case "style":
          i = _a(t);
          break;
        case "script":
          i = ma(t);
      }
      if (!(Tl.has(i) || (t = q(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Tl.set(i, t), n.querySelector(u) !== null || e === "style" && n.querySelector(yi(i)) || e === "script" && n.querySelector(gi(i))))) {
        var o = n.createElement("link");
        be(o, "link", t), e === "style" && (o[Fi] = !0, o.onload = o.onerror = function() {
          O0(o);
        }), oe(o), n.head.appendChild(o);
      }
    }
  }
  function Lg(t, e) {
    cn.m(t, e);
    var l = da;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + dl(n) + '"][href="' + dl(t) + '"]', i = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ma(t);
      }
      if (!Tl.has(i) && (t = q({ rel: "modulepreload", href: t }, e), Tl.set(i, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(gi(i)))
              return;
        }
        n = l.createElement("link"), be(n, "link", t), oe(n), l.head.appendChild(n);
      }
    }
  }
  function Xg(t, e, l) {
    cn.S(t, e, l);
    var n = da;
    if (n && t) {
      var u = Ru(n).hoistableStyles, i = _a(t);
      e = e || "default";
      var o = u.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          yi(i)
        ))
          m.loading = 5;
        else {
          t = q(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Tl.get(i)) && io(t, l);
          var p = o = n.createElement("link");
          oe(p), be(p, "link", t), p._p = new Promise(function(M, R) {
            p.onload = M, p.onerror = R;
          }), p.addEventListener("load", function() {
            m.loading |= 1;
          }), p.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, ic(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: m
        }, u.set(i, o);
      }
    }
  }
  function jg(t, e) {
    cn.X(t, e);
    var l = da;
    if (l && t) {
      var n = Ru(l).hoistableScripts, u = ma(t), i = n.get(u);
      i || (i = l.querySelector(gi(u)), i || (t = q({ src: t, async: !0 }, e), (e = Tl.get(u)) && fo(t, e), i = l.createElement("script"), oe(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function Vg(t, e) {
    cn.M(t, e);
    var l = da;
    if (l && t) {
      var n = Ru(l).hoistableScripts, u = ma(t), i = n.get(u);
      i || (i = l.querySelector(gi(u)), i || (t = q({ src: t, async: !0, type: "module" }, e), (e = Tl.get(u)) && fo(t, e), i = l.createElement("script"), oe(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function hm(t, e, l, n) {
    var u = (u = se.current) ? vi(u) : null;
    if (!u) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = _a(l.href), e = Ru(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = _a(l.href);
          var i = Ru(
            u
          ).hoistableStyles, o = i.get(t);
          if (o || (u = u.ownerDocument || u, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = u.querySelector(
            yi(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = Tl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Tl.set(t, i)), Qg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ma(l), e = Ru(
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
  function _a(t) {
    return 'href="' + dl(t) + '"';
  }
  function yi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function dm(t) {
    return q({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Qg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Fi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Fi] = !0, e.onload = e.onerror = O0.bind(null, e), be(e, "link", l), oe(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ma(t) {
    return '[src="' + dl(t) + '"]';
  }
  function gi(t) {
    return "script[async]" + t;
  }
  function _m(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + dl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, oe(n), n;
          var u = q({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), oe(n), be(n, "style", u), ic(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = _a(l.href);
          var i = t.querySelector(
            yi(u)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, oe(i), i;
          n = dm(l), (u = Tl.get(u)) && io(n, u), i = (t.ownerDocument || t).createElement("link"), oe(i);
          var o = i;
          return o._p = new Promise(function(m, p) {
            o.onload = m, o.onerror = p;
          }), be(i, "link", n), e.state.loading |= 4, ic(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ma(l.src), (u = t.querySelector(
            gi(i)
          )) ? (e.instance = u, oe(u), u) : (n = l, (u = Tl.get(i)) && (n = q({}, l), fo(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), oe(u), be(u, "link", n), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, ic(n, l.precedence, t));
    return e.instance;
  }
  function ic(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = n.length ? n[n.length - 1] : null, i = u, o = 0; o < n.length; o++) {
      var m = n[o];
      if (m.dataset.precedence === e) i = m;
      else if (i !== u) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function io(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function fo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var fc = null;
  function mm(t, e, l) {
    if (fc === null) {
      var n = /* @__PURE__ */ new Map(), u = fc = /* @__PURE__ */ new Map();
      u.set(l, n);
    } else
      u = fc, n = u.get(l), n || (n = /* @__PURE__ */ new Map(), u.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), u = 0; u < l.length; u++) {
      var i = l[u];
      if (!(i[Ua] || i[ye] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var m = n.get(o);
        m ? m.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function co(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Zg(t, e, l) {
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
  function vm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function ym(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function gm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Sm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += gm(e), t.suspenseyImages.push(e)), t = Fg.bind(t), e.decode().then(t, t));
  }
  function Kg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = _a(n.href), i = e.querySelector(
          yi(u)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Si.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, oe(i);
          return;
        }
        i = e.ownerDocument || e, n = dm(n), (u = Tl.get(u)) && io(n, u), i = i.createElement("link"), oe(i);
        var o = i;
        o._p = new Promise(function(m, p) {
          o.onload = m, o.onerror = p;
        }), be(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Si.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var cc = 0;
  function Jg(t, e) {
    return t.stylesheets && t.count === 0 && sc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && sc(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && cc === 0 && (cc = 62500 * og());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && sc(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > cc ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(u);
      };
    } : null;
  }
  function pm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) sc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Si() {
    this.count--, pm(this);
  }
  function Fg() {
    this.imgCount--, pm(this);
  }
  var rc = null;
  function sc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, rc = /* @__PURE__ */ new Map(), e.forEach(kg, t), rc = null, Si.call(t));
  }
  function kg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = rc.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), rc.set(t, l);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < u.length; i++) {
          var o = u[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      u = e.instance, o = u.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, u), l.set(o, u), this.count++, n = Si.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), i ? i.parentNode.insertBefore(u, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var va = {
    $$typeof: ot,
    Provider: null,
    Consumer: null,
    _currentValue: Ke,
    _currentValue2: Ke,
    _threadCount: 0
  };
  function Wg(t, e, l, n, u, i, o, m, p) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = jc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = jc(0), this.hiddenUpdates = jc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Tm(t, e, l, n, u, i, o, m, p, M, R, Y) {
    return t = new Wg(
      t,
      e,
      l,
      o,
      p,
      M,
      R,
      Y,
      m
    ), e = 1, i === !0 && (e |= 24), i = Be(3, null, null, e), t.current = i, i.stateNode = t, e = Er(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Mr(i), t;
  }
  function bm(t) {
    return t ? (t = ju, t) : ju;
  }
  function Em(t, e, l, n, u, i) {
    u = bm(u), n.context === null ? n.context = u : n.pendingContext = u, n = On(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = zn(t, n, e), l !== null && (Ge(l, t, e), Wa(l, t, e));
  }
  function Om(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function ro(t, e) {
    Om(t, e), (t = t.alternate) && Om(t, e);
  }
  function zm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = lu(t, 67108864);
      e !== null && Ge(e, t, 67108864), ro(t, 67108864);
    }
  }
  function Am(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = nl();
      e = Vc(e);
      var l = lu(t, e);
      l !== null && Ge(l, t, e), ro(t, e);
    }
  }
  var ya = !0;
  function $g(t, e, l, n) {
    var u = W.T;
    W.T = null;
    var i = nt.p;
    try {
      nt.p = 2, so(t, e, l, n);
    } finally {
      nt.p = i, W.T = u;
    }
  }
  function Ig(t, e, l, n) {
    var u = W.T;
    W.T = null;
    var i = nt.p;
    try {
      nt.p = 8, so(t, e, l, n);
    } finally {
      nt.p = i, W.T = u;
    }
  }
  function so(t, e, l, n) {
    if (ya) {
      var u = oo(n);
      if (u === null)
        Zs(
          t,
          e,
          n,
          oc,
          l
        ), Dm(t, n);
      else if (tS(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (Dm(t, n), e & 4 && -1 < Pg.indexOf(t)) {
        for (; u !== null; ) {
          var i = xu(u);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = $n(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var p = 1 << 31 - We(o);
                      m.entanglements[1] |= p, o &= ~p;
                    }
                    jl(i), (Mt & 6) === 0 && (Wf = Fe() + 500, hi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = lu(i, 2), m !== null && Ge(m, i, 2), Pf(), ro(i, 2);
            }
          if (i = oo(n), i === null && Zs(
            t,
            e,
            n,
            oc,
            l
          ), i === u) break;
          u = i;
        }
        u !== null && n.stopPropagation();
      } else
        Zs(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function oo(t) {
    return t = Wc(t), ho(t);
  }
  var oc = null;
  function ho(t) {
    if (oc = null, t = In(t), t !== null) {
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
    return oc = t, null;
  }
  function Mm(t) {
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
        switch (o1()) {
          case h0:
            return 2;
          case d0:
            return 8;
          case Vi:
          case h1:
            return 32;
          case _0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _o = !1, qn = null, wn = null, Gn = null, pi = /* @__PURE__ */ new Map(), Ti = /* @__PURE__ */ new Map(), Ln = [], Pg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Dm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        qn = null;
        break;
      case "dragenter":
      case "dragleave":
        wn = null;
        break;
      case "mouseover":
      case "mouseout":
        Gn = null;
        break;
      case "pointerover":
      case "pointerout":
        pi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ti.delete(e.pointerId);
    }
  }
  function bi(t, e, l, n, u, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [u]
    }, e !== null && (e = xu(e), e !== null && zm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function tS(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return qn = bi(
          qn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return wn = bi(
          wn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return Gn = bi(
          Gn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var i = u.pointerId;
        return pi.set(
          i,
          bi(
            pi.get(i) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return i = u.pointerId, Ti.set(
          i,
          bi(
            Ti.get(i) || null,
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
  function Cm(t) {
    var e = In(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, T0(t.priority, function() {
              Am(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, T0(t.priority, function() {
              Am(l);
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
  function hc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = oo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        kc = n, l.target.dispatchEvent(n), kc = null;
      } else
        return e = xu(l), e !== null && zm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Nm(t, e, l) {
    hc(t) && l.delete(e);
  }
  function eS() {
    _o = !1, qn !== null && hc(qn) && (qn = null), wn !== null && hc(wn) && (wn = null), Gn !== null && hc(Gn) && (Gn = null), pi.forEach(Nm), Ti.forEach(Nm);
  }
  function dc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, _o || (_o = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      eS
    )));
  }
  var _c = null;
  function xm(t) {
    _c !== t && (_c = t, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      function() {
        _c === t && (_c = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], u = t[e + 2];
          if (typeof n != "function") {
            if (ho(n || l) === null)
              continue;
            break;
          }
          var i = xu(l);
          i !== null && (t.splice(e, 3), e -= 3, Fr(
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
  function ga(t) {
    function e(p) {
      return dc(p, t);
    }
    qn !== null && dc(qn, t), wn !== null && dc(wn, t), Gn !== null && dc(Gn, t), pi.forEach(e), Ti.forEach(e);
    for (var l = 0; l < Ln.length; l++) {
      var n = Ln[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Ln.length && (l = Ln[0], l.blockedOn === null); )
      Cm(l), l.blockedOn === null && Ln.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], i = l[n + 1], o = u[He] || null;
        if (typeof i == "function")
          o || xm(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (u = i, o = i[He] || null)
              m = o.formAction;
            else if (ho(u) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), xm(l);
        }
      }
  }
  function Rm() {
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
  function mo(t) {
    this._internalRoot = t;
  }
  mc.prototype.render = mo.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = nl();
    Em(l, n, t, e, null, null);
  }, mc.prototype.unmount = mo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Em(t.current, 2, null, t, null, null), Pf(), e[Nu] = null;
    }
  };
  function mc(t) {
    this._internalRoot = t;
  }
  mc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = p0();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Ln.length && e !== 0 && e < Ln[l].priority; l++) ;
      Ln.splice(l, 0, t), l === 0 && Cm(t);
    }
  };
  var Um = a.version;
  if (Um !== "19.3.1")
    throw Error(
      f(
        527,
        Um,
        "19.3.1"
      )
    );
  nt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var lS = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: W,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vc.isDisabled && vc.supportsFiber)
      try {
        Na = vc.inject(
          lS
        ), ke = vc;
      } catch {
      }
  }
  return Ei.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", u = bd, i = Ed, o = Od;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = Tm(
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
      Rm
    ), t[Nu] = e.current, Qs(t), new mo(e);
  }, Ei.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, u = "", i = bd, o = Ed, m = Od, p = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), e = Tm(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      u,
      p,
      i,
      o,
      m,
      Rm
    ), e.context = bm(null), l = e.current, n = nl(), n = Vc(n), u = On(n), u.callback = null, zn(l, u, n), l = n, e.current.lanes = l, Ra(e, l), jl(e), t[Nu] = e.current, Qs(t), new mc(e);
  }, Ei.version = "19.3.1", Ei;
}
var Xm;
function hS() {
  if (Xm) return yo.exports;
  Xm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), yo.exports = oS(), yo.exports;
}
var dS = hS(), To = { exports: {} }, Oi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jm;
function _S() {
  if (jm) return Oi;
  jm = 1;
  var _ = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function c(f, r, s) {
    var h = null;
    if (s !== void 0 && (h = "" + s), r.key !== void 0 && (h = "" + r.key), "key" in r) {
      s = {};
      for (var d in r)
        d !== "key" && (s[d] = r[d]);
    } else s = r;
    return r = s.ref, {
      $$typeof: _,
      type: f,
      key: h,
      ref: r !== void 0 ? r : null,
      props: s
    };
  }
  return Oi.Fragment = a, Oi.jsx = c, Oi.jsxs = c, Oi;
}
var Vm;
function mS() {
  return Vm || (Vm = 1, To.exports = _S()), To.exports;
}
var re = mS();
function rn(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function hv(_, a) {
  _.prototype = Object.create(a.prototype), _.prototype.constructor = _, _.__proto__ = a;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var rl = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ui = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Ko, Oe, Vt, El = 1e8, Ht = 1 / El, Ro = Math.PI * 2, vS = Ro / 4, yS = 0, dv = Math.sqrt, gS = Math.cos, SS = Math.sin, me = function(a) {
  return typeof a == "string";
}, $t = function(a) {
  return typeof a == "function";
}, on = function(a) {
  return typeof a == "number";
}, Jo = function(a) {
  return typeof a > "u";
}, Kl = function(a) {
  return typeof a == "object";
}, Xe = function(a) {
  return a !== !1;
}, Fo = function() {
  return typeof window < "u";
}, yc = function(a) {
  return $t(a) || me(a);
}, _v = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, De = Array.isArray, pS = /random\([^)]+\)/g, TS = /,\s*/g, Qm = /(?:-?\.?\d|\.)+/gi, mv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, pa = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, bo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, vv = /[+-]=-?[.\d]+/, bS = /[^,'"\[\]\s]+/gi, ES = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Kt, Vl, Uo, ko, sl = {}, Oc = {}, yv, gv = function(a) {
  return (Oc = za(a, sl)) && Ze;
}, Wo = function(a, c) {
  return console.warn("Invalid property", a, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Hi = function(a, c) {
  return !c && console.warn(a);
}, Sv = function(a, c) {
  return a && (sl[a] = c) && Oc && (Oc[a] = c) || sl;
}, Bi = function() {
  return 0;
}, OS = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, Tc = {
  suppressEvents: !0,
  kill: !1
}, zS = {
  suppressEvents: !0
}, $o = {}, Zn = [], Ho = {}, pv, al = {}, Eo = {}, Zm = 30, bc = [], Io = "", Po = function(a) {
  var c = a[0], f, r;
  if (Kl(c) || $t(c) || (a = [a]), !(f = (c._gsap || {}).harness)) {
    for (r = bc.length; r-- && !bc[r].targetTest(c); )
      ;
    f = bc[r];
  }
  for (r = a.length; r--; )
    a[r] && (a[r]._gsap || (a[r]._gsap = new jv(a[r], f))) || a.splice(r, 1);
  return a;
}, Ou = function(a) {
  return a._gsap || Po(Ol(a))[0]._gsap;
}, Tv = function(a, c, f) {
  return (f = a[c]) && $t(f) ? a[c]() : Jo(f) && a.getAttribute && a.getAttribute(c) || f;
}, je = function(a, c) {
  return (a = a.split(",")).forEach(c) || a;
}, ee = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Zt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, ba = function(a, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return a = parseFloat(a), f === "+" ? a + r : f === "-" ? a - r : f === "*" ? a * r : a / r;
}, AS = function(a, c) {
  for (var f = c.length, r = 0; a.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, zc = function() {
  var a = Zn.length, c = Zn.slice(0), f, r;
  for (Ho = {}, Zn.length = 0, f = 0; f < a; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, t0 = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, bv = function(a, c, f, r) {
  Zn.length && !Oe && zc(), a.render(c, f, !!(Oe && c < 0 && t0(a))), Zn.length && !Oe && zc();
}, Ev = function(a) {
  var c = parseFloat(a);
  return (c || c === 0) && (a + "").match(bS).length < 2 ? c : me(a) ? a.trim() : a;
}, Ov = function(a) {
  return a;
}, ol = function(a, c) {
  for (var f in c)
    f in a || (a[f] = c[f]);
  return a;
}, MS = function(a) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && a || r === "ease" || (c[r] = f[r]);
  };
}, za = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, Km = function _(a, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (a[f] = Kl(c[f]) ? _(a[f] || (a[f] = {}), c[f]) : c[f]);
  return a;
}, Ac = function(a, c) {
  var f = {}, r;
  for (r in a)
    r in c || (f[r] = a[r]);
  return f;
}, Ni = function(a) {
  var c = a.parent || Kt, f = a.keyframes ? MS(De(a.keyframes)) : ol;
  if (Xe(a.inherit))
    for (; c; )
      f(a, c.vars.defaults), c = c.parent || c._dp;
  return a;
}, DS = function(a, c) {
  for (var f = a.length, r = f === c.length; r && f-- && a[f] === c[f]; )
    ;
  return f < 0;
}, zv = function(a, c, f, r, s) {
  var h = a[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = a[f], a[f] = c), c._next ? c._next._prev = c : a[r] = c, c._prev = h, c.parent = c._dp = a, c;
}, Uc = function(a, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : a[f] === c && (a[f] = h), h ? h._prev = s : a[r] === c && (a[r] = s), c._next = c._prev = c.parent = null;
}, Jn = function(a, c) {
  a.parent && (!c || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, zu = function(a, c) {
  if (a && (!c || c._end > a._dur || c._start < 0))
    for (var f = a; f; )
      f._dirty = 1, f = f.parent;
  return a;
}, CS = function(a) {
  for (var c = a.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return a;
}, Bo = function(a, c, f, r) {
  return a._startAt && (Oe ? a._startAt.revert(Tc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(c, !0, r));
}, NS = function _(a) {
  return !a || a._ts && _(a.parent);
}, Jm = function(a) {
  return a._repeat ? Aa(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Aa = function(a, c) {
  var f = Math.floor(a = Zt(a / c));
  return a && f === a ? f - 1 : f;
}, Mc = function(a, c) {
  return (a - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, Hc = function(a) {
  return a._end = Zt(a._start + (a._tDur / Math.abs(a._ts || a._rts || Ht) || 0));
}, Bc = function(a, c) {
  var f = a._dp;
  return f && f.smoothChildTiming && a._ts && (a._start = Zt(f._time - (a._ts > 0 ? c / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - c) / -a._ts)), Hc(a), f._dirty || zu(f, a)), a;
}, Av = function(a, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < a._time && (c._dur || !c.add)) && (f = Mc(a.rawTime(), c), (!c._dur || ji(0, c.totalDuration(), f) - c._tTime > Ht) && c.render(f, !0)), zu(a, c)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (f = a; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    a._zTime = -Ht;
  }
}, Ql = function(a, c, f, r) {
  return c.parent && Jn(c), c._start = Zt((on(f) ? f : !f && Dc(c) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : f || a !== Kt ? bl(a, f, c) : a._time) + c._delay), c._end = Zt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), zv(a, c, "_first", "_last", a._sort ? "_start" : 0), Dc(c) || (a._recent = c), r || Av(a, c), a._ts < 0 && Bc(a, a._tTime), a;
}, Mv = function(a, c) {
  return (sl.ScrollTrigger || Wo("scrollTrigger", c)) && sl.ScrollTrigger.create(c, a);
}, Dv = function(a, c, f, r, s) {
  if (l0(a, c, s), !a._initted)
    return 1;
  if (!f && a._pt && !Oe && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && pv !== il.frame)
    return Zn.push(a), a._lazy = [s, r], 1;
}, xS = function _(a) {
  var c = a.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Dc = function(a) {
  var c = a.data;
  return c === "isFromStart" || c === "isStart";
}, RS = function(a, c, f, r) {
  var s = a.ratio, h = c < 0 || !c && (!a._start && xS(a) && !(!a._initted && Dc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Dc(a)) ? 0 : 1, d = a._rDelay, v = 0, g, y, S;
  if (d && a._repeat && (v = ji(0, a._tDur, c), y = Aa(v, d), a._yoyo && y & 1 && (h = 1 - h), y !== Aa(a._tTime, d) && (s = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== s || Oe || r || a._zTime === Ht || !c && a._zTime) {
    if (!a._initted && Dv(a, c, r, f, v))
      return;
    for (S = a._zTime, a._zTime = c || (f ? Ht : 0), f || (f = c && !S), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = v, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && Bo(a, c, f, !0), a._onUpdate && !f && fl(a, "onUpdate"), v && a._repeat && !f && a.parent && fl(a, "onRepeat"), (c >= a._tDur || c < 0) && a.ratio === h && (h && Jn(a, 1), !f && !Oe && (fl(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = c);
}, US = function(a, c, f) {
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
}, Ma = function(a, c, f, r) {
  var s = a._repeat, h = Zt(c) || 0, d = a._tTime / a._tDur;
  return d && !r && (a._time *= h / a._dur), a._dur = h, a._tDur = s ? s < 0 ? 1e10 : Zt(h * (s + 1) + a._rDelay * s) : h, d > 0 && !r && Bc(a, a._tTime = a._tDur * d), a.parent && Hc(a), f || zu(a.parent, a), a;
}, Fm = function(a) {
  return a instanceof Le ? zu(a) : Ma(a, a._dur);
}, HS = {
  _start: 0,
  endTime: Bi,
  totalDuration: Bi
}, bl = function _(a, c, f) {
  var r = a.labels, s = a._recent || HS, h = a.duration() >= El ? s.endTime(!1) : a._dur, d, v, g;
  return me(c) && (isNaN(c) || c in r) ? (v = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), v === "<" || v === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (v === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (v = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (v = v / 100 * (De(f) ? f[0] : f).totalDuration()), d > 1 ? _(a, c.substr(0, d - 1), f) + v : h + v)) : c == null ? h : +c;
}, xi = function(a, c, f) {
  var r = on(c[1]), s = (r ? 2 : 1) + (a < 2 ? 0 : 1), h = c[s], d, v;
  if (r && (h.duration = c[1]), h.parent = f, a) {
    for (d = h, v = f; v && !("immediateRender" in d); )
      d = v.vars.defaults || {}, v = Xe(v.vars.inherit) && v.parent;
    h.immediateRender = Xe(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new fe(c[0], h, c[s + 1]);
}, Wn = function(a, c) {
  return a || a === 0 ? c(a) : c;
}, ji = function(a, c, f) {
  return f < a ? a : f > c ? c : f;
}, Me = function(a, c) {
  return !me(a) || !(c = ES.exec(a)) ? "" : c[1];
}, BS = function(a, c, f) {
  return Wn(f, function(r) {
    return ji(a, c, r);
  });
}, Yo = [].slice, Cv = function(a, c) {
  return a && Kl(a) && "length" in a && (!c && !a.length || a.length - 1 in a && Kl(a[0])) && !a.nodeType && a !== Vl;
}, YS = function(a, c, f) {
  return f === void 0 && (f = []), a.forEach(function(r) {
    var s;
    return me(r) && !c || Cv(r, 1) ? (s = f).push.apply(s, Ol(r)) : f.push(r);
  }) || f;
}, Ol = function(a, c, f) {
  return Vt && !c && Vt.selector ? Vt.selector(a) : me(a) && !f && (Uo || !Da()) ? Yo.call((c || ko).querySelectorAll(a), 0) : De(a) ? YS(a, f) : Cv(a) ? Yo.call(a, 0) : a ? [a] : [];
}, qo = function(a) {
  return a = Ol(a)[0] || Hi("Invalid scope") || {}, function(c) {
    var f = a.current || a.nativeElement || a;
    return Ol(c, f.querySelectorAll ? f : f === a ? Hi("Invalid scope") || ko.createElement("div") : a);
  };
}, Nv = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, xv = function(a) {
  if ($t(a))
    return a;
  var c = Kl(a) ? a : {
    each: a
  }, f = Au(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, v = isNaN(r) || d, g = c.axis, y = r, S = r;
  return me(r) ? y = S = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && v && (y = r[0], S = r[1]), function(E, D, U) {
    var b = (U || c).length, x = h[b], L, w, X, V, G, k, q, j, Z;
    if (!x) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, El])[1], !Z) {
        for (q = -El; q < (q = U[Z++].getBoundingClientRect().left) && Z < b; )
          ;
        Z < b && Z--;
      }
      for (x = h[b] = [], L = v ? Math.min(Z, b) * y - 0.5 : r % Z, w = Z === El ? 0 : v ? b * S / Z - 0.5 : r / Z | 0, q = 0, j = El, k = 0; k < b; k++)
        X = k % Z - L, V = w - (k / Z | 0), x[k] = G = g ? Math.abs(g === "y" ? V : X) : dv(X * X + V * V), G > q && (q = G), G < j && (j = G);
      r === "random" && Nv(x), x.max = q - j, x.min = j, x.v = b = (parseFloat(c.amount) || parseFloat(c.each) * (Z > b ? b - 1 : g ? g === "y" ? b / Z : Z : Math.max(Z, b / Z)) || 0) * (r === "edges" ? -1 : 1), x.b = b < 0 ? s - b : s, x.u = Me(c.amount || c.each) || 0, f = f && b < 0 ? kS(f) : f;
    }
    return b = (x[E] - x.min) / x.max || 0, Zt(x.b + (f ? f(b) : b) * x.v) + x.u;
  };
}, wo = function(a) {
  var c = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(f) {
    var r = Zt(Math.round(parseFloat(f) / a) * a * c);
    return (r - r % 1) / c + (on(f) ? 0 : Me(f));
  };
}, Rv = function(a, c) {
  var f = De(a), r, s;
  return !f && Kl(a) && (r = f = a.radius || El, a.values ? (a = Ol(a.values), (s = !on(a[0])) && (r *= r)) : a = wo(a.increment)), Wn(c, f ? $t(a) ? function(h) {
    return s = a(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), v = parseFloat(s ? h.y : 0), g = El, y = 0, S = a.length, E, D; S--; )
      s ? (E = a[S].x - d, D = a[S].y - v, E = E * E + D * D) : E = Math.abs(a[S] - d), E < g && (g = E, y = S);
    return y = !r || g <= r ? a[y] : h, s || y === h || on(h) ? y : y + Me(h);
  } : wo(a));
}, Uv = function(a, c, f, r) {
  return Wn(De(a) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return De(a) ? a[~~(Math.random() * a.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((a - f / 2 + Math.random() * (c - a + f * 0.99)) / f) * f * r) / r;
  });
}, qS = function() {
  for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, wS = function(a, c) {
  return function(f) {
    return a(parseFloat(f)) + (c || Me(f));
  };
}, GS = function(a, c, f) {
  return Bv(a, c, 0, 1, f);
}, Hv = function(a, c, f) {
  return Wn(f, function(r) {
    return a[~~c(r)];
  });
}, LS = function _(a, c, f) {
  var r = c - a;
  return De(a) ? Hv(a, _(0, a.length), c) : Wn(f, function(s) {
    return (r + (s - a) % r) % r + a;
  });
}, XS = function _(a, c, f) {
  var r = c - a, s = r * 2;
  return De(a) ? Hv(a, _(0, a.length - 1), c) : Wn(f, function(h) {
    return h = (s + (h - a) % s) % s || 0, a + (h > r ? s - h : h);
  });
}, Yi = function(a) {
  return a.replace(pS, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(TS);
    return Uv(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Bv = function(a, c, f, r, s) {
  var h = c - a, d = r - f;
  return Wn(s, function(v) {
    return f + ((v - a) / h * d || 0);
  });
}, jS = function _(a, c, f, r) {
  var s = isNaN(a + c) ? 0 : function(D) {
    return (1 - D) * a + D * c;
  };
  if (!s) {
    var h = me(a), d = {}, v, g, y, S, E;
    if (f === !0 && (r = 1) && (f = null), h)
      a = {
        p: a
      }, c = {
        p: c
      };
    else if (De(a) && !De(c)) {
      for (y = [], S = a.length, E = S - 2, g = 1; g < S; g++)
        y.push(_(a[g - 1], a[g]));
      S--, s = function(U) {
        U *= S;
        var b = Math.min(E, ~~U);
        return y[b](U - b);
      }, f = c;
    } else r || (a = za(De(a) ? [] : {}, a));
    if (!y) {
      for (v in c)
        e0.call(d, a, v, "get", c[v]);
      s = function(U) {
        return a0(U, d) || (h ? a.p : a);
      };
    }
  }
  return Wn(f, s);
}, km = function(a, c, f) {
  var r = a.labels, s = El, h, d, v;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (v = h, s = d);
  return v;
}, fl = function(a, c, f) {
  var r = a.vars, s = r[c], h = Vt, d = a._ctx, v, g, y;
  if (s)
    return v = r[c + "Params"], g = r.callbackScope || a, f && Zn.length && zc(), d && (Vt = d), y = v ? s.apply(g, v) : s.call(g), Vt = h, y;
}, Di = function(a) {
  return Jn(a), a.scrollTrigger && a.scrollTrigger.kill(!!Oe), a.progress() < 1 && fl(a, "onInterrupt"), a;
}, Ta, Yv = [], qv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Fo() || a.headless) {
      var c = a.name, f = $t(a), r = c && !f && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Bi,
        render: a0,
        add: e0,
        kill: ap,
        modifier: up,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: u0,
        aliases: {},
        register: 0
      };
      if (Da(), a !== r) {
        if (al[c])
          return;
        ol(r, ol(Ac(a, s), h)), za(r.prototype, za(s, Ac(a, h))), al[r.prop = c] = r, a.targetTest && (bc.push(r), $o[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      Sv(c, r), a.register && a.register(Ze, r, Ve);
    } else
      Yv.push(a);
}, Yt = 255, Ci = {
  aqua: [0, Yt, Yt],
  lime: [0, Yt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Yt],
  navy: [0, 0, 128],
  white: [Yt, Yt, Yt],
  olive: [128, 128, 0],
  yellow: [Yt, Yt, 0],
  orange: [Yt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Yt, 0, 0],
  pink: [Yt, 192, 203],
  cyan: [0, Yt, Yt],
  transparent: [Yt, Yt, Yt, 0]
}, Oo = function(a, c, f) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? c + (f - c) * a * 6 : a < 0.5 ? f : a * 3 < 2 ? c + (f - c) * (2 / 3 - a) * 6 : c) * Yt + 0.5 | 0;
}, wv = function(a, c, f) {
  var r = a ? on(a) ? [a >> 16, a >> 8 & Yt, a & Yt] : 0 : Ci.black, s, h, d, v, g, y, S, E, D, U;
  if (!r) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Ci[a])
      r = Ci[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + s + s + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return r = parseInt(a.substr(1, 6), 16), [r >> 16, r >> 8 & Yt, r & Yt, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), r = [a >> 16, a >> 8 & Yt, a & Yt];
    } else if (a.substr(0, 3) === "hsl") {
      if (r = U = a.match(Qm), !c)
        v = +r[0] % 360 / 360, g = +r[1] / 100, y = +r[2] / 100, h = y <= 0.5 ? y * (g + 1) : y + g - y * g, s = y * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = Oo(v + 1 / 3, s, h), r[1] = Oo(v, s, h), r[2] = Oo(v - 1 / 3, s, h);
      else if (~a.indexOf("="))
        return r = a.match(mv), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = a.match(Qm) || Ci.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Yt, h = r[1] / Yt, d = r[2] / Yt, S = Math.max(s, h, d), E = Math.min(s, h, d), y = (S + E) / 2, S === E ? v = g = 0 : (D = S - E, g = y > 0.5 ? D / (2 - S - E) : D / (S + E), v = S === s ? (h - d) / D + (h < d ? 6 : 0) : S === h ? (d - s) / D + 2 : (s - h) / D + 4, v *= 60), r[0] = ~~(v + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(y * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, Gv = function(a) {
  var c = [], f = [], r = -1;
  return a.split(Kn).forEach(function(s) {
    var h = s.match(pa) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Wm = function(a, c, f) {
  var r = "", s = (a + r).match(Kn), h = c ? "hsla(" : "rgba(", d = 0, v, g, y, S;
  if (!s)
    return a;
  if (s = s.map(function(E) {
    return (E = wv(E, c, 1)) && h + (c ? E[0] + "," + E[1] + "%," + E[2] + "%," + E[3] : E.join(",")) + ")";
  }), f && (y = Gv(a), v = f.c, v.join(r) !== y.c.join(r)))
    for (g = a.replace(Kn, "1").split(pa), S = g.length - 1; d < S; d++)
      r += g[d] + (~v.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (y.length ? y : s.length ? s : f).shift());
  if (!g)
    for (g = a.split(Kn), S = g.length - 1; d < S; d++)
      r += g[d] + s[d];
  return r + g[S];
}, Kn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Ci)
    _ += "|" + a + "\\b";
  return new RegExp(_ + ")", "gi");
})(), VS = /hsl[a]?\(/, Lv = function(a) {
  var c = a.join(" "), f;
  if (Kn.lastIndex = 0, Kn.test(c))
    return f = VS.test(c), a[1] = Wm(a[1], f), a[0] = Wm(a[0], f, Gv(a[1])), !0;
}, qi, il = (function() {
  var _ = Date.now, a = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], v, g, y, S, E, D, U = function b(x) {
    var L = _() - r, w = x === !0, X, V, G, k;
    if ((L > a || L < 0) && (f += L - c), r += L, G = r - f, X = G - h, (X > 0 || w) && (k = ++S.frame, E = G - S.time * 1e3, S.time = G = G / 1e3, h += X + (X >= s ? 0 : s - X), V = 1), w || (v = g(b)), V)
      for (D = 0; D < d.length; D++)
        d[D](G, E, k, x);
  };
  return S = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(x) {
      return E / (1e3 / (x || 60));
    },
    wake: function() {
      yv && (!Uo && Fo() && (Vl = Uo = window, ko = Vl.document || {}, sl.gsap = Ze, (Vl.gsapVersions || (Vl.gsapVersions = [])).push(Ze.version), gv(Oc || Vl.GreenSockGlobals || !Vl.gsap && Vl || {}), Yv.forEach(qv)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, v && S.sleep(), g = y || function(x) {
        return setTimeout(x, h - S.time * 1e3 + 1 | 0);
      }, qi = 1, U(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(v), qi = 0, g = Bi;
    },
    lagSmoothing: function(x, L) {
      a = x || 1 / 0, c = Math.min(L || 33, a);
    },
    fps: function(x) {
      s = 1e3 / (x || 240), h = S.time * 1e3 + s;
    },
    add: function(x, L, w) {
      var X = L ? function(V, G, k, q) {
        x(V, G, k, q), S.remove(X);
      } : x;
      return S.remove(x), d[w ? "unshift" : "push"](X), Da(), X;
    },
    remove: function(x, L) {
      ~(L = d.indexOf(x)) && d.splice(L, 1) && D >= L && D--;
    },
    _listeners: d
  }, S;
})(), Da = function() {
  return !qi && il.wake();
}, bt = {}, QS = /^[\d.\-M][\d.\-,\s]/, ZS = /["']/g, KS = function(a) {
  for (var c = {}, f = a.substr(1, a.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, v, g; s < h; s++)
    v = f[s], d = s !== h - 1 ? v.lastIndexOf(",") : v.length, g = v.substr(0, d), c[r] = isNaN(g) ? g.replace(ZS, "").trim() : +g, r = v.substr(d + 1).trim();
  return c;
}, JS = function(a) {
  var c = a.indexOf("(") + 1, f = a.indexOf(")"), r = a.indexOf("(", c);
  return a.substring(c, ~r && r < f ? a.indexOf(")", f + 1) : f);
}, FS = function(a) {
  var c = (a + "").split("("), f = bt[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~a.indexOf("{") ? [KS(c[1])] : JS(a).split(",").map(Ev)) : bt._CE && QS.test(a) ? bt._CE("", a) : f;
}, kS = function(a) {
  return function(c) {
    return 1 - a(1 - c);
  };
}, Au = function(a, c) {
  return a && ($t(a) ? a : bt[a] || FS(a)) || c;
}, Du = function(a, c, f, r) {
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
  return je(a, function(d) {
    bt[d] = sl[d] = s, bt[h = d.toLowerCase()] = f;
    for (var v in s)
      bt[h + (v === "easeIn" ? ".in" : v === "easeOut" ? ".out" : ".inOut")] = bt[d + "." + v] = s[v];
  }), s;
}, Xv = function(a) {
  return function(c) {
    return c < 0.5 ? (1 - a(1 - c * 2)) / 2 : 0.5 + a((c - 0.5) * 2) / 2;
  };
}, zo = function _(a, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (a ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / Ro * (Math.asin(1 / r) || 0), d = function(y) {
    return y === 1 ? 1 : r * Math.pow(2, -10 * y) * SS((y - h) * s) + 1;
  }, v = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Xv(d);
  return s = Ro / s, v.config = function(g, y) {
    return _(a, g, y);
  }, v;
}, Ao = function _(a, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = a === "out" ? f : a === "in" ? function(s) {
    return 1 - f(1 - s);
  } : Xv(f);
  return r.config = function(s) {
    return _(a, s);
  }, r;
};
je("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, a) {
  var c = a < 5 ? a + 1 : a;
  Du(_ + ",Power" + (c - 1), a ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
bt.Linear.easeNone = bt.none = bt.Linear.easeIn;
Du("Elastic", zo("in"), zo("out"), zo());
(function(_, a) {
  var c = 1 / a, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / a, 2) + 0.75 : d < r ? _ * (d -= 2.25 / a) * d + 0.9375 : _ * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Du("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
Du("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Du("Circ", function(_) {
  return -(dv(1 - _ * _) - 1);
});
Du("Sine", function(_) {
  return _ === 1 ? 1 : -gS(_ * vS) + 1;
});
Du("Back", Ao("in"), Ao("out"), Ao());
bt.SteppedEase = bt.steps = sl.SteppedEase = {
  config: function(a, c) {
    a === void 0 && (a = 1);
    var f = 1 / a, r = a + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Ht;
    return function(d) {
      return ((r * ji(0, h, d) | 0) + s) * f;
    };
  }
};
Ui.ease = bt["quad.out"];
je("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Io += _ + "," + _ + "Params,";
});
var jv = function(a, c) {
  this.id = yS++, a._gsap = this, this.target = a, this.harness = c, this.get = c ? c.get : Tv, this.set = c ? c.getSetter : u0;
}, wi = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, Ma(this, +c.duration, 1, 1), this.data = c.data, Vt && (this._ctx = Vt, Vt.data.push(this)), qi || il.wake();
  }
  var a = _.prototype;
  return a.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, a.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, Ma(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(f, r) {
    if (Da(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Bc(this, f), !s._dp || s.parent || Av(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Ql(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Ht || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), bv(this, f, r)), this;
  }, a.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Jm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, a.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Jm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? Aa(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Ht ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? Mc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Ht ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(ji(-Math.abs(this._delay), d, s), r !== !1), Hc(this), CS(this);
  }, a.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Da(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Ht, h;
        if (s)
          for (this._tTime -= Ht, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Ht) {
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
      this._start = Zt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Ql(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(f) {
    return this._start + (Xe(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Mc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, a.revert = function(f) {
    f === void 0 && (f = zS);
    var r = Oe;
    return Oe = f, t0(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), Oe = r, this;
  }, a.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, a.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, Fm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, Fm(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, a.seek = function(f, r) {
    return this.totalTime(bl(this, f), Xe(r));
  }, a.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, Xe(r)), this._dur || (this._zTime = -Ht), this;
  }, a.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, a.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, a.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Ht : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Ht, this;
  }, a.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Ht);
  }, a.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, a.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = $t(f) ? f : Ov, v = function() {
        var y = r.then;
        r.then = null, s && s(), $t(d) && (d = d(r)) && (d.then || d === r) && (r.then = y), h(d), r.then = y;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? v() : r._prom = v;
    });
  }, a.kill = function() {
    Di(this);
  }, _;
})();
ol(wi.prototype, {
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
  _zTime: -Ht,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Le = /* @__PURE__ */ (function(_) {
  hv(a, _);
  function a(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = Xe(f.sortChildren), Kt && Ql(f.parent || Kt, rn(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && Mv(rn(s), f.scrollTrigger), s;
  }
  var c = a.prototype;
  return c.to = function(r, s, h) {
    return xi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return xi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return xi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, Ni(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new fe(r, s, bl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Ql(this, fe.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, v, g, y) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = y, h.parent = this, new fe(r, h, bl(this, v)), this;
  }, c.staggerFrom = function(r, s, h, d, v, g, y) {
    return h.runBackwards = 1, Ni(h).immediateRender = Xe(h.immediateRender), this.staggerTo(r, s, h, d, v, g, y);
  }, c.staggerFromTo = function(r, s, h, d, v, g, y, S) {
    return d.startAt = h, Ni(d).immediateRender = Xe(d.immediateRender), this.staggerTo(r, s, d, v, g, y, S);
  }, c.render = function(r, s, h) {
    var d = this._time, v = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = r <= 0 ? 0 : Zt(r), S = this._zTime < 0 != r < 0 && (this._initted || !g), E, D, U, b, x, L, w, X, V, G, k, q;
    if (this !== Kt && y > v && r >= 0 && (y = v), y !== this._tTime || h || S) {
      if (d !== this._time && g && (y += this._time - d, r += this._time - d), E = y, V = this._start, X = this._ts, L = !X, S && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (k = this._yoyo, x = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(x * 100 + r, s, h);
        if (E = Zt(y % x), y === v ? (b = this._repeat, E = g) : (G = Zt(y / x), b = ~~G, b && b === G && (E = g, b--), E > g && (E = g)), G = Aa(this._tTime, x), !d && this._tTime && G !== b && this._tTime - G * x - this._dur <= 0 && (G = b), k && b & 1 && (E = g - E, q = 1), b !== G && !this._lock) {
          var j = k && G & 1, Z = j === (k && b & 1);
          if (b < G && (j = !j), d = j ? 0 : y % g ? g : y, this._lock = 1, this.render(d || (q ? 0 : Zt(b * x)), s, !g)._lock = 0, this._tTime = y, !s && this.parent && fl(this, "onRepeat"), this.vars.repeatRefresh && !q && (this.invalidate()._lock = 1, G = b), d && d !== this._time || L !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, v = this._tDur, Z && (this._lock = 2, d = j ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !q && this.invalidate()), this._lock = 0, !this._ts && !L)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (w = US(this, Zt(d), Zt(E)), w && (y -= E - (E = w._start))), this._tTime = y, this._time = E, this._act = !!X, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && y && g && !s && !G && (fl(this, "onStart"), this._tTime !== y))
        return this;
      if (E >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || E >= D._start) && D._ts && w !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (E - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (E - D._start) * D._ts, s, h), E !== this._time || !this._ts && !L) {
              w = 0, U && (y += this._zTime = -Ht);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var et = r < 0 ? r : E; D; ) {
          if (U = D._prev, (D._act || et <= D._end) && D._ts && w !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (et - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (et - D._start) * D._ts, s, h || Oe && t0(D)), E !== this._time || !this._ts && !L) {
              w = 0, U && (y += this._zTime = et ? -Ht : Ht);
              break;
            }
          }
          D = U;
        }
      }
      if (w && !s && (this.pause(), w.render(E >= d ? 0 : -Ht)._zTime = E >= d ? 1 : -1, this._ts))
        return this._start = V, Hc(this), this.render(r, s, h);
      this._onUpdate && !s && fl(this, "onUpdate", !0), (y === v && this._tTime >= this.totalDuration() || !y && d) && (V === this._start || Math.abs(X) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (y === v && this._ts > 0 || !y && this._ts < 0) && Jn(this, 1), !s && !(r < 0 && !d) && (y || d || !v) && (fl(this, y === v && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < v && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (on(s) || (s = bl(this, s, r)), !(r instanceof wi)) {
      if (De(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (me(r))
        return this.addLabel(r, s);
      if ($t(r))
        r = fe.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Ql(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -El);
    for (var v = [], g = this._first; g; )
      g._start >= d && (g instanceof fe ? s && v.push(g) : (h && v.push(g), r && v.push.apply(v, g.getChildren(!0, s, h)))), g = g._next;
    return v;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return me(r) ? this.removeLabel(r) : $t(r) ? this.killTweensOf(r) : (r.parent === this && Uc(this, r), r === this._recent && (this._recent = this._last), zu(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Zt(il.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = bl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = fe.delayedCall(0, s || Bi, h);
    return d.data = "isPause", this._hasPause = 1, Ql(this, d, bl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = bl(this, r); s; )
      s._start === r && s.data === "isPause" && Jn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), v = d.length; v--; )
      jn !== d[v] && d[v].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = Ol(r), v = this._first, g = on(s), y; v; )
      v instanceof fe ? AS(v._targets, d) && (g ? (!jn || v._initted && v._ts) && v.globalTime(0) <= s && v.globalTime(v.totalDuration()) > s : !s || v.isActive()) && h.push(v) : (y = v.getTweensOf(d, s)).length && h.push.apply(h, y), v = v._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = bl(h, r), v = s, g = v.startAt, y = v.onStart, S = v.onStartParams, E = v.immediateRender, D, U = fe.to(h, ol({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Ht,
      onStart: function() {
        if (h.pause(), !D) {
          var x = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== x && Ma(U, x, 0, 1).render(U._time, !0, !0), D = 1;
        }
        y && y.apply(U, S || []);
      }
    }, s));
    return E ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, ol({
      startAt: {
        time: bl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), km(this, bl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), km(this, bl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Ht);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, v = this.labels, g;
    for (r = Zt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in v)
        v[g] >= h && (v[g] += r);
    return zu(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), zu(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, v = El, g, y, S;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (S = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), y = d._start, y > v && h._sort && d._ts && !h._lock ? (h._lock = 1, Ql(h, d, y - d._delay, 1)._lock = 0) : v = y, y < 0 && d._ts && (s -= y, (!S && !h._dp || S && S.smoothChildTiming) && (h._start += Zt(y / h._ts), h._time -= y, h._tTime -= y), h.shiftChildren(-y, !1, -1 / 0), v = 0), d._end > s && d._ts && (s = d._end), d = g;
      Ma(h, h === Kt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(r) {
    if (Kt._ts && (bv(Kt, Mc(r, Kt)), pv = il.frame), il.frame >= Zm) {
      Zm += rl.autoSleep || 120;
      var s = Kt._first;
      if ((!s || !s._ts) && rl.autoSleep && il._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || il.sleep();
      }
    }
  }, a;
})(wi);
ol(Le.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var WS = function(a, c, f, r, s, h, d) {
  var v = new Ve(this._pt, a, c, 0, 1, Jv, null, s), g = 0, y = 0, S, E, D, U, b, x, L, w;
  for (v.b = f, v.e = r, f += "", r += "", (L = ~r.indexOf("random(")) && (r = Yi(r)), h && (w = [f, r], h(w, a, c), f = w[0], r = w[1]), E = f.match(bo) || []; S = bo.exec(r); )
    U = S[0], b = r.substring(g, S.index), D ? D = (D + 1) % 5 : b.substr(-5) === "rgba(" && (D = 1), U !== E[y++] && (x = parseFloat(E[y - 1]) || 0, v._pt = {
      _next: v._pt,
      p: b || y === 1 ? b : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: x,
      c: U.charAt(1) === "=" ? ba(x, U) - x : parseFloat(U) - x,
      m: D && D < 4 ? Math.round : 0
    }, g = bo.lastIndex);
  return v.c = g < r.length ? r.substring(g, r.length) : "", v.fp = d, (vv.test(r) || L) && (v.e = 0), this._pt = v, v;
}, e0 = function(a, c, f, r, s, h, d, v, g, y) {
  $t(r) && (r = r(s || 0, a, h));
  var S = a[c], E = f !== "get" ? f : $t(S) ? g ? a[c.indexOf("set") || !$t(a["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : a[c]() : S, D = $t(S) ? g ? ep : Zv : n0, U;
  if (me(r) && (~r.indexOf("random(") && (r = Yi(r)), r.charAt(1) === "=" && (U = ba(E, r) + (Me(E) || 0), (U || U === 0) && (r = U))), !y || E !== r || Go)
    return !isNaN(E * r) && r !== "" ? (U = new Ve(this._pt, a, c, +E || 0, r - (E || 0), typeof S == "boolean" ? np : Kv, 0, D), g && (U.fp = g), d && U.modifier(d, this, a), this._pt = U) : (!S && !(c in a) && Wo(c, r), WS.call(this, a, c, E, r, D, v || rl.stringFilter, g));
}, $S = function(a, c, f, r, s) {
  if ($t(a) && (a = Ri(a, s, c, f, r)), !Kl(a) || a.style && a.nodeType || De(a) || _v(a))
    return me(a) ? Ri(a, s, c, f, r) : a;
  var h = {}, d;
  for (d in a)
    h[d] = Ri(a[d], s, c, f, r);
  return h;
}, Vv = function(a, c, f, r, s, h) {
  var d, v, g, y;
  if (al[a] && (d = new al[a]()).init(s, d.rawVars ? c[a] : $S(c[a], r, s, h, f), f, r, h) !== !1 && (f._pt = v = new Ve(f._pt, s, a, 0, 1, d.render, d, 0, d.priority), f !== Ta))
    for (g = f._ptLookup[f._targets.indexOf(s)], y = d._props.length; y--; )
      g[d._props[y]] = v;
  return d;
}, jn, Go, l0 = function _(a, c, f) {
  var r = a.vars, s = r.ease, h = r.startAt, d = r.immediateRender, v = r.lazy, g = r.onUpdate, y = r.runBackwards, S = r.yoyoEase, E = r.keyframes, D = r.autoRevert, U = a._dur, b = a._startAt, x = a._targets, L = a.parent, w = L && L.data === "nested" ? L.vars.targets : x, X = a._overwrite === "auto" && !Ko, V = a.timeline, G = r.easeReverse || S, k, q, j, Z, et, _t, ht, St, Ot, ot, Q, F, I;
  if (V && (!E || !s) && (s = "none"), a._ease = Au(s, Ui.ease), a._rEase = G && (Au(G) || a._ease), a._from = !V && !!r.runBackwards, a._from && (a.ratio = 1), !V || E && !r.stagger) {
    if (St = x[0] ? Ou(x[0]).harness : 0, F = St && r[St.prop], k = Ac(r, $o), b && (b._zTime < 0 && b.progress(1), c < 0 && y && d && !D ? b.render(-1, !0) : b.revert(y && U ? Tc : OS), b._lazy = 0), h) {
      if (Jn(a._startAt = fe.set(x, ol({
        data: "isStart",
        overwrite: !1,
        parent: L,
        immediateRender: !0,
        lazy: !b && Xe(v),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return fl(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Oe || !d && !D) && a._startAt.revert(Tc), d && U && c <= 0 && f <= 0) {
        c && (a._zTime = c);
        return;
      }
    } else if (y && U && !b) {
      if (c && (d = !1), j = ol({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !b && Xe(v),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: L
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, k), F && (j[St.prop] = F), Jn(a._startAt = fe.set(x, j)), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Oe ? a._startAt.revert(Tc) : a._startAt.render(-1, !0)), a._zTime = c, !d)
        _(a._startAt, Ht, Ht);
      else if (!c)
        return;
    }
    for (a._pt = a._ptCache = 0, v = U && Xe(v) || v && !U, q = 0; q < x.length; q++) {
      if (et = x[q], ht = et._gsap || Po(x)[q]._gsap, a._ptLookup[q] = ot = {}, Ho[ht.id] && Zn.length && zc(), Q = w === x ? q : w.indexOf(et), St && (Ot = new St()).init(et, F || k, a, Q, w) !== !1 && (a._pt = Z = new Ve(a._pt, et, Ot.name, 0, 1, Ot.render, Ot, 0, Ot.priority), Ot._props.forEach(function(mt) {
        ot[mt] = Z;
      }), Ot.priority && (_t = 1)), !St || F)
        for (j in k)
          al[j] && (Ot = Vv(j, k, a, Q, et, w)) ? Ot.priority && (_t = 1) : ot[j] = Z = e0.call(a, et, j, "get", k[j], Q, w, 0, r.stringFilter);
      a._op && a._op[q] && a.kill(et, a._op[q]), X && a._pt && (jn = a, Kt.killTweensOf(et, ot, a.globalTime(c)), I = !a.parent, jn = 0), a._pt && v && (Ho[ht.id] = 1);
    }
    _t && Fv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !I, E && c <= 0 && V.render(El, !0, !0);
}, IS = function(a, c, f, r, s, h, d, v) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[c], y, S, E, D;
  if (!g)
    for (g = a._ptCache[c] = [], E = a._ptLookup, D = a._targets.length; D--; ) {
      if (y = E[D][c], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== c && y.fp !== c; )
          y = y._next;
      if (!y)
        return Go = 1, a.vars[c] = "+=0", l0(a, d), Go = 0, v ? Hi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (D = g.length; D--; )
    S = g[D], y = S._pt || S, y.s = (r || r === 0) && !s ? r : y.s + (r || 0) + h * y.c, y.c = f - y.s, S.e && (S.e = ee(f) + Me(S.e)), S.b && (S.b = y.s + Me(S.b));
}, PS = function(a, c) {
  var f = a[0] ? Ou(a[0]).harness : 0, r = f && f.aliases, s, h, d, v;
  if (!r)
    return c;
  s = za({}, c);
  for (h in r)
    if (h in s)
      for (v = r[h].split(","), d = v.length; d--; )
        s[v[d]] = s[h];
  return s;
}, tp = function(a, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (De(c))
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
}, Ri = function(a, c, f, r, s) {
  return $t(a) ? a.call(c, f, r, s) : me(a) && ~a.indexOf("random(") ? Yi(a) : a;
}, Cc = Io + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Qv = {};
je(Cc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Qv[_] = 1;
});
Cc = Cc.split(",");
var fe = /* @__PURE__ */ (function(_) {
  hv(a, _);
  function a(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : Ni(r)) || this;
    var v = d.vars, g = v.duration, y = v.delay, S = v.immediateRender, E = v.stagger, D = v.overwrite, U = v.keyframes, b = v.defaults, x = v.scrollTrigger, L = r.parent || Kt, w = (De(f) || _v(f) ? on(f[0]) : "length" in r) ? [f] : Ol(f), X, V, G, k, q, j, Z, et;
    if (d._targets = w.length ? Po(w) : Hi("GSAP target " + f + " not found. https://gsap.com", !rl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || E || yc(g) || yc(y)) {
      r = d.vars;
      var _t = r.easeReverse || r.yoyoEase;
      if (X = d.timeline = new Le({
        data: "nested",
        defaults: b || {},
        targets: L && L.data === "nested" ? L.vars.targets : w
      }), X.kill(), X.parent = X._dp = rn(d), X._start = 0, E || yc(g) || yc(y)) {
        if (k = w.length, Z = E && xv(E), Kl(E))
          for (q in E)
            ~Cc.indexOf(q) && (et || (et = {}), et[q] = E[q]);
        for (V = 0; V < k; V++)
          G = Ac(r, Qv), G.stagger = 0, _t && (G.easeReverse = _t), et && za(G, et), j = w[V], G.duration = +Ri(g, rn(d), V, j, w), G.delay = (+Ri(y, rn(d), V, j, w) || 0) - d._delay, !E && k === 1 && G.delay && (d._delay = y = G.delay, d._start += y, G.delay = 0), X.to(j, G, Z ? Z(V, j, w) : 0), X._ease = bt.none;
        X.duration() ? g = y = 0 : d.timeline = 0;
      } else if (U) {
        Ni(ol(X.vars.defaults, {
          ease: "none"
        })), X._ease = Au(U.ease || r.ease || "none");
        var ht = 0, St, Ot, ot;
        if (De(U))
          U.forEach(function(Q) {
            return X.to(w, Q, ">");
          }), X.duration();
        else {
          G = {};
          for (q in U)
            q === "ease" || q === "easeEach" || tp(q, U[q], G, U.easeEach);
          for (q in G)
            for (St = G[q].sort(function(Q, F) {
              return Q.t - F.t;
            }), ht = 0, V = 0; V < St.length; V++)
              Ot = St[V], ot = {
                ease: Ot.e,
                duration: (Ot.t - (V ? St[V - 1].t : 0)) / 100 * g
              }, ot[q] = Ot.v, X.to(w, ot, ht), ht += ot.duration;
          X.duration() < g && X.to({}, {
            duration: g - X.duration()
          });
        }
      }
      g || d.duration(g = X.duration());
    } else
      d.timeline = 0;
    return D === !0 && !Ko && (jn = rn(d), Kt.killTweensOf(w), jn = 0), Ql(L, rn(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (S || !g && !U && d._start === Zt(L._time) && Xe(S) && NS(rn(d)) && L.data !== "nested") && (d._tTime = -Ht, d.render(Math.max(0, -y) || 0)), x && Mv(rn(d), x), d;
  }
  var c = a.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, v = this._tDur, g = this._dur, y = r < 0, S = r > v - Ht && !y ? v : r < Ht ? 0 : r, E, D, U, b, x, L, w, X;
    if (!g)
      RS(this, r, s, h);
    else if (S !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (E = S, X = this.timeline, this._repeat) {
        if (b = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(b * 100 + r, s, h);
        if (E = Zt(S % b), S === v ? (U = this._repeat, E = g) : (x = Zt(S / b), U = ~~x, U && U === x ? (E = g, U--) : E > g && (E = g)), L = this._yoyo && U & 1, L && (E = g - E), x = Aa(this._tTime, b), E === d && !h && this._initted && U === x)
          return this._tTime = S, this;
        U !== x && this.vars.repeatRefresh && !L && !this._lock && E !== b && this._initted && (this._lock = h = 1, this.render(Zt(b * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Dv(this, y ? r : E, h, s, S))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== x))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var V = E < d;
        if (V !== this._inv) {
          var G = V ? d : g - d;
          this._inv = V, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = G ? (V ? -1 : 1) / G : 0, this._invScale = V ? -this.ratio : 1 - this.ratio, this._invEase = V ? this._rEase : this._ease;
        }
        this.ratio = w = this._invRatio + this._invScale * this._invEase((E - this._invTime) * this._invRecip);
      } else
        this.ratio = w = this._ease(E / g);
      if (this._from && (this.ratio = w = 1 - w), this._tTime = S, this._time = E, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && S && !s && !x && (fl(this, "onStart"), this._tTime !== S))
        return this;
      for (D = this._pt; D; )
        D.r(w, D.d), D = D._next;
      X && X.render(r < 0 ? r : X._dur * X._ease(E / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (y && Bo(this, r, s, h), fl(this, "onUpdate")), this._repeat && U !== x && this.vars.onRepeat && !s && this.parent && fl(this, "onRepeat"), (S === this._tDur || !S) && this._tTime === S && (y && !this._onUpdate && Bo(this, r, !0, !0), (r || !g) && (S === this._tDur && this._ts > 0 || !S && this._ts < 0) && Jn(this, 1), !s && !(y && !d) && (S || d || L) && (fl(this, S === v ? "onComplete" : "onReverseComplete", !0), this._prom && !(S < v && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, v) {
    qi || il.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || l0(this, g), y = this._ease(g / this._dur), IS(this, r, s, h, d, y, g, v) ? this.resetTo(r, s, h, d, 1) : (Bc(this, 0), this.parent || zv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Di(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Oe), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, jn && jn.vars.overwrite !== !0)._first || Di(this), this.parent && h !== this.timeline.totalDuration() && Ma(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, v = r ? Ol(r) : d, g = this._ptLookup, y = this._pt, S, E, D, U, b, x, L;
    if ((!s || s === "all") && DS(d, v))
      return s === "all" && (this._pt = 0), Di(this);
    for (S = this._op = this._op || [], s !== "all" && (me(s) && (b = {}, je(s, function(w) {
      return b[w] = 1;
    }), s = b), s = PS(d, s)), L = d.length; L--; )
      if (~v.indexOf(d[L])) {
        E = g[L], s === "all" ? (S[L] = s, U = E, D = {}) : (D = S[L] = S[L] || {}, U = s);
        for (b in U)
          x = E && E[b], x && ((!("kill" in x.d) || x.d.kill(b) === !0) && Uc(this, x, "_pt"), delete E[b]), D !== "all" && (D[b] = 1);
      }
    return this._initted && !this._pt && y && Di(this), this;
  }, a.to = function(r, s) {
    return new a(r, s, arguments[2]);
  }, a.from = function(r, s) {
    return xi(1, arguments);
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
    return xi(2, arguments);
  }, a.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new a(r, s);
  }, a.killTweensOf = function(r, s, h) {
    return Kt.killTweensOf(r, s, h);
  }, a;
})(wi);
ol(fe.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
je("staggerTo,staggerFrom,staggerFromTo", function(_) {
  fe[_] = function() {
    var a = new Le(), c = Yo.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), a[_].apply(a, c);
  };
});
var n0 = function(a, c, f) {
  return a[c] = f;
}, Zv = function(a, c, f) {
  return a[c](f);
}, ep = function(a, c, f, r) {
  return a[c](r.fp, f);
}, lp = function(a, c, f) {
  return a.setAttribute(c, f);
}, u0 = function(a, c) {
  return $t(a[c]) ? Zv : Jo(a[c]) && a.setAttribute ? lp : n0;
}, Kv = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e6) / 1e6, c);
}, np = function(a, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * a), c);
}, Jv = function(a, c) {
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
}, a0 = function(a, c) {
  for (var f = c._pt; f; )
    f.r(a, f.d), f = f._next;
}, up = function(a, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(a, c, f), s = h;
}, ap = function(a) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === a && !c.op || c.op === a ? Uc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, ip = function(a, c, f, r) {
  r.mSet(a, c, r.m.call(r.tween, f, r.mt), r);
}, Fv = function(a) {
  for (var c = a._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  a._pt = s;
}, Ve = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, v, g, y) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Kv, this.d = v || this, this.set = g || n0, this.pr = y || 0, this._next = c, c && (c._prev = this);
  }
  var a = _.prototype;
  return a.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = ip, this.m = f, this.mt = s, this.tween = r;
  }, _;
})();
je(Io + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return $o[_] = 1;
});
sl.TweenMax = sl.TweenLite = fe;
sl.TimelineLite = sl.TimelineMax = Le;
Kt = new Le({
  sortChildren: !1,
  defaults: Ui,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
rl.stringFilter = Lv;
var Mu = [], Ec = {}, fp = [], $m = 0, cp = 0, Mo = function(a) {
  return (Ec[a] || fp).map(function(c) {
    return c();
  });
}, Gi = function() {
  var a = Date.now(), c = [];
  a - $m > 2 && (Mo("matchMediaInit"), Mu.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, v, g;
    for (d in r)
      h = Vl.matchMedia(r[d]).matches, h && (v = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), v && c.push(f));
  }), Mo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), $m = a, Mo("matchMedia"));
}, kv = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && qo(f), this.data = [], this._r = [], this.isReverted = !1, this.id = cp++, c && this.add(c);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    $t(f) && (s = r, r = f, f = $t);
    var h = this, d = function() {
      var g = Vt, y = h.selector, S;
      return g && g !== h && g.data.push(h), s && (h.selector = qo(s)), Vt = h, S = r.apply(h, arguments), $t(S) && h._r.push(S), Vt = g, h.selector = y, h.isReverted = !1, S;
    };
    return h.last = d, f === $t ? d(h, function(v) {
      return h.add(null, v);
    }) : f ? h[f] = d : d;
  }, a.ignore = function(f) {
    var r = Vt;
    Vt = null, f(this), Vt = r;
  }, a.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof fe && !(r.parent && r.parent.data === "nested") && f.push(r);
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
        g = s.data[v], g instanceof Le ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof fe) && g.revert && g.revert(f);
      s._r.forEach(function(y) {
        return y(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = Mu.length; h--; )
        Mu[h].id === this.id && Mu.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Gi) : d.removeEventListener("change", Gi);
      }), this._mqs = null;
    }
  }, a.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), rp = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, Vt && Vt.data.push(this);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    Kl(f) || (f = {
      matches: f
    });
    var h = new kv(0, s || this.scope), d = h.conditions = {}, v, g, y;
    Vt && !h.selector && (h.selector = Vt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? y = 1 : (v = Vl.matchMedia(f[g]), v && (Mu.indexOf(h) < 0 && Mu.push(h), (d[g] = v.matches) && (y = 1), v.addListener ? v.addListener(Gi) : v.addEventListener("change", Gi), (h._mqs || (h._mqs = [])).push(v)));
    return y && r(h, function(S) {
      return h.add(null, S);
    }), this;
  }, a.revert = function(f) {
    this.kill(f || {});
  }, a.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, _;
})(), Nc = {
  registerPlugin: function() {
    for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return qv(r);
    });
  },
  timeline: function(a) {
    return new Le(a);
  },
  getTweensOf: function(a, c) {
    return Kt.getTweensOf(a, c);
  },
  getProperty: function(a, c, f, r) {
    me(a) && (a = Ol(a)[0]);
    var s = Ou(a || {}).get, h = f ? Ov : Ev;
    return f === "native" && (f = ""), a && (c ? h((al[c] && al[c].get || s)(a, c, f, r)) : function(d, v, g) {
      return h((al[d] && al[d].get || s)(a, d, v, g));
    });
  },
  quickSetter: function(a, c, f) {
    if (a = Ol(a), a.length > 1) {
      var r = a.map(function(y) {
        return Ze.quickSetter(y, c, f);
      }), s = r.length;
      return function(y) {
        for (var S = s; S--; )
          r[S](y);
      };
    }
    a = a[0] || {};
    var h = al[c], d = Ou(a), v = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(y) {
      var S = new h();
      Ta._pt = 0, S.init(a, f ? y + f : y, Ta, 0, [a]), S.render(1, S), Ta._pt && a0(1, Ta);
    } : d.set(a, v);
    return h ? g : function(y) {
      return g(a, v, f ? y + f : y, d, 1);
    };
  },
  quickTo: function(a, c, f) {
    var r, s = Ze.to(a, ol((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(v, g, y) {
      return s.resetTo(c, v, g, y);
    };
    return h.tween = s, h;
  },
  isTweening: function(a) {
    return Kt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = Au(a.ease, Ui.ease)), Km(Ui, a || {});
  },
  config: function(a) {
    return Km(rl, a || {});
  },
  registerEffect: function(a) {
    var c = a.name, f = a.effect, r = a.plugins, s = a.defaults, h = a.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !al[d] && !sl[d] && Hi(c + " effect requires " + d + " plugin.");
    }), Eo[c] = function(d, v, g) {
      return f(Ol(d), ol(v || {}, s), g);
    }, h && (Le.prototype[c] = function(d, v, g) {
      return this.add(Eo[c](d, Kl(v) ? v : (g = v) && {}, this), g);
    });
  },
  registerEase: function(a, c) {
    bt[a] = Au(c);
  },
  parseEase: function(a, c) {
    return arguments.length ? Au(a, c) : bt;
  },
  getById: function(a) {
    return Kt.getById(a);
  },
  exportRoot: function(a, c) {
    a === void 0 && (a = {});
    var f = new Le(a), r, s;
    for (f.smoothChildTiming = Xe(a.smoothChildTiming), Kt.remove(f), f._dp = 0, f._time = f._tTime = Kt._time, r = Kt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof fe && r.vars.onComplete === r._targets[0])) && Ql(f, r, r._start - r._delay), r = s;
    return Ql(Kt, f, 0), f;
  },
  context: function(a, c) {
    return a ? new kv(a, c) : Vt;
  },
  matchMedia: function(a) {
    return new rp(a);
  },
  matchMediaRefresh: function() {
    return Mu.forEach(function(a) {
      var c = a.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && a.revert();
    }) || Gi();
  },
  addEventListener: function(a, c) {
    var f = Ec[a] || (Ec[a] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(a, c) {
    var f = Ec[a], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: LS,
    wrapYoyo: XS,
    distribute: xv,
    random: Uv,
    snap: Rv,
    normalize: GS,
    getUnit: Me,
    clamp: BS,
    splitColor: wv,
    toArray: Ol,
    selector: qo,
    mapRange: Bv,
    pipe: qS,
    unitize: wS,
    interpolate: jS,
    shuffle: Nv
  },
  install: gv,
  effects: Eo,
  ticker: il,
  updateRoot: Le.updateRoot,
  plugins: al,
  globalTimeline: Kt,
  core: {
    PropTween: Ve,
    globals: Sv,
    Tween: fe,
    Timeline: Le,
    Animation: wi,
    getCache: Ou,
    _removeLinkedListItem: Uc,
    reverting: function() {
      return Oe;
    },
    context: function(a) {
      return a && Vt && (Vt.data.push(a), a._ctx = Vt), Vt;
    },
    suppressOverwrites: function(a) {
      return Ko = a;
    }
  }
};
je("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return Nc[_] = fe[_];
});
il.add(Le.updateRoot);
Ta = Nc.to({}, {
  duration: 0
});
var sp = function(a, c) {
  for (var f = a._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, op = function(a, c) {
  var f = a._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = a._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = sp(h, r)), h && h.modifier && h.modifier(c[r], a, f[s], r));
}, Do = function(a, c) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var v, g;
        if (me(s) && (v = {}, je(s, function(y) {
          return v[y] = 1;
        }), s = v), c) {
          v = {};
          for (g in s)
            v[g] = c(s[g]);
          s = v;
        }
        op(d, s);
      };
    }
  };
}, Ze = Nc.registerPlugin({
  name: "attr",
  init: function(a, c, f, r, s) {
    var h, d, v;
    this.tween = f;
    for (h in c)
      v = a.getAttribute(h) || "", d = this.add(a, "setAttribute", (v || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = v, this._props.push(h);
  },
  render: function(a, c) {
    for (var f = c._pt; f; )
      Oe ? f.set(f.t, f.p, f.b, f) : f.r(a, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, c) {
    for (var f = c.length; f--; )
      this.add(a, f, a[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, Do("roundProps", wo), Do("modifiers"), Do("snap", Rv)) || Nc;
fe.version = Le.version = Ze.version = "3.15.1";
yv = 1;
Fo() && Da();
bt.Power0;
bt.Power1;
bt.Power2;
bt.Power3;
bt.Power4;
bt.Linear;
bt.Quad;
bt.Cubic;
bt.Quart;
bt.Quint;
bt.Strong;
bt.Elastic;
bt.Back;
bt.SteppedEase;
bt.Bounce;
bt.Sine;
bt.Expo;
bt.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Im, Vn, Ea, i0, Eu, Pm, f0, hp = function() {
  return typeof window < "u";
}, hn = {}, bu = 180 / Math.PI, Oa = Math.PI / 180, Sa = Math.atan2, tv = 1e8, c0 = /([A-Z])/g, dp = /(left|right|width|margin|padding|x)/i, _p = /[\s,\(]\S/, Zl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Lo = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, mp = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, vp = function(a, c) {
  return c.set(c.t, c.p, a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, yp = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, gp = function(a, c) {
  var f = c.s + c.c * a;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, Wv = function(a, c) {
  return c.set(c.t, c.p, a ? c.e : c.b, c);
}, $v = function(a, c) {
  return c.set(c.t, c.p, a !== 1 ? c.b : c.e, c);
}, Sp = function(a, c, f) {
  return a.style[c] = f;
}, pp = function(a, c, f) {
  return a.style.setProperty(c, f);
}, Tp = function(a, c, f) {
  return a._gsap[c] = f;
}, bp = function(a, c, f) {
  return a._gsap.scaleX = a._gsap.scaleY = f;
}, Ep = function(a, c, f, r, s) {
  var h = a._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, Op = function(a, c, f, r, s) {
  var h = a._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Jt = "transform", Qe = Jt + "Origin", zp = function _(a, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (a in hn && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = Zl[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return f.tfm[d] = sn(r, d);
      }) : this.tfm[a] = h.x ? h[a] : sn(r, a), a === Qe && (this.tfm.zOrigin = h.zOrigin);
    else
      return Zl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf(Jt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Qe, c, "")), a = Jt;
  }
  (s || c) && this.props.push(a, c, s[a]);
}, Iv = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, Ap = function() {
  var a = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? c[a[s]](a[s + 2]) : c[a[s]] = a[s + 2] : a[s + 2] ? f[a[s]] = a[s + 2] : f.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(c0, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = f0(), (!s || !s.isStart) && !f[Jt] && (Iv(f), r.zOrigin && f[Qe] && (f[Qe] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Pv = function(a, c) {
  var f = {
    target: a,
    props: [],
    revert: Ap,
    save: zp
  };
  return a._gsap || Ze.core.getCache(a), c && a.style && a.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, t1, Xo = function(a, c) {
  var f = Vn.createElementNS ? Vn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Vn.createElement(a);
  return f && f.style ? f : Vn.createElement(a);
}, cl = function _(a, c, f) {
  var r = getComputedStyle(a);
  return r[c] || r.getPropertyValue(c.replace(c0, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(a, Ca(c) || c, 1) || "";
}, ev = "O,Moz,ms,Ms,Webkit".split(","), Ca = function(a, c, f) {
  var r = c || Eu, s = r.style, h = 5;
  if (a in s && !f)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(ev[h] + a in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? ev[h] : "") + a;
}, jo = function() {
  hp() && window.document && (Im = window, Vn = Im.document, Ea = Vn.documentElement, Eu = Xo("div") || {
    style: {}
  }, Xo("div"), Jt = Ca(Jt), Qe = Jt + "Origin", Eu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", t1 = !!Ca("perspective"), f0 = Ze.core.reverting, i0 = 1);
}, lv = function(a) {
  var c = a.ownerSVGElement, f = Xo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = a.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), Ea.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), Ea.removeChild(f), s;
}, nv = function(a, c) {
  for (var f = c.length; f--; )
    if (a.hasAttribute(c[f]))
      return a.getAttribute(c[f]);
}, e1 = function(a) {
  var c, f;
  try {
    c = a.getBBox();
  } catch {
    c = lv(a), f = 1;
  }
  return c && (c.width || c.height) || f || (c = lv(a)), c && !c.width && !c.x && !c.y ? {
    x: +nv(a, ["x", "cx", "x1"]) || 0,
    y: +nv(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, l1 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && e1(a));
}, Fn = function(a, c) {
  if (c) {
    var f = a.style, r;
    c in hn && c !== Qe && (c = Jt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(c0, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, Qn = function(a, c, f, r, s, h) {
  var d = new Ve(a._pt, c, f, 0, 1, h ? $v : Wv);
  return a._pt = d, d.b = r, d.e = s, a._props.push(f), d;
}, uv = {
  deg: 1,
  rad: 1,
  turn: 1
}, Mp = {
  grid: 1,
  flex: 1
}, kn = function _(a, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = Eu.style, v = dp.test(c), g = a.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (v ? "Width" : "Height"), S = 100, E = r === "px", D = r === "%", U, b, x, L;
  if (r === h || !s || uv[r] || uv[h])
    return s;
  if (h !== "px" && !E && (s = _(a, c, f, "px")), L = a.getCTM && l1(a), (D || h === "%") && (hn[c] || ~c.indexOf("adius")))
    return U = L ? a.getBBox()[v ? "width" : "height"] : a[y], ee(D ? s / U * S : s / 100 * U);
  if (d[v ? "width" : "height"] = S + (E ? h : r), b = r !== "rem" && ~c.indexOf("adius") || r === "em" && a.appendChild && !g ? a : a.parentNode, L && (b = (a.ownerSVGElement || {}).parentNode), (!b || b === Vn || !b.appendChild) && (b = Vn.body), x = b._gsap, x && D && x.width && v && x.time === il.time && !x.uncache)
    return ee(s / x.width * S);
  if (D && (c === "height" || c === "width")) {
    var w = a.style[c];
    a.style[c] = S + r, U = a[y], w ? a.style[c] = w : Fn(a, c);
  } else
    (D || h === "%") && !Mp[cl(b, "display")] && (d.position = cl(a, "position")), b === a && (d.position = "static"), b.appendChild(Eu), U = Eu[y], b.removeChild(Eu), d.position = "absolute";
  return v && D && (x = Ou(b), x.time = il.time, x.width = b[y]), ee(E ? U * s / S : U && s ? S / U * s : 0);
}, sn = function(a, c, f, r) {
  var s;
  return i0 || jo(), c in Zl && c !== "transform" && (c = Zl[c], ~c.indexOf(",") && (c = c.split(",")[0])), hn[c] && c !== "transform" ? (s = Xi(a, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : Rc(cl(a, Qe)) + " " + s.zOrigin + "px") : (s = a.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = xc[c] && xc[c](a, c, f) || cl(a, c) || Tv(a, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? kn(a, c, s, f) + f : s;
}, Dp = function(a, c, f, r) {
  if (!f || f === "none") {
    var s = Ca(c, a, 1), h = s && cl(a, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = cl(a, "borderTopColor"));
  }
  var d = new Ve(this._pt, a.style, c, 0, 1, Jv), v = 0, g = 0, y, S, E, D, U, b, x, L, w, X, V, G;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = cl(a, r.substring(4, r.indexOf(")")))), r === "auto" && (b = a.style[c], a.style[c] = r, r = cl(a, c) || r, b ? a.style[c] = b : Fn(a, c)), y = [f, r], Lv(y), f = y[0], r = y[1], E = f.match(pa) || [], G = r.match(pa) || [], G.length) {
    for (; S = pa.exec(r); )
      x = S[0], w = r.substring(v, S.index), U ? U = (U + 1) % 5 : (w.substr(-5) === "rgba(" || w.substr(-5) === "hsla(") && (U = 1), x !== (b = E[g++] || "") && (D = parseFloat(b) || 0, V = b.substr((D + "").length), x.charAt(1) === "=" && (x = ba(D, x) + V), L = parseFloat(x), X = x.substr((L + "").length), v = pa.lastIndex - X.length, X || (X = X || rl.units[c] || V, v === r.length && (r += X, d.e += X)), V !== X && (D = kn(a, c, b, X) || 0), d._pt = {
        _next: d._pt,
        p: w || g === 1 ? w : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: L - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = v < r.length ? r.substring(v, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? $v : Wv;
  return vv.test(r) && (d.e = 0), this._pt = d, d;
}, av = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, Cp = function(a) {
  var c = a.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (a = f, f = r, r = a), c[0] = av[f] || f, c[1] = av[r] || r, c.join(" ");
}, Np = function(a, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, v, g;
    if (s === "all" || s === !0)
      r.cssText = "", v = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], hn[d] && (v = 1, d = d === "transformOrigin" ? Qe : Jt), Fn(f, d);
    v && (Fn(f, Jt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Xi(f, 1), h.uncache = 1, Iv(r)));
  }
}, xc = {
  clearProps: function(a, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = a._pt = new Ve(a._pt, c, f, 0, 0, Np);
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
}, Li = [1, 0, 0, 1, 0, 0], n1 = {}, u1 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, iv = function(a) {
  var c = cl(a, Jt);
  return u1(c) ? Li : c.substr(7).match(mv).map(ee);
}, r0 = function(a, c) {
  var f = a._gsap || Ou(a), r = a.style, s = iv(a), h, d, v, g;
  return f.svg && a.getAttribute("transform") ? (v = a.transform.baseVal.consolidate().matrix, s = [v.a, v.b, v.c, v.d, v.e, v.f], s.join(",") === "1,0,0,1,0,0" ? Li : s) : (s === Li && !a.offsetParent && a !== Ea && !f.svg && (v = r.display, r.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, Ea.appendChild(a)), s = iv(a), v ? r.display = v : Fn(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : Ea.removeChild(a))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Vo = function(a, c, f, r, s, h) {
  var d = a._gsap, v = s || r0(a, !0), g = d.xOrigin || 0, y = d.yOrigin || 0, S = d.xOffset || 0, E = d.yOffset || 0, D = v[0], U = v[1], b = v[2], x = v[3], L = v[4], w = v[5], X = c.split(" "), V = parseFloat(X[0]) || 0, G = parseFloat(X[1]) || 0, k, q, j, Z;
  f ? v !== Li && (q = D * x - U * b) && (j = V * (x / q) + G * (-b / q) + (b * w - x * L) / q, Z = V * (-U / q) + G * (D / q) - (D * w - U * L) / q, V = j, G = Z) : (k = e1(a), V = k.x + (~X[0].indexOf("%") ? V / 100 * k.width : V), G = k.y + (~(X[1] || X[0]).indexOf("%") ? G / 100 * k.height : G)), r || r !== !1 && d.smooth ? (L = V - g, w = G - y, d.xOffset = S + (L * D + w * b) - L, d.yOffset = E + (L * U + w * x) - w) : d.xOffset = d.yOffset = 0, d.xOrigin = V, d.yOrigin = G, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, a.style[Qe] = "0px 0px", h && (Qn(h, d, "xOrigin", g, V), Qn(h, d, "yOrigin", y, G), Qn(h, d, "xOffset", S, d.xOffset), Qn(h, d, "yOffset", E, d.yOffset)), a.setAttribute("data-svg-origin", V + " " + G);
}, Xi = function(a, c) {
  var f = a._gsap || new jv(a);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = a.style, s = f.scaleX < 0, h = "px", d = "deg", v = getComputedStyle(a), g = cl(a, Qe) || "0", y, S, E, D, U, b, x, L, w, X, V, G, k, q, j, Z, et, _t, ht, St, Ot, ot, Q, F, I, mt, ft, It, Pt, hl, T, H;
  return y = S = E = b = x = L = w = X = V = 0, D = U = 1, f.svg = !!(a.getCTM && l1(a)), v.translate && ((v.translate !== "none" || v.scale !== "none" || v.rotate !== "none") && (r[Jt] = (v.translate !== "none" ? "translate3d(" + (v.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (v.rotate !== "none" ? "rotate(" + v.rotate + ") " : "") + (v.scale !== "none" ? "scale(" + v.scale.split(" ").join(",") + ") " : "") + (v[Jt] !== "none" ? v[Jt] : "")), r.scale = r.rotate = r.translate = "none"), q = r0(a, f.svg), f.svg && (f.uncache ? (I = a.getBBox(), g = f.xOrigin - I.x + "px " + (f.yOrigin - I.y) + "px", F = "") : F = !c && a.getAttribute("data-svg-origin"), Vo(a, F || g, !!F || f.originIsAbsolute, f.smooth !== !1, q)), G = f.xOrigin || 0, k = f.yOrigin || 0, q !== Li && (_t = q[0], ht = q[1], St = q[2], Ot = q[3], y = ot = q[4], S = Q = q[5], q.length === 6 ? (D = Math.sqrt(_t * _t + ht * ht), U = Math.sqrt(Ot * Ot + St * St), b = _t || ht ? Sa(ht, _t) * bu : 0, w = St || Ot ? Sa(St, Ot) * bu + b : 0, w && (U *= Math.abs(Math.cos(w * Oa))), f.svg && (y -= G - (G * _t + k * St), S -= k - (G * ht + k * Ot))) : (H = q[6], hl = q[7], ft = q[8], It = q[9], Pt = q[10], T = q[11], y = q[12], S = q[13], E = q[14], j = Sa(H, Pt), x = j * bu, j && (Z = Math.cos(-j), et = Math.sin(-j), F = ot * Z + ft * et, I = Q * Z + It * et, mt = H * Z + Pt * et, ft = ot * -et + ft * Z, It = Q * -et + It * Z, Pt = H * -et + Pt * Z, T = hl * -et + T * Z, ot = F, Q = I, H = mt), j = Sa(-St, Pt), L = j * bu, j && (Z = Math.cos(-j), et = Math.sin(-j), F = _t * Z - ft * et, I = ht * Z - It * et, mt = St * Z - Pt * et, T = Ot * et + T * Z, _t = F, ht = I, St = mt), j = Sa(ht, _t), b = j * bu, j && (Z = Math.cos(j), et = Math.sin(j), F = _t * Z + ht * et, I = ot * Z + Q * et, ht = ht * Z - _t * et, Q = Q * Z - ot * et, _t = F, ot = I), x && Math.abs(x) + Math.abs(b) > 359.9 && (x = b = 0, L = 180 - L), D = ee(Math.sqrt(_t * _t + ht * ht + St * St)), U = ee(Math.sqrt(Q * Q + H * H)), j = Sa(ot, Q), w = Math.abs(j) > 2e-4 ? j * bu : 0, V = T ? 1 / (T < 0 ? -T : T) : 0), f.svg && (F = a.getAttribute("transform"), f.forceCSS = a.setAttribute("transform", "") || !u1(cl(a, Jt)), F && a.setAttribute("transform", F))), Math.abs(w) > 90 && Math.abs(w) < 270 && (s ? (D *= -1, w += b <= 0 ? 180 : -180, b += b <= 0 ? 180 : -180) : (U *= -1, w += w <= 0 ? 180 : -180)), c = c || f.uncache, f.x = y - ((f.xPercent = y && (!c && f.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? a.offsetWidth * f.xPercent / 100 : 0) + h, f.y = S - ((f.yPercent = S && (!c && f.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-S) ? -50 : 0))) ? a.offsetHeight * f.yPercent / 100 : 0) + h, f.z = E + h, f.scaleX = ee(D), f.scaleY = ee(U), f.rotation = ee(b) + d, f.rotationX = ee(x) + d, f.rotationY = ee(L) + d, f.skewX = w + d, f.skewY = X + d, f.transformPerspective = V + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[Qe] = Rc(g)), f.xOffset = f.yOffset = 0, f.force3D = rl.force3D, f.renderTransform = f.svg ? Rp : t1 ? a1 : xp, f.uncache = 0, f;
}, Rc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Co = function(a, c, f) {
  var r = Me(c);
  return ee(parseFloat(c) + parseFloat(kn(a, "x", f + "px", r))) + r;
}, xp = function(a, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, a1(a, c);
}, pu = "0deg", zi = "0px", Tu = ") ", a1 = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.z, g = f.rotation, y = f.rotationY, S = f.rotationX, E = f.skewX, D = f.skewY, U = f.scaleX, b = f.scaleY, x = f.transformPerspective, L = f.force3D, w = f.target, X = f.zOrigin, V = "", G = L === "auto" && a && a !== 1 || L === !0;
  if (X && (S !== pu || y !== pu)) {
    var k = parseFloat(y) * Oa, q = Math.sin(k), j = Math.cos(k), Z;
    k = parseFloat(S) * Oa, Z = Math.cos(k), h = Co(w, h, q * Z * -X), d = Co(w, d, -Math.sin(k) * -X), v = Co(w, v, j * Z * -X + X);
  }
  x !== zi && (V += "perspective(" + x + Tu), (r || s) && (V += "translate(" + r + "%, " + s + "%) "), (G || h !== zi || d !== zi || v !== zi) && (V += v !== zi || G ? "translate3d(" + h + ", " + d + ", " + v + ") " : "translate(" + h + ", " + d + Tu), g !== pu && (V += "rotate(" + g + Tu), y !== pu && (V += "rotateY(" + y + Tu), S !== pu && (V += "rotateX(" + S + Tu), (E !== pu || D !== pu) && (V += "skew(" + E + ", " + D + Tu), (U !== 1 || b !== 1) && (V += "scale(" + U + ", " + b + Tu), w.style[Jt] = V || "translate(0, 0)";
}, Rp = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.rotation, g = f.skewX, y = f.skewY, S = f.scaleX, E = f.scaleY, D = f.target, U = f.xOrigin, b = f.yOrigin, x = f.xOffset, L = f.yOffset, w = f.forceCSS, X = parseFloat(h), V = parseFloat(d), G, k, q, j, Z;
  v = parseFloat(v), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, v += y), v || g ? (v *= Oa, g *= Oa, G = Math.cos(v) * S, k = Math.sin(v) * S, q = Math.sin(v - g) * -E, j = Math.cos(v - g) * E, g && (y *= Oa, Z = Math.tan(g - y), Z = Math.sqrt(1 + Z * Z), q *= Z, j *= Z, y && (Z = Math.tan(y), Z = Math.sqrt(1 + Z * Z), G *= Z, k *= Z)), G = ee(G), k = ee(k), q = ee(q), j = ee(j)) : (G = S, j = E, k = q = 0), (X && !~(h + "").indexOf("px") || V && !~(d + "").indexOf("px")) && (X = kn(D, "x", h, "px"), V = kn(D, "y", d, "px")), (U || b || x || L) && (X = ee(X + U - (U * G + b * q) + x), V = ee(V + b - (U * k + b * j) + L)), (r || s) && (Z = D.getBBox(), X = ee(X + r / 100 * Z.width), V = ee(V + s / 100 * Z.height)), Z = "matrix(" + G + "," + k + "," + q + "," + j + "," + X + "," + V + ")", D.setAttribute("transform", Z), w && (D.style[Jt] = Z);
}, Up = function(a, c, f, r, s) {
  var h = 360, d = me(s), v = parseFloat(s) * (d && ~s.indexOf("rad") ? bu : 1), g = v - r, y = r + g + "deg", S, E;
  return d && (S = s.split("_")[1], S === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), S === "cw" && g < 0 ? g = (g + h * tv) % h - ~~(g / h) * h : S === "ccw" && g > 0 && (g = (g - h * tv) % h - ~~(g / h) * h)), a._pt = E = new Ve(a._pt, c, f, r, g, mp), E.e = y, E.u = "deg", a._props.push(f), E;
}, fv = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, Hp = function(a, c, f) {
  var r = fv({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, v, g, y, S, E, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Jt] = c, d = Xi(f, 1), Fn(f, Jt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[Jt], h[Jt] = c, d = Xi(f, 1), h[Jt] = g);
  for (v in hn)
    g = r[v], y = d[v], g !== y && s.indexOf(v) < 0 && (D = Me(g), U = Me(y), S = D !== U ? kn(f, v, g, U) : parseFloat(g), E = parseFloat(y), a._pt = new Ve(a._pt, d, v, S, E - S, Lo), a._pt.u = U || 0, a._props.push(v));
  fv(d, r);
};
je("padding,margin,Width,Radius", function(_, a) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (a < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return a < 2 ? _ + d : "border" + d + _;
  });
  xc[a > 1 ? "border" + _ : _] = function(d, v, g, y, S) {
    var E, D;
    if (arguments.length < 4)
      return E = h.map(function(U) {
        return sn(d, U, g);
      }), D = E.join(" "), D.split(E[0]).length === 5 ? E[0] : D;
    E = (y + "").split(" "), D = {}, h.forEach(function(U, b) {
      return D[U] = E[b] = E[b] || E[(b - 1) / 2 | 0];
    }), d.init(v, D, S);
  };
});
var i1 = {
  name: "css",
  register: jo,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, c, f, r, s) {
    var h = this._props, d = a.style, v = f.vars.startAt, g, y, S, E, D, U, b, x, L, w, X, V, G, k, q, j, Z;
    i0 || jo(), this.styles = this.styles || Pv(a), j = this.styles.props, this.tween = f;
    for (b in c)
      if (b !== "autoRound" && (y = c[b], !(al[b] && Vv(b, c, f, r, a, s)))) {
        if (D = typeof y, U = xc[b], D === "function" && (y = y.call(f, r, a, s), D = typeof y), D === "string" && ~y.indexOf("random(") && (y = Yi(y)), U)
          U(this, a, b, y, f) && (q = 1);
        else if (b.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(b) + "").trim(), y += "", Kn.lastIndex = 0, Kn.test(g) || (x = Me(g), L = Me(y), L ? x !== L && (g = kn(a, b, g, L) + L) : x && (y += x)), this.add(d, "setProperty", g, y, r, s, 0, 0, b), h.push(b), j.push(b, 0, d[b]);
        else if (D !== "undefined") {
          if (v && b in v ? (g = typeof v[b] == "function" ? v[b].call(f, r, a, s) : v[b], me(g) && ~g.indexOf("random(") && (g = Yi(g)), Me(g + "") || g === "auto" || (g += rl.units[b] || Me(sn(a, b)) || ""), (g + "").charAt(1) === "=" && (g = sn(a, b))) : g = sn(a, b), E = parseFloat(g), w = D === "string" && y.charAt(1) === "=" && y.substr(0, 2), w && (y = y.substr(2)), S = parseFloat(y), b in Zl && (b === "autoAlpha" && (E === 1 && sn(a, "visibility") === "hidden" && S && (E = 0), j.push("visibility", 0, d.visibility), Qn(this, d, "visibility", E ? "inherit" : "hidden", S ? "inherit" : "hidden", !S)), b !== "scale" && b !== "transform" && (b = Zl[b], ~b.indexOf(",") && (b = b.split(",")[0]))), X = b in hn, X) {
            if (this.styles.save(b), Z = y, D === "string" && y.substring(0, 6) === "var(--") {
              if (y = cl(a, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var et = a.style.perspective;
                a.style.perspective = y, y = cl(a, "perspective"), et ? a.style.perspective = et : Fn(a, "perspective");
              }
              S = parseFloat(y);
            }
            if (V || (G = a._gsap, G.renderTransform && !c.parseTransform || Xi(a, c.parseTransform), k = c.smoothOrigin !== !1 && G.smooth, V = this._pt = new Ve(this._pt, d, Jt, 0, 1, G.renderTransform, G, 0, -1), V.dep = 1), b === "scale")
              this._pt = new Ve(this._pt, G, "scaleY", G.scaleY, (w ? ba(G.scaleY, w + S) : S) - G.scaleY || 0, Lo), this._pt.u = 0, h.push("scaleY", b), b += "X";
            else if (b === "transformOrigin") {
              j.push(Qe, 0, d[Qe]), y = Cp(y), G.svg ? Vo(a, y, 0, k, 0, this) : (L = parseFloat(y.split(" ")[2]) || 0, L !== G.zOrigin && Qn(this, G, "zOrigin", G.zOrigin, L), Qn(this, d, b, Rc(g), Rc(y)));
              continue;
            } else if (b === "svgOrigin") {
              Vo(a, y, 1, k, 0, this);
              continue;
            } else if (b in n1) {
              Up(this, G, b, E, w ? ba(E, w + y) : y);
              continue;
            } else if (b === "smoothOrigin") {
              Qn(this, G, "smooth", G.smooth, y);
              continue;
            } else if (b === "force3D") {
              G[b] = y;
              continue;
            } else if (b === "transform") {
              Hp(this, y, a);
              continue;
            }
          } else b in d || (b = Ca(b) || b);
          if (X || (S || S === 0) && (E || E === 0) && !_p.test(y) && b in d)
            x = (g + "").substr((E + "").length), S || (S = 0), L = Me(y) || (b in rl.units ? rl.units[b] : x), x !== L && (E = kn(a, b, g, L)), this._pt = new Ve(this._pt, X ? G : d, b, E, (w ? ba(E, w + S) : S) - E, !X && (L === "px" || b === "zIndex") && c.autoRound !== !1 ? gp : Lo), this._pt.u = L || 0, X && Z !== y ? (this._pt.b = g, this._pt.e = Z, this._pt.r = yp) : x !== L && L !== "%" && (this._pt.b = g, this._pt.r = vp);
          else if (b in d)
            Dp.call(this, a, b, g, w ? w + y : y);
          else if (b in a)
            this.add(a, b, g || a[b], w ? w + y : y, r, s);
          else if (b !== "parseTransform") {
            Wo(b, y);
            continue;
          }
          X || (b in d ? j.push(b, 0, d[b]) : typeof a[b] == "function" ? j.push(b, 2, a[b]()) : j.push(b, 1, g || a[b])), h.push(b);
        }
      }
    q && Fv(this);
  },
  render: function(a, c) {
    if (c.tween._time || !f0())
      for (var f = c._pt; f; )
        f.r(a, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: sn,
  aliases: Zl,
  getSetter: function(a, c, f) {
    var r = Zl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in hn && c !== Qe && (a._gsap.x || sn(a, "x")) ? f && Pm === f ? c === "scale" ? bp : Tp : (Pm = f || {}) && (c === "scale" ? Ep : Op) : a.style && !Jo(a.style[c]) ? Sp : ~c.indexOf("-") ? pp : u0(a, c);
  },
  core: {
    _removeProperty: Fn,
    _getMatrix: r0
  }
};
Ze.utils.checkPrefix = Ca;
Ze.core.getStyleSaver = Pv;
(function(_, a, c, f) {
  var r = je(_ + "," + a + "," + c, function(s) {
    hn[s] = 1;
  });
  je(a, function(s) {
    rl.units[s] = "deg", n1[s] = 1;
  }), Zl[r[13]] = _ + "," + a, je(f, function(s) {
    var h = s.split(":");
    Zl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
je("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  rl.units[_] = "px";
});
Ze.registerPlugin(i1);
var Ae = Ze.registerPlugin(i1) || Ze;
Ae.core.Tween;
function Bp() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Yp = /* @__PURE__ */ new Set([
  "P",
  "DIV",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "BLOCKQUOTE",
  "LI",
  "SECTION",
  "HEADER"
]), qp = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT"]);
function No(_) {
  const a = Math.sin(_ * 12.9898 + 78.233) * 43758.5453;
  return (a - Math.floor(a)) * 2 - 1;
}
function wp(_) {
  const a = {}, c = _.style;
  return c.color && (a.color = c.color), c.fontSize && (a.fontSize = c.fontSize), c.fontWeight && (a.fontWeight = c.fontWeight), c.fontStyle && (a.fontStyle = c.fontStyle), c.textDecoration && (a.textDecoration = c.textDecoration), c.letterSpacing && (a.letterSpacing = c.letterSpacing), a;
}
function Gp(_, a) {
  const c = a ? wp(a) : {};
  switch (_) {
    case "STRONG":
    case "B":
      return { ...c, fontWeight: 700 };
    case "EM":
    case "I":
      return { ...c, fontStyle: "italic" };
    case "U":
      return { ...c, textDecoration: "underline" };
    case "S":
    case "DEL":
      return { ...c, textDecoration: "line-through" };
    case "SMALL":
      return { ...c, fontSize: "0.72em" };
    case "H1":
      return { ...c, fontSize: "1.32em", fontWeight: 700 };
    case "H2":
      return { ...c, fontSize: "1.14em", fontWeight: 700 };
    case "H3":
      return { ...c, fontSize: "1.0em", fontWeight: 700 };
    case "MARK":
      return { ...c, color: c.color || "#b91c1c" };
    default:
      return c;
  }
}
function Lp(_) {
  const a = (_ ?? "").replace(/\r\n/g, `
`), c = [{ lineIndex: 0, tokens: [] }];
  let f = 0;
  const r = () => {
    c.push({ lineIndex: c.length, tokens: [] });
  }, s = (d, v, g) => {
    if (d === `
`) {
      r();
      return;
    }
    const y = Number((No(f + 1) * 0.85).toFixed(2)), S = Number((No(f + 101) * 0.55).toFixed(2)), E = Number((0.91 + No(f + 211) * 0.07).toFixed(2));
    c[c.length - 1].tokens.push({
      index: f,
      char: d,
      isSpace: d === " " || d === " " || d === "	",
      style: v,
      className: g,
      jitterY: y,
      jitterDeg: S,
      inkOpacity: E
    }), f += 1;
  }, h = (d, v, g) => {
    for (const y of d)
      s(y, v, g);
  };
  if (typeof DOMParser < "u") {
    const g = new DOMParser().parseFromString(`<div>${a}</div>`, "text/html").body.firstElementChild, y = (S, E, D) => {
      if (S.nodeType === Node.TEXT_NODE) {
        const G = S.textContent ?? "";
        h(G, E, D);
        return;
      }
      if (S.nodeType !== Node.ELEMENT_NODE) return;
      const U = S, b = U.tagName.toUpperCase();
      if (qp.has(b)) return;
      if (b === "BR") {
        r();
        return;
      }
      const x = Yp.has(b), L = c[c.length - 1];
      x && L.tokens.length > 0 && r();
      const w = {
        ...E,
        ...Gp(b, U)
      }, X = U.getAttribute("class") || void 0, V = [D, X].filter(Boolean).join(" ") || void 0;
      for (const G of Array.from(U.childNodes))
        y(G, w, V);
      x && c[c.length - 1].tokens.length > 0 && U.nextSibling && r();
    };
    if (g)
      for (const S of Array.from(g.childNodes))
        y(S, {});
  } else {
    const d = a.replace(/<br\s*\/?>/gi, `
`).replace(/<[^>]+>/g, "");
    h(d, {});
  }
  return c.length > 1 && c[c.length - 1].tokens.length === 0 && c.pop(), c;
}
let xo = null, gc = null;
function f1() {
  if (typeof window > "u") return null;
  const _ = window.AudioContext || window.webkitAudioContext;
  if (!_) return null;
  if (!xo)
    try {
      xo = new _();
    } catch {
      return null;
    }
  return xo;
}
function Xp(_) {
  if (gc && gc.sampleRate === _.sampleRate)
    return gc;
  const a = Math.floor(_.sampleRate * 0.06), c = _.createBuffer(1, a, _.sampleRate), f = c.getChannelData(0);
  for (let r = 0; r < a; r += 1)
    f[r] = (Math.random() * 2 - 1) * Math.exp(-r / (_.sampleRate * 0.012));
  return gc = c, c;
}
function jp() {
  const _ = f1();
  _ && _.state === "suspended" && _.resume().catch(() => {
  });
}
function cv(_ = !1, a = 0) {
  try {
    const c = f1();
    if (!c || c.state !== "running") return;
    const f = c.currentTime, r = c.createBufferSource();
    r.buffer = Xp(c);
    const s = c.createBiquadFilter();
    s.type = "bandpass", s.frequency.setValueAtTime((_ ? 900 : 2400) + a * 380, f), s.Q.setValueAtTime(_ ? 1.4 : 2.6, f);
    const h = c.createGain();
    h.gain.setValueAtTime(_ ? 0.09 : 0.16, f), h.gain.exponentialRampToValueAtTime(1e-3, f + (_ ? 0.045 : 0.032)), r.connect(s), s.connect(h), h.connect(c.destination), r.start(f);
    const d = c.createOscillator();
    d.type = "triangle", d.frequency.setValueAtTime((_ ? 115 : 175) + a * 22, f), d.frequency.exponentialRampToValueAtTime(48, f + 0.038);
    const v = c.createGain();
    v.gain.setValueAtTime(_ ? 0.12 : 0.08, f), v.gain.exponentialRampToValueAtTime(1e-3, f + 0.042), d.connect(v), v.connect(c.destination), d.start(f), d.stop(f + 0.045);
  } catch {
  }
}
const Sc = 800, Ai = 100, Mi = 400, pc = 50, Vp = 92;
function rv(_, a) {
  let c = _.offsetWidth / 2, f = _.offsetHeight / 2, r = _;
  for (; r && r !== a; )
    c += r.offsetLeft, f += r.offsetTop, r = r.offsetParent;
  return { x: c, y: f };
}
function Qp() {
  if (typeof window < "u") {
    const { pathname: _ } = window.location;
    if (_ === "/" || _ === "")
      return !0;
  }
  return !!(typeof document < "u" && document.body && (document.body.classList.contains("home") || document.body.classList.contains("front-page")));
}
function Zp() {
  var h, d, v, g, y, S, E, D;
  const _ = (d = (h = document.querySelector(".wp-block-site-title")) == null ? void 0 : h.textContent) == null ? void 0 : d.trim();
  if (_) return _;
  const a = (g = (v = document.querySelector('meta[property="og:site_name"]')) == null ? void 0 : v.getAttribute("content")) == null ? void 0 : g.trim();
  if (a) return a;
  const c = (S = (y = document.querySelector('meta[name="application-name"]')) == null ? void 0 : y.getAttribute("content")) == null ? void 0 : S.trim();
  if (c) return c;
  const f = document.querySelector("title"), r = ((E = f == null ? void 0 : f.textContent) == null ? void 0 : E.trim()) || ((D = document.title) == null ? void 0 : D.trim()) || "";
  if (!r) return "";
  const [s] = r.split(/\s+(?:\u2013|\u2014|-|\||·|»)\s+/);
  return (s == null ? void 0 : s.trim()) || r;
}
function sv() {
  var _;
  if (typeof document < "u") {
    const a = [document.documentElement, document.body].filter(Boolean);
    for (const c of a) {
      const f = c.getAttribute("data-theme");
      if (c.classList.contains("dark") || f === "dark") return "dark";
      if (c.classList.contains("light") || f === "light") return "light";
    }
  }
  return typeof window < "u" && ((_ = window.matchMedia) != null && _.call(window, "(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
const Kp = ({
  text: _,
  width: a = "100%",
  height: c = "100%",
  mode: f,
  theme: r,
  autoPlay: s = !0,
  loop: h = !1,
  speed: d = 1,
  holdDuration: v = 3,
  charInterval: g = 0.085,
  sound: y = !0,
  paperColor: S,
  inkColor: E,
  fontSize: D = 36,
  onComplete: U,
  className: b,
  style: x
}) => {
  const L = () => f || r || sv(), [w, X] = jt.useState(L), [V, G] = jt.useState(1), [k, q] = jt.useState(!1), [j, Z] = jt.useState(""), et = jt.useRef(null), _t = jt.useRef(null), ht = jt.useRef(null), St = jt.useRef(null), Ot = jt.useRef(null), ot = jt.useRef(null), Q = jt.useRef([]), F = jt.useRef(null), I = jt.useRef(U);
  I.current = U, jt.useEffect(() => {
    f ? X(f) : r && X(r);
  }, [f, r]), jt.useEffect(() => {
    var ut;
    if (typeof window > "u") return;
    const T = (ct) => {
      const W = ct.detail;
      if (typeof W == "string" && (W === "dark" || W === "light"))
        X(W);
      else if (W && typeof W == "object") {
        const nt = W.mode || W.theme;
        (nt === "dark" || nt === "light") && X(nt);
      }
    };
    window.addEventListener("flash:mode", T), window.addEventListener("typewriter:mode", T), window.addEventListener("theme-change", T);
    const H = () => {
      f || r || X(sv());
    }, $ = new MutationObserver(H);
    $.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), document.body && $.observe(document.body, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    });
    const K = (ut = window.matchMedia) == null ? void 0 : ut.call(window, "(prefers-color-scheme: dark)");
    return K == null || K.addEventListener("change", H), () => {
      window.removeEventListener("flash:mode", T), window.removeEventListener("typewriter:mode", T), window.removeEventListener("theme-change", T), $.disconnect(), K == null || K.removeEventListener("change", H);
    };
  }, [f, r]), jt.useEffect(() => {
    if (!y || typeof window > "u") return;
    const T = () => jp();
    return window.addEventListener("pointerdown", T, { once: !0, passive: !0 }), window.addEventListener("keydown", T, { once: !0, passive: !0 }), () => {
      window.removeEventListener("pointerdown", T), window.removeEventListener("keydown", T);
    };
  }, [y]), jt.useEffect(() => {
    const T = et.current;
    if (!T) return;
    const H = () => {
      const K = T.getBoundingClientRect();
      if (K.width > 0 && K.height > 0) {
        const ut = Math.min(K.width / Sc, K.height / Ai);
        G(ut);
      }
    };
    H();
    const $ = new ResizeObserver(H);
    return $.observe(T), () => $.disconnect();
  }, []), jt.useEffect(() => {
    if (_ !== void 0 || typeof document > "u") return;
    const T = () => {
      var K, ut;
      if (Qp()) {
        const ct = Zp();
        ct && Z(ct);
        return;
      }
      const H = document.querySelector("title"), $ = ((K = H == null ? void 0 : H.textContent) == null ? void 0 : K.trim()) || ((ut = document.title) == null ? void 0 : ut.trim()) || "";
      $ && Z($);
    };
    if (document.readyState === "loading") {
      const H = () => T();
      return document.addEventListener("DOMContentLoaded", H, { once: !0 }), () => {
        document.removeEventListener("DOMContentLoaded", H);
      };
    }
    T();
  }, [_]);
  const mt = _ !== void 0 ? _ : j, ft = jt.useMemo(() => Lp(mt), [mt]), It = jt.useMemo(
    () => ft.reduce((T, H) => T + H.tokens.length, 0),
    [ft]
  );
  jt.useLayoutEffect(() => {
    q(!0);
  }, [ft]), jt.useEffect(() => {
    if (!k || It === 0) return;
    const T = _t.current, H = ht.current, $ = St.current, K = Ot.current, ut = ot.current;
    if (!T || !H || !$) return;
    F.current && (F.current.kill(), F.current = null);
    const ct = Q.current.slice(0, It), vt = rv($, T), W = Mi - vt.x, nt = Ai / 2 - vt.y;
    if (Bp()) {
      ct.forEach((Gt, se) => {
        if (!Gt) return;
        const Ce = ft.find((Je) => Je.tokens.some((xl) => xl.index === se)), ve = Ce == null ? void 0 : Ce.tokens.find((Je) => Je.index === se);
        Ae.set(Gt, {
          opacity: (ve == null ? void 0 : ve.inkOpacity) ?? 0.94,
          y: (ve == null ? void 0 : ve.jitterY) ?? 0,
          rotation: (ve == null ? void 0 : ve.jitterDeg) ?? 0,
          scale: 1
        });
      }), Ae.set(T, { x: W, y: nt }), K && Ae.set(K, { y: 255 }), ut && Ae.set(ut, { y: 255 });
      const Dt = Ae.timeline({
        paused: !s,
        repeat: h ? -1 : 0,
        onComplete: () => {
          var Gt;
          return (Gt = I.current) == null ? void 0 : Gt.call(I);
        }
      });
      return Dt.to({}, { duration: v }), F.current = Dt, () => {
        Dt.kill();
      };
    }
    K && Ae.set(K, { y: 18 }), ut && Ae.set(ut, { y: 0 }), ct.forEach((Dt) => {
      Dt && Ae.set(Dt, { opacity: 0, scale: 1.14, y: -1 });
    });
    const Ke = [];
    ft.forEach((Dt) => {
      Dt.tokens.forEach((Gt) => {
        const se = ct[Gt.index];
        if (se) {
          const Ce = rv(se, T);
          Ke[Gt.index] = {
            x: Ce.x,
            y: Ce.y,
            lineIdx: Dt.lineIndex
          };
        }
      });
    });
    const dn = Ke[0] ?? { x: vt.x, y: vt.y };
    Ae.set(T, {
      x: Mi - dn.x,
      y: pc - dn.y
    }), Ae.set(H, { y: 0 });
    const Lt = Ae.timeline({
      paused: !s,
      repeat: h ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        var Dt;
        (Dt = I.current) == null || Dt.call(I);
      },
      onRepeat: () => {
        ct.forEach((Dt) => {
          Dt && Ae.set(Dt, { opacity: 0, scale: 1.14, y: -1 });
        }), Ae.set(T, {
          x: Mi - dn.x,
          y: pc - dn.y
        }), K && Ae.set(K, { y: 18 }), ut && Ae.set(ut, { y: 0 });
      }
    });
    Lt.timeScale(Math.max(0.1, d));
    let Ft = 0.25, le = 0;
    ft.forEach((Dt) => {
      Dt.tokens.forEach((Gt) => {
        const se = ct[Gt.index], Ce = Ke[Gt.index];
        if (!se || !Ce) return;
        const ve = Mi - Ce.x, Je = pc - Ce.y;
        if (Dt.lineIndex > le ? (Lt.to(
          T,
          {
            x: ve,
            y: Je,
            duration: 0.28,
            ease: "power2.inOut"
          },
          Ft
        ), Ft += 0.32, le = Dt.lineIndex) : Gt.index > 0 && Lt.to(
          T,
          {
            x: ve,
            y: Je,
            duration: 0.04,
            ease: "power1.out"
          },
          Ft
        ), Gt.isSpace) {
          Lt.call(
            () => {
              y && cv(!0, Gt.jitterDeg);
            },
            void 0,
            Ft + 0.01
          ), Lt.to(
            H,
            { y: 1.2, duration: 0.025, yoyo: !0, repeat: 1, ease: "power1.inOut" },
            Ft + 0.01
          ), Lt.set(se, { opacity: 1, scale: 1, y: 0 }, Ft + 0.02), Ft += g * 0.85;
          return;
        }
        const xl = Ft + 0.055;
        K && Lt.to(
          K,
          {
            y: -2,
            duration: 0.05,
            ease: "power2.out"
          },
          Ft
        ), Lt.call(
          () => {
            y && cv(!1, Gt.jitterDeg);
          },
          void 0,
          xl
        ), Lt.to(
          se,
          {
            opacity: Gt.inkOpacity,
            scale: 1,
            y: Gt.jitterY,
            rotation: Gt.jitterDeg,
            duration: 0.025,
            ease: "power3.out"
          },
          xl
        ), Lt.to(
          H,
          {
            y: 2,
            duration: 0.025,
            yoyo: !0,
            repeat: 1,
            ease: "power1.inOut"
          },
          xl
        ), K && Lt.to(
          K,
          {
            y: 18,
            duration: 0.065,
            ease: "power2.inOut"
          },
          xl + 0.02
        );
        const Cu = g + Math.abs(Gt.jitterDeg) * 0.03;
        Ft += Cu;
      });
    });
    const At = Ft + 0.22;
    return Lt.to(
      T,
      {
        x: W,
        y: nt,
        duration: 0.65,
        ease: "power3.inOut"
      },
      At
    ), K && Lt.to(
      K,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      At
    ), ut && Lt.to(
      ut,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      At
    ), Lt.to({}, { duration: Math.max(0.2, v) }, At + 0.65), F.current = Lt, () => {
      Lt.kill(), F.current = null;
    };
  }, [k, ft, It, s, h, d, v, g, y]), jt.useEffect(() => {
    const T = F.current;
    T && (T.timeScale(Math.max(0.1, d)), s ? T.play() : T.pause());
  }, [s, d]);
  const Pt = w === "dark", hl = E || (Pt ? "#f5f5f4" : "#1c1917");
  return /* @__PURE__ */ re.jsx(
    "div",
    {
      ref: et,
      className: b,
      style: {
        position: "relative",
        width: a,
        height: c,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
        transition: "background-color 0.35s ease",
        userSelect: "none",
        ...x
      },
      children: /* @__PURE__ */ re.jsxs(
        "div",
        {
          style: {
            position: "relative",
            width: Sc,
            height: Ai,
            flexShrink: 0,
            transform: `scale(${V})`,
            transformOrigin: "center center",
            overflow: "hidden",
            backgroundColor: "transparent"
          },
          children: [
            /* @__PURE__ */ re.jsx(
              "div",
              {
                ref: _t,
                style: {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  willChange: "transform"
                },
                children: /* @__PURE__ */ re.jsx(
                  "div",
                  {
                    ref: ht,
                    style: {
                      position: "relative",
                      width: 760,
                      minHeight: 84,
                      padding: "8px 20px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ re.jsx(
                      "div",
                      {
                        ref: St,
                        style: {
                          fontFamily: "'Courier Prime', 'American Typewriter', 'Courier New', 'Nimbus Mono PS', Courier, monospace",
                          fontSize: D,
                          lineHeight: 1.18,
                          letterSpacing: "0.025em",
                          color: hl,
                          textAlign: "center",
                          whiteSpace: "pre",
                          wordBreak: "keep-all",
                          textShadow: Pt ? "0 0.5px 0.8px rgba(0, 0, 0, 0.45)" : "0 0.5px 0.8px rgba(28, 25, 23, 0.22)"
                        },
                        children: ft.map((T) => /* @__PURE__ */ re.jsx(
                          "div",
                          {
                            style: {
                              minHeight: "1.18em"
                            },
                            children: T.tokens.map((H) => /* @__PURE__ */ re.jsx(
                              "span",
                              {
                                ref: ($) => {
                                  Q.current[H.index] = $;
                                },
                                className: H.className,
                                style: {
                                  display: "inline-block",
                                  whiteSpace: "pre",
                                  opacity: 0,
                                  willChange: "transform, opacity",
                                  ...H.style
                                },
                                children: H.char
                              },
                              H.index
                            ))
                          },
                          T.lineIndex
                        ))
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ re.jsxs(
              "svg",
              {
                width: Sc,
                height: Ai,
                viewBox: `0 0 ${Sc} ${Ai}`,
                style: {
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  overflow: "visible",
                  filter: Pt ? "invert(1) hue-rotate(180deg)" : "none",
                  transition: "filter 0.35s ease"
                },
                children: [
                  /* @__PURE__ */ re.jsx("defs", { children: /* @__PURE__ */ re.jsxs("linearGradient", { id: "tw-chrome-rail", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                    /* @__PURE__ */ re.jsx("stop", { offset: "0%", stopColor: "#f8fafc" }),
                    /* @__PURE__ */ re.jsx("stop", { offset: "45%", stopColor: "#94a3b8" }),
                    /* @__PURE__ */ re.jsx("stop", { offset: "100%", stopColor: "#334155" })
                  ] }) }),
                  /* @__PURE__ */ re.jsxs(
                    "g",
                    {
                      transform: `translate(${Mi}, ${pc}) scale(${D / Vp}) translate(-600, -305)`,
                      children: [
                        /* @__PURE__ */ re.jsx("g", { ref: ot, children: /* @__PURE__ */ re.jsx(
                          "path",
                          {
                            d: "M582 324 L594 314 L594 338 L582 338 Z M618 324 L606 314 L606 338 L618 338 Z",
                            fill: "url(#tw-chrome-rail)",
                            stroke: "#0f172a",
                            strokeWidth: "1"
                          }
                        ) }),
                        /* @__PURE__ */ re.jsxs("g", { ref: Ot, transform: "translate(0, 18)", children: [
                          /* @__PURE__ */ re.jsx(
                            "path",
                            {
                              d: "M -1400 480 Q -200 370 572 304 L 628 304 Q 1400 370 2600 480",
                              fill: "none",
                              stroke: "#1c1917",
                              strokeWidth: "8",
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ re.jsx(
                            "path",
                            {
                              d: "M570 342 L570 300 L578 300 L578 326 L622 326 L622 300 L630 300 L630 342 Z",
                              fill: "url(#tw-chrome-rail)",
                              stroke: "#1e293b",
                              strokeWidth: "1"
                            }
                          )
                        ] })
                      ]
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}, Qo = {
  id: "typewriter",
  name: "Typewriter Flash Movie",
  version: "1.0.0",
  description: "Mechanical manual typewriter animation with radial steel typebars striking cotton rag paper to stamp plain text or HTML markup.",
  author: "Goldlabel°",
  stage: {
    width: 800,
    height: 100,
    aspectRatio: "800/100",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    fontSize: 36,
    autoPlay: !0,
    loop: !1,
    speed: 1,
    holdDuration: 3,
    sound: !0
  }
};
function Jp(_) {
  const a = _.container, c = dS.createRoot(a);
  let f = {
    ...Qo.defaultProps,
    ..._.props,
    onComplete: () => {
      var s;
      (s = _.onComplete) == null || s.call(_), _.dispatchEvent("flash:complete", { id: Qo.id });
    }
  };
  const r = (s) => {
    c.render(iS.createElement(Kp, s));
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
        console.warn("[TypewriterMovie] Error during root unmount:", s);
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
const Fp = {
  manifest: Qo,
  mount: Jp
};
var ov;
typeof window < "u" && ((ov = window.FlashPlayer) == null || ov.registerMovie(Fp));
export {
  Fp as default,
  Fp as definition,
  Qo as manifest,
  Jp as mount
};

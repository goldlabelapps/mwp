function nS(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var vo = { exports: {} }, ct = {};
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
function uS() {
  if (Hm) return ct;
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
  }, N = Object.assign, L = {};
  function G(T, Y, k) {
    this.props = T, this.context = Y, this.refs = L, this.updater = k || b;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(T, Y) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, Y, "setState");
  }, G.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function X() {
  }
  X.prototype = G.prototype;
  function V(T, Y, k) {
    this.props = T, this.context = Y, this.refs = L, this.updater = k || b;
  }
  var q = V.prototype = new X();
  q.constructor = V, N(q, G.prototype), q.isPureReactComponent = !0;
  var W = Array.isArray;
  function w() {
  }
  var j = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function et(T, Y, k) {
    var F = k.ref;
    return {
      $$typeof: _,
      type: T,
      key: Y,
      ref: F !== void 0 ? F : null,
      props: k
    };
  }
  function mt(T, Y) {
    return et(T.type, Y, T.props);
  }
  function dt(T) {
    return typeof T == "object" && T !== null && T.$$typeof === _;
  }
  function pt(T) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(k) {
      return Y[k];
    });
  }
  var At = /\/+/g;
  function ht(T, Y) {
    return typeof T == "object" && T !== null && T.key != null ? pt("" + T.key) : Y.toString(36);
  }
  function Q(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(w, w) : (T.status = "pending", T.then(
          function(Y) {
            T.status === "pending" && (T.status = "fulfilled", T.value = Y);
          },
          function(Y) {
            T.status === "pending" && (T.status = "rejected", T.reason = Y);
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
  function J(T, Y, k, F, it) {
    var yt = typeof T;
    (yt === "undefined" || yt === "boolean") && (T = null);
    var Ot = !1;
    if (T === null) Ot = !0;
    else
      switch (yt) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case _:
            case a:
              Ot = !0;
              break;
            case y:
              return Ot = T._init, J(
                Ot(T._payload),
                Y,
                k,
                F,
                it
              );
          }
      }
    if (Ot)
      return it = it(T), Ot = F === "" ? "." + ht(T, 0) : F, W(it) ? (k = "", Ot != null && (k = Ot.replace(At, "$&/") + "/"), J(it, Y, k, "", function(He) {
        return He;
      })) : it != null && (dt(it) && (it = mt(
        it,
        k + (it.key == null || T && T.key === it.key ? "" : ("" + it.key).replace(
          At,
          "$&/"
        ) + "/") + Ot
      )), Y.push(it)), 1;
    Ot = 0;
    var tt = F === "" ? "." : F + ":";
    if (W(T))
      for (var ut = 0; ut < T.length; ut++)
        F = T[ut], yt = tt + ht(F, ut), Ot += J(
          F,
          Y,
          k,
          yt,
          it
        );
    else if (ut = U(T), typeof ut == "function")
      for (T = ut.call(T), ut = 0; !(F = T.next()).done; )
        F = F.value, yt = tt + ht(F, ut++), Ot += J(
          F,
          Y,
          k,
          yt,
          it
        );
    else if (yt === "object") {
      if (typeof T.then == "function")
        return J(
          Q(T),
          Y,
          k,
          F,
          it
        );
      throw Y = String(T), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function $(T, Y, k) {
    if (T == null) return T;
    var F = [], it = 0;
    return J(T, F, "", "", function(yt) {
      return Y.call(k, yt, it++);
    }), F;
  }
  function vt(T) {
    if (T._status === -1) {
      var Y = T._result, k = Y();
      k.then(
        function(F) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = F, k.status === void 0 && (k.status = "fulfilled", k.value = F));
        },
        function(F) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = F, k.status === void 0 && (k.status = "rejected", k.reason = F));
        }
      ), T._status === -1 && (T._status = 0, T._result = k);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var rt = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function It(T) {
    var Y = j.T, k = {};
    k.types = Y !== null ? Y.types : null, j.T = k;
    try {
      var F = T(), it = j.S;
      it !== null && it(k, F), typeof F == "object" && F !== null && typeof F.then == "function" && F.then(w, rt);
    } catch (yt) {
      rt(yt);
    } finally {
      Y !== null && k.types !== null && (Y.types = k.types), j.T = Y;
    }
  }
  function fe(T) {
    var Y = j.T;
    if (Y !== null) {
      var k = Y.types;
      k === null ? Y.types = [T] : k.indexOf(T) === -1 && k.push(T);
    } else It(fe.bind(null, T));
  }
  var nt = {
    map: $,
    forEach: function(T, Y, k) {
      $(
        T,
        function() {
          Y.apply(this, arguments);
        },
        k
      );
    },
    count: function(T) {
      var Y = 0;
      return $(T, function() {
        Y++;
      }), Y;
    },
    toArray: function(T) {
      return $(T, function(Y) {
        return Y;
      }) || [];
    },
    only: function(T) {
      if (!dt(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return ct.Activity = S, ct.Children = nt, ct.Component = G, ct.Fragment = c, ct.Profiler = r, ct.PureComponent = V, ct.StrictMode = f, ct.Suspense = v, ct.ViewTransition = E, ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, ct.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return j.H.useMemoCache(T);
    }
  }, ct.addTransitionType = fe, ct.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, ct.cacheSignal = function() {
    return null;
  }, ct.cloneElement = function(T, Y, k) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var F = N({}, T.props), it = T.key;
    if (Y != null)
      for (yt in Y.key !== void 0 && (it = "" + Y.key), Y)
        !Z.call(Y, yt) || yt === "key" || yt === "__self" || yt === "__source" || yt === "ref" && Y.ref === void 0 || (F[yt] = Y[yt]);
    var yt = arguments.length - 2;
    if (yt === 1) F.children = k;
    else if (1 < yt) {
      for (var Ot = Array(yt), tt = 0; tt < yt; tt++)
        Ot[tt] = arguments[tt + 2];
      F.children = Ot;
    }
    return et(T.type, it, F);
  }, ct.createContext = function(T) {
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
  }, ct.createElement = function(T, Y, k) {
    var F, it = {}, yt = null;
    if (Y != null)
      for (F in Y.key !== void 0 && (yt = "" + Y.key), Y)
        Z.call(Y, F) && F !== "key" && F !== "__self" && F !== "__source" && (it[F] = Y[F]);
    var Ot = arguments.length - 2;
    if (Ot === 1) it.children = k;
    else if (1 < Ot) {
      for (var tt = Array(Ot), ut = 0; ut < Ot; ut++)
        tt[ut] = arguments[ut + 2];
      it.children = tt;
    }
    if (T && T.defaultProps)
      for (F in Ot = T.defaultProps, Ot)
        it[F] === void 0 && (it[F] = Ot[F]);
    return et(T, yt, it);
  }, ct.createRef = function() {
    return { current: null };
  }, ct.forwardRef = function(T) {
    return { $$typeof: d, render: T };
  }, ct.isValidElement = dt, ct.lazy = function(T) {
    return {
      $$typeof: y,
      _payload: { _status: -1, _result: T },
      _init: vt
    };
  }, ct.memo = function(T, Y) {
    return {
      $$typeof: g,
      type: T,
      compare: Y === void 0 ? null : Y
    };
  }, ct.startTransition = It, ct.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, ct.use = function(T) {
    return j.H.use(T);
  }, ct.useActionState = function(T, Y, k) {
    return j.H.useActionState(T, Y, k);
  }, ct.useCallback = function(T, Y) {
    return j.H.useCallback(T, Y);
  }, ct.useContext = function(T) {
    return j.H.useContext(T);
  }, ct.useDebugValue = function() {
  }, ct.useDeferredValue = function(T, Y) {
    return j.H.useDeferredValue(T, Y);
  }, ct.useEffect = function(T, Y) {
    return j.H.useEffect(T, Y);
  }, ct.useEffectEvent = function(T) {
    return j.H.useEffectEvent(T);
  }, ct.useId = function() {
    return j.H.useId();
  }, ct.useImperativeHandle = function(T, Y, k) {
    return j.H.useImperativeHandle(T, Y, k);
  }, ct.useInsertionEffect = function(T, Y) {
    return j.H.useInsertionEffect(T, Y);
  }, ct.useLayoutEffect = function(T, Y) {
    return j.H.useLayoutEffect(T, Y);
  }, ct.useMemo = function(T, Y) {
    return j.H.useMemo(T, Y);
  }, ct.useOptimistic = function(T, Y) {
    return j.H.useOptimistic(T, Y);
  }, ct.useReducer = function(T, Y, k) {
    return j.H.useReducer(T, Y, k);
  }, ct.useRef = function(T) {
    return j.H.useRef(T);
  }, ct.useState = function(T) {
    return j.H.useState(T);
  }, ct.useSyncExternalStore = function(T, Y, k) {
    return j.H.useSyncExternalStore(
      T,
      Y,
      k
    );
  }, ct.useTransition = function() {
    return j.H.useTransition();
  }, ct.version = "19.3.1", ct;
}
var Bm;
function Zo() {
  return Bm || (Bm = 1, vo.exports = uS()), vo.exports;
}
var Xt = Zo();
const aS = /* @__PURE__ */ nS(Xt);
var yo = { exports: {} }, bi = {}, go = { exports: {} }, So = {};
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
function iS() {
  return Ym || (Ym = 1, (function(_) {
    function a(Q, J) {
      var $ = Q.length;
      Q.push(J);
      t: for (; 0 < $; ) {
        var vt = $ - 1 >>> 1, rt = Q[vt];
        if (0 < r(rt, J))
          Q[vt] = J, Q[$] = rt, $ = vt;
        else break t;
      }
    }
    function c(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function f(Q) {
      if (Q.length === 0) return null;
      var J = Q[0], $ = Q.pop();
      if ($ !== J) {
        Q[0] = $;
        t: for (var vt = 0, rt = Q.length, It = rt >>> 1; vt < It; ) {
          var fe = 2 * (vt + 1) - 1, nt = Q[fe], T = fe + 1, Y = Q[T];
          if (0 > r(nt, $))
            T < rt && 0 > r(Y, nt) ? (Q[vt] = Y, Q[T] = $, vt = T) : (Q[vt] = nt, Q[fe] = $, vt = fe);
          else if (T < rt && 0 > r(Y, $))
            Q[vt] = Y, Q[T] = $, vt = T;
          else break t;
        }
      }
      return J;
    }
    function r(Q, J) {
      var $ = Q.sortIndex - J.sortIndex;
      return $ !== 0 ? $ : Q.id - J.id;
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
    var v = [], g = [], y = 1, S = null, E = 3, D = !1, U = !1, b = !1, N = !1, L = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, X = typeof setImmediate < "u" ? setImmediate : null;
    function V(Q) {
      for (var J = c(g); J !== null; ) {
        if (J.callback === null) f(g);
        else if (J.startTime <= Q)
          f(g), J.sortIndex = J.expirationTime, a(v, J);
        else break;
        J = c(g);
      }
    }
    function q(Q) {
      if (b = !1, V(Q), !U)
        if (c(v) !== null)
          U = !0, W || (W = !0, dt());
        else {
          var J = c(g);
          J !== null && ht(q, J.startTime - Q);
        }
    }
    var W = !1, w = -1, j = 5, Z = -1;
    function et() {
      return N ? !0 : !(_.unstable_now() - Z < j);
    }
    function mt() {
      if (N = !1, W) {
        var Q = _.unstable_now();
        Z = Q;
        var J = !0;
        try {
          t: {
            U = !1, b && (b = !1, G(w), w = -1), D = !0;
            var $ = E;
            try {
              e: {
                for (V(Q), S = c(v); S !== null && !(S.expirationTime > Q && et()); ) {
                  var vt = S.callback;
                  if (typeof vt == "function") {
                    S.callback = null, E = S.priorityLevel;
                    var rt = vt(
                      S.expirationTime <= Q
                    );
                    if (Q = _.unstable_now(), typeof rt == "function") {
                      S.callback = rt, V(Q), J = !0;
                      break e;
                    }
                    S === c(v) && f(v), V(Q);
                  } else f(v);
                  S = c(v);
                }
                if (S !== null) J = !0;
                else {
                  var It = c(g);
                  It !== null && ht(
                    q,
                    It.startTime - Q
                  ), J = !1;
                }
              }
              break t;
            } finally {
              S = null, E = $, D = !1;
            }
            J = void 0;
          }
        } finally {
          J ? dt() : W = !1;
        }
      }
    }
    var dt;
    if (typeof X == "function")
      dt = function() {
        X(mt);
      };
    else if (typeof MessageChannel < "u") {
      var pt = new MessageChannel(), At = pt.port2;
      pt.port1.onmessage = mt, dt = function() {
        At.postMessage(null);
      };
    } else
      dt = function() {
        L(mt, 0);
      };
    function ht(Q, J) {
      w = L(function() {
        Q(_.unstable_now());
      }, J);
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
          var J = 3;
          break;
        default:
          J = E;
      }
      var $ = E;
      E = J;
      try {
        return Q();
      } finally {
        E = $;
      }
    }, _.unstable_requestPaint = function() {
      N = !0;
    }, _.unstable_runWithPriority = function(Q, J) {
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
      var $ = E;
      E = Q;
      try {
        return J();
      } finally {
        E = $;
      }
    }, _.unstable_scheduleCallback = function(Q, J, $) {
      var vt = _.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? vt + $ : vt) : $ = vt, Q) {
        case 1:
          var rt = -1;
          break;
        case 2:
          rt = 250;
          break;
        case 5:
          rt = 1073741823;
          break;
        case 4:
          rt = 1e4;
          break;
        default:
          rt = 5e3;
      }
      return rt = $ + rt, Q = {
        id: y++,
        callback: J,
        priorityLevel: Q,
        startTime: $,
        expirationTime: rt,
        sortIndex: -1
      }, $ > vt ? (Q.sortIndex = $, a(g, Q), c(v) === null && Q === c(g) && (b ? (G(w), w = -1) : b = !0, ht(q, $ - vt))) : (Q.sortIndex = rt, a(v, Q), U || D || (U = !0, W || (W = !0, dt()))), Q;
    }, _.unstable_shouldYield = et, _.unstable_wrapCallback = function(Q) {
      var J = E;
      return function() {
        var $ = E;
        E = J;
        try {
          return Q.apply(this, arguments);
        } finally {
          E = $;
        }
      };
    };
  })(So)), So;
}
var wm;
function fS() {
  return wm || (wm = 1, go.exports = iS()), go.exports;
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
var qm;
function cS() {
  if (qm) return Ee;
  qm = 1;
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
function rS() {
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
  return _(), po.exports = cS(), po.exports;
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
function sS() {
  if (Lm) return bi;
  Lm = 1;
  var _ = fS(), a = Zo(), c = rS();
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
  function N(t) {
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
  var L = null, G = null;
  function X(t, e, l) {
    return t === l ? !0 : t === e ? (L = t, !0) : !1;
  }
  function V(t, e, l) {
    return t === l ? (G = t, !1) : t === e ? (G !== null && (L = t), !0) : !1;
  }
  function q(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function W(t, e, l) {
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
  var w = Object.assign, j = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), et = Symbol.for("react.portal"), mt = Symbol.for("react.fragment"), dt = Symbol.for("react.strict_mode"), pt = Symbol.for("react.profiler"), At = Symbol.for("react.consumer"), ht = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), vt = Symbol.for("react.memo"), rt = Symbol.for("react.lazy"), It = Symbol.for("react.activity"), fe = Symbol.for("react.legacy_hidden"), nt = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), Y = Symbol.for("react.recoverable"), k = Symbol.iterator;
  function F(t) {
    return t === null || typeof t != "object" ? null : (t = k && t[k] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var it = Symbol.for("react.client.reference");
  function yt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === it ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case mt:
        return "Fragment";
      case pt:
        return "Profiler";
      case dt:
        return "StrictMode";
      case J:
        return "Suspense";
      case $:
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
        case ht:
          return t.displayName || "Context";
        case At:
          return (t._context.displayName || "Context") + ".Consumer";
        case Q:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case vt:
          return e = t.displayName || null, e !== null ? e : yt(t.type) || "Memo";
        case rt:
          e = t._payload, t = t._init;
          try {
            return yt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, tt = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ut = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, He = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pt = [], se = -1;
  function Je(t) {
    return { current: t };
  }
  function Ft(t) {
    0 > se || (t.current = Pt[se], Pt[se] = null, se--);
  }
  function ft(t, e) {
    se++, Pt[se] = t.current, t.current = e;
  }
  var Ct = Je(null), Ce = Je(null), ce = Je(null), ve = Je(null);
  function zl(t, e) {
    switch (ft(ce, e), ft(Ce, t), ft(Ct, null), e.nodeType) {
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
    Ft(Ct), ft(Ct, t);
  }
  function Fe() {
    Ft(Ct), Ft(Ce), Ft(ce);
  }
  function Da(t) {
    var e = t.memoizedState;
    e !== null && (_a._currentValue = e.memoizedState, ft(ve, t)), e = Ct.current;
    var l = Q_(e, t.type);
    e !== l && (ft(Ce, t), ft(Ct, l));
  }
  function ji(t) {
    Ce.current === t && (Ft(Ct), Ft(Ce)), ve.current === t && (Ft(ve), _a._currentValue = He);
  }
  var Yc, sh;
  function dn(t) {
    if (Yc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Yc = e && e[1] || "", sh = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Yc + t + sh;
  }
  var wc = !1;
  function qc(t, e) {
    if (!t || wc) return "";
    wc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (K) {
                  var z = K;
                }
                Reflect.construct(t, [], B);
              } else {
                try {
                  B.call();
                } catch (K) {
                  z = K;
                }
                B = !1;
                try {
                  var x = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new t();
                } finally {
                  B && (x !== void 0 ? Object.defineProperty(t.prototype, "props", x) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                z = K;
              }
              (B = t()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (K) {
            if (K && z && typeof K.stack == "string")
              return [K.stack, z.stack];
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
      wc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? dn(l) : "";
  }
  function f1(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return dn(t.type);
      case 16:
        return dn("Lazy");
      case 13:
        return t.child !== e && e !== null ? dn("Suspense Fallback") : dn("Suspense");
      case 19:
        return dn("SuspenseList");
      case 0:
      case 15:
        return qc(t.type, !1);
      case 11:
        return qc(t.type.render, !1);
      case 1:
        return qc(t.type, !0);
      case 31:
        return dn("Activity");
      case 30:
        return dn("ViewTransition");
      default:
        return "";
    }
  }
  function oh(t) {
    try {
      var e = "", l = null;
      do
        e += f1(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Gc = Object.prototype.hasOwnProperty, Lc = _.unstable_scheduleCallback, Xc = _.unstable_cancelCallback, c1 = _.unstable_shouldYield, r1 = _.unstable_requestPaint, ke = _.unstable_now, s1 = _.unstable_getCurrentPriorityLevel, hh = _.unstable_ImmediatePriority, dh = _.unstable_UserBlockingPriority, Vi = _.unstable_NormalPriority, o1 = _.unstable_LowPriority, _h = _.unstable_IdlePriority, h1 = _.log, d1 = _.unstable_setDisableYieldValue, Ca = null, We = null;
  function _n(t) {
    if (typeof h1 == "function" && d1(t), We && typeof We.setStrictMode == "function")
      try {
        We.setStrictMode(Ca, t);
      } catch {
      }
  }
  var $e = Math.clz32 ? Math.clz32 : v1, _1 = Math.log, m1 = Math.LN2;
  function v1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (_1(t) / m1 | 0) | 0;
  }
  var Qi = 256, Zi = 262144, Ki = 4194304;
  function Wn(t) {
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
    return m !== 0 ? (n = m & ~i, n !== 0 ? u = Wn(n) : (o &= m, o !== 0 ? u = Wn(o) : l || (l = m & ~t, l !== 0 && (u = Wn(l))))) : (m = n & ~i, m !== 0 ? u = Wn(m) : o !== 0 ? u = Wn(o) : l || (l = n & ~t, l !== 0 && (u = Wn(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & i) === 0 && (i = u & -u, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function xa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function mh(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - $e(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function y1(t, e) {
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
  function vh() {
    var t = Ki;
    return Ki <<= 1, (Ki & 62914560) === 0 && (Ki = 4194304), t;
  }
  function jc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Na(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function g1(t, e, l, n, u, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, p = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var R = 31 - $e(l), B = 1 << R;
      m[R] = 0, p[R] = -1;
      var z = M[R];
      if (z !== null)
        for (M[R] = null, R = 0; R < z.length; R++) {
          var x = z[R];
          x !== null && (x.lane &= -536870913);
        }
      l &= ~B;
    }
    n !== 0 && yh(t, n, 0), i !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function yh(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - $e(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function gh(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - $e(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function Sh(t, e) {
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
  function ph() {
    var t = ut.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Mm(t.type));
  }
  function Th(t, e) {
    var l = ut.p;
    try {
      return ut.p = t, e();
    } finally {
      ut.p = l;
    }
  }
  var Jl = Math.random().toString(36).slice(2), ye = "__reactFiber$" + Jl, Be = "__reactProps$" + Jl, Du = "__reactContainer$" + Jl, bh = "__reactEvents$" + Jl, S1 = "__reactListeners$" + Jl, p1 = "__reactHandles$" + Jl, Eh = "__reactResources$" + Jl, Ra = "__reactMarker$" + Jl, Fi = "__reactLoad$" + Jl;
  function ki(t) {
    delete t[ye], delete t[Be], delete t[S1], delete t[p1];
  }
  function $n(t) {
    var e;
    if (e = t[ye]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Du] || l[ye]) {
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
  function Cu(t) {
    if (t = t[ye] || t[Du]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Ua(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function xu(t) {
    var e = t[Eh];
    return e || (e = t[Eh] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function oe(t) {
    t[Ra] = !0;
  }
  function Oh(t) {
    t[Fi] = void 0;
  }
  var zh = /* @__PURE__ */ new Set(), Ah = {};
  function In(t, e) {
    Nu(t, e), Nu(t + "Capture", e);
  }
  function Nu(t, e) {
    for (Ah[t] = e, t = 0; t < e.length; t++)
      zh.add(e[t]);
  }
  var T1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Mh = {}, Dh = {};
  function b1(t) {
    return Gc.call(Dh, t) ? !0 : Gc.call(Mh, t) ? !1 : T1.test(t) ? Dh[t] = !0 : (Mh[t] = !0, !1);
  }
  var Mt = !1;
  function Ch() {
    var t = Mt;
    return Mt = !1, t;
  }
  function Wi(t, e, l) {
    if (b1(e))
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
  function Ie(t) {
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
  function xh(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function E1(t, e, l) {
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
      var e = xh(t) ? "checked" : "value";
      t._valueTracker = E1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Nh(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = xh(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var O1 = /[\n"\\]/g;
  function dl(t) {
    return t.replace(
      O1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Kc(t, e, l, n, u, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ie(e)) : t.value !== "" + Ie(e) && (t.value = "" + Ie(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Jc(t, Ie(t.value)) : Jc(t, Ie(e)) : l != null ? Jc(t, Ie(l)) : n != null && t.removeAttribute("value"), u == null && i != null && (t.defaultChecked = !!i), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Ie(m) : t.removeAttribute("name");
  }
  function Rh(t, e, l, n, u, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Zc(t);
        return;
      }
      l = l != null ? "" + Ie(l) : "", e = e != null ? "" + Ie(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Zc(t);
  }
  function Jc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ru(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < l.length; u++)
        e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        u = e.hasOwnProperty("$" + t[l].value), t[l].selected !== u && (t[l].selected = u), u && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ie(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Uh(t, e, l) {
    if (e != null && (e = "" + Ie(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ie(l) : "";
  }
  function Hh(t, e, l, n) {
    if (e == null) {
      if (n != null) {
        if (l != null) throw Error(f(92));
        if (Ot(n)) {
          if (1 < n.length) throw Error(f(93));
          n = n[0];
        }
        l = n;
      }
      l == null && (l = ""), e = l;
    }
    l = Ie(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Zc(t);
  }
  function Uu(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var z1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Bh(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || z1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function Yh(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Mt = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (Bh(t, u, n), Mt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && Bh(t, i, e[i]);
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
  var A1 = /* @__PURE__ */ new Map([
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
  ]), M1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ii(t) {
    return M1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Rl() {
  }
  var kc = null;
  function Wc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Hu = null, Bu = null;
  function wh(t) {
    var e = Cu(t);
    if (e && (t = e.stateNode)) {
      var l = t[Be] || null;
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
                var u = n[Be] || null;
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
              n = l[e], n.form === t.form && Nh(n);
          }
          break t;
        case "textarea":
          Uh(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ru(t, !!l.multiple, e, !1);
      }
    }
  }
  var $c = !1;
  function qh(t, e, l) {
    if ($c) return t(e, l);
    $c = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if ($c = !1, (Hu !== null || Bu !== null) && (Pf(), Hu && (e = Hu, t = Bu, Bu = Hu = null, wh(e), t)))
        for (e = 0; e < t.length; e++) wh(t[e]);
    }
  }
  function Ha(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Be] || null;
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
      var Ba = {};
      Object.defineProperty(Ba, "passive", {
        get: function() {
          Ic = !0;
        }
      }), window.addEventListener("test", Ba, Ba), window.removeEventListener("test", Ba, Ba);
    } catch {
      Ic = !1;
    }
  var mn = null, Pc = null, Pi = null;
  function Gh() {
    if (Pi) return Pi;
    var t, e = Pc, l = e.length, n, u = "value" in mn ? mn.value : mn.textContent, i = u.length;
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
  function Lh() {
    return !1;
  }
  function xe(t) {
    function e(l, n, u, i, o) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ef : Lh, this.isPropagationStopped = Lh, this;
    }
    return w(e.prototype, {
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
  var vn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, lf = xe(vn), Ya = w({}, vn, { view: 0, detail: 0 }), D1 = xe(Ya), tr, er, wa, nf = w({}, Ya, {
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
  }), Xh = xe(nf), C1 = w({}, nf, { dataTransfer: 0 }), x1 = xe(C1), N1 = w({}, Ya, { relatedTarget: 0 }), lr = xe(N1), R1 = w({}, vn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), U1 = xe(R1), H1 = w({}, vn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), B1 = xe(H1), Y1 = w({}, vn, { data: 0 }), jh = xe(Y1), w1 = {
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
  }, q1 = {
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
  }, G1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function L1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = G1[t]) ? !!e[t] : !1;
  }
  function nr() {
    return L1;
  }
  var X1 = w({}, Ya, {
    key: function(t) {
      if (t.key) {
        var e = w1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = tf(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? q1[t.keyCode] || "Unidentified" : "";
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
  }), j1 = xe(X1), V1 = w({}, nf, {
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
  }), Vh = xe(V1), Q1 = w({}, vn, { submitter: 0 }), Z1 = xe(Q1), K1 = w({}, Ya, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: nr
  }), J1 = xe(K1), F1 = w({}, vn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), k1 = xe(F1), W1 = w({}, nf, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $1 = xe(W1), I1 = w({}, vn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), P1 = xe(I1), ty = [9, 13, 27, 32], ur = kl && "CompositionEvent" in window, qa = null;
  kl && "documentMode" in document && (qa = document.documentMode);
  var ey = kl && "TextEvent" in window && !qa, Qh = kl && (!ur || qa && 8 < qa && 11 >= qa), Zh = " ", Kh = !1;
  function Jh(t, e) {
    switch (t) {
      case "keyup":
        return ty.indexOf(e.keyCode) !== -1;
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
  function Fh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Yu = !1;
  function ly(t, e) {
    switch (t) {
      case "compositionend":
        return Fh(e);
      case "keypress":
        return e.which !== 32 ? null : (Kh = !0, Zh);
      case "textInput":
        return t = e.data, t === Zh && Kh ? null : t;
      default:
        return null;
    }
  }
  function ny(t, e) {
    if (Yu)
      return t === "compositionend" || !ur && Jh(t, e) ? (t = Gh(), Pi = Pc = mn = null, Yu = !1, t) : null;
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
        return Qh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var uy = {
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
  function kh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!uy[t.type] : e === "textarea";
  }
  function Wh(t, e, l, n) {
    Hu ? Bu ? Bu.push(n) : Bu = [n] : Hu = n, e = ac(e, "onChange"), 0 < e.length && (l = new lf(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Ga = null, La = null;
  function ay(t) {
    w_(t, 0);
  }
  function uf(t) {
    var e = Ua(t);
    if (Nh(e)) return t;
  }
  function $h(t, e) {
    if (t === "change") return e;
  }
  var Ih = !1;
  if (kl) {
    var ar;
    if (kl) {
      var ir = "oninput" in document;
      if (!ir) {
        var Ph = document.createElement("div");
        Ph.setAttribute("oninput", "return;"), ir = typeof Ph.oninput == "function";
      }
      ar = ir;
    } else ar = !1;
    Ih = ar && (!document.documentMode || 9 < document.documentMode);
  }
  function t0() {
    Ga && (Ga.detachEvent("onpropertychange", e0), La = Ga = null);
  }
  function e0(t) {
    if (t.propertyName === "value" && uf(La)) {
      var e = [];
      Wh(
        e,
        La,
        t,
        Wc(t)
      ), qh(ay, e);
    }
  }
  function iy(t, e, l) {
    t === "focusin" ? (t0(), Ga = e, La = l, Ga.attachEvent("onpropertychange", e0)) : t === "focusout" && t0();
  }
  function fy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return uf(La);
  }
  function cy(t, e) {
    if (t === "click") return uf(e);
  }
  function ry(t, e) {
    if (t === "input" || t === "change")
      return uf(e);
  }
  function sy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Pe = typeof Object.is == "function" ? Object.is : sy;
  function Xa(t, e) {
    if (Pe(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!Gc.call(e, u) || !Pe(t[u], e[u]))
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
  function l0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function n0(t, e) {
    var l = l0(t);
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
      l = l0(l);
    }
  }
  function u0(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? u0(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function a0(t) {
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
  var oy = kl && "documentMode" in document && 11 >= document.documentMode, wu = null, rr = null, ja = null, sr = !1;
  function i0(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    sr || wu == null || wu !== fr(n) || (n = wu, "selectionStart" in n && cr(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), ja && Xa(ja, n) || (ja = n, n = ac(rr, "onSelect"), 0 < n.length && (e = new lf(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = wu)));
  }
  function Pn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var qu = {
    animationend: Pn("Animation", "AnimationEnd"),
    animationiteration: Pn("Animation", "AnimationIteration"),
    animationstart: Pn("Animation", "AnimationStart"),
    transitionrun: Pn("Transition", "TransitionRun"),
    transitionstart: Pn("Transition", "TransitionStart"),
    transitioncancel: Pn("Transition", "TransitionCancel"),
    transitionend: Pn("Transition", "TransitionEnd")
  }, or = {}, f0 = {};
  kl && (f0 = document.createElement("div").style, "AnimationEvent" in window || (delete qu.animationend.animation, delete qu.animationiteration.animation, delete qu.animationstart.animation), "TransitionEvent" in window || delete qu.transitionend.transition);
  function tu(t) {
    if (or[t]) return or[t];
    if (!qu[t]) return t;
    var e = qu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in f0)
        return or[t] = e[l];
    return t;
  }
  var c0 = tu("animationend"), r0 = tu("animationiteration"), s0 = tu("animationstart"), hy = tu("transitionrun"), dy = tu("transitionstart"), _y = tu("transitioncancel"), o0 = tu("transitionend"), h0 = /* @__PURE__ */ new Map(), hr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  hr.push("scrollEnd");
  function Al(t, e) {
    h0.set(t, e), In(e, [t]);
  }
  var my = 0;
  function Wl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = xl.identifierPrefix;
    var l = my++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function d0(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = ua;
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
    return t = d0(t), e = d0(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  }, _l = [], Gu = 0, dr = 0;
  function ff() {
    for (var t = Gu, e = dr = Gu = 0; e < t; ) {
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
      i !== 0 && _0(l, u, i);
    }
  }
  function cf(t, e, l, n) {
    _l[Gu++] = t, _l[Gu++] = e, _l[Gu++] = l, _l[Gu++] = n, dr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function _r(t, e, l, n) {
    return cf(t, e, l, n), rf(t);
  }
  function eu(t, e) {
    return cf(t, null, null, e), rf(t);
  }
  function _0(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (u = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, u && e !== null && (u = 31 - $e(l), t = i.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function rf(t) {
    if (50 < si)
      throw si = 0, If = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Lu = {};
  function vy(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ye(t, e, l, n) {
    return new vy(t, e, l, n);
  }
  function mr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Il(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ye(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function m0(t, e) {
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
      o = Qg(
        t,
        l,
        Ct.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case It:
          return t = Ye(31, l, e, u), t.elementType = It, t.lanes = i, t;
        case mt:
          return lu(l.children, u, i, e);
        case dt:
          o = 8, u |= 24;
          break;
        case pt:
          return t = Ye(12, l, e, u | 2), t.elementType = pt, t.lanes = i, t;
        case J:
          return t = Ye(13, l, e, u), t.elementType = J, t.lanes = i, t;
        case $:
          return t = Ye(19, l, e, u), t.elementType = $, t.lanes = i, t;
        case fe:
        case T:
          return t = u | 32, t = Ye(30, l, e, t), t.elementType = T, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case ht:
                o = 10;
                break t;
              case At:
                o = 9;
                break t;
              case Q:
                o = 11;
                break t;
              case vt:
                o = 14;
                break t;
              case rt:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Ye(o, l, e, u), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function lu(t, e, l, n) {
    return t = Ye(7, t, n, e), t.lanes = l, t;
  }
  function vr(t, e, l) {
    return t = Ye(6, t, null, e), t.lanes = l, t;
  }
  function v0(t) {
    var e = Ye(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function yr(t, e, l) {
    return e = Ye(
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
  var y0 = /* @__PURE__ */ new WeakMap();
  function ml(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = y0.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: oh(e)
      }, y0.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: oh(e)
    };
  }
  var Xu = [], ju = 0, of = null, Va = 0, vl = [], yl = 0, yn = null, Ul = 1, Hl = "";
  function Pl(t, e) {
    Xu[ju++] = Va, Xu[ju++] = of, of = t, Va = e;
  }
  function g0(t, e, l) {
    vl[yl++] = Ul, vl[yl++] = Hl, vl[yl++] = yn, yn = t;
    var n = Ul;
    t = Hl;
    var u = 32 - $e(n) - 1;
    n &= ~(1 << u), l += 1;
    var i = 32 - $e(e) + u;
    if (30 < i) {
      var o = u - u % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, u -= o, Ul = 1 << 32 - $e(e) + u | l << u | n, Hl = i + t;
    } else
      Ul = 1 << i | l << u | n, Hl = t;
  }
  function hf(t) {
    t.return !== null && (Pl(t, 1), g0(t, 1, 0));
  }
  function gr(t) {
    for (; t === of; )
      of = Xu[--ju], Xu[ju] = null, Va = Xu[--ju], Xu[ju] = null;
    for (; t === yn; )
      yn = vl[--yl], vl[yl] = null, Hl = vl[--yl], vl[yl] = null, Ul = vl[--yl], vl[yl] = null;
  }
  function S0(t, e) {
    vl[yl++] = Ul, vl[yl++] = Hl, vl[yl++] = yn, Ul = e.id, Hl = e.overflow, yn = t;
  }
  var he = null, qt = null, _t = !1, gn = null, gl = !1, Sr = Error(f(519));
  function Sn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Qa(ml(e, t)), Sr;
  }
  function p0(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[ye] = t, e[Be] = n, l) {
      case "dialog":
        St("cancel", e), St("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        St("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < hi.length; l++)
          St(hi[l], e);
        break;
      case "source":
        St("error", e);
        break;
      case "img":
      case "image":
      case "link":
        St("error", e), St("load", e);
        break;
      case "details":
        St("toggle", e);
        break;
      case "input":
        St("invalid", e), Rh(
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
        St("invalid", e);
        break;
      case "textarea":
        St("invalid", e), Hh(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || X_(e.textContent, l) ? (n.popover != null && (St("beforetoggle", e), St("toggle", e)), n.onScroll != null && St("scroll", e), n.onScrollEnd != null && St("scrollend", e), n.onClick != null && (e.onclick = Rl), e = !0) : e = !1, e || Sn(t, !0);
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
  function Vu(t) {
    if (t !== he) return !1;
    if (!_t) return df(t), _t = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || ks(t.type, t.memoizedProps)), l = !l), l && qt && Sn(t), df(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = im(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = im(t);
    } else
      e === 27 ? (e = qt, Bn(t.type) ? (t = uo, uo = null, qt = t) : qt = e) : qt = he ? pl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function nu() {
    qt = he = null, _t = !1;
  }
  function pr() {
    var t = gn;
    return t !== null && (Ge === null ? Ge = t : Ge.push.apply(
      Ge,
      t
    ), gn = null), t;
  }
  function Qa(t) {
    gn === null ? gn = [t] : gn.push(t);
  }
  var Tr = Je(null), uu = null, tn = null;
  function pn(t, e, l) {
    ft(Tr, e._currentValue), e._currentValue = l;
  }
  function en(t) {
    t._currentValue = Tr.current, Ft(Tr);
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
  function au(t, e, l, n) {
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
          Pe(u.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (u === ve.current) {
        if (o = u.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(_a) : t = [_a]);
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
      if (!Pe(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function iu(t) {
    uu = t, tn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ge(t) {
    return T0(uu, t);
  }
  function vf(t, e) {
    return uu === null && iu(t), T0(t, e);
  }
  function T0(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, tn === null) {
      if (t === null) throw Error(f(308));
      tn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else tn = tn.next = e;
    return l;
  }
  var yy = typeof AbortController < "u" ? AbortController : function() {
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
  }, gy = _.unstable_scheduleCallback, Sy = _.unstable_NormalPriority, le = {
    $$typeof: ht,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Er() {
    return {
      controller: new yy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Za(t) {
    t.refCount--, t.refCount === 0 && gy(Sy, function() {
      t.controller.abort();
    });
  }
  function b0(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Ka = null;
  function py(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ja = null, Or = 0, fu = 0, Qu = null;
  function Ty(t, e) {
    if (Ja === null) {
      var l = Ja = [];
      Or = 0, fu = Ls(), Qu = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Or++, e.then(E0, E0), e;
  }
  function E0() {
    if (--Or === 0 && (Ka = null, Ja !== null)) {
      Qu !== null && (Qu.status = "fulfilled");
      var t = Ja;
      Ja = null, fu = 0, Qu = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function by(t, e) {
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
  var O0 = tt.S;
  tt.S = function(t, e) {
    if (v_ = ke(), typeof e == "object" && e !== null && typeof e.then == "function" && Ty(t, e), Ka !== null)
      for (var l = ca; l !== null; )
        b0(l, Ka), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = ca; n !== null; )
        b0(n, l), n = n.next;
      if (fu !== 0) {
        n = Ka, n === null && (n = Ka = []);
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    O0 !== null && O0(t, e);
  };
  var cu = Je(null);
  function zr() {
    var t = cu.current;
    return t !== null ? t : Yt.pooledCache;
  }
  function yf(t, e) {
    e === null ? ft(cu, cu.current) : ft(cu, e.pool);
  }
  function z0() {
    var t = zr();
    return t === null ? null : { parent: le._currentValue, pool: t };
  }
  var Zu = Error(f(460)), Ar = Error(f(474)), gf = Error(f(542)), Sf = { then: function() {
  } };
  function A0(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function M0(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Rl, Rl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, C0(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Rl, Rl);
        else {
          if (t = Yt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, C0(t), t;
        }
        throw su = e, Zu;
    }
  }
  function ru(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (su = l, Zu) : l;
    }
  }
  var su = null;
  function D0() {
    if (su === null) throw Error(f(459));
    var t = su;
    return su = null, t;
  }
  function C0(t) {
    if (t === Zu || t === gf)
      throw Error(f(483));
  }
  var Ku = null, Fa = 0;
  function pf(t) {
    var e = Fa;
    return Fa += 1, Ku === null && (Ku = []), M0(Ku, t, e);
  }
  function Tn(t, e) {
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
  function x0(t) {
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
    function m(A, O, C, H) {
      return O === null || O.tag !== 6 ? (O = vr(C, A.mode, H), O.return = A, O) : (O = u(O, C), O.return = A, O);
    }
    function p(A, O, C, H) {
      var I = C.type;
      return I === mt ? (A = R(
        A,
        O,
        C.props.children,
        H,
        C.key
      ), Tn(A, C), A) : O !== null && (O.elementType === I || typeof I == "object" && I !== null && I.$$typeof === rt && ru(I) === O.type) ? (O = u(O, C.props), Tn(O, C), O.return = A, O) : (O = sf(
        C.type,
        C.key,
        C.props,
        null,
        A.mode,
        H
      ), Tn(O, C), O.return = A, O);
    }
    function M(A, O, C, H) {
      return O === null || O.tag !== 4 || O.stateNode.containerInfo !== C.containerInfo || O.stateNode.implementation !== C.implementation ? (O = yr(C, A.mode, H), O.return = A, O) : (O = u(O, C.children || []), O.return = A, O);
    }
    function R(A, O, C, H, I) {
      return O === null || O.tag !== 7 ? (O = lu(
        C,
        A.mode,
        H,
        I
      ), O.return = A, O) : (O = u(O, C), O.return = A, O);
    }
    function B(A, O, C) {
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
            ), Tn(C, O), C.return = A, C;
          case et:
            return O = yr(
              O,
              A.mode,
              C
            ), O.return = A, O;
          case rt:
            return O = ru(O), B(A, O, C);
        }
        if (Ot(O) || F(O))
          return O = lu(
            O,
            A.mode,
            C,
            null
          ), O.return = A, O;
        if (typeof O.then == "function")
          return B(A, pf(O), C);
        if (O.$$typeof === ht)
          return B(
            A,
            vf(A, O),
            C
          );
        Tf(A, O);
      }
      return null;
    }
    function z(A, O, C, H) {
      var I = O !== null ? O.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return I !== null ? null : m(A, O, "" + C, H);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            return C.key === I ? p(A, O, C, H) : null;
          case et:
            return C.key === I ? M(A, O, C, H) : null;
          case rt:
            return C = ru(C), z(A, O, C, H);
        }
        if (Ot(C) || F(C))
          return I !== null ? null : R(A, O, C, H, null);
        if (typeof C.then == "function")
          return z(
            A,
            O,
            pf(C),
            H
          );
        if (C.$$typeof === ht)
          return z(
            A,
            O,
            vf(A, C),
            H
          );
        Tf(A, C);
      }
      return null;
    }
    function x(A, O, C, H, I) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(C) || null, m(O, A, "" + H, I);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Z:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, p(O, A, H, I);
          case et:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, M(O, A, H, I);
          case rt:
            return H = ru(H), x(
              A,
              O,
              C,
              H,
              I
            );
        }
        if (Ot(H) || F(H))
          return A = A.get(C) || null, R(O, A, H, I, null);
        if (typeof H.then == "function")
          return x(
            A,
            O,
            C,
            pf(H),
            I
          );
        if (H.$$typeof === ht)
          return x(
            A,
            O,
            C,
            vf(O, H),
            I
          );
        Tf(O, H);
      }
      return null;
    }
    function K(A, O, C, H) {
      for (var I = null, bt = null, lt = O, at = O = 0, ae = null; lt !== null && at < C.length; at++) {
        lt.index > at ? (ae = lt, lt = null) : ae = lt.sibling;
        var zt = z(
          A,
          lt,
          C[at],
          H
        );
        if (zt === null) {
          lt === null && (lt = ae);
          break;
        }
        t && lt && zt.alternate === null && e(A, lt), O = i(zt, O, at), bt === null ? I = zt : bt.sibling = zt, bt = zt, lt = ae;
      }
      if (at === C.length)
        return l(A, lt), _t && Pl(A, at), I;
      if (lt === null) {
        for (; at < C.length; at++)
          lt = B(A, C[at], H), lt !== null && (O = i(
            lt,
            O,
            at
          ), bt === null ? I = lt : bt.sibling = lt, bt = lt);
        return _t && Pl(A, at), I;
      }
      for (lt = n(lt); at < C.length; at++)
        ae = x(
          lt,
          A,
          at,
          C[at],
          H
        ), ae !== null && (t && (zt = ae.alternate, zt !== null && lt.delete(zt.key === null ? at : zt.key)), O = i(
          ae,
          O,
          at
        ), bt === null ? I = ae : bt.sibling = ae, bt = ae);
      return t && lt.forEach(function(Ln) {
        return e(A, Ln);
      }), _t && Pl(A, at), I;
    }
    function P(A, O, C, H) {
      if (C == null) throw Error(f(151));
      for (var I = null, bt = null, lt = O, at = O = 0, ae = null, zt = C.next(); lt !== null && !zt.done; at++, zt = C.next()) {
        lt.index > at ? (ae = lt, lt = null) : ae = lt.sibling;
        var Ln = z(A, lt, zt.value, H);
        if (Ln === null) {
          lt === null && (lt = ae);
          break;
        }
        t && lt && Ln.alternate === null && e(A, lt), O = i(Ln, O, at), bt === null ? I = Ln : bt.sibling = Ln, bt = Ln, lt = ae;
      }
      if (zt.done)
        return l(A, lt), _t && Pl(A, at), I;
      if (lt === null) {
        for (; !zt.done; at++, zt = C.next())
          zt = B(A, zt.value, H), zt !== null && (O = i(zt, O, at), bt === null ? I = zt : bt.sibling = zt, bt = zt);
        return _t && Pl(A, at), I;
      }
      for (lt = n(lt); !zt.done; at++, zt = C.next())
        zt = x(lt, A, at, zt.value, H), zt !== null && (t && (ae = zt.alternate, ae !== null && lt.delete(
          ae.key === null ? at : ae.key
        )), O = i(zt, O, at), bt === null ? I = zt : bt.sibling = zt, bt = zt);
      return t && lt.forEach(function(lS) {
        return e(A, lS);
      }), _t && Pl(A, at), I;
    }
    function ot(A, O, C, H) {
      if (typeof C == "object" && C !== null && C.type === mt && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Z:
            t: {
              for (var I = C.key; O !== null; ) {
                if (O.key === I) {
                  if (I = C.type, I === mt) {
                    if (O.tag === 7) {
                      l(
                        A,
                        O.sibling
                      ), H = u(
                        O,
                        C.props.children
                      ), Tn(H, C), H.return = A, A = H;
                      break t;
                    }
                  } else if (O.elementType === I || typeof I == "object" && I !== null && I.$$typeof === rt && ru(I) === O.type) {
                    l(
                      A,
                      O.sibling
                    ), H = u(O, C.props), Tn(H, C), H.return = A, A = H;
                    break t;
                  }
                  l(A, O);
                  break;
                } else e(A, O);
                O = O.sibling;
              }
              C.type === mt ? (H = lu(
                C.props.children,
                A.mode,
                H,
                C.key
              ), Tn(H, C), H.return = A, A = H) : (H = sf(
                C.type,
                C.key,
                C.props,
                null,
                A.mode,
                H
              ), Tn(H, C), H.return = A, A = H);
            }
            return o(A);
          case et:
            t: {
              for (I = C.key; O !== null; ) {
                if (O.key === I)
                  if (O.tag === 4 && O.stateNode.containerInfo === C.containerInfo && O.stateNode.implementation === C.implementation) {
                    l(
                      A,
                      O.sibling
                    ), H = u(O, C.children || []), H.return = A, A = H;
                    break t;
                  } else {
                    l(A, O);
                    break;
                  }
                else e(A, O);
                O = O.sibling;
              }
              H = yr(C, A.mode, H), H.return = A, A = H;
            }
            return o(A);
          case rt:
            return C = ru(C), ot(
              A,
              O,
              C,
              H
            );
        }
        if (Ot(C))
          return K(
            A,
            O,
            C,
            H
          );
        if (F(C)) {
          if (I = F(C), typeof I != "function") throw Error(f(150));
          return C = I.call(C), P(
            A,
            O,
            C,
            H
          );
        }
        if (typeof C.then == "function")
          return ot(
            A,
            O,
            pf(C),
            H
          );
        if (C.$$typeof === ht)
          return ot(
            A,
            O,
            vf(A, C),
            H
          );
        Tf(A, C);
      }
      return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, O !== null && O.tag === 6 ? (l(A, O.sibling), H = u(O, C), H.return = A, A = H) : (l(A, O), H = vr(C, A.mode, H), H.return = A, A = H), o(A)) : l(A, O);
    }
    return function(A, O, C, H) {
      try {
        Fa = 0;
        var I = ot(
          A,
          O,
          C,
          H
        );
        return Ku = null, I;
      } catch (lt) {
        if (lt === Zu || lt === gf) throw lt;
        var bt = Ye(29, lt, null, A.mode);
        return bt.lanes = H, bt.return = A, bt;
      } finally {
      }
    };
  }
  var ou = x0(!0), N0 = x0(!1), bn = !1;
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
  function En(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function On(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (Dt & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = rf(t), _0(t, null, l), e;
    }
    return cf(t, n, e, l), rf(t);
  }
  function ka(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, gh(t, l);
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
  var xr = !1;
  function Wa() {
    if (xr) {
      var t = Qu;
      if (t !== null) throw t;
    }
  }
  function $a(t, e, l, n) {
    xr = !1;
    var u = t.updateQueue;
    bn = !1;
    var i = u.firstBaseUpdate, o = u.lastBaseUpdate, m = u.shared.pending;
    if (m !== null) {
      u.shared.pending = null;
      var p = m, M = p.next;
      p.next = null, o === null ? i = M : o.next = M, o = p;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== o && (m === null ? R.firstBaseUpdate = M : m.next = M, R.lastBaseUpdate = p));
    }
    if (i !== null) {
      var B = u.baseState;
      o = 0, R = M = p = null, m = i;
      do {
        var z = m.lane & -536870913, x = z !== m.lane;
        if (x ? (Tt & z) === z : (n & z) === z) {
          z !== 0 && z === fu && (xr = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, P = m;
            z = e;
            var ot = l;
            switch (P.tag) {
              case 1:
                if (K = P.payload, typeof K == "function") {
                  B = K.call(ot, B, z);
                  break t;
                }
                B = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = P.payload, z = typeof K == "function" ? K.call(ot, B, z) : K, z == null) break t;
                B = w({}, B, z);
                break t;
              case 2:
                bn = !0;
            }
          }
          z = m.callback, z !== null && (t.flags |= 64, x && (t.flags |= 8192), x = u.callbacks, x === null ? u.callbacks = [z] : x.push(z));
        } else
          x = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (M = R = x, p = B) : R = R.next = x, o |= z;
        if (m = m.next, m === null) {
          if (m = u.shared.pending, m === null)
            break;
          x = m, m = x.next, x.next = null, u.lastBaseUpdate = x, u.shared.pending = null;
        }
      } while (!0);
      R === null && (p = B), u.baseState = p, u.firstBaseUpdate = M, u.lastBaseUpdate = R, i === null && (u.shared.lanes = 0), Nn |= o, t.lanes = o, t.memoizedState = B;
    }
  }
  function R0(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function U0(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        R0(l[t], e);
  }
  var zn = Je(null), bf = Je(0);
  function H0(t, e) {
    t = fn, ft(bf, t), ft(zn, e), fn = t | e.baseLanes;
  }
  function Nr() {
    ft(bf, fn), ft(zn, zn.current);
  }
  function Rr() {
    fn = bf.current, Ft(zn), Ft(bf);
  }
  var Se = Je(null), ze = null;
  function An(t) {
    var e = t.alternate;
    ft(pe, pe.current & 1), ft(Se, t), ze === null && (e === null || zn.current !== null || e.memoizedState !== null) && (ze = t);
  }
  function Ur(t) {
    ft(pe, pe.current), ft(Se, t), ze === null && (ze = t);
  }
  function B0(t) {
    t.tag === 22 ? (ft(pe, pe.current), ft(Se, t), ze === null && (ze = t)) : Mn();
  }
  function Mn() {
    ft(pe, pe.current), ft(Se, Se.current);
  }
  function tl(t) {
    Ft(Se), ze === t && (ze = null), Ft(pe);
  }
  var pe = Je(0);
  function Ia(t, e) {
    ft(Se, Se.current), ft(pe, e);
  }
  function Hr(t) {
    Ft(pe), Ft(Se), ze === t && (ze = null);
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
  var ln = 0, st = null, Ht = null, ne = null, Of = !1, Ju = !1, hu = !1, zf = 0, Pa = 0, Fu = null, Ey = 0;
  function kt() {
    throw Error(f(321));
  }
  function Br(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Pe(t[l], e[l])) return !1;
    return !0;
  }
  function Yr(t, e, l, n, u, i) {
    return ln = i, st = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, tt.H = t === null || t.memoizedState === null ? gd : Sd, hu = !1, i = l(n, u), hu = !1, Ju && (i = w0(
      e,
      l,
      n,
      u
    )), Y0(t), i;
  }
  function Y0(t) {
    tt.H = Rf;
    var e = Ht !== null && Ht.next !== null;
    if (ln = 0, ne = Ht = st = null, Of = !1, Pa = 0, Fu = null, e) throw Error(f(300));
    t === null || ue || (t = t.dependencies, t !== null && mf(t) && (ue = !0));
  }
  function w0(t, e, l, n) {
    st = t;
    var u = 0;
    do {
      if (Ju && (Fu = null), Pa = 0, Ju = !1, 25 <= u) throw Error(f(301));
      if (u += 1, ne = Ht = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      tt.H = Ny, i = e(l, n);
    } while (Ju);
    return i;
  }
  function Oy() {
    var t = tt.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ti(e) : e, t = t.useState()[0], (Ht !== null ? Ht.memoizedState : null) !== t && (st.flags |= 1024), e;
  }
  function wr() {
    var t = zf !== 0;
    return zf = 0, t;
  }
  function qr(t, e, l) {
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
    ln = 0, ne = Ht = st = null, Ju = !1, Pa = zf = 0, Fu = null;
  }
  function Ne() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ne === null ? st.memoizedState = ne = t : ne = ne.next = t, ne;
  }
  function te() {
    if (Ht === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ht.next;
    var e = ne === null ? st.memoizedState : ne.next;
    if (e !== null)
      ne = e, Ht = t;
    else {
      if (t === null)
        throw st.alternate === null ? Error(f(467)) : Error(f(310));
      Ht = t, t = {
        memoizedState: Ht.memoizedState,
        baseState: Ht.baseState,
        baseQueue: Ht.baseQueue,
        queue: Ht.queue,
        next: null
      }, ne === null ? st.memoizedState = ne = t : ne = ne.next = t;
    }
    return ne;
  }
  function Af() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ti(t) {
    var e = Pa;
    return Pa += 1, Fu === null && (Fu = []), t = M0(Fu, t, e), e = st, (ne === null ? e.memoizedState : ne.next) === null && (e = e.alternate, tt.H = e === null || e.memoizedState === null ? gd : Sd), t;
  }
  function Mf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ti(t);
      if (t.$$typeof === Y) return;
      if (t.$$typeof === ht) return ge(t);
    }
    throw Error(f(438, String(t)));
  }
  function Lr(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Af(), st.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = nt;
    return e.index++, l;
  }
  function nn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Df(t) {
    var e = te();
    return Xr(e, Ht, t);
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
        var B = M.lane & -536870913;
        if (B !== M.lane ? (Tt & B) === B : (ln & B) === B) {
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
            }), B === fu && (R = !0);
          else if ((ln & z) === z) {
            M = M.next, z === fu && (R = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, p === null ? (m = p = B, o = i) : p = p.next = B, st.lanes |= z, Nn |= z;
          B = M.action, hu && l(i, B), i = M.hasEagerState ? M.eagerState : l(i, B);
        } else
          z = {
            lane: B,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, p === null ? (m = p = z, o = i) : p = p.next = z, st.lanes |= B, Nn |= B;
        M = M.next;
      } while (M !== null && M !== e);
      if (p === null ? o = i : p.next = m, !Pe(i, t.memoizedState) && (ue = !0, R && (l = Qu, l !== null)))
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
      Pe(i, e.memoizedState) || (ue = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function q0(t, e, l) {
    var n = st, u = te(), i = _t;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Pe(
      (Ht || u).memoizedState,
      l
    );
    if (o && (u.memoizedState = l, ue = !0), u = u.queue, Zr(X0.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || o || ne !== null && (ne.memoizedState.tag & 1) !== 0, ku(
      t ? 9 : 8,
      { destroy: void 0 },
      L0.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Yt === null) throw Error(f(349));
      i || (ln & 127) !== 0 || G0(n, e, l);
    }
    return l;
  }
  function G0(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = st.updateQueue, e === null ? (e = Af(), st.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function L0(t, e, l, n) {
    e.value = l, e.getSnapshot = n, j0(e) && V0(t);
  }
  function X0(t, e, l) {
    return l(function() {
      j0(e) && V0(t);
    });
  }
  function j0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Pe(t, l);
    } catch {
      return !0;
    }
  }
  function V0(t) {
    var e = eu(t, 2);
    e !== null && Le(e, t, 2);
  }
  function Vr(t) {
    var e = Ne();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), hu) {
        _n(!0);
        try {
          l();
        } finally {
          _n(!1);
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
  function Q0(t, e, l, n) {
    return t.baseState = l, Xr(
      t,
      Ht,
      typeof n == "function" ? n : nn
    );
  }
  function zy(t, e, l, n, u) {
    if (Nf(t)) throw Error(f(485));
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
      tt.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Z0(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Z0(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var i = tt.T, o = {};
      o.types = i !== null ? i.types : null, tt.T = o;
      try {
        var m = l(u, n), p = tt.S;
        p !== null && p(o, m), K0(t, e, m);
      } catch (M) {
        Qr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), tt.T = i;
      }
    } else
      try {
        i = l(u, n), K0(t, e, i);
      } catch (M) {
        Qr(t, e, M);
      }
  }
  function K0(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        J0(t, e, n);
      },
      function(n) {
        return Qr(t, e, n);
      }
    ) : J0(t, e, l);
  }
  function J0(t, e, l) {
    e.status = "fulfilled", e.value = l, F0(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Z0(t, l)));
  }
  function Qr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, F0(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function F0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function k0(t, e) {
    return e;
  }
  function W0(t, e) {
    if (_t) {
      var l = Yt.formState;
      if (l !== null) {
        t: {
          var n = st;
          if (_t) {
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
            Sn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = Ne(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: k0,
      lastRenderedState: e
    }, l.queue = n, l = md.bind(
      null,
      st,
      n
    ), n.dispatch = l, n = Vr(!1), i = Wr.bind(
      null,
      st,
      !1,
      n.queue
    ), n = Ne(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = zy.bind(
      null,
      st,
      u,
      i,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function $0(t) {
    var e = te();
    return I0(e, Ht, t);
  }
  function I0(t, e, l) {
    if (e = Xr(
      t,
      e,
      k0
    )[0], t = Df(nn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = ti(e);
      } catch (o) {
        throw o === Zu ? gf : o;
      }
    else n = e;
    e = te();
    var u = e.queue, i = u.dispatch;
    return l !== e.memoizedState && (st.flags |= 2048, ku(
      9,
      { destroy: void 0 },
      Ay.bind(null, u, l),
      null
    )), [n, i, t];
  }
  function Ay(t, e) {
    t.action = e;
  }
  function P0(t) {
    var e = te(), l = Ht;
    if (l !== null)
      return I0(e, l, t);
    te(), e = e.memoizedState, l = te();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function ku(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = st.updateQueue, e === null && (e = Af(), st.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function td() {
    return te().memoizedState;
  }
  function Cf(t, e, l, n) {
    var u = Ne();
    st.flags |= t, u.memoizedState = ku(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function xf(t, e, l, n) {
    var u = te();
    n = n === void 0 ? null : n;
    var i = u.memoizedState.inst;
    Ht !== null && n !== null && Br(n, Ht.memoizedState.deps) ? u.memoizedState = ku(e, i, l, n) : (st.flags |= t, u.memoizedState = ku(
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
    xf(2048, 8, t, e);
  }
  function My(t) {
    st.flags |= 4;
    var e = st.updateQueue;
    if (e === null)
      e = Af(), st.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ld(t) {
    var e = te().memoizedState;
    return My({ ref: e, nextImpl: t }), function() {
      if ((Dt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function nd(t, e) {
    return xf(4, 2, t, e);
  }
  function ud(t, e) {
    return xf(4, 4, t, e);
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
    l = l != null ? l.concat([t]) : null, xf(4, 4, ad.bind(null, e, t), l);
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
    if (n = t(), hu) {
      _n(!0);
      try {
        t();
      } finally {
        _n(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Jr(t, e, l) {
    return l === void 0 || (ln & 1073741824) !== 0 && (Tt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = g_(), st.lanes |= t, Nn |= t, l);
  }
  function rd(t, e, l, n) {
    return Pe(l, e) ? l : zn.current !== null ? (t = Jr(t, l, n), Pe(t, e) || (ue = !0), t) : (ln & 106) === 0 || (ln & 1073741824) !== 0 && (Tt & 261930) === 0 ? (ue = !0, t.memoizedState = l) : (t = g_(), st.lanes |= t, Nn |= t, e);
  }
  function sd(t, e, l, n, u) {
    var i = ut.p;
    ut.p = i !== 0 && 8 > i ? i : 8;
    var o = tt.T, m = {};
    m.types = o !== null ? o.types : null, tt.T = m, Wr(t, !1, e, l);
    try {
      var p = u(), M = tt.S;
      if (M !== null && M(m, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var R = by(
          p,
          n
        );
        ei(
          t,
          e,
          R,
          ul(t)
        );
      } else
        ei(
          t,
          e,
          n,
          ul(t)
        );
    } catch (B) {
      ei(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: B },
        ul()
      );
    } finally {
      ut.p = i, o !== null && m.types !== null && (o.types = m.types), tt.T = o;
    }
  }
  function Dy() {
  }
  function Fr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var u = od(t).queue;
    sd(
      t,
      u,
      e,
      He,
      l === null ? Dy : function() {
        return hd(t), l(n);
      }
    );
  }
  function od(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: He,
      baseState: He,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: nn,
        lastRenderedState: He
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
    e.next === null && (e = t.alternate.memoizedState), ei(
      t,
      e.next.queue,
      {},
      ul()
    );
  }
  function kr() {
    return ge(_a);
  }
  function dd() {
    return te().memoizedState;
  }
  function _d() {
    return te().memoizedState;
  }
  function Cy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = ul();
          t = En(l);
          var n = On(e, t, l);
          n !== null && (Le(n, e, l), ka(n, e, l)), e = { cache: Er() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function xy(t, e, l) {
    var n = ul();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Nf(t) ? vd(e, l) : (l = _r(t, e, l, n), l !== null && (Le(l, t, n), yd(l, e, n)));
  }
  function md(t, e, l) {
    var n = ul();
    ei(t, e, l, n);
  }
  function ei(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Nf(t)) vd(e, u);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (u.hasEagerState = !0, u.eagerState = m, Pe(m, o))
            return cf(t, e, u, 0), Yt === null && ff(), !1;
        } catch {
        } finally {
        }
      if (l = _r(t, e, u, n), l !== null)
        return Le(l, t, n), yd(l, e, n), !0;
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
    }, Nf(t)) {
      if (e) throw Error(f(479));
    } else
      e = _r(
        t,
        l,
        n,
        2
      ), e !== null && Le(e, t, 2);
  }
  function Nf(t) {
    var e = t.alternate;
    return t === st || e !== null && e === st;
  }
  function vd(t, e) {
    Ju = Of = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function yd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, gh(t, l);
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
      return Ne().memoizedState = [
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
      var l = Ne();
      e = e === void 0 ? null : e;
      var n = t();
      if (hu) {
        _n(!0);
        try {
          t();
        } finally {
          _n(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = Ne();
      if (l !== void 0) {
        var u = l(e);
        if (hu) {
          _n(!0);
          try {
            l(e);
          } finally {
            _n(!1);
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
        st,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Ne();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Vr(t);
      var e = t.queue, l = md.bind(null, st, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Kr,
    useDeferredValue: function(t, e) {
      var l = Ne();
      return Jr(l, t, e);
    },
    useTransition: function() {
      var t = Vr(!1);
      return t = sd.bind(
        null,
        st,
        t.queue,
        !0,
        !1
      ), Ne().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = st, u = Ne();
      if (_t) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Yt === null)
          throw Error(f(349));
        (Tt & 127) !== 0 || G0(n, e, l);
      }
      u.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return u.queue = i, ed(X0.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, ku(
        9,
        { destroy: void 0 },
        L0.bind(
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
      var t = Ne(), e = Yt.identifierPrefix;
      if (_t) {
        var l = Hl, n = Ul;
        l = (n & ~(1 << 32 - $e(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = zf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Ey++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: kr,
    useFormState: W0,
    useActionState: W0,
    useOptimistic: function(t) {
      var e = Ne();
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
        st,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Lr,
    useCacheRefresh: function() {
      return Ne().memoizedState = Cy.bind(
        null,
        st
      );
    },
    useEffectEvent: function(t) {
      var e = Ne(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((Dt & 2) !== 0)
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
        Ht.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Df(nn)[0], e = te().memoizedState;
      return [
        typeof t == "boolean" ? t : ti(t),
        e
      ];
    },
    useSyncExternalStore: q0,
    useId: dd,
    useHostTransitionStatus: kr,
    useFormState: $0,
    useActionState: $0,
    useOptimistic: function(t, e) {
      var l = te();
      return Q0(l, Ht, t, e);
    },
    useMemoCache: Lr,
    useCacheRefresh: _d,
    useEffectEvent: ld
  }, Ny = {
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
      return Ht === null ? Jr(l, t, e) : rd(
        l,
        Ht.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = jr(nn)[0], e = te().memoizedState;
      return [
        typeof t == "boolean" ? t : ti(t),
        e
      ];
    },
    useSyncExternalStore: q0,
    useId: dd,
    useHostTransitionStatus: kr,
    useFormState: P0,
    useActionState: P0,
    useOptimistic: function(t, e) {
      var l = te();
      return Ht !== null ? Q0(l, Ht, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Lr,
    useCacheRefresh: _d,
    useEffectEvent: ld
  };
  function $r(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : w({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Ir = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = ul(), u = En(n);
      u.payload = e, l != null && (u.callback = l), e = On(t, u, n), e !== null && (Le(e, t, n), ka(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = ul(), u = En(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = On(t, u, n), e !== null && (Le(e, t, n), ka(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = ul(), n = En(l);
      n.tag = 2, e != null && (n.callback = e), e = On(t, n, l), e !== null && (Le(e, t, l), ka(e, t, l));
    }
  };
  function pd(t, e, l, n, u, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !Xa(l, n) || !Xa(u, i) : !0;
  }
  function Td(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && Ir.enqueueReplaceState(e, e.state, null);
  }
  function du(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = w({}, l));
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
    return l = En(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Uf(t, e);
    }, l;
  }
  function Ad(t) {
    return t = En(t), t.tag = 3, t;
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
      zd(e, l, n), typeof u != "function" && (Rn === null ? Rn = /* @__PURE__ */ new Set([this]) : Rn.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function Ry(t, e, l, n, u) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && au(
        e,
        l,
        u,
        !0
      ), l = Se.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ze === null ? tc() : l.alternate === null && Wt === 0 && (Wt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === Sf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), ws(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === Sf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), ws(t, n, u)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return ws(t, n, u), tc(), !1;
    }
    if (_t)
      return e = Se.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== Sr && (t = Error(f(422), { cause: n }), Qa(ml(t, l)))) : (n !== Sr && (e = Error(f(423), {
        cause: n
      }), Qa(
        ml(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = ml(n, l), u = Pr(
        t.stateNode,
        n,
        u
      ), Cr(t, u), Wt !== 4 && (Wt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = ml(i, l), ri === null ? ri = [i] : ri.push(i), Wt !== 4 && (Wt = 2), e === null) return !0;
    n = ml(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Pr(l.stateNode, n, t), Cr(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Rn === null || !Rn.has(i))))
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
  var ts = Error(f(461)), ue = !1;
  function re(t, e, l, n) {
    e.child = t === null ? N0(e, null, l, n) : ou(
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
    return iu(e), n = Yr(
      t,
      e,
      l,
      o,
      i,
      u
    ), m = wr(), t !== null && !ue ? (qr(t, e, u), un(t, e, u)) : (_t && m && hf(e), e.flags |= 1, re(t, e, n, u), e.child);
  }
  function Cd(t, e, l, n, u) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !mr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, xd(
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
      if (l = l.compare, l = l !== null ? l : Xa, l(o, n) && t.ref === e.ref)
        return un(t, e, u);
    }
    return e.flags |= 1, t = Il(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function xd(t, e, l, n, u) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Xa(i, n) && t.ref === e.ref)
        if (ue = !1, e.pendingProps = n = i, cs(t, u))
          (t.flags & 131072) !== 0 && (ue = !0);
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
  function Nd(t, e, l, n) {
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
        ), i !== null ? H0(e, i) : Nr(), B0(e);
      else
        return n = e.lanes = 536870912, Rd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (yf(e, i.cachePool), H0(e, i), Mn(), e.memoizedState = null) : (t !== null && yf(e, null), Nr(), Mn());
    return re(t, e, u, l), e.child;
  }
  function li(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Rd(t, e, l, n, u) {
    var i = zr();
    return i = i === null ? null : { parent: le._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && yf(e, null), Nr(), B0(e), t !== null && au(t, e, n, !0), e.childLanes = u, null;
  }
  function Hf(t, e) {
    return e = Bf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ud(t, e, l) {
    return ou(e, t.child, null, l), t = Hf(e, e.pendingProps), t.flags |= 2, tl(e), e.memoizedState = null, t;
  }
  function Uy(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (_t) {
        if (n.mode === "hidden")
          return t = Hf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, li(null, t);
        if (Ur(e), (t = qt) ? (t = am(
          t,
          gl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: yn !== null ? { id: Ul, overflow: Hl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = v0(t), l.return = e, e.child = l, he = e, qt = null)) : t = null, t === null) throw Sn(e);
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
      else if (ue || au(t, e, l, !1), u = (l & t.childLanes) !== 0, ue || u) {
        if (zn.current === null) {
          if (n = Yt, n !== null && (o = Sh(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, eu(t, o), Le(n, t, o), ts;
          tc();
        }
        e = Ud(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, qt = pl(o.nextSibling), he = e, _t = !0, gn = null, gl = !1, t !== null && S0(e, t), e = Hf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Il(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wu(t, e) {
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
    return iu(e), l = Yr(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = wr(), t !== null && !ue ? (qr(t, e, u), un(t, e, u)) : (_t && n && hf(e), e.flags |= 1, re(t, e, l, u), e.child);
  }
  function Hd(t, e, l, n, u, i) {
    return iu(e), e.updateQueue = null, l = w0(
      e,
      n,
      l,
      u
    ), Y0(t), n = wr(), t !== null && !ue ? (qr(t, e, i), un(t, e, i)) : (_t && n && hf(e), e.flags |= 1, re(t, e, l, i), e.child);
  }
  function Bd(t, e, l, n, u) {
    if (iu(e), e.stateNode === null) {
      var i = Lu, o = l.contextType;
      typeof o == "object" && o !== null && (i = ge(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ir, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, Mr(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? ge(o) : Lu, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && ($r(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Ir.enqueueReplaceState(i, i.state, null), $a(e, n, i, u), Wa(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, p = du(l, m);
      i.props = p;
      var M = i.context, R = l.contextType;
      o = Lu, typeof R == "object" && R !== null && (o = ge(R));
      var B = l.getDerivedStateFromProps;
      R = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && Td(
        e,
        i,
        n,
        o
      ), bn = !1;
      var z = e.memoizedState;
      i.state = z, $a(e, n, i, u), Wa(), M = e.memoizedState, m || z !== M || bn ? (typeof B == "function" && ($r(
        e,
        l,
        B,
        n
      ), M = e.memoizedState), (p = bn || pd(
        e,
        l,
        p,
        n,
        z,
        M,
        o
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = p) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Dr(t, e), o = e.memoizedProps, R = du(l, o), i.props = R, B = e.pendingProps, z = i.context, M = l.contextType, p = Lu, typeof M == "object" && M !== null && (p = ge(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== B || z !== p) && Td(
        e,
        i,
        n,
        p
      ), bn = !1, z = e.memoizedState, i.state = z, $a(e, n, i, u), Wa();
      var x = e.memoizedState;
      o !== B || z !== x || bn || t !== null && t.dependencies !== null && mf(t.dependencies) ? (typeof m == "function" && ($r(
        e,
        l,
        m,
        n
      ), x = e.memoizedState), (R = bn || pd(
        e,
        l,
        R,
        n,
        z,
        x,
        p
      ) || t !== null && t.dependencies !== null && mf(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, x, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        x,
        p
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = x), i.props = n, i.state = x, i.context = p, n = R) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Wu(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = ou(
      e,
      t.child,
      null,
      u
    ), e.child = ou(
      e,
      null,
      l,
      u
    )) : re(t, e, l, u), e.memoizedState = i.state, t = e.child) : t = un(
      t,
      e,
      u
    ), t;
  }
  function Yd(t, e, l, n) {
    return nu(), e.flags |= 256, re(t, e, l, n), e.child;
  }
  var ls = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ns(t) {
    return { baseLanes: t, cachePool: z0() };
  }
  function us(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= nl), t;
  }
  function wd(t, e, l) {
    var n = e.pendingProps, u = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (pe.current & 2) !== 0), o && (u = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (_t) {
        if (u ? An(e) : Mn(), (t = qt) ? (t = am(
          t,
          gl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: yn !== null ? { id: Ul, overflow: Hl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = v0(t), l.return = e, e.child = l, he = e, qt = null)) : t = null, t === null) throw Sn(e);
        return no(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, u ? (Mn(), u = e.mode, i = Bf(
        { mode: "hidden", children: i },
        u
      ), n = lu(
        n,
        u,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = ns(l), n.childLanes = us(
        t,
        o,
        l
      ), e.memoizedState = ls, li(null, n)) : (An(e), as(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var p = m.dehydrated;
      if (p !== null)
        return Hy(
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
    return u ? (Mn(), u = n.fallback, i = e.mode, m = t.child, p = m.sibling, n = Il(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, p !== null ? u = Il(p, u) : (u = lu(
      u,
      i,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, li(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = ns(l) : (i = u.cachePool, i !== null ? (m = le._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = z0(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: i
    }), n.memoizedState = u, n.childLanes = us(
      t,
      o,
      l
    ), e.memoizedState = ls, li(t.child, n)) : (An(e), l = t.child, t = l.sibling, l = Il(l, {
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
    return t = Ye(22, t, null, e), t.lanes = 0, t;
  }
  function Yf(t, e, l) {
    return ou(e, t.child, null, l), t = as(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Hy(t, e, l, n, u, i, o, m) {
    if (l)
      return e.flags & 256 ? (An(e), e.flags &= -257, Yf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (Mn(), e.child = t.child, e.flags |= 128, null) : (Mn(), i = u.fallback, o = e.mode, u = Bf(
        { mode: "visible", children: u.children },
        o
      ), i = lu(
        i,
        o,
        m,
        null
      ), i.flags |= 2, u.return = e, i.return = e, u.sibling = i, e.child = u, ou(e, t.child, null, m), u = e.child, u.memoizedState = ns(m), u.childLanes = us(
        t,
        n,
        m
      ), e.memoizedState = ls, li(null, u));
    if (An(e), no(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var p = n.dgst;
      return n = p, n !== "" && (u = Error(f(419)), u.stack = "", u.digest = n, Qa({ value: u, source: null, stack: null })), Yf(
        t,
        e,
        m
      );
    }
    if (ue || au(t, e, m, !1), n = (m & t.childLanes) !== 0, ue || n) {
      if (zn.current !== null)
        return Yf(
          t,
          e,
          m
        );
      if (n = Yt, n !== null && (u = Sh(
        n,
        m
      ), u !== 0 && u !== o.retryLane))
        throw o.retryLane = u, eu(t, u), Le(n, t, u), ts;
      return lo(i) || tc(), Yf(
        t,
        e,
        m
      );
    }
    return lo(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, qt = pl(i.nextSibling), he = e, _t = !0, gn = null, gl = !1, t !== null && S0(e, t), e = as(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function qd(t, e, l) {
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
  function wf(t, e, l, n, u, i) {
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
      return Ia(e, o), null;
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Ia(e, o), u === "backwards" && t !== null ? (is(t), re(t, e, n, l), is(t)) : re(t, e, n, l), n = _t ? Va : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && qd(t, l, e);
        else if (t.tag === 19)
          qd(t, l, e);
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
        l = Gd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, is(e)), wf(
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
        wf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        wf(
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
        l = Gd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), wf(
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
    return pn(e, e.type, n.value), re(t, e, n.children, l), e.child;
  }
  function un(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Nn |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (au(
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
  function By(t, e, l) {
    switch (e.tag) {
      case 3:
        zl(e, e.stateNode.containerInfo), pn(e, le, t.memoizedState.cache), nu();
        break;
      case 27:
      case 5:
        Da(e);
        break;
      case 4:
        zl(e, e.stateNode.containerInfo);
        break;
      case 10:
        pn(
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
            return An(e), e.flags |= 128, null;
          n = au(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? wd(t, e, l) : (An(e), t = un(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        An(e);
        break;
      case 19:
        if (e.flags & 128)
          return fs(
            t,
            e,
            l
          );
        if (u = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (au(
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
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Ia(e, pe.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Nd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        pn(e, le, t.memoizedState.cache);
    }
    return un(t, e, l);
  }
  function Xd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ue = !0;
      else {
        if (!cs(t, l) && (e.flags & 128) === 0)
          return ue = !1, By(
            t,
            e,
            l
          );
        ue = (t.flags & 131072) !== 0;
      }
    else
      ue = !1, _t && (e.flags & 1048576) !== 0 && g0(e, Va, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = ru(e.elementType), e.type = t, typeof t == "function")
            mr(t) ? (n = du(t, n), e.tag = 1, e = Bd(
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
              } else if (u === vt) {
                e.tag = 14, e = Cd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ht) {
                e.tag = 10, e.type = t, e = Ld(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = yt(t) || t, Error(f(306, e, ""));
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
        return n = e.type, u = du(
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
          if (zl(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          u = i.element, Dr(t, e), $a(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, pn(e, le, n), n !== i.cache && br(
            e,
            [le],
            l,
            !0
          ), Wa(), n = o.element, i.isDehydrated)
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
              ), Qa(u), e = Yd(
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
              for (qt = pl(t.firstChild), he = e, _t = !0, gn = null, gl = !0, l = N0(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (nu(), n === u) {
              e = un(
                t,
                e,
                l
              );
              break t;
            }
            re(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Wu(t, e), t === null ? (l = hm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : _t || (e.stateNode = Z_(
          e.type,
          e.pendingProps,
          ce.current,
          e
        )) : e.memoizedState = hm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Da(e), t === null && _t && (n = e.stateNode = cm(
          e.type,
          e.pendingProps,
          ce.current
        ), he = e, gl = !0, u = qt, Bn(e.type) ? (uo = u, qt = pl(n.firstChild)) : qt = u), re(
          t,
          e,
          e.pendingProps.children,
          l
        ), Wu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && _t && ((u = n = qt) && (n = Cg(
          n,
          e.type,
          e.pendingProps,
          gl
        ), n !== null ? (e.stateNode = n, he = e, qt = pl(n.firstChild), gl = !1, u = !0) : u = !1), u || Sn(e)), Da(e), u = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, ks(u, i) ? n = null : o !== null && ks(u, o) && (e.flags |= 32), e.memoizedState !== null && (u = Yr(
          t,
          e,
          Oy,
          null,
          null,
          l
        ), _a._currentValue = u), Wu(t, e), re(t, e, n, l), e.child;
      case 6:
        return t === null && _t && ((t = l = qt) && (l = xg(
          l,
          e.pendingProps,
          gl
        ), l !== null ? (e.stateNode = l, he = e, qt = null, t = !0) : t = !1), t || Sn(e)), null;
      case 13:
        return wd(t, e, l);
      case 4:
        return zl(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = ou(
          e,
          null,
          n,
          l
        ) : re(t, e, n, l), e.child;
      case 11:
        return Dd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Wu(t, e), re(t, e, n, l), e.child;
      case 8:
        return re(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return re(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Ld(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, iu(e), u = ge(u), n = n(u), e.flags |= 1, re(t, e, n, l), e.child;
      case 14:
        return Cd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return xd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return fs(t, e, l);
      case 31:
        return Uy(t, e, l);
      case 22:
        return Nd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return iu(e), n = ge(le), t === null ? (u = zr(), u === null && (u = Yt, i = Er(), u.pooledCache = i, i.refCount++, i !== null && (u.pooledCacheLanes |= l), u = i), e.memoizedState = { parent: n, cache: u }, Mr(e), pn(e, le, u)) : ((t.lanes & l) !== 0 && (Dr(t, e), $a(e, null, null, l), Wa()), u = t.memoizedState, i = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), pn(e, le, n)) : (n = i.cache, pn(e, le, n), n !== u.cache && br(
          e,
          [le],
          l,
          !0
        ))), re(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : _t && hf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Wu(t, e), re(t, e, n.children, l), e.child;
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
          throw su = Sf, Ar;
    } else t.flags &= -16777217;
  }
  function jd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !ym(e))
      if (b_()) t.flags |= 8192;
      else
        throw su = Sf, Ar;
  }
  function qf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? vh() : 536870912, t.lanes |= e, ea |= e);
  }
  function ni(t, e) {
    if (!_t)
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
  function Gt(t) {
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
        return Gt(e), null;
      case 1:
        return Gt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), en(le), Fe(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Vu(e) ? an(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, pr())), Gt(e), null;
      case 26:
        var u = e.type, i = e.memoizedState;
        return t === null ? (an(e), i !== null ? (Gt(e), jd(e, i)) : (Gt(e), rs(
          e,
          u,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (an(e), Gt(e), jd(e, i)) : (Gt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && an(e), Gt(e), rs(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (ji(e), l = ce.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && an(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Ct.current, Vu(e) ? p0(e) : (t = cm(u, n, l), e.stateNode = t, an(e));
        }
        return Gt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ji(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && an(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Ct.current, Vu(e))
            p0(e);
          else {
            var o = _i(
              ce.current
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
            i[ye] = e, i[Be] = n;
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
        return Gt(e), e.subtreeFlags &= -33554433, rs(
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
          if (t = ce.current, Vu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = he, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[ye] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || X_(t.nodeValue, l)), t || Sn(e, !0);
          } else
            t = _i(t).createTextNode(
              n
            ), t[ye] = e, e.stateNode = t;
        }
        return Gt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Vu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[ye] = e;
            } else
              nu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), t = !1;
          } else
            l = pr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (tl(e), e) : (tl(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Gt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Vu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(f(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(f(317));
              u[ye] = e;
            } else
              nu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), u = !1;
          } else
            u = pr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (tl(e), e) : (tl(e), null);
        }
        return tl(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), qf(e, e.updateQueue), Gt(e), null);
      case 4:
        return Fe(), t === null && Qs(e.stateNode.containerInfo), e.flags |= 67108864, Gt(e), null;
      case 10:
        return en(e.type), Gt(e), null;
      case 19:
        if (Hr(e), n = e.memoizedState, n === null) return Gt(e), null;
        if (u = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (u) ni(n, !1);
          else {
            if (Wt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Ef(t), i !== null) {
                  for (e.flags |= 128, ni(n, !1), t = i.updateQueue, e.updateQueue = t, qf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    m0(l, t), l = l.sibling;
                  return Ia(
                    e,
                    pe.current & 1 | 2
                  ), _t && Pl(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && ke() > Wf && (e.flags |= 128, u = !0, ni(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Ef(i), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, qf(e, t), ni(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !_t)
                return Gt(e), null;
            } else
              2 * ke() - n.renderingStartTime > Wf && l !== 536870912 && (e.flags |= 128, u = !0, ni(n, !1), e.lanes = 4194304);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = ke(), t.sibling = null, i = pe.current, i = u ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || _t ? Ia(e, i) : (l = i, ft(Se, e), ft(pe, l), ze === null && (ze = e)), _t && Pl(e, n.treeForkCount), t;
        }
        return Gt(e), null;
      case 22:
      case 23:
        return tl(e), Rr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Gt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Gt(e), l = e.updateQueue, l !== null && qf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && Ft(cu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), en(le), Gt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Gt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function wy(t, e) {
    switch (gr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return en(le), Fe(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ji(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (tl(e), e.alternate === null)
            throw Error(f(340));
          nu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (tl(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          nu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Hr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Fe(), null;
      case 10:
        return en(e.type), null;
      case 22:
      case 23:
        return tl(e), Rr(), t !== null && Ft(cu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return en(le), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Vd(t, e) {
    switch (gr(e), e.tag) {
      case 3:
        en(le), Fe();
        break;
      case 26:
      case 27:
      case 5:
        ji(e);
        break;
      case 4:
        Fe();
        break;
      case 31:
        e.memoizedState !== null && tl(e);
        break;
      case 13:
        tl(e);
        break;
      case 19:
        Hr(e);
        break;
      case 10:
        en(e.type);
        break;
      case 22:
      case 23:
        tl(e), Rr(), t !== null && Ft(cu);
        break;
      case 24:
        en(le);
    }
  }
  function ui(t, e) {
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
      Rt(e, e.return, m);
    }
  }
  function Dn(t, e, l) {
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
                Rt(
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
      Rt(e, e.return, R);
    }
  }
  function Qd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        U0(e, l);
      } catch (n) {
        Rt(t, t.return, n);
      }
    }
  }
  function Zd(t, e, l) {
    l.props = du(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Rt(t, e, n);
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
              var o = new al(t);
              S(
                t.child,
                !1,
                Mg,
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
      Rt(t, e, m);
    }
  }
  function Te(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          Rt(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Rt(t, e, u);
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
  function ai(t) {
    for (var e = t.return; e !== null && (os(e) && Dg(t.stateNode, e.stateNode), !ss(e)); )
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
      Rt(t, t.return, u);
    }
  }
  function ds(t, e, l) {
    try {
      var n = t.stateNode;
      rg(n, t.type, l, e), n[Be] = e;
    } catch (u) {
      Rt(t, t.return, u);
    }
  }
  function Jd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Bn(t.type) || t.tag === 4;
  }
  function _s(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Jd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Bn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function ms(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Rl)), Gf(t, n), Mt = !0;
    else if (u !== 4 && (u === 27 && (Gf(t, n), n = null, Bn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Gf(t, n), Mt = !0;
    else if (u !== 4 && (u === 27 && (Gf(t, n), n = null, Bn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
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
      be(e, n, l), e[ye] = t, e[Be] = l;
    } catch (i) {
      Rt(t, t.return, i);
    }
  }
  var Xf = !1, el = null;
  function kd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Xf = !0);
  }
  var Yl = null;
  function Wd() {
    var t = Yl;
    return Yl = null, t;
  }
  var we = 0;
  function $u(t, e, l, n, u) {
    return we = 0, $d(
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
          we === 0 ? e : e + "_" + we,
          l
        ), we++;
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
  function wl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? $_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || wl(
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
          e = $l(e.default, e.share), e !== "none" && ($u(
            t,
            l,
            e,
            null,
            !1
          ) || wl(t.child, !1));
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
      i !== "none" ? $u(t, u, i, null, !1) ? (jf(t), l.paired || e || aa(t, n.onEnter)) : wl(t.child, !1) : jf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        vs(t, e), t = t.sibling;
    else jf(t);
  }
  function ys(t) {
    if (el !== null && el.size !== 0) {
      var e = el;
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
                  if (i !== "none" && ($u(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, u.paired = i, i.paired = u, aa(t, l.onShare)) : wl(t.child, !1)), e.delete(n), e.size === 0) break;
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
      var e = t.memoizedProps, l = Wl(e, t.stateNode), n = el !== null ? el.get(l) : void 0, u = $l(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && ($u(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, el.delete(l), aa(t, e.onShare)) : aa(t, e.onExit) : wl(t.child, !1)), el !== null && ys(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gs(t), t = t.sibling;
    else
      el !== null && ys(t);
  }
  function Id(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Wl(e, t.stateNode);
        e = $l(e.default, e.update), t.flags &= -5, e !== "none" && $u(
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
            e.paired !== null && (e.paired = null, wl(t.child, !1));
          }
          Ss(t);
        }
        t = t.sibling;
      }
  }
  function Vf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, wl(t.child, !1), Ss(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vf(t), t = t.sibling;
    else Ss(t);
  }
  function Pd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? wl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Pd(t), t = t.sibling;
  }
  function ps(t, e, l, n, u, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null && we < i.length) {
          var M = i[we], R = Is(p);
          (M.view || R.view) && (m = !0);
          var B;
          if (B = (t.flags & 4) === 0)
            if (R.clip) B = !0;
            else {
              B = M.rect;
              var z = R.rect;
              B = B.y !== z.y || B.x !== z.x || B.height !== z.height || B.width !== z.width;
            }
          B && (t.flags |= 4), R.abs ? R = !M.abs : (M = M.rect, R = R.rect, R = M.height !== R.height || M.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && W_(
          p,
          we === 0 ? l : l + "_" + we,
          u
        ), m && (t.flags & 4) !== 0 || (Yl === null && (Yl = []), Yl.push(
          p,
          we === 0 ? n : n + "_" + we,
          e.memoizedProps
        )), we++;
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
        we = 0, u = ps(
          n,
          m,
          u,
          u,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && u && aa(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && t_(t);
      t = t.sibling;
    }
  }
  var de = !1, xt = !1, ql = !1, Ts = !1, e_ = typeof WeakSet == "function" ? WeakSet : Set, _e = null, Gl = !1, ii = !1, Qf = !1, bs = !1;
  function qy(t, e, l) {
    if (t = t.containerInfo, Js = ma, t = a0(t), cr(t)) {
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
            var m = 0, p = -1, M = -1, R = 0, B = 0, z = t, x = null;
            e: for (; ; ) {
              for (var K; z !== n || i !== 0 && z.nodeType !== 3 || (p = m + i), z !== o || u !== 0 && z.nodeType !== 3 || (M = m + u), z.nodeType === 3 && (m += z.nodeValue.length), (K = z.firstChild) !== null; )
                x = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (x === n && ++R === i && (p = m), x === o && ++B === u && (M = m), (K = z.nextSibling) !== null) break;
                z = x, x = z.parentNode;
              }
              z = K;
            }
            n = p === -1 || M === -1 ? null : { start: p, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Fs = { focusedElem: t, selectionRange: n }, ma = !1, l = (l & 335544064) === l, _e = e, e = l ? 9270 : 1024; _e !== null; ) {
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
    el = null;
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
              var o = du(
                e.type,
                u
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (m) {
              Rt(e, e.return, m);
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
          ), u = e.memoizedProps, u = $l(u.default, u.update), u !== "none" && $u(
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
        Ll(t, l), n & 4 && ui(5, l);
        break;
      case 1:
        if (Ll(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Rt(l, l.return, o);
            }
          else {
            var u = du(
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
              Rt(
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
            U0(t, e);
          } catch (o) {
            Rt(l, l.return, o);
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
        Ll(t, l), n & 4 && f_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Wy.bind(
          null,
          l
        ), Ng(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || de, !n) {
          var i = e !== null && e.memoizedState !== null || xt;
          e = de, u = xt, de = n, (xt = i) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), Cl(
            t,
            l,
            n
          )) : Ll(t, l), de = e, xt = u;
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
          Rt(t, t.return, p);
        }
        Os(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Mt = !0;
        } catch (p) {
          Rt(t, t.return, p);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? k_(m, !0) : k_(t.stateNode, !1);
        } catch (p) {
          Rt(t, t.return, p);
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
  var Lt = null, qe = !1;
  function Ml(t, e, l) {
    for (l = l.child; l !== null; )
      a_(t, e, l), l = l.sibling;
  }
  function a_(t, e, l) {
    if (We && typeof We.onCommitFiberUnmount == "function")
      try {
        We.onCommitFiberUnmount(Ca, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        xt || Te(l, e), Ml(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !xt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        xt || Te(l, e), ai(l);
        var n = Lt, u = qe;
        Bn(l.type) && (Lt = l.stateNode, qe = !1), Ml(
          t,
          e,
          l
        ), rm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Lt = n, qe = u;
        break;
      case 5:
        xt || Te(l, e), ai(l);
      case 6:
        if (l.tag === 6 && ai(l), n = Lt, u = qe, Lt = null, Ml(
          t,
          e,
          l
        ), Lt = n, qe = u, Lt !== null)
          if (qe)
            try {
              (Lt.nodeType === 9 ? Lt.body : Lt.nodeName === "HTML" ? Lt.ownerDocument.body : Lt).removeChild(l.stateNode), Mt = !0;
            } catch (i) {
              Rt(
                l,
                e,
                i
              );
            }
          else
            try {
              Lt.removeChild(l.stateNode), Mt = !0;
            } catch (i) {
              Rt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Lt !== null && (qe ? (t = Lt, F_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), va(t)) : F_(Lt, l.stateNode));
        break;
      case 4:
        n = Lt, u = qe, Lt = l.stateNode.containerInfo, qe = !0, Ml(
          t,
          e,
          l
        ), Lt = n, qe = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Dn(2, l, e), xt || Dn(4, l, e), Ml(
          t,
          e,
          l
        );
        break;
      case 1:
        xt || (Te(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Zd(
          l,
          e,
          n
        )), Ml(
          t,
          e,
          l
        );
        break;
      case 21:
        Ml(
          t,
          e,
          l
        );
        break;
      case 22:
        xt = (n = xt) || l.memoizedState !== null, Ml(
          t,
          e,
          l
        ), xt = n;
        break;
      case 30:
        Te(l, e), Ml(
          t,
          e,
          l
        );
        break;
      case 7:
        xt || Te(l, e), Ml(
          t,
          e,
          l
        );
        break;
      default:
        Ml(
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
        va(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
    }
  }
  function f_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        va(t);
      } catch (l) {
        Rt(e, e.return, l);
      }
  }
  function Gy(t) {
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
    var l = Gy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = $y.bind(null, t, n);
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
              if (Bn(p.type)) {
                Lt = p.stateNode, qe = !1;
                break t;
              }
              break;
            case 5:
              Lt = p.stateNode, qe = !1;
              break t;
            case 3:
            case 4:
              Lt = p.stateNode.containerInfo, qe = !0;
              break t;
          }
          p = p.return;
        }
        if (Lt === null) throw Error(f(160));
        a_(o, m, i), Lt = null, qe = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        c_(e, t, l), e = e.sibling;
  }
  var Dl = null;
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
        Re(e, t, l), Ue(t), u & 4 && (Dn(3, t, t.return), ui(3, t), Dn(5, t, t.return));
        break;
      case 1:
        Re(e, t, l), Ue(t), u & 512 && (xt || n === null || Te(n, n.return)), u & 64 && de && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Dl, Re(e, t, l), Ue(t), u & 512 && (xt || n === null || Te(n, n.return)), u & 4)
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
                        n = u.getElementsByTagName("title")[0], (!n || n[Ra] || n[ye] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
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
            u !== l ? (u === null ? (e = n.stateNode, e === null || xt || e.parentNode.removeChild(e)) : u.count--, l === null ? de || co(i, t.type, t.stateNode) : _m(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && ds(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Re(e, t, l), Ue(t), u & 512 && (xt || n === null || Te(n, n.return)), n !== null && u & 4 && ds(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = ql, ql = !1, Re(e, t, l), ql = i, Ue(t), u & 512 && (xt || n === null || Te(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Uu(e, ""), Mt = !0;
          } catch (R) {
            Rt(t, t.return, R);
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
            l.nodeValue = e, Mt = !0;
          } catch (R) {
            Rt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Mt = !1, fc = null, i = Dl, Dl = mi(e.containerInfo), Re(e, t, l), Dl = i, Ue(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            va(e.containerInfo);
          } catch (R) {
            Rt(t, t.return, R);
          }
        Ts && (Ts = !1, r_(t)), Mt = !1;
        break;
      case 4:
        u = ql, ql = de, n = Ch(), i = Dl, Dl = mi(
          t.stateNode.containerInfo
        ), Re(e, t, l), Ue(t), Dl = i, Mt && ii && (Qf = !0), Mt = n, ql = u;
        break;
      case 12:
        Re(e, t, l), Ue(t);
        break;
      case 31:
        Re(e, t, l), Ue(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 13:
        Re(e, t, l), Ue(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (kf = ke()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = de, p = xt, M = ql;
        de = m || i, ql = M || i, xt = p || o, Re(e, t, l), xt = p, ql = M, de = m, Ue(t), u & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || de || xt || (e = o || xt, l = de, n = xt, de = i || de, xt = e, Cn(t, 2), de = l, xt = n), !i && ql || Es(t, i)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Kf(t, l))));
        break;
      case 19:
        Re(e, t, l), Ue(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Kf(t, e)));
        break;
      case 30:
        u & 512 && (xt || n === null || Te(n, n.return)), u = Ch(), i = ii, o = (l & 335544064) === l, m = t.memoizedProps, ii = o && $l(
          m.default,
          m.update
        ) !== "none", Re(e, t, l), Ue(t), o && n !== null && Mt && (t.flags |= 4), ii = i, Mt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (xt || n === null || Te(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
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
            l.flags & 32 && (Uu(M, ""), l.flags &= -33);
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
            var B = l.stateNode.containerInfo, z = _s(t);
            ms(
              t,
              z,
              B,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (x) {
        Rt(t, t.return, x);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function r_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        r_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ma = !0, e.reset(), ma = !1), t = t.sibling;
      }
  }
  function Iu(t, e) {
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
          if (bs = Gl = !1, Wd(), Iu(e, t), !Gl && !Qf) {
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
          Iu(e, t);
          break;
        case 4:
          n = Gl, Gl = !1, Iu(e, t), Gl && (Qf = !0), Gl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? vs(t, !1) : Iu(e, t));
          break;
        case 30:
          n = Gl, u = Wd(), Gl = !1, Iu(e, t), Gl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Wl(i, o), o = Wl(l.memoizedProps, o);
          var m = $l(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, we = 0, e = ps(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), we !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (aa(
            t,
            t.memoizedProps.onUpdate
          ), Yl = u) : u !== null && (u.push.apply(u, Yl), Yl = u), Gl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Iu(e, t);
      }
  }
  function Ll(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        l_(t, e.alternate, e), e = e.sibling;
  }
  function Cn(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Dn(4, l, l.return), Cn(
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
          ), Cn(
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
          Te(l, l.return), l.tag !== 5 && l.tag !== 27 || ai(l), Cn(
            l,
            n
          );
          break;
        case 6:
          ai(l);
          break;
        case 26:
          Te(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || xt || u.parentNode.removeChild(u), Cn(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && Cn(
            l,
            n
          );
          break;
        case 30:
          Te(l, l.return), Cn(
            l,
            n
          );
          break;
        case 7:
          Te(l, l.return);
        default:
          Cn(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Cl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Cl(
            u,
            i,
            l
          ), ui(4, i);
          break;
        case 1:
          if (Cl(
            u,
            i,
            l
          ), n = i, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (R) {
              Rt(n, n.return, R);
            }
          if (n = i, u = n.updateQueue, u !== null) {
            var p = n.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  R0(M[u], p);
            } catch (R) {
              Rt(n, n.return, R);
            }
          }
          m && o & 64 && Qd(i), Bl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Fd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Kd(i), Cl(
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
            mi(p.ownerDocument),
            i.type,
            p
          ), Cl(
            u,
            i,
            l
          ), m && n === null && o & 4 && hs(i), Bl(i, i.return);
          break;
        case 12:
          Cl(
            u,
            i,
            l
          );
          break;
        case 31:
          Cl(
            u,
            i,
            l
          ), m && o & 4 && i_(u, i);
          break;
        case 13:
          Cl(
            u,
            i,
            l
          ), m && o & 4 && f_(u, i);
          break;
        case 22:
          i.memoizedState === null && Cl(
            u,
            i,
            l
          ), Bl(i, i.return);
          break;
        case 30:
          Cl(
            u,
            i,
            l
          ), Bl(i, i.return);
          break;
        case 7:
          Bl(i, i.return);
        default:
          Cl(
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
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Za(l));
  }
  function As(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Za(t));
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
        ), i & 2048 && ui(9, e);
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
        ), u && bs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Za(i)));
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
            Rt(e, e.return, M);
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
        ) : fi(
          t,
          e
        )) : (u && m !== null && m.memoizedState !== null && Vf(e), o._visibility & 2 ? Sl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, Pu(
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
        u && (i = e.alternate, i !== null && (wl(i.child, !0), wl(e.child, !0))), Sl(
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
  function Pu(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, p = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Pu(
            i,
            o,
            m,
            p,
            u
          ), ui(8, o);
          break;
        case 23:
          break;
        case 22:
          var R = o.stateNode;
          o.memoizedState !== null ? R._visibility & 2 ? Pu(
            i,
            o,
            m,
            p,
            u
          ) : fi(
            i,
            o
          ) : (R._visibility |= 2, Pu(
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
          Pu(
            i,
            o,
            m,
            p,
            u
          ), u && M & 2048 && As(o.alternate, o);
          break;
        default:
          Pu(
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
  function fi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            fi(l, n), u & 2048 && zs(
              n.alternate,
              n
            );
            break;
          case 24:
            fi(l, n), u & 2048 && As(n.alternate, n);
            break;
          default:
            fi(l, n);
        }
        e = e.sibling;
      }
  }
  var _u = 8192;
  function mu(t, e, l) {
    if (t.subtreeFlags & _u)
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
        mu(
          t,
          e,
          l
        ), t.flags & _u && (t.memoizedState !== null ? Zg(
          l,
          Dl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Sm(l, t)));
        break;
      case 5:
        mu(
          t,
          e,
          l
        ), t.flags & _u && (t = t.stateNode, (e & 335544128) === e && Sm(l, t));
        break;
      case 3:
      case 4:
        var n = Dl;
        Dl = mi(t.stateNode.containerInfo), mu(
          t,
          e,
          l
        ), Dl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = _u, _u = 16777216, mu(
          t,
          e,
          l
        ), _u = n) : mu(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & _u) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var u = t.stateNode;
          u.paired = null, el === null && (el = /* @__PURE__ */ new Map()), el.set(n, u);
        }
        mu(
          t,
          e,
          l
        );
        break;
      default:
        mu(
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
  function ci(t) {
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
        ci(t), t.flags & 2048 && Dn(9, t, t.return);
        break;
      case 3:
        ci(t);
        break;
      case 12:
        ci(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Jf(t)) : ci(t);
        break;
      default:
        ci(t);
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
          Dn(8, e, e.return), Jf(e);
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
          Dn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Za(l.memoizedState.cache);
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
  var Ly = {
    getCacheForType: function(t) {
      var e = ge(le), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ge(le).controller.signal;
    }
  }, Xy = typeof WeakMap == "function" ? WeakMap : Map, Dt = 0, Yt = null, gt = null, Tt = 0, Nt = 0, ll = null, xn = !1, ta = !1, Ms = !1, fn = 0, Wt = 0, Nn = 0, vu = 0, Ff = 0, nl = 0, ea = 0, ri = null, Ge = null, Ds = !1, kf = 0, v_ = 0, Wf = 1 / 0, $f = null, Rn = null, Vt = 0, xl = null, yu = null, Xl = 0, Cs = 0, xs = null, y_ = null, la = null, na = null, ua = null, si = 0, If = null;
  function ul() {
    return (Dt & 2) !== 0 && Tt !== 0 ? Tt & -Tt : tt.T !== null ? Ls() : ph();
  }
  function g_() {
    if (nl === 0)
      if ((Tt & 536870912) === 0 || _t) {
        var t = Zi;
        Zi <<= 1, (Zi & 3932160) === 0 && (Zi = 262144), nl = t;
      } else nl = 536870912;
    return t = Se.current, t !== null && (t.flags |= 32), nl;
  }
  function aa(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = I_(
        Wl(t.memoizedProps, l)
      )), na === null && (na = []), na.push(e.bind(null, n));
    }
  }
  function Le(t, e, l) {
    (t === Yt && (Nt === 2 || Nt === 9) || t.cancelPendingCommit !== null) && (ia(t, 0), Un(
      t,
      Tt,
      nl,
      !1
    )), Na(t, l), ((Dt & 2) === 0 || t !== Yt) && (t === Yt && ((Dt & 2) === 0 && (vu |= l), Wt === 4 && Un(
      t,
      Tt,
      nl,
      !1
    )), jl(t));
  }
  function S_(t, e, l) {
    if ((Dt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || xa(t, e), u = n ? Qy(t, e) : Rs(t, e, !0), i = n;
    do {
      if (u === 0) {
        ta && !n && Un(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !jy(l)) {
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
              u = ri;
              var p = m.current.memoizedState.isDehydrated;
              if (p && (ia(m, o).flags |= 256), o = Rs(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Ms && !p) {
                  m.errorRecoveryDisabledLanes |= i, vu |= i, u = 4;
                  break t;
                }
                i = Ge, Ge = u, i !== null && (Ge === null ? Ge = i : Ge.push.apply(
                  Ge,
                  i
                ));
              }
              u = o;
            }
            if (i = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ia(t, 0), Un(t, e, 0, !0);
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
              Un(
                n,
                e,
                nl,
                !xn
              );
              break t;
            case 2:
              Ge = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (u = kf + 300 - ke(), 10 < u)) {
            if (Un(
              n,
              e,
              nl,
              !xn
            ), Ji(n, 0, !0) !== 0) break t;
            Xl = e, n.timeoutHandle = $s(
              p_.bind(
                null,
                n,
                l,
                Ge,
                $f,
                Ds,
                e,
                nl,
                vu,
                ea,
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
            Ge,
            $f,
            Ds,
            e,
            nl,
            vu,
            ea,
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
  function p_(t, e, l, n, u, i, o, m, p, M, R, B, z, x) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, P = (i & 335544064) === i;
    if (B = null, (P || K & 8192 || (K & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Rl
    }, el = null, h_(
      e,
      i,
      B
    ), P && (K = B, P = t.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (K.count++, K.waitingForViewTransition = !0, K = gi.bind(K), P.finished.then(K, K))), K = (i & 62914560) === i ? kf - ke() : (i & 4194048) === i ? v_ - ke() : 0, K = Kg(
      B,
      K
    ), K !== null)) {
      Xl = i, t.cancelPendingCommit = K(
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
          B,
          null,
          z,
          x
        )
      ), Un(t, i, o, !M);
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
      B
    );
  }
  function jy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var u = l[n], i = u.getSnapshot;
          u = u.value;
          try {
            if (!Pe(i(), u)) return !1;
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
  function Un(t, e, l, n) {
    e = mh(t, e), e &= ~Ff, e &= ~vu, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var i = 31 - $e(u), o = 1 << i;
      n[i] = -1, u &= ~o;
    }
    l !== 0 && yh(t, l, e);
  }
  function Pf() {
    return (Dt & 6) === 0 ? (oi(0), !1) : !0;
  }
  function Ns() {
    if (gt !== null) {
      if (Nt === 0)
        var t = gt.return;
      else
        t = gt, tn = uu = null, Gr(t), Ku = null, Fa = 0, t = gt;
      for (; t !== null; )
        Vd(t.alternate, t), t = t.return;
      gt = null;
    }
  }
  function ia(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, hg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Xl = 0, Ns(), Yt = t, gt = l = Il(t.current, null), Tt = e, Nt = 0, ll = null, xn = !1, ta = xa(t, e), Ms = !1, ea = nl = Ff = vu = Nn = Wt = 0, Ge = ri = null, Ds = !1, fn = mh(t, e), ff(), l;
  }
  function T_(t, e) {
    st = null, tt.H = Rf, e === Zu || e === gf ? (e = D0(), Nt = 3) : e === Ar ? (e = D0(), Nt = 4) : Nt = e === ts ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ll = e, gt === null && (Wt = 1, Uf(
      t,
      ml(e, t.current)
    ));
  }
  function b_() {
    var t = Se.current;
    return t === null ? !0 : (Tt & 4194048) === Tt ? ze === null : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0 ? t === ze : !1;
  }
  function E_() {
    var t = tt.H;
    return tt.H = Rf, t === null ? Rf : t;
  }
  function O_() {
    var t = tt.A;
    return tt.A = Ly, t;
  }
  function tc() {
    Wt = 4, xn || (Tt & 4194048) !== Tt && Se.current !== null || (ta = !0), (Nn & 134217727) === 0 && (vu & 134217727) === 0 || Yt === null || Un(
      Yt,
      Tt,
      nl,
      !1
    );
  }
  function Rs(t, e, l) {
    var n = Dt;
    Dt |= 2;
    var u = E_(), i = O_();
    (Yt !== t || Tt !== e) && ($f = null, ia(t, e)), e = !1;
    var o = Wt;
    t: do
      try {
        if (Nt !== 0 && gt !== null) {
          var m = gt, p = ll;
          switch (Nt) {
            case 8:
              Ns(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Se.current === null && (e = !0);
              var M = Nt;
              if (Nt = 0, ll = null, fa(t, m, p, M), l && ta) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Nt, Nt = 0, ll = null, fa(t, m, p, M);
          }
        }
        Vy(), o = Wt;
        break;
      } catch (R) {
        T_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, tn = uu = null, Dt = n, tt.H = u, tt.A = i, gt === null && (Yt = null, Tt = 0, ff()), o;
  }
  function Vy() {
    for (; gt !== null; ) z_(gt);
  }
  function Qy(t, e) {
    var l = Dt;
    Dt |= 2;
    var n = E_(), u = O_();
    Yt !== t || Tt !== e ? ($f = null, Wf = ke() + 500, ia(t, e)) : ta = xa(
      t,
      e
    );
    t: do
      try {
        if (Nt !== 0 && gt !== null) {
          e = gt;
          var i = ll;
          e: switch (Nt) {
            case 1:
              Nt = 0, ll = null, fa(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (A0(i)) {
                Nt = 0, ll = null, A_(e);
                break;
              }
              e = function() {
                Nt !== 2 && Nt !== 9 || Yt !== t || (Nt = 7), jl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Nt = 7;
              break t;
            case 4:
              Nt = 5;
              break t;
            case 7:
              A0(i) ? (Nt = 0, ll = null, A_(e)) : (Nt = 0, ll = null, fa(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (gt.tag) {
                case 26:
                  o = gt.memoizedState;
                case 5:
                case 27:
                  var m = gt;
                  if (o ? ym(o) : m.stateNode.complete) {
                    Nt = 0, ll = null;
                    var p = m.sibling;
                    if (p !== null) gt = p;
                    else {
                      var M = m.return;
                      M !== null ? (gt = M, ec(M)) : gt = null;
                    }
                    break e;
                  }
              }
              Nt = 0, ll = null, fa(t, e, i, 5);
              break;
            case 6:
              Nt = 0, ll = null, fa(t, e, i, 6);
              break;
            case 8:
              Ns(), Wt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Zy();
        break;
      } catch (R) {
        T_(t, R);
      }
    while (!0);
    return tn = uu = null, tt.H = n, tt.A = u, Dt = l, gt !== null ? 0 : (Yt = null, Tt = 0, ff(), Wt);
  }
  function Zy() {
    for (; gt !== null && !c1(); )
      z_(gt);
  }
  function z_(t) {
    var e = Xd(t.alternate, t, fn);
    t.memoizedProps = t.pendingProps, e === null ? ec(t) : gt = e;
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
          Tt
        );
        break;
      case 11:
        e = Hd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Tt
        );
        break;
      case 5:
        Gr(e);
        var n = e;
        n === he && (_t ? (df(n), n.tag === 5 && n.stateNode != null && (qt = n.stateNode)) : (df(n), _t = !0));
      default:
        Vd(l, e), e = gt = m0(e, fn), e = Xd(l, e, fn);
    }
    t.memoizedProps = t.pendingProps, e === null ? ec(t) : gt = e;
  }
  function fa(t, e, l, n) {
    tn = uu = null, Gr(e), Ku = null, Fa = 0;
    var u = e.return;
    try {
      if (Ry(
        t,
        u,
        e,
        l,
        Tt
      )) {
        Wt = 1, Uf(
          t,
          ml(l, t.current)
        ), gt = null;
        return;
      }
    } catch (i) {
      if (u !== null) throw gt = u, i;
      Wt = 1, Uf(
        t,
        ml(l, t.current)
      ), gt = null;
      return;
    }
    e.flags & 32768 ? (_t || n === 1 ? t = !0 : ta || (Tt & 536870912) !== 0 ? t = !1 : (xn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = Se.current, n !== null && n.tag === 13 && (n.flags |= 16384))), M_(e, t)) : ec(e);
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
      var l = Yy(
        e.alternate,
        e,
        fn
      );
      if (l !== null) {
        gt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        gt = e;
        return;
      }
      gt = e = t;
    } while (e !== null);
    Wt === 0 && (Wt = 5);
  }
  function M_(t, e) {
    do {
      var l = wy(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, gt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        gt = t;
        return;
      }
      gt = t = l;
    } while (t !== null);
    Wt = 6, gt = null;
  }
  function D_(t, e, l, n, u, i, o, m, p, M, R, B) {
    t.cancelPendingCommit = null;
    do
      lc();
    while (Vt !== 0);
    if ((Dt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Yt && (gt = Yt = null, Tt = 0), yu = e, xl = t, Xl = l, xs = u, y_ = n, Ky(
        t,
        e,
        l,
        o,
        m,
        p,
        B
      );
    }
  }
  function Ky(t, e, l, n, u, i, o) {
    var m = e.lanes | e.childLanes;
    if (Cs = m, m |= dr, g1(
      t,
      l,
      m,
      n,
      u,
      i
    ), na = null, (l & 335544064) === l ? (ua = py(t), n = 10262) : (ua = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Iy(Vi, function() {
      return Ys(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Xf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = tt.T, tt.T = null, u = ut.p, ut.p = 2, i = Dt, Dt |= 4;
      try {
        qy(t, e, l);
      } finally {
        Dt = i, ut.p = u, tt.T = n;
      }
    }
    Vt = 1, Xf ? la = gg(
      o,
      t.containerInfo,
      ua,
      Us,
      Hs,
      Fy,
      Bs,
      Ys,
      Jy
    ) : (Us(), Hs(), Bs());
  }
  function Jy(t) {
    if (Vt !== 0) {
      var e = xl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Fy() {
    Vt === 3 && (Vt = 0, s_(yu, xl), Vt = 4);
  }
  function Us() {
    if (Vt === 1) {
      Vt = 0;
      var t = xl, e = yu, l = Xl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = tt.T, tt.T = null;
        var u = ut.p;
        ut.p = 2;
        var i = Dt;
        Dt |= 4;
        try {
          ii = Qf = !1, c_(e, t, l), l = Fs;
          var o = a0(t.containerInfo), m = l.focusedElem, p = l.selectionRange;
          if (o !== m && m && m.ownerDocument && u0(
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
                var B = m.ownerDocument || document, z = B && B.defaultView || window;
                if (z.getSelection) {
                  var x = z.getSelection(), K = m.textContent.length, P = Math.min(p.start, K), ot = p.end === void 0 ? P : Math.min(p.end, K);
                  !x.extend && P > ot && (o = ot, ot = P, P = o);
                  var A = n0(
                    m,
                    P
                  ), O = n0(
                    m,
                    ot
                  );
                  if (A && O && (x.rangeCount !== 1 || x.anchorNode !== A.node || x.anchorOffset !== A.offset || x.focusNode !== O.node || x.focusOffset !== O.offset)) {
                    var C = B.createRange();
                    C.setStart(A.node, A.offset), x.removeAllRanges(), P > ot ? (x.addRange(C), x.extend(O.node, O.offset)) : (C.setEnd(O.node, O.offset), x.addRange(C));
                  }
                }
              }
            }
            for (B = [], x = m; x = x.parentNode; )
              x.nodeType === 1 && B.push({
                element: x,
                left: x.scrollLeft,
                top: x.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var H = B[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          ma = !!Js, Fs = Js = null;
        } finally {
          Dt = i, ut.p = u, tt.T = n;
        }
      }
      t.current = e, Vt = 2;
    }
  }
  function Hs() {
    if (Vt === 2) {
      Vt = 0;
      var t = xl, e = yu, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = tt.T, tt.T = null;
        var n = ut.p;
        ut.p = 2;
        var u = Dt;
        Dt |= 4;
        try {
          l_(t, e.alternate, e);
        } finally {
          Dt = u, ut.p = n, tt.T = l;
        }
      }
      Vt = 3;
    }
  }
  function Bs() {
    if (Vt === 4 || Vt === 3) {
      Vt = 0;
      var t = la;
      la = null, r1();
      var e = xl, l = yu, n = Xl, u = y_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Vt = 5 : (Vt = 0, yu = xl = null, C_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Rn = null), Qc(n), l = l.stateNode, We && typeof We.onCommitFiberRoot == "function")
        try {
          We.onCommitFiberRoot(
            Ca,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = tt.T, i = ut.p, ut.p = 2, tt.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < u.length; m++) {
            var p = u[m];
            o(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          tt.T = l, ut.p = i;
        }
      }
      if (u = na, o = ua, ua = null, u !== null && (na = null, o === null && (o = []), t !== null))
        for (p = 0; p < u.length; p++)
          l = (0, u[p])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Xl & 3) !== 0 && lc(), jl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === If ? si++ : (si = 0, If = e) : (si = 0, If = null), oi(0);
    }
  }
  function C_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Za(e)));
  }
  function lc() {
    return la !== null && (la.skipTransition(), la = null), Us(), Hs(), Bs(), Ys();
  }
  function Ys() {
    if (Vt !== 5) return !1;
    var t = xl, e = Cs;
    Cs = 0;
    var l = Qc(Xl), n = tt.T, u = ut.p;
    try {
      ut.p = 32 > l ? 32 : l, tt.T = null, l = xs, xs = null;
      var i = xl, o = Xl;
      if (Vt = 0, yu = xl = null, Xl = 0, (Dt & 6) !== 0) throw Error(f(331));
      var m = Dt;
      if (Dt |= 4, __(i.current), o_(
        i,
        i.current,
        o,
        l
      ), Dt = m, oi(0, !1), We && typeof We.onPostCommitFiberRoot == "function")
        try {
          We.onPostCommitFiberRoot(Ca, i);
        } catch {
        }
      return !0;
    } finally {
      ut.p = u, tt.T = n, C_(t, e);
    }
  }
  function x_(t, e, l) {
    e = ml(l, e), e = Pr(t.stateNode, e, 2), t = On(t, e, 2), t !== null && (Na(t, 2), jl(t));
  }
  function Rt(t, e, l) {
    if (t.tag === 3)
      x_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          x_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Rn === null || !Rn.has(n))) {
            t = ml(l, t), l = Ad(2), n = On(e, l, 2), n !== null && (Md(
              l,
              n,
              e,
              t
            ), Na(n, 2), jl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function ws(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Xy();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (Ms = !0, u.add(l), t = ky.bind(null, t, e, l), e.then(t, t));
  }
  function ky(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Yt === t && (Tt & l) === l && ((Wt === 4 || Wt === 3 && (Tt & 62914560) === Tt && 300 > ke() - kf) && (Dt & 2) === 0 ? ia(t, 0) : Ff |= l, ea === Tt && (ea = 0)), jl(t);
  }
  function N_(t, e) {
    e === 0 && (e = vh()), t = eu(t, e), t !== null && (Na(t, e), jl(t));
  }
  function Wy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), N_(t, l);
  }
  function $y(t, e) {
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
    n !== null && n.delete(e), N_(t, l);
  }
  function Iy(t, e) {
    return Lc(t, e);
  }
  var ca = null, ra = null, qs = !1, nc = !1, Gs = !1, Hn = 0;
  function jl(t) {
    t !== ra && t.next === null && (ra === null ? ca = ra = t : ra = ra.next = t), nc = !0, qs || (qs = !0, tg());
  }
  function oi(t, e) {
    if (!Gs && nc) {
      Gs = !0;
      do
        for (var l = !1, n = ca; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var i = 0;
            else {
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - $e(42 | t) + 1) - 1, i &= u & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, B_(n, i));
          } else
            i = Tt, i = Ji(
              n,
              n === Yt ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || xa(n, i) || (l = !0, B_(n, i));
          n = n.next;
        }
      while (l);
      Gs = !1;
    }
  }
  function Py() {
    R_();
  }
  function R_() {
    nc = qs = !1;
    var t = 0;
    Hn !== 0 && og() && (t = Hn);
    for (var e = ke(), l = null, n = ca; n !== null; ) {
      var u = n.next, i = U_(n, e);
      i === 0 ? (n.next = null, l === null ? ca = u : l.next = u, u === null && (ra = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (nc = !0)), n = u;
    }
    Vt !== 0 && Vt !== 5 || oi(t), Hn !== 0 && (Hn = 0);
  }
  function U_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - $e(i), m = 1 << o, p = u[o];
      p === -1 ? ((m & l) === 0 || (m & n) !== 0) && (u[o] = y1(m, e)) : p <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Yt, l = Tt, l = Ji(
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
          l = dh;
          break;
        case 32:
          l = Vi;
          break;
        case 268435456:
          l = _h;
          break;
        default:
          l = Vi;
      }
      return n = H_.bind(null, t), l = Lc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Xc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function H_(t, e) {
    if (Vt !== 0 && Vt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (lc() && t.callbackNode !== l)
      return null;
    var n = Tt;
    return n = Ji(
      t,
      t === Yt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (S_(t, n, e), U_(t, ke()), t.callbackNode != null && t.callbackNode === l ? H_.bind(null, t) : null);
  }
  function B_(t, e) {
    if (lc()) return null;
    S_(t, e, !0);
  }
  function tg() {
    dg(function() {
      (Dt & 6) !== 0 ? Lc(
        hh,
        Py
      ) : R_();
    });
  }
  function Ls() {
    if (Hn === 0) {
      var t = fu;
      t === 0 && (t = Qi, Qi <<= 1, (Qi & 261888) === 0 && (Qi = 256)), Hn = t;
    }
    return Hn;
  }
  function Y_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ii(t);
  }
  function eg(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var i = Y_(
        (u[Be] || null).action
      ), o = n.submitter;
      o && (e = (e = o[Be] || null) ? Y_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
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
                if (Hn !== 0) {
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
    var js = hr[Xs], lg = js.toLowerCase(), ng = js[0].toUpperCase() + js.slice(1);
    Al(
      lg,
      "on" + ng
    );
  }
  Al(c0, "onAnimationEnd"), Al(r0, "onAnimationIteration"), Al(s0, "onAnimationStart"), Al("dblclick", "onDoubleClick"), Al("focusin", "onFocus"), Al("focusout", "onBlur"), Al(hy, "onTransitionRun"), Al(dy, "onTransitionStart"), Al(_y, "onTransitionCancel"), Al(o0, "onTransitionEnd"), Nu("onMouseEnter", ["mouseout", "mouseover"]), Nu("onMouseLeave", ["mouseout", "mouseover"]), Nu("onPointerEnter", ["pointerout", "pointerover"]), Nu("onPointerLeave", ["pointerout", "pointerover"]), In(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), In(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), In("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), In(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), In(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), In(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var hi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ug = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hi)
  );
  function w_(t, e) {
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
  function St(t, e) {
    var l = e[bh];
    l === void 0 && (l = e[bh] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (q_(e, t, 2, !1), l.add(n));
  }
  function Vs(t, e, l) {
    var n = 0;
    e && (n |= 4), q_(
      l,
      t,
      n,
      e
    );
  }
  var uc = "_reactListening" + Math.random().toString(36).slice(2);
  function Qs(t) {
    if (!t[uc]) {
      t[uc] = !0, zh.forEach(function(l) {
        l !== "selectionchange" && (ug.has(l) || Vs(l, !1, t), Vs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[uc] || (e[uc] = !0, Vs("selectionchange", !1, e));
    }
  }
  function q_(t, e, l, n) {
    switch (Mm(e)) {
      case 2:
        var u = Wg;
        break;
      case 8:
        u = $g;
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
            if (o = $n(m), o === null) return;
            if (p = o.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    qh(function() {
      var M = i, R = Wc(l), B = [];
      t: {
        var z = h0.get(t);
        if (z !== void 0) {
          var x = lf, K = t;
          switch (t) {
            case "keypress":
              if (tf(l) === 0) break t;
            case "keydown":
            case "keyup":
              x = j1;
              break;
            case "focusin":
              K = "focus", x = lr;
              break;
            case "focusout":
              K = "blur", x = lr;
              break;
            case "beforeblur":
            case "afterblur":
              x = lr;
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
              x = Xh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              x = x1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              x = J1;
              break;
            case c0:
            case r0:
            case s0:
              x = U1;
              break;
            case o0:
              x = k1;
              break;
            case "scroll":
            case "scrollend":
              x = D1;
              break;
            case "wheel":
              x = $1;
              break;
            case "copy":
            case "cut":
            case "paste":
              x = B1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              x = Vh;
              break;
            case "submit":
              x = Z1;
              break;
            case "toggle":
            case "beforetoggle":
              x = P1;
          }
          var P = (e & 4) !== 0, ot = !P && (t === "scroll" || t === "scrollend"), A = P ? z !== null ? z + "Capture" : null : z;
          P = [];
          for (var O = M, C; O !== null; ) {
            var H = O;
            if (C = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || C === null || A === null || (H = Ha(O, A), H != null && P.push(
              di(O, H, C)
            )), ot) break;
            O = O.return;
          }
          0 < P.length && (z = new x(
            z,
            K,
            null,
            l,
            R
          ), B.push({ event: z, listeners: P }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (x = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", x && l !== kc && (K = l.relatedTarget || l.fromElement) && ($n(K) || K[Du]))
            break t;
          (z || x) && (K = R.window === R ? R : (x = R.ownerDocument) ? x.defaultView || x.parentWindow : window, z ? (x = l.relatedTarget || l.toElement, z = M, x = x ? $n(x) : null, x !== null && (ot = s(x), P = x.tag, x !== ot || P !== 5 && P !== 27 && P !== 6) && (x = null)) : (z = null, x = M), z !== x && (P = Xh, H = "onMouseLeave", A = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (P = Vh, H = "onPointerLeave", A = "onPointerEnter", O = "pointer"), ot = z == null ? K : Ua(z), C = x == null ? K : Ua(x), K = new P(
            H,
            O + "leave",
            z,
            l,
            R
          ), K.target = ot, K.relatedTarget = C, H = null, $n(R) === M && (P = new P(
            A,
            O + "enter",
            x,
            l,
            R
          ), P.target = C, P.relatedTarget = ot, H = P), ot = H, P = z && x ? W(
            z,
            x,
            ag
          ) : null, z !== null && G_(
            B,
            K,
            z,
            P,
            !1
          ), x !== null && ot !== null && G_(
            B,
            ot,
            x,
            P,
            !0
          )));
        }
        t: {
          if (z = M ? Ua(M) : window, x = z.nodeName && z.nodeName.toLowerCase(), x === "select" || x === "input" && z.type === "file")
            var I = $h;
          else if (kh(z))
            if (Ih)
              I = ry;
            else {
              I = fy;
              var bt = iy;
            }
          else
            x = z.nodeName, !x || x.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Fc(M.elementType) && (I = $h) : I = cy;
          if (I && (I = I(t, M))) {
            Wh(
              B,
              I,
              l,
              R
            );
            break t;
          }
          bt && bt(t, z, M);
        }
        switch (bt = M ? Ua(M) : window, t) {
          case "focusin":
            (kh(bt) || bt.contentEditable === "true") && (wu = bt, rr = M, ja = null);
            break;
          case "focusout":
            ja = rr = wu = null;
            break;
          case "mousedown":
            sr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            sr = !1, i0(B, l, R);
            break;
          case "selectionchange":
            if (oy) break;
          case "keydown":
          case "keyup":
            i0(B, l, R);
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
          Yu ? Jh(t, l) && (at = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (at = "onCompositionStart");
        at && (Qh && l.locale !== "ko" && (Yu || at !== "onCompositionStart" ? at === "onCompositionEnd" && Yu && (lt = Gh()) : (mn = R, Pc = "value" in mn ? mn.value : mn.textContent, Yu = !0)), bt = ac(M, at), 0 < bt.length && (at = new jh(
          at,
          t,
          null,
          l,
          R
        ), B.push({ event: at, listeners: bt }), lt ? at.data = lt : (lt = Fh(l), lt !== null && (at.data = lt)))), (lt = ey ? ly(t, l) : ny(t, l)) && (at = ac(M, "onBeforeInput"), 0 < at.length && (bt = new jh(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), B.push({
          event: bt,
          listeners: at
        }), bt.data = lt)), eg(
          B,
          t,
          M,
          l,
          R
        );
      }
      w_(B, e);
    });
  }
  function di(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ac(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, i = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || i === null || (u = Ha(t, l), u != null && n.unshift(
        di(t, u, i)
      ), u = Ha(t, e), u != null && n.push(
        di(t, u, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ag(t) {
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
      m !== 5 && m !== 26 && m !== 27 || M === null || (p = M, u ? (M = Ha(l, i), M != null && o.unshift(
        di(l, M, p)
      )) : u || (M = Ha(l, i), M != null && o.push(
        di(l, M, p)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var ig = /\r\n?/g, fg = /\u0000|\uFFFD/g;
  function L_(t) {
    return (typeof t == "string" ? t : "" + t).replace(ig, `
`).replace(fg, "");
  }
  function X_(t, e) {
    return e = L_(e), L_(t) === e;
  }
  function Ut(t, e, l, n, u, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Uu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Uu(t, "" + n);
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
        Yh(t, n, i);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Ut(t, e, "name", u.name, u, null), Ut(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ut(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ut(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ut(t, e, "encType", u.encType, u, null), Ut(t, e, "method", u.method, u, null), Ut(t, e, "target", u.target, u, null)));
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
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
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
        St("beforetoggle", t), St("toggle", t), Wi(t, "popover", n);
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
          l = A1.get(l) || l, Wi(t, l, n);
        else return;
    }
    Mt = !0;
  }
  function Ks(t, e, l, n, u, i) {
    switch (l) {
      case "style":
        Yh(t, n, i);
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
        if (typeof n == "string") Uu(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Uu(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && St("scroll", t);
        return;
      case "onScrollEnd":
        n != null && St("scrollend", t);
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
        if (!Ah.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), i = l.slice(2, u ? l.length - 7 : void 0), e = t[Be] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, u);
              break t;
            }
            Mt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Wi(t, l, n);
          }
        return;
    }
    Mt = !0;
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
        St("error", t), St("load", t);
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
                  Ut(t, e, i, o, l, null);
              }
          }
        u && Ut(t, e, "srcSet", l.srcSet, l, null), n && Ut(t, e, "src", l.src, l, null);
        return;
      case "input":
        St("invalid", t);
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
                  Ut(t, e, n, R, l, null);
              }
          }
        Rh(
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
        St("invalid", t), n = o = i = null;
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
                Ut(t, e, u, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Ru(t, !!n, e, !1) : l != null && Ru(t, !!n, l, !0);
        return;
      case "textarea":
        St("invalid", t), i = u = n = null;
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
                Ut(t, e, o, m, l, null);
            }
        Hh(t, n, u, i);
        return;
      case "option":
        for (p in l)
          if (l.hasOwnProperty(p) && (n = l[p], n != null))
            switch (p) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ut(t, e, p, n, l, null);
            }
        return;
      case "dialog":
        St("beforetoggle", t), St("toggle", t), St("cancel", t), St("close", t);
        break;
      case "iframe":
      case "object":
        St("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < hi.length; n++)
          St(hi[n], t);
        break;
      case "image":
        St("error", t), St("load", t);
        break;
      case "details":
        St("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        St("error", t), St("load", t);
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
                Ut(t, e, M, n, l, null);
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
      l.hasOwnProperty(m) && (n = l[m], n != null && Ut(t, e, m, n, l, null));
  }
  var cg = {};
  function rg(t, e, l, n) {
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
        for (x in l) {
          var B = l[x];
          if (l.hasOwnProperty(x) && B != null)
            switch (x) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = B;
              default:
                n.hasOwnProperty(x) || Ut(t, e, x, null, n, B);
            }
        }
        for (var z in n) {
          var x = n[z];
          if (B = l[z], n.hasOwnProperty(z) && (x != null || B != null))
            switch (z) {
              case "type":
                x !== B && (Mt = !0), i = x;
                break;
              case "name":
                x !== B && (Mt = !0), u = x;
                break;
              case "checked":
                x !== B && (Mt = !0), M = x;
                break;
              case "defaultChecked":
                x !== B && (Mt = !0), R = x;
                break;
              case "value":
                x !== B && (Mt = !0), o = x;
                break;
              case "defaultValue":
                x !== B && (Mt = !0), m = x;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (x != null)
                  throw Error(f(137, e));
                break;
              default:
                x !== B && Ut(
                  t,
                  e,
                  z,
                  x,
                  n,
                  B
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
        x = o = m = z = null;
        for (i in l)
          if (p = l[i], l.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                x = p;
              default:
                n.hasOwnProperty(i) || Ut(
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
                i !== p && (Mt = !0), z = i;
                break;
              case "defaultValue":
                i !== p && (Mt = !0), m = i;
                break;
              case "multiple":
                i !== p && (Mt = !0), o = i;
              default:
                i !== p && Ut(
                  t,
                  e,
                  u,
                  i,
                  n,
                  p
                );
            }
        e = m, l = o, n = x, z != null ? Ru(t, !!l, z, !1) : !!n != !!l && (e != null ? Ru(t, !!l, e, !0) : Ru(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        x = z = null;
        for (m in l)
          if (u = l[m], l.hasOwnProperty(m) && u != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ut(t, e, m, null, n, u);
            }
        for (o in n)
          if (u = n[o], i = l[o], n.hasOwnProperty(o) && (u != null || i != null))
            switch (o) {
              case "value":
                u !== i && (Mt = !0), z = u;
                break;
              case "defaultValue":
                u !== i && (Mt = !0), x = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== i && Ut(t, e, o, u, n, i);
            }
        Uh(t, z, x);
        return;
      case "option":
        for (var K in l)
          if (z = l[K], l.hasOwnProperty(K) && z != null && !n.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ut(
                  t,
                  e,
                  K,
                  null,
                  n,
                  z
                );
            }
        for (p in n)
          if (z = n[p], x = l[p], n.hasOwnProperty(p) && z !== x && (z != null || x != null))
            switch (p) {
              case "selected":
                z !== x && (Mt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Ut(
                  t,
                  e,
                  p,
                  z,
                  n,
                  x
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
        for (var P in l)
          z = l[P], l.hasOwnProperty(P) && z != null && !n.hasOwnProperty(P) && Ut(t, e, P, null, n, z);
        for (M in n)
          if (z = n[M], x = l[M], n.hasOwnProperty(M) && z !== x && (z != null || x != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                Ut(
                  t,
                  e,
                  M,
                  z,
                  n,
                  x
                );
            }
        return;
      default:
        if (Fc(e)) {
          for (var ot in l)
            z = l[ot], l.hasOwnProperty(ot) && z !== void 0 && !n.hasOwnProperty(ot) && Ks(
              t,
              e,
              ot,
              void 0,
              n,
              z
            );
          for (R in n)
            z = n[R], x = l[R], !n.hasOwnProperty(R) || z === x || z === void 0 && x === void 0 || Ks(
              t,
              e,
              R,
              z,
              n,
              x
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Ut(t, e, A, null, n, z);
    for (B in n)
      z = n[B], x = l[B], !n.hasOwnProperty(B) || z === x || z == null && x == null || Ut(t, e, B, z, n, x);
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
  function sg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], i = u.transferSize, o = u.initiatorType, m = u.duration;
        if (i && m && j_(o)) {
          for (o = 0, m = u.responseEnd, n += 1; n < l.length; n++) {
            var p = l[n], M = p.startTime;
            if (M > m) break;
            var R = p.transferSize, B = p.initiatorType;
            R && j_(B) && (p = p.responseEnd, o += R * (p < m ? 1 : (m - M) / (p - M)));
          }
          if (--n, e += 8 * (i + o) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Js = null, Fs = null;
  function _i(t) {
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
    return l = _i(
      l
    ).createElement(t), l[ye] = n, l[Be] = e, be(l, t, e), oe(l), l;
  }
  function ks(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ws = null;
  function og() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ws ? !1 : (Ws = t, !0) : (Ws = null, !1);
  }
  var $s = typeof setTimeout == "function" ? setTimeout : void 0, hg = typeof clearTimeout == "function" ? clearTimeout : void 0, K_ = typeof Promise == "function" ? Promise : void 0, J_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : $s, dg = typeof queueMicrotask == "function" ? queueMicrotask : typeof K_ < "u" ? function(t) {
    return K_.resolve(null).then(t).catch(_g);
  } : $s;
  function _g(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Bn(t) {
    return t === "head";
  }
  function F_(t, e) {
    var l = e, n = 0;
    do {
      var u = l.nextSibling;
      if (t.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(u), va(e);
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
            i[Ra] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && ao(t.ownerDocument.body);
      l = u;
    } while (l);
    va(e);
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
  function mg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Is(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return mg(e, l, t);
  }
  function vg(t) {
    return t.documentElement.clientHeight;
  }
  function yg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function gg(t, e, l, n, u, i, o, m, p) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var z = M.defaultView, x = z.navigation && z.navigation.transition, K = M.fonts.status;
          n();
          var P = [];
          if (K === "loaded" && (vg(M), M.fonts.status === "loading" && P.push(M.fonts.ready)), K = P.length, t !== null)
            for (var ot = t.suspenseyImages, A = 0, O = 0; O < ot.length; O++) {
              var C = ot[O];
              if (!C.complete) {
                var H = C.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += gm(C), A > cc) {
                    P.length = K;
                    break;
                  }
                  C = new Promise(
                    yg.bind(C)
                  ), P.push(C);
                }
              }
            }
          if (0 < P.length)
            return z = Promise.race([
              Promise.all(P),
              new Promise(function(I) {
                return setTimeout(I, 500);
              })
            ]).then(u, u), (x ? Promise.allSettled([x.finished, z]) : z).then(i, i);
          if (u(), x)
            return x.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      M.__reactViewTransition = R;
      var B = [];
      return R.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), x = 0; x < z.length; x++) {
            var K = z[x], P = K.effect, ot = P.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              B.push(K), K = P.getKeyframes();
              for (var A = ot = void 0, O = !0, C = 0; C < K.length; C++) {
                var H = K[C], I = H.width;
                if (ot === void 0) ot = I;
                else if (ot !== I) {
                  O = !1;
                  break;
                }
                if (I = H.height, A === void 0) A = I;
                else if (A !== I) {
                  O = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              O && ot !== void 0 && A !== void 0 && (P.setKeyframes(K), O = getComputedStyle(
                P.target,
                P.pseudoElement
              ), O.width !== ot || O.height !== A) && (O = K[0], O.width = ot, O.height = A, O = K[K.length - 1], O.width = ot, O.height = A, P.setKeyframes(K));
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
        for (var z = 0; z < B.length; z++)
          B[z].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), m();
      }), R;
    } catch {
      return n(), u(), o(), null;
    }
  }
  function gu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  gu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : w({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, gu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var i = l[u].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, gu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function I_(t) {
    return {
      name: t,
      group: new gu("group", t),
      imagePair: new gu("image-pair", t),
      old: new gu("old", t),
      new: new gu("new", t)
    };
  }
  function al(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  al.prototype.addEventListener = function(t, e, l) {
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
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = sa(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          Sg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function Sg(t, e, l, n) {
    return N(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  al.prototype.removeEventListener = function(t, e, l) {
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
      u = sa(u.optionsOrUseCapture), S(
        this._fragmentFiber.child,
        !1,
        pg,
        t,
        l,
        u
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function pg(t, e, l, n) {
    return N(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function sa(t) {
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
  al.prototype.dispatchEvent = function(t) {
    var e = E(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = N(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.addEventListener(
            i.type,
            i.attachedListener,
            sa(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          i = l[u], n.removeEventListener(
            i.type,
            i.attachedListener,
            sa(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, al.prototype.focus = function(t) {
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
    return t.tag === 6 ? !1 : (t = N(t), Rg(t, e));
  }
  al.prototype.focusLast = function(t) {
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
  al.prototype.blur = function() {
    var t = E(
      this._fragmentFiber
    );
    t !== null && (t = N(t), t = _i(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      Tg,
      t,
      void 0,
      void 0
    ));
  };
  function Tg(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  al.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    );
  };
  function bg(t, e) {
    return t.tag === 6 || (t = N(t), e.observe(t)), !1;
  }
  al.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        Eg,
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
  function Eg(t, e) {
    return t.tag === 6 || (t = N(t), e.unobserve(t)), !1;
  }
  var Nl = [], to = !1;
  function Og(t, e, l) {
    Nl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), to || (to = !0, Ug(function() {
      to = !1;
      var n = Nl;
      Nl = [];
      for (var u = 0; u < n.length; u++) {
        var i = n[u];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  al.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      zg,
      t,
      void 0,
      void 0
    ), t;
  };
  function zg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = N(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  al.prototype.getRootNode = function(t) {
    var e = E(
      this._fragmentFiber
    );
    return e === null ? this : N(e).getRootNode(t);
  }, al.prototype.compareDocumentPosition = function(t) {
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
    var n = N(e);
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
      return l === t ? u = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = N(l).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = N(l[0]), u = N(l[l.length - 1]);
    var i = D(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), m = u.compareDocumentPosition(t), p = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && u === t || p || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ag(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ag(t, e, l, n, u) {
    var i = $n(u);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = W(
      l,
      i,
      q
    ), e === null ? e = !1 : (S(
      e,
      !0,
      X,
      i,
      l
    ), i = L, L = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = W(
      n,
      i,
      q
    ), e === null ? e = !1 : (S(
      e,
      !0,
      V,
      i,
      n
    ), i = L, G = L = null, e = i !== null)), e) : !1;
  }
  function lm(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  al.prototype.scrollIntoView = function(t) {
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
        t = N(n), lm(t, l);
        return;
      }
      if (n = N(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var u = e[n];
      u.tag === 6 ? (u = N(u), lm(u, l)) : N(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Mg(t, e) {
    return t = N(t), nm(t, e), !1;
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
          sa(u.optionsOrUseCapture)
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
  function Dg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          sa(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Og(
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
  function Cg(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Ra])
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
  function Ug(t) {
    J_(function() {
      J_(function(e) {
        return t(e);
      });
    });
  }
  function cm(t, e, l) {
    switch (e = _i(l), t) {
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
      l.hasOwnProperty(n) && u != null && Ut(t, e, n, null, cg, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Rl && (t.onclick = null), ki(t);
  }
  function ao(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ki(t);
  }
  var Tl = /* @__PURE__ */ new Map(), sm = /* @__PURE__ */ new Set();
  function mi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var cn = ut.d;
  ut.d = {
    f: Hg,
    r: Bg,
    D: Yg,
    C: wg,
    L: qg,
    m: Gg,
    X: Xg,
    S: Lg,
    M: jg
  };
  function Hg() {
    var t = cn.f(), e = Pf();
    return t || e;
  }
  function Bg(t) {
    var e = Cu(t);
    e !== null && e.tag === 5 && e.type === "form" ? hd(e) : cn.r(t);
  }
  var oa = typeof document > "u" ? null : document;
  function om(t, e, l) {
    var n = oa;
    if (n && typeof e == "string" && e) {
      var u = dl(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), sm.has(u) || (sm.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), be(e, "link", t), oe(e), n.head.appendChild(e)));
    }
  }
  function Yg(t) {
    cn.D(t), om("dns-prefetch", t, null);
  }
  function wg(t, e) {
    cn.C(t, e), om("preconnect", t, e);
  }
  function qg(t, e, l) {
    cn.L(t, e, l);
    var n = oa;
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
          i = ha(t);
          break;
        case "script":
          i = da(t);
      }
      if (!(Tl.has(i) || (t = w(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Tl.set(i, t), n.querySelector(u) !== null || e === "style" && n.querySelector(vi(i)) || e === "script" && n.querySelector(yi(i))))) {
        var o = n.createElement("link");
        be(o, "link", t), e === "style" && (o[Fi] = !0, o.onload = o.onerror = function() {
          Oh(o);
        }), oe(o), n.head.appendChild(o);
      }
    }
  }
  function Gg(t, e) {
    cn.m(t, e);
    var l = oa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + dl(n) + '"][href="' + dl(t) + '"]', i = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = da(t);
      }
      if (!Tl.has(i) && (t = w({ rel: "modulepreload", href: t }, e), Tl.set(i, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(yi(i)))
              return;
        }
        n = l.createElement("link"), be(n, "link", t), oe(n), l.head.appendChild(n);
      }
    }
  }
  function Lg(t, e, l) {
    cn.S(t, e, l);
    var n = oa;
    if (n && t) {
      var u = xu(n).hoistableStyles, i = ha(t);
      e = e || "default";
      var o = u.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          vi(i)
        ))
          m.loading = 5;
        else {
          t = w(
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
  function Xg(t, e) {
    cn.X(t, e);
    var l = oa;
    if (l && t) {
      var n = xu(l).hoistableScripts, u = da(t), i = n.get(u);
      i || (i = l.querySelector(yi(u)), i || (t = w({ src: t, async: !0 }, e), (e = Tl.get(u)) && fo(t, e), i = l.createElement("script"), oe(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function jg(t, e) {
    cn.M(t, e);
    var l = oa;
    if (l && t) {
      var n = xu(l).hoistableScripts, u = da(t), i = n.get(u);
      i || (i = l.querySelector(yi(u)), i || (t = w({ src: t, async: !0, type: "module" }, e), (e = Tl.get(u)) && fo(t, e), i = l.createElement("script"), oe(i), be(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function hm(t, e, l, n) {
    var u = (u = ce.current) ? mi(u) : null;
    if (!u) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = ha(l.href), e = xu(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = ha(l.href);
          var i = xu(
            u
          ).hoistableStyles, o = i.get(t);
          if (o || (u = u.ownerDocument || u, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = u.querySelector(
            vi(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = Tl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Tl.set(t, i)), Vg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = da(l), e = xu(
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
  function ha(t) {
    return 'href="' + dl(t) + '"';
  }
  function vi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function dm(t) {
    return w({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Vg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Fi] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Fi] = !0, e.onload = e.onerror = Oh.bind(null, e), be(e, "link", l), oe(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function da(t) {
    return '[src="' + dl(t) + '"]';
  }
  function yi(t) {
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
          var u = w({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), oe(n), be(n, "style", u), ic(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = ha(l.href);
          var i = t.querySelector(
            vi(u)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, oe(i), i;
          n = dm(l), (u = Tl.get(u)) && io(n, u), i = (t.ownerDocument || t).createElement("link"), oe(i);
          var o = i;
          return o._p = new Promise(function(m, p) {
            o.onload = m, o.onerror = p;
          }), be(i, "link", n), e.state.loading |= 4, ic(i, l.precedence, t), e.instance = i;
        case "script":
          return i = da(l.src), (u = t.querySelector(
            yi(i)
          )) ? (e.instance = u, oe(u), u) : (n = l, (u = Tl.get(i)) && (n = w({}, l), fo(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), oe(u), be(u, "link", n), t.head.appendChild(u), e.instance = u);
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
      if (!(i[Ra] || i[ye] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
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
  function Qg(t, e, l) {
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += gm(e), t.suspenseyImages.push(e)), t = Jg.bind(t), e.decode().then(t, t));
  }
  function Zg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = ha(n.href), i = e.querySelector(
          vi(u)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = gi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, oe(i);
          return;
        }
        i = e.ownerDocument || e, n = dm(n), (u = Tl.get(u)) && io(n, u), i = i.createElement("link"), oe(i);
        var o = i;
        o._p = new Promise(function(m, p) {
          o.onload = m, o.onerror = p;
        }), be(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = gi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var cc = 0;
  function Kg(t, e) {
    return t.stylesheets && t.count === 0 && sc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && sc(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && cc === 0 && (cc = 62500 * sg());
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
  function gi() {
    this.count--, pm(this);
  }
  function Jg() {
    this.imgCount--, pm(this);
  }
  var rc = null;
  function sc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, rc = /* @__PURE__ */ new Map(), e.forEach(Fg, t), rc = null, gi.call(t));
  }
  function Fg(t, e) {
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
      u = e.instance, o = u.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, u), l.set(o, u), this.count++, n = gi.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), i ? i.parentNode.insertBefore(u, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var _a = {
    $$typeof: ht,
    Provider: null,
    Consumer: null,
    _currentValue: He,
    _currentValue2: He,
    _threadCount: 0
  };
  function kg(t, e, l, n, u, i, o, m, p) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = jc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = jc(0), this.hiddenUpdates = jc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Tm(t, e, l, n, u, i, o, m, p, M, R, B) {
    return t = new kg(
      t,
      e,
      l,
      o,
      p,
      M,
      R,
      B,
      m
    ), e = 1, i === !0 && (e |= 24), i = Ye(3, null, null, e), t.current = i, i.stateNode = t, e = Er(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Mr(i), t;
  }
  function bm(t) {
    return t ? (t = Lu, t) : Lu;
  }
  function Em(t, e, l, n, u, i) {
    u = bm(u), n.context === null ? n.context = u : n.pendingContext = u, n = En(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = On(t, n, e), l !== null && (Le(l, t, e), ka(l, t, e));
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
      var e = eu(t, 67108864);
      e !== null && Le(e, t, 67108864), ro(t, 67108864);
    }
  }
  function Am(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ul();
      e = Vc(e);
      var l = eu(t, e);
      l !== null && Le(l, t, e), ro(t, e);
    }
  }
  var ma = !0;
  function Wg(t, e, l, n) {
    var u = tt.T;
    tt.T = null;
    var i = ut.p;
    try {
      ut.p = 2, so(t, e, l, n);
    } finally {
      ut.p = i, tt.T = u;
    }
  }
  function $g(t, e, l, n) {
    var u = tt.T;
    tt.T = null;
    var i = ut.p;
    try {
      ut.p = 8, so(t, e, l, n);
    } finally {
      ut.p = i, tt.T = u;
    }
  }
  function so(t, e, l, n) {
    if (ma) {
      var u = oo(n);
      if (u === null)
        Zs(
          t,
          e,
          n,
          oc,
          l
        ), Dm(t, n);
      else if (Pg(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (Dm(t, n), e & 4 && -1 < Ig.indexOf(t)) {
        for (; u !== null; ) {
          var i = Cu(u);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Wn(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var p = 1 << 31 - $e(o);
                      m.entanglements[1] |= p, o &= ~p;
                    }
                    jl(i), (Dt & 6) === 0 && (Wf = ke() + 500, oi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = eu(i, 2), m !== null && Le(m, i, 2), Pf(), ro(i, 2);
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
    if (oc = null, t = $n(t), t !== null) {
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
        switch (s1()) {
          case hh:
            return 2;
          case dh:
            return 8;
          case Vi:
          case o1:
            return 32;
          case _h:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var _o = !1, Yn = null, wn = null, qn = null, Si = /* @__PURE__ */ new Map(), pi = /* @__PURE__ */ new Map(), Gn = [], Ig = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Dm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Yn = null;
        break;
      case "dragenter":
      case "dragleave":
        wn = null;
        break;
      case "mouseover":
      case "mouseout":
        qn = null;
        break;
      case "pointerover":
      case "pointerout":
        Si.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        pi.delete(e.pointerId);
    }
  }
  function Ti(t, e, l, n, u, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [u]
    }, e !== null && (e = Cu(e), e !== null && zm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function Pg(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return Yn = Ti(
          Yn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return wn = Ti(
          wn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return qn = Ti(
          qn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var i = u.pointerId;
        return Si.set(
          i,
          Ti(
            Si.get(i) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return i = u.pointerId, pi.set(
          i,
          Ti(
            pi.get(i) || null,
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
    var e = $n(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, Th(t.priority, function() {
              Am(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, Th(t.priority, function() {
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
        return e = Cu(l), e !== null && zm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function xm(t, e, l) {
    hc(t) && l.delete(e);
  }
  function tS() {
    _o = !1, Yn !== null && hc(Yn) && (Yn = null), wn !== null && hc(wn) && (wn = null), qn !== null && hc(qn) && (qn = null), Si.forEach(xm), pi.forEach(xm);
  }
  function dc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, _o || (_o = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      tS
    )));
  }
  var _c = null;
  function Nm(t) {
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
          var i = Cu(l);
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
  function va(t) {
    function e(p) {
      return dc(p, t);
    }
    Yn !== null && dc(Yn, t), wn !== null && dc(wn, t), qn !== null && dc(qn, t), Si.forEach(e), pi.forEach(e);
    for (var l = 0; l < Gn.length; l++) {
      var n = Gn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Gn.length && (l = Gn[0], l.blockedOn === null); )
      Cm(l), l.blockedOn === null && Gn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], i = l[n + 1], o = u[Be] || null;
        if (typeof i == "function")
          o || Nm(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (u = i, o = i[Be] || null)
              m = o.formAction;
            else if (ho(u) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), Nm(l);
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
    var l = e.current, n = ul();
    Em(l, n, t, e, null, null);
  }, mc.prototype.unmount = mo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Em(t.current, 2, null, t, null, null), Pf(), e[Du] = null;
    }
  };
  function mc(t) {
    this._internalRoot = t;
  }
  mc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ph();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Gn.length && e !== 0 && e < Gn[l].priority; l++) ;
      Gn.splice(l, 0, t), l === 0 && Cm(t);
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
  ut.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? y(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var eS = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: tt,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var vc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vc.isDisabled && vc.supportsFiber)
      try {
        Ca = vc.inject(
          eS
        ), We = vc;
      } catch {
      }
  }
  return bi.createRoot = function(t, e) {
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
    ), t[Du] = e.current, Qs(t), new mo(e);
  }, bi.hydrateRoot = function(t, e, l) {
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
    ), e.context = bm(null), l = e.current, n = ul(), n = Vc(n), u = En(n), u.callback = null, On(l, u, n), l = n, e.current.lanes = l, Na(e, l), jl(e), t[Du] = e.current, Qs(t), new mc(e);
  }, bi.version = "19.3.1", bi;
}
var Xm;
function oS() {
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
  return _(), yo.exports = sS(), yo.exports;
}
var hS = oS(), To = { exports: {} }, Ei = {};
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
function dS() {
  if (jm) return Ei;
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
  return Ei.Fragment = a, Ei.jsx = c, Ei.jsxs = c, Ei;
}
var Vm;
function _S() {
  return Vm || (Vm = 1, To.exports = dS()), To.exports;
}
var Qt = _S();
function rn(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function ov(_, a) {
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
var sl = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Ri = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Ko, Oe, jt, El = 1e8, Bt = 1 / El, Ro = Math.PI * 2, mS = Ro / 4, vS = 0, hv = Math.sqrt, yS = Math.cos, gS = Math.sin, me = function(a) {
  return typeof a == "string";
}, $t = function(a) {
  return typeof a == "function";
}, on = function(a) {
  return typeof a == "number";
}, Jo = function(a) {
  return typeof a > "u";
}, Kl = function(a) {
  return typeof a == "object";
}, je = function(a) {
  return a !== !1;
}, Fo = function() {
  return typeof window < "u";
}, yc = function(a) {
  return $t(a) || me(a);
}, dv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, De = Array.isArray, SS = /random\([^)]+\)/g, pS = /,\s*/g, Qm = /(?:-?\.?\d|\.)+/gi, _v = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, ga = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, bo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, mv = /[+-]=-?[.\d]+/, TS = /[^,'"\[\]\s]+/gi, bS = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Kt, Vl, Uo, ko, ol = {}, Oc = {}, vv, yv = function(a) {
  return (Oc = Ea(a, ol)) && Ke;
}, Wo = function(a, c) {
  return console.warn("Invalid property", a, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Ui = function(a, c) {
  return !c && console.warn(a);
}, gv = function(a, c) {
  return a && (ol[a] = c) && Oc && (Oc[a] = c) || ol;
}, Hi = function() {
  return 0;
}, ES = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, Tc = {
  suppressEvents: !0,
  kill: !1
}, OS = {
  suppressEvents: !0
}, $o = {}, Qn = [], Ho = {}, Sv, il = {}, Eo = {}, Zm = 30, bc = [], Io = "", Po = function(a) {
  var c = a[0], f, r;
  if (Kl(c) || $t(c) || (a = [a]), !(f = (c._gsap || {}).harness)) {
    for (r = bc.length; r-- && !bc[r].targetTest(c); )
      ;
    f = bc[r];
  }
  for (r = a.length; r--; )
    a[r] && (a[r]._gsap || (a[r]._gsap = new Xv(a[r], f))) || a.splice(r, 1);
  return a;
}, Eu = function(a) {
  return a._gsap || Po(Ol(a))[0]._gsap;
}, pv = function(a, c, f) {
  return (f = a[c]) && $t(f) ? a[c]() : Jo(f) && a.getAttribute && a.getAttribute(c) || f;
}, Ve = function(a, c) {
  return (a = a.split(",")).forEach(c) || a;
}, ee = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Zt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, pa = function(a, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return a = parseFloat(a), f === "+" ? a + r : f === "-" ? a - r : f === "*" ? a * r : a / r;
}, zS = function(a, c) {
  for (var f = c.length, r = 0; a.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, zc = function() {
  var a = Qn.length, c = Qn.slice(0), f, r;
  for (Ho = {}, Qn.length = 0, f = 0; f < a; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, th = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, Tv = function(a, c, f, r) {
  Qn.length && !Oe && zc(), a.render(c, f, !!(Oe && c < 0 && th(a))), Qn.length && !Oe && zc();
}, bv = function(a) {
  var c = parseFloat(a);
  return (c || c === 0) && (a + "").match(TS).length < 2 ? c : me(a) ? a.trim() : a;
}, Ev = function(a) {
  return a;
}, hl = function(a, c) {
  for (var f in c)
    f in a || (a[f] = c[f]);
  return a;
}, AS = function(a) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && a || r === "ease" || (c[r] = f[r]);
  };
}, Ea = function(a, c) {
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
}, Ci = function(a) {
  var c = a.parent || Kt, f = a.keyframes ? AS(De(a.keyframes)) : hl;
  if (je(a.inherit))
    for (; c; )
      f(a, c.vars.defaults), c = c.parent || c._dp;
  return a;
}, MS = function(a, c) {
  for (var f = a.length, r = f === c.length; r && f-- && a[f] === c[f]; )
    ;
  return f < 0;
}, Ov = function(a, c, f, r, s) {
  var h = a[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = a[f], a[f] = c), c._next ? c._next._prev = c : a[r] = c, c._prev = h, c.parent = c._dp = a, c;
}, Uc = function(a, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : a[f] === c && (a[f] = h), h ? h._prev = s : a[r] === c && (a[r] = s), c._next = c._prev = c.parent = null;
}, Kn = function(a, c) {
  a.parent && (!c || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, Ou = function(a, c) {
  if (a && (!c || c._end > a._dur || c._start < 0))
    for (var f = a; f; )
      f._dirty = 1, f = f.parent;
  return a;
}, DS = function(a) {
  for (var c = a.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return a;
}, Bo = function(a, c, f, r) {
  return a._startAt && (Oe ? a._startAt.revert(Tc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(c, !0, r));
}, CS = function _(a) {
  return !a || a._ts && _(a.parent);
}, Jm = function(a) {
  return a._repeat ? Oa(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Oa = function(a, c) {
  var f = Math.floor(a = Zt(a / c));
  return a && f === a ? f - 1 : f;
}, Mc = function(a, c) {
  return (a - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, Hc = function(a) {
  return a._end = Zt(a._start + (a._tDur / Math.abs(a._ts || a._rts || Bt) || 0));
}, Bc = function(a, c) {
  var f = a._dp;
  return f && f.smoothChildTiming && a._ts && (a._start = Zt(f._time - (a._ts > 0 ? c / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - c) / -a._ts)), Hc(a), f._dirty || Ou(f, a)), a;
}, zv = function(a, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < a._time && (c._dur || !c.add)) && (f = Mc(a.rawTime(), c), (!c._dur || Xi(0, c.totalDuration(), f) - c._tTime > Bt) && c.render(f, !0)), Ou(a, c)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (f = a; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    a._zTime = -Bt;
  }
}, Ql = function(a, c, f, r) {
  return c.parent && Kn(c), c._start = Zt((on(f) ? f : !f && Dc(c) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : f || a !== Kt ? bl(a, f, c) : a._time) + c._delay), c._end = Zt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), Ov(a, c, "_first", "_last", a._sort ? "_start" : 0), Dc(c) || (a._recent = c), r || zv(a, c), a._ts < 0 && Bc(a, a._tTime), a;
}, Av = function(a, c) {
  return (ol.ScrollTrigger || Wo("scrollTrigger", c)) && ol.ScrollTrigger.create(c, a);
}, Mv = function(a, c, f, r, s) {
  if (lh(a, c, s), !a._initted)
    return 1;
  if (!f && a._pt && !Oe && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && Sv !== fl.frame)
    return Qn.push(a), a._lazy = [s, r], 1;
}, xS = function _(a) {
  var c = a.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Dc = function(a) {
  var c = a.data;
  return c === "isFromStart" || c === "isStart";
}, NS = function(a, c, f, r) {
  var s = a.ratio, h = c < 0 || !c && (!a._start && xS(a) && !(!a._initted && Dc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Dc(a)) ? 0 : 1, d = a._rDelay, v = 0, g, y, S;
  if (d && a._repeat && (v = Xi(0, a._tDur, c), y = Oa(v, d), a._yoyo && y & 1 && (h = 1 - h), y !== Oa(a._tTime, d) && (s = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== s || Oe || r || a._zTime === Bt || !c && a._zTime) {
    if (!a._initted && Mv(a, c, r, f, v))
      return;
    for (S = a._zTime, a._zTime = c || (f ? Bt : 0), f || (f = c && !S), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = v, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && Bo(a, c, f, !0), a._onUpdate && !f && cl(a, "onUpdate"), v && a._repeat && !f && a.parent && cl(a, "onRepeat"), (c >= a._tDur || c < 0) && a.ratio === h && (h && Kn(a, 1), !f && !Oe && (cl(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = c);
}, RS = function(a, c, f) {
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
}, za = function(a, c, f, r) {
  var s = a._repeat, h = Zt(c) || 0, d = a._tTime / a._tDur;
  return d && !r && (a._time *= h / a._dur), a._dur = h, a._tDur = s ? s < 0 ? 1e10 : Zt(h * (s + 1) + a._rDelay * s) : h, d > 0 && !r && Bc(a, a._tTime = a._tDur * d), a.parent && Hc(a), f || Ou(a.parent, a), a;
}, Fm = function(a) {
  return a instanceof Xe ? Ou(a) : za(a, a._dur);
}, US = {
  _start: 0,
  endTime: Hi,
  totalDuration: Hi
}, bl = function _(a, c, f) {
  var r = a.labels, s = a._recent || US, h = a.duration() >= El ? s.endTime(!1) : a._dur, d, v, g;
  return me(c) && (isNaN(c) || c in r) ? (v = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), v === "<" || v === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (v === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (v = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (v = v / 100 * (De(f) ? f[0] : f).totalDuration()), d > 1 ? _(a, c.substr(0, d - 1), f) + v : h + v)) : c == null ? h : +c;
}, xi = function(a, c, f) {
  var r = on(c[1]), s = (r ? 2 : 1) + (a < 2 ? 0 : 1), h = c[s], d, v;
  if (r && (h.duration = c[1]), h.parent = f, a) {
    for (d = h, v = f; v && !("immediateRender" in d); )
      d = v.vars.defaults || {}, v = je(v.vars.inherit) && v.parent;
    h.immediateRender = je(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new ie(c[0], h, c[s + 1]);
}, kn = function(a, c) {
  return a || a === 0 ? c(a) : c;
}, Xi = function(a, c, f) {
  return f < a ? a : f > c ? c : f;
}, Me = function(a, c) {
  return !me(a) || !(c = bS.exec(a)) ? "" : c[1];
}, HS = function(a, c, f) {
  return kn(f, function(r) {
    return Xi(a, c, r);
  });
}, Yo = [].slice, Dv = function(a, c) {
  return a && Kl(a) && "length" in a && (!c && !a.length || a.length - 1 in a && Kl(a[0])) && !a.nodeType && a !== Vl;
}, BS = function(a, c, f) {
  return f === void 0 && (f = []), a.forEach(function(r) {
    var s;
    return me(r) && !c || Dv(r, 1) ? (s = f).push.apply(s, Ol(r)) : f.push(r);
  }) || f;
}, Ol = function(a, c, f) {
  return jt && !c && jt.selector ? jt.selector(a) : me(a) && !f && (Uo || !Aa()) ? Yo.call((c || ko).querySelectorAll(a), 0) : De(a) ? BS(a, f) : Dv(a) ? Yo.call(a, 0) : a ? [a] : [];
}, wo = function(a) {
  return a = Ol(a)[0] || Ui("Invalid scope") || {}, function(c) {
    var f = a.current || a.nativeElement || a;
    return Ol(c, f.querySelectorAll ? f : f === a ? Ui("Invalid scope") || ko.createElement("div") : a);
  };
}, Cv = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, xv = function(a) {
  if ($t(a))
    return a;
  var c = Kl(a) ? a : {
    each: a
  }, f = zu(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, v = isNaN(r) || d, g = c.axis, y = r, S = r;
  return me(r) ? y = S = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && v && (y = r[0], S = r[1]), function(E, D, U) {
    var b = (U || c).length, N = h[b], L, G, X, V, q, W, w, j, Z;
    if (!N) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, El])[1], !Z) {
        for (w = -El; w < (w = U[Z++].getBoundingClientRect().left) && Z < b; )
          ;
        Z < b && Z--;
      }
      for (N = h[b] = [], L = v ? Math.min(Z, b) * y - 0.5 : r % Z, G = Z === El ? 0 : v ? b * S / Z - 0.5 : r / Z | 0, w = 0, j = El, W = 0; W < b; W++)
        X = W % Z - L, V = G - (W / Z | 0), N[W] = q = g ? Math.abs(g === "y" ? V : X) : hv(X * X + V * V), q > w && (w = q), q < j && (j = q);
      r === "random" && Cv(N), N.max = w - j, N.min = j, N.v = b = (parseFloat(c.amount) || parseFloat(c.each) * (Z > b ? b - 1 : g ? g === "y" ? b / Z : Z : Math.max(Z, b / Z)) || 0) * (r === "edges" ? -1 : 1), N.b = b < 0 ? s - b : s, N.u = Me(c.amount || c.each) || 0, f = f && b < 0 ? FS(f) : f;
    }
    return b = (N[E] - N.min) / N.max || 0, Zt(N.b + (f ? f(b) : b) * N.v) + N.u;
  };
}, qo = function(a) {
  var c = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(f) {
    var r = Zt(Math.round(parseFloat(f) / a) * a * c);
    return (r - r % 1) / c + (on(f) ? 0 : Me(f));
  };
}, Nv = function(a, c) {
  var f = De(a), r, s;
  return !f && Kl(a) && (r = f = a.radius || El, a.values ? (a = Ol(a.values), (s = !on(a[0])) && (r *= r)) : a = qo(a.increment)), kn(c, f ? $t(a) ? function(h) {
    return s = a(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), v = parseFloat(s ? h.y : 0), g = El, y = 0, S = a.length, E, D; S--; )
      s ? (E = a[S].x - d, D = a[S].y - v, E = E * E + D * D) : E = Math.abs(a[S] - d), E < g && (g = E, y = S);
    return y = !r || g <= r ? a[y] : h, s || y === h || on(h) ? y : y + Me(h);
  } : qo(a));
}, Rv = function(a, c, f, r) {
  return kn(De(a) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return De(a) ? a[~~(Math.random() * a.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((a - f / 2 + Math.random() * (c - a + f * 0.99)) / f) * f * r) / r;
  });
}, YS = function() {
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
}, qS = function(a, c, f) {
  return Hv(a, c, 0, 1, f);
}, Uv = function(a, c, f) {
  return kn(f, function(r) {
    return a[~~c(r)];
  });
}, GS = function _(a, c, f) {
  var r = c - a;
  return De(a) ? Uv(a, _(0, a.length), c) : kn(f, function(s) {
    return (r + (s - a) % r) % r + a;
  });
}, LS = function _(a, c, f) {
  var r = c - a, s = r * 2;
  return De(a) ? Uv(a, _(0, a.length - 1), c) : kn(f, function(h) {
    return h = (s + (h - a) % s) % s || 0, a + (h > r ? s - h : h);
  });
}, Bi = function(a) {
  return a.replace(SS, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(pS);
    return Rv(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Hv = function(a, c, f, r, s) {
  var h = c - a, d = r - f;
  return kn(s, function(v) {
    return f + ((v - a) / h * d || 0);
  });
}, XS = function _(a, c, f, r) {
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
    } else r || (a = Ea(De(a) ? [] : {}, a));
    if (!y) {
      for (v in c)
        eh.call(d, a, v, "get", c[v]);
      s = function(U) {
        return ah(U, d) || (h ? a.p : a);
      };
    }
  }
  return kn(f, s);
}, km = function(a, c, f) {
  var r = a.labels, s = El, h, d, v;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (v = h, s = d);
  return v;
}, cl = function(a, c, f) {
  var r = a.vars, s = r[c], h = jt, d = a._ctx, v, g, y;
  if (s)
    return v = r[c + "Params"], g = r.callbackScope || a, f && Qn.length && zc(), d && (jt = d), y = v ? s.apply(g, v) : s.call(g), jt = h, y;
}, Mi = function(a) {
  return Kn(a), a.scrollTrigger && a.scrollTrigger.kill(!!Oe), a.progress() < 1 && cl(a, "onInterrupt"), a;
}, Sa, Bv = [], Yv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Fo() || a.headless) {
      var c = a.name, f = $t(a), r = c && !f && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Hi,
        render: ah,
        add: eh,
        kill: up,
        modifier: np,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: uh,
        aliases: {},
        register: 0
      };
      if (Aa(), a !== r) {
        if (il[c])
          return;
        hl(r, hl(Ac(a, s), h)), Ea(r.prototype, Ea(s, Ac(a, h))), il[r.prop = c] = r, a.targetTest && (bc.push(r), $o[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      gv(c, r), a.register && a.register(Ke, r, Qe);
    } else
      Bv.push(a);
}, wt = 255, Di = {
  aqua: [0, wt, wt],
  lime: [0, wt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, wt],
  navy: [0, 0, 128],
  white: [wt, wt, wt],
  olive: [128, 128, 0],
  yellow: [wt, wt, 0],
  orange: [wt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [wt, 0, 0],
  pink: [wt, 192, 203],
  cyan: [0, wt, wt],
  transparent: [wt, wt, wt, 0]
}, Oo = function(a, c, f) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? c + (f - c) * a * 6 : a < 0.5 ? f : a * 3 < 2 ? c + (f - c) * (2 / 3 - a) * 6 : c) * wt + 0.5 | 0;
}, wv = function(a, c, f) {
  var r = a ? on(a) ? [a >> 16, a >> 8 & wt, a & wt] : 0 : Di.black, s, h, d, v, g, y, S, E, D, U;
  if (!r) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Di[a])
      r = Di[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + s + s + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return r = parseInt(a.substr(1, 6), 16), [r >> 16, r >> 8 & wt, r & wt, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), r = [a >> 16, a >> 8 & wt, a & wt];
    } else if (a.substr(0, 3) === "hsl") {
      if (r = U = a.match(Qm), !c)
        v = +r[0] % 360 / 360, g = +r[1] / 100, y = +r[2] / 100, h = y <= 0.5 ? y * (g + 1) : y + g - y * g, s = y * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = Oo(v + 1 / 3, s, h), r[1] = Oo(v, s, h), r[2] = Oo(v - 1 / 3, s, h);
      else if (~a.indexOf("="))
        return r = a.match(_v), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = a.match(Qm) || Di.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / wt, h = r[1] / wt, d = r[2] / wt, S = Math.max(s, h, d), E = Math.min(s, h, d), y = (S + E) / 2, S === E ? v = g = 0 : (D = S - E, g = y > 0.5 ? D / (2 - S - E) : D / (S + E), v = S === s ? (h - d) / D + (h < d ? 6 : 0) : S === h ? (d - s) / D + 2 : (s - h) / D + 4, v *= 60), r[0] = ~~(v + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(y * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, qv = function(a) {
  var c = [], f = [], r = -1;
  return a.split(Zn).forEach(function(s) {
    var h = s.match(ga) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Wm = function(a, c, f) {
  var r = "", s = (a + r).match(Zn), h = c ? "hsla(" : "rgba(", d = 0, v, g, y, S;
  if (!s)
    return a;
  if (s = s.map(function(E) {
    return (E = wv(E, c, 1)) && h + (c ? E[0] + "," + E[1] + "%," + E[2] + "%," + E[3] : E.join(",")) + ")";
  }), f && (y = qv(a), v = f.c, v.join(r) !== y.c.join(r)))
    for (g = a.replace(Zn, "1").split(ga), S = g.length - 1; d < S; d++)
      r += g[d] + (~v.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (y.length ? y : s.length ? s : f).shift());
  if (!g)
    for (g = a.split(Zn), S = g.length - 1; d < S; d++)
      r += g[d] + s[d];
  return r + g[S];
}, Zn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Di)
    _ += "|" + a + "\\b";
  return new RegExp(_ + ")", "gi");
})(), jS = /hsl[a]?\(/, Gv = function(a) {
  var c = a.join(" "), f;
  if (Zn.lastIndex = 0, Zn.test(c))
    return f = jS.test(c), a[1] = Wm(a[1], f), a[0] = Wm(a[0], f, qv(a[1])), !0;
}, Yi, fl = (function() {
  var _ = Date.now, a = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], v, g, y, S, E, D, U = function b(N) {
    var L = _() - r, G = N === !0, X, V, q, W;
    if ((L > a || L < 0) && (f += L - c), r += L, q = r - f, X = q - h, (X > 0 || G) && (W = ++S.frame, E = q - S.time * 1e3, S.time = q = q / 1e3, h += X + (X >= s ? 0 : s - X), V = 1), G || (v = g(b)), V)
      for (D = 0; D < d.length; D++)
        d[D](q, E, W, N);
  };
  return S = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(N) {
      return E / (1e3 / (N || 60));
    },
    wake: function() {
      vv && (!Uo && Fo() && (Vl = Uo = window, ko = Vl.document || {}, ol.gsap = Ke, (Vl.gsapVersions || (Vl.gsapVersions = [])).push(Ke.version), yv(Oc || Vl.GreenSockGlobals || !Vl.gsap && Vl || {}), Bv.forEach(Yv)), y = typeof requestAnimationFrame < "u" && requestAnimationFrame, v && S.sleep(), g = y || function(N) {
        return setTimeout(N, h - S.time * 1e3 + 1 | 0);
      }, Yi = 1, U(2));
    },
    sleep: function() {
      (y ? cancelAnimationFrame : clearTimeout)(v), Yi = 0, g = Hi;
    },
    lagSmoothing: function(N, L) {
      a = N || 1 / 0, c = Math.min(L || 33, a);
    },
    fps: function(N) {
      s = 1e3 / (N || 240), h = S.time * 1e3 + s;
    },
    add: function(N, L, G) {
      var X = L ? function(V, q, W, w) {
        N(V, q, W, w), S.remove(X);
      } : N;
      return S.remove(N), d[G ? "unshift" : "push"](X), Aa(), X;
    },
    remove: function(N, L) {
      ~(L = d.indexOf(N)) && d.splice(L, 1) && D >= L && D--;
    },
    _listeners: d
  }, S;
})(), Aa = function() {
  return !Yi && fl.wake();
}, Et = {}, VS = /^[\d.\-M][\d.\-,\s]/, QS = /["']/g, ZS = function(a) {
  for (var c = {}, f = a.substr(1, a.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, v, g; s < h; s++)
    v = f[s], d = s !== h - 1 ? v.lastIndexOf(",") : v.length, g = v.substr(0, d), c[r] = isNaN(g) ? g.replace(QS, "").trim() : +g, r = v.substr(d + 1).trim();
  return c;
}, KS = function(a) {
  var c = a.indexOf("(") + 1, f = a.indexOf(")"), r = a.indexOf("(", c);
  return a.substring(c, ~r && r < f ? a.indexOf(")", f + 1) : f);
}, JS = function(a) {
  var c = (a + "").split("("), f = Et[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~a.indexOf("{") ? [ZS(c[1])] : KS(a).split(",").map(bv)) : Et._CE && VS.test(a) ? Et._CE("", a) : f;
}, FS = function(a) {
  return function(c) {
    return 1 - a(1 - c);
  };
}, zu = function(a, c) {
  return a && ($t(a) ? a : Et[a] || JS(a)) || c;
}, Mu = function(a, c, f, r) {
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
  return Ve(a, function(d) {
    Et[d] = ol[d] = s, Et[h = d.toLowerCase()] = f;
    for (var v in s)
      Et[h + (v === "easeIn" ? ".in" : v === "easeOut" ? ".out" : ".inOut")] = Et[d + "." + v] = s[v];
  }), s;
}, Lv = function(a) {
  return function(c) {
    return c < 0.5 ? (1 - a(1 - c * 2)) / 2 : 0.5 + a((c - 0.5) * 2) / 2;
  };
}, zo = function _(a, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (a ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / Ro * (Math.asin(1 / r) || 0), d = function(y) {
    return y === 1 ? 1 : r * Math.pow(2, -10 * y) * gS((y - h) * s) + 1;
  }, v = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Lv(d);
  return s = Ro / s, v.config = function(g, y) {
    return _(a, g, y);
  }, v;
}, Ao = function _(a, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = a === "out" ? f : a === "in" ? function(s) {
    return 1 - f(1 - s);
  } : Lv(f);
  return r.config = function(s) {
    return _(a, s);
  }, r;
};
Ve("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, a) {
  var c = a < 5 ? a + 1 : a;
  Mu(_ + ",Power" + (c - 1), a ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
Et.Linear.easeNone = Et.none = Et.Linear.easeIn;
Mu("Elastic", zo("in"), zo("out"), zo());
(function(_, a) {
  var c = 1 / a, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / a, 2) + 0.75 : d < r ? _ * (d -= 2.25 / a) * d + 0.9375 : _ * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Mu("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
Mu("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Mu("Circ", function(_) {
  return -(hv(1 - _ * _) - 1);
});
Mu("Sine", function(_) {
  return _ === 1 ? 1 : -yS(_ * mS) + 1;
});
Mu("Back", Ao("in"), Ao("out"), Ao());
Et.SteppedEase = Et.steps = ol.SteppedEase = {
  config: function(a, c) {
    a === void 0 && (a = 1);
    var f = 1 / a, r = a + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Bt;
    return function(d) {
      return ((r * Xi(0, h, d) | 0) + s) * f;
    };
  }
};
Ri.ease = Et["quad.out"];
Ve("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Io += _ + "," + _ + "Params,";
});
var Xv = function(a, c) {
  this.id = vS++, a._gsap = this, this.target = a, this.harness = c, this.get = c ? c.get : pv, this.set = c ? c.getSetter : uh;
}, wi = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, za(this, +c.duration, 1, 1), this.data = c.data, jt && (this._ctx = jt, jt.data.push(this)), Yi || fl.wake();
  }
  var a = _.prototype;
  return a.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, a.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, za(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(f, r) {
    if (Aa(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Bc(this, f), !s._dp || s.parent || zv(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Ql(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Bt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), Tv(this, f, r)), this;
  }, a.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Jm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, a.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Jm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? Oa(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Bt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? Mc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Bt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Xi(-Math.abs(this._delay), d, s), r !== !1), Hc(this), DS(this);
  }, a.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Aa(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Bt, h;
        if (s)
          for (this._tTime -= Bt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Bt) {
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
    return this._start + (je(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Mc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, a.revert = function(f) {
    f === void 0 && (f = OS);
    var r = Oe;
    return Oe = f, th(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), Oe = r, this;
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
    return this.totalTime(bl(this, f), je(r));
  }, a.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, je(r)), this._dur || (this._zTime = -Bt), this;
  }, a.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, a.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, a.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Bt : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Bt, this;
  }, a.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Bt);
  }, a.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, a.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = $t(f) ? f : Ev, v = function() {
        var y = r.then;
        r.then = null, s && s(), $t(d) && (d = d(r)) && (d.then || d === r) && (r.then = y), h(d), r.then = y;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? v() : r._prom = v;
    });
  }, a.kill = function() {
    Mi(this);
  }, _;
})();
hl(wi.prototype, {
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
  _zTime: -Bt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Xe = /* @__PURE__ */ (function(_) {
  ov(a, _);
  function a(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = je(f.sortChildren), Kt && Ql(f.parent || Kt, rn(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && Av(rn(s), f.scrollTrigger), s;
  }
  var c = a.prototype;
  return c.to = function(r, s, h) {
    return xi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return xi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return xi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, Ci(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new ie(r, s, bl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Ql(this, ie.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, v, g, y) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = y, h.parent = this, new ie(r, h, bl(this, v)), this;
  }, c.staggerFrom = function(r, s, h, d, v, g, y) {
    return h.runBackwards = 1, Ci(h).immediateRender = je(h.immediateRender), this.staggerTo(r, s, h, d, v, g, y);
  }, c.staggerFromTo = function(r, s, h, d, v, g, y, S) {
    return d.startAt = h, Ci(d).immediateRender = je(d.immediateRender), this.staggerTo(r, s, d, v, g, y, S);
  }, c.render = function(r, s, h) {
    var d = this._time, v = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, y = r <= 0 ? 0 : Zt(r), S = this._zTime < 0 != r < 0 && (this._initted || !g), E, D, U, b, N, L, G, X, V, q, W, w;
    if (this !== Kt && y > v && r >= 0 && (y = v), y !== this._tTime || h || S) {
      if (d !== this._time && g && (y += this._time - d, r += this._time - d), E = y, V = this._start, X = this._ts, L = !X, S && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (W = this._yoyo, N = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(N * 100 + r, s, h);
        if (E = Zt(y % N), y === v ? (b = this._repeat, E = g) : (q = Zt(y / N), b = ~~q, b && b === q && (E = g, b--), E > g && (E = g)), q = Oa(this._tTime, N), !d && this._tTime && q !== b && this._tTime - q * N - this._dur <= 0 && (q = b), W && b & 1 && (E = g - E, w = 1), b !== q && !this._lock) {
          var j = W && q & 1, Z = j === (W && b & 1);
          if (b < q && (j = !j), d = j ? 0 : y % g ? g : y, this._lock = 1, this.render(d || (w ? 0 : Zt(b * N)), s, !g)._lock = 0, this._tTime = y, !s && this.parent && cl(this, "onRepeat"), this.vars.repeatRefresh && !w && (this.invalidate()._lock = 1, q = b), d && d !== this._time || L !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, v = this._tDur, Z && (this._lock = 2, d = j ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !w && this.invalidate()), this._lock = 0, !this._ts && !L)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (G = RS(this, Zt(d), Zt(E)), G && (y -= E - (E = G._start))), this._tTime = y, this._time = E, this._act = !!X, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && y && g && !s && !q && (cl(this, "onStart"), this._tTime !== y))
        return this;
      if (E >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || E >= D._start) && D._ts && G !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (E - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (E - D._start) * D._ts, s, h), E !== this._time || !this._ts && !L) {
              G = 0, U && (y += this._zTime = -Bt);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var et = r < 0 ? r : E; D; ) {
          if (U = D._prev, (D._act || et <= D._end) && D._ts && G !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (et - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (et - D._start) * D._ts, s, h || Oe && th(D)), E !== this._time || !this._ts && !L) {
              G = 0, U && (y += this._zTime = et ? -Bt : Bt);
              break;
            }
          }
          D = U;
        }
      }
      if (G && !s && (this.pause(), G.render(E >= d ? 0 : -Bt)._zTime = E >= d ? 1 : -1, this._ts))
        return this._start = V, Hc(this), this.render(r, s, h);
      this._onUpdate && !s && cl(this, "onUpdate", !0), (y === v && this._tTime >= this.totalDuration() || !y && d) && (V === this._start || Math.abs(X) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (y === v && this._ts > 0 || !y && this._ts < 0) && Kn(this, 1), !s && !(r < 0 && !d) && (y || d || !v) && (cl(this, y === v && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(y < v && this.timeScale() > 0) && this._prom())));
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
        r = ie.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Ql(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -El);
    for (var v = [], g = this._first; g; )
      g._start >= d && (g instanceof ie ? s && v.push(g) : (h && v.push(g), r && v.push.apply(v, g.getChildren(!0, s, h)))), g = g._next;
    return v;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return me(r) ? this.removeLabel(r) : $t(r) ? this.killTweensOf(r) : (r.parent === this && Uc(this, r), r === this._recent && (this._recent = this._last), Ou(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Zt(fl.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = bl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = ie.delayedCall(0, s || Hi, h);
    return d.data = "isPause", this._hasPause = 1, Ql(this, d, bl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = bl(this, r); s; )
      s._start === r && s.data === "isPause" && Kn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), v = d.length; v--; )
      Xn !== d[v] && d[v].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = Ol(r), v = this._first, g = on(s), y; v; )
      v instanceof ie ? zS(v._targets, d) && (g ? (!Xn || v._initted && v._ts) && v.globalTime(0) <= s && v.globalTime(v.totalDuration()) > s : !s || v.isActive()) && h.push(v) : (y = v.getTweensOf(d, s)).length && h.push.apply(h, y), v = v._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = bl(h, r), v = s, g = v.startAt, y = v.onStart, S = v.onStartParams, E = v.immediateRender, D, U = ie.to(h, hl({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Bt,
      onStart: function() {
        if (h.pause(), !D) {
          var N = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== N && za(U, N, 0, 1).render(U._time, !0, !0), D = 1;
        }
        y && y.apply(U, S || []);
      }
    }, s));
    return E ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, hl({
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
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Bt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, v = this.labels, g;
    for (r = Zt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in v)
        v[g] >= h && (v[g] += r);
    return Ou(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), Ou(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, v = El, g, y, S;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (S = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), y = d._start, y > v && h._sort && d._ts && !h._lock ? (h._lock = 1, Ql(h, d, y - d._delay, 1)._lock = 0) : v = y, y < 0 && d._ts && (s -= y, (!S && !h._dp || S && S.smoothChildTiming) && (h._start += Zt(y / h._ts), h._time -= y, h._tTime -= y), h.shiftChildren(-y, !1, -1 / 0), v = 0), d._end > s && d._ts && (s = d._end), d = g;
      za(h, h === Kt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(r) {
    if (Kt._ts && (Tv(Kt, Mc(r, Kt)), Sv = fl.frame), fl.frame >= Zm) {
      Zm += sl.autoSleep || 120;
      var s = Kt._first;
      if ((!s || !s._ts) && sl.autoSleep && fl._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || fl.sleep();
      }
    }
  }, a;
})(wi);
hl(Xe.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var kS = function(a, c, f, r, s, h, d) {
  var v = new Qe(this._pt, a, c, 0, 1, Kv, null, s), g = 0, y = 0, S, E, D, U, b, N, L, G;
  for (v.b = f, v.e = r, f += "", r += "", (L = ~r.indexOf("random(")) && (r = Bi(r)), h && (G = [f, r], h(G, a, c), f = G[0], r = G[1]), E = f.match(bo) || []; S = bo.exec(r); )
    U = S[0], b = r.substring(g, S.index), D ? D = (D + 1) % 5 : b.substr(-5) === "rgba(" && (D = 1), U !== E[y++] && (N = parseFloat(E[y - 1]) || 0, v._pt = {
      _next: v._pt,
      p: b || y === 1 ? b : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: N,
      c: U.charAt(1) === "=" ? pa(N, U) - N : parseFloat(U) - N,
      m: D && D < 4 ? Math.round : 0
    }, g = bo.lastIndex);
  return v.c = g < r.length ? r.substring(g, r.length) : "", v.fp = d, (mv.test(r) || L) && (v.e = 0), this._pt = v, v;
}, eh = function(a, c, f, r, s, h, d, v, g, y) {
  $t(r) && (r = r(s || 0, a, h));
  var S = a[c], E = f !== "get" ? f : $t(S) ? g ? a[c.indexOf("set") || !$t(a["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : a[c]() : S, D = $t(S) ? g ? tp : Qv : nh, U;
  if (me(r) && (~r.indexOf("random(") && (r = Bi(r)), r.charAt(1) === "=" && (U = pa(E, r) + (Me(E) || 0), (U || U === 0) && (r = U))), !y || E !== r || Go)
    return !isNaN(E * r) && r !== "" ? (U = new Qe(this._pt, a, c, +E || 0, r - (E || 0), typeof S == "boolean" ? lp : Zv, 0, D), g && (U.fp = g), d && U.modifier(d, this, a), this._pt = U) : (!S && !(c in a) && Wo(c, r), kS.call(this, a, c, E, r, D, v || sl.stringFilter, g));
}, WS = function(a, c, f, r, s) {
  if ($t(a) && (a = Ni(a, s, c, f, r)), !Kl(a) || a.style && a.nodeType || De(a) || dv(a))
    return me(a) ? Ni(a, s, c, f, r) : a;
  var h = {}, d;
  for (d in a)
    h[d] = Ni(a[d], s, c, f, r);
  return h;
}, jv = function(a, c, f, r, s, h) {
  var d, v, g, y;
  if (il[a] && (d = new il[a]()).init(s, d.rawVars ? c[a] : WS(c[a], r, s, h, f), f, r, h) !== !1 && (f._pt = v = new Qe(f._pt, s, a, 0, 1, d.render, d, 0, d.priority), f !== Sa))
    for (g = f._ptLookup[f._targets.indexOf(s)], y = d._props.length; y--; )
      g[d._props[y]] = v;
  return d;
}, Xn, Go, lh = function _(a, c, f) {
  var r = a.vars, s = r.ease, h = r.startAt, d = r.immediateRender, v = r.lazy, g = r.onUpdate, y = r.runBackwards, S = r.yoyoEase, E = r.keyframes, D = r.autoRevert, U = a._dur, b = a._startAt, N = a._targets, L = a.parent, G = L && L.data === "nested" ? L.vars.targets : N, X = a._overwrite === "auto" && !Ko, V = a.timeline, q = r.easeReverse || S, W, w, j, Z, et, mt, dt, pt, At, ht, Q, J, $;
  if (V && (!E || !s) && (s = "none"), a._ease = zu(s, Ri.ease), a._rEase = q && (zu(q) || a._ease), a._from = !V && !!r.runBackwards, a._from && (a.ratio = 1), !V || E && !r.stagger) {
    if (pt = N[0] ? Eu(N[0]).harness : 0, J = pt && r[pt.prop], W = Ac(r, $o), b && (b._zTime < 0 && b.progress(1), c < 0 && y && d && !D ? b.render(-1, !0) : b.revert(y && U ? Tc : ES), b._lazy = 0), h) {
      if (Kn(a._startAt = ie.set(N, hl({
        data: "isStart",
        overwrite: !1,
        parent: L,
        immediateRender: !0,
        lazy: !b && je(v),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return cl(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Oe || !d && !D) && a._startAt.revert(Tc), d && U && c <= 0 && f <= 0) {
        c && (a._zTime = c);
        return;
      }
    } else if (y && U && !b) {
      if (c && (d = !1), j = hl({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !b && je(v),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: L
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, W), J && (j[pt.prop] = J), Kn(a._startAt = ie.set(N, j)), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Oe ? a._startAt.revert(Tc) : a._startAt.render(-1, !0)), a._zTime = c, !d)
        _(a._startAt, Bt, Bt);
      else if (!c)
        return;
    }
    for (a._pt = a._ptCache = 0, v = U && je(v) || v && !U, w = 0; w < N.length; w++) {
      if (et = N[w], dt = et._gsap || Po(N)[w]._gsap, a._ptLookup[w] = ht = {}, Ho[dt.id] && Qn.length && zc(), Q = G === N ? w : G.indexOf(et), pt && (At = new pt()).init(et, J || W, a, Q, G) !== !1 && (a._pt = Z = new Qe(a._pt, et, At.name, 0, 1, At.render, At, 0, At.priority), At._props.forEach(function(vt) {
        ht[vt] = Z;
      }), At.priority && (mt = 1)), !pt || J)
        for (j in W)
          il[j] && (At = jv(j, W, a, Q, et, G)) ? At.priority && (mt = 1) : ht[j] = Z = eh.call(a, et, j, "get", W[j], Q, G, 0, r.stringFilter);
      a._op && a._op[w] && a.kill(et, a._op[w]), X && a._pt && (Xn = a, Kt.killTweensOf(et, ht, a.globalTime(c)), $ = !a.parent, Xn = 0), a._pt && v && (Ho[dt.id] = 1);
    }
    mt && Jv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !$, E && c <= 0 && V.render(El, !0, !0);
}, $S = function(a, c, f, r, s, h, d, v) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[c], y, S, E, D;
  if (!g)
    for (g = a._ptCache[c] = [], E = a._ptLookup, D = a._targets.length; D--; ) {
      if (y = E[D][c], y && y.d && y.d._pt)
        for (y = y.d._pt; y && y.p !== c && y.fp !== c; )
          y = y._next;
      if (!y)
        return Go = 1, a.vars[c] = "+=0", lh(a, d), Go = 0, v ? Ui(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(y);
    }
  for (D = g.length; D--; )
    S = g[D], y = S._pt || S, y.s = (r || r === 0) && !s ? r : y.s + (r || 0) + h * y.c, y.c = f - y.s, S.e && (S.e = ee(f) + Me(S.e)), S.b && (S.b = y.s + Me(S.b));
}, IS = function(a, c) {
  var f = a[0] ? Eu(a[0]).harness : 0, r = f && f.aliases, s, h, d, v;
  if (!r)
    return c;
  s = Ea({}, c);
  for (h in r)
    if (h in s)
      for (v = r[h].split(","), d = v.length; d--; )
        s[v[d]] = s[h];
  return s;
}, PS = function(a, c, f, r) {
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
}, Ni = function(a, c, f, r, s) {
  return $t(a) ? a.call(c, f, r, s) : me(a) && ~a.indexOf("random(") ? Bi(a) : a;
}, Cc = Io + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Vv = {};
Ve(Cc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Vv[_] = 1;
});
Cc = Cc.split(",");
var ie = /* @__PURE__ */ (function(_) {
  ov(a, _);
  function a(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : Ci(r)) || this;
    var v = d.vars, g = v.duration, y = v.delay, S = v.immediateRender, E = v.stagger, D = v.overwrite, U = v.keyframes, b = v.defaults, N = v.scrollTrigger, L = r.parent || Kt, G = (De(f) || dv(f) ? on(f[0]) : "length" in r) ? [f] : Ol(f), X, V, q, W, w, j, Z, et;
    if (d._targets = G.length ? Po(G) : Ui("GSAP target " + f + " not found. https://gsap.com", !sl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || E || yc(g) || yc(y)) {
      r = d.vars;
      var mt = r.easeReverse || r.yoyoEase;
      if (X = d.timeline = new Xe({
        data: "nested",
        defaults: b || {},
        targets: L && L.data === "nested" ? L.vars.targets : G
      }), X.kill(), X.parent = X._dp = rn(d), X._start = 0, E || yc(g) || yc(y)) {
        if (W = G.length, Z = E && xv(E), Kl(E))
          for (w in E)
            ~Cc.indexOf(w) && (et || (et = {}), et[w] = E[w]);
        for (V = 0; V < W; V++)
          q = Ac(r, Vv), q.stagger = 0, mt && (q.easeReverse = mt), et && Ea(q, et), j = G[V], q.duration = +Ni(g, rn(d), V, j, G), q.delay = (+Ni(y, rn(d), V, j, G) || 0) - d._delay, !E && W === 1 && q.delay && (d._delay = y = q.delay, d._start += y, q.delay = 0), X.to(j, q, Z ? Z(V, j, G) : 0), X._ease = Et.none;
        X.duration() ? g = y = 0 : d.timeline = 0;
      } else if (U) {
        Ci(hl(X.vars.defaults, {
          ease: "none"
        })), X._ease = zu(U.ease || r.ease || "none");
        var dt = 0, pt, At, ht;
        if (De(U))
          U.forEach(function(Q) {
            return X.to(G, Q, ">");
          }), X.duration();
        else {
          q = {};
          for (w in U)
            w === "ease" || w === "easeEach" || PS(w, U[w], q, U.easeEach);
          for (w in q)
            for (pt = q[w].sort(function(Q, J) {
              return Q.t - J.t;
            }), dt = 0, V = 0; V < pt.length; V++)
              At = pt[V], ht = {
                ease: At.e,
                duration: (At.t - (V ? pt[V - 1].t : 0)) / 100 * g
              }, ht[w] = At.v, X.to(G, ht, dt), dt += ht.duration;
          X.duration() < g && X.to({}, {
            duration: g - X.duration()
          });
        }
      }
      g || d.duration(g = X.duration());
    } else
      d.timeline = 0;
    return D === !0 && !Ko && (Xn = rn(d), Kt.killTweensOf(G), Xn = 0), Ql(L, rn(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (S || !g && !U && d._start === Zt(L._time) && je(S) && CS(rn(d)) && L.data !== "nested") && (d._tTime = -Bt, d.render(Math.max(0, -y) || 0)), N && Av(rn(d), N), d;
  }
  var c = a.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, v = this._tDur, g = this._dur, y = r < 0, S = r > v - Bt && !y ? v : r < Bt ? 0 : r, E, D, U, b, N, L, G, X;
    if (!g)
      NS(this, r, s, h);
    else if (S !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== y || this._lazy) {
      if (E = S, X = this.timeline, this._repeat) {
        if (b = g + this._rDelay, this._repeat < -1 && y)
          return this.totalTime(b * 100 + r, s, h);
        if (E = Zt(S % b), S === v ? (U = this._repeat, E = g) : (N = Zt(S / b), U = ~~N, U && U === N ? (E = g, U--) : E > g && (E = g)), L = this._yoyo && U & 1, L && (E = g - E), N = Oa(this._tTime, b), E === d && !h && this._initted && U === N)
          return this._tTime = S, this;
        U !== N && this.vars.repeatRefresh && !L && !this._lock && E !== b && this._initted && (this._lock = h = 1, this.render(Zt(b * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Mv(this, y ? r : E, h, s, S))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== N))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var V = E < d;
        if (V !== this._inv) {
          var q = V ? d : g - d;
          this._inv = V, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = q ? (V ? -1 : 1) / q : 0, this._invScale = V ? -this.ratio : 1 - this.ratio, this._invEase = V ? this._rEase : this._ease;
        }
        this.ratio = G = this._invRatio + this._invScale * this._invEase((E - this._invTime) * this._invRecip);
      } else
        this.ratio = G = this._ease(E / g);
      if (this._from && (this.ratio = G = 1 - G), this._tTime = S, this._time = E, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && S && !s && !N && (cl(this, "onStart"), this._tTime !== S))
        return this;
      for (D = this._pt; D; )
        D.r(G, D.d), D = D._next;
      X && X.render(r < 0 ? r : X._dur * X._ease(E / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (y && Bo(this, r, s, h), cl(this, "onUpdate")), this._repeat && U !== N && this.vars.onRepeat && !s && this.parent && cl(this, "onRepeat"), (S === this._tDur || !S) && this._tTime === S && (y && !this._onUpdate && Bo(this, r, !0, !0), (r || !g) && (S === this._tDur && this._ts > 0 || !S && this._ts < 0) && Kn(this, 1), !s && !(y && !d) && (S || d || L) && (cl(this, S === v ? "onComplete" : "onReverseComplete", !0), this._prom && !(S < v && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, v) {
    Yi || fl.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), y;
    return this._initted || lh(this, g), y = this._ease(g / this._dur), $S(this, r, s, h, d, y, g, v) ? this.resetTo(r, s, h, d, 1) : (Bc(this, 0), this.parent || Ov(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Mi(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Oe), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Xn && Xn.vars.overwrite !== !0)._first || Mi(this), this.parent && h !== this.timeline.totalDuration() && za(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, v = r ? Ol(r) : d, g = this._ptLookup, y = this._pt, S, E, D, U, b, N, L;
    if ((!s || s === "all") && MS(d, v))
      return s === "all" && (this._pt = 0), Mi(this);
    for (S = this._op = this._op || [], s !== "all" && (me(s) && (b = {}, Ve(s, function(G) {
      return b[G] = 1;
    }), s = b), s = IS(d, s)), L = d.length; L--; )
      if (~v.indexOf(d[L])) {
        E = g[L], s === "all" ? (S[L] = s, U = E, D = {}) : (D = S[L] = S[L] || {}, U = s);
        for (b in U)
          N = E && E[b], N && ((!("kill" in N.d) || N.d.kill(b) === !0) && Uc(this, N, "_pt"), delete E[b]), D !== "all" && (D[b] = 1);
      }
    return this._initted && !this._pt && y && Mi(this), this;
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
hl(ie.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Ve("staggerTo,staggerFrom,staggerFromTo", function(_) {
  ie[_] = function() {
    var a = new Xe(), c = Yo.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), a[_].apply(a, c);
  };
});
var nh = function(a, c, f) {
  return a[c] = f;
}, Qv = function(a, c, f) {
  return a[c](f);
}, tp = function(a, c, f, r) {
  return a[c](r.fp, f);
}, ep = function(a, c, f) {
  return a.setAttribute(c, f);
}, uh = function(a, c) {
  return $t(a[c]) ? Qv : Jo(a[c]) && a.setAttribute ? ep : nh;
}, Zv = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e6) / 1e6, c);
}, lp = function(a, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * a), c);
}, Kv = function(a, c) {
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
}, ah = function(a, c) {
  for (var f = c._pt; f; )
    f.r(a, f.d), f = f._next;
}, np = function(a, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(a, c, f), s = h;
}, up = function(a) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === a && !c.op || c.op === a ? Uc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, ap = function(a, c, f, r) {
  r.mSet(a, c, r.m.call(r.tween, f, r.mt), r);
}, Jv = function(a) {
  for (var c = a._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  a._pt = s;
}, Qe = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, v, g, y) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Zv, this.d = v || this, this.set = g || nh, this.pr = y || 0, this._next = c, c && (c._prev = this);
  }
  var a = _.prototype;
  return a.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = ap, this.m = f, this.mt = s, this.tween = r;
  }, _;
})();
Ve(Io + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return $o[_] = 1;
});
ol.TweenMax = ol.TweenLite = ie;
ol.TimelineLite = ol.TimelineMax = Xe;
Kt = new Xe({
  sortChildren: !1,
  defaults: Ri,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
sl.stringFilter = Gv;
var Au = [], Ec = {}, ip = [], $m = 0, fp = 0, Mo = function(a) {
  return (Ec[a] || ip).map(function(c) {
    return c();
  });
}, qi = function() {
  var a = Date.now(), c = [];
  a - $m > 2 && (Mo("matchMediaInit"), Au.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, v, g;
    for (d in r)
      h = Vl.matchMedia(r[d]).matches, h && (v = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), v && c.push(f));
  }), Mo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), $m = a, Mo("matchMedia"));
}, Fv = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && wo(f), this.data = [], this._r = [], this.isReverted = !1, this.id = fp++, c && this.add(c);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    $t(f) && (s = r, r = f, f = $t);
    var h = this, d = function() {
      var g = jt, y = h.selector, S;
      return g && g !== h && g.data.push(h), s && (h.selector = wo(s)), jt = h, S = r.apply(h, arguments), $t(S) && h._r.push(S), jt = g, h.selector = y, h.isReverted = !1, S;
    };
    return h.last = d, f === $t ? d(h, function(v) {
      return h.add(null, v);
    }) : f ? h[f] = d : d;
  }, a.ignore = function(f) {
    var r = jt;
    jt = null, f(this), jt = r;
  }, a.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof ie && !(r.parent && r.parent.data === "nested") && f.push(r);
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
        g = s.data[v], g instanceof Xe ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof ie) && g.revert && g.revert(f);
      s._r.forEach(function(y) {
        return y(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = Au.length; h--; )
        Au[h].id === this.id && Au.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(qi) : d.removeEventListener("change", qi);
      }), this._mqs = null;
    }
  }, a.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), cp = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, jt && jt.data.push(this);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    Kl(f) || (f = {
      matches: f
    });
    var h = new Fv(0, s || this.scope), d = h.conditions = {}, v, g, y;
    jt && !h.selector && (h.selector = jt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? y = 1 : (v = Vl.matchMedia(f[g]), v && (Au.indexOf(h) < 0 && Au.push(h), (d[g] = v.matches) && (y = 1), v.addListener ? v.addListener(qi) : v.addEventListener("change", qi), (h._mqs || (h._mqs = [])).push(v)));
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
})(), xc = {
  registerPlugin: function() {
    for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return Yv(r);
    });
  },
  timeline: function(a) {
    return new Xe(a);
  },
  getTweensOf: function(a, c) {
    return Kt.getTweensOf(a, c);
  },
  getProperty: function(a, c, f, r) {
    me(a) && (a = Ol(a)[0]);
    var s = Eu(a || {}).get, h = f ? Ev : bv;
    return f === "native" && (f = ""), a && (c ? h((il[c] && il[c].get || s)(a, c, f, r)) : function(d, v, g) {
      return h((il[d] && il[d].get || s)(a, d, v, g));
    });
  },
  quickSetter: function(a, c, f) {
    if (a = Ol(a), a.length > 1) {
      var r = a.map(function(y) {
        return Ke.quickSetter(y, c, f);
      }), s = r.length;
      return function(y) {
        for (var S = s; S--; )
          r[S](y);
      };
    }
    a = a[0] || {};
    var h = il[c], d = Eu(a), v = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(y) {
      var S = new h();
      Sa._pt = 0, S.init(a, f ? y + f : y, Sa, 0, [a]), S.render(1, S), Sa._pt && ah(1, Sa);
    } : d.set(a, v);
    return h ? g : function(y) {
      return g(a, v, f ? y + f : y, d, 1);
    };
  },
  quickTo: function(a, c, f) {
    var r, s = Ke.to(a, hl((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(v, g, y) {
      return s.resetTo(c, v, g, y);
    };
    return h.tween = s, h;
  },
  isTweening: function(a) {
    return Kt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = zu(a.ease, Ri.ease)), Km(Ri, a || {});
  },
  config: function(a) {
    return Km(sl, a || {});
  },
  registerEffect: function(a) {
    var c = a.name, f = a.effect, r = a.plugins, s = a.defaults, h = a.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !il[d] && !ol[d] && Ui(c + " effect requires " + d + " plugin.");
    }), Eo[c] = function(d, v, g) {
      return f(Ol(d), hl(v || {}, s), g);
    }, h && (Xe.prototype[c] = function(d, v, g) {
      return this.add(Eo[c](d, Kl(v) ? v : (g = v) && {}, this), g);
    });
  },
  registerEase: function(a, c) {
    Et[a] = zu(c);
  },
  parseEase: function(a, c) {
    return arguments.length ? zu(a, c) : Et;
  },
  getById: function(a) {
    return Kt.getById(a);
  },
  exportRoot: function(a, c) {
    a === void 0 && (a = {});
    var f = new Xe(a), r, s;
    for (f.smoothChildTiming = je(a.smoothChildTiming), Kt.remove(f), f._dp = 0, f._time = f._tTime = Kt._time, r = Kt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof ie && r.vars.onComplete === r._targets[0])) && Ql(f, r, r._start - r._delay), r = s;
    return Ql(Kt, f, 0), f;
  },
  context: function(a, c) {
    return a ? new Fv(a, c) : jt;
  },
  matchMedia: function(a) {
    return new cp(a);
  },
  matchMediaRefresh: function() {
    return Au.forEach(function(a) {
      var c = a.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && a.revert();
    }) || qi();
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
    wrap: GS,
    wrapYoyo: LS,
    distribute: xv,
    random: Rv,
    snap: Nv,
    normalize: qS,
    getUnit: Me,
    clamp: HS,
    splitColor: wv,
    toArray: Ol,
    selector: wo,
    mapRange: Hv,
    pipe: YS,
    unitize: wS,
    interpolate: XS,
    shuffle: Cv
  },
  install: yv,
  effects: Eo,
  ticker: fl,
  updateRoot: Xe.updateRoot,
  plugins: il,
  globalTimeline: Kt,
  core: {
    PropTween: Qe,
    globals: gv,
    Tween: ie,
    Timeline: Xe,
    Animation: wi,
    getCache: Eu,
    _removeLinkedListItem: Uc,
    reverting: function() {
      return Oe;
    },
    context: function(a) {
      return a && jt && (jt.data.push(a), a._ctx = jt), jt;
    },
    suppressOverwrites: function(a) {
      return Ko = a;
    }
  }
};
Ve("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return xc[_] = ie[_];
});
fl.add(Xe.updateRoot);
Sa = xc.to({}, {
  duration: 0
});
var rp = function(a, c) {
  for (var f = a._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, sp = function(a, c) {
  var f = a._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = a._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = rp(h, r)), h && h.modifier && h.modifier(c[r], a, f[s], r));
}, Do = function(a, c) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var v, g;
        if (me(s) && (v = {}, Ve(s, function(y) {
          return v[y] = 1;
        }), s = v), c) {
          v = {};
          for (g in s)
            v[g] = c(s[g]);
          s = v;
        }
        sp(d, s);
      };
    }
  };
}, Ke = xc.registerPlugin({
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
}, Do("roundProps", qo), Do("modifiers"), Do("snap", Nv)) || xc;
ie.version = Xe.version = Ke.version = "3.15.1";
vv = 1;
Fo() && Aa();
Et.Power0;
Et.Power1;
Et.Power2;
Et.Power3;
Et.Power4;
Et.Linear;
Et.Quad;
Et.Cubic;
Et.Quart;
Et.Quint;
Et.Strong;
Et.Elastic;
Et.Back;
Et.SteppedEase;
Et.Bounce;
Et.Sine;
Et.Expo;
Et.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Im, jn, Ta, ih, bu, Pm, fh, op = function() {
  return typeof window < "u";
}, hn = {}, Tu = 180 / Math.PI, ba = Math.PI / 180, ya = Math.atan2, tv = 1e8, ch = /([A-Z])/g, hp = /(left|right|width|margin|padding|x)/i, dp = /[\s,\(]\S/, Zl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Lo = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, _p = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, mp = function(a, c) {
  return c.set(c.t, c.p, a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, vp = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, yp = function(a, c) {
  var f = c.s + c.c * a;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, kv = function(a, c) {
  return c.set(c.t, c.p, a ? c.e : c.b, c);
}, Wv = function(a, c) {
  return c.set(c.t, c.p, a !== 1 ? c.b : c.e, c);
}, gp = function(a, c, f) {
  return a.style[c] = f;
}, Sp = function(a, c, f) {
  return a.style.setProperty(c, f);
}, pp = function(a, c, f) {
  return a._gsap[c] = f;
}, Tp = function(a, c, f) {
  return a._gsap.scaleX = a._gsap.scaleY = f;
}, bp = function(a, c, f, r, s) {
  var h = a._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, Ep = function(a, c, f, r, s) {
  var h = a._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Jt = "transform", Ze = Jt + "Origin", Op = function _(a, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (a in hn && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = Zl[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return f.tfm[d] = sn(r, d);
      }) : this.tfm[a] = h.x ? h[a] : sn(r, a), a === Ze && (this.tfm.zOrigin = h.zOrigin);
    else
      return Zl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf(Jt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Ze, c, "")), a = Jt;
  }
  (s || c) && this.props.push(a, c, s[a]);
}, $v = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, zp = function() {
  var a = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? c[a[s]](a[s + 2]) : c[a[s]] = a[s + 2] : a[s + 2] ? f[a[s]] = a[s + 2] : f.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(ch, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = fh(), (!s || !s.isStart) && !f[Jt] && ($v(f), r.zOrigin && f[Ze] && (f[Ze] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Iv = function(a, c) {
  var f = {
    target: a,
    props: [],
    revert: zp,
    save: Op
  };
  return a._gsap || Ke.core.getCache(a), c && a.style && a.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, Pv, Xo = function(a, c) {
  var f = jn.createElementNS ? jn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : jn.createElement(a);
  return f && f.style ? f : jn.createElement(a);
}, rl = function _(a, c, f) {
  var r = getComputedStyle(a);
  return r[c] || r.getPropertyValue(c.replace(ch, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(a, Ma(c) || c, 1) || "";
}, ev = "O,Moz,ms,Ms,Webkit".split(","), Ma = function(a, c, f) {
  var r = c || bu, s = r.style, h = 5;
  if (a in s && !f)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(ev[h] + a in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? ev[h] : "") + a;
}, jo = function() {
  op() && window.document && (Im = window, jn = Im.document, Ta = jn.documentElement, bu = Xo("div") || {
    style: {}
  }, Xo("div"), Jt = Ma(Jt), Ze = Jt + "Origin", bu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Pv = !!Ma("perspective"), fh = Ke.core.reverting, ih = 1);
}, lv = function(a) {
  var c = a.ownerSVGElement, f = Xo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = a.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), Ta.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), Ta.removeChild(f), s;
}, nv = function(a, c) {
  for (var f = c.length; f--; )
    if (a.hasAttribute(c[f]))
      return a.getAttribute(c[f]);
}, t1 = function(a) {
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
}, e1 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && t1(a));
}, Jn = function(a, c) {
  if (c) {
    var f = a.style, r;
    c in hn && c !== Ze && (c = Jt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(ch, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, Vn = function(a, c, f, r, s, h) {
  var d = new Qe(a._pt, c, f, 0, 1, h ? Wv : kv);
  return a._pt = d, d.b = r, d.e = s, a._props.push(f), d;
}, uv = {
  deg: 1,
  rad: 1,
  turn: 1
}, Ap = {
  grid: 1,
  flex: 1
}, Fn = function _(a, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = bu.style, v = hp.test(c), g = a.tagName.toLowerCase() === "svg", y = (g ? "client" : "offset") + (v ? "Width" : "Height"), S = 100, E = r === "px", D = r === "%", U, b, N, L;
  if (r === h || !s || uv[r] || uv[h])
    return s;
  if (h !== "px" && !E && (s = _(a, c, f, "px")), L = a.getCTM && e1(a), (D || h === "%") && (hn[c] || ~c.indexOf("adius")))
    return U = L ? a.getBBox()[v ? "width" : "height"] : a[y], ee(D ? s / U * S : s / 100 * U);
  if (d[v ? "width" : "height"] = S + (E ? h : r), b = r !== "rem" && ~c.indexOf("adius") || r === "em" && a.appendChild && !g ? a : a.parentNode, L && (b = (a.ownerSVGElement || {}).parentNode), (!b || b === jn || !b.appendChild) && (b = jn.body), N = b._gsap, N && D && N.width && v && N.time === fl.time && !N.uncache)
    return ee(s / N.width * S);
  if (D && (c === "height" || c === "width")) {
    var G = a.style[c];
    a.style[c] = S + r, U = a[y], G ? a.style[c] = G : Jn(a, c);
  } else
    (D || h === "%") && !Ap[rl(b, "display")] && (d.position = rl(a, "position")), b === a && (d.position = "static"), b.appendChild(bu), U = bu[y], b.removeChild(bu), d.position = "absolute";
  return v && D && (N = Eu(b), N.time = fl.time, N.width = b[y]), ee(E ? U * s / S : U && s ? S / U * s : 0);
}, sn = function(a, c, f, r) {
  var s;
  return ih || jo(), c in Zl && c !== "transform" && (c = Zl[c], ~c.indexOf(",") && (c = c.split(",")[0])), hn[c] && c !== "transform" ? (s = Li(a, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : Rc(rl(a, Ze)) + " " + s.zOrigin + "px") : (s = a.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Nc[c] && Nc[c](a, c, f) || rl(a, c) || pv(a, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? Fn(a, c, s, f) + f : s;
}, Mp = function(a, c, f, r) {
  if (!f || f === "none") {
    var s = Ma(c, a, 1), h = s && rl(a, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = rl(a, "borderTopColor"));
  }
  var d = new Qe(this._pt, a.style, c, 0, 1, Kv), v = 0, g = 0, y, S, E, D, U, b, N, L, G, X, V, q;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = rl(a, r.substring(4, r.indexOf(")")))), r === "auto" && (b = a.style[c], a.style[c] = r, r = rl(a, c) || r, b ? a.style[c] = b : Jn(a, c)), y = [f, r], Gv(y), f = y[0], r = y[1], E = f.match(ga) || [], q = r.match(ga) || [], q.length) {
    for (; S = ga.exec(r); )
      N = S[0], G = r.substring(v, S.index), U ? U = (U + 1) % 5 : (G.substr(-5) === "rgba(" || G.substr(-5) === "hsla(") && (U = 1), N !== (b = E[g++] || "") && (D = parseFloat(b) || 0, V = b.substr((D + "").length), N.charAt(1) === "=" && (N = pa(D, N) + V), L = parseFloat(N), X = N.substr((L + "").length), v = ga.lastIndex - X.length, X || (X = X || sl.units[c] || V, v === r.length && (r += X, d.e += X)), V !== X && (D = Fn(a, c, b, X) || 0), d._pt = {
        _next: d._pt,
        p: G || g === 1 ? G : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: L - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = v < r.length ? r.substring(v, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? Wv : kv;
  return mv.test(r) && (d.e = 0), this._pt = d, d;
}, av = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, Dp = function(a) {
  var c = a.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (a = f, f = r, r = a), c[0] = av[f] || f, c[1] = av[r] || r, c.join(" ");
}, Cp = function(a, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, v, g;
    if (s === "all" || s === !0)
      r.cssText = "", v = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], hn[d] && (v = 1, d = d === "transformOrigin" ? Ze : Jt), Jn(f, d);
    v && (Jn(f, Jt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Li(f, 1), h.uncache = 1, $v(r)));
  }
}, Nc = {
  clearProps: function(a, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = a._pt = new Qe(a._pt, c, f, 0, 0, Cp);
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
}, Gi = [1, 0, 0, 1, 0, 0], l1 = {}, n1 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, iv = function(a) {
  var c = rl(a, Jt);
  return n1(c) ? Gi : c.substr(7).match(_v).map(ee);
}, rh = function(a, c) {
  var f = a._gsap || Eu(a), r = a.style, s = iv(a), h, d, v, g;
  return f.svg && a.getAttribute("transform") ? (v = a.transform.baseVal.consolidate().matrix, s = [v.a, v.b, v.c, v.d, v.e, v.f], s.join(",") === "1,0,0,1,0,0" ? Gi : s) : (s === Gi && !a.offsetParent && a !== Ta && !f.svg && (v = r.display, r.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, Ta.appendChild(a)), s = iv(a), v ? r.display = v : Jn(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : Ta.removeChild(a))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Vo = function(a, c, f, r, s, h) {
  var d = a._gsap, v = s || rh(a, !0), g = d.xOrigin || 0, y = d.yOrigin || 0, S = d.xOffset || 0, E = d.yOffset || 0, D = v[0], U = v[1], b = v[2], N = v[3], L = v[4], G = v[5], X = c.split(" "), V = parseFloat(X[0]) || 0, q = parseFloat(X[1]) || 0, W, w, j, Z;
  f ? v !== Gi && (w = D * N - U * b) && (j = V * (N / w) + q * (-b / w) + (b * G - N * L) / w, Z = V * (-U / w) + q * (D / w) - (D * G - U * L) / w, V = j, q = Z) : (W = t1(a), V = W.x + (~X[0].indexOf("%") ? V / 100 * W.width : V), q = W.y + (~(X[1] || X[0]).indexOf("%") ? q / 100 * W.height : q)), r || r !== !1 && d.smooth ? (L = V - g, G = q - y, d.xOffset = S + (L * D + G * b) - L, d.yOffset = E + (L * U + G * N) - G) : d.xOffset = d.yOffset = 0, d.xOrigin = V, d.yOrigin = q, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, a.style[Ze] = "0px 0px", h && (Vn(h, d, "xOrigin", g, V), Vn(h, d, "yOrigin", y, q), Vn(h, d, "xOffset", S, d.xOffset), Vn(h, d, "yOffset", E, d.yOffset)), a.setAttribute("data-svg-origin", V + " " + q);
}, Li = function(a, c) {
  var f = a._gsap || new Xv(a);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = a.style, s = f.scaleX < 0, h = "px", d = "deg", v = getComputedStyle(a), g = rl(a, Ze) || "0", y, S, E, D, U, b, N, L, G, X, V, q, W, w, j, Z, et, mt, dt, pt, At, ht, Q, J, $, vt, rt, It, fe, nt, T, Y;
  return y = S = E = b = N = L = G = X = V = 0, D = U = 1, f.svg = !!(a.getCTM && e1(a)), v.translate && ((v.translate !== "none" || v.scale !== "none" || v.rotate !== "none") && (r[Jt] = (v.translate !== "none" ? "translate3d(" + (v.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (v.rotate !== "none" ? "rotate(" + v.rotate + ") " : "") + (v.scale !== "none" ? "scale(" + v.scale.split(" ").join(",") + ") " : "") + (v[Jt] !== "none" ? v[Jt] : "")), r.scale = r.rotate = r.translate = "none"), w = rh(a, f.svg), f.svg && (f.uncache ? ($ = a.getBBox(), g = f.xOrigin - $.x + "px " + (f.yOrigin - $.y) + "px", J = "") : J = !c && a.getAttribute("data-svg-origin"), Vo(a, J || g, !!J || f.originIsAbsolute, f.smooth !== !1, w)), q = f.xOrigin || 0, W = f.yOrigin || 0, w !== Gi && (mt = w[0], dt = w[1], pt = w[2], At = w[3], y = ht = w[4], S = Q = w[5], w.length === 6 ? (D = Math.sqrt(mt * mt + dt * dt), U = Math.sqrt(At * At + pt * pt), b = mt || dt ? ya(dt, mt) * Tu : 0, G = pt || At ? ya(pt, At) * Tu + b : 0, G && (U *= Math.abs(Math.cos(G * ba))), f.svg && (y -= q - (q * mt + W * pt), S -= W - (q * dt + W * At))) : (Y = w[6], nt = w[7], rt = w[8], It = w[9], fe = w[10], T = w[11], y = w[12], S = w[13], E = w[14], j = ya(Y, fe), N = j * Tu, j && (Z = Math.cos(-j), et = Math.sin(-j), J = ht * Z + rt * et, $ = Q * Z + It * et, vt = Y * Z + fe * et, rt = ht * -et + rt * Z, It = Q * -et + It * Z, fe = Y * -et + fe * Z, T = nt * -et + T * Z, ht = J, Q = $, Y = vt), j = ya(-pt, fe), L = j * Tu, j && (Z = Math.cos(-j), et = Math.sin(-j), J = mt * Z - rt * et, $ = dt * Z - It * et, vt = pt * Z - fe * et, T = At * et + T * Z, mt = J, dt = $, pt = vt), j = ya(dt, mt), b = j * Tu, j && (Z = Math.cos(j), et = Math.sin(j), J = mt * Z + dt * et, $ = ht * Z + Q * et, dt = dt * Z - mt * et, Q = Q * Z - ht * et, mt = J, ht = $), N && Math.abs(N) + Math.abs(b) > 359.9 && (N = b = 0, L = 180 - L), D = ee(Math.sqrt(mt * mt + dt * dt + pt * pt)), U = ee(Math.sqrt(Q * Q + Y * Y)), j = ya(ht, Q), G = Math.abs(j) > 2e-4 ? j * Tu : 0, V = T ? 1 / (T < 0 ? -T : T) : 0), f.svg && (J = a.getAttribute("transform"), f.forceCSS = a.setAttribute("transform", "") || !n1(rl(a, Jt)), J && a.setAttribute("transform", J))), Math.abs(G) > 90 && Math.abs(G) < 270 && (s ? (D *= -1, G += b <= 0 ? 180 : -180, b += b <= 0 ? 180 : -180) : (U *= -1, G += G <= 0 ? 180 : -180)), c = c || f.uncache, f.x = y - ((f.xPercent = y && (!c && f.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-y) ? -50 : 0))) ? a.offsetWidth * f.xPercent / 100 : 0) + h, f.y = S - ((f.yPercent = S && (!c && f.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-S) ? -50 : 0))) ? a.offsetHeight * f.yPercent / 100 : 0) + h, f.z = E + h, f.scaleX = ee(D), f.scaleY = ee(U), f.rotation = ee(b) + d, f.rotationX = ee(N) + d, f.rotationY = ee(L) + d, f.skewX = G + d, f.skewY = X + d, f.transformPerspective = V + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[Ze] = Rc(g)), f.xOffset = f.yOffset = 0, f.force3D = sl.force3D, f.renderTransform = f.svg ? Np : Pv ? u1 : xp, f.uncache = 0, f;
}, Rc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Co = function(a, c, f) {
  var r = Me(c);
  return ee(parseFloat(c) + parseFloat(Fn(a, "x", f + "px", r))) + r;
}, xp = function(a, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, u1(a, c);
}, Su = "0deg", Oi = "0px", pu = ") ", u1 = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.z, g = f.rotation, y = f.rotationY, S = f.rotationX, E = f.skewX, D = f.skewY, U = f.scaleX, b = f.scaleY, N = f.transformPerspective, L = f.force3D, G = f.target, X = f.zOrigin, V = "", q = L === "auto" && a && a !== 1 || L === !0;
  if (X && (S !== Su || y !== Su)) {
    var W = parseFloat(y) * ba, w = Math.sin(W), j = Math.cos(W), Z;
    W = parseFloat(S) * ba, Z = Math.cos(W), h = Co(G, h, w * Z * -X), d = Co(G, d, -Math.sin(W) * -X), v = Co(G, v, j * Z * -X + X);
  }
  N !== Oi && (V += "perspective(" + N + pu), (r || s) && (V += "translate(" + r + "%, " + s + "%) "), (q || h !== Oi || d !== Oi || v !== Oi) && (V += v !== Oi || q ? "translate3d(" + h + ", " + d + ", " + v + ") " : "translate(" + h + ", " + d + pu), g !== Su && (V += "rotate(" + g + pu), y !== Su && (V += "rotateY(" + y + pu), S !== Su && (V += "rotateX(" + S + pu), (E !== Su || D !== Su) && (V += "skew(" + E + ", " + D + pu), (U !== 1 || b !== 1) && (V += "scale(" + U + ", " + b + pu), G.style[Jt] = V || "translate(0, 0)";
}, Np = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, v = f.rotation, g = f.skewX, y = f.skewY, S = f.scaleX, E = f.scaleY, D = f.target, U = f.xOrigin, b = f.yOrigin, N = f.xOffset, L = f.yOffset, G = f.forceCSS, X = parseFloat(h), V = parseFloat(d), q, W, w, j, Z;
  v = parseFloat(v), g = parseFloat(g), y = parseFloat(y), y && (y = parseFloat(y), g += y, v += y), v || g ? (v *= ba, g *= ba, q = Math.cos(v) * S, W = Math.sin(v) * S, w = Math.sin(v - g) * -E, j = Math.cos(v - g) * E, g && (y *= ba, Z = Math.tan(g - y), Z = Math.sqrt(1 + Z * Z), w *= Z, j *= Z, y && (Z = Math.tan(y), Z = Math.sqrt(1 + Z * Z), q *= Z, W *= Z)), q = ee(q), W = ee(W), w = ee(w), j = ee(j)) : (q = S, j = E, W = w = 0), (X && !~(h + "").indexOf("px") || V && !~(d + "").indexOf("px")) && (X = Fn(D, "x", h, "px"), V = Fn(D, "y", d, "px")), (U || b || N || L) && (X = ee(X + U - (U * q + b * w) + N), V = ee(V + b - (U * W + b * j) + L)), (r || s) && (Z = D.getBBox(), X = ee(X + r / 100 * Z.width), V = ee(V + s / 100 * Z.height)), Z = "matrix(" + q + "," + W + "," + w + "," + j + "," + X + "," + V + ")", D.setAttribute("transform", Z), G && (D.style[Jt] = Z);
}, Rp = function(a, c, f, r, s) {
  var h = 360, d = me(s), v = parseFloat(s) * (d && ~s.indexOf("rad") ? Tu : 1), g = v - r, y = r + g + "deg", S, E;
  return d && (S = s.split("_")[1], S === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), S === "cw" && g < 0 ? g = (g + h * tv) % h - ~~(g / h) * h : S === "ccw" && g > 0 && (g = (g - h * tv) % h - ~~(g / h) * h)), a._pt = E = new Qe(a._pt, c, f, r, g, _p), E.e = y, E.u = "deg", a._props.push(f), E;
}, fv = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, Up = function(a, c, f) {
  var r = fv({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, v, g, y, S, E, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Jt] = c, d = Li(f, 1), Jn(f, Jt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[Jt], h[Jt] = c, d = Li(f, 1), h[Jt] = g);
  for (v in hn)
    g = r[v], y = d[v], g !== y && s.indexOf(v) < 0 && (D = Me(g), U = Me(y), S = D !== U ? Fn(f, v, g, U) : parseFloat(g), E = parseFloat(y), a._pt = new Qe(a._pt, d, v, S, E - S, Lo), a._pt.u = U || 0, a._props.push(v));
  fv(d, r);
};
Ve("padding,margin,Width,Radius", function(_, a) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (a < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return a < 2 ? _ + d : "border" + d + _;
  });
  Nc[a > 1 ? "border" + _ : _] = function(d, v, g, y, S) {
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
var a1 = {
  name: "css",
  register: jo,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, c, f, r, s) {
    var h = this._props, d = a.style, v = f.vars.startAt, g, y, S, E, D, U, b, N, L, G, X, V, q, W, w, j, Z;
    ih || jo(), this.styles = this.styles || Iv(a), j = this.styles.props, this.tween = f;
    for (b in c)
      if (b !== "autoRound" && (y = c[b], !(il[b] && jv(b, c, f, r, a, s)))) {
        if (D = typeof y, U = Nc[b], D === "function" && (y = y.call(f, r, a, s), D = typeof y), D === "string" && ~y.indexOf("random(") && (y = Bi(y)), U)
          U(this, a, b, y, f) && (w = 1);
        else if (b.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(b) + "").trim(), y += "", Zn.lastIndex = 0, Zn.test(g) || (N = Me(g), L = Me(y), L ? N !== L && (g = Fn(a, b, g, L) + L) : N && (y += N)), this.add(d, "setProperty", g, y, r, s, 0, 0, b), h.push(b), j.push(b, 0, d[b]);
        else if (D !== "undefined") {
          if (v && b in v ? (g = typeof v[b] == "function" ? v[b].call(f, r, a, s) : v[b], me(g) && ~g.indexOf("random(") && (g = Bi(g)), Me(g + "") || g === "auto" || (g += sl.units[b] || Me(sn(a, b)) || ""), (g + "").charAt(1) === "=" && (g = sn(a, b))) : g = sn(a, b), E = parseFloat(g), G = D === "string" && y.charAt(1) === "=" && y.substr(0, 2), G && (y = y.substr(2)), S = parseFloat(y), b in Zl && (b === "autoAlpha" && (E === 1 && sn(a, "visibility") === "hidden" && S && (E = 0), j.push("visibility", 0, d.visibility), Vn(this, d, "visibility", E ? "inherit" : "hidden", S ? "inherit" : "hidden", !S)), b !== "scale" && b !== "transform" && (b = Zl[b], ~b.indexOf(",") && (b = b.split(",")[0]))), X = b in hn, X) {
            if (this.styles.save(b), Z = y, D === "string" && y.substring(0, 6) === "var(--") {
              if (y = rl(a, y.substring(4, y.indexOf(")"))), y.substring(0, 5) === "calc(") {
                var et = a.style.perspective;
                a.style.perspective = y, y = rl(a, "perspective"), et ? a.style.perspective = et : Jn(a, "perspective");
              }
              S = parseFloat(y);
            }
            if (V || (q = a._gsap, q.renderTransform && !c.parseTransform || Li(a, c.parseTransform), W = c.smoothOrigin !== !1 && q.smooth, V = this._pt = new Qe(this._pt, d, Jt, 0, 1, q.renderTransform, q, 0, -1), V.dep = 1), b === "scale")
              this._pt = new Qe(this._pt, q, "scaleY", q.scaleY, (G ? pa(q.scaleY, G + S) : S) - q.scaleY || 0, Lo), this._pt.u = 0, h.push("scaleY", b), b += "X";
            else if (b === "transformOrigin") {
              j.push(Ze, 0, d[Ze]), y = Dp(y), q.svg ? Vo(a, y, 0, W, 0, this) : (L = parseFloat(y.split(" ")[2]) || 0, L !== q.zOrigin && Vn(this, q, "zOrigin", q.zOrigin, L), Vn(this, d, b, Rc(g), Rc(y)));
              continue;
            } else if (b === "svgOrigin") {
              Vo(a, y, 1, W, 0, this);
              continue;
            } else if (b in l1) {
              Rp(this, q, b, E, G ? pa(E, G + y) : y);
              continue;
            } else if (b === "smoothOrigin") {
              Vn(this, q, "smooth", q.smooth, y);
              continue;
            } else if (b === "force3D") {
              q[b] = y;
              continue;
            } else if (b === "transform") {
              Up(this, y, a);
              continue;
            }
          } else b in d || (b = Ma(b) || b);
          if (X || (S || S === 0) && (E || E === 0) && !dp.test(y) && b in d)
            N = (g + "").substr((E + "").length), S || (S = 0), L = Me(y) || (b in sl.units ? sl.units[b] : N), N !== L && (E = Fn(a, b, g, L)), this._pt = new Qe(this._pt, X ? q : d, b, E, (G ? pa(E, G + S) : S) - E, !X && (L === "px" || b === "zIndex") && c.autoRound !== !1 ? yp : Lo), this._pt.u = L || 0, X && Z !== y ? (this._pt.b = g, this._pt.e = Z, this._pt.r = vp) : N !== L && L !== "%" && (this._pt.b = g, this._pt.r = mp);
          else if (b in d)
            Mp.call(this, a, b, g, G ? G + y : y);
          else if (b in a)
            this.add(a, b, g || a[b], G ? G + y : y, r, s);
          else if (b !== "parseTransform") {
            Wo(b, y);
            continue;
          }
          X || (b in d ? j.push(b, 0, d[b]) : typeof a[b] == "function" ? j.push(b, 2, a[b]()) : j.push(b, 1, g || a[b])), h.push(b);
        }
      }
    w && Jv(this);
  },
  render: function(a, c) {
    if (c.tween._time || !fh())
      for (var f = c._pt; f; )
        f.r(a, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: sn,
  aliases: Zl,
  getSetter: function(a, c, f) {
    var r = Zl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in hn && c !== Ze && (a._gsap.x || sn(a, "x")) ? f && Pm === f ? c === "scale" ? Tp : pp : (Pm = f || {}) && (c === "scale" ? bp : Ep) : a.style && !Jo(a.style[c]) ? gp : ~c.indexOf("-") ? Sp : uh(a, c);
  },
  core: {
    _removeProperty: Jn,
    _getMatrix: rh
  }
};
Ke.utils.checkPrefix = Ma;
Ke.core.getStyleSaver = Iv;
(function(_, a, c, f) {
  var r = Ve(_ + "," + a + "," + c, function(s) {
    hn[s] = 1;
  });
  Ve(a, function(s) {
    sl.units[s] = "deg", l1[s] = 1;
  }), Zl[r[13]] = _ + "," + a, Ve(f, function(s) {
    var h = s.split(":");
    Zl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Ve("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  sl.units[_] = "px";
});
Ke.registerPlugin(a1);
var Ae = Ke.registerPlugin(a1) || Ke;
Ae.core.Tween;
function Hp() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Bp = /* @__PURE__ */ new Set([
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
]), Yp = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT"]);
function xo(_) {
  const a = Math.sin(_ * 12.9898 + 78.233) * 43758.5453;
  return (a - Math.floor(a)) * 2 - 1;
}
function wp(_) {
  const a = {}, c = _.style;
  return c.color && (a.color = c.color), c.fontSize && (a.fontSize = c.fontSize), c.fontWeight && (a.fontWeight = c.fontWeight), c.fontStyle && (a.fontStyle = c.fontStyle), c.textDecoration && (a.textDecoration = c.textDecoration), c.letterSpacing && (a.letterSpacing = c.letterSpacing), a;
}
function qp(_, a) {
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
function Gp(_) {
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
    const y = Number((xo(f + 1) * 0.85).toFixed(2)), S = Number((xo(f + 101) * 0.55).toFixed(2)), E = Number((0.91 + xo(f + 211) * 0.07).toFixed(2));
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
        const q = S.textContent ?? "";
        h(q, E, D);
        return;
      }
      if (S.nodeType !== Node.ELEMENT_NODE) return;
      const U = S, b = U.tagName.toUpperCase();
      if (Yp.has(b)) return;
      if (b === "BR") {
        r();
        return;
      }
      const N = Bp.has(b), L = c[c.length - 1];
      N && L.tokens.length > 0 && r();
      const G = {
        ...E,
        ...qp(b, U)
      }, X = U.getAttribute("class") || void 0, V = [D, X].filter(Boolean).join(" ") || void 0;
      for (const q of Array.from(U.childNodes))
        y(q, G, V);
      N && c[c.length - 1].tokens.length > 0 && U.nextSibling && r();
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
let No = null, gc = null;
function i1() {
  if (typeof window > "u") return null;
  const _ = window.AudioContext || window.webkitAudioContext;
  if (!_) return null;
  if (!No)
    try {
      No = new _();
    } catch {
      return null;
    }
  return No;
}
function Lp(_) {
  if (gc && gc.sampleRate === _.sampleRate)
    return gc;
  const a = Math.floor(_.sampleRate * 0.06), c = _.createBuffer(1, a, _.sampleRate), f = c.getChannelData(0);
  for (let r = 0; r < a; r += 1)
    f[r] = (Math.random() * 2 - 1) * Math.exp(-r / (_.sampleRate * 0.012));
  return gc = c, c;
}
function Xp() {
  const _ = i1();
  _ && _.state === "suspended" && _.resume().catch(() => {
  });
}
function cv(_ = !1, a = 0) {
  try {
    const c = i1();
    if (!c || c.state !== "running") return;
    const f = c.currentTime, r = c.createBufferSource();
    r.buffer = Lp(c);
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
const Sc = 800, zi = 100, Ai = 400, pc = 50, jp = 92;
function rv(_, a) {
  let c = _.offsetWidth / 2, f = _.offsetHeight / 2, r = _;
  for (; r && r !== a; )
    c += r.offsetLeft, f += r.offsetTop, r = r.offsetParent;
  return { x: c, y: f };
}
function Vp() {
  if (typeof window < "u") {
    const { pathname: _ } = window.location;
    if (_ === "/" || _ === "")
      return !0;
  }
  return !!(typeof document < "u" && document.body && (document.body.classList.contains("home") || document.body.classList.contains("front-page")));
}
function Qp() {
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
const Zp = ({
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
  style: N
}) => {
  const L = () => {
    var nt;
    return f || r || (typeof document < "u" && (document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark") || typeof window < "u" && ((nt = window.matchMedia) != null && nt.call(window, "(prefers-color-scheme: dark)").matches), "dark");
  }, [G, X] = Xt.useState(L), [V, q] = Xt.useState(1), [W, w] = Xt.useState(!1), [j, Z] = Xt.useState(""), et = Xt.useRef(null), mt = Xt.useRef(null), dt = Xt.useRef(null), pt = Xt.useRef(null), At = Xt.useRef(null), ht = Xt.useRef(null), Q = Xt.useRef([]), J = Xt.useRef(null), $ = Xt.useRef(U);
  $.current = U, Xt.useEffect(() => {
    f ? X(f) : r && X(r);
  }, [f, r]), Xt.useEffect(() => {
    if (typeof window > "u") return;
    const nt = (Y) => {
      const F = Y.detail;
      if (typeof F == "string" && (F === "dark" || F === "light"))
        X(F);
      else if (F && typeof F == "object") {
        const it = F.mode || F.theme;
        (it === "dark" || it === "light") && X(it);
      }
    };
    window.addEventListener("flash:mode", nt), window.addEventListener("typewriter:mode", nt), window.addEventListener("theme-change", nt);
    const T = new MutationObserver(() => {
      if (f || r) return;
      const Y = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark";
      X(Y ? "dark" : "light");
    });
    return T.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), () => {
      window.removeEventListener("flash:mode", nt), window.removeEventListener("typewriter:mode", nt), window.removeEventListener("theme-change", nt), T.disconnect();
    };
  }, [f, r]), Xt.useEffect(() => {
    if (!y || typeof window > "u") return;
    const nt = () => Xp();
    return window.addEventListener("pointerdown", nt, { once: !0, passive: !0 }), window.addEventListener("keydown", nt, { once: !0, passive: !0 }), () => {
      window.removeEventListener("pointerdown", nt), window.removeEventListener("keydown", nt);
    };
  }, [y]), Xt.useEffect(() => {
    const nt = et.current;
    if (!nt) return;
    const T = () => {
      const k = nt.getBoundingClientRect();
      if (k.width > 0 && k.height > 0) {
        const F = Math.min(k.width / Sc, k.height / zi);
        q(F);
      }
    };
    T();
    const Y = new ResizeObserver(T);
    return Y.observe(nt), () => Y.disconnect();
  }, []), Xt.useEffect(() => {
    if (_ !== void 0 || typeof document > "u") return;
    const nt = () => {
      var k, F;
      if (Vp()) {
        const it = Qp();
        it && Z(it);
        return;
      }
      const T = document.querySelector("title"), Y = ((k = T == null ? void 0 : T.textContent) == null ? void 0 : k.trim()) || ((F = document.title) == null ? void 0 : F.trim()) || "";
      Y && Z(Y);
    };
    if (document.readyState === "loading") {
      const T = () => nt();
      return document.addEventListener("DOMContentLoaded", T, { once: !0 }), () => {
        document.removeEventListener("DOMContentLoaded", T);
      };
    }
    nt();
  }, [_]);
  const vt = _ !== void 0 ? _ : j, rt = Xt.useMemo(() => Gp(vt), [vt]), It = Xt.useMemo(
    () => rt.reduce((nt, T) => nt + T.tokens.length, 0),
    [rt]
  );
  Xt.useLayoutEffect(() => {
    w(!0);
  }, [rt]), Xt.useEffect(() => {
    if (!W || It === 0) return;
    const nt = mt.current, T = dt.current, Y = pt.current, k = At.current, F = ht.current;
    if (!nt || !T || !Y) return;
    J.current && (J.current.kill(), J.current = null);
    const it = Q.current.slice(0, It), yt = rv(Y, nt), Ot = Ai - yt.x, tt = zi / 2 - yt.y;
    if (Hp()) {
      it.forEach((Ct, Ce) => {
        if (!Ct) return;
        const ce = rt.find((zl) => zl.tokens.some((Fe) => Fe.index === Ce)), ve = ce == null ? void 0 : ce.tokens.find((zl) => zl.index === Ce);
        Ae.set(Ct, {
          opacity: (ve == null ? void 0 : ve.inkOpacity) ?? 0.94,
          y: (ve == null ? void 0 : ve.jitterY) ?? 0,
          rotation: (ve == null ? void 0 : ve.jitterDeg) ?? 0,
          scale: 1
        });
      }), Ae.set(nt, { x: Ot, y: tt }), k && Ae.set(k, { y: 255 }), F && Ae.set(F, { y: 255 });
      const ft = Ae.timeline({
        paused: !s,
        repeat: h ? -1 : 0,
        onComplete: () => {
          var Ct;
          return (Ct = $.current) == null ? void 0 : Ct.call($);
        }
      });
      return ft.to({}, { duration: v }), J.current = ft, () => {
        ft.kill();
      };
    }
    k && Ae.set(k, { y: 18 }), F && Ae.set(F, { y: 0 }), it.forEach((ft) => {
      ft && Ae.set(ft, { opacity: 0, scale: 1.14, y: -1 });
    });
    const ut = [];
    rt.forEach((ft) => {
      ft.tokens.forEach((Ct) => {
        const Ce = it[Ct.index];
        if (Ce) {
          const ce = rv(Ce, nt);
          ut[Ct.index] = {
            x: ce.x,
            y: ce.y,
            lineIdx: ft.lineIndex
          };
        }
      });
    });
    const He = ut[0] ?? { x: yt.x, y: yt.y };
    Ae.set(nt, {
      x: Ai - He.x,
      y: pc - He.y
    }), Ae.set(T, { y: 0 });
    const Pt = Ae.timeline({
      paused: !s,
      repeat: h ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        var ft;
        (ft = $.current) == null || ft.call($);
      },
      onRepeat: () => {
        it.forEach((ft) => {
          ft && Ae.set(ft, { opacity: 0, scale: 1.14, y: -1 });
        }), Ae.set(nt, {
          x: Ai - He.x,
          y: pc - He.y
        }), k && Ae.set(k, { y: 18 }), F && Ae.set(F, { y: 0 });
      }
    });
    Pt.timeScale(Math.max(0.1, d));
    let se = 0.25, Je = 0;
    rt.forEach((ft) => {
      ft.tokens.forEach((Ct) => {
        const Ce = it[Ct.index], ce = ut[Ct.index];
        if (!Ce || !ce) return;
        const ve = Ai - ce.x, zl = pc - ce.y;
        if (ft.lineIndex > Je ? (Pt.to(
          nt,
          {
            x: ve,
            y: zl,
            duration: 0.28,
            ease: "power2.inOut"
          },
          se
        ), se += 0.32, Je = ft.lineIndex) : Ct.index > 0 && Pt.to(
          nt,
          {
            x: ve,
            y: zl,
            duration: 0.04,
            ease: "power1.out"
          },
          se
        ), Ct.isSpace) {
          Pt.call(
            () => {
              y && cv(!0, Ct.jitterDeg);
            },
            void 0,
            se + 0.01
          ), Pt.to(
            T,
            { y: 1.2, duration: 0.025, yoyo: !0, repeat: 1, ease: "power1.inOut" },
            se + 0.01
          ), Pt.set(Ce, { opacity: 1, scale: 1, y: 0 }, se + 0.02), se += g * 0.85;
          return;
        }
        const Fe = se + 0.055;
        k && Pt.to(
          k,
          {
            y: -2,
            duration: 0.05,
            ease: "power2.out"
          },
          se
        ), Pt.call(
          () => {
            y && cv(!1, Ct.jitterDeg);
          },
          void 0,
          Fe
        ), Pt.to(
          Ce,
          {
            opacity: Ct.inkOpacity,
            scale: 1,
            y: Ct.jitterY,
            rotation: Ct.jitterDeg,
            duration: 0.025,
            ease: "power3.out"
          },
          Fe
        ), Pt.to(
          T,
          {
            y: 2,
            duration: 0.025,
            yoyo: !0,
            repeat: 1,
            ease: "power1.inOut"
          },
          Fe
        ), k && Pt.to(
          k,
          {
            y: 18,
            duration: 0.065,
            ease: "power2.inOut"
          },
          Fe + 0.02
        );
        const Da = g + Math.abs(Ct.jitterDeg) * 0.03;
        se += Da;
      });
    });
    const Ft = se + 0.22;
    return Pt.to(
      nt,
      {
        x: Ot,
        y: tt,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Ft
    ), k && Pt.to(
      k,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Ft
    ), F && Pt.to(
      F,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Ft
    ), Pt.to({}, { duration: Math.max(0.2, v) }, Ft + 0.65), J.current = Pt, () => {
      Pt.kill(), J.current = null;
    };
  }, [W, rt, It, s, h, d, v, g, y]), Xt.useEffect(() => {
    const nt = J.current;
    nt && (nt.timeScale(Math.max(0.1, d)), s ? nt.play() : nt.pause());
  }, [s, d]);
  const fe = E || "#1c1917";
  return /* @__PURE__ */ Qt.jsx(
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
        ...N
      },
      children: /* @__PURE__ */ Qt.jsxs(
        "div",
        {
          style: {
            position: "relative",
            width: Sc,
            height: zi,
            flexShrink: 0,
            transform: `scale(${V})`,
            transformOrigin: "center center",
            overflow: "hidden",
            backgroundColor: "transparent"
          },
          children: [
            /* @__PURE__ */ Qt.jsx(
              "div",
              {
                ref: mt,
                style: {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  willChange: "transform"
                },
                children: /* @__PURE__ */ Qt.jsx(
                  "div",
                  {
                    ref: dt,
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
                    children: /* @__PURE__ */ Qt.jsx(
                      "div",
                      {
                        ref: pt,
                        style: {
                          fontFamily: "'Courier Prime', 'American Typewriter', 'Courier New', 'Nimbus Mono PS', Courier, monospace",
                          fontSize: D,
                          lineHeight: 1.18,
                          letterSpacing: "0.025em",
                          color: fe,
                          textAlign: "center",
                          whiteSpace: "pre",
                          wordBreak: "keep-all",
                          textShadow: "0 0.5px 0.8px rgba(28, 25, 23, 0.22)"
                        },
                        children: rt.map((nt) => /* @__PURE__ */ Qt.jsx(
                          "div",
                          {
                            style: {
                              minHeight: "1.18em"
                            },
                            children: nt.tokens.map((T) => /* @__PURE__ */ Qt.jsx(
                              "span",
                              {
                                ref: (Y) => {
                                  Q.current[T.index] = Y;
                                },
                                className: T.className,
                                style: {
                                  display: "inline-block",
                                  whiteSpace: "pre",
                                  opacity: 0,
                                  willChange: "transform, opacity",
                                  ...T.style
                                },
                                children: T.char
                              },
                              T.index
                            ))
                          },
                          nt.lineIndex
                        ))
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ Qt.jsxs(
              "svg",
              {
                width: Sc,
                height: zi,
                viewBox: `0 0 ${Sc} ${zi}`,
                style: {
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  overflow: "visible"
                },
                children: [
                  /* @__PURE__ */ Qt.jsx("defs", { children: /* @__PURE__ */ Qt.jsxs("linearGradient", { id: "tw-chrome-rail", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                    /* @__PURE__ */ Qt.jsx("stop", { offset: "0%", stopColor: "#f8fafc" }),
                    /* @__PURE__ */ Qt.jsx("stop", { offset: "45%", stopColor: "#94a3b8" }),
                    /* @__PURE__ */ Qt.jsx("stop", { offset: "100%", stopColor: "#334155" })
                  ] }) }),
                  /* @__PURE__ */ Qt.jsxs(
                    "g",
                    {
                      transform: `translate(${Ai}, ${pc}) scale(${D / jp}) translate(-600, -305)`,
                      children: [
                        /* @__PURE__ */ Qt.jsxs("g", { ref: ht, children: [
                          /* @__PURE__ */ Qt.jsxs("g", { opacity: "0.88", children: [
                            /* @__PURE__ */ Qt.jsx(
                              "rect",
                              {
                                x: "160",
                                y: "330",
                                width: "880",
                                height: "5",
                                rx: "2.5",
                                fill: "url(#tw-chrome-rail)"
                              }
                            ),
                            /* @__PURE__ */ Qt.jsx("rect", { x: "290", y: "324", width: "26", height: "17", rx: "4", fill: "#18181b", stroke: "#52525b", strokeWidth: "1" }),
                            /* @__PURE__ */ Qt.jsx("rect", { x: "884", y: "324", width: "26", height: "17", rx: "4", fill: "#18181b", stroke: "#52525b", strokeWidth: "1" })
                          ] }),
                          /* @__PURE__ */ Qt.jsx(
                            "path",
                            {
                              d: "M582 324 L594 314 L594 338 L582 338 Z M618 324 L606 314 L606 338 L618 338 Z",
                              fill: "url(#tw-chrome-rail)",
                              stroke: "#0f172a",
                              strokeWidth: "1"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ Qt.jsxs("g", { ref: At, transform: "translate(0, 18)", children: [
                          /* @__PURE__ */ Qt.jsx(
                            "path",
                            {
                              d: "M -1400 480 Q -200 370 572 304 L 628 304 Q 1400 370 2600 480",
                              fill: "none",
                              stroke: "#1c1917",
                              strokeWidth: "8",
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ Qt.jsx(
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
    mode: "light",
    autoPlay: !0,
    loop: !1,
    speed: 1,
    holdDuration: 3,
    sound: !0
  }
};
function Kp(_) {
  const a = _.container, c = hS.createRoot(a);
  let f = {
    ...Qo.defaultProps,
    ..._.props,
    onComplete: () => {
      var s;
      (s = _.onComplete) == null || s.call(_), _.dispatchEvent("flash:complete", { id: Qo.id });
    }
  };
  const r = (s) => {
    c.render(aS.createElement(Zp, s));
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
const Jp = {
  manifest: Qo,
  mount: Kp
};
var sv;
typeof window < "u" && ((sv = window.FlashPlayer) == null || sv.registerMovie(Jp));
export {
  Jp as default,
  Jp as definition,
  Qo as manifest,
  Kp as mount
};

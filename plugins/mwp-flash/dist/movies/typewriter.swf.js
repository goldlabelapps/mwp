function ip(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var po = { exports: {} }, it = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ym;
function fp() {
  if (Ym) return it;
  Ym = 1;
  var _ = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), D = Symbol.iterator;
  function U(O) {
    return O === null || typeof O != "object" ? null : (O = D && O[D] || O["@@iterator"], typeof O == "function" ? O : null);
  }
  var T = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, N = Object.assign, G = {};
  function Y(O, L, tt) {
    this.props = O, this.context = L, this.refs = G, this.updater = tt || T;
  }
  Y.prototype.isReactComponent = {}, Y.prototype.setState = function(O, L) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, L, "setState");
  }, Y.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function j() {
  }
  j.prototype = Y.prototype;
  function V(O, L, tt) {
    this.props = O, this.context = L, this.refs = G, this.updater = tt || T;
  }
  var q = V.prototype = new j();
  q.constructor = V, N(q, Y.prototype), q.isPureReactComponent = !0;
  var J = Array.isArray;
  function B() {
  }
  var X = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function lt(O, L, tt) {
    var et = tt.ref;
    return {
      $$typeof: _,
      type: O,
      key: L,
      ref: et !== void 0 ? et : null,
      props: tt
    };
  }
  function mt(O, L) {
    return lt(O.type, L, O.props);
  }
  function dt(O) {
    return typeof O == "object" && O !== null && O.$$typeof === _;
  }
  function ot(O) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(tt) {
      return L[tt];
    });
  }
  var Mt = /\/+/g;
  function ht(O, L) {
    return typeof O == "object" && O !== null && O.key != null ? ot("" + O.key) : L.toString(36);
  }
  function Q(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(B, B) : (O.status = "pending", O.then(
          function(L) {
            O.status === "pending" && (O.status = "fulfilled", O.value = L);
          },
          function(L) {
            O.status === "pending" && (O.status = "rejected", O.reason = L);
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
  function k(O, L, tt, et, pt) {
    var Ot = typeof O;
    (Ot === "undefined" || Ot === "boolean") && (O = null);
    var zt = !1;
    if (O === null) zt = !0;
    else
      switch (Ot) {
        case "bigint":
        case "string":
        case "number":
          zt = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case _:
            case a:
              zt = !0;
              break;
            case v:
              return zt = O._init, k(
                zt(O._payload),
                L,
                tt,
                et,
                pt
              );
          }
      }
    if (zt)
      return pt = pt(O), zt = et === "" ? "." + ht(O, 0) : et, J(pt) ? (tt = "", zt != null && (tt = zt.replace(Mt, "$&/") + "/"), k(pt, L, tt, "", function(F) {
        return F;
      })) : pt != null && (dt(pt) && (pt = mt(
        pt,
        tt + (pt.key == null || O && O.key === pt.key ? "" : ("" + pt.key).replace(
          Mt,
          "$&/"
        ) + "/") + zt
      )), L.push(pt)), 1;
    zt = 0;
    var P = et === "" ? "." : et + ":";
    if (J(O))
      for (var at = 0; at < O.length; at++)
        et = O[at], Ot = P + ht(et, at), zt += k(
          et,
          L,
          tt,
          Ot,
          pt
        );
    else if (at = U(O), typeof at == "function")
      for (O = at.call(O), at = 0; !(et = O.next()).done; )
        et = et.value, Ot = P + ht(et, at++), zt += k(
          et,
          L,
          tt,
          Ot,
          pt
        );
    else if (Ot === "object") {
      if (typeof O.then == "function")
        return k(
          Q(O),
          L,
          tt,
          et,
          pt
        );
      throw L = String(O), Error(
        "Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return zt;
  }
  function I(O, L, tt) {
    if (O == null) return O;
    var et = [], pt = 0;
    return k(O, et, "", "", function(Ot) {
      return L.call(tt, Ot, pt++);
    }), et;
  }
  function ft(O) {
    if (O._status === -1) {
      var L = O._result, tt = L();
      tt.then(
        function(et) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = et, tt.status === void 0 && (tt.status = "fulfilled", tt.value = et));
        },
        function(et) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = et, tt.status === void 0 && (tt.status = "rejected", tt.reason = et));
        }
      ), O._status === -1 && (O._status = 0, O._result = tt);
    }
    if (O._status === 1) return O._result.default;
    throw O._result;
  }
  var ct = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var L = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(L)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function ne(O) {
    var L = X.T, tt = {};
    tt.types = L !== null ? L.types : null, X.T = tt;
    try {
      var et = O(), pt = X.S;
      pt !== null && pt(tt, et), typeof et == "object" && et !== null && typeof et.then == "function" && et.then(B, ct);
    } catch (Ot) {
      ct(Ot);
    } finally {
      L !== null && tt.types !== null && (L.types = tt.types), X.T = L;
    }
  }
  function ie(O) {
    var L = X.T;
    if (L !== null) {
      var tt = L.types;
      tt === null ? L.types = [O] : tt.indexOf(O) === -1 && tt.push(O);
    } else ne(ie.bind(null, O));
  }
  var he = {
    map: I,
    forEach: function(O, L, tt) {
      I(
        O,
        function() {
          L.apply(this, arguments);
        },
        tt
      );
    },
    count: function(O) {
      var L = 0;
      return I(O, function() {
        L++;
      }), L;
    },
    toArray: function(O) {
      return I(O, function(L) {
        return L;
      }) || [];
    },
    only: function(O) {
      if (!dt(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return it.Activity = p, it.Children = he, it.Component = Y, it.Fragment = c, it.Profiler = r, it.PureComponent = V, it.StrictMode = f, it.Suspense = y, it.ViewTransition = b, it.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, it.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return X.H.useMemoCache(O);
    }
  }, it.addTransitionType = ie, it.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, it.cacheSignal = function() {
    return null;
  }, it.cloneElement = function(O, L, tt) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var et = N({}, O.props), pt = O.key;
    if (L != null)
      for (Ot in L.key !== void 0 && (pt = "" + L.key), L)
        !Z.call(L, Ot) || Ot === "key" || Ot === "__self" || Ot === "__source" || Ot === "ref" && L.ref === void 0 || (et[Ot] = L[Ot]);
    var Ot = arguments.length - 2;
    if (Ot === 1) et.children = tt;
    else if (1 < Ot) {
      for (var zt = Array(Ot), P = 0; P < Ot; P++)
        zt[P] = arguments[P + 2];
      et.children = zt;
    }
    return lt(O.type, pt, et);
  }, it.createContext = function(O) {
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
  }, it.createElement = function(O, L, tt) {
    var et, pt = {}, Ot = null;
    if (L != null)
      for (et in L.key !== void 0 && (Ot = "" + L.key), L)
        Z.call(L, et) && et !== "key" && et !== "__self" && et !== "__source" && (pt[et] = L[et]);
    var zt = arguments.length - 2;
    if (zt === 1) pt.children = tt;
    else if (1 < zt) {
      for (var P = Array(zt), at = 0; at < zt; at++)
        P[at] = arguments[at + 2];
      pt.children = P;
    }
    if (O && O.defaultProps)
      for (et in zt = O.defaultProps, zt)
        pt[et] === void 0 && (pt[et] = zt[et]);
    return lt(O, Ot, pt);
  }, it.createRef = function() {
    return { current: null };
  }, it.forwardRef = function(O) {
    return { $$typeof: d, render: O };
  }, it.isValidElement = dt, it.lazy = function(O) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: O },
      _init: ft
    };
  }, it.memo = function(O, L) {
    return {
      $$typeof: g,
      type: O,
      compare: L === void 0 ? null : L
    };
  }, it.startTransition = ne, it.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, it.use = function(O) {
    return X.H.use(O);
  }, it.useActionState = function(O, L, tt) {
    return X.H.useActionState(O, L, tt);
  }, it.useCallback = function(O, L) {
    return X.H.useCallback(O, L);
  }, it.useContext = function(O) {
    return X.H.useContext(O);
  }, it.useDebugValue = function() {
  }, it.useDeferredValue = function(O, L) {
    return X.H.useDeferredValue(O, L);
  }, it.useEffect = function(O, L) {
    return X.H.useEffect(O, L);
  }, it.useEffectEvent = function(O) {
    return X.H.useEffectEvent(O);
  }, it.useId = function() {
    return X.H.useId();
  }, it.useImperativeHandle = function(O, L, tt) {
    return X.H.useImperativeHandle(O, L, tt);
  }, it.useInsertionEffect = function(O, L) {
    return X.H.useInsertionEffect(O, L);
  }, it.useLayoutEffect = function(O, L) {
    return X.H.useLayoutEffect(O, L);
  }, it.useMemo = function(O, L) {
    return X.H.useMemo(O, L);
  }, it.useOptimistic = function(O, L) {
    return X.H.useOptimistic(O, L);
  }, it.useReducer = function(O, L, tt) {
    return X.H.useReducer(O, L, tt);
  }, it.useRef = function(O) {
    return X.H.useRef(O);
  }, it.useState = function(O) {
    return X.H.useState(O);
  }, it.useSyncExternalStore = function(O, L, tt) {
    return X.H.useSyncExternalStore(
      O,
      L,
      tt
    );
  }, it.useTransition = function() {
    return X.H.useTransition();
  }, it.version = "19.3.1", it;
}
var qm;
function ko() {
  return qm || (qm = 1, po.exports = fp()), po.exports;
}
var Zt = ko();
const cp = /* @__PURE__ */ ip(Zt);
var So = { exports: {} }, Ni = {}, To = { exports: {} }, bo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gm;
function rp() {
  return Gm || (Gm = 1, (function(_) {
    function a(Q, k) {
      var I = Q.length;
      Q.push(k);
      t: for (; 0 < I; ) {
        var ft = I - 1 >>> 1, ct = Q[ft];
        if (0 < r(ct, k))
          Q[ft] = k, Q[I] = ct, I = ft;
        else break t;
      }
    }
    function c(Q) {
      return Q.length === 0 ? null : Q[0];
    }
    function f(Q) {
      if (Q.length === 0) return null;
      var k = Q[0], I = Q.pop();
      if (I !== k) {
        Q[0] = I;
        t: for (var ft = 0, ct = Q.length, ne = ct >>> 1; ft < ne; ) {
          var ie = 2 * (ft + 1) - 1, he = Q[ie], O = ie + 1, L = Q[O];
          if (0 > r(he, I))
            O < ct && 0 > r(L, he) ? (Q[ft] = L, Q[O] = I, ft = O) : (Q[ft] = he, Q[ie] = I, ft = ie);
          else if (O < ct && 0 > r(L, I))
            Q[ft] = L, Q[O] = I, ft = O;
          else break t;
        }
      }
      return k;
    }
    function r(Q, k) {
      var I = Q.sortIndex - k.sortIndex;
      return I !== 0 ? I : Q.id - k.id;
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
    var y = [], g = [], v = 1, p = null, b = 3, D = !1, U = !1, T = !1, N = !1, G = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function V(Q) {
      for (var k = c(g); k !== null; ) {
        if (k.callback === null) f(g);
        else if (k.startTime <= Q)
          f(g), k.sortIndex = k.expirationTime, a(y, k);
        else break;
        k = c(g);
      }
    }
    function q(Q) {
      if (T = !1, V(Q), !U)
        if (c(y) !== null)
          U = !0, J || (J = !0, dt());
        else {
          var k = c(g);
          k !== null && ht(q, k.startTime - Q);
        }
    }
    var J = !1, B = -1, X = 5, Z = -1;
    function lt() {
      return N ? !0 : !(_.unstable_now() - Z < X);
    }
    function mt() {
      if (N = !1, J) {
        var Q = _.unstable_now();
        Z = Q;
        var k = !0;
        try {
          t: {
            U = !1, T && (T = !1, Y(B), B = -1), D = !0;
            var I = b;
            try {
              e: {
                for (V(Q), p = c(y); p !== null && !(p.expirationTime > Q && lt()); ) {
                  var ft = p.callback;
                  if (typeof ft == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var ct = ft(
                      p.expirationTime <= Q
                    );
                    if (Q = _.unstable_now(), typeof ct == "function") {
                      p.callback = ct, V(Q), k = !0;
                      break e;
                    }
                    p === c(y) && f(y), V(Q);
                  } else f(y);
                  p = c(y);
                }
                if (p !== null) k = !0;
                else {
                  var ne = c(g);
                  ne !== null && ht(
                    q,
                    ne.startTime - Q
                  ), k = !1;
                }
              }
              break t;
            } finally {
              p = null, b = I, D = !1;
            }
            k = void 0;
          }
        } finally {
          k ? dt() : J = !1;
        }
      }
    }
    var dt;
    if (typeof j == "function")
      dt = function() {
        j(mt);
      };
    else if (typeof MessageChannel < "u") {
      var ot = new MessageChannel(), Mt = ot.port2;
      ot.port1.onmessage = mt, dt = function() {
        Mt.postMessage(null);
      };
    } else
      dt = function() {
        G(mt, 0);
      };
    function ht(Q, k) {
      B = G(function() {
        Q(_.unstable_now());
      }, k);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Q) {
      Q.callback = null;
    }, _.unstable_forceFrameRate = function(Q) {
      0 > Q || 125 < Q ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < Q ? Math.floor(1e3 / Q) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, _.unstable_next = function(Q) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var k = 3;
          break;
        default:
          k = b;
      }
      var I = b;
      b = k;
      try {
        return Q();
      } finally {
        b = I;
      }
    }, _.unstable_requestPaint = function() {
      N = !0;
    }, _.unstable_runWithPriority = function(Q, k) {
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
      var I = b;
      b = Q;
      try {
        return k();
      } finally {
        b = I;
      }
    }, _.unstable_scheduleCallback = function(Q, k, I) {
      var ft = _.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? ft + I : ft) : I = ft, Q) {
        case 1:
          var ct = -1;
          break;
        case 2:
          ct = 250;
          break;
        case 5:
          ct = 1073741823;
          break;
        case 4:
          ct = 1e4;
          break;
        default:
          ct = 5e3;
      }
      return ct = I + ct, Q = {
        id: v++,
        callback: k,
        priorityLevel: Q,
        startTime: I,
        expirationTime: ct,
        sortIndex: -1
      }, I > ft ? (Q.sortIndex = I, a(g, Q), c(y) === null && Q === c(g) && (T ? (Y(B), B = -1) : T = !0, ht(q, I - ft))) : (Q.sortIndex = ct, a(y, Q), U || D || (U = !0, J || (J = !0, dt()))), Q;
    }, _.unstable_shouldYield = lt, _.unstable_wrapCallback = function(Q) {
      var k = b;
      return function() {
        var I = b;
        b = k;
        try {
          return Q.apply(this, arguments);
        } finally {
          b = I;
        }
      };
    };
  })(bo)), bo;
}
var Lm;
function sp() {
  return Lm || (Lm = 1, To.exports = rp()), To.exports;
}
var Eo = { exports: {} }, Ae = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Xm;
function op() {
  if (Xm) return Ae;
  Xm = 1;
  var _ = ko();
  function a(v) {
    var p = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        p += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function d(v, p, b) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: D == null ? null : D === h ? h : "" + D,
      children: v,
      containerInfo: p,
      implementation: b
    };
  }
  var y = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(v, p) {
    if (v === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, Ae.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, Ae.createPortal = function(v, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(a(299));
    return d(v, p, null, b);
  }, Ae.flushSync = function(v) {
    var p = y.T, b = f.p;
    try {
      if (y.T = null, f.p = 2, v) return v();
    } finally {
      y.T = p, f.p = b, f.d.f();
    }
  }, Ae.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, f.d.C(v, p));
  }, Ae.prefetchDNS = function(v) {
    typeof v == "string" && f.d.D(v);
  }, Ae.preinit = function(v, p) {
    if (typeof v == "string" && p && typeof p.as == "string") {
      var b = p.as, D = g(b, p.crossOrigin), U = typeof p.integrity == "string" ? p.integrity : void 0, T = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      b === "style" ? f.d.S(
        v,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: D,
          integrity: U,
          fetchPriority: T
        }
      ) : b === "script" && f.d.X(v, {
        crossOrigin: D,
        integrity: U,
        fetchPriority: T,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Ae.preinitModule = function(v, p) {
    if (typeof v == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var b = g(
            p.as,
            p.crossOrigin
          );
          f.d.M(v, {
            crossOrigin: b,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && f.d.M(v);
  }, Ae.preload = function(v, p) {
    if (typeof v == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var b = p.as, D = g(b, p.crossOrigin);
      f.d.L(v, b, {
        crossOrigin: D,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Ae.preloadModule = function(v, p) {
    if (typeof v == "string")
      if (p) {
        var b = g(p.as, p.crossOrigin);
        f.d.m(v, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: b,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else f.d.m(v);
  }, Ae.requestFormReset = function(v) {
    f.d.r(v);
  }, Ae.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, Ae.useFormState = function(v, p, b) {
    return y.H.useFormState(v, p, b);
  }, Ae.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, Ae.version = "19.3.1", Ae;
}
var jm;
function hp() {
  if (jm) return Eo.exports;
  jm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), Eo.exports = op(), Eo.exports;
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
var Vm;
function dp() {
  if (Vm) return Ni;
  Vm = 1;
  var _ = sp(), a = ko(), c = hp();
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
  function y(t) {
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
          if (i === l) return y(u), t;
          if (i === n) return y(u), e;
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
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = v(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function p(t, e, l, n, u, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, u, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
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
    return l === null || T(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function T(t, e, l, n) {
    for (; l !== null; ) {
      if (l === e) n.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (n.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && T(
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
  var G = null, Y = null;
  function j(t, e, l) {
    return t === l ? !0 : t === e ? (G = t, !0) : !1;
  }
  function V(t, e, l) {
    return t === l ? (Y = t, !1) : t === e ? (Y !== null && (G = t), !0) : !1;
  }
  function q(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function J(t, e, l) {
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
  var B = Object.assign, X = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), lt = Symbol.for("react.portal"), mt = Symbol.for("react.fragment"), dt = Symbol.for("react.strict_mode"), ot = Symbol.for("react.profiler"), Mt = Symbol.for("react.consumer"), ht = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), ft = Symbol.for("react.memo"), ct = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), ie = Symbol.for("react.legacy_hidden"), he = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), L = Symbol.for("react.recoverable"), tt = Symbol.iterator;
  function et(t) {
    return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var pt = Symbol.for("react.client.reference");
  function Ot(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === pt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case mt:
        return "Fragment";
      case ot:
        return "Profiler";
      case dt:
        return "StrictMode";
      case k:
        return "Suspense";
      case I:
        return "SuspenseList";
      case ne:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case lt:
          return "Portal";
        case ht:
          return t.displayName || "Context";
        case Mt:
          return (t._context.displayName || "Context") + ".Consumer";
        case Q:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case ft:
          return e = t.displayName || null, e !== null ? e : Ot(t.type) || "Memo";
        case ct:
          e = t._payload, t = t._init;
          try {
            return Ot(t(e));
          } catch {
          }
      }
    return null;
  }
  var zt = Array.isArray, P = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, at = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, It = [], _e = -1;
  function Nt(t) {
    return { current: t };
  }
  function vt(t) {
    0 > _e || (t.current = It[_e], It[_e] = null, _e--);
  }
  function St(t, e) {
    _e++, It[_e] = t.current, t.current = e;
  }
  var Re = Nt(null), pn = Nt(null), Dl = Nt(null), Sn = Nt(null);
  function $l(t, e) {
    switch (St(Dl, e), St(pn, t), St(Re, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? K_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = K_(e), t = J_(e, t);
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
    vt(Re), St(Re, t);
  }
  function Vt() {
    vt(Re), vt(pn), vt(Dl);
  }
  function De(t) {
    var e = t.memoizedState;
    e !== null && (Ea._currentValue = e.memoizedState, St(Sn, t)), e = Re.current;
    var l = J_(e, t.type);
    e !== l && (St(pn, t), St(Re, l));
  }
  function uu(t) {
    pn.current === t && (vt(Re), vt(pn)), Sn.current === t && (vt(Sn), Ea._currentValue = F);
  }
  var Tn, Pt;
  function wt(t) {
    if (Tn === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Tn = e && e[1] || "", Pt = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Tn + t + Pt;
  }
  var $e = !1;
  function Ye(t, e) {
    if (!t || $e) return "";
    $e = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var w = function() {
                throw Error();
              };
              if (Object.defineProperty(w.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(w, []);
                } catch (K) {
                  var z = K;
                }
                Reflect.construct(t, [], w);
              } else {
                try {
                  w.call();
                } catch (K) {
                  z = K;
                }
                w = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), w = !0, new t();
                } finally {
                  w && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                z = K;
              }
              (w = t()) && typeof w.catch == "function" && w.catch(function() {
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
        var S = o.split(`
`), M = m.split(`
`);
        for (u = n = 0; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; u < M.length && !M[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (n === S.length || u === M.length)
          for (n = S.length - 1, u = M.length - 1; 1 <= n && 0 <= u && S[n] !== M[u]; )
            u--;
        for (; 1 <= n && 0 <= u; n--, u--)
          if (S[n] !== M[u]) {
            if (n !== 1 || u !== 1)
              do
                if (n--, u--, 0 > u || S[n] !== M[u]) {
                  var R = `
` + S[n].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      $e = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? wt(l) : "";
  }
  function qe(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return wt(t.type);
      case 16:
        return wt("Lazy");
      case 13:
        return t.child !== e && e !== null ? wt("Suspense Fallback") : wt("Suspense");
      case 19:
        return wt("SuspenseList");
      case 0:
      case 15:
        return Ye(t.type, !1);
      case 11:
        return Ye(t.type.render, !1);
      case 1:
        return Ye(t.type, !0);
      case 31:
        return wt("Activity");
      case 30:
        return wt("ViewTransition");
      default:
        return "";
    }
  }
  function Il(t) {
    try {
      var e = "", l = null;
      do
        e += qe(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var wl = Object.prototype.hasOwnProperty, Ya = _.unstable_scheduleCallback, Qc = _.unstable_cancelCallback, o1 = _.unstable_shouldYield, h1 = _.unstable_requestPaint, Ie = _.unstable_now, d1 = _.unstable_getCurrentPriorityLevel, m0 = _.unstable_ImmediatePriority, v0 = _.unstable_UserBlockingPriority, $i = _.unstable_NormalPriority, _1 = _.unstable_LowPriority, y0 = _.unstable_IdlePriority, m1 = _.log, v1 = _.unstable_setDisableYieldValue, qa = null, Pe = null;
  function bn(t) {
    if (typeof m1 == "function" && v1(t), Pe && typeof Pe.setStrictMode == "function")
      try {
        Pe.setStrictMode(qa, t);
      } catch {
      }
  }
  var tl = Math.clz32 ? Math.clz32 : p1, y1 = Math.log, g1 = Math.LN2;
  function p1(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (y1(t) / g1 | 0) | 0;
  }
  var Ii = 256, Pi = 262144, tf = 4194304;
  function au(t) {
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
  function ef(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var u = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~i, n !== 0 ? u = au(n) : (o &= m, o !== 0 ? u = au(o) : l || (l = m & ~t, l !== 0 && (u = au(l))))) : (m = n & ~i, m !== 0 ? u = au(m) : o !== 0 ? u = au(o) : l || (l = n & ~t, l !== 0 && (u = au(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & i) === 0 && (i = u & -u, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function Ga(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function g0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - tl(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function S1(t, e) {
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
    var t = tf;
    return tf <<= 1, (tf & 62914560) === 0 && (tf = 4194304), t;
  }
  function Zc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function La(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function T1(t, e, l, n, u, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, S = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var R = 31 - tl(l), w = 1 << R;
      m[R] = 0, S[R] = -1;
      var z = M[R];
      if (z !== null)
        for (M[R] = null, R = 0; R < z.length; R++) {
          var C = z[R];
          C !== null && (C.lane &= -536870913);
        }
      l &= ~w;
    }
    n !== 0 && S0(t, n, 0), i !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function S0(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - tl(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function T0(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - tl(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function b0(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : Kc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
  }
  function Kc(t) {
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
  function Jc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function E0() {
    var t = at.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Cm(t.type));
  }
  function O0(t, e) {
    var l = at.p;
    try {
      return at.p = t, e();
    } finally {
      at.p = l;
    }
  }
  var Pl = Math.random().toString(36).slice(2), Se = "__reactFiber$" + Pl, Ge = "__reactProps$" + Pl, Yu = "__reactContainer$" + Pl, z0 = "__reactEvents$" + Pl, b1 = "__reactListeners$" + Pl, E1 = "__reactHandles$" + Pl, A0 = "__reactResources$" + Pl, Xa = "__reactMarker$" + Pl, lf = "__reactLoad$" + Pl;
  function nf(t) {
    delete t[Se], delete t[Ge], delete t[b1], delete t[E1];
  }
  function iu(t) {
    var e;
    if (e = t[Se]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Yu] || l[Se]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = sm(t); t !== null; ) {
            if (l = t[Se]) return l;
            t = sm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function qu(t) {
    if (t = t[Se] || t[Yu]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function ja(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Gu(t) {
    var e = t[A0];
    return e || (e = t[A0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function me(t) {
    t[Xa] = !0;
  }
  function M0(t) {
    t[lf] = void 0;
  }
  var D0 = /* @__PURE__ */ new Set(), x0 = {};
  function fu(t, e) {
    Lu(t, e), Lu(t + "Capture", e);
  }
  function Lu(t, e) {
    for (x0[t] = e, t = 0; t < e.length; t++)
      D0.add(e[t]);
  }
  var O1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), C0 = {}, N0 = {};
  function z1(t) {
    return wl.call(N0, t) ? !0 : wl.call(C0, t) ? !1 : O1.test(t) ? N0[t] = !0 : (C0[t] = !0, !1);
  }
  var Dt = !1;
  function R0() {
    var t = Dt;
    return Dt = !1, t;
  }
  function uf(t, e, l) {
    if (z1(e))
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
  function af(t, e, l) {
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
  function tn(t, e, l, n) {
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
  function el(t) {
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
  function U0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function A1(t, e, l) {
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
  function Fc(t) {
    if (!t._valueTracker) {
      var e = U0(t) ? "checked" : "value";
      t._valueTracker = A1(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function H0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = U0(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var M1 = /[\n"\\]/g;
  function vl(t) {
    return t.replace(
      M1,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function kc(t, e, l, n, u, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + el(e)) : t.value !== "" + el(e) && (t.value = "" + el(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Wc(t, el(t.value)) : Wc(t, el(e)) : l != null ? Wc(t, el(l)) : n != null && t.removeAttribute("value"), u == null && i != null && (t.defaultChecked = !!i), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + el(m) : t.removeAttribute("name");
  }
  function w0(t, e, l, n, u, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Fc(t);
        return;
      }
      l = l != null ? "" + el(l) : "", e = e != null ? "" + el(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Fc(t);
  }
  function Wc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Xu(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < l.length; u++)
        e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        u = e.hasOwnProperty("$" + t[l].value), t[l].selected !== u && (t[l].selected = u), u && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + el(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function B0(t, e, l) {
    if (e != null && (e = "" + el(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + el(l) : "";
  }
  function Y0(t, e, l, n) {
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
    l = el(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Fc(t);
  }
  function ju(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var D1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function q0(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || D1.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function G0(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Dt = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (q0(t, u, n), Dt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && q0(t, i, e[i]);
  }
  function $c(t) {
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
  var x1 = /* @__PURE__ */ new Map([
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
  ]), C1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ff(t) {
    return C1.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Bl() {
  }
  var Ic = null;
  function Pc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Vu = null, Qu = null;
  function L0(t) {
    var e = qu(t);
    if (e && (t = e.stateNode)) {
      var l = t[Ge] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (kc(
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
              'input[name="' + vl(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var u = n[Ge] || null;
                if (!u) throw Error(f(90));
                kc(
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
              n = l[e], n.form === t.form && H0(n);
          }
          break t;
        case "textarea":
          B0(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Xu(t, !!l.multiple, e, !1);
      }
    }
  }
  var tr = !1;
  function X0(t, e, l) {
    if (tr) return t(e, l);
    tr = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (tr = !1, (Vu !== null || Qu !== null) && (fc(), Vu && (e = Vu, t = Qu, Qu = Vu = null, L0(e), t)))
        for (e = 0; e < t.length; e++) L0(t[e]);
    }
  }
  function Va(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Ge] || null;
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
  var en = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), er = !1;
  if (en)
    try {
      var Qa = {};
      Object.defineProperty(Qa, "passive", {
        get: function() {
          er = !0;
        }
      }), window.addEventListener("test", Qa, Qa), window.removeEventListener("test", Qa, Qa);
    } catch {
      er = !1;
    }
  var En = null, lr = null, cf = null;
  function j0() {
    if (cf) return cf;
    var t, e = lr, l = e.length, n, u = "value" in En ? En.value : En.textContent, i = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === u[i - n]; n++) ;
    return cf = u.slice(t, 1 < n ? 1 - n : void 0);
  }
  function rf(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function sf() {
    return !0;
  }
  function V0() {
    return !1;
  }
  function Ue(t) {
    function e(l, n, u, i, o) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? sf : V0, this.isPropagationStopped = V0, this;
    }
    return B(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = sf);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = sf);
      },
      persist: function() {
      },
      isPersistent: sf
    }), e;
  }
  var On = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, of = Ue(On), Za = B({}, On, { view: 0, detail: 0 }), N1 = Ue(Za), nr, ur, Ka, hf = B({}, Za, {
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
    getModifierState: ir,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Ka && (Ka && t.type === "mousemove" ? (nr = t.screenX - Ka.screenX, ur = t.screenY - Ka.screenY) : ur = nr = 0, Ka = t), nr);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ur;
    }
  }), Q0 = Ue(hf), R1 = B({}, hf, { dataTransfer: 0 }), U1 = Ue(R1), H1 = B({}, Za, { relatedTarget: 0 }), ar = Ue(H1), w1 = B({}, On, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), B1 = Ue(w1), Y1 = B({}, On, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), q1 = Ue(Y1), G1 = B({}, On, { data: 0 }), Z0 = Ue(G1), L1 = {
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
  }, X1 = {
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
  }, j1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function V1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = j1[t]) ? !!e[t] : !1;
  }
  function ir() {
    return V1;
  }
  var Q1 = B({}, Za, {
    key: function(t) {
      if (t.key) {
        var e = L1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = rf(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? X1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ir,
    charCode: function(t) {
      return t.type === "keypress" ? rf(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? rf(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Z1 = Ue(Q1), K1 = B({}, hf, {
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
  }), K0 = Ue(K1), J1 = B({}, On, { submitter: 0 }), F1 = Ue(J1), k1 = B({}, Za, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ir
  }), W1 = Ue(k1), $1 = B({}, On, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), I1 = Ue($1), P1 = B({}, hf, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), ty = Ue(P1), ey = B({}, On, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ly = Ue(ey), ny = [9, 13, 27, 32], fr = en && "CompositionEvent" in window, Ja = null;
  en && "documentMode" in document && (Ja = document.documentMode);
  var uy = en && "TextEvent" in window && !Ja, J0 = en && (!fr || Ja && 8 < Ja && 11 >= Ja), F0 = " ", k0 = !1;
  function W0(t, e) {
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
  function $0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Zu = !1;
  function ay(t, e) {
    switch (t) {
      case "compositionend":
        return $0(e);
      case "keypress":
        return e.which !== 32 ? null : (k0 = !0, F0);
      case "textInput":
        return t = e.data, t === F0 && k0 ? null : t;
      default:
        return null;
    }
  }
  function iy(t, e) {
    if (Zu)
      return t === "compositionend" || !fr && W0(t, e) ? (t = j0(), cf = lr = En = null, Zu = !1, t) : null;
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
        return J0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var fy = {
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
  function I0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!fy[t.type] : e === "textarea";
  }
  function P0(t, e, l, n) {
    Vu ? Qu ? Qu.push(n) : Qu = [n] : Vu = n, e = dc(e, "onChange"), 0 < e.length && (l = new of(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Fa = null, ka = null;
  function cy(t) {
    L_(t, 0);
  }
  function df(t) {
    var e = ja(t);
    if (H0(e)) return t;
  }
  function th(t, e) {
    if (t === "change") return e;
  }
  var eh = !1;
  if (en) {
    var cr;
    if (en) {
      var rr = "oninput" in document;
      if (!rr) {
        var lh = document.createElement("div");
        lh.setAttribute("oninput", "return;"), rr = typeof lh.oninput == "function";
      }
      cr = rr;
    } else cr = !1;
    eh = cr && (!document.documentMode || 9 < document.documentMode);
  }
  function nh() {
    Fa && (Fa.detachEvent("onpropertychange", uh), ka = Fa = null);
  }
  function uh(t) {
    if (t.propertyName === "value" && df(ka)) {
      var e = [];
      P0(
        e,
        ka,
        t,
        Pc(t)
      ), X0(cy, e);
    }
  }
  function ry(t, e, l) {
    t === "focusin" ? (nh(), Fa = e, ka = l, Fa.attachEvent("onpropertychange", uh)) : t === "focusout" && nh();
  }
  function sy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return df(ka);
  }
  function oy(t, e) {
    if (t === "click") return df(e);
  }
  function hy(t, e) {
    if (t === "input" || t === "change")
      return df(e);
  }
  function dy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ll = typeof Object.is == "function" ? Object.is : dy;
  function Wa(t, e) {
    if (ll(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!wl.call(e, u) || !ll(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function sr(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function ah(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function ih(t, e) {
    var l = ah(t);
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
      l = ah(l);
    }
  }
  function fh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? fh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ch(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = sr(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = sr(t.document);
    }
    return e;
  }
  function or(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var _y = en && "documentMode" in document && 11 >= document.documentMode, Ku = null, hr = null, $a = null, dr = !1;
  function rh(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    dr || Ku == null || Ku !== sr(n) || (n = Ku, "selectionStart" in n && or(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), $a && Wa($a, n) || ($a = n, n = dc(hr, "onSelect"), 0 < n.length && (e = new of(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Ku)));
  }
  function cu(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ju = {
    animationend: cu("Animation", "AnimationEnd"),
    animationiteration: cu("Animation", "AnimationIteration"),
    animationstart: cu("Animation", "AnimationStart"),
    transitionrun: cu("Transition", "TransitionRun"),
    transitionstart: cu("Transition", "TransitionStart"),
    transitioncancel: cu("Transition", "TransitionCancel"),
    transitionend: cu("Transition", "TransitionEnd")
  }, _r = {}, sh = {};
  en && (sh = document.createElement("div").style, "AnimationEvent" in window || (delete Ju.animationend.animation, delete Ju.animationiteration.animation, delete Ju.animationstart.animation), "TransitionEvent" in window || delete Ju.transitionend.transition);
  function ru(t) {
    if (_r[t]) return _r[t];
    if (!Ju[t]) return t;
    var e = Ju[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in sh)
        return _r[t] = e[l];
    return t;
  }
  var oh = ru("animationend"), hh = ru("animationiteration"), dh = ru("animationstart"), my = ru("transitionrun"), vy = ru("transitionstart"), yy = ru("transitioncancel"), _h = ru("transitionend"), mh = /* @__PURE__ */ new Map(), mr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mr.push("scrollEnd");
  function xl(t, e) {
    mh.set(t, e), fu(e, [t]);
  }
  var gy = 0;
  function ln(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ul.identifierPrefix;
    var l = gy++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function vh(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = da;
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
  function nn(t, e) {
    return t = vh(t), e = vh(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var _f = typeof reportError == "function" ? reportError : function(t) {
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
  }, yl = [], Fu = 0, vr = 0;
  function mf() {
    for (var t = Fu, e = vr = Fu = 0; e < t; ) {
      var l = yl[e];
      yl[e++] = null;
      var n = yl[e];
      yl[e++] = null;
      var u = yl[e];
      yl[e++] = null;
      var i = yl[e];
      if (yl[e++] = null, n !== null && u !== null) {
        var o = n.pending;
        o === null ? u.next = u : (u.next = o.next, o.next = u), n.pending = u;
      }
      i !== 0 && yh(l, u, i);
    }
  }
  function vf(t, e, l, n) {
    yl[Fu++] = t, yl[Fu++] = e, yl[Fu++] = l, yl[Fu++] = n, vr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function yr(t, e, l, n) {
    return vf(t, e, l, n), yf(t);
  }
  function su(t, e) {
    return vf(t, null, null, e), yf(t);
  }
  function yh(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (u = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, u && e !== null && (u = 31 - tl(l), t = i.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function yf(t) {
    if (50 < pi)
      throw pi = 0, ic = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ku = {};
  function py(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Le(t, e, l, n) {
    return new py(t, e, l, n);
  }
  function gr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function un(t, e) {
    var l = t.alternate;
    return l === null ? (l = Le(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function gh(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function gf(t, e, l, n, u, i) {
    var o = 0;
    if (n = t, typeof n == "function") gr(n) && (o = 1);
    else if (typeof n == "string")
      o = Jg(
        t,
        l,
        Re.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case ne:
          return t = Le(31, l, e, u), t.elementType = ne, t.lanes = i, t;
        case mt:
          return ou(l.children, u, i, e);
        case dt:
          o = 8, u |= 24;
          break;
        case ot:
          return t = Le(12, l, e, u | 2), t.elementType = ot, t.lanes = i, t;
        case k:
          return t = Le(13, l, e, u), t.elementType = k, t.lanes = i, t;
        case I:
          return t = Le(19, l, e, u), t.elementType = I, t.lanes = i, t;
        case ie:
        case O:
          return t = u | 32, t = Le(30, l, e, t), t.elementType = O, t.lanes = i, t.stateNode = {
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
              case Mt:
                o = 9;
                break t;
              case Q:
                o = 11;
                break t;
              case ft:
                o = 14;
                break t;
              case ct:
                o = 16, n = null;
                break t;
            }
          o = 29, l = Error(
            f(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return e = Le(o, l, e, u), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function ou(t, e, l, n) {
    return t = Le(7, t, n, e), t.lanes = l, t;
  }
  function pr(t, e, l) {
    return t = Le(6, t, null, e), t.lanes = l, t;
  }
  function ph(t) {
    var e = Le(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Sr(t, e, l) {
    return e = Le(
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
  var Sh = /* @__PURE__ */ new WeakMap();
  function gl(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Sh.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Il(e)
      }, Sh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Il(e)
    };
  }
  var Wu = [], $u = 0, pf = null, Ia = 0, pl = [], Sl = 0, zn = null, Yl = 1, ql = "";
  function an(t, e) {
    Wu[$u++] = Ia, Wu[$u++] = pf, pf = t, Ia = e;
  }
  function Th(t, e, l) {
    pl[Sl++] = Yl, pl[Sl++] = ql, pl[Sl++] = zn, zn = t;
    var n = Yl;
    t = ql;
    var u = 32 - tl(n) - 1;
    n &= ~(1 << u), l += 1;
    var i = 32 - tl(e) + u;
    if (30 < i) {
      var o = u - u % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, u -= o, Yl = 1 << 32 - tl(e) + u | l << u | n, ql = i + t;
    } else
      Yl = 1 << i | l << u | n, ql = t;
  }
  function Sf(t) {
    t.return !== null && (an(t, 1), Th(t, 1, 0));
  }
  function Tr(t) {
    for (; t === pf; )
      pf = Wu[--$u], Wu[$u] = null, Ia = Wu[--$u], Wu[$u] = null;
    for (; t === zn; )
      zn = pl[--Sl], pl[Sl] = null, ql = pl[--Sl], pl[Sl] = null, Yl = pl[--Sl], pl[Sl] = null;
  }
  function bh(t, e) {
    pl[Sl++] = Yl, pl[Sl++] = ql, pl[Sl++] = zn, Yl = e.id, ql = e.overflow, zn = t;
  }
  var ve = null, Xt = null, _t = !1, An = null, Tl = !1, br = Error(f(519));
  function Mn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Pa(gl(e, t)), br;
  }
  function Eh(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[Se] = t, e[Ge] = n, l) {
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
        for (l = 0; l < Ti.length; l++)
          gt(Ti[l], e);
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
        gt("invalid", e), w0(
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
        gt("invalid", e), Y0(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || Q_(e.textContent, l) ? (n.popover != null && (gt("beforetoggle", e), gt("toggle", e)), n.onScroll != null && gt("scroll", e), n.onScrollEnd != null && gt("scrollend", e), n.onClick != null && (e.onclick = Bl), e = !0) : e = !1, e || Mn(t, !0);
  }
  function Tf(t) {
    for (ve = t.return; ve; )
      switch (ve.tag) {
        case 5:
        case 31:
        case 13:
          Tl = !1;
          return;
        case 27:
        case 3:
          Tl = !0;
          return;
        default:
          ve = ve.return;
      }
  }
  function Iu(t) {
    if (t !== ve) return !1;
    if (!_t) return Tf(t), _t = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Is(t.type, t.memoizedProps)), l = !l), l && Xt && Mn(t), Tf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Xt = rm(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Xt = rm(t);
    } else
      e === 27 ? (e = Xt, Vn(t.type) ? (t = fo, fo = null, Xt = t) : Xt = e) : Xt = ve ? El(t.stateNode.nextSibling) : null;
    return !0;
  }
  function hu() {
    Xt = ve = null, _t = !1;
  }
  function Er() {
    var t = An;
    return t !== null && (Ve === null ? Ve = t : Ve.push.apply(
      Ve,
      t
    ), An = null), t;
  }
  function Pa(t) {
    An === null ? An = [t] : An.push(t);
  }
  var Or = Nt(null), du = null, fn = null;
  function Dn(t, e, l) {
    St(Or, e._currentValue), e._currentValue = l;
  }
  function cn(t) {
    t._currentValue = Or.current, vt(Or);
  }
  function bf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function zr(t, e, l, n) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var i = u.dependencies;
      if (i !== null) {
        var o = u.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var m = i;
          i = u;
          for (var S = 0; S < e.length; S++)
            if (m.context === e[S]) {
              i.lanes |= l, m = i.alternate, m !== null && (m.lanes |= l), bf(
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
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), bf(o, l, t), o = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, o = u.alternate, o !== null && (o.lanes |= l), bf(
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
  function _u(t, e, l, n) {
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
          ll(u.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (u === Sn.current) {
        if (o = u.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(Ea) : t = [Ea]);
      }
      u = u.return;
    }
    return t !== null && zr(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function Ef(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ll(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function mu(t) {
    du = t, fn = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Te(t) {
    return Oh(du, t);
  }
  function Of(t, e) {
    return du === null && mu(t), Oh(t, e);
  }
  function Oh(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, fn === null) {
      if (t === null) throw Error(f(308));
      fn = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else fn = fn.next = e;
    return l;
  }
  var Sy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Ty = _.unstable_scheduleCallback, by = _.unstable_NormalPriority, fe = {
    $$typeof: ht,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ar() {
    return {
      controller: new Sy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ti(t) {
    t.refCount--, t.refCount === 0 && Ty(by, function() {
      t.controller.abort();
    });
  }
  function zh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var ei = null;
  function Ey(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var li = null, Mr = 0, vu = 0, Pu = null;
  function Oy(t, e) {
    if (li === null) {
      var l = li = [];
      Mr = 0, vu = Vs(), Pu = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Mr++, e.then(Ah, Ah), e;
  }
  function Ah() {
    if (--Mr === 0 && (ei = null, li !== null)) {
      Pu !== null && (Pu.status = "fulfilled");
      var t = li;
      li = null, vu = 0, Pu = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function zy(t, e) {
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
  var Mh = P.S;
  P.S = function(t, e) {
    if (p_ = Ie(), typeof e == "object" && e !== null && typeof e.then == "function" && Oy(t, e), ei !== null)
      for (var l = ya; l !== null; )
        zh(l, ei), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = ya; n !== null; )
        zh(n, l), n = n.next;
      if (vu !== 0) {
        n = ei, n === null && (n = ei = []);
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    Mh !== null && Mh(t, e);
  };
  var yu = Nt(null);
  function Dr() {
    var t = yu.current;
    return t !== null ? t : qt.pooledCache;
  }
  function zf(t, e) {
    e === null ? St(yu, yu.current) : St(yu, e.pool);
  }
  function Dh() {
    var t = Dr();
    return t === null ? null : { parent: fe._currentValue, pool: t };
  }
  var ta = Error(f(460)), xr = Error(f(474)), Af = Error(f(542)), Mf = { then: function() {
  } };
  function xh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Ch(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Bl, Bl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Rh(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Bl, Bl);
        else {
          if (t = qt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, Rh(t), t;
        }
        throw pu = e, ta;
    }
  }
  function gu(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (pu = l, ta) : l;
    }
  }
  var pu = null;
  function Nh() {
    if (pu === null) throw Error(f(459));
    var t = pu;
    return pu = null, t;
  }
  function Rh(t) {
    if (t === ta || t === Af)
      throw Error(f(483));
  }
  var ea = null, ni = 0;
  function Df(t) {
    var e = ni;
    return ni += 1, ea === null && (ea = []), Ch(ea, t, e);
  }
  function xn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function xf(t, e) {
    throw e.$$typeof === X ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Uh(t) {
    function e(A, E) {
      if (t) {
        var x = A.deletions;
        x === null ? (A.deletions = [E], A.flags |= 16) : x.push(E);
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
      return A = un(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, x) {
      return A.index = x, t ? (x = A.alternate, x !== null ? (x = x.index, x < E ? (A.flags |= 2, E) : x) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, E, x, H) {
      return E === null || E.tag !== 6 ? (E = pr(x, A.mode, H), E.return = A, E) : (E = u(E, x), E.return = A, E);
    }
    function S(A, E, x, H) {
      var W = x.type;
      return W === mt ? (A = R(
        A,
        E,
        x.props.children,
        H,
        x.key
      ), xn(A, x), A) : E !== null && (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ct && gu(W) === E.type) ? (E = u(E, x.props), xn(E, x), E.return = A, E) : (E = gf(
        x.type,
        x.key,
        x.props,
        null,
        A.mode,
        H
      ), xn(E, x), E.return = A, E);
    }
    function M(A, E, x, H) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== x.containerInfo || E.stateNode.implementation !== x.implementation ? (E = Sr(x, A.mode, H), E.return = A, E) : (E = u(E, x.children || []), E.return = A, E);
    }
    function R(A, E, x, H, W) {
      return E === null || E.tag !== 7 ? (E = ou(
        x,
        A.mode,
        H,
        W
      ), E.return = A, E) : (E = u(E, x), E.return = A, E);
    }
    function w(A, E, x) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = pr(
          "" + E,
          A.mode,
          x
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case Z:
            return x = gf(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              x
            ), xn(x, E), x.return = A, x;
          case lt:
            return E = Sr(
              E,
              A.mode,
              x
            ), E.return = A, E;
          case ct:
            return E = gu(E), w(A, E, x);
        }
        if (zt(E) || et(E))
          return E = ou(
            E,
            A.mode,
            x,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return w(A, Df(E), x);
        if (E.$$typeof === ht)
          return w(
            A,
            Of(A, E),
            x
          );
        xf(A, E);
      }
      return null;
    }
    function z(A, E, x, H) {
      var W = E !== null ? E.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return W !== null ? null : m(A, E, "" + x, H);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Z:
            return x.key === W ? S(A, E, x, H) : null;
          case lt:
            return x.key === W ? M(A, E, x, H) : null;
          case ct:
            return x = gu(x), z(A, E, x, H);
        }
        if (zt(x) || et(x))
          return W !== null ? null : R(A, E, x, H, null);
        if (typeof x.then == "function")
          return z(
            A,
            E,
            Df(x),
            H
          );
        if (x.$$typeof === ht)
          return z(
            A,
            E,
            Of(A, x),
            H
          );
        xf(A, x);
      }
      return null;
    }
    function C(A, E, x, H, W) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(x) || null, m(E, A, "" + H, W);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Z:
            return A = A.get(
              H.key === null ? x : H.key
            ) || null, S(E, A, H, W);
          case lt:
            return A = A.get(
              H.key === null ? x : H.key
            ) || null, M(E, A, H, W);
          case ct:
            return H = gu(H), C(
              A,
              E,
              x,
              H,
              W
            );
        }
        if (zt(H) || et(H))
          return A = A.get(x) || null, R(E, A, H, W, null);
        if (typeof H.then == "function")
          return C(
            A,
            E,
            x,
            Df(H),
            W
          );
        if (H.$$typeof === ht)
          return C(
            A,
            E,
            x,
            Of(E, H),
            W
          );
        xf(E, H);
      }
      return null;
    }
    function K(A, E, x, H) {
      for (var W = null, bt = null, nt = E, ut = E = 0, se = null; nt !== null && ut < x.length; ut++) {
        nt.index > ut ? (se = nt, nt = null) : se = nt.sibling;
        var At = z(
          A,
          nt,
          x[ut],
          H
        );
        if (At === null) {
          nt === null && (nt = se);
          break;
        }
        t && nt && At.alternate === null && e(A, nt), E = i(At, E, ut), bt === null ? W = At : bt.sibling = At, bt = At, nt = se;
      }
      if (ut === x.length)
        return l(A, nt), _t && an(A, ut), W;
      if (nt === null) {
        for (; ut < x.length; ut++)
          nt = w(A, x[ut], H), nt !== null && (E = i(
            nt,
            E,
            ut
          ), bt === null ? W = nt : bt.sibling = nt, bt = nt);
        return _t && an(A, ut), W;
      }
      for (nt = n(nt); ut < x.length; ut++)
        se = C(
          nt,
          A,
          ut,
          x[ut],
          H
        ), se !== null && (t && (At = se.alternate, At !== null && nt.delete(At.key === null ? ut : At.key)), E = i(
          se,
          E,
          ut
        ), bt === null ? W = se : bt.sibling = se, bt = se);
      return t && nt.forEach(function(Fn) {
        return e(A, Fn);
      }), _t && an(A, ut), W;
    }
    function $(A, E, x, H) {
      if (x == null) throw Error(f(151));
      for (var W = null, bt = null, nt = E, ut = E = 0, se = null, At = x.next(); nt !== null && !At.done; ut++, At = x.next()) {
        nt.index > ut ? (se = nt, nt = null) : se = nt.sibling;
        var Fn = z(A, nt, At.value, H);
        if (Fn === null) {
          nt === null && (nt = se);
          break;
        }
        t && nt && Fn.alternate === null && e(A, nt), E = i(Fn, E, ut), bt === null ? W = Fn : bt.sibling = Fn, bt = Fn, nt = se;
      }
      if (At.done)
        return l(A, nt), _t && an(A, ut), W;
      if (nt === null) {
        for (; !At.done; ut++, At = x.next())
          At = w(A, At.value, H), At !== null && (E = i(At, E, ut), bt === null ? W = At : bt.sibling = At, bt = At);
        return _t && an(A, ut), W;
      }
      for (nt = n(nt); !At.done; ut++, At = x.next())
        At = C(nt, A, ut, At.value, H), At !== null && (t && (se = At.alternate, se !== null && nt.delete(
          se.key === null ? ut : se.key
        )), E = i(At, E, ut), bt === null ? W = At : bt.sibling = At, bt = At);
      return t && nt.forEach(function(ap) {
        return e(A, ap);
      }), _t && an(A, ut), W;
    }
    function st(A, E, x, H) {
      if (typeof x == "object" && x !== null && x.type === mt && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Z:
            t: {
              for (var W = x.key; E !== null; ) {
                if (E.key === W) {
                  if (W = x.type, W === mt) {
                    if (E.tag === 7) {
                      l(
                        A,
                        E.sibling
                      ), H = u(
                        E,
                        x.props.children
                      ), xn(H, x), H.return = A, A = H;
                      break t;
                    }
                  } else if (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === ct && gu(W) === E.type) {
                    l(
                      A,
                      E.sibling
                    ), H = u(E, x.props), xn(H, x), H.return = A, A = H;
                    break t;
                  }
                  l(A, E);
                  break;
                } else e(A, E);
                E = E.sibling;
              }
              x.type === mt ? (H = ou(
                x.props.children,
                A.mode,
                H,
                x.key
              ), xn(H, x), H.return = A, A = H) : (H = gf(
                x.type,
                x.key,
                x.props,
                null,
                A.mode,
                H
              ), xn(H, x), H.return = A, A = H);
            }
            return o(A);
          case lt:
            t: {
              for (W = x.key; E !== null; ) {
                if (E.key === W)
                  if (E.tag === 4 && E.stateNode.containerInfo === x.containerInfo && E.stateNode.implementation === x.implementation) {
                    l(
                      A,
                      E.sibling
                    ), H = u(E, x.children || []), H.return = A, A = H;
                    break t;
                  } else {
                    l(A, E);
                    break;
                  }
                else e(A, E);
                E = E.sibling;
              }
              H = Sr(x, A.mode, H), H.return = A, A = H;
            }
            return o(A);
          case ct:
            return x = gu(x), st(
              A,
              E,
              x,
              H
            );
        }
        if (zt(x))
          return K(
            A,
            E,
            x,
            H
          );
        if (et(x)) {
          if (W = et(x), typeof W != "function") throw Error(f(150));
          return x = W.call(x), $(
            A,
            E,
            x,
            H
          );
        }
        if (typeof x.then == "function")
          return st(
            A,
            E,
            Df(x),
            H
          );
        if (x.$$typeof === ht)
          return st(
            A,
            E,
            Of(A, x),
            H
          );
        xf(A, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, E !== null && E.tag === 6 ? (l(A, E.sibling), H = u(E, x), H.return = A, A = H) : (l(A, E), H = pr(x, A.mode, H), H.return = A, A = H), o(A)) : l(A, E);
    }
    return function(A, E, x, H) {
      try {
        ni = 0;
        var W = st(
          A,
          E,
          x,
          H
        );
        return ea = null, W;
      } catch (nt) {
        if (nt === ta || nt === Af) throw nt;
        var bt = Le(29, nt, null, A.mode);
        return bt.lanes = H, bt.return = A, bt;
      } finally {
      }
    };
  }
  var Su = Uh(!0), Hh = Uh(!1), Cn = !1;
  function Cr(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Nr(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Nn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Rn(t, e, l) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (xt & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = yf(t), yh(t, null, l), e;
    }
    return vf(t, n, e, l), yf(t);
  }
  function ui(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, T0(t, l);
    }
  }
  function Rr(t, e) {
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
  var Ur = !1;
  function ai() {
    if (Ur) {
      var t = Pu;
      if (t !== null) throw t;
    }
  }
  function ii(t, e, l, n) {
    Ur = !1;
    var u = t.updateQueue;
    Cn = !1;
    var i = u.firstBaseUpdate, o = u.lastBaseUpdate, m = u.shared.pending;
    if (m !== null) {
      u.shared.pending = null;
      var S = m, M = S.next;
      S.next = null, o === null ? i = M : o.next = M, o = S;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== o && (m === null ? R.firstBaseUpdate = M : m.next = M, R.lastBaseUpdate = S));
    }
    if (i !== null) {
      var w = u.baseState;
      o = 0, R = M = S = null, m = i;
      do {
        var z = m.lane & -536870913, C = z !== m.lane;
        if (C ? (Tt & z) === z : (n & z) === z) {
          z !== 0 && z === vu && (Ur = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, $ = m;
            z = e;
            var st = l;
            switch ($.tag) {
              case 1:
                if (K = $.payload, typeof K == "function") {
                  w = K.call(st, w, z);
                  break t;
                }
                w = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = $.payload, z = typeof K == "function" ? K.call(st, w, z) : K, z == null) break t;
                w = B({}, w, z);
                break t;
              case 2:
                Cn = !0;
            }
          }
          z = m.callback, z !== null && (t.flags |= 64, C && (t.flags |= 8192), C = u.callbacks, C === null ? u.callbacks = [z] : C.push(z));
        } else
          C = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (M = R = C, S = w) : R = R.next = C, o |= z;
        if (m = m.next, m === null) {
          if (m = u.shared.pending, m === null)
            break;
          C = m, m = C.next, C.next = null, u.lastBaseUpdate = C, u.shared.pending = null;
        }
      } while (!0);
      R === null && (S = w), u.baseState = S, u.firstBaseUpdate = M, u.lastBaseUpdate = R, i === null && (u.shared.lanes = 0), Gn |= o, t.lanes = o, t.memoizedState = w;
    }
  }
  function wh(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Bh(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        wh(l[t], e);
  }
  var Un = Nt(null), Cf = Nt(0);
  function Yh(t, e) {
    t = dn, St(Cf, t), St(Un, e), dn = t | e.baseLanes;
  }
  function Hr() {
    St(Cf, dn), St(Un, Un.current);
  }
  function wr() {
    dn = Cf.current, vt(Un), vt(Cf);
  }
  var be = Nt(null), xe = null;
  function Hn(t) {
    var e = t.alternate;
    St(Ee, Ee.current & 1), St(be, t), xe === null && (e === null || Un.current !== null || e.memoizedState !== null) && (xe = t);
  }
  function Br(t) {
    St(Ee, Ee.current), St(be, t), xe === null && (xe = t);
  }
  function qh(t) {
    t.tag === 22 ? (St(Ee, Ee.current), St(be, t), xe === null && (xe = t)) : wn();
  }
  function wn() {
    St(Ee, Ee.current), St(be, be.current);
  }
  function nl(t) {
    vt(be), xe === t && (xe = null), vt(Ee);
  }
  var Ee = Nt(0);
  function fi(t, e) {
    St(be, be.current), St(Ee, e);
  }
  function Yr(t) {
    vt(Ee), vt(be), xe === t && (xe = null);
  }
  function Nf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || ao(l) || io(l)))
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
  var rn = 0, rt = null, Bt = null, ce = null, Rf = !1, la = !1, Tu = !1, Uf = 0, ci = 0, na = null, Ay = 0;
  function te() {
    throw Error(f(321));
  }
  function qr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ll(t[l], e[l])) return !1;
    return !0;
  }
  function Gr(t, e, l, n, u, i) {
    return rn = i, rt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? Td : bd, Tu = !1, i = l(n, u), Tu = !1, la && (i = Lh(
      e,
      l,
      n,
      u
    )), Gh(t), i;
  }
  function Gh(t) {
    P.H = Lf;
    var e = Bt !== null && Bt.next !== null;
    if (rn = 0, ce = Bt = rt = null, Rf = !1, ci = 0, na = null, e) throw Error(f(300));
    t === null || re || (t = t.dependencies, t !== null && Ef(t) && (re = !0));
  }
  function Lh(t, e, l, n) {
    rt = t;
    var u = 0;
    do {
      if (la && (na = null), ci = 0, la = !1, 25 <= u) throw Error(f(301));
      if (u += 1, ce = Bt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = Hy, i = e(l, n);
    } while (la);
    return i;
  }
  function My() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? ri(e) : e, t = t.useState()[0], (Bt !== null ? Bt.memoizedState : null) !== t && (rt.flags |= 1024), e;
  }
  function Lr() {
    var t = Uf !== 0;
    return Uf = 0, t;
  }
  function Xr(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function jr(t) {
    if (Rf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Rf = !1;
    }
    rn = 0, ce = Bt = rt = null, la = !1, ci = Uf = 0, na = null;
  }
  function He() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ce === null ? rt.memoizedState = ce = t : ce = ce.next = t, ce;
  }
  function ue() {
    if (Bt === null) {
      var t = rt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Bt.next;
    var e = ce === null ? rt.memoizedState : ce.next;
    if (e !== null)
      ce = e, Bt = t;
    else {
      if (t === null)
        throw rt.alternate === null ? Error(f(467)) : Error(f(310));
      Bt = t, t = {
        memoizedState: Bt.memoizedState,
        baseState: Bt.baseState,
        baseQueue: Bt.baseQueue,
        queue: Bt.queue,
        next: null
      }, ce === null ? rt.memoizedState = ce = t : ce = ce.next = t;
    }
    return ce;
  }
  function Hf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function ri(t) {
    var e = ci;
    return ci += 1, na === null && (na = []), t = Ch(na, t, e), e = rt, (ce === null ? e.memoizedState : ce.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? Td : bd), t;
  }
  function wf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return ri(t);
      if (t.$$typeof === L) return;
      if (t.$$typeof === ht) return Te(t);
    }
    throw Error(f(438, String(t)));
  }
  function Vr(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Hf(), rt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = he;
    return e.index++, l;
  }
  function sn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Bf(t) {
    var e = ue();
    return Qr(e, Bt, t);
  }
  function Qr(t, e, l) {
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
      var m = o = null, S = null, M = e, R = !1;
      do {
        var w = M.lane & -536870913;
        if (w !== M.lane ? (Tt & w) === w : (rn & w) === w) {
          var z = M.revertLane;
          if (z === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }), w === vu && (R = !0);
          else if ((rn & z) === z) {
            M = M.next, z === vu && (R = !0);
            continue;
          } else
            w = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, S === null ? (m = S = w, o = i) : S = S.next = w, rt.lanes |= z, Gn |= z;
          w = M.action, Tu && l(i, w), i = M.hasEagerState ? M.eagerState : l(i, w);
        } else
          z = {
            lane: w,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, S === null ? (m = S = z, o = i) : S = S.next = z, rt.lanes |= w, Gn |= w;
        M = M.next;
      } while (M !== null && M !== e);
      if (S === null ? o = i : S.next = m, !ll(i, t.memoizedState) && (re = !0, R && (l = Pu, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = S, n.lastRenderedState = i;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Zr(t) {
    var e = ue(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, i = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var o = u = u.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== u);
      ll(i, e.memoizedState) || (re = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function Xh(t, e, l) {
    var n = rt, u = ue(), i = _t;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !ll(
      (Bt || u).memoizedState,
      l
    );
    if (o && (u.memoizedState = l, re = !0), u = u.queue, Fr(Qh.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || o || ce !== null && (ce.memoizedState.tag & 1) !== 0, ua(
      t ? 9 : 8,
      { destroy: void 0 },
      Vh.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, qt === null) throw Error(f(349));
      i || (rn & 127) !== 0 || jh(n, e, l);
    }
    return l;
  }
  function jh(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = rt.updateQueue, e === null ? (e = Hf(), rt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Vh(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Zh(e) && Kh(t);
  }
  function Qh(t, e, l) {
    return l(function() {
      Zh(e) && Kh(t);
    });
  }
  function Zh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ll(t, l);
    } catch {
      return !0;
    }
  }
  function Kh(t) {
    var e = su(t, 2);
    e !== null && Qe(e, t, 2);
  }
  function Kr(t) {
    var e = He();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), Tu) {
        bn(!0);
        try {
          l();
        } finally {
          bn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: sn,
      lastRenderedState: t
    }, e;
  }
  function Jh(t, e, l, n) {
    return t.baseState = l, Qr(
      t,
      Bt,
      typeof n == "function" ? n : sn
    );
  }
  function Dy(t, e, l, n, u) {
    if (Gf(t)) throw Error(f(485));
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
      P.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Fh(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Fh(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var i = P.T, o = {};
      o.types = i !== null ? i.types : null, P.T = o;
      try {
        var m = l(u, n), S = P.S;
        S !== null && S(o, m), kh(t, e, m);
      } catch (M) {
        Jr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), P.T = i;
      }
    } else
      try {
        i = l(u, n), kh(t, e, i);
      } catch (M) {
        Jr(t, e, M);
      }
  }
  function kh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        Wh(t, e, n);
      },
      function(n) {
        return Jr(t, e, n);
      }
    ) : Wh(t, e, l);
  }
  function Wh(t, e, l) {
    e.status = "fulfilled", e.value = l, $h(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Fh(t, l)));
  }
  function Jr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, $h(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function $h(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Ih(t, e) {
    return e;
  }
  function Ph(t, e) {
    if (_t) {
      var l = qt.formState;
      if (l !== null) {
        t: {
          var n = rt;
          if (_t) {
            if (Xt) {
              e: {
                for (var u = Xt, i = Tl; u.nodeType !== 8; ) {
                  if (!i) {
                    u = null;
                    break e;
                  }
                  if (u = El(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                i = u.data, u = i === "F!" || i === "F" ? u : null;
              }
              if (u) {
                Xt = El(
                  u.nextSibling
                ), n = u.data === "F!";
                break t;
              }
            }
            Mn(n);
          }
          n = !1;
        }
        n && (e = l[0]);
      }
    }
    return l = He(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ih,
      lastRenderedState: e
    }, l.queue = n, l = gd.bind(
      null,
      rt,
      n
    ), n.dispatch = l, n = Kr(!1), i = Pr.bind(
      null,
      rt,
      !1,
      n.queue
    ), n = He(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = Dy.bind(
      null,
      rt,
      u,
      i,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function td(t) {
    var e = ue();
    return ed(e, Bt, t);
  }
  function ed(t, e, l) {
    if (e = Qr(
      t,
      e,
      Ih
    )[0], t = Bf(sn)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = ri(e);
      } catch (o) {
        throw o === ta ? Af : o;
      }
    else n = e;
    e = ue();
    var u = e.queue, i = u.dispatch;
    return l !== e.memoizedState && (rt.flags |= 2048, ua(
      9,
      { destroy: void 0 },
      xy.bind(null, u, l),
      null
    )), [n, i, t];
  }
  function xy(t, e) {
    t.action = e;
  }
  function ld(t) {
    var e = ue(), l = Bt;
    if (l !== null)
      return ed(e, l, t);
    ue(), e = e.memoizedState, l = ue();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function ua(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = rt.updateQueue, e === null && (e = Hf(), rt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function nd() {
    return ue().memoizedState;
  }
  function Yf(t, e, l, n) {
    var u = He();
    rt.flags |= t, u.memoizedState = ua(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function qf(t, e, l, n) {
    var u = ue();
    n = n === void 0 ? null : n;
    var i = u.memoizedState.inst;
    Bt !== null && n !== null && qr(n, Bt.memoizedState.deps) ? u.memoizedState = ua(e, i, l, n) : (rt.flags |= t, u.memoizedState = ua(
      1 | e,
      i,
      l,
      n
    ));
  }
  function ud(t, e) {
    Yf(8390656, 8, t, e);
  }
  function Fr(t, e) {
    qf(2048, 8, t, e);
  }
  function Cy(t) {
    rt.flags |= 4;
    var e = rt.updateQueue;
    if (e === null)
      e = Hf(), rt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function ad(t) {
    var e = ue().memoizedState;
    return Cy({ ref: e, nextImpl: t }), function() {
      if ((xt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function id(t, e) {
    return qf(4, 2, t, e);
  }
  function fd(t, e) {
    return qf(4, 4, t, e);
  }
  function cd(t, e) {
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
  function rd(t, e, l) {
    l = l != null ? l.concat([t]) : null, qf(4, 4, cd.bind(null, e, t), l);
  }
  function kr() {
  }
  function sd(t, e) {
    var l = ue();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && qr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function od(t, e) {
    var l = ue();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && qr(e, n[1]))
      return n[0];
    if (n = t(), Tu) {
      bn(!0);
      try {
        t();
      } finally {
        bn(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Wr(t, e, l) {
    return l === void 0 || (rn & 1073741824) !== 0 && (Tt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = T_(), rt.lanes |= t, Gn |= t, l);
  }
  function hd(t, e, l, n) {
    return ll(l, e) ? l : Un.current !== null ? (t = Wr(t, l, n), ll(t, e) || (re = !0), t) : (rn & 106) === 0 || (rn & 1073741824) !== 0 && (Tt & 261930) === 0 ? (re = !0, t.memoizedState = l) : (t = T_(), rt.lanes |= t, Gn |= t, e);
  }
  function dd(t, e, l, n, u) {
    var i = at.p;
    at.p = i !== 0 && 8 > i ? i : 8;
    var o = P.T, m = {};
    m.types = o !== null ? o.types : null, P.T = m, Pr(t, !1, e, l);
    try {
      var S = u(), M = P.S;
      if (M !== null && M(m, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var R = zy(
          S,
          n
        );
        si(
          t,
          e,
          R,
          fl(t)
        );
      } else
        si(
          t,
          e,
          n,
          fl(t)
        );
    } catch (w) {
      si(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: w },
        fl()
      );
    } finally {
      at.p = i, o !== null && m.types !== null && (o.types = m.types), P.T = o;
    }
  }
  function Ny() {
  }
  function $r(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var u = _d(t).queue;
    dd(
      t,
      u,
      e,
      F,
      l === null ? Ny : function() {
        return md(t), l(n);
      }
    );
  }
  function _d(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: F,
      baseState: F,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sn,
        lastRenderedState: F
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
        lastRenderedReducer: sn,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function md(t) {
    var e = _d(t);
    e.next === null && (e = t.alternate.memoizedState), si(
      t,
      e.next.queue,
      {},
      fl()
    );
  }
  function Ir() {
    return Te(Ea);
  }
  function vd() {
    return ue().memoizedState;
  }
  function yd() {
    return ue().memoizedState;
  }
  function Ry(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = fl();
          t = Nn(l);
          var n = Rn(e, t, l);
          n !== null && (Qe(n, e, l), ui(n, e, l)), e = { cache: Ar() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Uy(t, e, l) {
    var n = fl();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Gf(t) ? pd(e, l) : (l = yr(t, e, l, n), l !== null && (Qe(l, t, n), Sd(l, e, n)));
  }
  function gd(t, e, l) {
    var n = fl();
    si(t, e, l, n);
  }
  function si(t, e, l, n) {
    var u = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Gf(t)) pd(e, u);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (u.hasEagerState = !0, u.eagerState = m, ll(m, o))
            return vf(t, e, u, 0), qt === null && mf(), !1;
        } catch {
        } finally {
        }
      if (l = yr(t, e, u, n), l !== null)
        return Qe(l, t, n), Sd(l, e, n), !0;
    }
    return !1;
  }
  function Pr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Vs(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Gf(t)) {
      if (e) throw Error(f(479));
    } else
      e = yr(
        t,
        l,
        n,
        2
      ), e !== null && Qe(e, t, 2);
  }
  function Gf(t) {
    var e = t.alternate;
    return t === rt || e !== null && e === rt;
  }
  function pd(t, e) {
    la = Rf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function Sd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, T0(t, l);
    }
  }
  var Lf = {
    readContext: Te,
    use: wf,
    useCallback: te,
    useContext: te,
    useEffect: te,
    useImperativeHandle: te,
    useLayoutEffect: te,
    useInsertionEffect: te,
    useMemo: te,
    useReducer: te,
    useRef: te,
    useState: te,
    useDebugValue: te,
    useDeferredValue: te,
    useTransition: te,
    useSyncExternalStore: te,
    useId: te,
    useHostTransitionStatus: te,
    useFormState: te,
    useActionState: te,
    useOptimistic: te,
    useMemoCache: te,
    useCacheRefresh: te,
    useEffectEvent: te
  }, Td = {
    readContext: Te,
    use: wf,
    useCallback: function(t, e) {
      return He().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Te,
    useEffect: ud,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Yf(
        4194308,
        4,
        cd.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Yf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Yf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = He();
      e = e === void 0 ? null : e;
      var n = t();
      if (Tu) {
        bn(!0);
        try {
          t();
        } finally {
          bn(!1);
        }
      }
      return l.memoizedState = [n, e], n;
    },
    useReducer: function(t, e, l) {
      var n = He();
      if (l !== void 0) {
        var u = l(e);
        if (Tu) {
          bn(!0);
          try {
            l(e);
          } finally {
            bn(!1);
          }
        }
      } else u = e;
      return n.memoizedState = n.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, n.queue = t, t = t.dispatch = Uy.bind(
        null,
        rt,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = He();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Kr(t);
      var e = t.queue, l = gd.bind(null, rt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: kr,
    useDeferredValue: function(t, e) {
      var l = He();
      return Wr(l, t, e);
    },
    useTransition: function() {
      var t = Kr(!1);
      return t = dd.bind(
        null,
        rt,
        t.queue,
        !0,
        !1
      ), He().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = rt, u = He();
      if (_t) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), qt === null)
          throw Error(f(349));
        (Tt & 127) !== 0 || jh(n, e, l);
      }
      u.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return u.queue = i, ud(Qh.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, ua(
        9,
        { destroy: void 0 },
        Vh.bind(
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
      var t = He(), e = qt.identifierPrefix;
      if (_t) {
        var l = ql, n = Yl;
        l = (n & ~(1 << 32 - tl(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Uf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Ay++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Ir,
    useFormState: Ph,
    useActionState: Ph,
    useOptimistic: function(t) {
      var e = He();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Pr.bind(
        null,
        rt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Vr,
    useCacheRefresh: function() {
      return He().memoizedState = Ry.bind(
        null,
        rt
      );
    },
    useEffectEvent: function(t) {
      var e = He(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((xt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, bd = {
    readContext: Te,
    use: wf,
    useCallback: sd,
    useContext: Te,
    useEffect: Fr,
    useImperativeHandle: rd,
    useInsertionEffect: id,
    useLayoutEffect: fd,
    useMemo: od,
    useReducer: Bf,
    useRef: nd,
    useState: function() {
      return Bf(sn);
    },
    useDebugValue: kr,
    useDeferredValue: function(t, e) {
      var l = ue();
      return hd(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Bf(sn)[0], e = ue().memoizedState;
      return [
        typeof t == "boolean" ? t : ri(t),
        e
      ];
    },
    useSyncExternalStore: Xh,
    useId: vd,
    useHostTransitionStatus: Ir,
    useFormState: td,
    useActionState: td,
    useOptimistic: function(t, e) {
      var l = ue();
      return Jh(l, Bt, t, e);
    },
    useMemoCache: Vr,
    useCacheRefresh: yd,
    useEffectEvent: ad
  }, Hy = {
    readContext: Te,
    use: wf,
    useCallback: sd,
    useContext: Te,
    useEffect: Fr,
    useImperativeHandle: rd,
    useInsertionEffect: id,
    useLayoutEffect: fd,
    useMemo: od,
    useReducer: Zr,
    useRef: nd,
    useState: function() {
      return Zr(sn);
    },
    useDebugValue: kr,
    useDeferredValue: function(t, e) {
      var l = ue();
      return Bt === null ? Wr(l, t, e) : hd(
        l,
        Bt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Zr(sn)[0], e = ue().memoizedState;
      return [
        typeof t == "boolean" ? t : ri(t),
        e
      ];
    },
    useSyncExternalStore: Xh,
    useId: vd,
    useHostTransitionStatus: Ir,
    useFormState: ld,
    useActionState: ld,
    useOptimistic: function(t, e) {
      var l = ue();
      return Bt !== null ? Jh(l, Bt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Vr,
    useCacheRefresh: yd,
    useEffectEvent: ad
  };
  function ts(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : B({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var es = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = fl(), u = Nn(n);
      u.payload = e, l != null && (u.callback = l), e = Rn(t, u, n), e !== null && (Qe(e, t, n), ui(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = fl(), u = Nn(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = Rn(t, u, n), e !== null && (Qe(e, t, n), ui(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = fl(), n = Nn(l);
      n.tag = 2, e != null && (n.callback = e), e = Rn(t, n, l), e !== null && (Qe(e, t, l), ui(e, t, l));
    }
  };
  function Ed(t, e, l, n, u, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !Wa(l, n) || !Wa(u, i) : !0;
  }
  function Od(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && es.enqueueReplaceState(e, e.state, null);
  }
  function bu(t, e) {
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
  function zd(t) {
    _f(t);
  }
  function Ad(t) {
    console.error(t);
  }
  function Md(t) {
    _f(t);
  }
  function Xf(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Dd(t, e, l) {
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
  function ls(t, e, l) {
    return l = Nn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Xf(t, e);
    }, l;
  }
  function xd(t) {
    return t = Nn(t), t.tag = 3, t;
  }
  function Cd(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var i = n.value;
      t.payload = function() {
        return u(i);
      }, t.callback = function() {
        Dd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      Dd(e, l, n), typeof u != "function" && (Ln === null ? Ln = /* @__PURE__ */ new Set([this]) : Ln.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function wy(t, e, l, n, u) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && _u(
        e,
        l,
        u,
        !0
      ), l = be.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return xe === null ? cc() : l.alternate === null && ee === 0 && (ee = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === Mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Ls(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === Mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Ls(t, n, u)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Ls(t, n, u), cc(), !1;
    }
    if (_t)
      return e = be.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== br && (t = Error(f(422), { cause: n }), Pa(gl(t, l)))) : (n !== br && (e = Error(f(423), {
        cause: n
      }), Pa(
        gl(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = gl(n, l), u = ls(
        t.stateNode,
        n,
        u
      ), Rr(t, u), ee !== 4 && (ee = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = gl(i, l), gi === null ? gi = [i] : gi.push(i), ee !== 4 && (ee = 2), e === null) return !0;
    n = gl(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = ls(l.stateNode, n, t), Rr(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Ln === null || !Ln.has(i))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = xd(u), Cd(
              u,
              t,
              l,
              n
            ), Rr(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ns = Error(f(461)), re = !1;
  function de(t, e, l, n) {
    e.child = t === null ? Hh(e, null, l, n) : Su(
      e,
      t.child,
      l,
      n
    );
  }
  function Nd(t, e, l, n, u) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var m in n)
        m !== "ref" && (o[m] = n[m]);
    } else o = n;
    return mu(e), n = Gr(
      t,
      e,
      l,
      o,
      i,
      u
    ), m = Lr(), t !== null && !re ? (Xr(t, e, u), on(t, e, u)) : (_t && m && Sf(e), e.flags |= 1, de(t, e, n, u), e.child);
  }
  function Rd(t, e, l, n, u) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !gr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Ud(
        t,
        e,
        i,
        n,
        u
      )) : (t = gf(
        l.type,
        null,
        n,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !os(t, u)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Wa, l(o, n) && t.ref === e.ref)
        return on(t, e, u);
    }
    return e.flags |= 1, t = un(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Ud(t, e, l, n, u) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Wa(i, n) && t.ref === e.ref)
        if (re = !1, e.pendingProps = n = i, os(t, u))
          (t.flags & 131072) !== 0 && (re = !0);
        else
          return e.lanes = t.lanes, on(t, e, u);
    }
    return us(
      t,
      e,
      l,
      n,
      u
    );
  }
  function Hd(t, e, l, n) {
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
        return wd(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && zf(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Yh(e, i) : Hr(), qh(e);
      else
        return n = e.lanes = 536870912, wd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (zf(e, i.cachePool), Yh(e, i), wn(), e.memoizedState = null) : (t !== null && zf(e, null), Hr(), wn());
    return de(t, e, u, l), e.child;
  }
  function oi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function wd(t, e, l, n, u) {
    var i = Dr();
    return i = i === null ? null : { parent: fe._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && zf(e, null), Hr(), qh(e), t !== null && _u(t, e, n, !0), e.childLanes = u, null;
  }
  function jf(t, e) {
    return e = Vf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Bd(t, e, l) {
    return Su(e, t.child, null, l), t = jf(e, e.pendingProps), t.flags |= 2, nl(e), e.memoizedState = null, t;
  }
  function By(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (_t) {
        if (n.mode === "hidden")
          return t = jf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, oi(null, t);
        if (Br(e), (t = Xt) ? (t = cm(
          t,
          Tl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: zn !== null ? { id: Yl, overflow: ql } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ph(t), l.return = e, e.child = l, ve = e, Xt = null)) : t = null, t === null) throw Mn(e);
        return e.lanes = 536870912, null;
      }
      return jf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Br(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = Bd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (re || _u(t, e, l, !1), u = (l & t.childLanes) !== 0, re || u) {
        if (Un.current === null) {
          if (n = qt, n !== null && (o = b0(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, su(t, o), Qe(n, t, o), ns;
          cc();
        }
        e = Bd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Xt = El(o.nextSibling), ve = e, _t = !0, An = null, Tl = !1, t !== null && bh(e, t), e = jf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = un(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function aa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function us(t, e, l, n, u) {
    return mu(e), l = Gr(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = Lr(), t !== null && !re ? (Xr(t, e, u), on(t, e, u)) : (_t && n && Sf(e), e.flags |= 1, de(t, e, l, u), e.child);
  }
  function Yd(t, e, l, n, u, i) {
    return mu(e), e.updateQueue = null, l = Lh(
      e,
      n,
      l,
      u
    ), Gh(t), n = Lr(), t !== null && !re ? (Xr(t, e, i), on(t, e, i)) : (_t && n && Sf(e), e.flags |= 1, de(t, e, l, i), e.child);
  }
  function qd(t, e, l, n, u) {
    if (mu(e), e.stateNode === null) {
      var i = ku, o = l.contextType;
      typeof o == "object" && o !== null && (i = Te(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = es, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, Cr(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? Te(o) : ku, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (ts(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && es.enqueueReplaceState(i, i.state, null), ii(e, n, i, u), ai(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, S = bu(l, m);
      i.props = S;
      var M = i.context, R = l.contextType;
      o = ku, typeof R == "object" && R !== null && (o = Te(R));
      var w = l.getDerivedStateFromProps;
      R = typeof w == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && Od(
        e,
        i,
        n,
        o
      ), Cn = !1;
      var z = e.memoizedState;
      i.state = z, ii(e, n, i, u), ai(), M = e.memoizedState, m || z !== M || Cn ? (typeof w == "function" && (ts(
        e,
        l,
        w,
        n
      ), M = e.memoizedState), (S = Cn || Ed(
        e,
        l,
        S,
        n,
        z,
        M,
        o
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = S) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Nr(t, e), o = e.memoizedProps, R = bu(l, o), i.props = R, w = e.pendingProps, z = i.context, M = l.contextType, S = ku, typeof M == "object" && M !== null && (S = Te(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== w || z !== S) && Od(
        e,
        i,
        n,
        S
      ), Cn = !1, z = e.memoizedState, i.state = z, ii(e, n, i, u), ai();
      var C = e.memoizedState;
      o !== w || z !== C || Cn || t !== null && t.dependencies !== null && Ef(t.dependencies) ? (typeof m == "function" && (ts(
        e,
        l,
        m,
        n
      ), C = e.memoizedState), (R = Cn || Ed(
        e,
        l,
        R,
        n,
        z,
        C,
        S
      ) || t !== null && t.dependencies !== null && Ef(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, C, S), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        C,
        S
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = C), i.props = n, i.state = C, i.context = S, n = R) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, aa(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = Su(
      e,
      t.child,
      null,
      u
    ), e.child = Su(
      e,
      null,
      l,
      u
    )) : de(t, e, l, u), e.memoizedState = i.state, t = e.child) : t = on(
      t,
      e,
      u
    ), t;
  }
  function Gd(t, e, l, n) {
    return hu(), e.flags |= 256, de(t, e, l, n), e.child;
  }
  var as = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function is(t) {
    return { baseLanes: t, cachePool: Dh() };
  }
  function fs(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= il), t;
  }
  function Ld(t, e, l) {
    var n = e.pendingProps, u = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (Ee.current & 2) !== 0), o && (u = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (_t) {
        if (u ? Hn(e) : wn(), (t = Xt) ? (t = cm(
          t,
          Tl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: zn !== null ? { id: Yl, overflow: ql } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ph(t), l.return = e, e.child = l, ve = e, Xt = null)) : t = null, t === null) throw Mn(e);
        return io(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, u ? (wn(), u = e.mode, i = Vf(
        { mode: "hidden", children: i },
        u
      ), n = ou(
        n,
        u,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = is(l), n.childLanes = fs(
        t,
        o,
        l
      ), e.memoizedState = as, oi(null, n)) : (Hn(e), cs(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var S = m.dehydrated;
      if (S !== null)
        return Yy(
          t,
          e,
          i,
          o,
          n,
          S,
          m,
          l
        );
    }
    return u ? (wn(), u = n.fallback, i = e.mode, m = t.child, S = m.sibling, n = un(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, S !== null ? u = un(S, u) : (u = ou(
      u,
      i,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, oi(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = is(l) : (i = u.cachePool, i !== null ? (m = fe._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = Dh(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: i
    }), n.memoizedState = u, n.childLanes = fs(
      t,
      o,
      l
    ), e.memoizedState = as, oi(t.child, n)) : (Hn(e), l = t.child, t = l.sibling, l = un(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function cs(t, e) {
    return e = Vf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Vf(t, e) {
    return t = Le(22, t, null, e), t.lanes = 0, t;
  }
  function Qf(t, e, l) {
    return Su(e, t.child, null, l), t = cs(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Yy(t, e, l, n, u, i, o, m) {
    if (l)
      return e.flags & 256 ? (Hn(e), e.flags &= -257, Qf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (wn(), e.child = t.child, e.flags |= 128, null) : (wn(), i = u.fallback, o = e.mode, u = Vf(
        { mode: "visible", children: u.children },
        o
      ), i = ou(
        i,
        o,
        m,
        null
      ), i.flags |= 2, u.return = e, i.return = e, u.sibling = i, e.child = u, Su(e, t.child, null, m), u = e.child, u.memoizedState = is(m), u.childLanes = fs(
        t,
        n,
        m
      ), e.memoizedState = as, oi(null, u));
    if (Hn(e), io(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var S = n.dgst;
      return n = S, n !== "" && (u = Error(f(419)), u.stack = "", u.digest = n, Pa({ value: u, source: null, stack: null })), Qf(
        t,
        e,
        m
      );
    }
    if (re || _u(t, e, m, !1), n = (m & t.childLanes) !== 0, re || n) {
      if (Un.current !== null)
        return Qf(
          t,
          e,
          m
        );
      if (n = qt, n !== null && (u = b0(
        n,
        m
      ), u !== 0 && u !== o.retryLane))
        throw o.retryLane = u, su(t, u), Qe(n, t, u), ns;
      return ao(i) || cc(), Qf(
        t,
        e,
        m
      );
    }
    return ao(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, Xt = El(i.nextSibling), ve = e, _t = !0, An = null, Tl = !1, t !== null && bh(e, t), e = cs(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function Xd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), bf(t.return, e, l);
  }
  function jd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Nf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Zf(t, e, l, n, u, i) {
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
  function rs(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function ss(t, e, l) {
    var n = e.pendingProps, u = n.revealOrder, i = n.tail;
    n = n.children;
    var o = Ee.current;
    if (e.flags & 128)
      return fi(e, o), null;
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, fi(e, o), u === "backwards" && t !== null ? (rs(t), de(t, e, n, l), rs(t)) : de(t, e, n, l), n = _t ? Ia : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Xd(t, l, e);
        else if (t.tag === 19)
          Xd(t, l, e);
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
        l = jd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, rs(e)), Zf(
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
          if (t = u.alternate, t !== null && Nf(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = l, l = u, u = t;
        }
        Zf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Zf(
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
        l = jd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), Zf(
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
  function Vd(t, e, l) {
    var n = e.pendingProps;
    return Dn(e, e.type, n.value), de(t, e, n.children, l), e.child;
  }
  function on(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Gn |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (_u(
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
      for (t = e.child, l = un(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = un(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function os(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ef(t)));
  }
  function qy(t, e, l) {
    switch (e.tag) {
      case 3:
        $l(e, e.stateNode.containerInfo), Dn(e, fe, t.memoizedState.cache), hu();
        break;
      case 27:
      case 5:
        De(e);
        break;
      case 4:
        $l(e, e.stateNode.containerInfo);
        break;
      case 10:
        Dn(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Br(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Hn(e), e.flags |= 128, null;
          n = _u(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? Ld(t, e, l) : (Hn(e), t = on(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Hn(e);
        break;
      case 19:
        if (e.flags & 128)
          return ss(
            t,
            e,
            l
          );
        if (u = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (_u(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), u) {
          if (n)
            return ss(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), fi(e, Ee.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Hd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Dn(e, fe, t.memoizedState.cache);
    }
    return on(t, e, l);
  }
  function Qd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        re = !0;
      else {
        if (!os(t, l) && (e.flags & 128) === 0)
          return re = !1, qy(
            t,
            e,
            l
          );
        re = (t.flags & 131072) !== 0;
      }
    else
      re = !1, _t && (e.flags & 1048576) !== 0 && Th(e, Ia, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = gu(e.elementType), e.type = t, typeof t == "function")
            gr(t) ? (n = bu(t, n), e.tag = 1, e = qd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = us(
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
                e.tag = 11, e = Nd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ft) {
                e.tag = 14, e = Rd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ht) {
                e.tag = 10, e.type = t, e = Vd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = Ot(t) || t, Error(f(306, e, ""));
          }
        }
        return e;
      case 0:
        return us(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, u = bu(
          n,
          e.pendingProps
        ), qd(
          t,
          e,
          n,
          u,
          l
        );
      case 3:
        t: {
          if ($l(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          u = i.element, Nr(t, e), ii(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, Dn(e, fe, n), n !== i.cache && zr(
            e,
            [fe],
            l,
            !0
          ), ai(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Gd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== u) {
              u = gl(
                Error(f(424)),
                e
              ), Pa(u), e = Gd(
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
              for (Xt = El(t.firstChild), ve = e, _t = !0, An = null, Tl = !0, l = Hh(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (hu(), n === u) {
              e = on(
                t,
                e,
                l
              );
              break t;
            }
            de(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return aa(t, e), t === null ? (l = mm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : _t || (e.stateNode = F_(
          e.type,
          e.pendingProps,
          Dl.current,
          e
        )) : e.memoizedState = mm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return De(e), t === null && _t && (n = e.stateNode = om(
          e.type,
          e.pendingProps,
          Dl.current
        ), ve = e, Tl = !0, u = Xt, Vn(e.type) ? (fo = u, Xt = El(n.firstChild)) : Xt = u), de(
          t,
          e,
          e.pendingProps.children,
          l
        ), aa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && _t && ((u = n = Xt) && (n = Rg(
          n,
          e.type,
          e.pendingProps,
          Tl
        ), n !== null ? (e.stateNode = n, ve = e, Xt = El(n.firstChild), Tl = !1, u = !0) : u = !1), u || Mn(e)), De(e), u = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Is(u, i) ? n = null : o !== null && Is(u, o) && (e.flags |= 32), e.memoizedState !== null && (u = Gr(
          t,
          e,
          My,
          null,
          null,
          l
        ), Ea._currentValue = u), aa(t, e), de(t, e, n, l), e.child;
      case 6:
        return t === null && _t && ((t = l = Xt) && (l = Ug(
          l,
          e.pendingProps,
          Tl
        ), l !== null ? (e.stateNode = l, ve = e, Xt = null, t = !0) : t = !1), t || Mn(e)), null;
      case 13:
        return Ld(t, e, l);
      case 4:
        return $l(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = Su(
          e,
          null,
          n,
          l
        ) : de(t, e, n, l), e.child;
      case 11:
        return Nd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, aa(t, e), de(t, e, n, l), e.child;
      case 8:
        return de(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return de(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Vd(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, mu(e), u = Te(u), n = n(u), e.flags |= 1, de(t, e, n, l), e.child;
      case 14:
        return Rd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Ud(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return ss(t, e, l);
      case 31:
        return By(t, e, l);
      case 22:
        return Hd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return mu(e), n = Te(fe), t === null ? (u = Dr(), u === null && (u = qt, i = Ar(), u.pooledCache = i, i.refCount++, i !== null && (u.pooledCacheLanes |= l), u = i), e.memoizedState = { parent: n, cache: u }, Cr(e), Dn(e, fe, u)) : ((t.lanes & l) !== 0 && (Nr(t, e), ii(e, null, null, l), ai()), u = t.memoizedState, i = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Dn(e, fe, n)) : (n = i.cache, Dn(e, fe, n), n !== u.cache && zr(
          e,
          [fe],
          l,
          !0
        ))), de(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : _t && Sf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : aa(t, e), de(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function hn(t) {
    t.flags |= 4;
  }
  function hs(t, e, l, n, u) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? pm(e, n) : pm(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (z_()) t.flags |= 8192;
        else
          throw pu = Mf, xr;
    } else t.flags &= -16777217;
  }
  function Zd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Sm(e))
      if (z_()) t.flags |= 8192;
      else
        throw pu = Mf, xr;
  }
  function Kf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? p0() : 536870912, t.lanes |= e, sa |= e);
  }
  function hi(t, e) {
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
  function jt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags & 1206910976, n |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        l |= u.lanes | u.childLanes, n |= u.subtreeFlags, n |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function Gy(t, e, l) {
    var n = e.pendingProps;
    switch (Tr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return jt(e), null;
      case 1:
        return jt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), cn(fe), Vt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Iu(e) ? hn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Er())), jt(e), null;
      case 26:
        var u = e.type, i = e.memoizedState;
        return t === null ? (hn(e), i !== null ? (jt(e), Zd(e, i)) : (jt(e), hs(
          e,
          u,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (hn(e), jt(e), Zd(e, i)) : (jt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && hn(e), jt(e), hs(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (uu(e), l = Dl.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && hn(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return jt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Re.current, Iu(e) ? Eh(e) : (t = om(u, n, l), e.stateNode = t, hn(e));
        }
        return jt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (uu(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && hn(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return jt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Re.current, Iu(e))
            Eh(e);
          else {
            var o = Ei(
              Dl.current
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
            i[Se] = e, i[Ge] = n;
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
            t: switch (ze(i, u, n), u) {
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
            n && hn(e);
          }
        }
        return jt(e), e.subtreeFlags &= -33554433, hs(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && hn(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = Dl.current, Iu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = ve, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[Se] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || Q_(t.nodeValue, l)), t || Mn(e, !0);
          } else
            t = Ei(t).createTextNode(
              n
            ), t[Se] = e, e.stateNode = t;
        }
        return jt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Iu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[Se] = e;
            } else
              hu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            jt(e), t = !1;
          } else
            l = Er(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (nl(e), e) : (nl(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return jt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Iu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(f(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(f(317));
              u[Se] = e;
            } else
              hu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            jt(e), u = !1;
          } else
            u = Er(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (nl(e), e) : (nl(e), null);
        }
        return nl(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Kf(e, e.updateQueue), jt(e), null);
      case 4:
        return Vt(), t === null && Js(e.stateNode.containerInfo), e.flags |= 67108864, jt(e), null;
      case 10:
        return cn(e.type), jt(e), null;
      case 19:
        if (Yr(e), n = e.memoizedState, n === null) return jt(e), null;
        if (u = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (u) hi(n, !1);
          else {
            if (ee !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Nf(t), i !== null) {
                  for (e.flags |= 128, hi(n, !1), t = i.updateQueue, e.updateQueue = t, Kf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    gh(l, t), l = l.sibling;
                  return fi(
                    e,
                    Ee.current & 1 | 2
                  ), _t && an(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ie() > uc && (e.flags |= 128, u = !0, hi(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Nf(i), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, Kf(e, t), hi(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !_t)
                return jt(e), null;
            } else
              2 * Ie() - n.renderingStartTime > uc && l !== 536870912 && (e.flags |= 128, u = !0, hi(n, !1), e.lanes = 4194304);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ie(), t.sibling = null, i = Ee.current, i = u ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || _t ? fi(e, i) : (l = i, St(be, e), St(Ee, l), xe === null && (xe = e)), _t && an(e, n.treeForkCount), t;
        }
        return jt(e), null;
      case 22:
      case 23:
        return nl(e), wr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (jt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : jt(e), l = e.updateQueue, l !== null && Kf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && vt(yu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), cn(fe), jt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, jt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function Ly(t, e) {
    switch (Tr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return cn(fe), Vt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return uu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (nl(e), e.alternate === null)
            throw Error(f(340));
          hu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (nl(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          hu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Yr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Vt(), null;
      case 10:
        return cn(e.type), null;
      case 22:
      case 23:
        return nl(e), wr(), t !== null && vt(yu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return cn(fe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Kd(t, e) {
    switch (Tr(e), e.tag) {
      case 3:
        cn(fe), Vt();
        break;
      case 26:
      case 27:
      case 5:
        uu(e);
        break;
      case 4:
        Vt();
        break;
      case 31:
        e.memoizedState !== null && nl(e);
        break;
      case 13:
        nl(e);
        break;
      case 19:
        Yr(e);
        break;
      case 10:
        cn(e.type);
        break;
      case 22:
      case 23:
        nl(e), wr(), t !== null && vt(yu);
        break;
      case 24:
        cn(fe);
    }
  }
  function di(t, e) {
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
      Ut(e, e.return, m);
    }
  }
  function Bn(t, e, l) {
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
              var S = l, M = m;
              try {
                M();
              } catch (R) {
                Ut(
                  u,
                  S,
                  R
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (R) {
      Ut(e, e.return, R);
    }
  }
  function Jd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Bh(e, l);
      } catch (n) {
        Ut(t, t.return, n);
      }
    }
  }
  function Fd(t, e, l) {
    l.props = bu(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Ut(t, e, n);
    }
  }
  function Gl(t, e) {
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
            var u = t.stateNode, i = ln(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== i) && (u.ref = em(i)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new cl(t);
              p(
                t.child,
                !1,
                Cg,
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
      Ut(t, e, m);
    }
  }
  function Oe(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          Ut(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ut(t, e, u);
        }
      else l.current = null;
  }
  function Jf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        fm(
          t.stateNode,
          e[l]
        );
  }
  function kd(t) {
    for (var e = t.return; e !== null && (_s(e) && fm(t.stateNode, e.stateNode), !ds(e)); )
      e = e.return;
  }
  function _i(t) {
    for (var e = t.return; e !== null && (_s(e) && Ng(t.stateNode, e.stateNode), !ds(e)); )
      e = e.return;
  }
  function ds(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function _s(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function ms(t) {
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
      Ut(t, t.return, u);
    }
  }
  function vs(t, e, l) {
    try {
      var n = t.stateNode;
      hg(n, t.type, l, e), n[Ge] = e;
    } catch (u) {
      Ut(t, t.return, u);
    }
  }
  function Wd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Vn(t.type) || t.tag === 4;
  }
  function ys(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Wd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Vn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function gs(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Bl)), Jf(t, n), Dt = !0;
    else if (u !== 4 && (u === 27 && (Jf(t, n), n = null, Vn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (gs(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        gs(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Ff(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Jf(t, n), Dt = !0;
    else if (u !== 4 && (u === 27 && (Jf(t, n), n = null, Vn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Ff(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Ff(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function $d(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      ze(e, n, l), e[Se] = t, e[Ge] = l;
    } catch (i) {
      Ut(t, t.return, i);
    }
  }
  var kf = !1, ul = null;
  function Id(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (kf = !0);
  }
  var Ll = null;
  function Pd() {
    var t = Ll;
    return Ll = null, t;
  }
  var Xe = 0;
  function ia(t, e, l, n, u) {
    return Xe = 0, t_(
      t.child,
      e,
      l,
      n,
      u
    );
  }
  function t_(t, e, l, n, u) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var m = eo(o);
          n.push(m), m.view && (i = !0);
        } else
          i || eo(o).view && (i = !0);
        kf = !0, P_(
          o,
          Xe === 0 ? e : e + "_" + Xe,
          l
        ), Xe++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || t_(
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
  function Xl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? tm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Xl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Wf(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Wf(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(f(544));
          var l = e.name;
          e = nn(e.default, e.share), e !== "none" && (ia(
            t,
            l,
            e,
            null,
            !1
          ) || Xl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function ps(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, u = ln(n, l), i = nn(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? ia(t, u, i, null, !1) ? (Wf(t), l.paired || e || _a(t, n.onEnter)) : Xl(t.child, !1) : Wf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ps(t, e), t = t.sibling;
    else Wf(t);
  }
  function Ss(t) {
    if (ul !== null && ul.size !== 0) {
      var e = ul;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var u = e.get(n);
                if (u !== void 0) {
                  var i = nn(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (ia(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, u.paired = i, i.paired = u, _a(t, l.onShare)) : Xl(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            Ss(t);
          }
          t = t.sibling;
        }
    }
  }
  function Ts(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = ln(e, t.stateNode), n = ul !== null ? ul.get(l) : void 0, u = nn(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && (ia(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, ul.delete(l), _a(t, e.onShare)) : _a(t, e.onExit) : Xl(t.child, !1)), ul !== null && Ss(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ts(t), t = t.sibling;
    else
      ul !== null && Ss(t);
  }
  function e_(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = ln(e, t.stateNode);
        e = nn(e.default, e.update), t.flags &= -5, e !== "none" && ia(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && e_(t);
      t = t.sibling;
    }
  }
  function bs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Xl(t.child, !1));
          }
          bs(t);
        }
        t = t.sibling;
      }
  }
  function $f(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Xl(t.child, !1), bs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        $f(t), t = t.sibling;
    else bs(t);
  }
  function l_(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Xl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && l_(t), t = t.sibling;
  }
  function Es(t, e, l, n, u, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var S = e.stateNode;
        if (i !== null && Xe < i.length) {
          var M = i[Xe], R = eo(S);
          (M.view || R.view) && (m = !0);
          var w;
          if (w = (t.flags & 4) === 0)
            if (R.clip) w = !0;
            else {
              w = M.rect;
              var z = R.rect;
              w = w.y !== z.y || w.x !== z.x || w.height !== z.height || w.width !== z.width;
            }
          w && (t.flags |= 4), R.abs ? R = !M.abs : (M = M.rect, R = R.rect, R = M.height !== R.height || M.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && P_(
          S,
          Xe === 0 ? l : l + "_" + Xe,
          u
        ), m && (t.flags & 4) !== 0 || (Ll === null && (Ll = []), Ll.push(
          S,
          Xe === 0 ? n : n + "_" + Xe,
          e.memoizedProps
        )), Xe++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : Es(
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
  function n_(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = ln(l, n), i = nn(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var m = t.child;
        Xe = 0, u = Es(
          n,
          m,
          u,
          u,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && u && _a(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && n_(t);
      t = t.sibling;
    }
  }
  var ye = !1, Ct = !1, jl = !1, Os = !1, u_ = typeof WeakSet == "function" ? WeakSet : Set, ge = null, Vl = !1, mi = !1, If = !1, zs = !1;
  function Xy(t, e, l) {
    if (t = t.containerInfo, Ws = Oa, t = ch(t), or(t)) {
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
            var m = 0, S = -1, M = -1, R = 0, w = 0, z = t, C = null;
            e: for (; ; ) {
              for (var K; z !== n || i !== 0 && z.nodeType !== 3 || (S = m + i), z !== o || u !== 0 && z.nodeType !== 3 || (M = m + u), z.nodeType === 3 && (m += z.nodeValue.length), (K = z.firstChild) !== null; )
                C = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (C === n && ++R === i && (S = m), C === o && ++w === u && (M = m), (K = z.nextSibling) !== null) break;
                z = C, C = z.parentNode;
              }
              z = K;
            }
            n = S === -1 || M === -1 ? null : { start: S, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for ($s = { focusedElem: t, selectionRange: n }, Oa = !1, l = (l & 335544064) === l, ge = e, e = l ? 9270 : 1024; ge !== null; ) {
      if (t = ge, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && Ts(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Id(t), Pf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && Ts(n), Pf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && Id(t), Pf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ge = n) : (l && e_(t), Pf(l));
      }
    }
    ul = null;
  }
  function Pf(t) {
    for (; ge !== null; ) {
      var e = ge, l = t, n = e.alternate, u = e.flags;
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
              var o = bu(
                e.type,
                u
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                n
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (m) {
              Ut(e, e.return, m);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              uo(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  uo(n);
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
          l && n !== null && (l = ln(
            n.memoizedProps,
            n.stateNode
          ), u = e.memoizedProps, u = nn(u.default, u.update), u !== "none" && ia(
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
        n.return = e.return, ge = n;
        break;
      }
      ge = e.return;
    }
  }
  function a_(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Ql(t, l), n & 4 && di(5, l);
        break;
      case 1:
        if (Ql(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Ut(l, l.return, o);
            }
          else {
            var u = bu(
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
              Ut(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && Jd(l), n & 512 && Gl(l, l.return);
        break;
      case 3:
        if (Ql(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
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
            Bh(t, e);
          } catch (o) {
            Ut(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && $d(l);
      case 26:
      case 5:
        Ql(t, l), e === null && n & 4 && ms(l), n & 512 && Gl(l, l.return);
        break;
      case 12:
        Ql(t, l);
        break;
      case 31:
        Ql(t, l), n & 4 && r_(t, l);
        break;
      case 13:
        Ql(t, l), n & 4 && s_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Py.bind(
          null,
          l
        ), Hg(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ye, !n) {
          var i = e !== null && e.memoizedState !== null || Ct;
          e = ye, u = Ct, ye = n, (Ct = i) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), Rl(
            t,
            l,
            n
          )) : Ql(t, l), ye = e, Ct = u;
        }
        break;
      case 30:
        Ql(t, l), n & 512 && Gl(l, l.return);
        break;
      case 7:
        n & 512 && Gl(l, l.return);
      default:
        Ql(t, l);
    }
  }
  function As(t, e) {
    for (t = t.child; t !== null; )
      i_(t, e), t = t.sibling;
  }
  function i_(t, e) {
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
        } catch (S) {
          Ut(t, t.return, S);
        }
        Ms(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Dt = !0;
        } catch (S) {
          Ut(t, t.return, S);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? I_(m, !0) : I_(t.stateNode, !1);
        } catch (S) {
          Ut(t, t.return, S);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && As(t, e);
        break;
      default:
        As(t, e);
    }
  }
  function Ms(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              i_(l, n);
              break t;
            case 22:
              l.memoizedState === null && Ms(l, n);
              break t;
            default:
              Ms(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function f_(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, f_(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && nf(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Kt = null, je = !1;
  function Cl(t, e, l) {
    for (l = l.child; l !== null; )
      c_(t, e, l), l = l.sibling;
  }
  function c_(t, e, l) {
    if (Pe && typeof Pe.onCommitFiberUnmount == "function")
      try {
        Pe.onCommitFiberUnmount(qa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ct || Oe(l, e), Cl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ct && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ct || Oe(l, e), _i(l);
        var n = Kt, u = je;
        Vn(l.type) && (Kt = l.stateNode, je = !1), Cl(
          t,
          e,
          l
        ), hm(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Kt = n, je = u;
        break;
      case 5:
        Ct || Oe(l, e), _i(l);
      case 6:
        if (l.tag === 6 && _i(l), n = Kt, u = je, Kt = null, Cl(
          t,
          e,
          l
        ), Kt = n, je = u, Kt !== null)
          if (je)
            try {
              (Kt.nodeType === 9 ? Kt.body : Kt.nodeName === "HTML" ? Kt.ownerDocument.body : Kt).removeChild(l.stateNode), Dt = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
          else
            try {
              Kt.removeChild(l.stateNode), Dt = !0;
            } catch (i) {
              Ut(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Kt !== null && (je ? (t = Kt, $_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), za(t)) : $_(Kt, l.stateNode));
        break;
      case 4:
        n = Kt, u = je, Kt = l.stateNode.containerInfo, je = !0, Cl(
          t,
          e,
          l
        ), Kt = n, je = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bn(2, l, e), Ct || Bn(4, l, e), Cl(
          t,
          e,
          l
        );
        break;
      case 1:
        Ct || (Oe(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Fd(
          l,
          e,
          n
        )), Cl(
          t,
          e,
          l
        );
        break;
      case 21:
        Cl(
          t,
          e,
          l
        );
        break;
      case 22:
        Ct = (n = Ct) || l.memoizedState !== null, Cl(
          t,
          e,
          l
        ), Ct = n;
        break;
      case 30:
        Oe(l, e), Cl(
          t,
          e,
          l
        );
        break;
      case 7:
        Ct || Oe(l, e), Cl(
          t,
          e,
          l
        );
        break;
      default:
        Cl(
          t,
          e,
          l
        );
    }
  }
  function r_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        za(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
    }
  }
  function s_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        za(t);
      } catch (l) {
        Ut(e, e.return, l);
      }
  }
  function jy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new u_()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new u_()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function tc(t, e) {
    var l = jy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = tg.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function we(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var i = n[u], o = t, m = e, S = m;
        t: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (Vn(S.type)) {
                Kt = S.stateNode, je = !1;
                break t;
              }
              break;
            case 5:
              Kt = S.stateNode, je = !1;
              break t;
            case 3:
            case 4:
              Kt = S.stateNode.containerInfo, je = !0;
              break t;
          }
          S = S.return;
        }
        if (Kt === null) throw Error(f(160));
        c_(o, m, i), Kt = null, je = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        o_(e, t, l), e = e.sibling;
  }
  var Nl = null;
  function o_(t, e, l) {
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
        we(e, t, l), Be(t), u & 4 && (Bn(3, t, t.return), di(3, t), Bn(5, t, t.return));
        break;
      case 1:
        we(e, t, l), Be(t), u & 512 && (Ct || n === null || Oe(n, n.return)), u & 64 && ye && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Nl, we(e, t, l), Be(t), u & 512 && (Ct || n === null || Oe(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (ye)
                  t.stateNode = F_(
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
                        n = u.getElementsByTagName("title")[0], (!n || n[Xa] || n[Se] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = u.createElement(e), u.head.insertBefore(
                          n,
                          u.querySelector("head > title")
                        )), ze(n, e, l), n[Se] = t, me(n), e = n;
                        break t;
                      case "link":
                        if (i = gm(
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
                        n = u.createElement(e), ze(n, e, l), u.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = gm(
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
                        n = u.createElement(e), ze(n, e, l), u.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[Se] = t, me(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ye || oo(i, t.type, t.stateNode);
            else
              t.stateNode = ym(
                i,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Ct || e.parentNode.removeChild(e)) : u.count--, l === null ? ye || oo(i, t.type, t.stateNode) : ym(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && vs(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        we(e, t, l), Be(t), u & 512 && (Ct || n === null || Oe(n, n.return)), n !== null && u & 4 && vs(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = jl, jl = !1, we(e, t, l), jl = i, Be(t), u & 512 && (Ct || n === null || Oe(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            ju(e, ""), Dt = !0;
          } catch (R) {
            Ut(t, t.return, R);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, vs(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), u & 1024 && (Os = !0);
        break;
      case 6:
        if (we(e, t, l), Be(t), u & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Dt = !0;
          } catch (R) {
            Ut(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Dt = !1, mc = null, i = Nl, Nl = Oi(e.containerInfo), we(e, t, l), Nl = i, Be(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            za(e.containerInfo);
          } catch (R) {
            Ut(t, t.return, R);
          }
        Os && (Os = !1, h_(t)), Dt = !1;
        break;
      case 4:
        u = jl, jl = ye, n = R0(), i = Nl, Nl = Oi(
          t.stateNode.containerInfo
        ), we(e, t, l), Be(t), Nl = i, Dt && mi && (If = !0), Dt = n, jl = u;
        break;
      case 12:
        we(e, t, l), Be(t);
        break;
      case 31:
        we(e, t, l), Be(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 13:
        we(e, t, l), Be(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (nc = Ie()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = ye, S = Ct, M = jl;
        ye = m || i, jl = M || i, Ct = S || o, we(e, t, l), Ct = S, jl = M, ye = m, Be(t), u & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || ye || Ct || (e = o || Ct, l = ye, n = Ct, ye = i || ye, Ct = e, Yn(t, 2), ye = l, Ct = n), !i && jl || As(t, i)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, tc(t, l))));
        break;
      case 19:
        we(e, t, l), Be(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, tc(t, e)));
        break;
      case 30:
        u & 512 && (Ct || n === null || Oe(n, n.return)), u = R0(), i = mi, o = (l & 335544064) === l, m = t.memoizedProps, mi = o && nn(
          m.default,
          m.update
        ) !== "none", we(e, t, l), Be(t), o && n !== null && Dt && (t.flags |= 4), mi = i, Dt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Ct || n === null || Oe(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        we(e, t, l), Be(t);
    }
  }
  function Be(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, n = t.return; n !== null; ) {
          if (Wd(n)) {
            l = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var u = t.return; u !== null; ) {
          if (_s(u)) {
            var i = u.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (ds(u)) break;
          u = u.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var m = l.stateNode, S = ys(t);
            Ff(
              t,
              S,
              m,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (ju(M, ""), l.flags &= -33);
            var R = ys(t);
            Ff(
              t,
              R,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var w = l.stateNode.containerInfo, z = ys(t);
            gs(
              t,
              z,
              w,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (C) {
        Ut(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function h_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        h_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, Oa = !0, e.reset(), Oa = !1), t = t.sibling;
      }
  }
  function fa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        d_(e, t), e = e.sibling;
    else n_(e);
  }
  function d_(t, e) {
    var l = t.alternate;
    if (l === null) ps(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (zs = Vl = !1, Pd(), fa(e, t), !Vl && !If) {
            if (t = Ll, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var u = t[n + 1];
                tm(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), zs = !0;
          }
          Ll = null;
          break;
        case 5:
          fa(e, t);
          break;
        case 4:
          n = Vl, Vl = !1, fa(e, t), Vl && (If = !0), Vl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? ps(t, !1) : fa(e, t));
          break;
        case 30:
          n = Vl, u = Pd(), Vl = !1, fa(e, t), Vl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = ln(i, o), o = ln(l.memoizedProps, o);
          var m = nn(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Xe = 0, e = Es(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), Xe !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (_a(
            t,
            t.memoizedProps.onUpdate
          ), Ll = u) : u !== null && (u.push.apply(u, Ll), Ll = u), Vl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          fa(e, t);
      }
  }
  function Ql(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        a_(t, e.alternate, e), e = e.sibling;
  }
  function Yn(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, n = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Bn(4, l, l.return), Yn(
            l,
            n
          );
          break;
        case 1:
          Oe(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && Fd(
            l,
            l.return,
            u
          ), Yn(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && hm(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Oe(l, l.return), l.tag !== 5 && l.tag !== 27 || _i(l), Yn(
            l,
            n
          );
          break;
        case 6:
          _i(l);
          break;
        case 26:
          Oe(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Ct || u.parentNode.removeChild(u), Yn(
            l,
            n
          );
          break;
        case 22:
          l.memoizedState === null && Yn(
            l,
            n
          );
          break;
        case 30:
          Oe(l, l.return), Yn(
            l,
            n
          );
          break;
        case 7:
          Oe(l, l.return);
        default:
          Yn(
            l,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Rl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Rl(
            u,
            i,
            l
          ), di(4, i);
          break;
        case 1:
          if (Rl(
            u,
            i,
            l
          ), n = i, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (R) {
              Ut(n, n.return, R);
            }
          if (n = i, u = n.updateQueue, u !== null) {
            var S = n.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  wh(M[u], S);
            } catch (R) {
              Ut(n, n.return, R);
            }
          }
          m && o & 64 && Jd(i), Gl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && $d(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || kd(i), Rl(
            u,
            i,
            l
          ), m && n === null && o & 4 && ms(i), Gl(i, i.return);
          break;
        case 6:
          kd(i);
          break;
        case 26:
          S = i.stateNode, i.memoizedState !== null || S === null || ye || oo(
            Oi(S.ownerDocument),
            i.type,
            S
          ), Rl(
            u,
            i,
            l
          ), m && n === null && o & 4 && ms(i), Gl(i, i.return);
          break;
        case 12:
          Rl(
            u,
            i,
            l
          );
          break;
        case 31:
          Rl(
            u,
            i,
            l
          ), m && o & 4 && r_(u, i);
          break;
        case 13:
          Rl(
            u,
            i,
            l
          ), m && o & 4 && s_(u, i);
          break;
        case 22:
          i.memoizedState === null && Rl(
            u,
            i,
            l
          ), Gl(i, i.return);
          break;
        case 30:
          Rl(
            u,
            i,
            l
          ), Gl(i, i.return);
          break;
        case 7:
          Gl(i, i.return);
        default:
          Rl(
            u,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Ds(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && ti(l));
  }
  function xs(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && ti(t));
  }
  function bl(t, e, l, n) {
    var u = (l & 335544064) === l;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        __(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else u && l_(e);
  }
  function __(t, e, l, n) {
    var u = (l & 335544064) === l;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && $f(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        bl(
          t,
          e,
          l,
          n
        ), i & 2048 && di(9, e);
        break;
      case 1:
        bl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        bl(
          t,
          e,
          l,
          n
        ), u && zs && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && ti(i)));
        break;
      case 12:
        if (i & 2048) {
          bl(
            t,
            e,
            l,
            n
          ), i = e.stateNode;
          try {
            var o = e.memoizedProps, m = o.id, S = o.onPostCommit;
            typeof S == "function" && S(
              m,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (M) {
            Ut(e, e.return, M);
          }
        } else
          bl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        bl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        bl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (u && m !== null && m.memoizedState === null && $f(m), o._visibility & 2 ? bl(
          t,
          e,
          l,
          n
        ) : vi(
          t,
          e
        )) : (u && m !== null && m.memoizedState !== null && $f(e), o._visibility & 2 ? bl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, ca(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Ds(m, e);
        break;
      case 24:
        bl(
          t,
          e,
          l,
          n
        ), i & 2048 && xs(e.alternate, e);
        break;
      case 30:
        u && (i = e.alternate, i !== null && (Xl(i.child, !0), Xl(e.child, !0))), bl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        bl(
          t,
          e,
          l,
          n
        );
    }
  }
  function ca(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, S = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            i,
            o,
            m,
            S,
            u
          ), di(8, o);
          break;
        case 23:
          break;
        case 22:
          var R = o.stateNode;
          o.memoizedState !== null ? R._visibility & 2 ? ca(
            i,
            o,
            m,
            S,
            u
          ) : vi(
            i,
            o
          ) : (R._visibility |= 2, ca(
            i,
            o,
            m,
            S,
            u
          )), u && M & 2048 && Ds(
            o.alternate,
            o
          );
          break;
        case 24:
          ca(
            i,
            o,
            m,
            S,
            u
          ), u && M & 2048 && xs(o.alternate, o);
          break;
        default:
          ca(
            i,
            o,
            m,
            S,
            u
          );
      }
      e = e.sibling;
    }
  }
  function vi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            vi(l, n), u & 2048 && Ds(
              n.alternate,
              n
            );
            break;
          case 24:
            vi(l, n), u & 2048 && xs(n.alternate, n);
            break;
          default:
            vi(l, n);
        }
        e = e.sibling;
      }
  }
  var Eu = 8192;
  function Ou(t, e, l) {
    if (t.subtreeFlags & Eu)
      for (t = t.child; t !== null; )
        m_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function m_(t, e, l) {
    switch (t.tag) {
      case 26:
        Ou(
          t,
          e,
          l
        ), t.flags & Eu && (t.memoizedState !== null ? Fg(
          l,
          Nl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && bm(l, t)));
        break;
      case 5:
        Ou(
          t,
          e,
          l
        ), t.flags & Eu && (t = t.stateNode, (e & 335544128) === e && bm(l, t));
        break;
      case 3:
      case 4:
        var n = Nl;
        Nl = Oi(t.stateNode.containerInfo), Ou(
          t,
          e,
          l
        ), Nl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Eu, Eu = 16777216, Ou(
          t,
          e,
          l
        ), Eu = n) : Ou(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & Eu) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var u = t.stateNode;
          u.paired = null, ul === null && (ul = /* @__PURE__ */ new Map()), ul.set(n, u);
        }
        Ou(
          t,
          e,
          l
        );
        break;
      default:
        Ou(
          t,
          e,
          l
        );
    }
  }
  function v_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function yi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ge = n, g_(
            n,
            t
          );
        }
      v_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        y_(t), t = t.sibling;
  }
  function y_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        yi(t), t.flags & 2048 && Bn(9, t, t.return);
        break;
      case 3:
        yi(t);
        break;
      case 12:
        yi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ec(t)) : yi(t);
        break;
      default:
        yi(t);
    }
  }
  function ec(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ge = n, g_(
            n,
            t
          );
        }
      v_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Bn(8, e, e.return), ec(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, ec(e));
          break;
        default:
          ec(e);
      }
      t = t.sibling;
    }
  }
  function g_(t, e) {
    for (; ge !== null; ) {
      var l = ge;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Bn(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var n = l.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          ti(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ge = n;
      else
        t: for (l = t; ge !== null; ) {
          n = ge;
          var u = n.sibling, i = n.return;
          if (f_(n), n === l) {
            ge = null;
            break t;
          }
          if (u !== null) {
            u.return = i, ge = u;
            break t;
          }
          ge = i;
        }
    }
  }
  var Vy = {
    getCacheForType: function(t) {
      var e = Te(fe), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return Te(fe).controller.signal;
    }
  }, Qy = typeof WeakMap == "function" ? WeakMap : Map, xt = 0, qt = null, yt = null, Tt = 0, Rt = 0, al = null, qn = !1, ra = !1, Cs = !1, dn = 0, ee = 0, Gn = 0, zu = 0, lc = 0, il = 0, sa = 0, gi = null, Ve = null, Ns = !1, nc = 0, p_ = 0, uc = 1 / 0, ac = null, Ln = null, Ft = 0, Ul = null, Au = null, Zl = 0, Rs = 0, Us = null, S_ = null, oa = null, ha = null, da = null, pi = 0, ic = null;
  function fl() {
    return (xt & 2) !== 0 && Tt !== 0 ? Tt & -Tt : P.T !== null ? Vs() : E0();
  }
  function T_() {
    if (il === 0)
      if ((Tt & 536870912) === 0 || _t) {
        var t = Pi;
        Pi <<= 1, (Pi & 3932160) === 0 && (Pi = 262144), il = t;
      } else il = 536870912;
    return t = be.current, t !== null && (t.flags |= 32), il;
  }
  function _a(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = em(
        ln(t.memoizedProps, l)
      )), ha === null && (ha = []), ha.push(e.bind(null, n));
    }
  }
  function Qe(t, e, l) {
    (t === qt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (ma(t, 0), Xn(
      t,
      Tt,
      il,
      !1
    )), La(t, l), ((xt & 2) === 0 || t !== qt) && (t === qt && ((xt & 2) === 0 && (zu |= l), ee === 4 && Xn(
      t,
      Tt,
      il,
      !1
    )), Kl(t));
  }
  function b_(t, e, l) {
    if ((xt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Ga(t, e), u = n ? Jy(t, e) : ws(t, e, !0), i = n;
    do {
      if (u === 0) {
        ra && !n && Xn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Zy(l)) {
          u = ws(t, e, !1), i = !1;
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
              u = gi;
              var S = m.current.memoizedState.isDehydrated;
              if (S && (ma(m, o).flags |= 256), o = ws(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Cs && !S) {
                  m.errorRecoveryDisabledLanes |= i, zu |= i, u = 4;
                  break t;
                }
                i = Ve, Ve = u, i !== null && (Ve === null ? Ve = i : Ve.push.apply(
                  Ve,
                  i
                ));
              }
              u = o;
            }
            if (i = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ma(t, 0), Xn(t, e, 0, !0);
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
              Xn(
                n,
                e,
                il,
                !qn
              );
              break t;
            case 2:
              Ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(f(329));
          }
          if ((e & 62914560) === e && (u = nc + 300 - Ie(), 10 < u)) {
            if (Xn(
              n,
              e,
              il,
              !qn
            ), ef(n, 0, !0) !== 0) break t;
            Zl = e, n.timeoutHandle = to(
              E_.bind(
                null,
                n,
                l,
                Ve,
                ac,
                Ns,
                e,
                il,
                zu,
                sa,
                qn,
                i,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          E_(
            n,
            l,
            Ve,
            ac,
            Ns,
            e,
            il,
            zu,
            sa,
            qn,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Kl(t);
  }
  function E_(t, e, l, n, u, i, o, m, S, M, R, w, z, C) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, $ = (i & 335544064) === i;
    if (w = null, ($ || K & 8192 || (K & 16785408) === 16785408) && (w = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Bl
    }, ul = null, m_(
      e,
      i,
      w
    ), $ && (K = w, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (K.count++, K.waitingForViewTransition = !0, K = Mi.bind(K), $.finished.then(K, K))), K = (i & 62914560) === i ? nc - Ie() : (i & 4194048) === i ? p_ - Ie() : 0, K = kg(
      w,
      K
    ), K !== null)) {
      Zl = i, t.cancelPendingCommit = K(
        N_.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          u,
          o,
          m,
          S,
          M,
          R,
          w,
          null,
          z,
          C
        )
      ), Xn(t, i, o, !M);
      return;
    }
    N_(
      t,
      e,
      i,
      l,
      n,
      u,
      o,
      m,
      S,
      M,
      R,
      w
    );
  }
  function Zy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var u = l[n], i = u.getSnapshot;
          u = u.value;
          try {
            if (!ll(i(), u)) return !1;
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
  function Xn(t, e, l, n) {
    e = g0(t, e), e &= ~lc, e &= ~zu, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var i = 31 - tl(u), o = 1 << i;
      n[i] = -1, u &= ~o;
    }
    l !== 0 && S0(t, l, e);
  }
  function fc() {
    return (xt & 6) === 0 ? (Si(0), !1) : !0;
  }
  function Hs() {
    if (yt !== null) {
      if (Rt === 0)
        var t = yt.return;
      else
        t = yt, fn = du = null, jr(t), ea = null, ni = 0, t = yt;
      for (; t !== null; )
        Kd(t.alternate, t), t = t.return;
      yt = null;
    }
  }
  function ma(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, mg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Zl = 0, Hs(), qt = t, yt = l = un(t.current, null), Tt = e, Rt = 0, al = null, qn = !1, ra = Ga(t, e), Cs = !1, sa = il = lc = zu = Gn = ee = 0, Ve = gi = null, Ns = !1, dn = g0(t, e), mf(), l;
  }
  function O_(t, e) {
    rt = null, P.H = Lf, e === ta || e === Af ? (e = Nh(), Rt = 3) : e === xr ? (e = Nh(), Rt = 4) : Rt = e === ns ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, al = e, yt === null && (ee = 1, Xf(
      t,
      gl(e, t.current)
    ));
  }
  function z_() {
    var t = be.current;
    return t === null ? !0 : (Tt & 4194048) === Tt ? xe === null : (Tt & 62914560) === Tt || (Tt & 536870912) !== 0 ? t === xe : !1;
  }
  function A_() {
    var t = P.H;
    return P.H = Lf, t === null ? Lf : t;
  }
  function M_() {
    var t = P.A;
    return P.A = Vy, t;
  }
  function cc() {
    ee = 4, qn || (Tt & 4194048) !== Tt && be.current !== null || (ra = !0), (Gn & 134217727) === 0 && (zu & 134217727) === 0 || qt === null || Xn(
      qt,
      Tt,
      il,
      !1
    );
  }
  function ws(t, e, l) {
    var n = xt;
    xt |= 2;
    var u = A_(), i = M_();
    (qt !== t || Tt !== e) && (ac = null, ma(t, e)), e = !1;
    var o = ee;
    t: do
      try {
        if (Rt !== 0 && yt !== null) {
          var m = yt, S = al;
          switch (Rt) {
            case 8:
              Hs(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              be.current === null && (e = !0);
              var M = Rt;
              if (Rt = 0, al = null, va(t, m, S, M), l && ra) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Rt, Rt = 0, al = null, va(t, m, S, M);
          }
        }
        Ky(), o = ee;
        break;
      } catch (R) {
        O_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, fn = du = null, xt = n, P.H = u, P.A = i, yt === null && (qt = null, Tt = 0, mf()), o;
  }
  function Ky() {
    for (; yt !== null; ) D_(yt);
  }
  function Jy(t, e) {
    var l = xt;
    xt |= 2;
    var n = A_(), u = M_();
    qt !== t || Tt !== e ? (ac = null, uc = Ie() + 500, ma(t, e)) : ra = Ga(
      t,
      e
    );
    t: do
      try {
        if (Rt !== 0 && yt !== null) {
          e = yt;
          var i = al;
          e: switch (Rt) {
            case 1:
              Rt = 0, al = null, va(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (xh(i)) {
                Rt = 0, al = null, x_(e);
                break;
              }
              e = function() {
                Rt !== 2 && Rt !== 9 || qt !== t || (Rt = 7), Kl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Rt = 7;
              break t;
            case 4:
              Rt = 5;
              break t;
            case 7:
              xh(i) ? (Rt = 0, al = null, x_(e)) : (Rt = 0, al = null, va(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (yt.tag) {
                case 26:
                  o = yt.memoizedState;
                case 5:
                case 27:
                  var m = yt;
                  if (o ? Sm(o) : m.stateNode.complete) {
                    Rt = 0, al = null;
                    var S = m.sibling;
                    if (S !== null) yt = S;
                    else {
                      var M = m.return;
                      M !== null ? (yt = M, rc(M)) : yt = null;
                    }
                    break e;
                  }
              }
              Rt = 0, al = null, va(t, e, i, 5);
              break;
            case 6:
              Rt = 0, al = null, va(t, e, i, 6);
              break;
            case 8:
              Hs(), ee = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        Fy();
        break;
      } catch (R) {
        O_(t, R);
      }
    while (!0);
    return fn = du = null, P.H = n, P.A = u, xt = l, yt !== null ? 0 : (qt = null, Tt = 0, mf(), ee);
  }
  function Fy() {
    for (; yt !== null && !o1(); )
      D_(yt);
  }
  function D_(t) {
    var e = Qd(t.alternate, t, dn);
    t.memoizedProps = t.pendingProps, e === null ? rc(t) : yt = e;
  }
  function x_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Yd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          Tt
        );
        break;
      case 11:
        e = Yd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          Tt
        );
        break;
      case 5:
        jr(e);
        var n = e;
        n === ve && (_t ? (Tf(n), n.tag === 5 && n.stateNode != null && (Xt = n.stateNode)) : (Tf(n), _t = !0));
      default:
        Kd(l, e), e = yt = gh(e, dn), e = Qd(l, e, dn);
    }
    t.memoizedProps = t.pendingProps, e === null ? rc(t) : yt = e;
  }
  function va(t, e, l, n) {
    fn = du = null, jr(e), ea = null, ni = 0;
    var u = e.return;
    try {
      if (wy(
        t,
        u,
        e,
        l,
        Tt
      )) {
        ee = 1, Xf(
          t,
          gl(l, t.current)
        ), yt = null;
        return;
      }
    } catch (i) {
      if (u !== null) throw yt = u, i;
      ee = 1, Xf(
        t,
        gl(l, t.current)
      ), yt = null;
      return;
    }
    e.flags & 32768 ? (_t || n === 1 ? t = !0 : ra || (Tt & 536870912) !== 0 ? t = !1 : (qn = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = be.current, n !== null && n.tag === 13 && (n.flags |= 16384))), C_(e, t)) : rc(e);
  }
  function rc(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        C_(
          e,
          qn
        );
        return;
      }
      t = e.return;
      var l = Gy(
        e.alternate,
        e,
        dn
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
    ee === 0 && (ee = 5);
  }
  function C_(t, e) {
    do {
      var l = Ly(t.alternate, t);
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
    ee = 6, yt = null;
  }
  function N_(t, e, l, n, u, i, o, m, S, M, R, w) {
    t.cancelPendingCommit = null;
    do
      sc();
    while (Ft !== 0);
    if ((xt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === qt && (yt = qt = null, Tt = 0), Au = e, Ul = t, Zl = l, Us = u, S_ = n, ky(
        t,
        e,
        l,
        o,
        m,
        S,
        w
      );
    }
  }
  function ky(t, e, l, n, u, i, o) {
    var m = e.lanes | e.childLanes;
    if (Rs = m, m |= vr, T1(
      t,
      l,
      m,
      n,
      u,
      i
    ), ha = null, (l & 335544064) === l ? (da = Ey(t), n = 10262) : (da = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, eg($i, function() {
      return Gs(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), kf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, u = at.p, at.p = 2, i = xt, xt |= 4;
      try {
        Xy(t, e, l);
      } finally {
        xt = i, at.p = u, P.T = n;
      }
    }
    Ft = 1, kf ? oa = Tg(
      o,
      t.containerInfo,
      da,
      Bs,
      Ys,
      $y,
      qs,
      Gs,
      Wy
    ) : (Bs(), Ys(), qs());
  }
  function Wy(t) {
    if (Ft !== 0) {
      var e = Ul.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function $y() {
    Ft === 3 && (Ft = 0, d_(Au, Ul), Ft = 4);
  }
  function Bs() {
    if (Ft === 1) {
      Ft = 0;
      var t = Ul, e = Au, l = Zl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var u = at.p;
        at.p = 2;
        var i = xt;
        xt |= 4;
        try {
          mi = If = !1, o_(e, t, l), l = $s;
          var o = ch(t.containerInfo), m = l.focusedElem, S = l.selectionRange;
          if (o !== m && m && m.ownerDocument && fh(
            m.ownerDocument.documentElement,
            m
          )) {
            if (S !== null && or(m)) {
              var M = S.start, R = S.end;
              if (R === void 0 && (R = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  R,
                  m.value.length
                );
              else {
                var w = m.ownerDocument || document, z = w && w.defaultView || window;
                if (z.getSelection) {
                  var C = z.getSelection(), K = m.textContent.length, $ = Math.min(S.start, K), st = S.end === void 0 ? $ : Math.min(S.end, K);
                  !C.extend && $ > st && (o = st, st = $, $ = o);
                  var A = ih(
                    m,
                    $
                  ), E = ih(
                    m,
                    st
                  );
                  if (A && E && (C.rangeCount !== 1 || C.anchorNode !== A.node || C.anchorOffset !== A.offset || C.focusNode !== E.node || C.focusOffset !== E.offset)) {
                    var x = w.createRange();
                    x.setStart(A.node, A.offset), C.removeAllRanges(), $ > st ? (C.addRange(x), C.extend(E.node, E.offset)) : (x.setEnd(E.node, E.offset), C.addRange(x));
                  }
                }
              }
            }
            for (w = [], C = m; C = C.parentNode; )
              C.nodeType === 1 && w.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < w.length; m++) {
              var H = w[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          Oa = !!Ws, $s = Ws = null;
        } finally {
          xt = i, at.p = u, P.T = n;
        }
      }
      t.current = e, Ft = 2;
    }
  }
  function Ys() {
    if (Ft === 2) {
      Ft = 0;
      var t = Ul, e = Au, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = at.p;
        at.p = 2;
        var u = xt;
        xt |= 4;
        try {
          a_(t, e.alternate, e);
        } finally {
          xt = u, at.p = n, P.T = l;
        }
      }
      Ft = 3;
    }
  }
  function qs() {
    if (Ft === 4 || Ft === 3) {
      Ft = 0;
      var t = oa;
      oa = null, h1();
      var e = Ul, l = Au, n = Zl, u = S_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ft = 5 : (Ft = 0, Au = Ul = null, R_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Ln = null), Jc(n), l = l.stateNode, Pe && typeof Pe.onCommitFiberRoot == "function")
        try {
          Pe.onCommitFiberRoot(
            qa,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = P.T, i = at.p, at.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < u.length; m++) {
            var S = u[m];
            o(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          P.T = l, at.p = i;
        }
      }
      if (u = ha, o = da, da = null, u !== null && (ha = null, o === null && (o = []), t !== null))
        for (S = 0; S < u.length; S++)
          l = (0, u[S])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Zl & 3) !== 0 && sc(), Kl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === ic ? pi++ : (pi = 0, ic = e) : (pi = 0, ic = null), Si(0);
    }
  }
  function R_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, ti(e)));
  }
  function sc() {
    return oa !== null && (oa.skipTransition(), oa = null), Bs(), Ys(), qs(), Gs();
  }
  function Gs() {
    if (Ft !== 5) return !1;
    var t = Ul, e = Rs;
    Rs = 0;
    var l = Jc(Zl), n = P.T, u = at.p;
    try {
      at.p = 32 > l ? 32 : l, P.T = null, l = Us, Us = null;
      var i = Ul, o = Zl;
      if (Ft = 0, Au = Ul = null, Zl = 0, (xt & 6) !== 0) throw Error(f(331));
      var m = xt;
      if (xt |= 4, y_(i.current), __(
        i,
        i.current,
        o,
        l
      ), xt = m, Si(0, !1), Pe && typeof Pe.onPostCommitFiberRoot == "function")
        try {
          Pe.onPostCommitFiberRoot(qa, i);
        } catch {
        }
      return !0;
    } finally {
      at.p = u, P.T = n, R_(t, e);
    }
  }
  function U_(t, e, l) {
    e = gl(l, e), e = ls(t.stateNode, e, 2), t = Rn(t, e, 2), t !== null && (La(t, 2), Kl(t));
  }
  function Ut(t, e, l) {
    if (t.tag === 3)
      U_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          U_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Ln === null || !Ln.has(n))) {
            t = gl(l, t), l = xd(2), n = Rn(e, l, 2), n !== null && (Cd(
              l,
              n,
              e,
              t
            ), La(n, 2), Kl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function Ls(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Qy();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (Cs = !0, u.add(l), t = Iy.bind(null, t, e, l), e.then(t, t));
  }
  function Iy(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, qt === t && (Tt & l) === l && ((ee === 4 || ee === 3 && (Tt & 62914560) === Tt && 300 > Ie() - nc) && (xt & 2) === 0 ? ma(t, 0) : lc |= l, sa === Tt && (sa = 0)), Kl(t);
  }
  function H_(t, e) {
    e === 0 && (e = p0()), t = su(t, e), t !== null && (La(t, e), Kl(t));
  }
  function Py(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), H_(t, l);
  }
  function tg(t, e) {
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
    n !== null && n.delete(e), H_(t, l);
  }
  function eg(t, e) {
    return Ya(t, e);
  }
  var ya = null, ga = null, Xs = !1, oc = !1, js = !1, jn = 0;
  function Kl(t) {
    t !== ga && t.next === null && (ga === null ? ya = ga = t : ga = ga.next = t), oc = !0, Xs || (Xs = !0, ng());
  }
  function Si(t, e) {
    if (!js && oc) {
      js = !0;
      do
        for (var l = !1, n = ya; n !== null; ) {
          if (t !== 0) {
            var u = n.pendingLanes;
            if (u === 0) var i = 0;
            else {
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - tl(42 | t) + 1) - 1, i &= u & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, q_(n, i));
          } else
            i = Tt, i = ef(
              n,
              n === qt ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Ga(n, i) || (l = !0, q_(n, i));
          n = n.next;
        }
      while (l);
      js = !1;
    }
  }
  function lg() {
    w_();
  }
  function w_() {
    oc = Xs = !1;
    var t = 0;
    jn !== 0 && _g() && (t = jn);
    for (var e = Ie(), l = null, n = ya; n !== null; ) {
      var u = n.next, i = B_(n, e);
      i === 0 ? (n.next = null, l === null ? ya = u : l.next = u, u === null && (ga = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (oc = !0)), n = u;
    }
    Ft !== 0 && Ft !== 5 || Si(t), jn !== 0 && (jn = 0);
  }
  function B_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - tl(i), m = 1 << o, S = u[o];
      S === -1 ? ((m & l) === 0 || (m & n) !== 0) && (u[o] = S1(m, e)) : S <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = qt, l = Tt, l = ef(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Qc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Ga(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Qc(n), Jc(l)) {
        case 2:
        case 8:
          l = v0;
          break;
        case 32:
          l = $i;
          break;
        case 268435456:
          l = y0;
          break;
        default:
          l = $i;
      }
      return n = Y_.bind(null, t), l = Ya(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Qc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Y_(t, e) {
    if (Ft !== 0 && Ft !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (sc() && t.callbackNode !== l)
      return null;
    var n = Tt;
    return n = ef(
      t,
      t === qt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (b_(t, n, e), B_(t, Ie()), t.callbackNode != null && t.callbackNode === l ? Y_.bind(null, t) : null);
  }
  function q_(t, e) {
    if (sc()) return null;
    b_(t, e, !0);
  }
  function ng() {
    vg(function() {
      (xt & 6) !== 0 ? Ya(
        m0,
        lg
      ) : w_();
    });
  }
  function Vs() {
    if (jn === 0) {
      var t = vu;
      t === 0 && (t = Ii, Ii <<= 1, (Ii & 261888) === 0 && (Ii = 256)), jn = t;
    }
    return jn;
  }
  function G_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : ff(t);
  }
  function ug(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var i = G_(
        (u[Ge] || null).action
      ), o = n.submitter;
      o && (e = (e = o[Ge] || null) ? G_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var m = new of(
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
                if (jn !== 0) {
                  var S = new FormData(u, o);
                  $r(
                    l,
                    {
                      pending: !0,
                      data: S,
                      method: u.method,
                      action: i
                    },
                    null,
                    S
                  );
                }
              } else
                typeof i == "function" && (m.preventDefault(), S = new FormData(u, o), $r(
                  l,
                  {
                    pending: !0,
                    data: S,
                    method: u.method,
                    action: i
                  },
                  i,
                  S
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Qs = 0; Qs < mr.length; Qs++) {
    var Zs = mr[Qs], ag = Zs.toLowerCase(), ig = Zs[0].toUpperCase() + Zs.slice(1);
    xl(
      ag,
      "on" + ig
    );
  }
  xl(oh, "onAnimationEnd"), xl(hh, "onAnimationIteration"), xl(dh, "onAnimationStart"), xl("dblclick", "onDoubleClick"), xl("focusin", "onFocus"), xl("focusout", "onBlur"), xl(my, "onTransitionRun"), xl(vy, "onTransitionStart"), xl(yy, "onTransitionCancel"), xl(_h, "onTransitionEnd"), Lu("onMouseEnter", ["mouseout", "mouseover"]), Lu("onMouseLeave", ["mouseout", "mouseover"]), Lu("onPointerEnter", ["pointerout", "pointerover"]), Lu("onPointerLeave", ["pointerout", "pointerover"]), fu(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), fu(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), fu("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), fu(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), fu(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), fu(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ti = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), fg = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ti)
  );
  function L_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], u = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var m = n[o], S = m.instance, M = m.currentTarget;
            if (m = m.listener, S !== i && u.isPropagationStopped())
              break t;
            i = m, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              _f(R);
            }
            u.currentTarget = null, i = S;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (m = n[o], S = m.instance, M = m.currentTarget, m = m.listener, S !== i && u.isPropagationStopped())
              break t;
            i = m, u.currentTarget = M;
            try {
              i(u);
            } catch (R) {
              _f(R);
            }
            u.currentTarget = null, i = S;
          }
      }
    }
  }
  function gt(t, e) {
    var l = e[z0];
    l === void 0 && (l = e[z0] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (X_(e, t, 2, !1), l.add(n));
  }
  function Ks(t, e, l) {
    var n = 0;
    e && (n |= 4), X_(
      l,
      t,
      n,
      e
    );
  }
  var hc = "_reactListening" + Math.random().toString(36).slice(2);
  function Js(t) {
    if (!t[hc]) {
      t[hc] = !0, D0.forEach(function(l) {
        l !== "selectionchange" && (fg.has(l) || Ks(l, !1, t), Ks(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[hc] || (e[hc] = !0, Ks("selectionchange", !1, e));
    }
  }
  function X_(t, e, l, n) {
    switch (Cm(e)) {
      case 2:
        var u = Pg;
        break;
      case 8:
        u = tp;
        break;
      default:
        u = _o;
    }
    l = u.bind(
      null,
      e,
      l,
      t
    ), u = void 0, !er || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), n ? u !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, l, !0) : u !== void 0 ? t.addEventListener(e, l, {
      passive: u
    }) : t.addEventListener(e, l, !1);
  }
  function Fs(t, e, l, n, u) {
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
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === u)
                return;
              o = o.return;
            }
          for (; m !== null; ) {
            if (o = iu(m), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    X0(function() {
      var M = i, R = Pc(l), w = [];
      t: {
        var z = mh.get(t);
        if (z !== void 0) {
          var C = of, K = t;
          switch (t) {
            case "keypress":
              if (rf(l) === 0) break t;
            case "keydown":
            case "keyup":
              C = Z1;
              break;
            case "focusin":
              K = "focus", C = ar;
              break;
            case "focusout":
              K = "blur", C = ar;
              break;
            case "beforeblur":
            case "afterblur":
              C = ar;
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
              C = Q0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = U1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = W1;
              break;
            case oh:
            case hh:
            case dh:
              C = B1;
              break;
            case _h:
              C = I1;
              break;
            case "scroll":
            case "scrollend":
              C = N1;
              break;
            case "wheel":
              C = ty;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = q1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = K0;
              break;
            case "submit":
              C = F1;
              break;
            case "toggle":
            case "beforetoggle":
              C = ly;
          }
          var $ = (e & 4) !== 0, st = !$ && (t === "scroll" || t === "scrollend"), A = $ ? z !== null ? z + "Capture" : null : z;
          $ = [];
          for (var E = M, x; E !== null; ) {
            var H = E;
            if (x = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || x === null || A === null || (H = Va(E, A), H != null && $.push(
              bi(E, H, x)
            )), st) break;
            E = E.return;
          }
          0 < $.length && (z = new C(
            z,
            K,
            null,
            l,
            R
          ), w.push({ event: z, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", C && l !== Ic && (K = l.relatedTarget || l.fromElement) && (iu(K) || K[Yu]))
            break t;
          (z || C) && (K = R.window === R ? R : (C = R.ownerDocument) ? C.defaultView || C.parentWindow : window, z ? (C = l.relatedTarget || l.toElement, z = M, C = C ? iu(C) : null, C !== null && (st = s(C), $ = C.tag, C !== st || $ !== 5 && $ !== 27 && $ !== 6) && (C = null)) : (z = null, C = M), z !== C && ($ = Q0, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && ($ = K0, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), st = z == null ? K : ja(z), x = C == null ? K : ja(C), K = new $(
            H,
            E + "leave",
            z,
            l,
            R
          ), K.target = st, K.relatedTarget = x, H = null, iu(R) === M && ($ = new $(
            A,
            E + "enter",
            C,
            l,
            R
          ), $.target = x, $.relatedTarget = st, H = $), st = H, $ = z && C ? J(
            z,
            C,
            cg
          ) : null, z !== null && j_(
            w,
            K,
            z,
            $,
            !1
          ), C !== null && st !== null && j_(
            w,
            st,
            C,
            $,
            !0
          )));
        }
        t: {
          if (z = M ? ja(M) : window, C = z.nodeName && z.nodeName.toLowerCase(), C === "select" || C === "input" && z.type === "file")
            var W = th;
          else if (I0(z))
            if (eh)
              W = hy;
            else {
              W = sy;
              var bt = ry;
            }
          else
            C = z.nodeName, !C || C.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && $c(M.elementType) && (W = th) : W = oy;
          if (W && (W = W(t, M))) {
            P0(
              w,
              W,
              l,
              R
            );
            break t;
          }
          bt && bt(t, z, M);
        }
        switch (bt = M ? ja(M) : window, t) {
          case "focusin":
            (I0(bt) || bt.contentEditable === "true") && (Ku = bt, hr = M, $a = null);
            break;
          case "focusout":
            $a = hr = Ku = null;
            break;
          case "mousedown":
            dr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            dr = !1, rh(w, l, R);
            break;
          case "selectionchange":
            if (_y) break;
          case "keydown":
          case "keyup":
            rh(w, l, R);
        }
        var nt;
        if (fr)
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
          Zu ? W0(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (J0 && l.locale !== "ko" && (Zu || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && Zu && (nt = j0()) : (En = R, lr = "value" in En ? En.value : En.textContent, Zu = !0)), bt = dc(M, ut), 0 < bt.length && (ut = new Z0(
          ut,
          t,
          null,
          l,
          R
        ), w.push({ event: ut, listeners: bt }), nt ? ut.data = nt : (nt = $0(l), nt !== null && (ut.data = nt)))), (nt = uy ? ay(t, l) : iy(t, l)) && (ut = dc(M, "onBeforeInput"), 0 < ut.length && (bt = new Z0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), w.push({
          event: bt,
          listeners: ut
        }), bt.data = nt)), ug(
          w,
          t,
          M,
          l,
          R
        );
      }
      L_(w, e);
    });
  }
  function bi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function dc(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var u = t, i = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || i === null || (u = Va(t, l), u != null && n.unshift(
        bi(t, u, i)
      ), u = Va(t, e), u != null && n.push(
        bi(t, u, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function cg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function j_(t, e, l, n, u) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var m = l, S = m.alternate, M = m.stateNode;
      if (m = m.tag, S !== null && S === n) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (S = M, u ? (M = Va(l, i), M != null && o.unshift(
        bi(l, M, S)
      )) : u || (M = Va(l, i), M != null && o.push(
        bi(l, M, S)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var rg = /\r\n?/g, sg = /\u0000|\uFFFD/g;
  function V_(t) {
    return (typeof t == "string" ? t : "" + t).replace(rg, `
`).replace(sg, "");
  }
  function Q_(t, e) {
    return e = V_(e), V_(t) === e;
  }
  function Ht(t, e, l, n, u, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || ju(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && ju(t, "" + n);
        else return;
        break;
      case "className":
        af(t, "class", n);
        break;
      case "tabIndex":
        af(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        af(t, l, n);
        break;
      case "style":
        G0(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          af(t, "data", n);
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
        n = ff(n), t.setAttribute(l, n);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Ht(t, e, "name", u.name, u, null), Ht(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ht(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ht(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ht(t, e, "encType", u.encType, u, null), Ht(t, e, "method", u.method, u, null), Ht(t, e, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = ff(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = Bl);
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
        l = ff(n), t.setAttributeNS(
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
        gt("beforetoggle", t), gt("toggle", t), uf(t, "popover", n);
        break;
      case "xlinkActuate":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        tn(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        tn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        tn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        tn(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        uf(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = x1.get(l) || l, uf(t, l, n);
        else return;
    }
    Dt = !0;
  }
  function ks(t, e, l, n, u, i) {
    switch (l) {
      case "style":
        G0(t, n, i);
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
        if (typeof n == "string") ju(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          ju(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && gt("scroll", t);
        return;
      case "onScrollEnd":
        n != null && gt("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Bl);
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
        if (!x0.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), i = l.slice(2, u ? l.length - 7 : void 0), e = t[Ge] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, u);
              break t;
            }
            Dt = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : uf(t, l, n);
          }
        return;
    }
    Dt = !0;
  }
  function ze(t, e, l) {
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
                  Ht(t, e, i, o, l, null);
              }
          }
        u && Ht(t, e, "srcSet", l.srcSet, l, null), n && Ht(t, e, "src", l.src, l, null);
        return;
      case "input":
        gt("invalid", t);
        var m = i = o = u = null, S = null, M = null;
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
                  S = R;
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
                  Ht(t, e, n, R, l, null);
              }
          }
        w0(
          t,
          i,
          m,
          S,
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
                Ht(t, e, u, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Xu(t, !!n, e, !1) : l != null && Xu(t, !!n, l, !0);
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
                Ht(t, e, o, m, l, null);
            }
        Y0(t, n, u, i);
        return;
      case "option":
        for (S in l)
          if (l.hasOwnProperty(S) && (n = l[S], n != null))
            switch (S) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Ht(t, e, S, n, l, null);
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
        for (n = 0; n < Ti.length; n++)
          gt(Ti[n], t);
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
                Ht(t, e, M, n, l, null);
            }
        return;
      default:
        if ($c(e)) {
          for (R in l)
            l.hasOwnProperty(R) && (n = l[R], n !== void 0 && ks(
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
      l.hasOwnProperty(m) && (n = l[m], n != null && Ht(t, e, m, n, l, null));
  }
  var og = {};
  function hg(t, e, l, n) {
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
        var u = null, i = null, o = null, m = null, S = null, M = null, R = null;
        for (C in l) {
          var w = l[C];
          if (l.hasOwnProperty(C) && w != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = w;
              default:
                n.hasOwnProperty(C) || Ht(t, e, C, null, n, w);
            }
        }
        for (var z in n) {
          var C = n[z];
          if (w = l[z], n.hasOwnProperty(z) && (C != null || w != null))
            switch (z) {
              case "type":
                C !== w && (Dt = !0), i = C;
                break;
              case "name":
                C !== w && (Dt = !0), u = C;
                break;
              case "checked":
                C !== w && (Dt = !0), M = C;
                break;
              case "defaultChecked":
                C !== w && (Dt = !0), R = C;
                break;
              case "value":
                C !== w && (Dt = !0), o = C;
                break;
              case "defaultValue":
                C !== w && (Dt = !0), m = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(f(137, e));
                break;
              default:
                C !== w && Ht(
                  t,
                  e,
                  z,
                  C,
                  n,
                  w
                );
            }
        }
        kc(
          t,
          o,
          m,
          S,
          M,
          R,
          i,
          u
        );
        return;
      case "select":
        C = o = m = z = null;
        for (i in l)
          if (S = l[i], l.hasOwnProperty(i) && S != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = S;
              default:
                n.hasOwnProperty(i) || Ht(
                  t,
                  e,
                  i,
                  null,
                  n,
                  S
                );
            }
        for (u in n)
          if (i = n[u], S = l[u], n.hasOwnProperty(u) && (i != null || S != null))
            switch (u) {
              case "value":
                i !== S && (Dt = !0), z = i;
                break;
              case "defaultValue":
                i !== S && (Dt = !0), m = i;
                break;
              case "multiple":
                i !== S && (Dt = !0), o = i;
              default:
                i !== S && Ht(
                  t,
                  e,
                  u,
                  i,
                  n,
                  S
                );
            }
        e = m, l = o, n = C, z != null ? Xu(t, !!l, z, !1) : !!n != !!l && (e != null ? Xu(t, !!l, e, !0) : Xu(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        C = z = null;
        for (m in l)
          if (u = l[m], l.hasOwnProperty(m) && u != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ht(t, e, m, null, n, u);
            }
        for (o in n)
          if (u = n[o], i = l[o], n.hasOwnProperty(o) && (u != null || i != null))
            switch (o) {
              case "value":
                u !== i && (Dt = !0), z = u;
                break;
              case "defaultValue":
                u !== i && (Dt = !0), C = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== i && Ht(t, e, o, u, n, i);
            }
        B0(t, z, C);
        return;
      case "option":
        for (var K in l)
          if (z = l[K], l.hasOwnProperty(K) && z != null && !n.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Ht(
                  t,
                  e,
                  K,
                  null,
                  n,
                  z
                );
            }
        for (S in n)
          if (z = n[S], C = l[S], n.hasOwnProperty(S) && z !== C && (z != null || C != null))
            switch (S) {
              case "selected":
                z !== C && (Dt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Ht(
                  t,
                  e,
                  S,
                  z,
                  n,
                  C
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
          z = l[$], l.hasOwnProperty($) && z != null && !n.hasOwnProperty($) && Ht(t, e, $, null, n, z);
        for (M in n)
          if (z = n[M], C = l[M], n.hasOwnProperty(M) && z !== C && (z != null || C != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                Ht(
                  t,
                  e,
                  M,
                  z,
                  n,
                  C
                );
            }
        return;
      default:
        if ($c(e)) {
          for (var st in l)
            z = l[st], l.hasOwnProperty(st) && z !== void 0 && !n.hasOwnProperty(st) && ks(
              t,
              e,
              st,
              void 0,
              n,
              z
            );
          for (R in n)
            z = n[R], C = l[R], !n.hasOwnProperty(R) || z === C || z === void 0 && C === void 0 || ks(
              t,
              e,
              R,
              z,
              n,
              C
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && Ht(t, e, A, null, n, z);
    for (w in n)
      z = n[w], C = l[w], !n.hasOwnProperty(w) || z === C || z == null && C == null || Ht(t, e, w, z, n, C);
  }
  function Z_(t) {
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
  function dg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], i = u.transferSize, o = u.initiatorType, m = u.duration;
        if (i && m && Z_(o)) {
          for (o = 0, m = u.responseEnd, n += 1; n < l.length; n++) {
            var S = l[n], M = S.startTime;
            if (M > m) break;
            var R = S.transferSize, w = S.initiatorType;
            R && Z_(w) && (S = S.responseEnd, o += R * (S < m ? 1 : (m - M) / (S - M)));
          }
          if (--n, e += 8 * (i + o) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Ws = null, $s = null;
  function Ei(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function K_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function J_(t, e) {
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
  function F_(t, e, l, n) {
    return l = Ei(
      l
    ).createElement(t), l[Se] = n, l[Ge] = e, ze(l, t, e), me(l), l;
  }
  function Is(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ps = null;
  function _g() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ps ? !1 : (Ps = t, !0) : (Ps = null, !1);
  }
  var to = typeof setTimeout == "function" ? setTimeout : void 0, mg = typeof clearTimeout == "function" ? clearTimeout : void 0, k_ = typeof Promise == "function" ? Promise : void 0, W_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : to, vg = typeof queueMicrotask == "function" ? queueMicrotask : typeof k_ < "u" ? function(t) {
    return k_.resolve(null).then(t).catch(yg);
  } : to;
  function yg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Vn(t) {
    return t === "head";
  }
  function $_(t, e) {
    var l = e, n = 0;
    do {
      var u = l.nextSibling;
      if (t.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(u), za(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          co(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, co(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, m = i.nodeName;
            i[Xa] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && co(t.ownerDocument.body);
      l = u;
    } while (l);
    za(e);
  }
  function I_(t, e) {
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
  function P_(t, e, l) {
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
  function tm(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function gg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function eo(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return gg(e, l, t);
  }
  function pg(t) {
    return t.documentElement.clientHeight;
  }
  function Sg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Tg(t, e, l, n, u, i, o, m, S) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var z = M.defaultView, C = z.navigation && z.navigation.transition, K = M.fonts.status;
          n();
          var $ = [];
          if (K === "loaded" && (pg(M), M.fonts.status === "loading" && $.push(M.fonts.ready)), K = $.length, t !== null)
            for (var st = t.suspenseyImages, A = 0, E = 0; E < st.length; E++) {
              var x = st[E];
              if (!x.complete) {
                var H = x.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += Tm(x), A > vc) {
                    $.length = K;
                    break;
                  }
                  x = new Promise(
                    Sg.bind(x)
                  ), $.push(x);
                }
              }
            }
          if (0 < $.length)
            return z = Promise.race([
              Promise.all($),
              new Promise(function(W) {
                return setTimeout(W, 500);
              })
            ]).then(u, u), (C ? Promise.allSettled([C.finished, z]) : z).then(i, i);
          if (u(), C)
            return C.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      M.__reactViewTransition = R;
      var w = [];
      return R.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < z.length; C++) {
            var K = z[C], $ = K.effect, st = $.pseudoElement;
            if (st != null && st.startsWith("::view-transition")) {
              w.push(K), K = $.getKeyframes();
              for (var A = st = void 0, E = !0, x = 0; x < K.length; x++) {
                var H = K[x], W = H.width;
                if (st === void 0) st = W;
                else if (st !== W) {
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
              E && st !== void 0 && A !== void 0 && ($.setKeyframes(K), E = getComputedStyle(
                $.target,
                $.pseudoElement
              ), E.width !== st || E.height !== A) && (E = K[0], E.width = st, E.height = A, E = K[K.length - 1], E.width = st, E.height = A, $.setKeyframes(K));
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
            z !== null && S(z);
          } finally {
            n(), u(), o();
          }
        }
      ), R.finished.finally(function() {
        for (var z = 0; z < w.length; z++)
          w[z].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), m();
      }), R;
    } catch {
      return n(), u(), o(), null;
    }
  }
  function Mu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Mu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : B({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Mu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var i = l[u].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, Mu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function em(t) {
    return {
      name: t,
      group: new Mu("group", t),
      imagePair: new Mu("image-pair", t),
      old: new Mu("old", t),
      new: new Mu("new", t)
    };
  }
  function cl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  cl.prototype.addEventListener = function(t, e, l) {
    var n = null, u = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (nm(i, t, e, l) === -1) {
        var o = this, m = e;
        l != null && typeof l != "boolean" && l.once === !0 && (m = function(S) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, S) : e.handleEvent(S);
        }), n !== null && (u = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = pa(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: u
        }), p(
          this._fragmentFiber.child,
          !1,
          bg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function bg(t, e, l, n) {
    return N(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  cl.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = nm(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var u = n[e];
      l = u.attachedListener;
      var i = u.cleanup;
      u = pa(u.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        Eg,
        t,
        l,
        u
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function Eg(t, e, l, n) {
    return N(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function pa(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function lm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function nm(t, e, l, n) {
    if (t.length === 0) return -1;
    n = lm(n);
    for (var u = 0; u < t.length; u++) {
      var i = t[u];
      if (i.type === e && i.listener === l && lm(i.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  cl.prototype.dispatchEvent = function(t) {
    var e = b(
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
            pa(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (u = 0; u < l.length; u++)
          i = l[u], n.removeEventListener(
            i.type,
            i.attachedListener,
            pa(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, cl.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      um,
      t,
      void 0,
      void 0
    );
  };
  function um(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), wg(t, e));
  }
  cl.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      lo,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !um(e[l], t); l--) ;
  };
  function lo(t, e) {
    return e.push(t), !1;
  }
  cl.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = N(t), t = Ei(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      Og,
      t,
      void 0,
      void 0
    ));
  };
  function Og(t, e) {
    return t.tag === 6 ? !1 : (t = N(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  cl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      zg,
      t,
      void 0,
      void 0
    );
  };
  function zg(t, e) {
    return t.tag === 6 || (t = N(t), e.observe(t)), !1;
  }
  cl.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        Ag,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Hl.length; l++) {
        var n = Hl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Hl[e++] = n;
      }
      Hl.length = e;
    }
  };
  function Ag(t, e) {
    return t.tag === 6 || (t = N(t), e.unobserve(t)), !1;
  }
  var Hl = [], no = !1;
  function Mg(t, e, l) {
    Hl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), no || (no = !0, Bg(function() {
      no = !1;
      var n = Hl;
      Hl = [];
      for (var u = 0; u < n.length; u++) {
        var i = n[u];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  cl.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Dg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Dg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = N(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  cl.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : N(e).getRootNode(t);
  }, cl.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      lo,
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
    var o = e.compareDocumentPosition(t), m = u.compareDocumentPosition(t), S = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && u === t || S || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || xg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function xg(t, e, l, n, u) {
    var i = iu(u);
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = J(
      l,
      i,
      q
    ), e === null ? e = !1 : (p(
      e,
      !0,
      j,
      i,
      l
    ), i = G, G = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = J(
      n,
      i,
      q
    ), e === null ? e = !1 : (p(
      e,
      !0,
      V,
      i,
      n
    ), i = G, Y = G = null, e = i !== null)), e) : !1;
  }
  function am(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  cl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      lo,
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
        t = N(n), am(t, l);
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
      u.tag === 6 ? (u = N(u), am(u, l)) : N(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Cg(t, e) {
    return t = N(t), im(t, e), !1;
  }
  function im(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function fm(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.addEventListener(
          u.type,
          u.attachedListener,
          pa(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, m = 0; m < Hl.length; m++) {
        var S = Hl[m];
        (S.fragmentInstance !== e || S.observer !== i || S.instance !== t) && (Hl[o++] = S);
      }
      Hl.length = o, i.observe(t);
    }), im(t, e));
  }
  function Ng(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          pa(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? Mg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function uo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          uo(l), nf(l);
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
  function Rg(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Xa])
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
      if (t = El(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Ug(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = El(t.nextSibling), t === null)) return null;
    return t;
  }
  function cm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = El(t.nextSibling), t === null)) return null;
    return t;
  }
  function ao(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function io(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Hg(t, e) {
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
  function El(t) {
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
  var fo = null;
  function rm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return El(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function sm(t) {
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
  function wg(t, e) {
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
  function Bg(t) {
    W_(function() {
      W_(function(e) {
        return t(e);
      });
    });
  }
  function om(t, e, l) {
    switch (e = Ei(l), t) {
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
  function hm(t, e, l) {
    for (var n in l) {
      var u = l[n];
      l.hasOwnProperty(n) && u != null && Ht(t, e, n, null, og, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Bl && (t.onclick = null), nf(t);
  }
  function co(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    nf(t);
  }
  var Ol = /* @__PURE__ */ new Map(), dm = /* @__PURE__ */ new Set();
  function Oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var _n = at.d;
  at.d = {
    f: Yg,
    r: qg,
    D: Gg,
    C: Lg,
    L: Xg,
    m: jg,
    X: Qg,
    S: Vg,
    M: Zg
  };
  function Yg() {
    var t = _n.f(), e = fc();
    return t || e;
  }
  function qg(t) {
    var e = qu(t);
    e !== null && e.tag === 5 && e.type === "form" ? md(e) : _n.r(t);
  }
  var Sa = typeof document > "u" ? null : document;
  function _m(t, e, l) {
    var n = Sa;
    if (n && typeof e == "string" && e) {
      var u = vl(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), dm.has(u) || (dm.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), ze(e, "link", t), me(e), n.head.appendChild(e)));
    }
  }
  function Gg(t) {
    _n.D(t), _m("dns-prefetch", t, null);
  }
  function Lg(t, e) {
    _n.C(t, e), _m("preconnect", t, e);
  }
  function Xg(t, e, l) {
    _n.L(t, e, l);
    var n = Sa;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + vl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + vl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + vl(
        l.imageSizes
      ) + '"]')) : u += '[href="' + vl(t) + '"]';
      var i = u;
      switch (e) {
        case "style":
          i = Ta(t);
          break;
        case "script":
          i = ba(t);
      }
      if (!(Ol.has(i) || (t = B(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ol.set(i, t), n.querySelector(u) !== null || e === "style" && n.querySelector(zi(i)) || e === "script" && n.querySelector(Ai(i))))) {
        var o = n.createElement("link");
        ze(o, "link", t), e === "style" && (o[lf] = !0, o.onload = o.onerror = function() {
          M0(o);
        }), me(o), n.head.appendChild(o);
      }
    }
  }
  function jg(t, e) {
    _n.m(t, e);
    var l = Sa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + vl(n) + '"][href="' + vl(t) + '"]', i = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ba(t);
      }
      if (!Ol.has(i) && (t = B({ rel: "modulepreload", href: t }, e), Ol.set(i, t), l.querySelector(u) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ai(i)))
              return;
        }
        n = l.createElement("link"), ze(n, "link", t), me(n), l.head.appendChild(n);
      }
    }
  }
  function Vg(t, e, l) {
    _n.S(t, e, l);
    var n = Sa;
    if (n && t) {
      var u = Gu(n).hoistableStyles, i = Ta(t);
      e = e || "default";
      var o = u.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          zi(i)
        ))
          m.loading = 5;
        else {
          t = B(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ol.get(i)) && ro(t, l);
          var S = o = n.createElement("link");
          me(S), ze(S, "link", t), S._p = new Promise(function(M, R) {
            S.onload = M, S.onerror = R;
          }), S.addEventListener("load", function() {
            m.loading |= 1;
          }), S.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, _c(o, e, n);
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
  function Qg(t, e) {
    _n.X(t, e);
    var l = Sa;
    if (l && t) {
      var n = Gu(l).hoistableScripts, u = ba(t), i = n.get(u);
      i || (i = l.querySelector(Ai(u)), i || (t = B({ src: t, async: !0 }, e), (e = Ol.get(u)) && so(t, e), i = l.createElement("script"), me(i), ze(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function Zg(t, e) {
    _n.M(t, e);
    var l = Sa;
    if (l && t) {
      var n = Gu(l).hoistableScripts, u = ba(t), i = n.get(u);
      i || (i = l.querySelector(Ai(u)), i || (t = B({ src: t, async: !0, type: "module" }, e), (e = Ol.get(u)) && so(t, e), i = l.createElement("script"), me(i), ze(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function mm(t, e, l, n) {
    var u = (u = Dl.current) ? Oi(u) : null;
    if (!u) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Ta(l.href), e = Gu(
          u
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = Ta(l.href);
          var i = Gu(
            u
          ).hoistableStyles, o = i.get(t);
          if (o || (u = u.ownerDocument || u, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = u.querySelector(
            zi(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = Ol.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ol.set(t, i)), Kg(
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ba(l), e = Gu(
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
  function Ta(t) {
    return 'href="' + vl(t) + '"';
  }
  function zi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function vm(t) {
    return B({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Kg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[lf] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[lf] = !0, e.onload = e.onerror = M0.bind(null, e), ze(e, "link", l), me(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ba(t) {
    return '[src="' + vl(t) + '"]';
  }
  function Ai(t) {
    return "script[async]" + t;
  }
  function ym(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + vl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, me(n), n;
          var u = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), me(n), ze(n, "style", u), _c(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = Ta(l.href);
          var i = t.querySelector(
            zi(u)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, me(i), i;
          n = vm(l), (u = Ol.get(u)) && ro(n, u), i = (t.ownerDocument || t).createElement("link"), me(i);
          var o = i;
          return o._p = new Promise(function(m, S) {
            o.onload = m, o.onerror = S;
          }), ze(i, "link", n), e.state.loading |= 4, _c(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ba(l.src), (u = t.querySelector(
            Ai(i)
          )) ? (e.instance = u, me(u), u) : (n = l, (u = Ol.get(i)) && (n = B({}, l), so(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), me(u), ze(u, "link", n), t.head.appendChild(u), e.instance = u);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, _c(n, l.precedence, t));
    return e.instance;
  }
  function _c(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = n.length ? n[n.length - 1] : null, i = u, o = 0; o < n.length; o++) {
      var m = n[o];
      if (m.dataset.precedence === e) i = m;
      else if (i !== u) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function ro(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function so(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var mc = null;
  function gm(t, e, l) {
    if (mc === null) {
      var n = /* @__PURE__ */ new Map(), u = mc = /* @__PURE__ */ new Map();
      u.set(l, n);
    } else
      u = mc, n = u.get(l), n || (n = /* @__PURE__ */ new Map(), u.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), u = 0; u < l.length; u++) {
      var i = l[u];
      if (!(i[Xa] || i[Se] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var m = n.get(o);
        m ? m.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function oo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Jg(t, e, l) {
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
  function pm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Sm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Tm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function bm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Tm(e), t.suspenseyImages.push(e)), t = Wg.bind(t), e.decode().then(t, t));
  }
  function Fg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Ta(n.href), i = e.querySelector(
          zi(u)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = Mi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, me(i);
          return;
        }
        i = e.ownerDocument || e, n = vm(n), (u = Ol.get(u)) && ro(n, u), i = i.createElement("link"), me(i);
        var o = i;
        o._p = new Promise(function(m, S) {
          o.onload = m, o.onerror = S;
        }), ze(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = Mi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var vc = 0;
  function kg(t, e) {
    return t.stylesheets && t.count === 0 && gc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && gc(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && vc === 0 && (vc = 62500 * dg());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && gc(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > vc ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(u);
      };
    } : null;
  }
  function Em(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) gc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function Mi() {
    this.count--, Em(this);
  }
  function Wg() {
    this.imgCount--, Em(this);
  }
  var yc = null;
  function gc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, yc = /* @__PURE__ */ new Map(), e.forEach($g, t), yc = null, Mi.call(t));
  }
  function $g(t, e) {
    if (!(e.state.loading & 4)) {
      var l = yc.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), yc.set(t, l);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < u.length; i++) {
          var o = u[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      u = e.instance, o = u.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, u), l.set(o, u), this.count++, n = Mi.bind(this), u.addEventListener("load", n), u.addEventListener("error", n), i ? i.parentNode.insertBefore(u, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
    }
  }
  var Ea = {
    $$typeof: ht,
    Provider: null,
    Consumer: null,
    _currentValue: F,
    _currentValue2: F,
    _threadCount: 0
  };
  function Ig(t, e, l, n, u, i, o, m, S) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Zc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Zc(0), this.hiddenUpdates = Zc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Om(t, e, l, n, u, i, o, m, S, M, R, w) {
    return t = new Ig(
      t,
      e,
      l,
      o,
      S,
      M,
      R,
      w,
      m
    ), e = 1, i === !0 && (e |= 24), i = Le(3, null, null, e), t.current = i, i.stateNode = t, e = Ar(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Cr(i), t;
  }
  function zm(t) {
    return t ? (t = ku, t) : ku;
  }
  function Am(t, e, l, n, u, i) {
    u = zm(u), n.context === null ? n.context = u : n.pendingContext = u, n = Nn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = Rn(t, n, e), l !== null && (Qe(l, t, e), ui(l, t, e));
  }
  function Mm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function ho(t, e) {
    Mm(t, e), (t = t.alternate) && Mm(t, e);
  }
  function Dm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = su(t, 67108864);
      e !== null && Qe(e, t, 67108864), ho(t, 67108864);
    }
  }
  function xm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fl();
      e = Kc(e);
      var l = su(t, e);
      l !== null && Qe(l, t, e), ho(t, e);
    }
  }
  var Oa = !0;
  function Pg(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = at.p;
    try {
      at.p = 2, _o(t, e, l, n);
    } finally {
      at.p = i, P.T = u;
    }
  }
  function tp(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = at.p;
    try {
      at.p = 8, _o(t, e, l, n);
    } finally {
      at.p = i, P.T = u;
    }
  }
  function _o(t, e, l, n) {
    if (Oa) {
      var u = mo(n);
      if (u === null)
        Fs(
          t,
          e,
          n,
          pc,
          l
        ), Nm(t, n);
      else if (lp(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (Nm(t, n), e & 4 && -1 < ep.indexOf(t)) {
        for (; u !== null; ) {
          var i = qu(u);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = au(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - tl(o);
                      m.entanglements[1] |= S, o &= ~S;
                    }
                    Kl(i), (xt & 6) === 0 && (uc = Ie() + 500, Si(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = su(i, 2), m !== null && Qe(m, i, 2), fc(), ho(i, 2);
            }
          if (i = mo(n), i === null && Fs(
            t,
            e,
            n,
            pc,
            l
          ), i === u) break;
          u = i;
        }
        u !== null && n.stopPropagation();
      } else
        Fs(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function mo(t) {
    return t = Pc(t), vo(t);
  }
  var pc = null;
  function vo(t) {
    if (pc = null, t = iu(t), t !== null) {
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
    return pc = t, null;
  }
  function Cm(t) {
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
        switch (d1()) {
          case m0:
            return 2;
          case v0:
            return 8;
          case $i:
          case _1:
            return 32;
          case y0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var yo = !1, Qn = null, Zn = null, Kn = null, Di = /* @__PURE__ */ new Map(), xi = /* @__PURE__ */ new Map(), Jn = [], ep = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Nm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Qn = null;
        break;
      case "dragenter":
      case "dragleave":
        Zn = null;
        break;
      case "mouseover":
      case "mouseout":
        Kn = null;
        break;
      case "pointerover":
      case "pointerout":
        Di.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xi.delete(e.pointerId);
    }
  }
  function Ci(t, e, l, n, u, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [u]
    }, e !== null && (e = qu(e), e !== null && Dm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function lp(t, e, l, n, u) {
    switch (e) {
      case "focusin":
        return Qn = Ci(
          Qn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "dragenter":
        return Zn = Ci(
          Zn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return Kn = Ci(
          Kn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "pointerover":
        var i = u.pointerId;
        return Di.set(
          i,
          Ci(
            Di.get(i) || null,
            t,
            e,
            l,
            n,
            u
          )
        ), !0;
      case "gotpointercapture":
        return i = u.pointerId, xi.set(
          i,
          Ci(
            xi.get(i) || null,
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
  function Rm(t) {
    var e = iu(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, O0(t.priority, function() {
              xm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, O0(t.priority, function() {
              xm(l);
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
  function Sc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = mo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Ic = n, l.target.dispatchEvent(n), Ic = null;
      } else
        return e = qu(l), e !== null && Dm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function Um(t, e, l) {
    Sc(t) && l.delete(e);
  }
  function np() {
    yo = !1, Qn !== null && Sc(Qn) && (Qn = null), Zn !== null && Sc(Zn) && (Zn = null), Kn !== null && Sc(Kn) && (Kn = null), Di.forEach(Um), xi.forEach(Um);
  }
  function Tc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, yo || (yo = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      np
    )));
  }
  var bc = null;
  function Hm(t) {
    bc !== t && (bc = t, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      function() {
        bc === t && (bc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], u = t[e + 2];
          if (typeof n != "function") {
            if (vo(n || l) === null)
              continue;
            break;
          }
          var i = qu(l);
          i !== null && (t.splice(e, 3), e -= 3, $r(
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
  function za(t) {
    function e(S) {
      return Tc(S, t);
    }
    Qn !== null && Tc(Qn, t), Zn !== null && Tc(Zn, t), Kn !== null && Tc(Kn, t), Di.forEach(e), xi.forEach(e);
    for (var l = 0; l < Jn.length; l++) {
      var n = Jn[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Jn.length && (l = Jn[0], l.blockedOn === null); )
      Rm(l), l.blockedOn === null && Jn.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], i = l[n + 1], o = u[Ge] || null;
        if (typeof i == "function")
          o || Hm(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (u = i, o = i[Ge] || null)
              m = o.formAction;
            else if (vo(u) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), Hm(l);
        }
      }
  }
  function wm() {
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
  function go(t) {
    this._internalRoot = t;
  }
  Ec.prototype.render = go.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = fl();
    Am(l, n, t, e, null, null);
  }, Ec.prototype.unmount = go.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Am(t.current, 2, null, t, null, null), fc(), e[Yu] = null;
    }
  };
  function Ec(t) {
    this._internalRoot = t;
  }
  Ec.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = E0();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Jn.length && e !== 0 && e < Jn[l].priority; l++) ;
      Jn.splice(l, 0, t), l === 0 && Rm(t);
    }
  };
  var Bm = a.version;
  if (Bm !== "19.3.1")
    throw Error(
      f(
        527,
        Bm,
        "19.3.1"
      )
    );
  at.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var up = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Oc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Oc.isDisabled && Oc.supportsFiber)
      try {
        qa = Oc.inject(
          up
        ), Pe = Oc;
      } catch {
      }
  }
  return Ni.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", u = zd, i = Ad, o = Md;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = Om(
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
      wm
    ), t[Yu] = e.current, Js(t), new go(e);
  }, Ni.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, u = "", i = zd, o = Ad, m = Md, S = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (S = l.formState)), e = Om(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      u,
      S,
      i,
      o,
      m,
      wm
    ), e.context = zm(null), l = e.current, n = fl(), n = Kc(n), u = Nn(n), u.callback = null, Rn(l, u, n), l = n, e.current.lanes = l, La(e, l), Kl(e), t[Yu] = e.current, Js(t), new Ec(e);
  }, Ni.version = "19.3.1", Ni;
}
var Qm;
function _p() {
  if (Qm) return So.exports;
  Qm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), So.exports = dp(), So.exports;
}
var mp = _p(), Oo = { exports: {} }, Ri = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zm;
function vp() {
  if (Zm) return Ri;
  Zm = 1;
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
  return Ri.Fragment = a, Ri.jsx = c, Ri.jsxs = c, Ri;
}
var Km;
function yp() {
  return Km || (Km = 1, Oo.exports = vp()), Oo.exports;
}
var Qt = yp();
function mn(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function vv(_, a) {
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
var dl = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Xi = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Wo, Me, Jt, Al = 1e8, Yt = 1 / Al, Bo = Math.PI * 2, gp = Bo / 4, pp = 0, yv = Math.sqrt, Sp = Math.cos, Tp = Math.sin, pe = function(a) {
  return typeof a == "string";
}, le = function(a) {
  return typeof a == "function";
}, yn = function(a) {
  return typeof a == "number";
}, $o = function(a) {
  return typeof a > "u";
}, Wl = function(a) {
  return typeof a == "object";
}, Ke = function(a) {
  return a !== !1;
}, Io = function() {
  return typeof window < "u";
}, zc = function(a) {
  return le(a) || pe(a);
}, gv = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ne = Array.isArray, bp = /random\([^)]+\)/g, Ep = /,\s*/g, Jm = /(?:-?\.?\d|\.)+/gi, pv = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, Ma = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, zo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, Sv = /[+-]=-?[.\d]+/, Op = /[^,'"\[\]\s]+/gi, zp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Wt, Jl, Yo, Po, _l = {}, Rc = {}, Tv, bv = function(a) {
  return (Rc = Ra(a, _l)) && We;
}, t0 = function(a, c) {
  return console.warn("Invalid property", a, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, ji = function(a, c) {
  return !c && console.warn(a);
}, Ev = function(a, c) {
  return a && (_l[a] = c) && Rc && (Rc[a] = c) || _l;
}, Vi = function() {
  return 0;
}, Ap = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, xc = {
  suppressEvents: !0,
  kill: !1
}, Mp = {
  suppressEvents: !0
}, e0 = {}, In = [], qo = {}, Ov, rl = {}, Ao = {}, Fm = 30, Cc = [], l0 = "", n0 = function(a) {
  var c = a[0], f, r;
  if (Wl(c) || le(c) || (a = [a]), !(f = (c._gsap || {}).harness)) {
    for (r = Cc.length; r-- && !Cc[r].targetTest(c); )
      ;
    f = Cc[r];
  }
  for (r = a.length; r--; )
    a[r] && (a[r]._gsap || (a[r]._gsap = new Kv(a[r], f))) || a.splice(r, 1);
  return a;
}, Ru = function(a) {
  return a._gsap || n0(Ml(a))[0]._gsap;
}, zv = function(a, c, f) {
  return (f = a[c]) && le(f) ? a[c]() : $o(f) && a.getAttribute && a.getAttribute(c) || f;
}, Je = function(a, c) {
  return (a = a.split(",")).forEach(c) || a;
}, ae = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, kt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, xa = function(a, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return a = parseFloat(a), f === "+" ? a + r : f === "-" ? a - r : f === "*" ? a * r : a / r;
}, Dp = function(a, c) {
  for (var f = c.length, r = 0; a.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, Uc = function() {
  var a = In.length, c = In.slice(0), f, r;
  for (qo = {}, In.length = 0, f = 0; f < a; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, u0 = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, Av = function(a, c, f, r) {
  In.length && !Me && Uc(), a.render(c, f, !!(Me && c < 0 && u0(a))), In.length && !Me && Uc();
}, Mv = function(a) {
  var c = parseFloat(a);
  return (c || c === 0) && (a + "").match(Op).length < 2 ? c : pe(a) ? a.trim() : a;
}, Dv = function(a) {
  return a;
}, ml = function(a, c) {
  for (var f in c)
    f in a || (a[f] = c[f]);
  return a;
}, xp = function(a) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && a || r === "ease" || (c[r] = f[r]);
  };
}, Ra = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, km = function _(a, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (a[f] = Wl(c[f]) ? _(a[f] || (a[f] = {}), c[f]) : c[f]);
  return a;
}, Hc = function(a, c) {
  var f = {}, r;
  for (r in a)
    r in c || (f[r] = a[r]);
  return f;
}, qi = function(a) {
  var c = a.parent || Wt, f = a.keyframes ? xp(Ne(a.keyframes)) : ml;
  if (Ke(a.inherit))
    for (; c; )
      f(a, c.vars.defaults), c = c.parent || c._dp;
  return a;
}, Cp = function(a, c) {
  for (var f = a.length, r = f === c.length; r && f-- && a[f] === c[f]; )
    ;
  return f < 0;
}, xv = function(a, c, f, r, s) {
  var h = a[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = a[f], a[f] = c), c._next ? c._next._prev = c : a[r] = c, c._prev = h, c.parent = c._dp = a, c;
}, Xc = function(a, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : a[f] === c && (a[f] = h), h ? h._prev = s : a[r] === c && (a[r] = s), c._next = c._prev = c.parent = null;
}, tu = function(a, c) {
  a.parent && (!c || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, Uu = function(a, c) {
  if (a && (!c || c._end > a._dur || c._start < 0))
    for (var f = a; f; )
      f._dirty = 1, f = f.parent;
  return a;
}, Np = function(a) {
  for (var c = a.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return a;
}, Go = function(a, c, f, r) {
  return a._startAt && (Me ? a._startAt.revert(xc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(c, !0, r));
}, Rp = function _(a) {
  return !a || a._ts && _(a.parent);
}, Wm = function(a) {
  return a._repeat ? Ua(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, Ua = function(a, c) {
  var f = Math.floor(a = kt(a / c));
  return a && f === a ? f - 1 : f;
}, wc = function(a, c) {
  return (a - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, jc = function(a) {
  return a._end = kt(a._start + (a._tDur / Math.abs(a._ts || a._rts || Yt) || 0));
}, Vc = function(a, c) {
  var f = a._dp;
  return f && f.smoothChildTiming && a._ts && (a._start = kt(f._time - (a._ts > 0 ? c / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - c) / -a._ts)), jc(a), f._dirty || Uu(f, a)), a;
}, Cv = function(a, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < a._time && (c._dur || !c.add)) && (f = wc(a.rawTime(), c), (!c._dur || Wi(0, c.totalDuration(), f) - c._tTime > Yt) && c.render(f, !0)), Uu(a, c)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (f = a; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    a._zTime = -Yt;
  }
}, Fl = function(a, c, f, r) {
  return c.parent && tu(c), c._start = kt((yn(f) ? f : !f && Bc(c) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : f || a !== Wt ? zl(a, f, c) : a._time) + c._delay), c._end = kt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), xv(a, c, "_first", "_last", a._sort ? "_start" : 0), Bc(c) || (a._recent = c), r || Cv(a, c), a._ts < 0 && Vc(a, a._tTime), a;
}, Nv = function(a, c) {
  return (_l.ScrollTrigger || t0("scrollTrigger", c)) && _l.ScrollTrigger.create(c, a);
}, Rv = function(a, c, f, r, s) {
  if (i0(a, c, s), !a._initted)
    return 1;
  if (!f && a._pt && !Me && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && Ov !== sl.frame)
    return In.push(a), a._lazy = [s, r], 1;
}, Up = function _(a) {
  var c = a.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Bc = function(a) {
  var c = a.data;
  return c === "isFromStart" || c === "isStart";
}, Hp = function(a, c, f, r) {
  var s = a.ratio, h = c < 0 || !c && (!a._start && Up(a) && !(!a._initted && Bc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Bc(a)) ? 0 : 1, d = a._rDelay, y = 0, g, v, p;
  if (d && a._repeat && (y = Wi(0, a._tDur, c), v = Ua(y, d), a._yoyo && v & 1 && (h = 1 - h), v !== Ua(a._tTime, d) && (s = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== s || Me || r || a._zTime === Yt || !c && a._zTime) {
    if (!a._initted && Rv(a, c, r, f, y))
      return;
    for (p = a._zTime, a._zTime = c || (f ? Yt : 0), f || (f = c && !p), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = y, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && Go(a, c, f, !0), a._onUpdate && !f && ol(a, "onUpdate"), y && a._repeat && !f && a.parent && ol(a, "onRepeat"), (c >= a._tDur || c < 0) && a.ratio === h && (h && tu(a, 1), !f && !Me && (ol(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = c);
}, wp = function(a, c, f) {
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
}, Ha = function(a, c, f, r) {
  var s = a._repeat, h = kt(c) || 0, d = a._tTime / a._tDur;
  return d && !r && (a._time *= h / a._dur), a._dur = h, a._tDur = s ? s < 0 ? 1e10 : kt(h * (s + 1) + a._rDelay * s) : h, d > 0 && !r && Vc(a, a._tTime = a._tDur * d), a.parent && jc(a), f || Uu(a.parent, a), a;
}, $m = function(a) {
  return a instanceof Ze ? Uu(a) : Ha(a, a._dur);
}, Bp = {
  _start: 0,
  endTime: Vi,
  totalDuration: Vi
}, zl = function _(a, c, f) {
  var r = a.labels, s = a._recent || Bp, h = a.duration() >= Al ? s.endTime(!1) : a._dur, d, y, g;
  return pe(c) && (isNaN(c) || c in r) ? (y = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), y === "<" || y === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (y === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (y = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (y = y / 100 * (Ne(f) ? f[0] : f).totalDuration()), d > 1 ? _(a, c.substr(0, d - 1), f) + y : h + y)) : c == null ? h : +c;
}, Gi = function(a, c, f) {
  var r = yn(c[1]), s = (r ? 2 : 1) + (a < 2 ? 0 : 1), h = c[s], d, y;
  if (r && (h.duration = c[1]), h.parent = f, a) {
    for (d = h, y = f; y && !("immediateRender" in d); )
      d = y.vars.defaults || {}, y = Ke(y.vars.inherit) && y.parent;
    h.immediateRender = Ke(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new oe(c[0], h, c[s + 1]);
}, nu = function(a, c) {
  return a || a === 0 ? c(a) : c;
}, Wi = function(a, c, f) {
  return f < a ? a : f > c ? c : f;
}, Ce = function(a, c) {
  return !pe(a) || !(c = zp.exec(a)) ? "" : c[1];
}, Yp = function(a, c, f) {
  return nu(f, function(r) {
    return Wi(a, c, r);
  });
}, Lo = [].slice, Uv = function(a, c) {
  return a && Wl(a) && "length" in a && (!c && !a.length || a.length - 1 in a && Wl(a[0])) && !a.nodeType && a !== Jl;
}, qp = function(a, c, f) {
  return f === void 0 && (f = []), a.forEach(function(r) {
    var s;
    return pe(r) && !c || Uv(r, 1) ? (s = f).push.apply(s, Ml(r)) : f.push(r);
  }) || f;
}, Ml = function(a, c, f) {
  return Jt && !c && Jt.selector ? Jt.selector(a) : pe(a) && !f && (Yo || !wa()) ? Lo.call((c || Po).querySelectorAll(a), 0) : Ne(a) ? qp(a, f) : Uv(a) ? Lo.call(a, 0) : a ? [a] : [];
}, Xo = function(a) {
  return a = Ml(a)[0] || ji("Invalid scope") || {}, function(c) {
    var f = a.current || a.nativeElement || a;
    return Ml(c, f.querySelectorAll ? f : f === a ? ji("Invalid scope") || Po.createElement("div") : a);
  };
}, Hv = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, wv = function(a) {
  if (le(a))
    return a;
  var c = Wl(a) ? a : {
    each: a
  }, f = Hu(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, y = isNaN(r) || d, g = c.axis, v = r, p = r;
  return pe(r) ? v = p = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && y && (v = r[0], p = r[1]), function(b, D, U) {
    var T = (U || c).length, N = h[T], G, Y, j, V, q, J, B, X, Z;
    if (!N) {
      if (Z = c.grid === "auto" ? 0 : (c.grid || [1, Al])[1], !Z) {
        for (B = -Al; B < (B = U[Z++].getBoundingClientRect().left) && Z < T; )
          ;
        Z < T && Z--;
      }
      for (N = h[T] = [], G = y ? Math.min(Z, T) * v - 0.5 : r % Z, Y = Z === Al ? 0 : y ? T * p / Z - 0.5 : r / Z | 0, B = 0, X = Al, J = 0; J < T; J++)
        j = J % Z - G, V = Y - (J / Z | 0), N[J] = q = g ? Math.abs(g === "y" ? V : j) : yv(j * j + V * V), q > B && (B = q), q < X && (X = q);
      r === "random" && Hv(N), N.max = B - X, N.min = X, N.v = T = (parseFloat(c.amount) || parseFloat(c.each) * (Z > T ? T - 1 : g ? g === "y" ? T / Z : Z : Math.max(Z, T / Z)) || 0) * (r === "edges" ? -1 : 1), N.b = T < 0 ? s - T : s, N.u = Ce(c.amount || c.each) || 0, f = f && T < 0 ? $p(f) : f;
    }
    return T = (N[b] - N.min) / N.max || 0, kt(N.b + (f ? f(T) : T) * N.v) + N.u;
  };
}, jo = function(a) {
  var c = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(f) {
    var r = kt(Math.round(parseFloat(f) / a) * a * c);
    return (r - r % 1) / c + (yn(f) ? 0 : Ce(f));
  };
}, Bv = function(a, c) {
  var f = Ne(a), r, s;
  return !f && Wl(a) && (r = f = a.radius || Al, a.values ? (a = Ml(a.values), (s = !yn(a[0])) && (r *= r)) : a = jo(a.increment)), nu(c, f ? le(a) ? function(h) {
    return s = a(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), y = parseFloat(s ? h.y : 0), g = Al, v = 0, p = a.length, b, D; p--; )
      s ? (b = a[p].x - d, D = a[p].y - y, b = b * b + D * D) : b = Math.abs(a[p] - d), b < g && (g = b, v = p);
    return v = !r || g <= r ? a[v] : h, s || v === h || yn(h) ? v : v + Ce(h);
  } : jo(a));
}, Yv = function(a, c, f, r) {
  return nu(Ne(a) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return Ne(a) ? a[~~(Math.random() * a.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((a - f / 2 + Math.random() * (c - a + f * 0.99)) / f) * f * r) / r;
  });
}, Gp = function() {
  for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, Lp = function(a, c) {
  return function(f) {
    return a(parseFloat(f)) + (c || Ce(f));
  };
}, Xp = function(a, c, f) {
  return Gv(a, c, 0, 1, f);
}, qv = function(a, c, f) {
  return nu(f, function(r) {
    return a[~~c(r)];
  });
}, jp = function _(a, c, f) {
  var r = c - a;
  return Ne(a) ? qv(a, _(0, a.length), c) : nu(f, function(s) {
    return (r + (s - a) % r) % r + a;
  });
}, Vp = function _(a, c, f) {
  var r = c - a, s = r * 2;
  return Ne(a) ? qv(a, _(0, a.length - 1), c) : nu(f, function(h) {
    return h = (s + (h - a) % s) % s || 0, a + (h > r ? s - h : h);
  });
}, Qi = function(a) {
  return a.replace(bp, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(Ep);
    return Yv(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, Gv = function(a, c, f, r, s) {
  var h = c - a, d = r - f;
  return nu(s, function(y) {
    return f + ((y - a) / h * d || 0);
  });
}, Qp = function _(a, c, f, r) {
  var s = isNaN(a + c) ? 0 : function(D) {
    return (1 - D) * a + D * c;
  };
  if (!s) {
    var h = pe(a), d = {}, y, g, v, p, b;
    if (f === !0 && (r = 1) && (f = null), h)
      a = {
        p: a
      }, c = {
        p: c
      };
    else if (Ne(a) && !Ne(c)) {
      for (v = [], p = a.length, b = p - 2, g = 1; g < p; g++)
        v.push(_(a[g - 1], a[g]));
      p--, s = function(U) {
        U *= p;
        var T = Math.min(b, ~~U);
        return v[T](U - T);
      }, f = c;
    } else r || (a = Ra(Ne(a) ? [] : {}, a));
    if (!v) {
      for (y in c)
        a0.call(d, a, y, "get", c[y]);
      s = function(U) {
        return r0(U, d) || (h ? a.p : a);
      };
    }
  }
  return nu(f, s);
}, Im = function(a, c, f) {
  var r = a.labels, s = Al, h, d, y;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (y = h, s = d);
  return y;
}, ol = function(a, c, f) {
  var r = a.vars, s = r[c], h = Jt, d = a._ctx, y, g, v;
  if (s)
    return y = r[c + "Params"], g = r.callbackScope || a, f && In.length && Uc(), d && (Jt = d), v = y ? s.apply(g, y) : s.call(g), Jt = h, v;
}, Bi = function(a) {
  return tu(a), a.scrollTrigger && a.scrollTrigger.kill(!!Me), a.progress() < 1 && ol(a, "onInterrupt"), a;
}, Da, Lv = [], Xv = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Io() || a.headless) {
      var c = a.name, f = le(a), r = c && !f && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Vi,
        render: r0,
        add: a0,
        kill: fS,
        modifier: iS,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: c0,
        aliases: {},
        register: 0
      };
      if (wa(), a !== r) {
        if (rl[c])
          return;
        ml(r, ml(Hc(a, s), h)), Ra(r.prototype, Ra(s, Hc(a, h))), rl[r.prop = c] = r, a.targetTest && (Cc.push(r), e0[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      Ev(c, r), a.register && a.register(We, r, Fe);
    } else
      Lv.push(a);
}, Lt = 255, Yi = {
  aqua: [0, Lt, Lt],
  lime: [0, Lt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Lt],
  navy: [0, 0, 128],
  white: [Lt, Lt, Lt],
  olive: [128, 128, 0],
  yellow: [Lt, Lt, 0],
  orange: [Lt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Lt, 0, 0],
  pink: [Lt, 192, 203],
  cyan: [0, Lt, Lt],
  transparent: [Lt, Lt, Lt, 0]
}, Mo = function(a, c, f) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? c + (f - c) * a * 6 : a < 0.5 ? f : a * 3 < 2 ? c + (f - c) * (2 / 3 - a) * 6 : c) * Lt + 0.5 | 0;
}, jv = function(a, c, f) {
  var r = a ? yn(a) ? [a >> 16, a >> 8 & Lt, a & Lt] : 0 : Yi.black, s, h, d, y, g, v, p, b, D, U;
  if (!r) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Yi[a])
      r = Yi[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + s + s + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return r = parseInt(a.substr(1, 6), 16), [r >> 16, r >> 8 & Lt, r & Lt, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), r = [a >> 16, a >> 8 & Lt, a & Lt];
    } else if (a.substr(0, 3) === "hsl") {
      if (r = U = a.match(Jm), !c)
        y = +r[0] % 360 / 360, g = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (g + 1) : v + g - v * g, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = Mo(y + 1 / 3, s, h), r[1] = Mo(y, s, h), r[2] = Mo(y - 1 / 3, s, h);
      else if (~a.indexOf("="))
        return r = a.match(pv), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = a.match(Jm) || Yi.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Lt, h = r[1] / Lt, d = r[2] / Lt, p = Math.max(s, h, d), b = Math.min(s, h, d), v = (p + b) / 2, p === b ? y = g = 0 : (D = p - b, g = v > 0.5 ? D / (2 - p - b) : D / (p + b), y = p === s ? (h - d) / D + (h < d ? 6 : 0) : p === h ? (d - s) / D + 2 : (s - h) / D + 4, y *= 60), r[0] = ~~(y + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, Vv = function(a) {
  var c = [], f = [], r = -1;
  return a.split(Pn).forEach(function(s) {
    var h = s.match(Ma) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Pm = function(a, c, f) {
  var r = "", s = (a + r).match(Pn), h = c ? "hsla(" : "rgba(", d = 0, y, g, v, p;
  if (!s)
    return a;
  if (s = s.map(function(b) {
    return (b = jv(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (v = Vv(a), y = f.c, y.join(r) !== v.c.join(r)))
    for (g = a.replace(Pn, "1").split(Ma), p = g.length - 1; d < p; d++)
      r += g[d] + (~y.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : f).shift());
  if (!g)
    for (g = a.split(Pn), p = g.length - 1; d < p; d++)
      r += g[d] + s[d];
  return r + g[p];
}, Pn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Yi)
    _ += "|" + a + "\\b";
  return new RegExp(_ + ")", "gi");
})(), Zp = /hsl[a]?\(/, Qv = function(a) {
  var c = a.join(" "), f;
  if (Pn.lastIndex = 0, Pn.test(c))
    return f = Zp.test(c), a[1] = Pm(a[1], f), a[0] = Pm(a[0], f, Vv(a[1])), !0;
}, Zi, sl = (function() {
  var _ = Date.now, a = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], y, g, v, p, b, D, U = function T(N) {
    var G = _() - r, Y = N === !0, j, V, q, J;
    if ((G > a || G < 0) && (f += G - c), r += G, q = r - f, j = q - h, (j > 0 || Y) && (J = ++p.frame, b = q - p.time * 1e3, p.time = q = q / 1e3, h += j + (j >= s ? 0 : s - j), V = 1), Y || (y = g(T)), V)
      for (D = 0; D < d.length; D++)
        d[D](q, b, J, N);
  };
  return p = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(N) {
      return b / (1e3 / (N || 60));
    },
    wake: function() {
      Tv && (!Yo && Io() && (Jl = Yo = window, Po = Jl.document || {}, _l.gsap = We, (Jl.gsapVersions || (Jl.gsapVersions = [])).push(We.version), bv(Rc || Jl.GreenSockGlobals || !Jl.gsap && Jl || {}), Lv.forEach(Xv)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, y && p.sleep(), g = v || function(N) {
        return setTimeout(N, h - p.time * 1e3 + 1 | 0);
      }, Zi = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(y), Zi = 0, g = Vi;
    },
    lagSmoothing: function(N, G) {
      a = N || 1 / 0, c = Math.min(G || 33, a);
    },
    fps: function(N) {
      s = 1e3 / (N || 240), h = p.time * 1e3 + s;
    },
    add: function(N, G, Y) {
      var j = G ? function(V, q, J, B) {
        N(V, q, J, B), p.remove(j);
      } : N;
      return p.remove(N), d[Y ? "unshift" : "push"](j), wa(), j;
    },
    remove: function(N, G) {
      ~(G = d.indexOf(N)) && d.splice(G, 1) && D >= G && D--;
    },
    _listeners: d
  }, p;
})(), wa = function() {
  return !Zi && sl.wake();
}, Et = {}, Kp = /^[\d.\-M][\d.\-,\s]/, Jp = /["']/g, Fp = function(a) {
  for (var c = {}, f = a.substr(1, a.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, y, g; s < h; s++)
    y = f[s], d = s !== h - 1 ? y.lastIndexOf(",") : y.length, g = y.substr(0, d), c[r] = isNaN(g) ? g.replace(Jp, "").trim() : +g, r = y.substr(d + 1).trim();
  return c;
}, kp = function(a) {
  var c = a.indexOf("(") + 1, f = a.indexOf(")"), r = a.indexOf("(", c);
  return a.substring(c, ~r && r < f ? a.indexOf(")", f + 1) : f);
}, Wp = function(a) {
  var c = (a + "").split("("), f = Et[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~a.indexOf("{") ? [Fp(c[1])] : kp(a).split(",").map(Mv)) : Et._CE && Kp.test(a) ? Et._CE("", a) : f;
}, $p = function(a) {
  return function(c) {
    return 1 - a(1 - c);
  };
}, Hu = function(a, c) {
  return a && (le(a) ? a : Et[a] || Wp(a)) || c;
}, Bu = function(a, c, f, r) {
  f === void 0 && (f = function(y) {
    return 1 - c(1 - y);
  }), r === void 0 && (r = function(y) {
    return y < 0.5 ? c(y * 2) / 2 : 1 - c((1 - y) * 2) / 2;
  });
  var s = {
    easeIn: c,
    easeOut: f,
    easeInOut: r
  }, h;
  return Je(a, function(d) {
    Et[d] = _l[d] = s, Et[h = d.toLowerCase()] = f;
    for (var y in s)
      Et[h + (y === "easeIn" ? ".in" : y === "easeOut" ? ".out" : ".inOut")] = Et[d + "." + y] = s[y];
  }), s;
}, Zv = function(a) {
  return function(c) {
    return c < 0.5 ? (1 - a(1 - c * 2)) / 2 : 0.5 + a((c - 0.5) * 2) / 2;
  };
}, Do = function _(a, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (a ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / Bo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * Tp((v - h) * s) + 1;
  }, y = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : Zv(d);
  return s = Bo / s, y.config = function(g, v) {
    return _(a, g, v);
  }, y;
}, xo = function _(a, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = a === "out" ? f : a === "in" ? function(s) {
    return 1 - f(1 - s);
  } : Zv(f);
  return r.config = function(s) {
    return _(a, s);
  }, r;
};
Je("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, a) {
  var c = a < 5 ? a + 1 : a;
  Bu(_ + ",Power" + (c - 1), a ? function(f) {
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
Bu("Elastic", Do("in"), Do("out"), Do());
(function(_, a) {
  var c = 1 / a, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / a, 2) + 0.75 : d < r ? _ * (d -= 2.25 / a) * d + 0.9375 : _ * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Bu("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
Bu("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Bu("Circ", function(_) {
  return -(yv(1 - _ * _) - 1);
});
Bu("Sine", function(_) {
  return _ === 1 ? 1 : -Sp(_ * gp) + 1;
});
Bu("Back", xo("in"), xo("out"), xo());
Et.SteppedEase = Et.steps = _l.SteppedEase = {
  config: function(a, c) {
    a === void 0 && (a = 1);
    var f = 1 / a, r = a + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Yt;
    return function(d) {
      return ((r * Wi(0, h, d) | 0) + s) * f;
    };
  }
};
Xi.ease = Et["quad.out"];
Je("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return l0 += _ + "," + _ + "Params,";
});
var Kv = function(a, c) {
  this.id = pp++, a._gsap = this, this.target = a, this.harness = c, this.get = c ? c.get : zv, this.set = c ? c.getSetter : c0;
}, Ki = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, Ha(this, +c.duration, 1, 1), this.data = c.data, Jt && (this._ctx = Jt, Jt.data.push(this)), Zi || sl.wake();
  }
  var a = _.prototype;
  return a.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, a.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, Ha(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(f, r) {
    if (wa(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Vc(this, f), !s._dp || s.parent || Cv(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Fl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Yt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), Av(this, f, r)), this;
  }, a.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Wm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, a.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Wm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? Ua(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Yt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? wc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Yt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Wi(-Math.abs(this._delay), d, s), r !== !1), jc(this), Np(this);
  }, a.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        wa(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Yt, h;
        if (s)
          for (this._tTime -= Yt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Yt) {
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
      this._start = kt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && Fl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(f) {
    return this._start + (Ke(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? wc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, a.revert = function(f) {
    f === void 0 && (f = Mp);
    var r = Me;
    return Me = f, u0(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), Me = r, this;
  }, a.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, a.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, $m(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, $m(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, a.seek = function(f, r) {
    return this.totalTime(zl(this, f), Ke(r));
  }, a.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, Ke(r)), this._dur || (this._zTime = -Yt), this;
  }, a.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, a.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, a.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Yt : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Yt, this;
  }, a.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Yt);
  }, a.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, a.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = le(f) ? f : Dv, y = function() {
        var v = r.then;
        r.then = null, s && s(), le(d) && (d = d(r)) && (d.then || d === r) && (r.then = v), h(d), r.then = v;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? y() : r._prom = y;
    });
  }, a.kill = function() {
    Bi(this);
  }, _;
})();
ml(Ki.prototype, {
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
  _zTime: -Yt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Ze = /* @__PURE__ */ (function(_) {
  vv(a, _);
  function a(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = Ke(f.sortChildren), Wt && Fl(f.parent || Wt, mn(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && Nv(mn(s), f.scrollTrigger), s;
  }
  var c = a.prototype;
  return c.to = function(r, s, h) {
    return Gi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Gi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Gi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, qi(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new oe(r, s, zl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Fl(this, oe.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, y, g, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = v, h.parent = this, new oe(r, h, zl(this, y)), this;
  }, c.staggerFrom = function(r, s, h, d, y, g, v) {
    return h.runBackwards = 1, qi(h).immediateRender = Ke(h.immediateRender), this.staggerTo(r, s, h, d, y, g, v);
  }, c.staggerFromTo = function(r, s, h, d, y, g, v, p) {
    return d.startAt = h, qi(d).immediateRender = Ke(d.immediateRender), this.staggerTo(r, s, d, y, g, v, p);
  }, c.render = function(r, s, h) {
    var d = this._time, y = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, v = r <= 0 ? 0 : kt(r), p = this._zTime < 0 != r < 0 && (this._initted || !g), b, D, U, T, N, G, Y, j, V, q, J, B;
    if (this !== Wt && v > y && r >= 0 && (v = y), v !== this._tTime || h || p) {
      if (d !== this._time && g && (v += this._time - d, r += this._time - d), b = v, V = this._start, j = this._ts, G = !j, p && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (J = this._yoyo, N = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(N * 100 + r, s, h);
        if (b = kt(v % N), v === y ? (T = this._repeat, b = g) : (q = kt(v / N), T = ~~q, T && T === q && (b = g, T--), b > g && (b = g)), q = Ua(this._tTime, N), !d && this._tTime && q !== T && this._tTime - q * N - this._dur <= 0 && (q = T), J && T & 1 && (b = g - b, B = 1), T !== q && !this._lock) {
          var X = J && q & 1, Z = X === (J && T & 1);
          if (T < q && (X = !X), d = X ? 0 : v % g ? g : v, this._lock = 1, this.render(d || (B ? 0 : kt(T * N)), s, !g)._lock = 0, this._tTime = v, !s && this.parent && ol(this, "onRepeat"), this.vars.repeatRefresh && !B && (this.invalidate()._lock = 1, q = T), d && d !== this._time || G !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, y = this._tDur, Z && (this._lock = 2, d = X ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !B && this.invalidate()), this._lock = 0, !this._ts && !G)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (Y = wp(this, kt(d), kt(b)), Y && (v -= b - (b = Y._start))), this._tTime = v, this._time = b, this._act = !!j, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && g && !s && !q && (ol(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || b >= D._start) && D._ts && Y !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (b - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (b - D._start) * D._ts, s, h), b !== this._time || !this._ts && !G) {
              Y = 0, U && (v += this._zTime = -Yt);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var lt = r < 0 ? r : b; D; ) {
          if (U = D._prev, (D._act || lt <= D._end) && D._ts && Y !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (lt - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (lt - D._start) * D._ts, s, h || Me && u0(D)), b !== this._time || !this._ts && !G) {
              Y = 0, U && (v += this._zTime = lt ? -Yt : Yt);
              break;
            }
          }
          D = U;
        }
      }
      if (Y && !s && (this.pause(), Y.render(b >= d ? 0 : -Yt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = V, jc(this), this.render(r, s, h);
      this._onUpdate && !s && ol(this, "onUpdate", !0), (v === y && this._tTime >= this.totalDuration() || !v && d) && (V === this._start || Math.abs(j) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (v === y && this._ts > 0 || !v && this._ts < 0) && tu(this, 1), !s && !(r < 0 && !d) && (v || d || !y) && (ol(this, v === y && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < y && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (yn(s) || (s = zl(this, s, r)), !(r instanceof Ki)) {
      if (Ne(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (pe(r))
        return this.addLabel(r, s);
      if (le(r))
        r = oe.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Fl(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -Al);
    for (var y = [], g = this._first; g; )
      g._start >= d && (g instanceof oe ? s && y.push(g) : (h && y.push(g), r && y.push.apply(y, g.getChildren(!0, s, h)))), g = g._next;
    return y;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return pe(r) ? this.removeLabel(r) : le(r) ? this.killTweensOf(r) : (r.parent === this && Xc(this, r), r === this._recent && (this._recent = this._last), Uu(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = kt(sl.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = zl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = oe.delayedCall(0, s || Vi, h);
    return d.data = "isPause", this._hasPause = 1, Fl(this, d, zl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = zl(this, r); s; )
      s._start === r && s.data === "isPause" && tu(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), y = d.length; y--; )
      kn !== d[y] && d[y].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = Ml(r), y = this._first, g = yn(s), v; y; )
      y instanceof oe ? Dp(y._targets, d) && (g ? (!kn || y._initted && y._ts) && y.globalTime(0) <= s && y.globalTime(y.totalDuration()) > s : !s || y.isActive()) && h.push(y) : (v = y.getTweensOf(d, s)).length && h.push.apply(h, v), y = y._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = zl(h, r), y = s, g = y.startAt, v = y.onStart, p = y.onStartParams, b = y.immediateRender, D, U = oe.to(h, ml({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Yt,
      onStart: function() {
        if (h.pause(), !D) {
          var N = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== N && Ha(U, N, 0, 1).render(U._time, !0, !0), D = 1;
        }
        v && v.apply(U, p || []);
      }
    }, s));
    return b ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, ml({
      startAt: {
        time: zl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), Im(this, zl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), Im(this, zl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Yt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, y = this.labels, g;
    for (r = kt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in y)
        y[g] >= h && (y[g] += r);
    return Uu(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), Uu(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, y = Al, g, v, p;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (p = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), v = d._start, v > y && h._sort && d._ts && !h._lock ? (h._lock = 1, Fl(h, d, v - d._delay, 1)._lock = 0) : y = v, v < 0 && d._ts && (s -= v, (!p && !h._dp || p && p.smoothChildTiming) && (h._start += kt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), y = 0), d._end > s && d._ts && (s = d._end), d = g;
      Ha(h, h === Wt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(r) {
    if (Wt._ts && (Av(Wt, wc(r, Wt)), Ov = sl.frame), sl.frame >= Fm) {
      Fm += dl.autoSleep || 120;
      var s = Wt._first;
      if ((!s || !s._ts) && dl.autoSleep && sl._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || sl.sleep();
      }
    }
  }, a;
})(Ki);
ml(Ze.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var Ip = function(a, c, f, r, s, h, d) {
  var y = new Fe(this._pt, a, c, 0, 1, $v, null, s), g = 0, v = 0, p, b, D, U, T, N, G, Y;
  for (y.b = f, y.e = r, f += "", r += "", (G = ~r.indexOf("random(")) && (r = Qi(r)), h && (Y = [f, r], h(Y, a, c), f = Y[0], r = Y[1]), b = f.match(zo) || []; p = zo.exec(r); )
    U = p[0], T = r.substring(g, p.index), D ? D = (D + 1) % 5 : T.substr(-5) === "rgba(" && (D = 1), U !== b[v++] && (N = parseFloat(b[v - 1]) || 0, y._pt = {
      _next: y._pt,
      p: T || v === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: N,
      c: U.charAt(1) === "=" ? xa(N, U) - N : parseFloat(U) - N,
      m: D && D < 4 ? Math.round : 0
    }, g = zo.lastIndex);
  return y.c = g < r.length ? r.substring(g, r.length) : "", y.fp = d, (Sv.test(r) || G) && (y.e = 0), this._pt = y, y;
}, a0 = function(a, c, f, r, s, h, d, y, g, v) {
  le(r) && (r = r(s || 0, a, h));
  var p = a[c], b = f !== "get" ? f : le(p) ? g ? a[c.indexOf("set") || !le(a["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : a[c]() : p, D = le(p) ? g ? nS : kv : f0, U;
  if (pe(r) && (~r.indexOf("random(") && (r = Qi(r)), r.charAt(1) === "=" && (U = xa(b, r) + (Ce(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Vo)
    return !isNaN(b * r) && r !== "" ? (U = new Fe(this._pt, a, c, +b || 0, r - (b || 0), typeof p == "boolean" ? aS : Wv, 0, D), g && (U.fp = g), d && U.modifier(d, this, a), this._pt = U) : (!p && !(c in a) && t0(c, r), Ip.call(this, a, c, b, r, D, y || dl.stringFilter, g));
}, Pp = function(a, c, f, r, s) {
  if (le(a) && (a = Li(a, s, c, f, r)), !Wl(a) || a.style && a.nodeType || Ne(a) || gv(a))
    return pe(a) ? Li(a, s, c, f, r) : a;
  var h = {}, d;
  for (d in a)
    h[d] = Li(a[d], s, c, f, r);
  return h;
}, Jv = function(a, c, f, r, s, h) {
  var d, y, g, v;
  if (rl[a] && (d = new rl[a]()).init(s, d.rawVars ? c[a] : Pp(c[a], r, s, h, f), f, r, h) !== !1 && (f._pt = y = new Fe(f._pt, s, a, 0, 1, d.render, d, 0, d.priority), f !== Da))
    for (g = f._ptLookup[f._targets.indexOf(s)], v = d._props.length; v--; )
      g[d._props[v]] = y;
  return d;
}, kn, Vo, i0 = function _(a, c, f) {
  var r = a.vars, s = r.ease, h = r.startAt, d = r.immediateRender, y = r.lazy, g = r.onUpdate, v = r.runBackwards, p = r.yoyoEase, b = r.keyframes, D = r.autoRevert, U = a._dur, T = a._startAt, N = a._targets, G = a.parent, Y = G && G.data === "nested" ? G.vars.targets : N, j = a._overwrite === "auto" && !Wo, V = a.timeline, q = r.easeReverse || p, J, B, X, Z, lt, mt, dt, ot, Mt, ht, Q, k, I;
  if (V && (!b || !s) && (s = "none"), a._ease = Hu(s, Xi.ease), a._rEase = q && (Hu(q) || a._ease), a._from = !V && !!r.runBackwards, a._from && (a.ratio = 1), !V || b && !r.stagger) {
    if (ot = N[0] ? Ru(N[0]).harness : 0, k = ot && r[ot.prop], J = Hc(r, e0), T && (T._zTime < 0 && T.progress(1), c < 0 && v && d && !D ? T.render(-1, !0) : T.revert(v && U ? xc : Ap), T._lazy = 0), h) {
      if (tu(a._startAt = oe.set(N, ml({
        data: "isStart",
        overwrite: !1,
        parent: G,
        immediateRender: !0,
        lazy: !T && Ke(y),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return ol(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Me || !d && !D) && a._startAt.revert(xc), d && U && c <= 0 && f <= 0) {
        c && (a._zTime = c);
        return;
      }
    } else if (v && U && !T) {
      if (c && (d = !1), X = ml({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && Ke(y),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: G
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), k && (X[ot.prop] = k), tu(a._startAt = oe.set(N, X)), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (Me ? a._startAt.revert(xc) : a._startAt.render(-1, !0)), a._zTime = c, !d)
        _(a._startAt, Yt, Yt);
      else if (!c)
        return;
    }
    for (a._pt = a._ptCache = 0, y = U && Ke(y) || y && !U, B = 0; B < N.length; B++) {
      if (lt = N[B], dt = lt._gsap || n0(N)[B]._gsap, a._ptLookup[B] = ht = {}, qo[dt.id] && In.length && Uc(), Q = Y === N ? B : Y.indexOf(lt), ot && (Mt = new ot()).init(lt, k || J, a, Q, Y) !== !1 && (a._pt = Z = new Fe(a._pt, lt, Mt.name, 0, 1, Mt.render, Mt, 0, Mt.priority), Mt._props.forEach(function(ft) {
        ht[ft] = Z;
      }), Mt.priority && (mt = 1)), !ot || k)
        for (X in J)
          rl[X] && (Mt = Jv(X, J, a, Q, lt, Y)) ? Mt.priority && (mt = 1) : ht[X] = Z = a0.call(a, lt, X, "get", J[X], Q, Y, 0, r.stringFilter);
      a._op && a._op[B] && a.kill(lt, a._op[B]), j && a._pt && (kn = a, Wt.killTweensOf(lt, ht, a.globalTime(c)), I = !a.parent, kn = 0), a._pt && y && (qo[dt.id] = 1);
    }
    mt && Iv(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !I, b && c <= 0 && V.render(Al, !0, !0);
}, tS = function(a, c, f, r, s, h, d, y) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[c], v, p, b, D;
  if (!g)
    for (g = a._ptCache[c] = [], b = a._ptLookup, D = a._targets.length; D--; ) {
      if (v = b[D][c], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== c && v.fp !== c; )
          v = v._next;
      if (!v)
        return Vo = 1, a.vars[c] = "+=0", i0(a, d), Vo = 0, y ? ji(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(v);
    }
  for (D = g.length; D--; )
    p = g[D], v = p._pt || p, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = f - v.s, p.e && (p.e = ae(f) + Ce(p.e)), p.b && (p.b = v.s + Ce(p.b));
}, eS = function(a, c) {
  var f = a[0] ? Ru(a[0]).harness : 0, r = f && f.aliases, s, h, d, y;
  if (!r)
    return c;
  s = Ra({}, c);
  for (h in r)
    if (h in s)
      for (y = r[h].split(","), d = y.length; d--; )
        s[y[d]] = s[h];
  return s;
}, lS = function(a, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (Ne(c))
    d = f[a] || (f[a] = []), c.forEach(function(y, g) {
      return d.push({
        t: g / (c.length - 1) * 100,
        v: y,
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
}, Li = function(a, c, f, r, s) {
  return le(a) ? a.call(c, f, r, s) : pe(a) && ~a.indexOf("random(") ? Qi(a) : a;
}, Yc = l0 + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Fv = {};
Je(Yc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Fv[_] = 1;
});
Yc = Yc.split(",");
var oe = /* @__PURE__ */ (function(_) {
  vv(a, _);
  function a(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : qi(r)) || this;
    var y = d.vars, g = y.duration, v = y.delay, p = y.immediateRender, b = y.stagger, D = y.overwrite, U = y.keyframes, T = y.defaults, N = y.scrollTrigger, G = r.parent || Wt, Y = (Ne(f) || gv(f) ? yn(f[0]) : "length" in r) ? [f] : Ml(f), j, V, q, J, B, X, Z, lt;
    if (d._targets = Y.length ? n0(Y) : ji("GSAP target " + f + " not found. https://gsap.com", !dl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || b || zc(g) || zc(v)) {
      r = d.vars;
      var mt = r.easeReverse || r.yoyoEase;
      if (j = d.timeline = new Ze({
        data: "nested",
        defaults: T || {},
        targets: G && G.data === "nested" ? G.vars.targets : Y
      }), j.kill(), j.parent = j._dp = mn(d), j._start = 0, b || zc(g) || zc(v)) {
        if (J = Y.length, Z = b && wv(b), Wl(b))
          for (B in b)
            ~Yc.indexOf(B) && (lt || (lt = {}), lt[B] = b[B]);
        for (V = 0; V < J; V++)
          q = Hc(r, Fv), q.stagger = 0, mt && (q.easeReverse = mt), lt && Ra(q, lt), X = Y[V], q.duration = +Li(g, mn(d), V, X, Y), q.delay = (+Li(v, mn(d), V, X, Y) || 0) - d._delay, !b && J === 1 && q.delay && (d._delay = v = q.delay, d._start += v, q.delay = 0), j.to(X, q, Z ? Z(V, X, Y) : 0), j._ease = Et.none;
        j.duration() ? g = v = 0 : d.timeline = 0;
      } else if (U) {
        qi(ml(j.vars.defaults, {
          ease: "none"
        })), j._ease = Hu(U.ease || r.ease || "none");
        var dt = 0, ot, Mt, ht;
        if (Ne(U))
          U.forEach(function(Q) {
            return j.to(Y, Q, ">");
          }), j.duration();
        else {
          q = {};
          for (B in U)
            B === "ease" || B === "easeEach" || lS(B, U[B], q, U.easeEach);
          for (B in q)
            for (ot = q[B].sort(function(Q, k) {
              return Q.t - k.t;
            }), dt = 0, V = 0; V < ot.length; V++)
              Mt = ot[V], ht = {
                ease: Mt.e,
                duration: (Mt.t - (V ? ot[V - 1].t : 0)) / 100 * g
              }, ht[B] = Mt.v, j.to(Y, ht, dt), dt += ht.duration;
          j.duration() < g && j.to({}, {
            duration: g - j.duration()
          });
        }
      }
      g || d.duration(g = j.duration());
    } else
      d.timeline = 0;
    return D === !0 && !Wo && (kn = mn(d), Wt.killTweensOf(Y), kn = 0), Fl(G, mn(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (p || !g && !U && d._start === kt(G._time) && Ke(p) && Rp(mn(d)) && G.data !== "nested") && (d._tTime = -Yt, d.render(Math.max(0, -v) || 0)), N && Nv(mn(d), N), d;
  }
  var c = a.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, y = this._tDur, g = this._dur, v = r < 0, p = r > y - Yt && !v ? y : r < Yt ? 0 : r, b, D, U, T, N, G, Y, j;
    if (!g)
      Hp(this, r, s, h);
    else if (p !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = p, j = this.timeline, this._repeat) {
        if (T = g + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(T * 100 + r, s, h);
        if (b = kt(p % T), p === y ? (U = this._repeat, b = g) : (N = kt(p / T), U = ~~N, U && U === N ? (b = g, U--) : b > g && (b = g)), G = this._yoyo && U & 1, G && (b = g - b), N = Ua(this._tTime, T), b === d && !h && this._initted && U === N)
          return this._tTime = p, this;
        U !== N && this.vars.repeatRefresh && !G && !this._lock && b !== T && this._initted && (this._lock = h = 1, this.render(kt(T * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Rv(this, v ? r : b, h, s, p))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== N))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var V = b < d;
        if (V !== this._inv) {
          var q = V ? d : g - d;
          this._inv = V, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = q ? (V ? -1 : 1) / q : 0, this._invScale = V ? -this.ratio : 1 - this.ratio, this._invEase = V ? this._rEase : this._ease;
        }
        this.ratio = Y = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = Y = this._ease(b / g);
      if (this._from && (this.ratio = Y = 1 - Y), this._tTime = p, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && p && !s && !N && (ol(this, "onStart"), this._tTime !== p))
        return this;
      for (D = this._pt; D; )
        D.r(Y, D.d), D = D._next;
      j && j.render(r < 0 ? r : j._dur * j._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && Go(this, r, s, h), ol(this, "onUpdate")), this._repeat && U !== N && this.vars.onRepeat && !s && this.parent && ol(this, "onRepeat"), (p === this._tDur || !p) && this._tTime === p && (v && !this._onUpdate && Go(this, r, !0, !0), (r || !g) && (p === this._tDur && this._ts > 0 || !p && this._ts < 0) && tu(this, 1), !s && !(v && !d) && (p || d || G) && (ol(this, p === y ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < y && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, y) {
    Zi || sl.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || i0(this, g), v = this._ease(g / this._dur), tS(this, r, s, h, d, v, g, y) ? this.resetTo(r, s, h, d, 1) : (Vc(this, 0), this.parent || xv(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Bi(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Me), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, kn && kn.vars.overwrite !== !0)._first || Bi(this), this.parent && h !== this.timeline.totalDuration() && Ha(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, y = r ? Ml(r) : d, g = this._ptLookup, v = this._pt, p, b, D, U, T, N, G;
    if ((!s || s === "all") && Cp(d, y))
      return s === "all" && (this._pt = 0), Bi(this);
    for (p = this._op = this._op || [], s !== "all" && (pe(s) && (T = {}, Je(s, function(Y) {
      return T[Y] = 1;
    }), s = T), s = eS(d, s)), G = d.length; G--; )
      if (~y.indexOf(d[G])) {
        b = g[G], s === "all" ? (p[G] = s, U = b, D = {}) : (D = p[G] = p[G] || {}, U = s);
        for (T in U)
          N = b && b[T], N && ((!("kill" in N.d) || N.d.kill(T) === !0) && Xc(this, N, "_pt"), delete b[T]), D !== "all" && (D[T] = 1);
      }
    return this._initted && !this._pt && v && Bi(this), this;
  }, a.to = function(r, s) {
    return new a(r, s, arguments[2]);
  }, a.from = function(r, s) {
    return Gi(1, arguments);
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
    return Gi(2, arguments);
  }, a.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new a(r, s);
  }, a.killTweensOf = function(r, s, h) {
    return Wt.killTweensOf(r, s, h);
  }, a;
})(Ki);
ml(oe.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Je("staggerTo,staggerFrom,staggerFromTo", function(_) {
  oe[_] = function() {
    var a = new Ze(), c = Lo.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), a[_].apply(a, c);
  };
});
var f0 = function(a, c, f) {
  return a[c] = f;
}, kv = function(a, c, f) {
  return a[c](f);
}, nS = function(a, c, f, r) {
  return a[c](r.fp, f);
}, uS = function(a, c, f) {
  return a.setAttribute(c, f);
}, c0 = function(a, c) {
  return le(a[c]) ? kv : $o(a[c]) && a.setAttribute ? uS : f0;
}, Wv = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e6) / 1e6, c);
}, aS = function(a, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * a), c);
}, $v = function(a, c) {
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
}, r0 = function(a, c) {
  for (var f = c._pt; f; )
    f.r(a, f.d), f = f._next;
}, iS = function(a, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(a, c, f), s = h;
}, fS = function(a) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === a && !c.op || c.op === a ? Xc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, cS = function(a, c, f, r) {
  r.mSet(a, c, r.m.call(r.tween, f, r.mt), r);
}, Iv = function(a) {
  for (var c = a._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  a._pt = s;
}, Fe = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, y, g, v) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Wv, this.d = y || this, this.set = g || f0, this.pr = v || 0, this._next = c, c && (c._prev = this);
  }
  var a = _.prototype;
  return a.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = cS, this.m = f, this.mt = s, this.tween = r;
  }, _;
})();
Je(l0 + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return e0[_] = 1;
});
_l.TweenMax = _l.TweenLite = oe;
_l.TimelineLite = _l.TimelineMax = Ze;
Wt = new Ze({
  sortChildren: !1,
  defaults: Xi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
dl.stringFilter = Qv;
var wu = [], Nc = {}, rS = [], tv = 0, sS = 0, Co = function(a) {
  return (Nc[a] || rS).map(function(c) {
    return c();
  });
}, Ji = function() {
  var a = Date.now(), c = [];
  a - tv > 2 && (Co("matchMediaInit"), wu.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, y, g;
    for (d in r)
      h = Jl.matchMedia(r[d]).matches, h && (y = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), y && c.push(f));
  }), Co("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), tv = a, Co("matchMedia"));
}, Pv = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && Xo(f), this.data = [], this._r = [], this.isReverted = !1, this.id = sS++, c && this.add(c);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    le(f) && (s = r, r = f, f = le);
    var h = this, d = function() {
      var g = Jt, v = h.selector, p;
      return g && g !== h && g.data.push(h), s && (h.selector = Xo(s)), Jt = h, p = r.apply(h, arguments), le(p) && h._r.push(p), Jt = g, h.selector = v, h.isReverted = !1, p;
    };
    return h.last = d, f === le ? d(h, function(y) {
      return h.add(null, y);
    }) : f ? h[f] = d : d;
  }, a.ignore = function(f) {
    var r = Jt;
    Jt = null, f(this), Jt = r;
  }, a.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof oe && !(r.parent && r.parent.data === "nested") && f.push(r);
    }), f;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(f, r) {
    var s = this;
    if (f ? (function() {
      for (var d = s.getTweens(), y = s.data.length, g; y--; )
        g = s.data[y], g.data === "isFlip" && (g.revert(), g.getChildren(!0, !0, !1).forEach(function(v) {
          return d.splice(d.indexOf(v), 1);
        }));
      for (d.map(function(v) {
        return {
          g: v._dur || v._delay || v._sat && !v._sat.vars.immediateRender ? v.globalTime(0) : -1 / 0,
          t: v
        };
      }).sort(function(v, p) {
        return p.g - v.g || -1 / 0;
      }).forEach(function(v) {
        return v.t.revert(f);
      }), y = s.data.length; y--; )
        g = s.data[y], g instanceof Ze ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof oe) && g.revert && g.revert(f);
      s._r.forEach(function(v) {
        return v(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = wu.length; h--; )
        wu[h].id === this.id && wu.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Ji) : d.removeEventListener("change", Ji);
      }), this._mqs = null;
    }
  }, a.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), oS = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, Jt && Jt.data.push(this);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    Wl(f) || (f = {
      matches: f
    });
    var h = new Pv(0, s || this.scope), d = h.conditions = {}, y, g, v;
    Jt && !h.selector && (h.selector = Jt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? v = 1 : (y = Jl.matchMedia(f[g]), y && (wu.indexOf(h) < 0 && wu.push(h), (d[g] = y.matches) && (v = 1), y.addListener ? y.addListener(Ji) : y.addEventListener("change", Ji), (h._mqs || (h._mqs = [])).push(y)));
    return v && r(h, function(p) {
      return h.add(null, p);
    }), this;
  }, a.revert = function(f) {
    this.kill(f || {});
  }, a.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, _;
})(), qc = {
  registerPlugin: function() {
    for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return Xv(r);
    });
  },
  timeline: function(a) {
    return new Ze(a);
  },
  getTweensOf: function(a, c) {
    return Wt.getTweensOf(a, c);
  },
  getProperty: function(a, c, f, r) {
    pe(a) && (a = Ml(a)[0]);
    var s = Ru(a || {}).get, h = f ? Dv : Mv;
    return f === "native" && (f = ""), a && (c ? h((rl[c] && rl[c].get || s)(a, c, f, r)) : function(d, y, g) {
      return h((rl[d] && rl[d].get || s)(a, d, y, g));
    });
  },
  quickSetter: function(a, c, f) {
    if (a = Ml(a), a.length > 1) {
      var r = a.map(function(v) {
        return We.quickSetter(v, c, f);
      }), s = r.length;
      return function(v) {
        for (var p = s; p--; )
          r[p](v);
      };
    }
    a = a[0] || {};
    var h = rl[c], d = Ru(a), y = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(v) {
      var p = new h();
      Da._pt = 0, p.init(a, f ? v + f : v, Da, 0, [a]), p.render(1, p), Da._pt && r0(1, Da);
    } : d.set(a, y);
    return h ? g : function(v) {
      return g(a, y, f ? v + f : v, d, 1);
    };
  },
  quickTo: function(a, c, f) {
    var r, s = We.to(a, ml((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(y, g, v) {
      return s.resetTo(c, y, g, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(a) {
    return Wt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = Hu(a.ease, Xi.ease)), km(Xi, a || {});
  },
  config: function(a) {
    return km(dl, a || {});
  },
  registerEffect: function(a) {
    var c = a.name, f = a.effect, r = a.plugins, s = a.defaults, h = a.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !rl[d] && !_l[d] && ji(c + " effect requires " + d + " plugin.");
    }), Ao[c] = function(d, y, g) {
      return f(Ml(d), ml(y || {}, s), g);
    }, h && (Ze.prototype[c] = function(d, y, g) {
      return this.add(Ao[c](d, Wl(y) ? y : (g = y) && {}, this), g);
    });
  },
  registerEase: function(a, c) {
    Et[a] = Hu(c);
  },
  parseEase: function(a, c) {
    return arguments.length ? Hu(a, c) : Et;
  },
  getById: function(a) {
    return Wt.getById(a);
  },
  exportRoot: function(a, c) {
    a === void 0 && (a = {});
    var f = new Ze(a), r, s;
    for (f.smoothChildTiming = Ke(a.smoothChildTiming), Wt.remove(f), f._dp = 0, f._time = f._tTime = Wt._time, r = Wt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof oe && r.vars.onComplete === r._targets[0])) && Fl(f, r, r._start - r._delay), r = s;
    return Fl(Wt, f, 0), f;
  },
  context: function(a, c) {
    return a ? new Pv(a, c) : Jt;
  },
  matchMedia: function(a) {
    return new oS(a);
  },
  matchMediaRefresh: function() {
    return wu.forEach(function(a) {
      var c = a.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && a.revert();
    }) || Ji();
  },
  addEventListener: function(a, c) {
    var f = Nc[a] || (Nc[a] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(a, c) {
    var f = Nc[a], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: jp,
    wrapYoyo: Vp,
    distribute: wv,
    random: Yv,
    snap: Bv,
    normalize: Xp,
    getUnit: Ce,
    clamp: Yp,
    splitColor: jv,
    toArray: Ml,
    selector: Xo,
    mapRange: Gv,
    pipe: Gp,
    unitize: Lp,
    interpolate: Qp,
    shuffle: Hv
  },
  install: bv,
  effects: Ao,
  ticker: sl,
  updateRoot: Ze.updateRoot,
  plugins: rl,
  globalTimeline: Wt,
  core: {
    PropTween: Fe,
    globals: Ev,
    Tween: oe,
    Timeline: Ze,
    Animation: Ki,
    getCache: Ru,
    _removeLinkedListItem: Xc,
    reverting: function() {
      return Me;
    },
    context: function(a) {
      return a && Jt && (Jt.data.push(a), a._ctx = Jt), Jt;
    },
    suppressOverwrites: function(a) {
      return Wo = a;
    }
  }
};
Je("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return qc[_] = oe[_];
});
sl.add(Ze.updateRoot);
Da = qc.to({}, {
  duration: 0
});
var hS = function(a, c) {
  for (var f = a._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, dS = function(a, c) {
  var f = a._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = a._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = hS(h, r)), h && h.modifier && h.modifier(c[r], a, f[s], r));
}, No = function(a, c) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var y, g;
        if (pe(s) && (y = {}, Je(s, function(v) {
          return y[v] = 1;
        }), s = y), c) {
          y = {};
          for (g in s)
            y[g] = c(s[g]);
          s = y;
        }
        dS(d, s);
      };
    }
  };
}, We = qc.registerPlugin({
  name: "attr",
  init: function(a, c, f, r, s) {
    var h, d, y;
    this.tween = f;
    for (h in c)
      y = a.getAttribute(h) || "", d = this.add(a, "setAttribute", (y || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = y, this._props.push(h);
  },
  render: function(a, c) {
    for (var f = c._pt; f; )
      Me ? f.set(f.t, f.p, f.b, f) : f.r(a, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, c) {
    for (var f = c.length; f--; )
      this.add(a, f, a[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, No("roundProps", jo), No("modifiers"), No("snap", Bv)) || qc;
oe.version = Ze.version = We.version = "3.15.1";
Tv = 1;
Io() && wa();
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
var ev, Wn, Ca, s0, Nu, lv, o0, _S = function() {
  return typeof window < "u";
}, gn = {}, Cu = 180 / Math.PI, Na = Math.PI / 180, Aa = Math.atan2, nv = 1e8, h0 = /([A-Z])/g, mS = /(left|right|width|margin|padding|x)/i, vS = /[\s,\(]\S/, kl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Qo = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, yS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, gS = function(a, c) {
  return c.set(c.t, c.p, a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, pS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, SS = function(a, c) {
  var f = c.s + c.c * a;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, t1 = function(a, c) {
  return c.set(c.t, c.p, a ? c.e : c.b, c);
}, e1 = function(a, c) {
  return c.set(c.t, c.p, a !== 1 ? c.b : c.e, c);
}, TS = function(a, c, f) {
  return a.style[c] = f;
}, bS = function(a, c, f) {
  return a.style.setProperty(c, f);
}, ES = function(a, c, f) {
  return a._gsap[c] = f;
}, OS = function(a, c, f) {
  return a._gsap.scaleX = a._gsap.scaleY = f;
}, zS = function(a, c, f, r, s) {
  var h = a._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, AS = function(a, c, f, r, s) {
  var h = a._gsap;
  h[c] = f, h.renderTransform(s, h);
}, $t = "transform", ke = $t + "Origin", MS = function _(a, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (a in gn && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = kl[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return f.tfm[d] = vn(r, d);
      }) : this.tfm[a] = h.x ? h[a] : vn(r, a), a === ke && (this.tfm.zOrigin = h.zOrigin);
    else
      return kl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf($t) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(ke, c, "")), a = $t;
  }
  (s || c) && this.props.push(a, c, s[a]);
}, l1 = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, DS = function() {
  var a = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? c[a[s]](a[s + 2]) : c[a[s]] = a[s + 2] : a[s + 2] ? f[a[s]] = a[s + 2] : f.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(h0, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = o0(), (!s || !s.isStart) && !f[$t] && (l1(f), r.zOrigin && f[ke] && (f[ke] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, n1 = function(a, c) {
  var f = {
    target: a,
    props: [],
    revert: DS,
    save: MS
  };
  return a._gsap || We.core.getCache(a), c && a.style && a.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, u1, Zo = function(a, c) {
  var f = Wn.createElementNS ? Wn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Wn.createElement(a);
  return f && f.style ? f : Wn.createElement(a);
}, hl = function _(a, c, f) {
  var r = getComputedStyle(a);
  return r[c] || r.getPropertyValue(c.replace(h0, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(a, Ba(c) || c, 1) || "";
}, uv = "O,Moz,ms,Ms,Webkit".split(","), Ba = function(a, c, f) {
  var r = c || Nu, s = r.style, h = 5;
  if (a in s && !f)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(uv[h] + a in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? uv[h] : "") + a;
}, Ko = function() {
  _S() && window.document && (ev = window, Wn = ev.document, Ca = Wn.documentElement, Nu = Zo("div") || {
    style: {}
  }, Zo("div"), $t = Ba($t), ke = $t + "Origin", Nu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", u1 = !!Ba("perspective"), o0 = We.core.reverting, s0 = 1);
}, av = function(a) {
  var c = a.ownerSVGElement, f = Zo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = a.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), Ca.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), Ca.removeChild(f), s;
}, iv = function(a, c) {
  for (var f = c.length; f--; )
    if (a.hasAttribute(c[f]))
      return a.getAttribute(c[f]);
}, a1 = function(a) {
  var c, f;
  try {
    c = a.getBBox();
  } catch {
    c = av(a), f = 1;
  }
  return c && (c.width || c.height) || f || (c = av(a)), c && !c.width && !c.x && !c.y ? {
    x: +iv(a, ["x", "cx", "x1"]) || 0,
    y: +iv(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, i1 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && a1(a));
}, eu = function(a, c) {
  if (c) {
    var f = a.style, r;
    c in gn && c !== ke && (c = $t), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(h0, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, $n = function(a, c, f, r, s, h) {
  var d = new Fe(a._pt, c, f, 0, 1, h ? e1 : t1);
  return a._pt = d, d.b = r, d.e = s, a._props.push(f), d;
}, fv = {
  deg: 1,
  rad: 1,
  turn: 1
}, xS = {
  grid: 1,
  flex: 1
}, lu = function _(a, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = Nu.style, y = mS.test(c), g = a.tagName.toLowerCase() === "svg", v = (g ? "client" : "offset") + (y ? "Width" : "Height"), p = 100, b = r === "px", D = r === "%", U, T, N, G;
  if (r === h || !s || fv[r] || fv[h])
    return s;
  if (h !== "px" && !b && (s = _(a, c, f, "px")), G = a.getCTM && i1(a), (D || h === "%") && (gn[c] || ~c.indexOf("adius")))
    return U = G ? a.getBBox()[y ? "width" : "height"] : a[v], ae(D ? s / U * p : s / 100 * U);
  if (d[y ? "width" : "height"] = p + (b ? h : r), T = r !== "rem" && ~c.indexOf("adius") || r === "em" && a.appendChild && !g ? a : a.parentNode, G && (T = (a.ownerSVGElement || {}).parentNode), (!T || T === Wn || !T.appendChild) && (T = Wn.body), N = T._gsap, N && D && N.width && y && N.time === sl.time && !N.uncache)
    return ae(s / N.width * p);
  if (D && (c === "height" || c === "width")) {
    var Y = a.style[c];
    a.style[c] = p + r, U = a[v], Y ? a.style[c] = Y : eu(a, c);
  } else
    (D || h === "%") && !xS[hl(T, "display")] && (d.position = hl(a, "position")), T === a && (d.position = "static"), T.appendChild(Nu), U = Nu[v], T.removeChild(Nu), d.position = "absolute";
  return y && D && (N = Ru(T), N.time = sl.time, N.width = T[v]), ae(b ? U * s / p : U && s ? p / U * s : 0);
}, vn = function(a, c, f, r) {
  var s;
  return s0 || Ko(), c in kl && c !== "transform" && (c = kl[c], ~c.indexOf(",") && (c = c.split(",")[0])), gn[c] && c !== "transform" ? (s = ki(a, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : Lc(hl(a, ke)) + " " + s.zOrigin + "px") : (s = a.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Gc[c] && Gc[c](a, c, f) || hl(a, c) || zv(a, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? lu(a, c, s, f) + f : s;
}, CS = function(a, c, f, r) {
  if (!f || f === "none") {
    var s = Ba(c, a, 1), h = s && hl(a, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = hl(a, "borderTopColor"));
  }
  var d = new Fe(this._pt, a.style, c, 0, 1, $v), y = 0, g = 0, v, p, b, D, U, T, N, G, Y, j, V, q;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = hl(a, r.substring(4, r.indexOf(")")))), r === "auto" && (T = a.style[c], a.style[c] = r, r = hl(a, c) || r, T ? a.style[c] = T : eu(a, c)), v = [f, r], Qv(v), f = v[0], r = v[1], b = f.match(Ma) || [], q = r.match(Ma) || [], q.length) {
    for (; p = Ma.exec(r); )
      N = p[0], Y = r.substring(y, p.index), U ? U = (U + 1) % 5 : (Y.substr(-5) === "rgba(" || Y.substr(-5) === "hsla(") && (U = 1), N !== (T = b[g++] || "") && (D = parseFloat(T) || 0, V = T.substr((D + "").length), N.charAt(1) === "=" && (N = xa(D, N) + V), G = parseFloat(N), j = N.substr((G + "").length), y = Ma.lastIndex - j.length, j || (j = j || dl.units[c] || V, y === r.length && (r += j, d.e += j)), V !== j && (D = lu(a, c, T, j) || 0), d._pt = {
        _next: d._pt,
        p: Y || g === 1 ? Y : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: G - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = y < r.length ? r.substring(y, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? e1 : t1;
  return Sv.test(r) && (d.e = 0), this._pt = d, d;
}, cv = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, NS = function(a) {
  var c = a.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (a = f, f = r, r = a), c[0] = cv[f] || f, c[1] = cv[r] || r, c.join(" ");
}, RS = function(a, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, y, g;
    if (s === "all" || s === !0)
      r.cssText = "", y = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], gn[d] && (y = 1, d = d === "transformOrigin" ? ke : $t), eu(f, d);
    y && (eu(f, $t), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", ki(f, 1), h.uncache = 1, l1(r)));
  }
}, Gc = {
  clearProps: function(a, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = a._pt = new Fe(a._pt, c, f, 0, 0, RS);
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
}, Fi = [1, 0, 0, 1, 0, 0], f1 = {}, c1 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, rv = function(a) {
  var c = hl(a, $t);
  return c1(c) ? Fi : c.substr(7).match(pv).map(ae);
}, d0 = function(a, c) {
  var f = a._gsap || Ru(a), r = a.style, s = rv(a), h, d, y, g;
  return f.svg && a.getAttribute("transform") ? (y = a.transform.baseVal.consolidate().matrix, s = [y.a, y.b, y.c, y.d, y.e, y.f], s.join(",") === "1,0,0,1,0,0" ? Fi : s) : (s === Fi && !a.offsetParent && a !== Ca && !f.svg && (y = r.display, r.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, Ca.appendChild(a)), s = rv(a), y ? r.display = y : eu(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : Ca.removeChild(a))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Jo = function(a, c, f, r, s, h) {
  var d = a._gsap, y = s || d0(a, !0), g = d.xOrigin || 0, v = d.yOrigin || 0, p = d.xOffset || 0, b = d.yOffset || 0, D = y[0], U = y[1], T = y[2], N = y[3], G = y[4], Y = y[5], j = c.split(" "), V = parseFloat(j[0]) || 0, q = parseFloat(j[1]) || 0, J, B, X, Z;
  f ? y !== Fi && (B = D * N - U * T) && (X = V * (N / B) + q * (-T / B) + (T * Y - N * G) / B, Z = V * (-U / B) + q * (D / B) - (D * Y - U * G) / B, V = X, q = Z) : (J = a1(a), V = J.x + (~j[0].indexOf("%") ? V / 100 * J.width : V), q = J.y + (~(j[1] || j[0]).indexOf("%") ? q / 100 * J.height : q)), r || r !== !1 && d.smooth ? (G = V - g, Y = q - v, d.xOffset = p + (G * D + Y * T) - G, d.yOffset = b + (G * U + Y * N) - Y) : d.xOffset = d.yOffset = 0, d.xOrigin = V, d.yOrigin = q, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, a.style[ke] = "0px 0px", h && ($n(h, d, "xOrigin", g, V), $n(h, d, "yOrigin", v, q), $n(h, d, "xOffset", p, d.xOffset), $n(h, d, "yOffset", b, d.yOffset)), a.setAttribute("data-svg-origin", V + " " + q);
}, ki = function(a, c) {
  var f = a._gsap || new Kv(a);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = a.style, s = f.scaleX < 0, h = "px", d = "deg", y = getComputedStyle(a), g = hl(a, ke) || "0", v, p, b, D, U, T, N, G, Y, j, V, q, J, B, X, Z, lt, mt, dt, ot, Mt, ht, Q, k, I, ft, ct, ne, ie, he, O, L;
  return v = p = b = T = N = G = Y = j = V = 0, D = U = 1, f.svg = !!(a.getCTM && i1(a)), y.translate && ((y.translate !== "none" || y.scale !== "none" || y.rotate !== "none") && (r[$t] = (y.translate !== "none" ? "translate3d(" + (y.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (y.rotate !== "none" ? "rotate(" + y.rotate + ") " : "") + (y.scale !== "none" ? "scale(" + y.scale.split(" ").join(",") + ") " : "") + (y[$t] !== "none" ? y[$t] : "")), r.scale = r.rotate = r.translate = "none"), B = d0(a, f.svg), f.svg && (f.uncache ? (I = a.getBBox(), g = f.xOrigin - I.x + "px " + (f.yOrigin - I.y) + "px", k = "") : k = !c && a.getAttribute("data-svg-origin"), Jo(a, k || g, !!k || f.originIsAbsolute, f.smooth !== !1, B)), q = f.xOrigin || 0, J = f.yOrigin || 0, B !== Fi && (mt = B[0], dt = B[1], ot = B[2], Mt = B[3], v = ht = B[4], p = Q = B[5], B.length === 6 ? (D = Math.sqrt(mt * mt + dt * dt), U = Math.sqrt(Mt * Mt + ot * ot), T = mt || dt ? Aa(dt, mt) * Cu : 0, Y = ot || Mt ? Aa(ot, Mt) * Cu + T : 0, Y && (U *= Math.abs(Math.cos(Y * Na))), f.svg && (v -= q - (q * mt + J * ot), p -= J - (q * dt + J * Mt))) : (L = B[6], he = B[7], ct = B[8], ne = B[9], ie = B[10], O = B[11], v = B[12], p = B[13], b = B[14], X = Aa(L, ie), N = X * Cu, X && (Z = Math.cos(-X), lt = Math.sin(-X), k = ht * Z + ct * lt, I = Q * Z + ne * lt, ft = L * Z + ie * lt, ct = ht * -lt + ct * Z, ne = Q * -lt + ne * Z, ie = L * -lt + ie * Z, O = he * -lt + O * Z, ht = k, Q = I, L = ft), X = Aa(-ot, ie), G = X * Cu, X && (Z = Math.cos(-X), lt = Math.sin(-X), k = mt * Z - ct * lt, I = dt * Z - ne * lt, ft = ot * Z - ie * lt, O = Mt * lt + O * Z, mt = k, dt = I, ot = ft), X = Aa(dt, mt), T = X * Cu, X && (Z = Math.cos(X), lt = Math.sin(X), k = mt * Z + dt * lt, I = ht * Z + Q * lt, dt = dt * Z - mt * lt, Q = Q * Z - ht * lt, mt = k, ht = I), N && Math.abs(N) + Math.abs(T) > 359.9 && (N = T = 0, G = 180 - G), D = ae(Math.sqrt(mt * mt + dt * dt + ot * ot)), U = ae(Math.sqrt(Q * Q + L * L)), X = Aa(ht, Q), Y = Math.abs(X) > 2e-4 ? X * Cu : 0, V = O ? 1 / (O < 0 ? -O : O) : 0), f.svg && (k = a.getAttribute("transform"), f.forceCSS = a.setAttribute("transform", "") || !c1(hl(a, $t)), k && a.setAttribute("transform", k))), Math.abs(Y) > 90 && Math.abs(Y) < 270 && (s ? (D *= -1, Y += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (U *= -1, Y += Y <= 0 ? 180 : -180)), c = c || f.uncache, f.x = v - ((f.xPercent = v && (!c && f.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetWidth * f.xPercent / 100 : 0) + h, f.y = p - ((f.yPercent = p && (!c && f.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-p) ? -50 : 0))) ? a.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = ae(D), f.scaleY = ae(U), f.rotation = ae(T) + d, f.rotationX = ae(N) + d, f.rotationY = ae(G) + d, f.skewX = Y + d, f.skewY = j + d, f.transformPerspective = V + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[ke] = Lc(g)), f.xOffset = f.yOffset = 0, f.force3D = dl.force3D, f.renderTransform = f.svg ? HS : u1 ? r1 : US, f.uncache = 0, f;
}, Lc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Ro = function(a, c, f) {
  var r = Ce(c);
  return ae(parseFloat(c) + parseFloat(lu(a, "x", f + "px", r))) + r;
}, US = function(a, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, r1(a, c);
}, Du = "0deg", Ui = "0px", xu = ") ", r1 = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.z, g = f.rotation, v = f.rotationY, p = f.rotationX, b = f.skewX, D = f.skewY, U = f.scaleX, T = f.scaleY, N = f.transformPerspective, G = f.force3D, Y = f.target, j = f.zOrigin, V = "", q = G === "auto" && a && a !== 1 || G === !0;
  if (j && (p !== Du || v !== Du)) {
    var J = parseFloat(v) * Na, B = Math.sin(J), X = Math.cos(J), Z;
    J = parseFloat(p) * Na, Z = Math.cos(J), h = Ro(Y, h, B * Z * -j), d = Ro(Y, d, -Math.sin(J) * -j), y = Ro(Y, y, X * Z * -j + j);
  }
  N !== Ui && (V += "perspective(" + N + xu), (r || s) && (V += "translate(" + r + "%, " + s + "%) "), (q || h !== Ui || d !== Ui || y !== Ui) && (V += y !== Ui || q ? "translate3d(" + h + ", " + d + ", " + y + ") " : "translate(" + h + ", " + d + xu), g !== Du && (V += "rotate(" + g + xu), v !== Du && (V += "rotateY(" + v + xu), p !== Du && (V += "rotateX(" + p + xu), (b !== Du || D !== Du) && (V += "skew(" + b + ", " + D + xu), (U !== 1 || T !== 1) && (V += "scale(" + U + ", " + T + xu), Y.style[$t] = V || "translate(0, 0)";
}, HS = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.rotation, g = f.skewX, v = f.skewY, p = f.scaleX, b = f.scaleY, D = f.target, U = f.xOrigin, T = f.yOrigin, N = f.xOffset, G = f.yOffset, Y = f.forceCSS, j = parseFloat(h), V = parseFloat(d), q, J, B, X, Z;
  y = parseFloat(y), g = parseFloat(g), v = parseFloat(v), v && (v = parseFloat(v), g += v, y += v), y || g ? (y *= Na, g *= Na, q = Math.cos(y) * p, J = Math.sin(y) * p, B = Math.sin(y - g) * -b, X = Math.cos(y - g) * b, g && (v *= Na, Z = Math.tan(g - v), Z = Math.sqrt(1 + Z * Z), B *= Z, X *= Z, v && (Z = Math.tan(v), Z = Math.sqrt(1 + Z * Z), q *= Z, J *= Z)), q = ae(q), J = ae(J), B = ae(B), X = ae(X)) : (q = p, X = b, J = B = 0), (j && !~(h + "").indexOf("px") || V && !~(d + "").indexOf("px")) && (j = lu(D, "x", h, "px"), V = lu(D, "y", d, "px")), (U || T || N || G) && (j = ae(j + U - (U * q + T * B) + N), V = ae(V + T - (U * J + T * X) + G)), (r || s) && (Z = D.getBBox(), j = ae(j + r / 100 * Z.width), V = ae(V + s / 100 * Z.height)), Z = "matrix(" + q + "," + J + "," + B + "," + X + "," + j + "," + V + ")", D.setAttribute("transform", Z), Y && (D.style[$t] = Z);
}, wS = function(a, c, f, r, s) {
  var h = 360, d = pe(s), y = parseFloat(s) * (d && ~s.indexOf("rad") ? Cu : 1), g = y - r, v = r + g + "deg", p, b;
  return d && (p = s.split("_")[1], p === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), p === "cw" && g < 0 ? g = (g + h * nv) % h - ~~(g / h) * h : p === "ccw" && g > 0 && (g = (g - h * nv) % h - ~~(g / h) * h)), a._pt = b = new Fe(a._pt, c, f, r, g, yS), b.e = v, b.u = "deg", a._props.push(f), b;
}, sv = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, BS = function(a, c, f) {
  var r = sv({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, y, g, v, p, b, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[$t] = c, d = ki(f, 1), eu(f, $t), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[$t], h[$t] = c, d = ki(f, 1), h[$t] = g);
  for (y in gn)
    g = r[y], v = d[y], g !== v && s.indexOf(y) < 0 && (D = Ce(g), U = Ce(v), p = D !== U ? lu(f, y, g, U) : parseFloat(g), b = parseFloat(v), a._pt = new Fe(a._pt, d, y, p, b - p, Qo), a._pt.u = U || 0, a._props.push(y));
  sv(d, r);
};
Je("padding,margin,Width,Radius", function(_, a) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (a < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return a < 2 ? _ + d : "border" + d + _;
  });
  Gc[a > 1 ? "border" + _ : _] = function(d, y, g, v, p) {
    var b, D;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return vn(d, U, g);
      }), D = b.join(" "), D.split(b[0]).length === 5 ? b[0] : D;
    b = (v + "").split(" "), D = {}, h.forEach(function(U, T) {
      return D[U] = b[T] = b[T] || b[(T - 1) / 2 | 0];
    }), d.init(y, D, p);
  };
});
var s1 = {
  name: "css",
  register: Ko,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, c, f, r, s) {
    var h = this._props, d = a.style, y = f.vars.startAt, g, v, p, b, D, U, T, N, G, Y, j, V, q, J, B, X, Z;
    s0 || Ko(), this.styles = this.styles || n1(a), X = this.styles.props, this.tween = f;
    for (T in c)
      if (T !== "autoRound" && (v = c[T], !(rl[T] && Jv(T, c, f, r, a, s)))) {
        if (D = typeof v, U = Gc[T], D === "function" && (v = v.call(f, r, a, s), D = typeof v), D === "string" && ~v.indexOf("random(") && (v = Qi(v)), U)
          U(this, a, T, v, f) && (B = 1);
        else if (T.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(T) + "").trim(), v += "", Pn.lastIndex = 0, Pn.test(g) || (N = Ce(g), G = Ce(v), G ? N !== G && (g = lu(a, T, g, G) + G) : N && (v += N)), this.add(d, "setProperty", g, v, r, s, 0, 0, T), h.push(T), X.push(T, 0, d[T]);
        else if (D !== "undefined") {
          if (y && T in y ? (g = typeof y[T] == "function" ? y[T].call(f, r, a, s) : y[T], pe(g) && ~g.indexOf("random(") && (g = Qi(g)), Ce(g + "") || g === "auto" || (g += dl.units[T] || Ce(vn(a, T)) || ""), (g + "").charAt(1) === "=" && (g = vn(a, T))) : g = vn(a, T), b = parseFloat(g), Y = D === "string" && v.charAt(1) === "=" && v.substr(0, 2), Y && (v = v.substr(2)), p = parseFloat(v), T in kl && (T === "autoAlpha" && (b === 1 && vn(a, "visibility") === "hidden" && p && (b = 0), X.push("visibility", 0, d.visibility), $n(this, d, "visibility", b ? "inherit" : "hidden", p ? "inherit" : "hidden", !p)), T !== "scale" && T !== "transform" && (T = kl[T], ~T.indexOf(",") && (T = T.split(",")[0]))), j = T in gn, j) {
            if (this.styles.save(T), Z = v, D === "string" && v.substring(0, 6) === "var(--") {
              if (v = hl(a, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var lt = a.style.perspective;
                a.style.perspective = v, v = hl(a, "perspective"), lt ? a.style.perspective = lt : eu(a, "perspective");
              }
              p = parseFloat(v);
            }
            if (V || (q = a._gsap, q.renderTransform && !c.parseTransform || ki(a, c.parseTransform), J = c.smoothOrigin !== !1 && q.smooth, V = this._pt = new Fe(this._pt, d, $t, 0, 1, q.renderTransform, q, 0, -1), V.dep = 1), T === "scale")
              this._pt = new Fe(this._pt, q, "scaleY", q.scaleY, (Y ? xa(q.scaleY, Y + p) : p) - q.scaleY || 0, Qo), this._pt.u = 0, h.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              X.push(ke, 0, d[ke]), v = NS(v), q.svg ? Jo(a, v, 0, J, 0, this) : (G = parseFloat(v.split(" ")[2]) || 0, G !== q.zOrigin && $n(this, q, "zOrigin", q.zOrigin, G), $n(this, d, T, Lc(g), Lc(v)));
              continue;
            } else if (T === "svgOrigin") {
              Jo(a, v, 1, J, 0, this);
              continue;
            } else if (T in f1) {
              wS(this, q, T, b, Y ? xa(b, Y + v) : v);
              continue;
            } else if (T === "smoothOrigin") {
              $n(this, q, "smooth", q.smooth, v);
              continue;
            } else if (T === "force3D") {
              q[T] = v;
              continue;
            } else if (T === "transform") {
              BS(this, v, a);
              continue;
            }
          } else T in d || (T = Ba(T) || T);
          if (j || (p || p === 0) && (b || b === 0) && !vS.test(v) && T in d)
            N = (g + "").substr((b + "").length), p || (p = 0), G = Ce(v) || (T in dl.units ? dl.units[T] : N), N !== G && (b = lu(a, T, g, G)), this._pt = new Fe(this._pt, j ? q : d, T, b, (Y ? xa(b, Y + p) : p) - b, !j && (G === "px" || T === "zIndex") && c.autoRound !== !1 ? SS : Qo), this._pt.u = G || 0, j && Z !== v ? (this._pt.b = g, this._pt.e = Z, this._pt.r = pS) : N !== G && G !== "%" && (this._pt.b = g, this._pt.r = gS);
          else if (T in d)
            CS.call(this, a, T, g, Y ? Y + v : v);
          else if (T in a)
            this.add(a, T, g || a[T], Y ? Y + v : v, r, s);
          else if (T !== "parseTransform") {
            t0(T, v);
            continue;
          }
          j || (T in d ? X.push(T, 0, d[T]) : typeof a[T] == "function" ? X.push(T, 2, a[T]()) : X.push(T, 1, g || a[T])), h.push(T);
        }
      }
    B && Iv(this);
  },
  render: function(a, c) {
    if (c.tween._time || !o0())
      for (var f = c._pt; f; )
        f.r(a, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: vn,
  aliases: kl,
  getSetter: function(a, c, f) {
    var r = kl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in gn && c !== ke && (a._gsap.x || vn(a, "x")) ? f && lv === f ? c === "scale" ? OS : ES : (lv = f || {}) && (c === "scale" ? zS : AS) : a.style && !$o(a.style[c]) ? TS : ~c.indexOf("-") ? bS : c0(a, c);
  },
  core: {
    _removeProperty: eu,
    _getMatrix: d0
  }
};
We.utils.checkPrefix = Ba;
We.core.getStyleSaver = n1;
(function(_, a, c, f) {
  var r = Je(_ + "," + a + "," + c, function(s) {
    gn[s] = 1;
  });
  Je(a, function(s) {
    dl.units[s] = "deg", f1[s] = 1;
  }), kl[r[13]] = _ + "," + a, Je(f, function(s) {
    var h = s.split(":");
    kl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Je("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  dl.units[_] = "px";
});
We.registerPlugin(s1);
var Gt = We.registerPlugin(s1) || We;
Gt.core.Tween;
function Hi() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const YS = /* @__PURE__ */ new Set([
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
]), qS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT"]);
function Uo(_) {
  const a = Math.sin(_ * 12.9898 + 78.233) * 43758.5453;
  return (a - Math.floor(a)) * 2 - 1;
}
function GS(_) {
  const a = {}, c = _.style;
  return c.color && (a.color = c.color), c.fontSize && (a.fontSize = c.fontSize), c.fontWeight && (a.fontWeight = c.fontWeight), c.fontStyle && (a.fontStyle = c.fontStyle), c.textDecoration && (a.textDecoration = c.textDecoration), c.letterSpacing && (a.letterSpacing = c.letterSpacing), a;
}
function LS(_, a) {
  const c = a ? GS(a) : {};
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
function XS(_) {
  const a = (_ ?? "").replace(/\r\n/g, `
`), c = [{ lineIndex: 0, tokens: [] }];
  let f = 0;
  const r = () => {
    c.push({ lineIndex: c.length, tokens: [] });
  }, s = (d, y, g) => {
    if (d === `
`) {
      r();
      return;
    }
    const v = Number((Uo(f + 1) * 0.85).toFixed(2)), p = Number((Uo(f + 101) * 0.55).toFixed(2)), b = Number((0.91 + Uo(f + 211) * 0.07).toFixed(2));
    c[c.length - 1].tokens.push({
      index: f,
      char: d,
      isSpace: d === " " || d === " " || d === "	",
      style: y,
      className: g,
      jitterY: v,
      jitterDeg: p,
      inkOpacity: b
    }), f += 1;
  }, h = (d, y, g) => {
    for (const v of d)
      s(v, y, g);
  };
  if (typeof DOMParser < "u") {
    const g = new DOMParser().parseFromString(`<div>${a}</div>`, "text/html").body.firstElementChild, v = (p, b, D) => {
      if (p.nodeType === Node.TEXT_NODE) {
        const q = p.textContent ?? "";
        h(q, b, D);
        return;
      }
      if (p.nodeType !== Node.ELEMENT_NODE) return;
      const U = p, T = U.tagName.toUpperCase();
      if (qS.has(T)) return;
      if (T === "BR") {
        r();
        return;
      }
      const N = YS.has(T), G = c[c.length - 1];
      N && G.tokens.length > 0 && r();
      const Y = {
        ...b,
        ...LS(T, U)
      }, j = U.getAttribute("class") || void 0, V = [D, j].filter(Boolean).join(" ") || void 0;
      for (const q of Array.from(U.childNodes))
        v(q, Y, V);
      N && c[c.length - 1].tokens.length > 0 && U.nextSibling && r();
    };
    if (g)
      for (const p of Array.from(g.childNodes))
        v(p, {});
  } else {
    const d = a.replace(/<br\s*\/?>/gi, `
`).replace(/<[^>]+>/g, "");
    h(d, {});
  }
  return c.length > 1 && c[c.length - 1].tokens.length === 0 && c.pop(), c;
}
let Ho = null, Ac = null;
function _0() {
  if (typeof window > "u") return null;
  const _ = window.AudioContext || window.webkitAudioContext;
  if (!_) return null;
  if (!Ho)
    try {
      Ho = new _();
    } catch {
      return null;
    }
  return Ho;
}
function jS(_) {
  if (Ac && Ac.sampleRate === _.sampleRate)
    return Ac;
  const a = Math.floor(_.sampleRate * 0.06), c = _.createBuffer(1, a, _.sampleRate), f = c.getChannelData(0);
  for (let r = 0; r < a; r += 1)
    f[r] = (Math.random() * 2 - 1) * Math.exp(-r / (_.sampleRate * 0.012));
  return Ac = c, c;
}
function ov() {
  const _ = _0();
  _ && _.state === "suspended" && _.resume().catch(() => {
  });
}
function hv(_ = !1, a = 0) {
  try {
    const c = _0();
    if (!c || c.state !== "running") return;
    const f = c.currentTime, r = c.createBufferSource();
    r.buffer = jS(c);
    const s = c.createBiquadFilter();
    s.type = "bandpass", s.frequency.setValueAtTime((_ ? 900 : 2400) + a * 380, f), s.Q.setValueAtTime(_ ? 1.4 : 2.6, f);
    const h = c.createGain();
    h.gain.setValueAtTime(_ ? 0.09 : 0.16, f), h.gain.exponentialRampToValueAtTime(1e-3, f + (_ ? 0.045 : 0.032)), r.connect(s), s.connect(h), h.connect(c.destination), r.start(f);
    const d = c.createOscillator();
    d.type = "triangle", d.frequency.setValueAtTime((_ ? 115 : 175) + a * 22, f), d.frequency.exponentialRampToValueAtTime(48, f + 0.038);
    const y = c.createGain();
    y.gain.setValueAtTime(_ ? 0.12 : 0.08, f), y.gain.exponentialRampToValueAtTime(1e-3, f + 0.042), d.connect(y), y.connect(c.destination), d.start(f), d.stop(f + 0.045);
  } catch {
  }
}
function dv() {
  try {
    const _ = _0();
    if (!_ || _.state !== "running") return;
    const a = _.currentTime, c = [1980, 3960, 5240], f = [0.09, 0.045, 0.02];
    c.forEach((r, s) => {
      const h = _.createOscillator();
      h.type = "sine", h.frequency.setValueAtTime(r, a);
      const d = _.createGain();
      d.gain.setValueAtTime(f[s], a), d.gain.exponentialRampToValueAtTime(5e-4, a + 0.55 - s * 0.1), h.connect(d), d.connect(_.destination), h.start(a), h.stop(a + 0.58);
    });
  } catch {
  }
}
const Mc = 1200, wi = 630, Dc = 600, wo = 305;
function _v(_, a) {
  let c = _.offsetWidth / 2, f = _.offsetHeight / 2, r = _;
  for (; r && r !== a; )
    c += r.offsetLeft, f += r.offsetTop, r = r.offsetParent;
  return { x: c, y: f };
}
const VS = ({
  text: _ = "Modern Publishing",
  width: a = "100%",
  height: c = "100%",
  mode: f,
  theme: r,
  autoPlay: s = !0,
  loop: h = !1,
  speed: d = 1,
  holdDuration: y = 3,
  charInterval: g = 0.085,
  sound: v = !0,
  paperColor: p,
  inkColor: b,
  fontSize: D = 92,
  onComplete: U,
  onClick: T,
  href: N = "/",
  target: G,
  className: Y,
  style: j
}) => {
  const V = () => {
    var F;
    return f || r || (typeof document < "u" && (document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark") || typeof window < "u" && ((F = window.matchMedia) != null && F.call(window, "(prefers-color-scheme: dark)").matches), "dark");
  }, [q, J] = Zt.useState(V), [B, X] = Zt.useState(1), [Z, lt] = Zt.useState(!1), mt = Zt.useRef(null), dt = Zt.useRef(null), ot = Zt.useRef(null), Mt = Zt.useRef(null), ht = Zt.useRef(null), Q = Zt.useRef(null), k = Zt.useRef(null), I = Zt.useRef([]), ft = Zt.useRef(null), ct = Zt.useRef(U);
  ct.current = U;
  const [ne, ie] = Zt.useState(!1);
  Zt.useEffect(() => {
    f ? J(f) : r && J(r);
  }, [f, r]), Zt.useEffect(() => {
    if (typeof window > "u") return;
    const F = (_e) => {
      const vt = _e.detail;
      if (typeof vt == "string" && (vt === "dark" || vt === "light"))
        J(vt);
      else if (vt && typeof vt == "object") {
        const St = vt.mode || vt.theme;
        (St === "dark" || St === "light") && J(St);
      }
    };
    window.addEventListener("flash:mode", F), window.addEventListener("typewriter:mode", F), window.addEventListener("theme-change", F);
    const It = new MutationObserver(() => {
      if (f || r) return;
      const _e = document.documentElement.classList.contains("dark") || document.documentElement.getAttribute("data-theme") === "dark";
      J(_e ? "dark" : "light");
    });
    return It.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), () => {
      window.removeEventListener("flash:mode", F), window.removeEventListener("typewriter:mode", F), window.removeEventListener("theme-change", F), It.disconnect();
    };
  }, [f, r]), Zt.useEffect(() => {
    if (!v || typeof window > "u") return;
    const F = () => ov();
    return window.addEventListener("pointerdown", F, { once: !0, passive: !0 }), window.addEventListener("keydown", F, { once: !0, passive: !0 }), () => {
      window.removeEventListener("pointerdown", F), window.removeEventListener("keydown", F);
    };
  }, [v]), Zt.useEffect(() => {
    const F = mt.current;
    if (!F) return;
    const It = () => {
      const Nt = F.getBoundingClientRect();
      if (Nt.width > 0 && Nt.height > 0) {
        const vt = Math.min(Nt.width / Mc, Nt.height / wi);
        X(vt);
      }
    };
    It();
    const _e = new ResizeObserver(It);
    return _e.observe(F), () => _e.disconnect();
  }, []);
  const he = Zt.useMemo(() => XS(_), [_]), O = Zt.useMemo(
    () => he.reduce((F, It) => F + It.tokens.length, 0),
    [he]
  );
  Zt.useLayoutEffect(() => {
    lt(!0);
  }, [he]), Zt.useEffect(() => {
    if (!Z) return;
    const F = dt.current, It = Mt.current, _e = ht.current, Nt = Q.current, vt = k.current;
    if (!F || !It || !_e) return;
    ft.current && (ft.current.kill(), ft.current = null);
    const St = I.current.slice(0, O), Re = _v(_e, F), pn = Dc - Re.x, Dl = wi / 2 - Re.y;
    if (Hi()) {
      St.forEach((wt, $e) => {
        if (!wt) return;
        const Ye = he.find((Il) => Il.tokens.some((wl) => wl.index === $e)), qe = Ye == null ? void 0 : Ye.tokens.find((Il) => Il.index === $e);
        Gt.set(wt, {
          opacity: (qe == null ? void 0 : qe.inkOpacity) ?? 0.94,
          y: (qe == null ? void 0 : qe.jitterY) ?? 0,
          rotation: (qe == null ? void 0 : qe.jitterDeg) ?? 0,
          scale: 1
        });
      }), Gt.set(F, { x: pn, y: Dl }), Nt && Gt.set(Nt, { y: 255 }), vt && Gt.set(vt, { y: 255 });
      const Pt = Gt.timeline({
        paused: !s,
        repeat: h ? -1 : 0,
        onComplete: () => {
          var wt;
          return (wt = ct.current) == null ? void 0 : wt.call(ct);
        }
      });
      return Pt.to({}, { duration: y }), ft.current = Pt, () => {
        Pt.kill();
      };
    }
    Nt && Gt.set(Nt, { y: 18 }), vt && Gt.set(vt, { y: 0 }), St.forEach((Pt) => {
      Pt && Gt.set(Pt, { opacity: 0, scale: 1.14, y: -1 });
    });
    const Sn = [];
    he.forEach((Pt) => {
      Pt.tokens.forEach((wt) => {
        const $e = St[wt.index];
        if ($e) {
          const Ye = _v($e, F);
          Sn[wt.index] = {
            x: Ye.x,
            y: Ye.y,
            lineIdx: Pt.lineIndex
          };
        }
      });
    });
    const $l = Sn[0] ?? { x: Re.x, y: Re.y };
    Gt.set(F, {
      x: Dc - $l.x,
      y: wo - $l.y
    }), Gt.set(It, { y: 0 });
    const Vt = Gt.timeline({
      paused: !s,
      repeat: h ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        var Pt;
        (Pt = ct.current) == null || Pt.call(ct);
      },
      onRepeat: () => {
        St.forEach((Pt) => {
          Pt && Gt.set(Pt, { opacity: 0, scale: 1.14, y: -1 });
        }), Gt.set(F, {
          x: Dc - $l.x,
          y: wo - $l.y
        }), Nt && Gt.set(Nt, { y: 18 }), vt && Gt.set(vt, { y: 0 });
      }
    });
    Vt.timeScale(Math.max(0.1, d));
    let De = 0.25, uu = 0;
    he.forEach((Pt) => {
      Pt.tokens.forEach((wt) => {
        const $e = St[wt.index], Ye = Sn[wt.index];
        if (!$e || !Ye) return;
        const qe = Dc - Ye.x, Il = wo - Ye.y;
        if (Pt.lineIndex > uu ? (Vt.call(
          () => {
            v && dv();
          },
          void 0,
          De
        ), Vt.to(
          F,
          {
            x: qe,
            y: Il,
            duration: 0.28,
            ease: "power2.inOut"
          },
          De
        ), De += 0.32, uu = Pt.lineIndex) : wt.index > 0 && Vt.to(
          F,
          {
            x: qe,
            y: Il,
            duration: 0.04,
            ease: "power1.out"
          },
          De
        ), wt.isSpace) {
          Vt.call(
            () => {
              v && hv(!0, wt.jitterDeg);
            },
            void 0,
            De + 0.01
          ), Vt.to(
            It,
            { y: 1.2, duration: 0.025, yoyo: !0, repeat: 1, ease: "power1.inOut" },
            De + 0.01
          ), Vt.set($e, { opacity: 1, scale: 1, y: 0 }, De + 0.02), De += g * 0.85;
          return;
        }
        const wl = De + 0.055;
        Nt && Vt.to(
          Nt,
          {
            y: -2,
            duration: 0.05,
            ease: "power2.out"
          },
          De
        ), Vt.call(
          () => {
            v && hv(!1, wt.jitterDeg);
          },
          void 0,
          wl
        ), Vt.to(
          $e,
          {
            opacity: wt.inkOpacity,
            scale: 1,
            y: wt.jitterY,
            rotation: wt.jitterDeg,
            duration: 0.025,
            ease: "power3.out"
          },
          wl
        ), Vt.to(
          It,
          {
            y: 2,
            duration: 0.025,
            yoyo: !0,
            repeat: 1,
            ease: "power1.inOut"
          },
          wl
        ), Nt && Vt.to(
          Nt,
          {
            y: 18,
            duration: 0.065,
            ease: "power2.inOut"
          },
          wl + 0.02
        );
        const Ya = g + Math.abs(wt.jitterDeg) * 0.03;
        De += Ya;
      });
    });
    const Tn = De + 0.22;
    return Vt.to(
      F,
      {
        x: pn,
        y: Dl,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Tn
    ), Nt && Vt.to(
      Nt,
      {
        y: 255,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Tn
    ), vt && Vt.to(
      vt,
      {
        y: 255,
        duration: 0.65,
        ease: "power3.inOut"
      },
      Tn
    ), Vt.to({}, { duration: Math.max(0.2, y) }, Tn + 0.65), ft.current = Vt, () => {
      Vt.kill(), ft.current = null;
    };
  }, [Z, he, O, s, h, d, y, g, v]), Zt.useEffect(() => {
    const F = ft.current;
    F && (F.timeScale(Math.max(0.1, d)), s ? F.play() : F.pause());
  }, [s, d]), Zt.useEffect(() => {
    const F = ot.current;
    return () => {
      F && Gt.killTweensOf(F);
    };
  }, []);
  const L = "0 18px 44px rgba(0, 0, 0, 0.48), 0 4px 12px rgba(0, 0, 0, 0.32), inset 0 0 0 1px rgba(180, 165, 140, 0.35)", tt = "0 28px 64px rgba(0, 0, 0, 0.65), 0 8px 20px rgba(0, 0, 0, 0.42), inset 0 0 0 1px rgba(210, 195, 170, 0.55)", et = () => {
    const F = ot.current;
    if (F) {
      if (Gt.killTweensOf(F), Hi()) {
        Gt.set(F, { boxShadow: tt });
        return;
      }
      Gt.to(F, {
        scale: 1.022,
        y: -6,
        rotation: -0.45,
        boxShadow: tt,
        duration: 0.28,
        ease: "back.out(1.7)"
      });
    }
  }, pt = () => {
    const F = ot.current;
    if (F) {
      if (Gt.killTweensOf(F), Hi()) {
        Gt.set(F, { scale: 1, y: 0, rotation: 0, boxShadow: L });
        return;
      }
      Gt.to(F, {
        scale: 1,
        y: 0,
        rotation: 0,
        boxShadow: L,
        duration: 0.26,
        ease: "power2.out"
      });
    }
  }, Ot = () => {
    const F = ot.current;
    F && (Gt.killTweensOf(F), !Hi() && Gt.to(F, {
      scale: 0.992,
      y: 2,
      rotation: 0,
      duration: 0.08,
      ease: "power2.out"
    }));
  }, zt = () => {
    v && ov();
    const F = ot.current;
    if (F && !Hi() && (Gt.killTweensOf(F), Gt.timeline().to(F, { scale: 0.985, y: 3, duration: 0.07, ease: "power2.out" }).to(F, {
      scale: 1.022,
      y: -6,
      rotation: -0.45,
      boxShadow: tt,
      duration: 0.3,
      ease: "back.out(1.7)"
    })), T && T(), N && typeof window < "u") {
      G === "_blank" ? window.open(N, "_blank", "noopener,noreferrer") : window.location.assign(N);
      return;
    }
    !T && ft.current && (v && dv(), ft.current.restart());
  }, P = p || "#ffffff", at = b || "#1c1917";
  return /* @__PURE__ */ Qt.jsx(
    "div",
    {
      ref: mt,
      className: Y,
      style: {
        position: "relative",
        width: a,
        height: c,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
        transition: "background-color 0.35s ease",
        userSelect: "none",
        ...j
      },
      children: /* @__PURE__ */ Qt.jsxs(
        "div",
        {
          style: {
            position: "relative",
            width: Mc,
            height: wi,
            flexShrink: 0,
            transform: `scale(${B})`,
            transformOrigin: "center center",
            overflow: "hidden",
            backgroundColor: "#ffffff"
          },
          children: [
            /* @__PURE__ */ Qt.jsx(
              "div",
              {
                style: {
                  position: "absolute",
                  left: 110,
                  right: 110,
                  top: 294,
                  height: 44,
                  borderRadius: 10,
                  background: "linear-gradient(180deg, #111418 0%, #2b3038 35%, #171a20 75%, #090b0e 100%)",
                  boxShadow: "0 10px 26px rgba(0, 0, 0, 0.45)"
                }
              }
            ),
            /* @__PURE__ */ Qt.jsx(
              "div",
              {
                ref: dt,
                style: {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  willChange: "transform"
                },
                children: /* @__PURE__ */ Qt.jsx(
                  "div",
                  {
                    ref: ot,
                    role: "button",
                    tabIndex: 0,
                    "aria-label": N === "/" ? "Return to homepage" : N ? "Open card link" : "Replay typewriter animation",
                    onPointerEnter: et,
                    onPointerLeave: () => {
                      ne || pt();
                    },
                    onPointerDown: Ot,
                    onClick: zt,
                    onFocus: (F) => {
                      F.currentTarget.matches(":focus-visible") && (ie(!0), et());
                    },
                    onBlur: () => {
                      ie(!1), pt();
                    },
                    onKeyDown: (F) => {
                      (F.key === "Enter" || F.key === " ") && (F.preventDefault(), zt());
                    },
                    style: {
                      borderRadius: 3,
                      boxShadow: L,
                      cursor: "pointer",
                      outline: ne ? "3px solid #38bdf8" : "none",
                      outlineOffset: ne ? 4 : 0,
                      willChange: "transform, box-shadow"
                    },
                    children: /* @__PURE__ */ Qt.jsxs(
                      "div",
                      {
                        ref: Mt,
                        style: {
                          position: "relative",
                          width: 1120,
                          minHeight: 500,
                          padding: "52px 48px",
                          backgroundColor: P,
                          backgroundImage: "radial-gradient(rgba(120, 100, 70, 0.055) 1px, transparent 0), linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(0,0,0,0.03) 100%)",
                          backgroundSize: "18px 18px, 100% 100%",
                          borderRadius: 3,
                          boxSizing: "border-box",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: [
                          /* @__PURE__ */ Qt.jsx(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: 34,
                                top: 0,
                                bottom: 0,
                                width: 1,
                                backgroundColor: "rgba(196, 78, 78, 0.16)",
                                pointerEvents: "none"
                              }
                            }
                          ),
                          /* @__PURE__ */ Qt.jsx(
                            "div",
                            {
                              ref: ht,
                              style: {
                                fontFamily: "'Courier Prime', 'American Typewriter', 'Courier New', 'Nimbus Mono PS', Courier, monospace",
                                fontSize: D,
                                lineHeight: 1.24,
                                letterSpacing: "0.025em",
                                color: at,
                                textAlign: "center",
                                whiteSpace: "pre",
                                wordBreak: "keep-all",
                                textShadow: "0 0.5px 0.8px rgba(28, 25, 23, 0.22)"
                              },
                              children: he.map((F) => /* @__PURE__ */ Qt.jsx(
                                "div",
                                {
                                  style: {
                                    minHeight: "1.24em"
                                  },
                                  children: F.tokens.map((It) => /* @__PURE__ */ Qt.jsx(
                                    "span",
                                    {
                                      ref: (_e) => {
                                        I.current[It.index] = _e;
                                      },
                                      className: It.className,
                                      style: {
                                        display: "inline-block",
                                        whiteSpace: "pre",
                                        opacity: 0,
                                        willChange: "transform, opacity",
                                        ...It.style
                                      },
                                      children: It.char
                                    },
                                    It.index
                                  ))
                                },
                                F.lineIndex
                              ))
                            }
                          )
                        ]
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ Qt.jsxs(
              "svg",
              {
                width: Mc,
                height: wi,
                viewBox: `0 0 ${Mc} ${wi}`,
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
                  /* @__PURE__ */ Qt.jsxs("g", { ref: k, children: [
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
                  /* @__PURE__ */ Qt.jsxs("g", { ref: Q, transform: "translate(0, 18)", children: [
                    /* @__PURE__ */ Qt.jsx(
                      "path",
                      {
                        d: "M -40 415 Q 270 365 572 304 L 628 304 Q 930 365 1240 415",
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
    }
  );
}, Fo = {
  id: "typewriter",
  name: "Typewriter Flash Movie",
  version: "1.0.0",
  description: "Mechanical manual typewriter animation with radial steel typebars striking cotton rag paper to stamp plain text or HTML markup.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 630,
    aspectRatio: "1200/630",
    backgroundColor: "#ffffff",
    fps: 60
  },
  defaultProps: {
    text: "Modern Publishing",
    mode: "light",
    autoPlay: !0,
    loop: !1,
    speed: 1,
    holdDuration: 3,
    sound: !0,
    href: "/"
  }
};
function QS(_) {
  const a = _.container, c = mp.createRoot(a);
  let f = {
    ...Fo.defaultProps,
    ..._.props,
    onComplete: () => {
      var s;
      (s = _.onComplete) == null || s.call(_), _.dispatchEvent("flash:complete", { id: Fo.id });
    }
  };
  const r = (s) => {
    c.render(cp.createElement(VS, s));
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
const ZS = {
  manifest: Fo,
  mount: QS
};
var mv;
typeof window < "u" && ((mv = window.FlashPlayer) == null || mv.registerMovie(ZS));
export {
  ZS as default,
  ZS as definition,
  Fo as manifest,
  QS as mount
};

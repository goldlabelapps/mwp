function Jg(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var so = { exports: {} }, at = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var M1;
function Fg() {
  if (M1) return at;
  M1 = 1;
  var _ = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), S = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), D = Symbol.iterator;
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
  }, R = Object.assign, X = {};
  function q(O, w, et) {
    this.props = O, this.context = w, this.refs = X, this.updater = et || T;
  }
  q.prototype.isReactComponent = {}, q.prototype.setState = function(O, w) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, w, "setState");
  }, q.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function V() {
  }
  V.prototype = q.prototype;
  function Q(O, w, et) {
    this.props = O, this.context = w, this.refs = X, this.updater = et || T;
  }
  var G = Q.prototype = new V();
  G.constructor = Q, R(G, q.prototype), G.isPureReactComponent = !0;
  var J = Array.isArray;
  function Y() {
  }
  var j = { H: null, A: null, T: null, S: null }, L = Object.prototype.hasOwnProperty;
  function $(O, w, et) {
    var lt = et.ref;
    return {
      $$typeof: _,
      type: O,
      key: w,
      ref: lt !== void 0 ? lt : null,
      props: et
    };
  }
  function st(O, w) {
    return $(O.type, w, O.props);
  }
  function it(O) {
    return typeof O == "object" && O !== null && O.$$typeof === _;
  }
  function rt(O) {
    var w = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(et) {
      return w[et];
    });
  }
  var At = /\/+/g;
  function ht(O, w) {
    return typeof O == "object" && O !== null && O.key != null ? rt("" + O.key) : w.toString(36);
  }
  function Z(O) {
    switch (O.status) {
      case "fulfilled":
        return O.value;
      case "rejected":
        throw O.reason;
      default:
        switch (typeof O.status == "string" ? O.then(Y, Y) : (O.status = "pending", O.then(
          function(w) {
            O.status === "pending" && (O.status = "fulfilled", O.value = w);
          },
          function(w) {
            O.status === "pending" && (O.status = "rejected", O.reason = w);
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
  function F(O, w, et, lt, Tt) {
    var bt = typeof O;
    (bt === "undefined" || bt === "boolean") && (O = null);
    var Ot = !1;
    if (O === null) Ot = !0;
    else
      switch (bt) {
        case "bigint":
        case "string":
        case "number":
          Ot = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case _:
            case a:
              Ot = !0;
              break;
            case v:
              return Ot = O._init, F(
                Ot(O._payload),
                w,
                et,
                lt,
                Tt
              );
          }
      }
    if (Ot)
      return Tt = Tt(O), Ot = lt === "" ? "." + ht(O, 0) : lt, J(Tt) ? (et = "", Ot != null && (et = Ot.replace(At, "$&/") + "/"), F(Tt, w, et, "", function(ql) {
        return ql;
      })) : Tt != null && (it(Tt) && (Tt = st(
        Tt,
        et + (Tt.key == null || O && O.key === Tt.key ? "" : ("" + Tt.key).replace(
          At,
          "$&/"
        ) + "/") + Ot
      )), w.push(Tt)), 1;
    Ot = 0;
    var P = lt === "" ? "." : lt + ":";
    if (J(O))
      for (var ut = 0; ut < O.length; ut++)
        lt = O[ut], bt = P + ht(lt, ut), Ot += F(
          lt,
          w,
          et,
          bt,
          Tt
        );
    else if (ut = U(O), typeof ut == "function")
      for (O = ut.call(O), ut = 0; !(lt = O.next()).done; )
        lt = lt.value, bt = P + ht(lt, ut++), Ot += F(
          lt,
          w,
          et,
          bt,
          Tt
        );
    else if (bt === "object") {
      if (typeof O.then == "function")
        return F(
          Z(O),
          w,
          et,
          lt,
          Tt
        );
      throw w = String(O), Error(
        "Objects are not valid as a React child (found: " + (w === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : w) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ot;
  }
  function I(O, w, et) {
    if (O == null) return O;
    var lt = [], Tt = 0;
    return F(O, lt, "", "", function(bt) {
      return w.call(et, bt, Tt++);
    }), lt;
  }
  function St(O) {
    if (O._status === -1) {
      var w = O._result, et = w();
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
  var mt = typeof reportError == "function" ? reportError : function(O) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var w = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof O == "object" && O !== null && typeof O.message == "string" ? String(O.message) : String(O),
        error: O
      });
      if (!window.dispatchEvent(w)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", O);
      return;
    }
    console.error(O);
  };
  function fe(O) {
    var w = j.T, et = {};
    et.types = w !== null ? w.types : null, j.T = et;
    try {
      var lt = O(), Tt = j.S;
      Tt !== null && Tt(et, lt), typeof lt == "object" && lt !== null && typeof lt.then == "function" && lt.then(Y, mt);
    } catch (bt) {
      mt(bt);
    } finally {
      w !== null && et.types !== null && (w.types = et.types), j.T = w;
    }
  }
  function ce(O) {
    var w = j.T;
    if (w !== null) {
      var et = w.types;
      et === null ? w.types = [O] : et.indexOf(O) === -1 && et.push(O);
    } else fe(ce.bind(null, O));
  }
  var Sl = {
    map: I,
    forEach: function(O, w, et) {
      I(
        O,
        function() {
          w.apply(this, arguments);
        },
        et
      );
    },
    count: function(O) {
      var w = 0;
      return I(O, function() {
        w++;
      }), w;
    },
    toArray: function(O) {
      return I(O, function(w) {
        return w;
      }) || [];
    },
    only: function(O) {
      if (!it(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return at.Activity = S, at.Children = Sl, at.Component = q, at.Fragment = c, at.Profiler = r, at.PureComponent = Q, at.StrictMode = f, at.Suspense = y, at.ViewTransition = b, at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, at.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return j.H.useMemoCache(O);
    }
  }, at.addTransitionType = ce, at.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, at.cacheSignal = function() {
    return null;
  }, at.cloneElement = function(O, w, et) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var lt = R({}, O.props), Tt = O.key;
    if (w != null)
      for (bt in w.key !== void 0 && (Tt = "" + w.key), w)
        !L.call(w, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && w.ref === void 0 || (lt[bt] = w[bt]);
    var bt = arguments.length - 2;
    if (bt === 1) lt.children = et;
    else if (1 < bt) {
      for (var Ot = Array(bt), P = 0; P < bt; P++)
        Ot[P] = arguments[P + 2];
      lt.children = Ot;
    }
    return $(O.type, Tt, lt);
  }, at.createContext = function(O) {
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
  }, at.createElement = function(O, w, et) {
    var lt, Tt = {}, bt = null;
    if (w != null)
      for (lt in w.key !== void 0 && (bt = "" + w.key), w)
        L.call(w, lt) && lt !== "key" && lt !== "__self" && lt !== "__source" && (Tt[lt] = w[lt]);
    var Ot = arguments.length - 2;
    if (Ot === 1) Tt.children = et;
    else if (1 < Ot) {
      for (var P = Array(Ot), ut = 0; ut < Ot; ut++)
        P[ut] = arguments[ut + 2];
      Tt.children = P;
    }
    if (O && O.defaultProps)
      for (lt in Ot = O.defaultProps, Ot)
        Tt[lt] === void 0 && (Tt[lt] = Ot[lt]);
    return $(O, bt, Tt);
  }, at.createRef = function() {
    return { current: null };
  }, at.forwardRef = function(O) {
    return { $$typeof: d, render: O };
  }, at.isValidElement = it, at.lazy = function(O) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: O },
      _init: St
    };
  }, at.memo = function(O, w) {
    return {
      $$typeof: g,
      type: O,
      compare: w === void 0 ? null : w
    };
  }, at.startTransition = fe, at.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, at.use = function(O) {
    return j.H.use(O);
  }, at.useActionState = function(O, w, et) {
    return j.H.useActionState(O, w, et);
  }, at.useCallback = function(O, w) {
    return j.H.useCallback(O, w);
  }, at.useContext = function(O) {
    return j.H.useContext(O);
  }, at.useDebugValue = function() {
  }, at.useDeferredValue = function(O, w) {
    return j.H.useDeferredValue(O, w);
  }, at.useEffect = function(O, w) {
    return j.H.useEffect(O, w);
  }, at.useEffectEvent = function(O) {
    return j.H.useEffectEvent(O);
  }, at.useId = function() {
    return j.H.useId();
  }, at.useImperativeHandle = function(O, w, et) {
    return j.H.useImperativeHandle(O, w, et);
  }, at.useInsertionEffect = function(O, w) {
    return j.H.useInsertionEffect(O, w);
  }, at.useLayoutEffect = function(O, w) {
    return j.H.useLayoutEffect(O, w);
  }, at.useMemo = function(O, w) {
    return j.H.useMemo(O, w);
  }, at.useOptimistic = function(O, w) {
    return j.H.useOptimistic(O, w);
  }, at.useReducer = function(O, w, et) {
    return j.H.useReducer(O, w, et);
  }, at.useRef = function(O) {
    return j.H.useRef(O);
  }, at.useState = function(O) {
    return j.H.useState(O);
  }, at.useSyncExternalStore = function(O, w, et) {
    return j.H.useSyncExternalStore(
      O,
      w,
      et
    );
  }, at.useTransition = function() {
    return j.H.useTransition();
  }, at.version = "19.3.1", at;
}
var D1;
function Go() {
  return D1 || (D1 = 1, so.exports = Fg()), so.exports;
}
var Pl = Go();
const kg = /* @__PURE__ */ Jg(Pl);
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
var C1;
function Wg() {
  return C1 || (C1 = 1, (function(_) {
    function a(Z, F) {
      var I = Z.length;
      Z.push(F);
      t: for (; 0 < I; ) {
        var St = I - 1 >>> 1, mt = Z[St];
        if (0 < r(mt, F))
          Z[St] = F, Z[I] = mt, I = St;
        else break t;
      }
    }
    function c(Z) {
      return Z.length === 0 ? null : Z[0];
    }
    function f(Z) {
      if (Z.length === 0) return null;
      var F = Z[0], I = Z.pop();
      if (I !== F) {
        Z[0] = I;
        t: for (var St = 0, mt = Z.length, fe = mt >>> 1; St < fe; ) {
          var ce = 2 * (St + 1) - 1, Sl = Z[ce], O = ce + 1, w = Z[O];
          if (0 > r(Sl, I))
            O < mt && 0 > r(w, Sl) ? (Z[St] = w, Z[O] = I, St = O) : (Z[St] = Sl, Z[ce] = I, St = ce);
          else if (O < mt && 0 > r(w, I))
            Z[St] = w, Z[O] = I, St = O;
          else break t;
        }
      }
      return F;
    }
    function r(Z, F) {
      var I = Z.sortIndex - F.sortIndex;
      return I !== 0 ? I : Z.id - F.id;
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
    var y = [], g = [], v = 1, S = null, b = 3, D = !1, U = !1, T = !1, R = !1, X = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, V = typeof setImmediate < "u" ? setImmediate : null;
    function Q(Z) {
      for (var F = c(g); F !== null; ) {
        if (F.callback === null) f(g);
        else if (F.startTime <= Z)
          f(g), F.sortIndex = F.expirationTime, a(y, F);
        else break;
        F = c(g);
      }
    }
    function G(Z) {
      if (T = !1, Q(Z), !U)
        if (c(y) !== null)
          U = !0, J || (J = !0, it());
        else {
          var F = c(g);
          F !== null && ht(G, F.startTime - Z);
        }
    }
    var J = !1, Y = -1, j = 5, L = -1;
    function $() {
      return R ? !0 : !(_.unstable_now() - L < j);
    }
    function st() {
      if (R = !1, J) {
        var Z = _.unstable_now();
        L = Z;
        var F = !0;
        try {
          t: {
            U = !1, T && (T = !1, q(Y), Y = -1), D = !0;
            var I = b;
            try {
              e: {
                for (Q(Z), S = c(y); S !== null && !(S.expirationTime > Z && $()); ) {
                  var St = S.callback;
                  if (typeof St == "function") {
                    S.callback = null, b = S.priorityLevel;
                    var mt = St(
                      S.expirationTime <= Z
                    );
                    if (Z = _.unstable_now(), typeof mt == "function") {
                      S.callback = mt, Q(Z), F = !0;
                      break e;
                    }
                    S === c(y) && f(y), Q(Z);
                  } else f(y);
                  S = c(y);
                }
                if (S !== null) F = !0;
                else {
                  var fe = c(g);
                  fe !== null && ht(
                    G,
                    fe.startTime - Z
                  ), F = !1;
                }
              }
              break t;
            } finally {
              S = null, b = I, D = !1;
            }
            F = void 0;
          }
        } finally {
          F ? it() : J = !1;
        }
      }
    }
    var it;
    if (typeof V == "function")
      it = function() {
        V(st);
      };
    else if (typeof MessageChannel < "u") {
      var rt = new MessageChannel(), At = rt.port2;
      rt.port1.onmessage = st, it = function() {
        At.postMessage(null);
      };
    } else
      it = function() {
        X(st, 0);
      };
    function ht(Z, F) {
      Y = X(function() {
        Z(_.unstable_now());
      }, F);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Z) {
      Z.callback = null;
    }, _.unstable_forceFrameRate = function(Z) {
      0 > Z || 125 < Z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < Z ? Math.floor(1e3 / Z) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, _.unstable_next = function(Z) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = b;
      }
      var I = b;
      b = F;
      try {
        return Z();
      } finally {
        b = I;
      }
    }, _.unstable_requestPaint = function() {
      R = !0;
    }, _.unstable_runWithPriority = function(Z, F) {
      switch (Z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Z = 3;
      }
      var I = b;
      b = Z;
      try {
        return F();
      } finally {
        b = I;
      }
    }, _.unstable_scheduleCallback = function(Z, F, I) {
      var St = _.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? St + I : St) : I = St, Z) {
        case 1:
          var mt = -1;
          break;
        case 2:
          mt = 250;
          break;
        case 5:
          mt = 1073741823;
          break;
        case 4:
          mt = 1e4;
          break;
        default:
          mt = 5e3;
      }
      return mt = I + mt, Z = {
        id: v++,
        callback: F,
        priorityLevel: Z,
        startTime: I,
        expirationTime: mt,
        sortIndex: -1
      }, I > St ? (Z.sortIndex = I, a(g, Z), c(y) === null && Z === c(g) && (T ? (q(Y), Y = -1) : T = !0, ht(G, I - St))) : (Z.sortIndex = mt, a(y, Z), U || D || (U = !0, J || (J = !0, it()))), Z;
    }, _.unstable_shouldYield = $, _.unstable_wrapCallback = function(Z) {
      var F = b;
      return function() {
        var I = b;
        b = F;
        try {
          return Z.apply(this, arguments);
        } finally {
          b = I;
        }
      };
    };
  })(_o)), _o;
}
var N1;
function $g() {
  return N1 || (N1 = 1, ho.exports = Wg()), ho.exports;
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
var x1;
function Ig() {
  if (x1) return ve;
  x1 = 1;
  var _ = Go();
  function a(v) {
    var S = "https://react.dev/errors/" + v;
    if (1 < arguments.length) {
      S += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        S += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + v + "; visit " + S + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function d(v, S, b) {
    var D = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: r,
      key: D == null ? null : D === h ? h : "" + D,
      children: v,
      containerInfo: S,
      implementation: b
    };
  }
  var y = _.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function g(v, S) {
    if (v === "font") return "";
    if (typeof S == "string")
      return S === "use-credentials" ? S : "";
  }
  return ve.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, ve.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, ve.createPortal = function(v, S) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!S || S.nodeType !== 1 && S.nodeType !== 9 && S.nodeType !== 11)
      throw Error(a(299));
    return d(v, S, null, b);
  }, ve.flushSync = function(v) {
    var S = y.T, b = f.p;
    try {
      if (y.T = null, f.p = 2, v) return v();
    } finally {
      y.T = S, f.p = b, f.d.f();
    }
  }, ve.preconnect = function(v, S) {
    typeof v == "string" && (S ? (S = S.crossOrigin, S = typeof S == "string" ? S === "use-credentials" ? S : "" : void 0) : S = null, f.d.C(v, S));
  }, ve.prefetchDNS = function(v) {
    typeof v == "string" && f.d.D(v);
  }, ve.preinit = function(v, S) {
    if (typeof v == "string" && S && typeof S.as == "string") {
      var b = S.as, D = g(b, S.crossOrigin), U = typeof S.integrity == "string" ? S.integrity : void 0, T = typeof S.fetchPriority == "string" ? S.fetchPriority : void 0;
      b === "style" ? f.d.S(
        v,
        typeof S.precedence == "string" ? S.precedence : void 0,
        {
          crossOrigin: D,
          integrity: U,
          fetchPriority: T
        }
      ) : b === "script" && f.d.X(v, {
        crossOrigin: D,
        integrity: U,
        fetchPriority: T,
        nonce: typeof S.nonce == "string" ? S.nonce : void 0
      });
    }
  }, ve.preinitModule = function(v, S) {
    if (typeof v == "string")
      if (typeof S == "object" && S !== null) {
        if (S.as == null || S.as === "script") {
          var b = g(
            S.as,
            S.crossOrigin
          );
          f.d.M(v, {
            crossOrigin: b,
            integrity: typeof S.integrity == "string" ? S.integrity : void 0,
            nonce: typeof S.nonce == "string" ? S.nonce : void 0,
            fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
          });
        }
      } else S == null && f.d.M(v);
  }, ve.preload = function(v, S) {
    if (typeof v == "string" && typeof S == "object" && S !== null && typeof S.as == "string") {
      var b = S.as, D = g(b, S.crossOrigin);
      f.d.L(v, b, {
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
  }, ve.preloadModule = function(v, S) {
    if (typeof v == "string")
      if (S) {
        var b = g(S.as, S.crossOrigin);
        f.d.m(v, {
          as: typeof S.as == "string" && S.as !== "script" ? S.as : void 0,
          crossOrigin: b,
          integrity: typeof S.integrity == "string" ? S.integrity : void 0,
          nonce: typeof S.nonce == "string" ? S.nonce : void 0,
          fetchPriority: typeof S.fetchPriority == "string" ? S.fetchPriority : void 0
        });
      } else f.d.m(v);
  }, ve.requestFormReset = function(v) {
    f.d.r(v);
  }, ve.unstable_batchedUpdates = function(v, S) {
    return v(S);
  }, ve.useFormState = function(v, S, b) {
    return y.H.useFormState(v, S, b);
  }, ve.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, ve.version = "19.3.1", ve;
}
var R1;
function Pg() {
  if (R1) return mo.exports;
  R1 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), mo.exports = Ig(), mo.exports;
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
var U1;
function t2() {
  if (U1) return gi;
  U1 = 1;
  var _ = $g(), a = Go(), c = Pg();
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
  function R(t) {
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
  function V(t, e, l) {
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
  var Y = Object.assign, j = Symbol.for("react.element"), L = Symbol.for("react.transitional.element"), $ = Symbol.for("react.portal"), st = Symbol.for("react.fragment"), it = Symbol.for("react.strict_mode"), rt = Symbol.for("react.profiler"), At = Symbol.for("react.consumer"), ht = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), F = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), St = Symbol.for("react.memo"), mt = Symbol.for("react.lazy"), fe = Symbol.for("react.activity"), ce = Symbol.for("react.legacy_hidden"), Sl = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), w = Symbol.for("react.recoverable"), et = Symbol.iterator;
  function lt(t) {
    return t === null || typeof t != "object" ? null : (t = et && t[et] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Tt = Symbol.for("react.client.reference");
  function bt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Tt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case st:
        return "Fragment";
      case rt:
        return "Profiler";
      case it:
        return "StrictMode";
      case F:
        return "Suspense";
      case I:
        return "SuspenseList";
      case fe:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case $:
          return "Portal";
        case ht:
          return t.displayName || "Context";
        case At:
          return (t._context.displayName || "Context") + ".Consumer";
        case Z:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case St:
          return e = t.displayName || null, e !== null ? e : bt(t.type) || "Memo";
        case mt:
          e = t._payload, t = t._init;
          try {
            return bt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ot = Array.isArray, P = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ut = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ql = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Cc = [], bu = -1;
  function pl(t) {
    return { current: t };
  }
  function re(t) {
    0 > bu || (t.current = Cc[bu], Cc[bu] = null, bu--);
  }
  function Yt(t, e) {
    bu++, Cc[bu] = t.current, t.current = e;
  }
  var Tl = pl(null), Oa = pl(null), an = pl(null), Yi = pl(null);
  function qi(t, e) {
    switch (Yt(an, e), Yt(Oa, t), Yt(Tl, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Y_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Y_(e), t = q_(e, t);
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
    re(Tl), Yt(Tl, t);
  }
  function Eu() {
    re(Tl), re(Oa), re(an);
  }
  function Nc(t) {
    var e = t.memoizedState;
    e !== null && (sa._currentValue = e.memoizedState, Yt(Yi, t)), e = Tl.current;
    var l = q_(e, t.type);
    e !== l && (Yt(Oa, t), Yt(Tl, l));
  }
  function Gi(t) {
    Oa.current === t && (re(Tl), re(Oa)), Yi.current === t && (re(Yi), sa._currentValue = ql);
  }
  var xc, n0;
  function fn(t) {
    if (xc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        xc = e && e[1] || "", n0 = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + xc + t + n0;
  }
  var Rc = !1;
  function Uc(t, e) {
    if (!t || Rc) return "";
    Rc = !0;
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
                  var N = Object.getOwnPropertyDescriptor(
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
                  B && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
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
                  var x = `
` + p[n].replace(" at new ", " at ");
                  return t.displayName && x.includes("<anonymous>") && (x = x.replace("<anonymous>", t.displayName)), x;
                }
              while (1 <= n && 0 <= u);
            break;
          }
      }
    } finally {
      Rc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? fn(l) : "";
  }
  function $m(t, e) {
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
  function u0(t) {
    try {
      var e = "", l = null;
      do
        e += $m(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Hc = Object.prototype.hasOwnProperty, Bc = _.unstable_scheduleCallback, Yc = _.unstable_cancelCallback, Im = _.unstable_shouldYield, Pm = _.unstable_requestPaint, qe = _.unstable_now, tv = _.unstable_getCurrentPriorityLevel, a0 = _.unstable_ImmediatePriority, i0 = _.unstable_UserBlockingPriority, Xi = _.unstable_NormalPriority, ev = _.unstable_LowPriority, f0 = _.unstable_IdlePriority, lv = _.log, nv = _.unstable_setDisableYieldValue, za = null, Ge = null;
  function cn(t) {
    if (typeof lv == "function" && nv(t), Ge && typeof Ge.setStrictMode == "function")
      try {
        Ge.setStrictMode(za, t);
      } catch {
      }
  }
  var Xe = Math.clz32 ? Math.clz32 : iv, uv = Math.log, av = Math.LN2;
  function iv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (uv(t) / av | 0) | 0;
  }
  var ji = 256, wi = 262144, Vi = 4194304;
  function Ln(t) {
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
  function Qi(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var u = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~i, n !== 0 ? u = Ln(n) : (o &= m, o !== 0 ? u = Ln(o) : l || (l = m & ~t, l !== 0 && (u = Ln(l))))) : (m = n & ~i, m !== 0 ? u = Ln(m) : o !== 0 ? u = Ln(o) : l || (l = n & ~t, l !== 0 && (u = Ln(l)))), u === 0 ? 0 : e !== 0 && e !== u && (e & i) === 0 && (i = u & -u, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : u;
  }
  function Aa(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function c0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - Xe(l), u = 1 << n;
        e |= t[n], l &= ~u;
      }
    return e;
  }
  function fv(t, e) {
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
  function r0() {
    var t = Vi;
    return Vi <<= 1, (Vi & 62914560) === 0 && (Vi = 4194304), t;
  }
  function qc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ma(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function cv(t, e, l, n, u, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, p = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var x = 31 - Xe(l), B = 1 << x;
      m[x] = 0, p[x] = -1;
      var z = M[x];
      if (z !== null)
        for (M[x] = null, x = 0; x < z.length; x++) {
          var N = z[x];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~B;
    }
    n !== 0 && s0(t, n, 0), i !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function s0(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - Xe(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function o0(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - Xe(l), u = 1 << n;
      u & e | t[n] & e && (t[n] |= e), l &= ~u;
    }
  }
  function h0(t, e) {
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
  function d0() {
    var t = ut.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : p1(t.type));
  }
  function _0(t, e) {
    var l = ut.p;
    try {
      return ut.p = t, e();
    } finally {
      ut.p = l;
    }
  }
  var Gl = Math.random().toString(36).slice(2), se = "__reactFiber$" + Gl, ze = "__reactProps$" + Gl, Ou = "__reactContainer$" + Gl, m0 = "__reactEvents$" + Gl, rv = "__reactListeners$" + Gl, sv = "__reactHandles$" + Gl, v0 = "__reactResources$" + Gl, Da = "__reactMarker$" + Gl, Li = "__reactLoad$" + Gl;
  function Zi(t) {
    delete t[se], delete t[ze], delete t[rv], delete t[sv];
  }
  function Zn(t) {
    var e;
    if (e = t[se]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ou] || l[se]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = t1(t); t !== null; ) {
            if (l = t[se]) return l;
            t = t1(t);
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
    var e = t[v0];
    return e || (e = t[v0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function le(t) {
    t[Da] = !0;
  }
  function y0(t) {
    t[Li] = void 0;
  }
  var g0 = /* @__PURE__ */ new Set(), S0 = {};
  function Kn(t, e) {
    Mu(t, e), Mu(t + "Capture", e);
  }
  function Mu(t, e) {
    for (S0[t] = e, t = 0; t < e.length; t++)
      g0.add(e[t]);
  }
  var ov = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), p0 = {}, T0 = {};
  function hv(t) {
    return Hc.call(T0, t) ? !0 : Hc.call(p0, t) ? !1 : ov.test(t) ? T0[t] = !0 : (p0[t] = !0, !1);
  }
  var Et = !1;
  function b0() {
    var t = Et;
    return Et = !1, t;
  }
  function Ki(t, e, l) {
    if (hv(e))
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
  function Xl(t, e, l, n) {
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
  function je(t) {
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
  function E0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function dv(t, e, l) {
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
  function jc(t) {
    if (!t._valueTracker) {
      var e = E0(t) ? "checked" : "value";
      t._valueTracker = dv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function O0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = E0(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var _v = /[\n"\\]/g;
  function el(t) {
    return t.replace(
      _v,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function wc(t, e, l, n, u, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + je(e)) : t.value !== "" + je(e) && (t.value = "" + je(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Vc(t, je(t.value)) : Vc(t, je(e)) : l != null ? Vc(t, je(l)) : n != null && t.removeAttribute("value"), u == null && i != null && (t.defaultChecked = !!i), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + je(m) : t.removeAttribute("name");
  }
  function z0(t, e, l, n, u, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        jc(t);
        return;
      }
      l = l != null ? "" + je(l) : "", e = e != null ? "" + je(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? u, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), jc(t);
  }
  function Vc(t, e) {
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
      for (l = "" + je(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          t[u].selected = !0, n && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function A0(t, e, l) {
    if (e != null && (e = "" + je(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + je(l) : "";
  }
  function M0(t, e, l, n) {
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
    l = je(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), jc(t);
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
  var mv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function D0(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || mv.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function C0(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Et = !0);
      for (var u in e)
        n = e[u], e.hasOwnProperty(u) && l[u] !== n && (D0(t, u, n), Et = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && D0(t, i, e[i]);
  }
  function Qc(t) {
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
  var vv = /* @__PURE__ */ new Map([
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
  ]), yv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Fi(t) {
    return yv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function bl() {
  }
  var Lc = null;
  function Zc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Nu = null, xu = null;
  function N0(t) {
    var e = zu(t);
    if (e && (t = e.stateNode)) {
      var l = t[ze] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (wc(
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
              'input[name="' + el(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var n = l[e];
              if (n !== t && n.form === t.form) {
                var u = n[ze] || null;
                if (!u) throw Error(f(90));
                wc(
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
              n = l[e], n.form === t.form && O0(n);
          }
          break t;
        case "textarea":
          A0(t, l.value, l.defaultValue);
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
      if (Kc = !1, (Nu !== null || xu !== null) && (kf(), Nu && (e = Nu, t = xu, xu = Nu = null, N0(e), t)))
        for (e = 0; e < t.length; e++) N0(t[e]);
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
      var xa = {};
      Object.defineProperty(xa, "passive", {
        get: function() {
          Jc = !0;
        }
      }), window.addEventListener("test", xa, xa), window.removeEventListener("test", xa, xa);
    } catch {
      Jc = !1;
    }
  var rn = null, Fc = null, ki = null;
  function R0() {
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
  function U0() {
    return !1;
  }
  function Te(t) {
    function e(l, n, u, i, o) {
      this._reactName = l, this._targetInst = u, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? $i : U0, this.isPropagationStopped = U0, this;
    }
    return Y(e.prototype, {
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
  }, Ii = Te(sn), Ra = Y({}, sn, { view: 0, detail: 0 }), gv = Te(Ra), kc, Wc, Ua, Pi = Y({}, Ra, {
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
  }), H0 = Te(Pi), Sv = Y({}, Pi, { dataTransfer: 0 }), pv = Te(Sv), Tv = Y({}, Ra, { relatedTarget: 0 }), $c = Te(Tv), bv = Y({}, sn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Ev = Te(bv), Ov = Y({}, sn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), zv = Te(Ov), Av = Y({}, sn, { data: 0 }), B0 = Te(Av), Mv = {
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
  }, Dv = {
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
  }, Cv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Nv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Cv[t]) ? !!e[t] : !1;
  }
  function Ic() {
    return Nv;
  }
  var xv = Y({}, Ra, {
    key: function(t) {
      if (t.key) {
        var e = Mv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Wi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Dv[t.keyCode] || "Unidentified" : "";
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
  }), Rv = Te(xv), Uv = Y({}, Pi, {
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
  }), Y0 = Te(Uv), Hv = Y({}, sn, { submitter: 0 }), Bv = Te(Hv), Yv = Y({}, Ra, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ic
  }), qv = Te(Yv), Gv = Y({}, sn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Xv = Te(Gv), jv = Y({}, Pi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), wv = Te(jv), Vv = Y({}, sn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Qv = Te(Vv), Lv = [9, 13, 27, 32], Pc = jl && "CompositionEvent" in window, Ha = null;
  jl && "documentMode" in document && (Ha = document.documentMode);
  var Zv = jl && "TextEvent" in window && !Ha, q0 = jl && (!Pc || Ha && 8 < Ha && 11 >= Ha), G0 = " ", X0 = !1;
  function j0(t, e) {
    switch (t) {
      case "keyup":
        return Lv.indexOf(e.keyCode) !== -1;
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
  function w0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ru = !1;
  function Kv(t, e) {
    switch (t) {
      case "compositionend":
        return w0(e);
      case "keypress":
        return e.which !== 32 ? null : (X0 = !0, G0);
      case "textInput":
        return t = e.data, t === G0 && X0 ? null : t;
      default:
        return null;
    }
  }
  function Jv(t, e) {
    if (Ru)
      return t === "compositionend" || !Pc && j0(t, e) ? (t = R0(), ki = Fc = rn = null, Ru = !1, t) : null;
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
        return q0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Fv = {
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
  function V0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Fv[t.type] : e === "textarea";
  }
  function Q0(t, e, l, n) {
    Nu ? xu ? xu.push(n) : xu = [n] : Nu = n, e = ec(e, "onChange"), 0 < e.length && (l = new Ii(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Ba = null, Ya = null;
  function kv(t) {
    N_(t, 0);
  }
  function tf(t) {
    var e = Ca(t);
    if (O0(e)) return t;
  }
  function L0(t, e) {
    if (t === "change") return e;
  }
  var Z0 = !1;
  if (jl) {
    var tr;
    if (jl) {
      var er = "oninput" in document;
      if (!er) {
        var K0 = document.createElement("div");
        K0.setAttribute("oninput", "return;"), er = typeof K0.oninput == "function";
      }
      tr = er;
    } else tr = !1;
    Z0 = tr && (!document.documentMode || 9 < document.documentMode);
  }
  function J0() {
    Ba && (Ba.detachEvent("onpropertychange", F0), Ya = Ba = null);
  }
  function F0(t) {
    if (t.propertyName === "value" && tf(Ya)) {
      var e = [];
      Q0(
        e,
        Ya,
        t,
        Zc(t)
      ), x0(kv, e);
    }
  }
  function Wv(t, e, l) {
    t === "focusin" ? (J0(), Ba = e, Ya = l, Ba.attachEvent("onpropertychange", F0)) : t === "focusout" && J0();
  }
  function $v(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return tf(Ya);
  }
  function Iv(t, e) {
    if (t === "click") return tf(e);
  }
  function Pv(t, e) {
    if (t === "input" || t === "change")
      return tf(e);
  }
  function ty(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var we = typeof Object.is == "function" ? Object.is : ty;
  function qa(t, e) {
    if (we(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var u = l[n];
      if (!Hc.call(e, u) || !we(t[u], e[u]))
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
  function k0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function W0(t, e) {
    var l = k0(t);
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
      l = k0(l);
    }
  }
  function $0(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? $0(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function I0(t) {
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
  var ey = jl && "documentMode" in document && 11 >= document.documentMode, Uu = null, ur = null, Ga = null, ar = !1;
  function P0(t, e, l) {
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
  }, ir = {}, th = {};
  jl && (th = document.createElement("div").style, "AnimationEvent" in window || (delete Hu.animationend.animation, delete Hu.animationiteration.animation, delete Hu.animationstart.animation), "TransitionEvent" in window || delete Hu.transitionend.transition);
  function Fn(t) {
    if (ir[t]) return ir[t];
    if (!Hu[t]) return t;
    var e = Hu[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in th)
        return ir[t] = e[l];
    return t;
  }
  var eh = Fn("animationend"), lh = Fn("animationiteration"), nh = Fn("animationstart"), ly = Fn("transitionrun"), ny = Fn("transitionstart"), uy = Fn("transitioncancel"), uh = Fn("transitionend"), ah = /* @__PURE__ */ new Map(), fr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  fr.push("scrollEnd");
  function dl(t, e) {
    ah.set(t, e), Kn(e, [t]);
  }
  var ay = 0;
  function wl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = yl.identifierPrefix;
    var l = ay++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function ih(t) {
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
  function Vl(t, e) {
    return t = ih(t), e = ih(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  }, ll = [], Bu = 0, cr = 0;
  function lf() {
    for (var t = Bu, e = cr = Bu = 0; e < t; ) {
      var l = ll[e];
      ll[e++] = null;
      var n = ll[e];
      ll[e++] = null;
      var u = ll[e];
      ll[e++] = null;
      var i = ll[e];
      if (ll[e++] = null, n !== null && u !== null) {
        var o = n.pending;
        o === null ? u.next = u : (u.next = o.next, o.next = u), n.pending = u;
      }
      i !== 0 && fh(l, u, i);
    }
  }
  function nf(t, e, l, n) {
    ll[Bu++] = t, ll[Bu++] = e, ll[Bu++] = l, ll[Bu++] = n, cr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function rr(t, e, l, n) {
    return nf(t, e, l, n), uf(t);
  }
  function kn(t, e) {
    return nf(t, null, null, e), uf(t);
  }
  function fh(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var u = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (u = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, u && e !== null && (u = 31 - Xe(l), t = i.hiddenUpdates, n = t[u], n === null ? t[u] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function uf(t) {
    if (50 < ii)
      throw ii = 0, Ff = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Yu = {};
  function iy(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Ae(t, e, l, n) {
    return new iy(t, e, l, n);
  }
  function sr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Ql(t, e) {
    var l = t.alternate;
    return l === null ? (l = Ae(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function ch(t, e) {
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
      o = Hg(
        t,
        l,
        Tl.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case fe:
          return t = Ae(31, l, e, u), t.elementType = fe, t.lanes = i, t;
        case st:
          return Wn(l.children, u, i, e);
        case it:
          o = 8, u |= 24;
          break;
        case rt:
          return t = Ae(12, l, e, u | 2), t.elementType = rt, t.lanes = i, t;
        case F:
          return t = Ae(13, l, e, u), t.elementType = F, t.lanes = i, t;
        case I:
          return t = Ae(19, l, e, u), t.elementType = I, t.lanes = i, t;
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
              case ht:
                o = 10;
                break t;
              case At:
                o = 9;
                break t;
              case Z:
                o = 11;
                break t;
              case St:
                o = 14;
                break t;
              case mt:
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
  function rh(t) {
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
  var sh = /* @__PURE__ */ new WeakMap();
  function nl(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = sh.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: u0(e)
      }, sh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: u0(e)
    };
  }
  var qu = [], Gu = 0, ff = null, Xa = 0, ul = [], al = 0, on = null, El = 1, Ol = "";
  function Ll(t, e) {
    qu[Gu++] = Xa, qu[Gu++] = ff, ff = t, Xa = e;
  }
  function oh(t, e, l) {
    ul[al++] = El, ul[al++] = Ol, ul[al++] = on, on = t;
    var n = El;
    t = Ol;
    var u = 32 - Xe(n) - 1;
    n &= ~(1 << u), l += 1;
    var i = 32 - Xe(e) + u;
    if (30 < i) {
      var o = u - u % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, u -= o, El = 1 << 32 - Xe(e) + u | l << u | n, Ol = i + t;
    } else
      El = 1 << i | l << u | n, Ol = t;
  }
  function cf(t) {
    t.return !== null && (Ll(t, 1), oh(t, 1, 0));
  }
  function dr(t) {
    for (; t === ff; )
      ff = qu[--Gu], qu[Gu] = null, Xa = qu[--Gu], qu[Gu] = null;
    for (; t === on; )
      on = ul[--al], ul[al] = null, Ol = ul[--al], ul[al] = null, El = ul[--al], ul[al] = null;
  }
  function hh(t, e) {
    ul[al++] = El, ul[al++] = Ol, ul[al++] = on, El = e.id, Ol = e.overflow, on = t;
  }
  var ne = null, qt = null, ot = !1, hn = null, il = !1, _r = Error(f(519));
  function dn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ja(nl(e, t)), _r;
  }
  function dh(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[se] = t, e[ze] = n, l) {
      case "dialog":
        _t("cancel", e), _t("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        _t("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ci.length; l++)
          _t(ci[l], e);
        break;
      case "source":
        _t("error", e);
        break;
      case "img":
      case "image":
      case "link":
        _t("error", e), _t("load", e);
        break;
      case "details":
        _t("toggle", e);
        break;
      case "input":
        _t("invalid", e), z0(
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
        _t("invalid", e);
        break;
      case "textarea":
        _t("invalid", e), M0(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || H_(e.textContent, l) ? (n.popover != null && (_t("beforetoggle", e), _t("toggle", e)), n.onScroll != null && _t("scroll", e), n.onScrollEnd != null && _t("scrollend", e), n.onClick != null && (e.onclick = bl), e = !0) : e = !1, e || dn(t, !0);
  }
  function rf(t) {
    for (ne = t.return; ne; )
      switch (ne.tag) {
        case 5:
        case 31:
        case 13:
          il = !1;
          return;
        case 27:
        case 3:
          il = !0;
          return;
        default:
          ne = ne.return;
      }
  }
  function Xu(t) {
    if (t !== ne) return !1;
    if (!ot) return rf(t), ot = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ls(t.type, t.memoizedProps)), l = !l), l && qt && dn(t), rf(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = P_(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      qt = P_(t);
    } else
      e === 27 ? (e = qt, Cn(t.type) ? (t = Ps, Ps = null, qt = t) : qt = e) : qt = ne ? cl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function $n() {
    qt = ne = null, ot = !1;
  }
  function mr() {
    var t = hn;
    return t !== null && (Ce === null ? Ce = t : Ce.push.apply(
      Ce,
      t
    ), hn = null), t;
  }
  function ja(t) {
    hn === null ? hn = [t] : hn.push(t);
  }
  var vr = pl(null), In = null, Zl = null;
  function _n(t, e, l) {
    Yt(vr, e._currentValue), e._currentValue = l;
  }
  function Kl(t) {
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
          var m = i;
          i = u;
          for (var p = 0; p < e.length; p++)
            if (m.context === e[p]) {
              i.lanes |= l, m = i.alternate, m !== null && (m.lanes |= l), sf(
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
          var m = u.type;
          we(u.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (u === Yi.current) {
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
      if (!we(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function tu(t) {
    In = t, Zl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function oe(t) {
    return _h(In, t);
  }
  function hf(t, e) {
    return In === null && tu(t), _h(t, e);
  }
  function _h(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Zl === null) {
      if (t === null) throw Error(f(308));
      Zl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Zl = Zl.next = e;
    return l;
  }
  var fy = typeof AbortController < "u" ? AbortController : function() {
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
  }, cy = _.unstable_scheduleCallback, ry = _.unstable_NormalPriority, Wt = {
    $$typeof: ht,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function gr() {
    return {
      controller: new fy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function wa(t) {
    t.refCount--, t.refCount === 0 && cy(ry, function() {
      t.controller.abort();
    });
  }
  function mh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Va = null;
  function sy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Qa = null, Sr = 0, eu = 0, ju = null;
  function oy(t, e) {
    if (Qa === null) {
      var l = Qa = [];
      Sr = 0, eu = Bs(), ju = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Sr++, e.then(vh, vh), e;
  }
  function vh() {
    if (--Sr === 0 && (Va = null, Qa !== null)) {
      ju !== null && (ju.status = "fulfilled");
      var t = Qa;
      Qa = null, eu = 0, ju = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function hy(t, e) {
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
  var yh = P.S;
  P.S = function(t, e) {
    if (r_ = qe(), typeof e == "object" && e !== null && typeof e.then == "function" && oy(t, e), Va !== null)
      for (var l = ua; l !== null; )
        mh(l, Va), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = ua; n !== null; )
        mh(n, l), n = n.next;
      if (eu !== 0) {
        n = Va, n === null && (n = Va = []);
        for (var u = 0; u < l.length; u++) {
          var i = l[u];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    yh !== null && yh(t, e);
  };
  var lu = pl(null);
  function pr() {
    var t = lu.current;
    return t !== null ? t : Ht.pooledCache;
  }
  function df(t, e) {
    e === null ? Yt(lu, lu.current) : Yt(lu, e.pool);
  }
  function gh() {
    var t = pr();
    return t === null ? null : { parent: Wt._currentValue, pool: t };
  }
  var wu = Error(f(460)), Tr = Error(f(474)), _f = Error(f(542)), mf = { then: function() {
  } };
  function Sh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function ph(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(bl, bl), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, bh(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(bl, bl);
        else {
          if (t = Ht, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, bh(t), t;
        }
        throw uu = e, wu;
    }
  }
  function nu(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (uu = l, wu) : l;
    }
  }
  var uu = null;
  function Th() {
    if (uu === null) throw Error(f(459));
    var t = uu;
    return uu = null, t;
  }
  function bh(t) {
    if (t === wu || t === _f)
      throw Error(f(483));
  }
  var Vu = null, La = 0;
  function vf(t) {
    var e = La;
    return La += 1, Vu === null && (Vu = []), ph(Vu, t, e);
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
  function Eh(t) {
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
      return A = Ql(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, C) {
      return A.index = C, t ? (C = A.alternate, C !== null ? (C = C.index, C < E ? (A.flags |= 2, E) : C) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, E, C, H) {
      return E === null || E.tag !== 6 ? (E = or(C, A.mode, H), E.return = A, E) : (E = u(E, C), E.return = A, E);
    }
    function p(A, E, C, H) {
      var k = C.type;
      return k === st ? (A = x(
        A,
        E,
        C.props.children,
        H,
        C.key
      ), mn(A, C), A) : E !== null && (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === mt && nu(k) === E.type) ? (E = u(E, C.props), mn(E, C), E.return = A, E) : (E = af(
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
    function x(A, E, C, H, k) {
      return E === null || E.tag !== 7 ? (E = Wn(
        C,
        A.mode,
        H,
        k
      ), E.return = A, E) : (E = u(E, C), E.return = A, E);
    }
    function B(A, E, C) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = or(
          "" + E,
          A.mode,
          C
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case L:
            return C = af(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              C
            ), mn(C, E), C.return = A, C;
          case $:
            return E = hr(
              E,
              A.mode,
              C
            ), E.return = A, E;
          case mt:
            return E = nu(E), B(A, E, C);
        }
        if (Ot(E) || lt(E))
          return E = Wn(
            E,
            A.mode,
            C,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return B(A, vf(E), C);
        if (E.$$typeof === ht)
          return B(
            A,
            hf(A, E),
            C
          );
        yf(A, E);
      }
      return null;
    }
    function z(A, E, C, H) {
      var k = E !== null ? E.key : null;
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return k !== null ? null : m(A, E, "" + C, H);
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case L:
            return C.key === k ? p(A, E, C, H) : null;
          case $:
            return C.key === k ? M(A, E, C, H) : null;
          case mt:
            return C = nu(C), z(A, E, C, H);
        }
        if (Ot(C) || lt(C))
          return k !== null ? null : x(A, E, C, H, null);
        if (typeof C.then == "function")
          return z(
            A,
            E,
            vf(C),
            H
          );
        if (C.$$typeof === ht)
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
    function N(A, E, C, H, k) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return A = A.get(C) || null, m(E, A, "" + H, k);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case L:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, p(E, A, H, k);
          case $:
            return A = A.get(
              H.key === null ? C : H.key
            ) || null, M(E, A, H, k);
          case mt:
            return H = nu(H), N(
              A,
              E,
              C,
              H,
              k
            );
        }
        if (Ot(H) || lt(H))
          return A = A.get(C) || null, x(E, A, H, k, null);
        if (typeof H.then == "function")
          return N(
            A,
            E,
            C,
            vf(H),
            k
          );
        if (H.$$typeof === ht)
          return N(
            A,
            E,
            C,
            hf(E, H),
            k
          );
        yf(E, H);
      }
      return null;
    }
    function K(A, E, C, H) {
      for (var k = null, yt = null, tt = E, nt = E = 0, Pt = null; tt !== null && nt < C.length; nt++) {
        tt.index > nt ? (Pt = tt, tt = null) : Pt = tt.sibling;
        var pt = z(
          A,
          tt,
          C[nt],
          H
        );
        if (pt === null) {
          tt === null && (tt = Pt);
          break;
        }
        t && tt && pt.alternate === null && e(A, tt), E = i(pt, E, nt), yt === null ? k = pt : yt.sibling = pt, yt = pt, tt = Pt;
      }
      if (nt === C.length)
        return l(A, tt), ot && Ll(A, nt), k;
      if (tt === null) {
        for (; nt < C.length; nt++)
          tt = B(A, C[nt], H), tt !== null && (E = i(
            tt,
            E,
            nt
          ), yt === null ? k = tt : yt.sibling = tt, yt = tt);
        return ot && Ll(A, nt), k;
      }
      for (tt = n(tt); nt < C.length; nt++)
        Pt = N(
          tt,
          A,
          nt,
          C[nt],
          H
        ), Pt !== null && (t && (pt = Pt.alternate, pt !== null && tt.delete(pt.key === null ? nt : pt.key)), E = i(
          Pt,
          E,
          nt
        ), yt === null ? k = Pt : yt.sibling = Pt, yt = Pt);
      return t && tt.forEach(function(Hn) {
        return e(A, Hn);
      }), ot && Ll(A, nt), k;
    }
    function W(A, E, C, H) {
      if (C == null) throw Error(f(151));
      for (var k = null, yt = null, tt = E, nt = E = 0, Pt = null, pt = C.next(); tt !== null && !pt.done; nt++, pt = C.next()) {
        tt.index > nt ? (Pt = tt, tt = null) : Pt = tt.sibling;
        var Hn = z(A, tt, pt.value, H);
        if (Hn === null) {
          tt === null && (tt = Pt);
          break;
        }
        t && tt && Hn.alternate === null && e(A, tt), E = i(Hn, E, nt), yt === null ? k = Hn : yt.sibling = Hn, yt = Hn, tt = Pt;
      }
      if (pt.done)
        return l(A, tt), ot && Ll(A, nt), k;
      if (tt === null) {
        for (; !pt.done; nt++, pt = C.next())
          pt = B(A, pt.value, H), pt !== null && (E = i(pt, E, nt), yt === null ? k = pt : yt.sibling = pt, yt = pt);
        return ot && Ll(A, nt), k;
      }
      for (tt = n(tt); !pt.done; nt++, pt = C.next())
        pt = N(tt, A, nt, pt.value, H), pt !== null && (t && (Pt = pt.alternate, Pt !== null && tt.delete(
          Pt.key === null ? nt : Pt.key
        )), E = i(pt, E, nt), yt === null ? k = pt : yt.sibling = pt, yt = pt);
      return t && tt.forEach(function(Kg) {
        return e(A, Kg);
      }), ot && Ll(A, nt), k;
    }
    function ct(A, E, C, H) {
      if (typeof C == "object" && C !== null && C.type === st && C.key === null && C.props.ref === void 0 && (C = C.props.children), typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case L:
            t: {
              for (var k = C.key; E !== null; ) {
                if (E.key === k) {
                  if (k = C.type, k === st) {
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
                  } else if (E.elementType === k || typeof k == "object" && k !== null && k.$$typeof === mt && nu(k) === E.type) {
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
              C.type === st ? (H = Wn(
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
          case $:
            t: {
              for (k = C.key; E !== null; ) {
                if (E.key === k)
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
          case mt:
            return C = nu(C), ct(
              A,
              E,
              C,
              H
            );
        }
        if (Ot(C))
          return K(
            A,
            E,
            C,
            H
          );
        if (lt(C)) {
          if (k = lt(C), typeof k != "function") throw Error(f(150));
          return C = k.call(C), W(
            A,
            E,
            C,
            H
          );
        }
        if (typeof C.then == "function")
          return ct(
            A,
            E,
            vf(C),
            H
          );
        if (C.$$typeof === ht)
          return ct(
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
        La = 0;
        var k = ct(
          A,
          E,
          C,
          H
        );
        return Vu = null, k;
      } catch (tt) {
        if (tt === wu || tt === _f) throw tt;
        var yt = Ae(29, tt, null, A.mode);
        return yt.lanes = H, yt.return = A, yt;
      } finally {
      }
    };
  }
  var au = Eh(!0), Oh = Eh(!1), vn = !1;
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
    if (n = n.shared, (zt & 2) !== 0) {
      var u = n.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), n.pending = e, e = uf(t), fh(t, null, l), e;
    }
    return nf(t, n, e, l), uf(t);
  }
  function Za(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, o0(t, l);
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
      var t = ju;
      if (t !== null) throw t;
    }
  }
  function Ja(t, e, l, n) {
    zr = !1;
    var u = t.updateQueue;
    vn = !1;
    var i = u.firstBaseUpdate, o = u.lastBaseUpdate, m = u.shared.pending;
    if (m !== null) {
      u.shared.pending = null;
      var p = m, M = p.next;
      p.next = null, o === null ? i = M : o.next = M, o = p;
      var x = t.alternate;
      x !== null && (x = x.updateQueue, m = x.lastBaseUpdate, m !== o && (m === null ? x.firstBaseUpdate = M : m.next = M, x.lastBaseUpdate = p));
    }
    if (i !== null) {
      var B = u.baseState;
      o = 0, x = M = p = null, m = i;
      do {
        var z = m.lane & -536870913, N = z !== m.lane;
        if (N ? (vt & z) === z : (n & z) === z) {
          z !== 0 && z === eu && (zr = !0), x !== null && (x = x.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, W = m;
            z = e;
            var ct = l;
            switch (W.tag) {
              case 1:
                if (K = W.payload, typeof K == "function") {
                  B = K.call(ct, B, z);
                  break t;
                }
                B = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = W.payload, z = typeof K == "function" ? K.call(ct, B, z) : K, z == null) break t;
                B = Y({}, B, z);
                break t;
              case 2:
                vn = !0;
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
          }, x === null ? (M = x = N, p = B) : x = x.next = N, o |= z;
        if (m = m.next, m === null) {
          if (m = u.shared.pending, m === null)
            break;
          N = m, m = N.next, N.next = null, u.lastBaseUpdate = N, u.shared.pending = null;
        }
      } while (!0);
      x === null && (p = B), u.baseState = p, u.firstBaseUpdate = M, u.lastBaseUpdate = x, i === null && (u.shared.lanes = 0), zn |= o, t.lanes = o, t.memoizedState = B;
    }
  }
  function zh(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Ah(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        zh(l[t], e);
  }
  var Sn = pl(null), gf = pl(0);
  function Mh(t, e) {
    t = $l, Yt(gf, t), Yt(Sn, e), $l = t | e.baseLanes;
  }
  function Ar() {
    Yt(gf, $l), Yt(Sn, Sn.current);
  }
  function Mr() {
    $l = gf.current, re(Sn), re(gf);
  }
  var he = pl(null), ge = null;
  function pn(t) {
    var e = t.alternate;
    Yt(de, de.current & 1), Yt(he, t), ge === null && (e === null || Sn.current !== null || e.memoizedState !== null) && (ge = t);
  }
  function Dr(t) {
    Yt(de, de.current), Yt(he, t), ge === null && (ge = t);
  }
  function Dh(t) {
    t.tag === 22 ? (Yt(de, de.current), Yt(he, t), ge === null && (ge = t)) : Tn();
  }
  function Tn() {
    Yt(de, de.current), Yt(he, he.current);
  }
  function Ve(t) {
    re(he), ge === t && (ge = null), re(de);
  }
  var de = pl(0);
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
  var Jl = 0, ft = null, Rt = null, $t = null, pf = !1, Qu = !1, iu = !1, Tf = 0, ka = 0, Lu = null, dy = 0;
  function Zt() {
    throw Error(f(321));
  }
  function Nr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!we(t[l], e[l])) return !1;
    return !0;
  }
  function xr(t, e, l, n, u, i) {
    return Jl = i, ft = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? od : hd, iu = !1, i = l(n, u), iu = !1, Qu && (i = Nh(
      e,
      l,
      n,
      u
    )), Ch(t), i;
  }
  function Ch(t) {
    P.H = Df;
    var e = Rt !== null && Rt.next !== null;
    if (Jl = 0, $t = Rt = ft = null, pf = !1, ka = 0, Lu = null, e) throw Error(f(300));
    t === null || It || (t = t.dependencies, t !== null && of(t) && (It = !0));
  }
  function Nh(t, e, l, n) {
    ft = t;
    var u = 0;
    do {
      if (Qu && (Lu = null), ka = 0, Qu = !1, 25 <= u) throw Error(f(301));
      if (u += 1, $t = Rt = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = Ty, i = e(l, n);
    } while (Qu);
    return i;
  }
  function _y() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Wa(e) : e, t = t.useState()[0], (Rt !== null ? Rt.memoizedState : null) !== t && (ft.flags |= 1024), e;
  }
  function Rr() {
    var t = Tf !== 0;
    return Tf = 0, t;
  }
  function Ur(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function Hr(t) {
    if (pf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      pf = !1;
    }
    Jl = 0, $t = Rt = ft = null, Qu = !1, ka = Tf = 0, Lu = null;
  }
  function be() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $t === null ? ft.memoizedState = $t = t : $t = $t.next = t, $t;
  }
  function Ft() {
    if (Rt === null) {
      var t = ft.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Rt.next;
    var e = $t === null ? ft.memoizedState : $t.next;
    if (e !== null)
      $t = e, Rt = t;
    else {
      if (t === null)
        throw ft.alternate === null ? Error(f(467)) : Error(f(310));
      Rt = t, t = {
        memoizedState: Rt.memoizedState,
        baseState: Rt.baseState,
        baseQueue: Rt.baseQueue,
        queue: Rt.queue,
        next: null
      }, $t === null ? ft.memoizedState = $t = t : $t = $t.next = t;
    }
    return $t;
  }
  function bf() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wa(t) {
    var e = ka;
    return ka += 1, Lu === null && (Lu = []), t = ph(Lu, t, e), e = ft, ($t === null ? e.memoizedState : $t.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? od : hd), t;
  }
  function Ef(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Wa(t);
      if (t.$$typeof === w) return;
      if (t.$$typeof === ht) return oe(t);
    }
    throw Error(f(438, String(t)));
  }
  function Br(t) {
    var e = null, l = ft.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = ft.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = bf(), ft.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Sl;
    return e.index++, l;
  }
  function Fl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Of(t) {
    var e = Ft();
    return Yr(e, Rt, t);
  }
  function Yr(t, e, l) {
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
      var m = o = null, p = null, M = e, x = !1;
      do {
        var B = M.lane & -536870913;
        if (B !== M.lane ? (vt & B) === B : (Jl & B) === B) {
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
            }), B === eu && (x = !0);
          else if ((Jl & z) === z) {
            M = M.next, z === eu && (x = !0);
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
            }, p === null ? (m = p = B, o = i) : p = p.next = B, ft.lanes |= z, zn |= z;
          B = M.action, iu && l(i, B), i = M.hasEagerState ? M.eagerState : l(i, B);
        } else
          z = {
            lane: B,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, p === null ? (m = p = z, o = i) : p = p.next = z, ft.lanes |= B, zn |= B;
        M = M.next;
      } while (M !== null && M !== e);
      if (p === null ? o = i : p.next = m, !we(i, t.memoizedState) && (It = !0, x && (l = ju, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = p, n.lastRenderedState = i;
    }
    return u === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function qr(t) {
    var e = Ft(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, u = l.pending, i = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var o = u = u.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== u);
      we(i, e.memoizedState) || (It = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function xh(t, e, l) {
    var n = ft, u = Ft(), i = ot;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !we(
      (Rt || u).memoizedState,
      l
    );
    if (o && (u.memoizedState = l, It = !0), u = u.queue, jr(Hh.bind(null, n, u, t), [
      t
    ]), t = u.getSnapshot !== e || o || $t !== null && ($t.memoizedState.tag & 1) !== 0, Zu(
      t ? 9 : 8,
      { destroy: void 0 },
      Uh.bind(null, n, u, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Ht === null) throw Error(f(349));
      i || (Jl & 127) !== 0 || Rh(n, e, l);
    }
    return l;
  }
  function Rh(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = ft.updateQueue, e === null ? (e = bf(), ft.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Uh(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Bh(e) && Yh(t);
  }
  function Hh(t, e, l) {
    return l(function() {
      Bh(e) && Yh(t);
    });
  }
  function Bh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !we(t, l);
    } catch {
      return !0;
    }
  }
  function Yh(t) {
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
      lastRenderedReducer: Fl,
      lastRenderedState: t
    }, e;
  }
  function qh(t, e, l, n) {
    return t.baseState = l, Yr(
      t,
      Rt,
      typeof n == "function" ? n : Fl
    );
  }
  function my(t, e, l, n, u) {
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
      P.T !== null ? l(!0) : i.isTransition = !1, n(i), l = e.pending, l === null ? (i.next = e.pending = i, Gh(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Gh(t, e) {
    var l = e.action, n = e.payload, u = t.state;
    if (e.isTransition) {
      var i = P.T, o = {};
      o.types = i !== null ? i.types : null, P.T = o;
      try {
        var m = l(u, n), p = P.S;
        p !== null && p(o, m), Xh(t, e, m);
      } catch (M) {
        Xr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), P.T = i;
      }
    } else
      try {
        i = l(u, n), Xh(t, e, i);
      } catch (M) {
        Xr(t, e, M);
      }
  }
  function Xh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        jh(t, e, n);
      },
      function(n) {
        return Xr(t, e, n);
      }
    ) : jh(t, e, l);
  }
  function jh(t, e, l) {
    e.status = "fulfilled", e.value = l, wh(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Gh(t, l)));
  }
  function Xr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, wh(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function wh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Vh(t, e) {
    return e;
  }
  function Qh(t, e) {
    if (ot) {
      var l = Ht.formState;
      if (l !== null) {
        t: {
          var n = ft;
          if (ot) {
            if (qt) {
              e: {
                for (var u = qt, i = il; u.nodeType !== 8; ) {
                  if (!i) {
                    u = null;
                    break e;
                  }
                  if (u = cl(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                i = u.data, u = i === "F!" || i === "F" ? u : null;
              }
              if (u) {
                qt = cl(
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
      lastRenderedReducer: Vh,
      lastRenderedState: e
    }, l.queue = n, l = cd.bind(
      null,
      ft,
      n
    ), n.dispatch = l, n = Gr(!1), i = Zr.bind(
      null,
      ft,
      !1,
      n.queue
    ), n = be(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = u, l = my.bind(
      null,
      ft,
      u,
      i,
      l
    ), u.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Lh(t) {
    var e = Ft();
    return Zh(e, Rt, t);
  }
  function Zh(t, e, l) {
    if (e = Yr(
      t,
      e,
      Vh
    )[0], t = Of(Fl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Wa(e);
      } catch (o) {
        throw o === wu ? _f : o;
      }
    else n = e;
    e = Ft();
    var u = e.queue, i = u.dispatch;
    return l !== e.memoizedState && (ft.flags |= 2048, Zu(
      9,
      { destroy: void 0 },
      vy.bind(null, u, l),
      null
    )), [n, i, t];
  }
  function vy(t, e) {
    t.action = e;
  }
  function Kh(t) {
    var e = Ft(), l = Rt;
    if (l !== null)
      return Zh(e, l, t);
    Ft(), e = e.memoizedState, l = Ft();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Zu(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = ft.updateQueue, e === null && (e = bf(), ft.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function Jh() {
    return Ft().memoizedState;
  }
  function zf(t, e, l, n) {
    var u = be();
    ft.flags |= t, u.memoizedState = Zu(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Af(t, e, l, n) {
    var u = Ft();
    n = n === void 0 ? null : n;
    var i = u.memoizedState.inst;
    Rt !== null && n !== null && Nr(n, Rt.memoizedState.deps) ? u.memoizedState = Zu(e, i, l, n) : (ft.flags |= t, u.memoizedState = Zu(
      1 | e,
      i,
      l,
      n
    ));
  }
  function Fh(t, e) {
    zf(8390656, 8, t, e);
  }
  function jr(t, e) {
    Af(2048, 8, t, e);
  }
  function yy(t) {
    ft.flags |= 4;
    var e = ft.updateQueue;
    if (e === null)
      e = bf(), ft.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function kh(t) {
    var e = Ft().memoizedState;
    return yy({ ref: e, nextImpl: t }), function() {
      if ((zt & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Wh(t, e) {
    return Af(4, 2, t, e);
  }
  function $h(t, e) {
    return Af(4, 4, t, e);
  }
  function Ih(t, e) {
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
  function Ph(t, e, l) {
    l = l != null ? l.concat([t]) : null, Af(4, 4, Ih.bind(null, e, t), l);
  }
  function wr() {
  }
  function td(t, e) {
    var l = Ft();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Nr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function ed(t, e) {
    var l = Ft();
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
  function Vr(t, e, l) {
    return l === void 0 || (Jl & 1073741824) !== 0 && (vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = o_(), ft.lanes |= t, zn |= t, l);
  }
  function ld(t, e, l, n) {
    return we(l, e) ? l : Sn.current !== null ? (t = Vr(t, l, n), we(t, e) || (It = !0), t) : (Jl & 106) === 0 || (Jl & 1073741824) !== 0 && (vt & 261930) === 0 ? (It = !0, t.memoizedState = l) : (t = o_(), ft.lanes |= t, zn |= t, e);
  }
  function nd(t, e, l, n, u) {
    var i = ut.p;
    ut.p = i !== 0 && 8 > i ? i : 8;
    var o = P.T, m = {};
    m.types = o !== null ? o.types : null, P.T = m, Zr(t, !1, e, l);
    try {
      var p = u(), M = P.S;
      if (M !== null && M(m, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var x = hy(
          p,
          n
        );
        $a(
          t,
          e,
          x,
          Ke(t)
        );
      } else
        $a(
          t,
          e,
          n,
          Ke(t)
        );
    } catch (B) {
      $a(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: B },
        Ke()
      );
    } finally {
      ut.p = i, o !== null && m.types !== null && (o.types = m.types), P.T = o;
    }
  }
  function gy() {
  }
  function Qr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var u = ud(t).queue;
    nd(
      t,
      u,
      e,
      ql,
      l === null ? gy : function() {
        return ad(t), l(n);
      }
    );
  }
  function ud(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ql,
      baseState: ql,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Fl,
        lastRenderedState: ql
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
        lastRenderedReducer: Fl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function ad(t) {
    var e = ud(t);
    e.next === null && (e = t.alternate.memoizedState), $a(
      t,
      e.next.queue,
      {},
      Ke()
    );
  }
  function Lr() {
    return oe(sa);
  }
  function id() {
    return Ft().memoizedState;
  }
  function fd() {
    return Ft().memoizedState;
  }
  function Sy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ke();
          t = yn(l);
          var n = gn(e, t, l);
          n !== null && (Ne(n, e, l), Za(n, e, l)), e = { cache: gr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function py(t, e, l) {
    var n = Ke();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Mf(t) ? rd(e, l) : (l = rr(t, e, l, n), l !== null && (Ne(l, t, n), sd(l, e, n)));
  }
  function cd(t, e, l) {
    var n = Ke();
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
    if (Mf(t)) rd(e, u);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (u.hasEagerState = !0, u.eagerState = m, we(m, o))
            return nf(t, e, u, 0), Ht === null && lf(), !1;
        } catch {
        } finally {
        }
      if (l = rr(t, e, u, n), l !== null)
        return Ne(l, t, n), sd(l, e, n), !0;
    }
    return !1;
  }
  function Zr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Bs(),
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
    return t === ft || e !== null && e === ft;
  }
  function rd(t, e) {
    Qu = pf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function sd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, o0(t, l);
    }
  }
  var Df = {
    readContext: oe,
    use: Ef,
    useCallback: Zt,
    useContext: Zt,
    useEffect: Zt,
    useImperativeHandle: Zt,
    useLayoutEffect: Zt,
    useInsertionEffect: Zt,
    useMemo: Zt,
    useReducer: Zt,
    useRef: Zt,
    useState: Zt,
    useDebugValue: Zt,
    useDeferredValue: Zt,
    useTransition: Zt,
    useSyncExternalStore: Zt,
    useId: Zt,
    useHostTransitionStatus: Zt,
    useFormState: Zt,
    useActionState: Zt,
    useOptimistic: Zt,
    useMemoCache: Zt,
    useCacheRefresh: Zt,
    useEffectEvent: Zt
  }, od = {
    readContext: oe,
    use: Ef,
    useCallback: function(t, e) {
      return be().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: oe,
    useEffect: Fh,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, zf(
        4194308,
        4,
        Ih.bind(null, e, t),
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
      }, n.queue = t, t = t.dispatch = py.bind(
        null,
        ft,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = be();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Gr(t);
      var e = t.queue, l = cd.bind(null, ft, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = be();
      return Vr(l, t, e);
    },
    useTransition: function() {
      var t = Gr(!1);
      return t = nd.bind(
        null,
        ft,
        t.queue,
        !0,
        !1
      ), be().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = ft, u = be();
      if (ot) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Ht === null)
          throw Error(f(349));
        (vt & 127) !== 0 || Rh(n, e, l);
      }
      u.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return u.queue = i, Fh(Hh.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, Zu(
        9,
        { destroy: void 0 },
        Uh.bind(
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
      var t = be(), e = Ht.identifierPrefix;
      if (ot) {
        var l = Ol, n = El;
        l = (n & ~(1 << 32 - Xe(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Tf++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = dy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Lr,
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
        ft,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Br,
    useCacheRefresh: function() {
      return be().memoizedState = Sy.bind(
        null,
        ft
      );
    },
    useEffectEvent: function(t) {
      var e = be(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((zt & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, hd = {
    readContext: oe,
    use: Ef,
    useCallback: td,
    useContext: oe,
    useEffect: jr,
    useImperativeHandle: Ph,
    useInsertionEffect: Wh,
    useLayoutEffect: $h,
    useMemo: ed,
    useReducer: Of,
    useRef: Jh,
    useState: function() {
      return Of(Fl);
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = Ft();
      return ld(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Of(Fl)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: xh,
    useId: id,
    useHostTransitionStatus: Lr,
    useFormState: Lh,
    useActionState: Lh,
    useOptimistic: function(t, e) {
      var l = Ft();
      return qh(l, Rt, t, e);
    },
    useMemoCache: Br,
    useCacheRefresh: fd,
    useEffectEvent: kh
  }, Ty = {
    readContext: oe,
    use: Ef,
    useCallback: td,
    useContext: oe,
    useEffect: jr,
    useImperativeHandle: Ph,
    useInsertionEffect: Wh,
    useLayoutEffect: $h,
    useMemo: ed,
    useReducer: qr,
    useRef: Jh,
    useState: function() {
      return qr(Fl);
    },
    useDebugValue: wr,
    useDeferredValue: function(t, e) {
      var l = Ft();
      return Rt === null ? Vr(l, t, e) : ld(
        l,
        Rt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = qr(Fl)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Wa(t),
        e
      ];
    },
    useSyncExternalStore: xh,
    useId: id,
    useHostTransitionStatus: Lr,
    useFormState: Kh,
    useActionState: Kh,
    useOptimistic: function(t, e) {
      var l = Ft();
      return Rt !== null ? qh(l, Rt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Br,
    useCacheRefresh: fd,
    useEffectEvent: kh
  };
  function Kr(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : Y({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var Jr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Ke(), u = yn(n);
      u.payload = e, l != null && (u.callback = l), e = gn(t, u, n), e !== null && (Ne(e, t, n), Za(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Ke(), u = yn(n);
      u.tag = 1, u.payload = e, l != null && (u.callback = l), e = gn(t, u, n), e !== null && (Ne(e, t, n), Za(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ke(), n = yn(l);
      n.tag = 2, e != null && (n.callback = e), e = gn(t, n, l), e !== null && (Ne(e, t, l), Za(e, t, l));
    }
  };
  function dd(t, e, l, n, u, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !qa(l, n) || !qa(u, i) : !0;
  }
  function _d(t, e, l, n) {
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
      l === e && (l = Y({}, l));
      for (var u in t)
        l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function md(t) {
    ef(t);
  }
  function vd(t) {
    console.error(t);
  }
  function yd(t) {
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
  function gd(t, e, l) {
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
  function Sd(t) {
    return t = yn(t), t.tag = 3, t;
  }
  function pd(t, e, l, n) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var i = n.value;
      t.payload = function() {
        return u(i);
      }, t.callback = function() {
        gd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      gd(e, l, n), typeof u != "function" && (An === null ? An = /* @__PURE__ */ new Set([this]) : An.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function by(t, e, l, n, u) {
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
            return ge === null ? Wf() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Rs(t, n, u)), !1;
          case 22:
            return l.flags |= 65536, n === mf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Rs(t, n, u)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Rs(t, n, u), Wf(), !1;
    }
    if (ot)
      return e = he.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, n !== _r && (t = Error(f(422), { cause: n }), ja(nl(t, l)))) : (n !== _r && (e = Error(f(423), {
        cause: n
      }), ja(
        nl(e, l)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, n = nl(n, l), u = Fr(
        t.stateNode,
        n,
        u
      ), Or(t, u), Kt !== 4 && (Kt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = nl(i, l), ai === null ? ai = [i] : ai.push(i), Kt !== 4 && (Kt = 2), e === null) return !0;
    n = nl(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = u & -u, l.lanes |= t, t = Fr(l.stateNode, n, t), Or(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (An === null || !An.has(i))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Sd(u), pd(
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
  var kr = Error(f(461)), It = !1;
  function ee(t, e, l, n) {
    e.child = t === null ? Oh(e, null, l, n) : au(
      e,
      t.child,
      l,
      n
    );
  }
  function Td(t, e, l, n, u) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var m in n)
        m !== "ref" && (o[m] = n[m]);
    } else o = n;
    return tu(e), n = xr(
      t,
      e,
      l,
      o,
      i,
      u
    ), m = Rr(), t !== null && !It ? (Ur(t, e, u), kl(t, e, u)) : (ot && m && cf(e), e.flags |= 1, ee(t, e, n, u), e.child);
  }
  function bd(t, e, l, n, u) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !sr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, Ed(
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
        return kl(t, e, u);
    }
    return e.flags |= 1, t = Ql(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function Ed(t, e, l, n, u) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (qa(i, n) && t.ref === e.ref)
        if (It = !1, e.pendingProps = n = i, ns(t, u))
          (t.flags & 131072) !== 0 && (It = !0);
        else
          return e.lanes = t.lanes, kl(t, e, u);
    }
    return Wr(
      t,
      e,
      l,
      n,
      u
    );
  }
  function Od(t, e, l, n) {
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
        return zd(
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
        ), i !== null ? Mh(e, i) : Ar(), Dh(e);
      else
        return n = e.lanes = 536870912, zd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (df(e, i.cachePool), Mh(e, i), Tn(), e.memoizedState = null) : (t !== null && df(e, null), Ar(), Tn());
    return ee(t, e, u, l), e.child;
  }
  function Ia(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function zd(t, e, l, n, u) {
    var i = pr();
    return i = i === null ? null : { parent: Wt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && df(e, null), Ar(), Dh(e), t !== null && Pn(t, e, n, !0), e.childLanes = u, null;
  }
  function Nf(t, e) {
    return e = xf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ad(t, e, l) {
    return au(e, t.child, null, l), t = Nf(e, e.pendingProps), t.flags |= 2, Ve(e), e.memoizedState = null, t;
  }
  function Ey(t, e, l) {
    var n = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ot) {
        if (n.mode === "hidden")
          return t = Nf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Ia(null, t);
        if (Dr(e), (t = qt) ? (t = I_(
          t,
          il
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = rh(t), l.return = e, e.child = l, ne = e, qt = null)) : t = null, t === null) throw dn(e);
        return e.lanes = 536870912, null;
      }
      return Nf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Dr(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = Ad(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (It || Pn(t, e, l, !1), u = (l & t.childLanes) !== 0, It || u) {
        if (Sn.current === null) {
          if (n = Ht, n !== null && (o = h0(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, kn(t, o), Ne(n, t, o), kr;
          Wf();
        }
        e = Ad(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, qt = cl(o.nextSibling), ne = e, ot = !0, hn = null, il = !1, t !== null && hh(e, t), e = Nf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Ql(t.child, {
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
    return tu(e), l = xr(
      t,
      e,
      l,
      n,
      void 0,
      u
    ), n = Rr(), t !== null && !It ? (Ur(t, e, u), kl(t, e, u)) : (ot && n && cf(e), e.flags |= 1, ee(t, e, l, u), e.child);
  }
  function Md(t, e, l, n, u, i) {
    return tu(e), e.updateQueue = null, l = Nh(
      e,
      n,
      l,
      u
    ), Ch(t), n = Rr(), t !== null && !It ? (Ur(t, e, i), kl(t, e, i)) : (ot && n && cf(e), e.flags |= 1, ee(t, e, l, i), e.child);
  }
  function Dd(t, e, l, n, u) {
    if (tu(e), e.stateNode === null) {
      var i = Yu, o = l.contextType;
      typeof o == "object" && o !== null && (i = oe(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Jr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, br(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? oe(o) : Yu, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Kr(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Jr.enqueueReplaceState(i, i.state, null), Ja(e, n, i, u), Ka(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, p = fu(l, m);
      i.props = p;
      var M = i.context, x = l.contextType;
      o = Yu, typeof x == "object" && x !== null && (o = oe(x));
      var B = l.getDerivedStateFromProps;
      x = typeof B == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, x || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && _d(
        e,
        i,
        n,
        o
      ), vn = !1;
      var z = e.memoizedState;
      i.state = z, Ja(e, n, i, u), Ka(), M = e.memoizedState, m || z !== M || vn ? (typeof B == "function" && (Kr(
        e,
        l,
        B,
        n
      ), M = e.memoizedState), (p = vn || dd(
        e,
        l,
        p,
        n,
        z,
        M,
        o
      )) ? (x || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = p) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, Er(t, e), o = e.memoizedProps, x = fu(l, o), i.props = x, B = e.pendingProps, z = i.context, M = l.contextType, p = Yu, typeof M == "object" && M !== null && (p = oe(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== B || z !== p) && _d(
        e,
        i,
        n,
        p
      ), vn = !1, z = e.memoizedState, i.state = z, Ja(e, n, i, u), Ka();
      var N = e.memoizedState;
      o !== B || z !== N || vn || t !== null && t.dependencies !== null && of(t.dependencies) ? (typeof m == "function" && (Kr(
        e,
        l,
        m,
        n
      ), N = e.memoizedState), (x = vn || dd(
        e,
        l,
        x,
        n,
        z,
        N,
        p
      ) || t !== null && t.dependencies !== null && of(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, N, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        N,
        p
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = N), i.props = n, i.state = N, i.context = p, n = x) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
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
    )) : ee(t, e, l, u), e.memoizedState = i.state, t = e.child) : t = kl(
      t,
      e,
      u
    ), t;
  }
  function Cd(t, e, l, n) {
    return $n(), e.flags |= 256, ee(t, e, l, n), e.child;
  }
  var $r = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ir(t) {
    return { baseLanes: t, cachePool: gh() };
  }
  function Pr(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ze), t;
  }
  function Nd(t, e, l) {
    var n = e.pendingProps, u = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (de.current & 2) !== 0), o && (u = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ot) {
        if (u ? pn(e) : Tn(), (t = qt) ? (t = I_(
          t,
          il
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: El, overflow: Ol } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = rh(t), l.return = e, e.child = l, ne = e, qt = null)) : t = null, t === null) throw dn(e);
        return Is(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, u ? (Tn(), u = e.mode, i = xf(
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
      ), e.memoizedState = $r, Ia(null, n)) : (pn(e), ts(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var p = m.dehydrated;
      if (p !== null)
        return Oy(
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
    return u ? (Tn(), u = n.fallback, i = e.mode, m = t.child, p = m.sibling, n = Ql(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, p !== null ? u = Ql(p, u) : (u = Wn(
      u,
      i,
      l,
      null
    ), u.flags |= 2), u.return = e, n.return = e, n.sibling = u, e.child = n, Ia(null, n), n = e.child, u = t.child.memoizedState, u === null ? u = Ir(l) : (i = u.cachePool, i !== null ? (m = Wt._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = gh(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: i
    }), n.memoizedState = u, n.childLanes = Pr(
      t,
      o,
      l
    ), e.memoizedState = $r, Ia(t.child, n)) : (pn(e), l = t.child, t = l.sibling, l = Ql(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function ts(t, e) {
    return e = xf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function xf(t, e) {
    return t = Ae(22, t, null, e), t.lanes = 0, t;
  }
  function Rf(t, e, l) {
    return au(e, t.child, null, l), t = ts(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Oy(t, e, l, n, u, i, o, m) {
    if (l)
      return e.flags & 256 ? (pn(e), e.flags &= -257, Rf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (Tn(), e.child = t.child, e.flags |= 128, null) : (Tn(), i = u.fallback, o = e.mode, u = xf(
        { mode: "visible", children: u.children },
        o
      ), i = Wn(
        i,
        o,
        m,
        null
      ), i.flags |= 2, u.return = e, i.return = e, u.sibling = i, e.child = u, au(e, t.child, null, m), u = e.child, u.memoizedState = Ir(m), u.childLanes = Pr(
        t,
        n,
        m
      ), e.memoizedState = $r, Ia(null, u));
    if (pn(e), Is(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var p = n.dgst;
      return n = p, n !== "" && (u = Error(f(419)), u.stack = "", u.digest = n, ja({ value: u, source: null, stack: null })), Rf(
        t,
        e,
        m
      );
    }
    if (It || Pn(t, e, m, !1), n = (m & t.childLanes) !== 0, It || n) {
      if (Sn.current !== null)
        return Rf(
          t,
          e,
          m
        );
      if (n = Ht, n !== null && (u = h0(
        n,
        m
      ), u !== 0 && u !== o.retryLane))
        throw o.retryLane = u, kn(t, u), Ne(n, t, u), kr;
      return $s(i) || Wf(), Rf(
        t,
        e,
        m
      );
    }
    return $s(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, qt = cl(i.nextSibling), ne = e, ot = !0, hn = null, il = !1, t !== null && hh(e, t), e = ts(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function xd(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), sf(t.return, e, l);
  }
  function Rd(t) {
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
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Fa(e, o), u === "backwards" && t !== null ? (es(t), ee(t, e, n, l), es(t)) : ee(t, e, n, l), n = ot ? Xa : 0, !m && t !== null && (t.flags & 128) !== 0)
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
        l = Rd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null, es(e)), Uf(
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
        l = Rd(e.child), l === null ? (u = e.child, e.child = null) : (u = l.sibling, l.sibling = null), Uf(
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
  function Ud(t, e, l) {
    var n = e.pendingProps;
    return _n(e, e.type, n.value), ee(t, e, n.children, l), e.child;
  }
  function kl(t, e, l) {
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
      for (t = e.child, l = Ql(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = Ql(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function ns(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && of(t)));
  }
  function zy(t, e, l) {
    switch (e.tag) {
      case 3:
        qi(e, e.stateNode.containerInfo), _n(e, Wt, t.memoizedState.cache), $n();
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
            return pn(e), e.flags |= 128, null;
          n = Pn(
            t,
            e,
            l,
            !1
          );
          var u = e.child.childLanes;
          return n || (l & u) !== 0 ? Nd(t, e, l) : (pn(e), t = kl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        pn(e);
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
        return e.lanes = 0, Od(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        _n(e, Wt, t.memoizedState.cache);
    }
    return kl(t, e, l);
  }
  function Hd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        It = !0;
      else {
        if (!ns(t, l) && (e.flags & 128) === 0)
          return It = !1, zy(
            t,
            e,
            l
          );
        It = (t.flags & 131072) !== 0;
      }
    else
      It = !1, ot && (e.flags & 1048576) !== 0 && oh(e, Xa, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = nu(e.elementType), e.type = t, typeof t == "function")
            sr(t) ? (n = fu(t, n), e.tag = 1, e = Dd(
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
              if (u === Z) {
                e.tag = 11, e = Td(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === St) {
                e.tag = 14, e = bd(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (u === ht) {
                e.tag = 10, e.type = t, e = Ud(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = bt(t) || t, Error(f(306, e, ""));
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
        ), Dd(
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
          if (n = o.cache, _n(e, Wt, n), n !== i.cache && yr(
            e,
            [Wt],
            l,
            !0
          ), Ka(), n = o.element, i.isDehydrated)
            if (i = {
              element: n,
              isDehydrated: !1,
              cache: o.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Cd(
                t,
                e,
                n,
                l
              );
              break t;
            } else if (n !== u) {
              u = nl(
                Error(f(424)),
                e
              ), ja(u), e = Cd(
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
              for (qt = cl(t.firstChild), ne = e, ot = !0, hn = null, il = !0, l = Oh(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if ($n(), n === u) {
              e = kl(
                t,
                e,
                l
              );
              break t;
            }
            ee(t, e, n, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ku(t, e), t === null ? (l = a1(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ot || (e.stateNode = G_(
          e.type,
          e.pendingProps,
          an.current,
          e
        )) : e.memoizedState = a1(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Nc(e), t === null && ot && (n = e.stateNode = e1(
          e.type,
          e.pendingProps,
          an.current
        ), ne = e, il = !0, u = qt, Cn(e.type) ? (Ps = u, qt = cl(n.firstChild)) : qt = u), ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ku(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ot && ((u = n = qt) && (n = Sg(
          n,
          e.type,
          e.pendingProps,
          il
        ), n !== null ? (e.stateNode = n, ne = e, qt = cl(n.firstChild), il = !1, u = !0) : u = !1), u || dn(e)), Nc(e), u = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Ls(u, i) ? n = null : o !== null && Ls(u, o) && (e.flags |= 32), e.memoizedState !== null && (u = xr(
          t,
          e,
          _y,
          null,
          null,
          l
        ), sa._currentValue = u), Ku(t, e), ee(t, e, n, l), e.child;
      case 6:
        return t === null && ot && ((t = l = qt) && (l = pg(
          l,
          e.pendingProps,
          il
        ), l !== null ? (e.stateNode = l, ne = e, qt = null, t = !0) : t = !1), t || dn(e)), null;
      case 13:
        return Nd(t, e, l);
      case 4:
        return qi(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = au(
          e,
          null,
          n,
          l
        ) : ee(t, e, n, l), e.child;
      case 11:
        return Td(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Ku(t, e), ee(t, e, n, l), e.child;
      case 8:
        return ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Ud(t, e, l);
      case 9:
        return u = e.type._context, n = e.pendingProps.children, tu(e), u = oe(u), n = n(u), e.flags |= 1, ee(t, e, n, l), e.child;
      case 14:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return Ed(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return ls(t, e, l);
      case 31:
        return Ey(t, e, l);
      case 22:
        return Od(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return tu(e), n = oe(Wt), t === null ? (u = pr(), u === null && (u = Ht, i = gr(), u.pooledCache = i, i.refCount++, i !== null && (u.pooledCacheLanes |= l), u = i), e.memoizedState = { parent: n, cache: u }, br(e), _n(e, Wt, u)) : ((t.lanes & l) !== 0 && (Er(t, e), Ja(e, null, null, l), Ka()), u = t.memoizedState, i = e.memoizedState, u.parent !== n ? (u = { parent: n, cache: n }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), _n(e, Wt, n)) : (n = i.cache, _n(e, Wt, n), n !== u.cache && yr(
          e,
          [Wt],
          l,
          !0
        ))), ee(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ot && cf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Ku(t, e), ee(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Wl(t) {
    t.flags |= 4;
  }
  function us(t, e, l, n, u) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? r1(e, n) : r1(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (m_()) t.flags |= 8192;
        else
          throw uu = mf, Tr;
    } else t.flags &= -16777217;
  }
  function Bd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !s1(e))
      if (m_()) t.flags |= 8192;
      else
        throw uu = mf, Tr;
  }
  function Hf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? r0() : 536870912, t.lanes |= e, $u |= e);
  }
  function Pa(t, e) {
    if (!ot)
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
  function Ay(t, e, l) {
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
        return Gt(e), null;
      case 1:
        return Gt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Kl(Wt), Eu(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Xu(e) ? Wl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, mr())), Gt(e), null;
      case 26:
        var u = e.type, i = e.memoizedState;
        return t === null ? (Wl(e), i !== null ? (Gt(e), Bd(e, i)) : (Gt(e), us(
          e,
          u,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Wl(e), Gt(e), Bd(e, i)) : (Gt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Wl(e), Gt(e), us(
          e,
          u,
          t,
          n,
          l
        )), null;
      case 27:
        if (Gi(e), l = an.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Tl.current, Xu(e) ? dh(e) : (t = e1(u, n, l), e.stateNode = t, Wl(e));
        }
        return Gt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Gi(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Gt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Tl.current, Xu(e))
            dh(e);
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
            n && Wl(e);
          }
        }
        return Gt(e), e.subtreeFlags &= -33554433, us(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== n && Wl(e);
        else {
          if (typeof n != "string" && e.stateNode === null)
            throw Error(f(166));
          if (t = an.current, Xu(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, u = ne, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  n = u.memoizedProps;
              }
            t[se] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || H_(t.nodeValue, l)), t || dn(e, !0);
          } else
            t = si(t).createTextNode(
              n
            ), t[se] = e, e.stateNode = t;
        }
        return Gt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = Xu(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[se] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), t = !1;
          } else
            l = mr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Gt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Xu(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(f(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(f(317));
              u[se] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Gt(e), u = !1;
          } else
            u = mr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (Ve(e), e) : (Ve(e), null);
        }
        return Ve(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, u = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (u = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== u && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), Hf(e, e.updateQueue), Gt(e), null);
      case 4:
        return Eu(), t === null && Xs(e.stateNode.containerInfo), e.flags |= 67108864, Gt(e), null;
      case 10:
        return Kl(e.type), Gt(e), null;
      case 19:
        if (Cr(e), n = e.memoizedState, n === null) return Gt(e), null;
        if (u = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (u) Pa(n, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Sf(t), i !== null) {
                  for (e.flags |= 128, Pa(n, !1), t = i.updateQueue, e.updateQueue = t, Hf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    ch(l, t), l = l.sibling;
                  return Fa(
                    e,
                    de.current & 1 | 2
                  ), ot && Ll(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && qe() > Kf && (e.flags |= 128, u = !0, Pa(n, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = Sf(i), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, Hf(e, t), Pa(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !ot)
                return Gt(e), null;
            } else
              2 * qe() - n.renderingStartTime > Kf && l !== 536870912 && (e.flags |= 128, u = !0, Pa(n, !1), e.lanes = 4194304);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = qe(), t.sibling = null, i = de.current, i = u ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || ot ? Fa(e, i) : (l = i, Yt(he, e), Yt(de, l), ge === null && (ge = e)), ot && Ll(e, n.treeForkCount), t;
        }
        return Gt(e), null;
      case 22:
      case 23:
        return Ve(e), Mr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Gt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Gt(e), l = e.updateQueue, l !== null && Hf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && re(lu), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Kl(Wt), Gt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Gt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function My(t, e) {
    switch (dr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Kl(Wt), Eu(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Gi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Ve(e), e.alternate === null)
            throw Error(f(340));
          $n();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Ve(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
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
        return Kl(e.type), null;
      case 22:
      case 23:
        return Ve(e), Mr(), t !== null && re(lu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Kl(Wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Yd(t, e) {
    switch (dr(e), e.tag) {
      case 3:
        Kl(Wt), Eu();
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
        e.memoizedState !== null && Ve(e);
        break;
      case 13:
        Ve(e);
        break;
      case 19:
        Cr(e);
        break;
      case 10:
        Kl(e.type);
        break;
      case 22:
      case 23:
        Ve(e), Mr(), t !== null && re(lu);
        break;
      case 24:
        Kl(Wt);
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
    } catch (m) {
      Nt(e, e.return, m);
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
            var o = n.inst, m = o.destroy;
            if (m !== void 0) {
              o.destroy = void 0, u = e;
              var p = l, M = m;
              try {
                M();
              } catch (x) {
                Nt(
                  u,
                  p,
                  x
                );
              }
            }
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (x) {
      Nt(e, e.return, x);
    }
  }
  function qd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Ah(e, l);
      } catch (n) {
        Nt(t, t.return, n);
      }
    }
  }
  function Gd(t, e, l) {
    l.props = fu(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      Nt(t, e, n);
    }
  }
  function zl(t, e) {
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
            var u = t.stateNode, i = wl(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== i) && (u.ref = Z_(i)), n = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new Je(t);
              S(
                t.child,
                !1,
                yg,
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
      Nt(t, e, m);
    }
  }
  function _e(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (u) {
          Nt(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Nt(t, e, u);
        }
      else l.current = null;
  }
  function Bf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        $_(
          t.stateNode,
          e[l]
        );
  }
  function Xd(t) {
    for (var e = t.return; e !== null && (is(e) && $_(t.stateNode, e.stateNode), !as(e)); )
      e = e.return;
  }
  function ei(t) {
    for (var e = t.return; e !== null && (is(e) && gg(t.stateNode, e.stateNode), !as(e)); )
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
      Nt(t, t.return, u);
    }
  }
  function cs(t, e, l) {
    try {
      var n = t.stateNode;
      Py(n, t.type, l, e), n[ze] = e;
    } catch (u) {
      Nt(t, t.return, u);
    }
  }
  function jd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Cn(t.type) || t.tag === 4;
  }
  function rs(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || jd(t.return)) return null;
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
      u = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(u), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = bl)), Bf(t, n), Et = !0;
    else if (u !== 4 && (u === 27 && (Bf(t, n), n = null, Cn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function Yf(t, e, l, n) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? l.insertBefore(u, e) : l.appendChild(u), Bf(t, n), Et = !0;
    else if (u !== 4 && (u === 27 && (Bf(t, n), n = null, Cn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Yf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Yf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function wd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      me(e, n, l), e[se] = t, e[ze] = l;
    } catch (i) {
      Nt(t, t.return, i);
    }
  }
  var qf = !1, Qe = null;
  function Vd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (qf = !0);
  }
  var Al = null;
  function Qd() {
    var t = Al;
    return Al = null, t;
  }
  var Me = 0;
  function Ju(t, e, l, n, u) {
    return Me = 0, Ld(
      t.child,
      e,
      l,
      n,
      u
    );
  }
  function Ld(t, e, l, n, u) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var m = Js(o);
          n.push(m), m.view && (i = !0);
        } else
          i || Js(o).view && (i = !0);
        qf = !0, Q_(
          o,
          Me === 0 ? e : e + "_" + Me,
          l
        ), Me++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || Ld(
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
  function Ml(t, e) {
    for (; t !== null; )
      t.tag === 5 ? L_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Ml(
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
          e = Vl(e.default, e.share), e !== "none" && (Ju(
            t,
            l,
            e,
            null,
            !1
          ) || Ml(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function os(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, u = wl(n, l), i = Vl(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? Ju(t, u, i, null, !1) ? (Gf(t), l.paired || e || ea(t, n.onEnter)) : Ml(t.child, !1) : Gf(t);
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
                  var i = Vl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Ju(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, u.paired = i, i.paired = u, ea(t, l.onShare)) : Ml(t.child, !1)), e.delete(n), e.size === 0) break;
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
      var e = t.memoizedProps, l = wl(e, t.stateNode), n = Qe !== null ? Qe.get(l) : void 0, u = Vl(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      u !== "none" && (Ju(t, l, u, null, !1) ? n !== void 0 ? (u = t.stateNode, n.paired = u, u.paired = n, Qe.delete(l), ea(t, e.onShare)) : ea(t, e.onExit) : Ml(t.child, !1)), Qe !== null && hs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ds(t), t = t.sibling;
    else
      Qe !== null && hs(t);
  }
  function Zd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = wl(e, t.stateNode);
        e = Vl(e.default, e.update), t.flags &= -5, e !== "none" && Ju(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Zd(t);
      t = t.sibling;
    }
  }
  function _s(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Ml(t.child, !1));
          }
          _s(t);
        }
        t = t.sibling;
      }
  }
  function Xf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Ml(t.child, !1), _s(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Xf(t), t = t.sibling;
    else _s(t);
  }
  function Kd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Ml(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Kd(t), t = t.sibling;
  }
  function ms(t, e, l, n, u, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null && Me < i.length) {
          var M = i[Me], x = Js(p);
          (M.view || x.view) && (m = !0);
          var B;
          if (B = (t.flags & 4) === 0)
            if (x.clip) B = !0;
            else {
              B = M.rect;
              var z = x.rect;
              B = B.y !== z.y || B.x !== z.x || B.height !== z.height || B.width !== z.width;
            }
          B && (t.flags |= 4), x.abs ? x = !M.abs : (M = M.rect, x = x.rect, x = M.height !== x.height || M.width !== x.width), x && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Q_(
          p,
          Me === 0 ? l : l + "_" + Me,
          u
        ), m && (t.flags & 4) !== 0 || (Al === null && (Al = []), Al.push(
          p,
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
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function Jd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, u = wl(l, n), i = Vl(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var m = t.child;
        Me = 0, u = ms(
          n,
          m,
          u,
          u,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && u && ea(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Jd(t);
      t = t.sibling;
    }
  }
  var ue = !1, Mt = !1, Dl = !1, vs = !1, Fd = typeof WeakSet == "function" ? WeakSet : Set, ae = null, Cl = !1, li = !1, jf = !1, ys = !1;
  function Dy(t, e, l) {
    if (t = t.containerInfo, Vs = oa, t = I0(t), nr(t)) {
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
            var m = 0, p = -1, M = -1, x = 0, B = 0, z = t, N = null;
            e: for (; ; ) {
              for (var K; z !== n || i !== 0 && z.nodeType !== 3 || (p = m + i), z !== o || u !== 0 && z.nodeType !== 3 || (M = m + u), z.nodeType === 3 && (m += z.nodeValue.length), (K = z.firstChild) !== null; )
                N = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (N === n && ++x === i && (p = m), N === o && ++B === u && (M = m), (K = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = K;
            }
            n = p === -1 || M === -1 ? null : { start: p, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Qs = { focusedElem: t, selectionRange: n }, oa = !1, l = (l & 335544064) === l, ae = e, e = l ? 9270 : 1024; ae !== null; ) {
      if (t = ae, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ds(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Vd(t), wf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ds(n), wf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && Vd(t), wf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ae = n) : (l && Zd(t), wf(l));
      }
    }
    Qe = null;
  }
  function wf(t) {
    for (; ae !== null; ) {
      var e = ae, l = t, n = e.alternate, u = e.flags;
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
            } catch (m) {
              Nt(e, e.return, m);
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
          l && n !== null && (l = wl(
            n.memoizedProps,
            n.stateNode
          ), u = e.memoizedProps, u = Vl(u.default, u.update), u !== "none" && Ju(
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
        n.return = e.return, ae = n;
        break;
      }
      ae = e.return;
    }
  }
  function kd(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Nl(t, l), n & 4 && ti(5, l);
        break;
      case 1:
        if (Nl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              Nt(l, l.return, o);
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
              Nt(
                l,
                l.return,
                o
              );
            }
          }
        n & 64 && qd(l), n & 512 && zl(l, l.return);
        break;
      case 3:
        if (Nl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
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
            Ah(t, e);
          } catch (o) {
            Nt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && wd(l);
      case 26:
      case 5:
        Nl(t, l), e === null && n & 4 && fs(l), n & 512 && zl(l, l.return);
        break;
      case 12:
        Nl(t, l);
        break;
      case 31:
        Nl(t, l), n & 4 && Pd(t, l);
        break;
      case 13:
        Nl(t, l), n & 4 && t_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = jy.bind(
          null,
          l
        ), Tg(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ue, !n) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ue, u = Mt, ue = n, (Mt = i) && !u ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), vl(
            t,
            l,
            n
          )) : Nl(t, l), ue = e, Mt = u;
        }
        break;
      case 30:
        Nl(t, l), n & 512 && zl(l, l.return);
        break;
      case 7:
        n & 512 && zl(l, l.return);
      default:
        Nl(t, l);
    }
  }
  function gs(t, e) {
    for (t = t.child; t !== null; )
      Wd(t, e), t = t.sibling;
  }
  function Wd(t, e) {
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
          Nt(t, t.return, p);
        }
        Ss(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Et = !0;
        } catch (p) {
          Nt(t, t.return, p);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? V_(m, !0) : V_(t.stateNode, !1);
        } catch (p) {
          Nt(t, t.return, p);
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
              Wd(l, n);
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
  function $d(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, $d(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Zi(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Xt = null, De = !1;
  function _l(t, e, l) {
    for (l = l.child; l !== null; )
      Id(t, e, l), l = l.sibling;
  }
  function Id(t, e, l) {
    if (Ge && typeof Ge.onCommitFiberUnmount == "function")
      try {
        Ge.onCommitFiberUnmount(za, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || _e(l, e), _l(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || _e(l, e), ei(l);
        var n = Xt, u = De;
        Cn(l.type) && (Xt = l.stateNode, De = !1), _l(
          t,
          e,
          l
        ), l1(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xt = n, De = u;
        break;
      case 5:
        Mt || _e(l, e), ei(l);
      case 6:
        if (l.tag === 6 && ei(l), n = Xt, u = De, Xt = null, _l(
          t,
          e,
          l
        ), Xt = n, De = u, Xt !== null)
          if (De)
            try {
              (Xt.nodeType === 9 ? Xt.body : Xt.nodeName === "HTML" ? Xt.ownerDocument.body : Xt).removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Nt(
                l,
                e,
                i
              );
            }
          else
            try {
              Xt.removeChild(l.stateNode), Et = !0;
            } catch (i) {
              Nt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Xt !== null && (De ? (t = Xt, w_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), ha(t)) : w_(Xt, l.stateNode));
        break;
      case 4:
        n = Xt, u = De, Xt = l.stateNode.containerInfo, De = !0, _l(
          t,
          e,
          l
        ), Xt = n, De = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        bn(2, l, e), Mt || bn(4, l, e), _l(
          t,
          e,
          l
        );
        break;
      case 1:
        Mt || (_e(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Gd(
          l,
          e,
          n
        )), _l(
          t,
          e,
          l
        );
        break;
      case 21:
        _l(
          t,
          e,
          l
        );
        break;
      case 22:
        Mt = (n = Mt) || l.memoizedState !== null, _l(
          t,
          e,
          l
        ), Mt = n;
        break;
      case 30:
        _e(l, e), _l(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || _e(l, e), _l(
          t,
          e,
          l
        );
        break;
      default:
        _l(
          t,
          e,
          l
        );
    }
  }
  function Pd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        ha(t);
      } catch (l) {
        Nt(e, e.return, l);
      }
    }
  }
  function t_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        ha(t);
      } catch (l) {
        Nt(e, e.return, l);
      }
  }
  function Cy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Fd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Fd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Vf(t, e) {
    var l = Cy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var u = wy.bind(null, t, n);
        n.then(u, u);
      }
    });
  }
  function Ee(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var u = 0; u < n.length; u++) {
        var i = n[u], o = t, m = e, p = m;
        t: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (Cn(p.type)) {
                Xt = p.stateNode, De = !1;
                break t;
              }
              break;
            case 5:
              Xt = p.stateNode, De = !1;
              break t;
            case 3:
            case 4:
              Xt = p.stateNode.containerInfo, De = !0;
              break t;
          }
          p = p.return;
        }
        if (Xt === null) throw Error(f(160));
        Id(o, m, i), Xt = null, De = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        e_(e, t, l), e = e.sibling;
  }
  var ml = null;
  function e_(t, e, l) {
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
        Ee(e, t, l), Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), u & 64 && ue && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = ml, Ee(e, t, l), Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), u & 4)
          if (u = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
            if (l === null)
              if (t.stateNode === null)
                if (ue)
                  t.stateNode = G_(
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
                        )), me(n, e, l), n[se] = t, le(n), e = n;
                        break t;
                      case "link":
                        if (i = c1(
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
                        if (i = c1(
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
                    n[se] = t, le(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ue || no(i, t.type, t.stateNode);
            else
              t.stateNode = f1(
                i,
                l,
                t.memoizedProps
              );
          else
            u !== l ? (u === null ? (e = n.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : u.count--, l === null ? ue || no(i, t.type, t.stateNode) : f1(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && cs(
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
        if (i = Dl, Dl = !1, Ee(e, t, l), Dl = i, Oe(t), u & 512 && (Mt || n === null || _e(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Cu(e, ""), Et = !0;
          } catch (x) {
            Nt(t, t.return, x);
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
            l.nodeValue = e, Et = !0;
          } catch (x) {
            Nt(t, t.return, x);
          }
        }
        break;
      case 3:
        if (Et = !1, nc = null, i = ml, ml = oi(e.containerInfo), Ee(e, t, l), ml = i, Oe(t), u & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            ha(e.containerInfo);
          } catch (x) {
            Nt(t, t.return, x);
          }
        vs && (vs = !1, l_(t)), Et = !1;
        break;
      case 4:
        u = Dl, Dl = ue, n = b0(), i = ml, ml = oi(
          t.stateNode.containerInfo
        ), Ee(e, t, l), Oe(t), ml = i, Et && li && (jf = !0), Et = n, Dl = u;
        break;
      case 12:
        Ee(e, t, l), Oe(t);
        break;
      case 31:
        Ee(e, t, l), Oe(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 13:
        Ee(e, t, l), Oe(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zf = qe()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = ue, p = Mt, M = Dl;
        ue = m || i, Dl = M || i, Mt = p || o, Ee(e, t, l), Mt = p, Dl = M, ue = m, Oe(t), u & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || ue || Mt || (e = o || Mt, l = ue, n = Mt, ue = i || ue, Mt = e, En(t, 2), ue = l, Mt = n), !i && Dl || gs(t, i)), u & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Vf(t, l))));
        break;
      case 19:
        Ee(e, t, l), Oe(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Vf(t, e)));
        break;
      case 30:
        u & 512 && (Mt || n === null || _e(n, n.return)), u = b0(), i = li, o = (l & 335544064) === l, m = t.memoizedProps, li = o && Vl(
          m.default,
          m.update
        ) !== "none", Ee(e, t, l), Oe(t), o && n !== null && Et && (t.flags |= 4), li = i, Et = u;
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
          if (jd(n)) {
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
            var m = l.stateNode, p = rs(t);
            Yf(
              t,
              p,
              m,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Cu(M, ""), l.flags &= -33);
            var x = rs(t);
            Yf(
              t,
              x,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var B = l.stateNode.containerInfo, z = rs(t);
            ss(
              t,
              z,
              B,
              o
            );
            break;
          default:
            throw Error(f(161));
        }
      } catch (N) {
        Nt(t, t.return, N);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function l_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        l_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, oa = !0, e.reset(), oa = !1), t = t.sibling;
      }
  }
  function Fu(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        n_(e, t), e = e.sibling;
    else Jd(e);
  }
  function n_(t, e) {
    var l = t.alternate;
    if (l === null) os(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ys = Cl = !1, Qd(), Fu(e, t), !Cl && !jf) {
            if (t = Al, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var u = t[n + 1];
                L_(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          Al = null;
          break;
        case 5:
          Fu(e, t);
          break;
        case 4:
          n = Cl, Cl = !1, Fu(e, t), Cl && (jf = !0), Cl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? os(t, !1) : Fu(e, t));
          break;
        case 30:
          n = Cl, u = Qd(), Cl = !1, Fu(e, t), Cl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = wl(i, o), o = wl(l.memoizedProps, o);
          var m = Vl(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, Me = 0, e = ms(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), Me !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ea(
            t,
            t.memoizedProps.onUpdate
          ), Al = u) : u !== null && (u.push.apply(u, Al), Al = u), Cl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Fu(e, t);
      }
  }
  function Nl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        kd(t, e.alternate, e), e = e.sibling;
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
          typeof u.componentWillUnmount == "function" && Gd(
            l,
            l.return,
            u
          ), En(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && l1(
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
  function vl(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var n = e.alternate, u = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          vl(
            u,
            i,
            l
          ), ti(4, i);
          break;
        case 1:
          if (vl(
            u,
            i,
            l
          ), n = i, u = n.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (x) {
              Nt(n, n.return, x);
            }
          if (n = i, u = n.updateQueue, u !== null) {
            var p = n.stateNode;
            try {
              var M = u.shared.hiddenCallbacks;
              if (M !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++)
                  zh(M[u], p);
            } catch (x) {
              Nt(n, n.return, x);
            }
          }
          m && o & 64 && qd(i), zl(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && wd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Xd(i), vl(
            u,
            i,
            l
          ), m && n === null && o & 4 && fs(i), zl(i, i.return);
          break;
        case 6:
          Xd(i);
          break;
        case 26:
          p = i.stateNode, i.memoizedState !== null || p === null || ue || no(
            oi(p.ownerDocument),
            i.type,
            p
          ), vl(
            u,
            i,
            l
          ), m && n === null && o & 4 && fs(i), zl(i, i.return);
          break;
        case 12:
          vl(
            u,
            i,
            l
          );
          break;
        case 31:
          vl(
            u,
            i,
            l
          ), m && o & 4 && Pd(u, i);
          break;
        case 13:
          vl(
            u,
            i,
            l
          ), m && o & 4 && t_(u, i);
          break;
        case 22:
          i.memoizedState === null && vl(
            u,
            i,
            l
          ), zl(i, i.return);
          break;
        case 30:
          vl(
            u,
            i,
            l
          ), zl(i, i.return);
          break;
        case 7:
          zl(i, i.return);
        default:
          vl(
            u,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function ps(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && wa(l));
  }
  function Ts(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && wa(t));
  }
  function fl(t, e, l, n) {
    var u = (l & 335544064) === l;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        u_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else u && Kd(e);
  }
  function u_(t, e, l, n) {
    var u = (l & 335544064) === l;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && Xf(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        fl(
          t,
          e,
          l,
          n
        ), i & 2048 && ti(9, e);
        break;
      case 1:
        fl(
          t,
          e,
          l,
          n
        );
        break;
      case 3:
        fl(
          t,
          e,
          l,
          n
        ), u && ys && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && wa(i)));
        break;
      case 12:
        if (i & 2048) {
          fl(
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
            Nt(e, e.return, M);
          }
        } else
          fl(
            t,
            e,
            l,
            n
          );
        break;
      case 31:
        fl(
          t,
          e,
          l,
          n
        );
        break;
      case 13:
        fl(
          t,
          e,
          l,
          n
        );
        break;
      case 23:
        break;
      case 22:
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (u && m !== null && m.memoizedState === null && Xf(m), o._visibility & 2 ? fl(
          t,
          e,
          l,
          n
        ) : ni(
          t,
          e
        )) : (u && m !== null && m.memoizedState !== null && Xf(e), o._visibility & 2 ? fl(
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
        ))), i & 2048 && ps(m, e);
        break;
      case 24:
        fl(
          t,
          e,
          l,
          n
        ), i & 2048 && Ts(e.alternate, e);
        break;
      case 30:
        u && (i = e.alternate, i !== null && (Ml(i.child, !0), Ml(e.child, !0))), fl(
          t,
          e,
          l,
          n
        );
        break;
      default:
        fl(
          t,
          e,
          l,
          n
        );
    }
  }
  function ku(t, e, l, n, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, p = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ku(
            i,
            o,
            m,
            p,
            u
          ), ti(8, o);
          break;
        case 23:
          break;
        case 22:
          var x = o.stateNode;
          o.memoizedState !== null ? x._visibility & 2 ? ku(
            i,
            o,
            m,
            p,
            u
          ) : ni(
            i,
            o
          ) : (x._visibility |= 2, ku(
            i,
            o,
            m,
            p,
            u
          )), u && M & 2048 && ps(
            o.alternate,
            o
          );
          break;
        case 24:
          ku(
            i,
            o,
            m,
            p,
            u
          ), u && M & 2048 && Ts(o.alternate, o);
          break;
        default:
          ku(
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
  function ni(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, u = n.flags;
        switch (n.tag) {
          case 22:
            ni(l, n), u & 2048 && ps(
              n.alternate,
              n
            );
            break;
          case 24:
            ni(l, n), u & 2048 && Ts(n.alternate, n);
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
        a_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function a_(t, e, l) {
    switch (t.tag) {
      case 26:
        ru(
          t,
          e,
          l
        ), t.flags & cu && (t.memoizedState !== null ? Bg(
          l,
          ml,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && h1(l, t)));
        break;
      case 5:
        ru(
          t,
          e,
          l
        ), t.flags & cu && (t = t.stateNode, (e & 335544128) === e && h1(l, t));
        break;
      case 3:
      case 4:
        var n = ml;
        ml = oi(t.stateNode.containerInfo), ru(
          t,
          e,
          l
        ), ml = n;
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
  function i_(t) {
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
          ae = n, c_(
            n,
            t
          );
        }
      i_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        f_(t), t = t.sibling;
  }
  function f_(t) {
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Qf(t)) : ui(t);
        break;
      default:
        ui(t);
    }
  }
  function Qf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ae = n, c_(
            n,
            t
          );
        }
      i_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          bn(8, e, e.return), Qf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Qf(e));
          break;
        default:
          Qf(e);
      }
      t = t.sibling;
    }
  }
  function c_(t, e) {
    for (; ae !== null; ) {
      var l = ae;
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
          wa(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ae = n;
      else
        t: for (l = t; ae !== null; ) {
          n = ae;
          var u = n.sibling, i = n.return;
          if ($d(n), n === l) {
            ae = null;
            break t;
          }
          if (u !== null) {
            u.return = i, ae = u;
            break t;
          }
          ae = i;
        }
    }
  }
  var Ny = {
    getCacheForType: function(t) {
      var e = oe(Wt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return oe(Wt).controller.signal;
    }
  }, xy = typeof WeakMap == "function" ? WeakMap : Map, zt = 0, Ht = null, dt = null, vt = 0, Ct = 0, Le = null, On = !1, Wu = !1, bs = !1, $l = 0, Kt = 0, zn = 0, su = 0, Lf = 0, Ze = 0, $u = 0, ai = null, Ce = null, Es = !1, Zf = 0, r_ = 0, Kf = 1 / 0, Jf = null, An = null, wt = 0, yl = null, ou = null, xl = 0, Os = 0, zs = null, s_ = null, Iu = null, Pu = null, ta = null, ii = 0, Ff = null;
  function Ke() {
    return (zt & 2) !== 0 && vt !== 0 ? vt & -vt : P.T !== null ? Bs() : d0();
  }
  function o_() {
    if (Ze === 0)
      if ((vt & 536870912) === 0 || ot) {
        var t = wi;
        wi <<= 1, (wi & 3932160) === 0 && (wi = 262144), Ze = t;
      } else Ze = 536870912;
    return t = he.current, t !== null && (t.flags |= 32), Ze;
  }
  function ea(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = Z_(
        wl(t.memoizedProps, l)
      )), Pu === null && (Pu = []), Pu.push(e.bind(null, n));
    }
  }
  function Ne(t, e, l) {
    (t === Ht && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null) && (la(t, 0), Mn(
      t,
      vt,
      Ze,
      !1
    )), Ma(t, l), ((zt & 2) === 0 || t !== Ht) && (t === Ht && ((zt & 2) === 0 && (su |= l), Kt === 4 && Mn(
      t,
      vt,
      Ze,
      !1
    )), Rl(t));
  }
  function h_(t, e, l) {
    if ((zt & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Aa(t, e), u = n ? Hy(t, e) : Ms(t, e, !0), i = n;
    do {
      if (u === 0) {
        Wu && !n && Mn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Ry(l)) {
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
              var m = t;
              u = ai;
              var p = m.current.memoizedState.isDehydrated;
              if (p && (la(m, o).flags |= 256), o = Ms(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (bs && !p) {
                  m.errorRecoveryDisabledLanes |= i, su |= i, u = 4;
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
                Ze,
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
          if ((e & 62914560) === e && (u = Zf + 300 - qe(), 10 < u)) {
            if (Mn(
              n,
              e,
              Ze,
              !On
            ), Qi(n, 0, !0) !== 0) break t;
            xl = e, n.timeoutHandle = Ks(
              d_.bind(
                null,
                n,
                l,
                Ce,
                Jf,
                Es,
                e,
                Ze,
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
          d_(
            n,
            l,
            Ce,
            Jf,
            Es,
            e,
            Ze,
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
    Rl(t);
  }
  function d_(t, e, l, n, u, i, o, m, p, M, x, B, z, N) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, W = (i & 335544064) === i;
    if (B = null, (W || K & 8192 || (K & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: bl
    }, Qe = null, a_(
      e,
      i,
      B
    ), W && (K = B, W = t.containerInfo, W = (W.nodeType === 9 ? W : W.ownerDocument).__reactViewTransition, W != null && (K.count++, K.waitingForViewTransition = !0, K = _i.bind(K), W.finished.then(K, K))), K = (i & 62914560) === i ? Zf - qe() : (i & 4194048) === i ? r_ - qe() : 0, K = Yg(
      B,
      K
    ), K !== null)) {
      xl = i, t.cancelPendingCommit = K(
        T_.bind(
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
          x,
          B,
          null,
          z,
          N
        )
      ), Mn(t, i, o, !M);
      return;
    }
    T_(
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
      x,
      B
    );
  }
  function Ry(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var u = l[n], i = u.getSnapshot;
          u = u.value;
          try {
            if (!we(i(), u)) return !1;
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
    e = c0(t, e), e &= ~Lf, e &= ~su, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var i = 31 - Xe(u), o = 1 << i;
      n[i] = -1, u &= ~o;
    }
    l !== 0 && s0(t, l, e);
  }
  function kf() {
    return (zt & 6) === 0 ? (fi(0), !1) : !0;
  }
  function As() {
    if (dt !== null) {
      if (Ct === 0)
        var t = dt.return;
      else
        t = dt, Zl = In = null, Hr(t), Vu = null, La = 0, t = dt;
      for (; t !== null; )
        Yd(t.alternate, t), t = t.return;
      dt = null;
    }
  }
  function la(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, lg(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), xl = 0, As(), Ht = t, dt = l = Ql(t.current, null), vt = e, Ct = 0, Le = null, On = !1, Wu = Aa(t, e), bs = !1, $u = Ze = Lf = su = zn = Kt = 0, Ce = ai = null, Es = !1, $l = c0(t, e), lf(), l;
  }
  function __(t, e) {
    ft = null, P.H = Df, e === wu || e === _f ? (e = Th(), Ct = 3) : e === Tr ? (e = Th(), Ct = 4) : Ct = e === kr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Le = e, dt === null && (Kt = 1, Cf(
      t,
      nl(e, t.current)
    ));
  }
  function m_() {
    var t = he.current;
    return t === null ? !0 : (vt & 4194048) === vt ? ge === null : (vt & 62914560) === vt || (vt & 536870912) !== 0 ? t === ge : !1;
  }
  function v_() {
    var t = P.H;
    return P.H = Df, t === null ? Df : t;
  }
  function y_() {
    var t = P.A;
    return P.A = Ny, t;
  }
  function Wf() {
    Kt = 4, On || (vt & 4194048) !== vt && he.current !== null || (Wu = !0), (zn & 134217727) === 0 && (su & 134217727) === 0 || Ht === null || Mn(
      Ht,
      vt,
      Ze,
      !1
    );
  }
  function Ms(t, e, l) {
    var n = zt;
    zt |= 2;
    var u = v_(), i = y_();
    (Ht !== t || vt !== e) && (Jf = null, la(t, e)), e = !1;
    var o = Kt;
    t: do
      try {
        if (Ct !== 0 && dt !== null) {
          var m = dt, p = Le;
          switch (Ct) {
            case 8:
              As(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              he.current === null && (e = !0);
              var M = Ct;
              if (Ct = 0, Le = null, na(t, m, p, M), l && Wu) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Ct, Ct = 0, Le = null, na(t, m, p, M);
          }
        }
        Uy(), o = Kt;
        break;
      } catch (x) {
        __(t, x);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Zl = In = null, zt = n, P.H = u, P.A = i, dt === null && (Ht = null, vt = 0, lf()), o;
  }
  function Uy() {
    for (; dt !== null; ) g_(dt);
  }
  function Hy(t, e) {
    var l = zt;
    zt |= 2;
    var n = v_(), u = y_();
    Ht !== t || vt !== e ? (Jf = null, Kf = qe() + 500, la(t, e)) : Wu = Aa(
      t,
      e
    );
    t: do
      try {
        if (Ct !== 0 && dt !== null) {
          e = dt;
          var i = Le;
          e: switch (Ct) {
            case 1:
              Ct = 0, Le = null, na(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Sh(i)) {
                Ct = 0, Le = null, S_(e);
                break;
              }
              e = function() {
                Ct !== 2 && Ct !== 9 || Ht !== t || (Ct = 7), Rl(t);
              }, i.then(e, e);
              break t;
            case 3:
              Ct = 7;
              break t;
            case 4:
              Ct = 5;
              break t;
            case 7:
              Sh(i) ? (Ct = 0, Le = null, S_(e)) : (Ct = 0, Le = null, na(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (dt.tag) {
                case 26:
                  o = dt.memoizedState;
                case 5:
                case 27:
                  var m = dt;
                  if (o ? s1(o) : m.stateNode.complete) {
                    Ct = 0, Le = null;
                    var p = m.sibling;
                    if (p !== null) dt = p;
                    else {
                      var M = m.return;
                      M !== null ? (dt = M, $f(M)) : dt = null;
                    }
                    break e;
                  }
              }
              Ct = 0, Le = null, na(t, e, i, 5);
              break;
            case 6:
              Ct = 0, Le = null, na(t, e, i, 6);
              break;
            case 8:
              As(), Kt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        By();
        break;
      } catch (x) {
        __(t, x);
      }
    while (!0);
    return Zl = In = null, P.H = n, P.A = u, zt = l, dt !== null ? 0 : (Ht = null, vt = 0, lf(), Kt);
  }
  function By() {
    for (; dt !== null && !Im(); )
      g_(dt);
  }
  function g_(t) {
    var e = Hd(t.alternate, t, $l);
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : dt = e;
  }
  function S_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          vt
        );
        break;
      case 11:
        e = Md(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          vt
        );
        break;
      case 5:
        Hr(e);
        var n = e;
        n === ne && (ot ? (rf(n), n.tag === 5 && n.stateNode != null && (qt = n.stateNode)) : (rf(n), ot = !0));
      default:
        Yd(l, e), e = dt = ch(e, $l), e = Hd(l, e, $l);
    }
    t.memoizedProps = t.pendingProps, e === null ? $f(t) : dt = e;
  }
  function na(t, e, l, n) {
    Zl = In = null, Hr(e), Vu = null, La = 0;
    var u = e.return;
    try {
      if (by(
        t,
        u,
        e,
        l,
        vt
      )) {
        Kt = 1, Cf(
          t,
          nl(l, t.current)
        ), dt = null;
        return;
      }
    } catch (i) {
      if (u !== null) throw dt = u, i;
      Kt = 1, Cf(
        t,
        nl(l, t.current)
      ), dt = null;
      return;
    }
    e.flags & 32768 ? (ot || n === 1 ? t = !0 : Wu || (vt & 536870912) !== 0 ? t = !1 : (On = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = he.current, n !== null && n.tag === 13 && (n.flags |= 16384))), p_(e, t)) : $f(e);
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
      var l = Ay(
        e.alternate,
        e,
        $l
      );
      if (l !== null) {
        dt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        dt = e;
        return;
      }
      dt = e = t;
    } while (e !== null);
    Kt === 0 && (Kt = 5);
  }
  function p_(t, e) {
    do {
      var l = My(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, dt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        dt = t;
        return;
      }
      dt = t = l;
    } while (t !== null);
    Kt = 6, dt = null;
  }
  function T_(t, e, l, n, u, i, o, m, p, M, x, B) {
    t.cancelPendingCommit = null;
    do
      If();
    while (wt !== 0);
    if ((zt & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Ht && (dt = Ht = null, vt = 0), ou = e, yl = t, xl = l, zs = u, s_ = n, Yy(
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
  function Yy(t, e, l, n, u, i, o) {
    var m = e.lanes | e.childLanes;
    if (Os = m, m |= cr, cv(
      t,
      l,
      m,
      n,
      u,
      i
    ), Pu = null, (l & 335544064) === l ? (ta = sy(t), n = 10262) : (ta = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Vy(Xi, function() {
      return xs(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), qf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, u = ut.p, ut.p = 2, i = zt, zt |= 4;
      try {
        Dy(t, e, l);
      } finally {
        zt = i, ut.p = u, P.T = n;
      }
    }
    wt = 1, qf ? Iu = cg(
      o,
      t.containerInfo,
      ta,
      Ds,
      Cs,
      Gy,
      Ns,
      xs,
      qy
    ) : (Ds(), Cs(), Ns());
  }
  function qy(t) {
    if (wt !== 0) {
      var e = yl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Gy() {
    wt === 3 && (wt = 0, n_(ou, yl), wt = 4);
  }
  function Ds() {
    if (wt === 1) {
      wt = 0;
      var t = yl, e = ou, l = xl, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var u = ut.p;
        ut.p = 2;
        var i = zt;
        zt |= 4;
        try {
          li = jf = !1, e_(e, t, l), l = Qs;
          var o = I0(t.containerInfo), m = l.focusedElem, p = l.selectionRange;
          if (o !== m && m && m.ownerDocument && $0(
            m.ownerDocument.documentElement,
            m
          )) {
            if (p !== null && nr(m)) {
              var M = p.start, x = p.end;
              if (x === void 0 && (x = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  x,
                  m.value.length
                );
              else {
                var B = m.ownerDocument || document, z = B && B.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), K = m.textContent.length, W = Math.min(p.start, K), ct = p.end === void 0 ? W : Math.min(p.end, K);
                  !N.extend && W > ct && (o = ct, ct = W, W = o);
                  var A = W0(
                    m,
                    W
                  ), E = W0(
                    m,
                    ct
                  );
                  if (A && E && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== E.node || N.focusOffset !== E.offset)) {
                    var C = B.createRange();
                    C.setStart(A.node, A.offset), N.removeAllRanges(), W > ct ? (N.addRange(C), N.extend(E.node, E.offset)) : (C.setEnd(E.node, E.offset), N.addRange(C));
                  }
                }
              }
            }
            for (B = [], N = m; N = N.parentNode; )
              N.nodeType === 1 && B.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var H = B[m];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          oa = !!Vs, Qs = Vs = null;
        } finally {
          zt = i, ut.p = u, P.T = n;
        }
      }
      t.current = e, wt = 2;
    }
  }
  function Cs() {
    if (wt === 2) {
      wt = 0;
      var t = yl, e = ou, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = ut.p;
        ut.p = 2;
        var u = zt;
        zt |= 4;
        try {
          kd(t, e.alternate, e);
        } finally {
          zt = u, ut.p = n, P.T = l;
        }
      }
      wt = 3;
    }
  }
  function Ns() {
    if (wt === 4 || wt === 3) {
      wt = 0;
      var t = Iu;
      Iu = null, Pm();
      var e = yl, l = ou, n = xl, u = s_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? wt = 5 : (wt = 0, ou = yl = null, b_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (An = null), Xc(n), l = l.stateNode, Ge && typeof Ge.onCommitFiberRoot == "function")
        try {
          Ge.onCommitFiberRoot(
            za,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = P.T, i = ut.p, ut.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < u.length; m++) {
            var p = u[m];
            o(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          P.T = l, ut.p = i;
        }
      }
      if (u = Pu, o = ta, ta = null, u !== null && (Pu = null, o === null && (o = []), t !== null))
        for (p = 0; p < u.length; p++)
          l = (0, u[p])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (xl & 3) !== 0 && If(), Rl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Ff ? ii++ : (ii = 0, Ff = e) : (ii = 0, Ff = null), fi(0);
    }
  }
  function b_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, wa(e)));
  }
  function If() {
    return Iu !== null && (Iu.skipTransition(), Iu = null), Ds(), Cs(), Ns(), xs();
  }
  function xs() {
    if (wt !== 5) return !1;
    var t = yl, e = Os;
    Os = 0;
    var l = Xc(xl), n = P.T, u = ut.p;
    try {
      ut.p = 32 > l ? 32 : l, P.T = null, l = zs, zs = null;
      var i = yl, o = xl;
      if (wt = 0, ou = yl = null, xl = 0, (zt & 6) !== 0) throw Error(f(331));
      var m = zt;
      if (zt |= 4, f_(i.current), u_(
        i,
        i.current,
        o,
        l
      ), zt = m, fi(0, !1), Ge && typeof Ge.onPostCommitFiberRoot == "function")
        try {
          Ge.onPostCommitFiberRoot(za, i);
        } catch {
        }
      return !0;
    } finally {
      ut.p = u, P.T = n, b_(t, e);
    }
  }
  function E_(t, e, l) {
    e = nl(l, e), e = Fr(t.stateNode, e, 2), t = gn(t, e, 2), t !== null && (Ma(t, 2), Rl(t));
  }
  function Nt(t, e, l) {
    if (t.tag === 3)
      E_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          E_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (An === null || !An.has(n))) {
            t = nl(l, t), l = Sd(2), n = gn(e, l, 2), n !== null && (pd(
              l,
              n,
              e,
              t
            ), Ma(n, 2), Rl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function Rs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new xy();
      var u = /* @__PURE__ */ new Set();
      n.set(e, u);
    } else
      u = n.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), n.set(e, u));
    u.has(l) || (bs = !0, u.add(l), t = Xy.bind(null, t, e, l), e.then(t, t));
  }
  function Xy(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ht === t && (vt & l) === l && ((Kt === 4 || Kt === 3 && (vt & 62914560) === vt && 300 > qe() - Zf) && (zt & 2) === 0 ? la(t, 0) : Lf |= l, $u === vt && ($u = 0)), Rl(t);
  }
  function O_(t, e) {
    e === 0 && (e = r0()), t = kn(t, e), t !== null && (Ma(t, e), Rl(t));
  }
  function jy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), O_(t, l);
  }
  function wy(t, e) {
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
    n !== null && n.delete(e), O_(t, l);
  }
  function Vy(t, e) {
    return Bc(t, e);
  }
  var ua = null, aa = null, Us = !1, Pf = !1, Hs = !1, Dn = 0;
  function Rl(t) {
    t !== aa && t.next === null && (aa === null ? ua = aa = t : aa = aa.next = t), Pf = !0, Us || (Us = !0, Ly());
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
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - Xe(42 | t) + 1) - 1, i &= u & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, D_(n, i));
          } else
            i = vt, i = Qi(
              n,
              n === Ht ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Aa(n, i) || (l = !0, D_(n, i));
          n = n.next;
        }
      while (l);
      Hs = !1;
    }
  }
  function Qy() {
    z_();
  }
  function z_() {
    Pf = Us = !1;
    var t = 0;
    Dn !== 0 && eg() && (t = Dn);
    for (var e = qe(), l = null, n = ua; n !== null; ) {
      var u = n.next, i = A_(n, e);
      i === 0 ? (n.next = null, l === null ? ua = u : l.next = u, u === null && (aa = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (Pf = !0)), n = u;
    }
    wt !== 0 && wt !== 5 || fi(t), Dn !== 0 && (Dn = 0);
  }
  function A_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, u = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - Xe(i), m = 1 << o, p = u[o];
      p === -1 ? ((m & l) === 0 || (m & n) !== 0) && (u[o] = fv(m, e)) : p <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Ht, l = vt, l = Qi(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Ct === 2 || Ct === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Yc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Aa(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Yc(n), Xc(l)) {
        case 2:
        case 8:
          l = i0;
          break;
        case 32:
          l = Xi;
          break;
        case 268435456:
          l = f0;
          break;
        default:
          l = Xi;
      }
      return n = M_.bind(null, t), l = Bc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Yc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function M_(t, e) {
    if (wt !== 0 && wt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (If() && t.callbackNode !== l)
      return null;
    var n = vt;
    return n = Qi(
      t,
      t === Ht ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (h_(t, n, e), A_(t, qe()), t.callbackNode != null && t.callbackNode === l ? M_.bind(null, t) : null);
  }
  function D_(t, e) {
    if (If()) return null;
    h_(t, e, !0);
  }
  function Ly() {
    ng(function() {
      (zt & 6) !== 0 ? Bc(
        a0,
        Qy
      ) : z_();
    });
  }
  function Bs() {
    if (Dn === 0) {
      var t = eu;
      t === 0 && (t = ji, ji <<= 1, (ji & 261888) === 0 && (ji = 256)), Dn = t;
    }
    return Dn;
  }
  function C_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fi(t);
  }
  function Zy(t, e, l, n, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var i = C_(
        (u[ze] || null).action
      ), o = n.submitter;
      o && (e = (e = o[ze] || null) ? C_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var m = new Ii(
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
                if (Dn !== 0) {
                  var p = new FormData(u, o);
                  Qr(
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
                typeof i == "function" && (m.preventDefault(), p = new FormData(u, o), Qr(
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
  for (var Ys = 0; Ys < fr.length; Ys++) {
    var qs = fr[Ys], Ky = qs.toLowerCase(), Jy = qs[0].toUpperCase() + qs.slice(1);
    dl(
      Ky,
      "on" + Jy
    );
  }
  dl(eh, "onAnimationEnd"), dl(lh, "onAnimationIteration"), dl(nh, "onAnimationStart"), dl("dblclick", "onDoubleClick"), dl("focusin", "onFocus"), dl("focusout", "onBlur"), dl(ly, "onTransitionRun"), dl(ny, "onTransitionStart"), dl(uy, "onTransitionCancel"), dl(uh, "onTransitionEnd"), Mu("onMouseEnter", ["mouseout", "mouseover"]), Mu("onMouseLeave", ["mouseout", "mouseover"]), Mu("onPointerEnter", ["pointerout", "pointerover"]), Mu("onPointerLeave", ["pointerout", "pointerover"]), Kn(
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
  ), Fy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ci)
  );
  function N_(t, e) {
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
            } catch (x) {
              ef(x);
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
            } catch (x) {
              ef(x);
            }
            u.currentTarget = null, i = p;
          }
      }
    }
  }
  function _t(t, e) {
    var l = e[m0];
    l === void 0 && (l = e[m0] = /* @__PURE__ */ new Set());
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
      t[tc] = !0, g0.forEach(function(l) {
        l !== "selectionchange" && (Fy.has(l) || Gs(l, !1, t), Gs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[tc] || (e[tc] = !0, Gs("selectionchange", !1, e));
    }
  }
  function x_(t, e, l, n) {
    switch (p1(e)) {
      case 2:
        var u = jg;
        break;
      case 8:
        u = wg;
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
  function js(t, e, l, n, u) {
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
            if (o = Zn(m), o === null) return;
            if (p = o.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    x0(function() {
      var M = i, x = Zc(l), B = [];
      t: {
        var z = ah.get(t);
        if (z !== void 0) {
          var N = Ii, K = t;
          switch (t) {
            case "keypress":
              if (Wi(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = Rv;
              break;
            case "focusin":
              K = "focus", N = $c;
              break;
            case "focusout":
              K = "blur", N = $c;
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
              N = H0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = pv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = qv;
              break;
            case eh:
            case lh:
            case nh:
              N = Ev;
              break;
            case uh:
              N = Xv;
              break;
            case "scroll":
            case "scrollend":
              N = gv;
              break;
            case "wheel":
              N = wv;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = zv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = Y0;
              break;
            case "submit":
              N = Bv;
              break;
            case "toggle":
            case "beforetoggle":
              N = Qv;
          }
          var W = (e & 4) !== 0, ct = !W && (t === "scroll" || t === "scrollend"), A = W ? z !== null ? z + "Capture" : null : z;
          W = [];
          for (var E = M, C; E !== null; ) {
            var H = E;
            if (C = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || C === null || A === null || (H = Na(E, A), H != null && W.push(
              ri(E, H, C)
            )), ct) break;
            E = E.return;
          }
          0 < W.length && (z = new N(
            z,
            K,
            null,
            l,
            x
          ), B.push({ event: z, listeners: W }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== Lc && (K = l.relatedTarget || l.fromElement) && (Zn(K) || K[Ou]))
            break t;
          (z || N) && (K = x.window === x ? x : (N = x.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? Zn(N) : null, N !== null && (ct = s(N), W = N.tag, N !== ct || W !== 5 && W !== 27 && W !== 6) && (N = null)) : (z = null, N = M), z !== N && (W = H0, H = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && (W = Y0, H = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ct = z == null ? K : Ca(z), C = N == null ? K : Ca(N), K = new W(
            H,
            E + "leave",
            z,
            l,
            x
          ), K.target = ct, K.relatedTarget = C, H = null, Zn(x) === M && (W = new W(
            A,
            E + "enter",
            N,
            l,
            x
          ), W.target = C, W.relatedTarget = ct, H = W), ct = H, W = z && N ? J(
            z,
            N,
            ky
          ) : null, z !== null && R_(
            B,
            K,
            z,
            W,
            !1
          ), N !== null && ct !== null && R_(
            B,
            ct,
            N,
            W,
            !0
          )));
        }
        t: {
          if (z = M ? Ca(M) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var k = L0;
          else if (V0(z))
            if (Z0)
              k = Pv;
            else {
              k = $v;
              var yt = Wv;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Qc(M.elementType) && (k = L0) : k = Iv;
          if (k && (k = k(t, M))) {
            Q0(
              B,
              k,
              l,
              x
            );
            break t;
          }
          yt && yt(t, z, M);
        }
        switch (yt = M ? Ca(M) : window, t) {
          case "focusin":
            (V0(yt) || yt.contentEditable === "true") && (Uu = yt, ur = M, Ga = null);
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
            ar = !1, P0(B, l, x);
            break;
          case "selectionchange":
            if (ey) break;
          case "keydown":
          case "keyup":
            P0(B, l, x);
        }
        var tt;
        if (Pc)
          t: {
            switch (t) {
              case "compositionstart":
                var nt = "onCompositionStart";
                break t;
              case "compositionend":
                nt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                nt = "onCompositionUpdate";
                break t;
            }
            nt = void 0;
          }
        else
          Ru ? j0(t, l) && (nt = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (nt = "onCompositionStart");
        nt && (q0 && l.locale !== "ko" && (Ru || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && Ru && (tt = R0()) : (rn = x, Fc = "value" in rn ? rn.value : rn.textContent, Ru = !0)), yt = ec(M, nt), 0 < yt.length && (nt = new B0(
          nt,
          t,
          null,
          l,
          x
        ), B.push({ event: nt, listeners: yt }), tt ? nt.data = tt : (tt = w0(l), tt !== null && (nt.data = tt)))), (tt = Zv ? Kv(t, l) : Jv(t, l)) && (nt = ec(M, "onBeforeInput"), 0 < nt.length && (yt = new B0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          x
        ), B.push({
          event: yt,
          listeners: nt
        }), yt.data = tt)), Zy(
          B,
          t,
          M,
          l,
          x
        );
      }
      N_(B, e);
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
  function ky(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function R_(t, e, l, n, u) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var m = l, p = m.alternate, M = m.stateNode;
      if (m = m.tag, p !== null && p === n) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (p = M, u ? (M = Na(l, i), M != null && o.unshift(
        ri(l, M, p)
      )) : u || (M = Na(l, i), M != null && o.push(
        ri(l, M, p)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var Wy = /\r\n?/g, $y = /\u0000|\uFFFD/g;
  function U_(t) {
    return (typeof t == "string" ? t : "" + t).replace(Wy, `
`).replace($y, "");
  }
  function H_(t, e) {
    return e = U_(e), U_(t) === e;
  }
  function xt(t, e, l, n, u, i) {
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
        C0(t, n, i);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && xt(t, e, "name", u.name, u, null), xt(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), xt(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), xt(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (xt(t, e, "encType", u.encType, u, null), xt(t, e, "method", u.method, u, null), xt(t, e, "target", u.target, u, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Fi(n), t.setAttribute(l, n);
        break;
      case "onClick":
        n != null && (t.onclick = bl);
        return;
      case "onScroll":
        n != null && _t("scroll", t);
        return;
      case "onScrollEnd":
        n != null && _t("scrollend", t);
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
        _t("beforetoggle", t), _t("toggle", t), Ki(t, "popover", n);
        break;
      case "xlinkActuate":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        Xl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        Xl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        Xl(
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
          l = vv.get(l) || l, Ki(t, l, n);
        else return;
    }
    Et = !0;
  }
  function ws(t, e, l, n, u, i) {
    switch (l) {
      case "style":
        C0(t, n, i);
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
        n != null && _t("scroll", t);
        return;
      case "onScrollEnd":
        n != null && _t("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = bl);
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
        if (!S0.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), i = l.slice(2, u ? l.length - 7 : void 0), e = t[ze] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, u), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, u);
              break t;
            }
            Et = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Ki(t, l, n);
          }
        return;
    }
    Et = !0;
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
        _t("error", t), _t("load", t);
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
                  xt(t, e, i, o, l, null);
              }
          }
        u && xt(t, e, "srcSet", l.srcSet, l, null), n && xt(t, e, "src", l.src, l, null);
        return;
      case "input":
        _t("invalid", t);
        var m = i = o = u = null, p = null, M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var x = l[n];
            if (x != null)
              switch (n) {
                case "name":
                  u = x;
                  break;
                case "type":
                  o = x;
                  break;
                case "checked":
                  p = x;
                  break;
                case "defaultChecked":
                  M = x;
                  break;
                case "value":
                  i = x;
                  break;
                case "defaultValue":
                  m = x;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (x != null)
                    throw Error(f(137, e));
                  break;
                default:
                  xt(t, e, n, x, l, null);
              }
          }
        z0(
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
        _t("invalid", t), n = o = i = null;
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
                xt(t, e, u, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Du(t, !!n, e, !1) : l != null && Du(t, !!n, l, !0);
        return;
      case "textarea":
        _t("invalid", t), i = u = n = null;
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
                xt(t, e, o, m, l, null);
            }
        M0(t, n, u, i);
        return;
      case "option":
        for (p in l)
          if (l.hasOwnProperty(p) && (n = l[p], n != null))
            switch (p) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                xt(t, e, p, n, l, null);
            }
        return;
      case "dialog":
        _t("beforetoggle", t), _t("toggle", t), _t("cancel", t), _t("close", t);
        break;
      case "iframe":
      case "object":
        _t("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < ci.length; n++)
          _t(ci[n], t);
        break;
      case "image":
        _t("error", t), _t("load", t);
        break;
      case "details":
        _t("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        _t("error", t), _t("load", t);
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
                xt(t, e, M, n, l, null);
            }
        return;
      default:
        if (Qc(e)) {
          for (x in l)
            l.hasOwnProperty(x) && (n = l[x], n !== void 0 && ws(
              t,
              e,
              x,
              n,
              l,
              void 0
            ));
          return;
        }
    }
    for (m in l)
      l.hasOwnProperty(m) && (n = l[m], n != null && xt(t, e, m, n, l, null));
  }
  var Iy = {};
  function Py(t, e, l, n) {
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
        var u = null, i = null, o = null, m = null, p = null, M = null, x = null;
        for (N in l) {
          var B = l[N];
          if (l.hasOwnProperty(N) && B != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = B;
              default:
                n.hasOwnProperty(N) || xt(t, e, N, null, n, B);
            }
        }
        for (var z in n) {
          var N = n[z];
          if (B = l[z], n.hasOwnProperty(z) && (N != null || B != null))
            switch (z) {
              case "type":
                N !== B && (Et = !0), i = N;
                break;
              case "name":
                N !== B && (Et = !0), u = N;
                break;
              case "checked":
                N !== B && (Et = !0), M = N;
                break;
              case "defaultChecked":
                N !== B && (Et = !0), x = N;
                break;
              case "value":
                N !== B && (Et = !0), o = N;
                break;
              case "defaultValue":
                N !== B && (Et = !0), m = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(f(137, e));
                break;
              default:
                N !== B && xt(
                  t,
                  e,
                  z,
                  N,
                  n,
                  B
                );
            }
        }
        wc(
          t,
          o,
          m,
          p,
          M,
          x,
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
                n.hasOwnProperty(i) || xt(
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
                i !== p && (Et = !0), z = i;
                break;
              case "defaultValue":
                i !== p && (Et = !0), m = i;
                break;
              case "multiple":
                i !== p && (Et = !0), o = i;
              default:
                i !== p && xt(
                  t,
                  e,
                  u,
                  i,
                  n,
                  p
                );
            }
        e = m, l = o, n = N, z != null ? Du(t, !!l, z, !1) : !!n != !!l && (e != null ? Du(t, !!l, e, !0) : Du(t, !!l, l ? [] : "", !1));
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
                xt(t, e, m, null, n, u);
            }
        for (o in n)
          if (u = n[o], i = l[o], n.hasOwnProperty(o) && (u != null || i != null))
            switch (o) {
              case "value":
                u !== i && (Et = !0), z = u;
                break;
              case "defaultValue":
                u !== i && (Et = !0), N = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(f(91));
                break;
              default:
                u !== i && xt(t, e, o, u, n, i);
            }
        A0(t, z, N);
        return;
      case "option":
        for (var K in l)
          if (z = l[K], l.hasOwnProperty(K) && z != null && !n.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                xt(
                  t,
                  e,
                  K,
                  null,
                  n,
                  z
                );
            }
        for (p in n)
          if (z = n[p], N = l[p], n.hasOwnProperty(p) && z !== N && (z != null || N != null))
            switch (p) {
              case "selected":
                z !== N && (Et = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                xt(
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
        for (var W in l)
          z = l[W], l.hasOwnProperty(W) && z != null && !n.hasOwnProperty(W) && xt(t, e, W, null, n, z);
        for (M in n)
          if (z = n[M], N = l[M], n.hasOwnProperty(M) && z !== N && (z != null || N != null))
            switch (M) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(f(137, e));
                break;
              default:
                xt(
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
        if (Qc(e)) {
          for (var ct in l)
            z = l[ct], l.hasOwnProperty(ct) && z !== void 0 && !n.hasOwnProperty(ct) && ws(
              t,
              e,
              ct,
              void 0,
              n,
              z
            );
          for (x in n)
            z = n[x], N = l[x], !n.hasOwnProperty(x) || z === N || z === void 0 && N === void 0 || ws(
              t,
              e,
              x,
              z,
              n,
              N
            );
          return;
        }
    }
    for (var A in l)
      z = l[A], l.hasOwnProperty(A) && z != null && !n.hasOwnProperty(A) && xt(t, e, A, null, n, z);
    for (B in n)
      z = n[B], N = l[B], !n.hasOwnProperty(B) || z === N || z == null && N == null || xt(t, e, B, z, n, N);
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
  function tg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var u = l[n], i = u.transferSize, o = u.initiatorType, m = u.duration;
        if (i && m && B_(o)) {
          for (o = 0, m = u.responseEnd, n += 1; n < l.length; n++) {
            var p = l[n], M = p.startTime;
            if (M > m) break;
            var x = p.transferSize, B = p.initiatorType;
            x && B_(B) && (p = p.responseEnd, o += x * (p < m ? 1 : (m - M) / (p - M)));
          }
          if (--n, e += 8 * (i + o) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Vs = null, Qs = null;
  function si(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Y_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function q_(t, e) {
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
  function G_(t, e, l, n) {
    return l = si(
      l
    ).createElement(t), l[se] = n, l[ze] = e, me(l, t, e), le(l), l;
  }
  function Ls(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Zs = null;
  function eg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Zs ? !1 : (Zs = t, !0) : (Zs = null, !1);
  }
  var Ks = typeof setTimeout == "function" ? setTimeout : void 0, lg = typeof clearTimeout == "function" ? clearTimeout : void 0, X_ = typeof Promise == "function" ? Promise : void 0, j_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Ks, ng = typeof queueMicrotask == "function" ? queueMicrotask : typeof X_ < "u" ? function(t) {
    return X_.resolve(null).then(t).catch(ug);
  } : Ks;
  function ug(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Cn(t) {
    return t === "head";
  }
  function w_(t, e) {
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
            var o = i.nextSibling, m = i.nodeName;
            i[Da] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && to(t.ownerDocument.body);
      l = u;
    } while (l);
    ha(e);
  }
  function V_(t, e) {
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
  function L_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function ag(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function Js(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return ag(e, l, t);
  }
  function ig(t) {
    return t.documentElement.clientHeight;
  }
  function fg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function cg(t, e, l, n, u, i, o, m, p) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var x = M.startViewTransition({
        update: function() {
          var z = M.defaultView, N = z.navigation && z.navigation.transition, K = M.fonts.status;
          n();
          var W = [];
          if (K === "loaded" && (ig(M), M.fonts.status === "loading" && W.push(M.fonts.ready)), K = W.length, t !== null)
            for (var ct = t.suspenseyImages, A = 0, E = 0; E < ct.length; E++) {
              var C = ct[E];
              if (!C.complete) {
                var H = C.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < z.innerHeight && H.left < z.innerWidth) {
                  if (A += o1(C), A > uc) {
                    W.length = K;
                    break;
                  }
                  C = new Promise(
                    fg.bind(C)
                  ), W.push(C);
                }
              }
            }
          if (0 < W.length)
            return z = Promise.race([
              Promise.all(W),
              new Promise(function(k) {
                return setTimeout(k, 500);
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
      M.__reactViewTransition = x;
      var B = [];
      return x.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < z.length; N++) {
            var K = z[N], W = K.effect, ct = W.pseudoElement;
            if (ct != null && ct.startsWith("::view-transition")) {
              B.push(K), K = W.getKeyframes();
              for (var A = ct = void 0, E = !0, C = 0; C < K.length; C++) {
                var H = K[C], k = H.width;
                if (ct === void 0) ct = k;
                else if (ct !== k) {
                  E = !1;
                  break;
                }
                if (k = H.height, A === void 0) A = k;
                else if (A !== k) {
                  E = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              E && ct !== void 0 && A !== void 0 && (W.setKeyframes(K), E = getComputedStyle(
                W.target,
                W.pseudoElement
              ), E.width !== ct || E.height !== A) && (E = K[0], E.width = ct, E.height = A, E = K[K.length - 1], E.width = ct, E.height = A, W.setKeyframes(K));
            }
          }
          o();
        },
        function(z) {
          M.__reactViewTransition === x && (M.__reactViewTransition = null);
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
      ), x.finished.finally(function() {
        for (var z = 0; z < B.length; z++)
          B[z].cancel();
        M.__reactViewTransition === x && (M.__reactViewTransition = null), m();
      }), x;
    } catch {
      return n(), u(), o(), null;
    }
  }
  function hu(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  hu.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : Y({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, hu.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], u = 0; u < l.length; u++) {
      var i = l[u].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[u]);
    }
    return n;
  }, hu.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Z_(t) {
    return {
      name: t,
      group: new hu("group", t),
      imagePair: new hu("image-pair", t),
      old: new hu("old", t),
      new: new hu("new", t)
    };
  }
  function Je(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Je.prototype.addEventListener = function(t, e, l) {
    var n = null, u = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (J_(i, t, e, l) === -1) {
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
        ), n.addEventListener("abort", u, { once: !0 }), u = n.removeEventListener.bind(n, "abort", u)), n = ia(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: u
        }), S(
          this._fragmentFiber.child,
          !1,
          rg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function rg(t, e, l, n) {
    return R(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  Je.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = J_(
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
        sg,
        t,
        l,
        u
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function sg(t, e, l, n) {
    return R(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function ia(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function K_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function J_(t, e, l, n) {
    if (t.length === 0) return -1;
    n = K_(n);
    for (var u = 0; u < t.length; u++) {
      var i = t[u];
      if (i.type === e && i.listener === l && K_(i.optionsOrUseCapture) === n)
        return u;
    }
    return -1;
  }
  Je.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = R(e);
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
  }, Je.prototype.focus = function(t) {
    S(
      this._fragmentFiber.child,
      !0,
      F_,
      t,
      void 0,
      void 0
    );
  };
  function F_(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), bg(t, e));
  }
  Je.prototype.focusLast = function(t) {
    var e = [];
    S(
      this._fragmentFiber.child,
      !0,
      Fs,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !F_(e[l], t); l--) ;
  };
  function Fs(t, e) {
    return e.push(t), !1;
  }
  Je.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = R(t), t = si(t).activeElement, t !== null && S(
      this._fragmentFiber.child,
      !1,
      og,
      t,
      void 0,
      void 0
    ));
  };
  function og(t, e) {
    return t.tag === 6 ? !1 : (t = R(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Je.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), S(
      this._fragmentFiber.child,
      !1,
      hg,
      t,
      void 0,
      void 0
    );
  };
  function hg(t, e) {
    return t.tag === 6 || (t = R(t), e.observe(t)), !1;
  }
  Je.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), S(
        this._fragmentFiber.child,
        !1,
        dg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < gl.length; l++) {
        var n = gl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : gl[e++] = n;
      }
      gl.length = e;
    }
  };
  function dg(t, e) {
    return t.tag === 6 || (t = R(t), e.unobserve(t)), !1;
  }
  var gl = [], ks = !1;
  function _g(t, e, l) {
    gl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), ks || (ks = !0, Eg(function() {
      ks = !1;
      var n = gl;
      gl = [];
      for (var u = 0; u < n.length; u++) {
        var i = n[u];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Je.prototype.getClientRects = function() {
    var t = [];
    return S(
      this._fragmentFiber.child,
      !1,
      mg,
      t,
      void 0,
      void 0
    ), t;
  };
  function mg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = R(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Je.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : R(e).getRootNode(t);
  }, Je.prototype.compareDocumentPosition = function(t) {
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
    var n = R(e);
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
      return l === t ? u = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = R(l).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = R(l[0]), u = R(l[l.length - 1]);
    var i = D(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), m = u.compareDocumentPosition(t), p = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && u === t || p || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || vg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function vg(t, e, l, n, u) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = J(
      l,
      i,
      G
    ), e === null ? e = !1 : (S(
      e,
      !0,
      V,
      i,
      l
    ), i = X, X = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = J(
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
  function k_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Je.prototype.scrollIntoView = function(t) {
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
        t = R(n), k_(t, l);
        return;
      }
      if (n = R(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var u = e[n];
      u.tag === 6 ? (u = R(u), k_(u, l)) : R(u).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function yg(t, e) {
    return t = R(t), W_(t, e), !1;
  }
  function W_(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function $_(t, e) {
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
      for (var o = 0, m = 0; m < gl.length; m++) {
        var p = gl[m];
        (p.fragmentInstance !== e || p.observer !== i || p.instance !== t) && (gl[o++] = p);
      }
      gl.length = o, i.observe(t);
    }), W_(t, e));
  }
  function gg(t, e) {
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
      typeof i.rootMargin == "string" ? _g(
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
  function Sg(t, e, l, n) {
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
      if (t = cl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function pg(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = cl(t.nextSibling), t === null)) return null;
    return t;
  }
  function I_(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = cl(t.nextSibling), t === null)) return null;
    return t;
  }
  function $s(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Is(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Tg(t, e) {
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
  function cl(t) {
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
  function P_(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return cl(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function t1(t) {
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
  function bg(t, e) {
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
  function Eg(t) {
    j_(function() {
      j_(function(e) {
        return t(e);
      });
    });
  }
  function e1(t, e, l) {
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
  function l1(t, e, l) {
    for (var n in l) {
      var u = l[n];
      l.hasOwnProperty(n) && u != null && xt(t, e, n, null, Iy, u);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === bl && (t.onclick = null), Zi(t);
  }
  function to(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Zi(t);
  }
  var rl = /* @__PURE__ */ new Map(), n1 = /* @__PURE__ */ new Set();
  function oi(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Il = ut.d;
  ut.d = {
    f: Og,
    r: zg,
    D: Ag,
    C: Mg,
    L: Dg,
    m: Cg,
    X: xg,
    S: Ng,
    M: Rg
  };
  function Og() {
    var t = Il.f(), e = kf();
    return t || e;
  }
  function zg(t) {
    var e = zu(t);
    e !== null && e.tag === 5 && e.type === "form" ? ad(e) : Il.r(t);
  }
  var fa = typeof document > "u" ? null : document;
  function u1(t, e, l) {
    var n = fa;
    if (n && typeof e == "string" && e) {
      var u = el(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), n1.has(u) || (n1.add(u), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(u) === null && (e = n.createElement("link"), me(e, "link", t), le(e), n.head.appendChild(e)));
    }
  }
  function Ag(t) {
    Il.D(t), u1("dns-prefetch", t, null);
  }
  function Mg(t, e) {
    Il.C(t, e), u1("preconnect", t, e);
  }
  function Dg(t, e, l) {
    Il.L(t, e, l);
    var n = fa;
    if (n && t && e) {
      var u = 'link[rel="preload"][as="' + el(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + el(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + el(
        l.imageSizes
      ) + '"]')) : u += '[href="' + el(t) + '"]';
      var i = u;
      switch (e) {
        case "style":
          i = ca(t);
          break;
        case "script":
          i = ra(t);
      }
      if (!(rl.has(i) || (t = Y(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), rl.set(i, t), n.querySelector(u) !== null || e === "style" && n.querySelector(hi(i)) || e === "script" && n.querySelector(di(i))))) {
        var o = n.createElement("link");
        me(o, "link", t), e === "style" && (o[Li] = !0, o.onload = o.onerror = function() {
          y0(o);
        }), le(o), n.head.appendChild(o);
      }
    }
  }
  function Cg(t, e) {
    Il.m(t, e);
    var l = fa;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + el(n) + '"][href="' + el(t) + '"]', i = u;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ra(t);
      }
      if (!rl.has(i) && (t = Y({ rel: "modulepreload", href: t }, e), rl.set(i, t), l.querySelector(u) === null)) {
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
        n = l.createElement("link"), me(n, "link", t), le(n), l.head.appendChild(n);
      }
    }
  }
  function Ng(t, e, l) {
    Il.S(t, e, l);
    var n = fa;
    if (n && t) {
      var u = Au(n).hoistableStyles, i = ca(t);
      e = e || "default";
      var o = u.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          hi(i)
        ))
          m.loading = 5;
        else {
          t = Y(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = rl.get(i)) && eo(t, l);
          var p = o = n.createElement("link");
          le(p), me(p, "link", t), p._p = new Promise(function(M, x) {
            p.onload = M, p.onerror = x;
          }), p.addEventListener("load", function() {
            m.loading |= 1;
          }), p.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, lc(o, e, n);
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
  function xg(t, e) {
    Il.X(t, e);
    var l = fa;
    if (l && t) {
      var n = Au(l).hoistableScripts, u = ra(t), i = n.get(u);
      i || (i = l.querySelector(di(u)), i || (t = Y({ src: t, async: !0 }, e), (e = rl.get(u)) && lo(t, e), i = l.createElement("script"), le(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function Rg(t, e) {
    Il.M(t, e);
    var l = fa;
    if (l && t) {
      var n = Au(l).hoistableScripts, u = ra(t), i = n.get(u);
      i || (i = l.querySelector(di(u)), i || (t = Y({ src: t, async: !0, type: "module" }, e), (e = rl.get(u)) && lo(t, e), i = l.createElement("script"), le(i), me(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(u, i));
    }
  }
  function a1(t, e, l, n) {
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
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = rl.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, rl.set(t, i)), Ug(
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
    return 'href="' + el(t) + '"';
  }
  function hi(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function i1(t) {
    return Y({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Ug(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Li] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Li] = !0, e.onload = e.onerror = y0.bind(null, e), me(e, "link", l), le(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ra(t) {
    return '[src="' + el(t) + '"]';
  }
  function di(t) {
    return "script[async]" + t;
  }
  function f1(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + el(l.href) + '"]'
          );
          if (n)
            return e.instance = n, le(n), n;
          var u = Y({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), le(n), me(n, "style", u), lc(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          u = ca(l.href);
          var i = t.querySelector(
            hi(u)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, le(i), i;
          n = i1(l), (u = rl.get(u)) && eo(n, u), i = (t.ownerDocument || t).createElement("link"), le(i);
          var o = i;
          return o._p = new Promise(function(m, p) {
            o.onload = m, o.onerror = p;
          }), me(i, "link", n), e.state.loading |= 4, lc(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ra(l.src), (u = t.querySelector(
            di(i)
          )) ? (e.instance = u, le(u), u) : (n = l, (u = rl.get(i)) && (n = Y({}, l), lo(n, u)), t = t.ownerDocument || t, u = t.createElement("script"), le(u), me(u, "link", n), t.head.appendChild(u), e.instance = u);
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
      var m = n[o];
      if (m.dataset.precedence === e) i = m;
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
  function c1(t, e, l) {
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
        var m = n.get(o);
        m ? m.push(i) : n.set(o, [i]);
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
  function Hg(t, e, l) {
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
  function r1(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function s1(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function o1(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function h1(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += o1(e), t.suspenseyImages.push(e)), t = qg.bind(t), e.decode().then(t, t));
  }
  function Bg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = ca(n.href), i = e.querySelector(
          hi(u)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = _i.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, le(i);
          return;
        }
        i = e.ownerDocument || e, n = i1(n), (u = rl.get(u)) && eo(n, u), i = i.createElement("link"), le(i);
        var o = i;
        o._p = new Promise(function(m, p) {
          o.onload = m, o.onerror = p;
        }), me(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = _i.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var uc = 0;
  function Yg(t, e) {
    return t.stylesheets && t.count === 0 && ic(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && ic(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && uc === 0 && (uc = 62500 * tg());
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
  function d1(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) ic(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function _i() {
    this.count--, d1(this);
  }
  function qg() {
    this.imgCount--, d1(this);
  }
  var ac = null;
  function ic(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, ac = /* @__PURE__ */ new Map(), e.forEach(Gg, t), ac = null, _i.call(t));
  }
  function Gg(t, e) {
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
    $$typeof: ht,
    Provider: null,
    Consumer: null,
    _currentValue: ql,
    _currentValue2: ql,
    _threadCount: 0
  };
  function Xg(t, e, l, n, u, i, o, m, p) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qc(0), this.hiddenUpdates = qc(null), this.identifierPrefix = n, this.onUncaughtError = u, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function _1(t, e, l, n, u, i, o, m, p, M, x, B) {
    return t = new Xg(
      t,
      e,
      l,
      o,
      p,
      M,
      x,
      B,
      m
    ), e = 1, i === !0 && (e |= 24), i = Ae(3, null, null, e), t.current = i, i.stateNode = t, e = gr(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, br(i), t;
  }
  function m1(t) {
    return t ? (t = Yu, t) : Yu;
  }
  function v1(t, e, l, n, u, i) {
    u = m1(u), n.context === null ? n.context = u : n.pendingContext = u, n = yn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = gn(t, n, e), l !== null && (Ne(l, t, e), Za(l, t, e));
  }
  function y1(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function uo(t, e) {
    y1(t, e), (t = t.alternate) && y1(t, e);
  }
  function g1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = kn(t, 67108864);
      e !== null && Ne(e, t, 67108864), uo(t, 67108864);
    }
  }
  function S1(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ke();
      e = Gc(e);
      var l = kn(t, e);
      l !== null && Ne(l, t, e), uo(t, e);
    }
  }
  var oa = !0;
  function jg(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = ut.p;
    try {
      ut.p = 2, ao(t, e, l, n);
    } finally {
      ut.p = i, P.T = u;
    }
  }
  function wg(t, e, l, n) {
    var u = P.T;
    P.T = null;
    var i = ut.p;
    try {
      ut.p = 8, ao(t, e, l, n);
    } finally {
      ut.p = i, P.T = u;
    }
  }
  function ao(t, e, l, n) {
    if (oa) {
      var u = io(n);
      if (u === null)
        js(
          t,
          e,
          n,
          fc,
          l
        ), T1(t, n);
      else if (Qg(
        u,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (T1(t, n), e & 4 && -1 < Vg.indexOf(t)) {
        for (; u !== null; ) {
          var i = zu(u);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Ln(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var p = 1 << 31 - Xe(o);
                      m.entanglements[1] |= p, o &= ~p;
                    }
                    Rl(i), (zt & 6) === 0 && (Kf = qe() + 500, fi(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = kn(i, 2), m !== null && Ne(m, i, 2), kf(), uo(i, 2);
            }
          if (i = io(n), i === null && js(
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
        js(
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
  function p1(t) {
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
        switch (tv()) {
          case a0:
            return 2;
          case i0:
            return 8;
          case Xi:
          case ev:
            return 32;
          case f0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var co = !1, Nn = null, xn = null, Rn = null, mi = /* @__PURE__ */ new Map(), vi = /* @__PURE__ */ new Map(), Un = [], Vg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function T1(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Nn = null;
        break;
      case "dragenter":
      case "dragleave":
        xn = null;
        break;
      case "mouseover":
      case "mouseout":
        Rn = null;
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
    }, e !== null && (e = zu(e), e !== null && g1(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function Qg(t, e, l, n, u) {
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
        return xn = yi(
          xn,
          t,
          e,
          l,
          n,
          u
        ), !0;
      case "mouseover":
        return Rn = yi(
          Rn,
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
  function b1(t) {
    var e = Zn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, _0(t.priority, function() {
              S1(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, _0(t.priority, function() {
              S1(l);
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
        Lc = n, l.target.dispatchEvent(n), Lc = null;
      } else
        return e = zu(l), e !== null && g1(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function E1(t, e, l) {
    cc(t) && l.delete(e);
  }
  function Lg() {
    co = !1, Nn !== null && cc(Nn) && (Nn = null), xn !== null && cc(xn) && (xn = null), Rn !== null && cc(Rn) && (Rn = null), mi.forEach(E1), vi.forEach(E1);
  }
  function rc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, co || (co = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      Lg
    )));
  }
  var sc = null;
  function O1(t) {
    sc !== t && (sc = t, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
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
          i !== null && (t.splice(e, 3), e -= 3, Qr(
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
    function e(p) {
      return rc(p, t);
    }
    Nn !== null && rc(Nn, t), xn !== null && rc(xn, t), Rn !== null && rc(Rn, t), mi.forEach(e), vi.forEach(e);
    for (var l = 0; l < Un.length; l++) {
      var n = Un[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Un.length && (l = Un[0], l.blockedOn === null); )
      b1(l), l.blockedOn === null && Un.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var u = l[n], i = l[n + 1], o = u[ze] || null;
        if (typeof i == "function")
          o || O1(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (u = i, o = i[ze] || null)
              m = o.formAction;
            else if (fo(u) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), O1(l);
        }
      }
  }
  function z1() {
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
    var l = e.current, n = Ke();
    v1(l, n, t, e, null, null);
  }, oc.prototype.unmount = ro.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      v1(t.current, 2, null, t, null, null), kf(), e[Ou] = null;
    }
  };
  function oc(t) {
    this._internalRoot = t;
  }
  oc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = d0();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Un.length && e !== 0 && e < Un[l].priority; l++) ;
      Un.splice(l, 0, t), l === 0 && b1(t);
    }
  };
  var A1 = a.version;
  if (A1 !== "19.3.1")
    throw Error(
      f(
        527,
        A1,
        "19.3.1"
      )
    );
  ut.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Zg = {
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
          Zg
        ), Ge = hc;
      } catch {
      }
  }
  return gi.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", u = md, i = vd, o = yd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = _1(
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
      z1
    ), t[Ou] = e.current, Xs(t), new ro(e);
  }, gi.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, u = "", i = md, o = vd, m = yd, p = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (p = l.formState)), e = _1(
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
      z1
    ), e.context = m1(null), l = e.current, n = Ke(), n = Gc(n), u = yn(n), u.callback = null, gn(l, u, n), l = n, e.current.lanes = l, Ma(e, l), Rl(e), t[Ou] = e.current, Xs(t), new oc(e);
  }, gi.version = "19.3.1", gi;
}
var H1;
function e2() {
  if (H1) return oo.exports;
  H1 = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (a) {
        console.error(a);
      }
  }
  return _(), oo.exports = t2(), oo.exports;
}
var l2 = e2(), vo = { exports: {} }, Si = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var B1;
function n2() {
  if (B1) return Si;
  B1 = 1;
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
  return Si.Fragment = a, Si.jsx = c, Si.jsxs = c, Si;
}
var Y1;
function u2() {
  return Y1 || (Y1 = 1, vo.exports = n2()), vo.exports;
}
var Dt = u2();
function en(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function lm(_, a) {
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
var Ie = {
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
}, Xo, ye, jt, ol = 1e8, Ut = 1 / ol, zo = Math.PI * 2, a2 = zo / 4, i2 = 0, nm = Math.sqrt, f2 = Math.cos, c2 = Math.sin, ie = function(a) {
  return typeof a == "string";
}, Jt = function(a) {
  return typeof a == "function";
}, nn = function(a) {
  return typeof a == "number";
}, jo = function(a) {
  return typeof a > "u";
}, Yl = function(a) {
  return typeof a == "object";
}, Re = function(a) {
  return a !== !1;
}, wo = function() {
  return typeof window < "u";
}, dc = function(a) {
  return Jt(a) || ie(a);
}, um = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, pe = Array.isArray, r2 = /random\([^)]+\)/g, s2 = /,\s*/g, q1 = /(?:-?\.?\d|\.)+/gi, am = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, _a = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, yo = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, im = /[+-]=-?[.\d]+/, o2 = /[^,'"\[\]\s]+/gi, h2 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Qt, Ul, Ao, Vo, Pe = {}, yc = {}, fm, cm = function(a) {
  return (yc = Sa(a, Pe)) && Ye;
}, Qo = function(a, c) {
  return console.warn("Invalid property", a, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, Mi = function(a, c) {
  return !c && console.warn(a);
}, rm = function(a, c) {
  return a && (Pe[a] = c) && yc && (yc[a] = c) || Pe;
}, Di = function() {
  return 0;
}, d2 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, _c = {
  suppressEvents: !0,
  kill: !1
}, _2 = {
  suppressEvents: !0
}, Lo = {}, Gn = [], Mo = {}, sm, Fe = {}, go = {}, G1 = 30, mc = [], Zo = "", Ko = function(a) {
  var c = a[0], f, r;
  if (Yl(c) || Jt(c) || (a = [a]), !(f = (c._gsap || {}).harness)) {
    for (r = mc.length; r-- && !mc[r].targetTest(c); )
      ;
    f = mc[r];
  }
  for (r = a.length; r--; )
    a[r] && (a[r]._gsap || (a[r]._gsap = new Rm(a[r], f))) || a.splice(r, 1);
  return a;
}, yu = function(a) {
  return a._gsap || Ko(hl(a))[0]._gsap;
}, om = function(a, c, f) {
  return (f = a[c]) && Jt(f) ? a[c]() : jo(f) && a.getAttribute && a.getAttribute(c) || f;
}, Ue = function(a, c) {
  return (a = a.split(",")).forEach(c) || a;
}, kt = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, Vt = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, va = function(a, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return a = parseFloat(a), f === "+" ? a + r : f === "-" ? a - r : f === "*" ? a * r : a / r;
}, m2 = function(a, c) {
  for (var f = c.length, r = 0; a.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, gc = function() {
  var a = Gn.length, c = Gn.slice(0), f, r;
  for (Mo = {}, Gn.length = 0, f = 0; f < a; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, Jo = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, hm = function(a, c, f, r) {
  Gn.length && !ye && gc(), a.render(c, f, !!(ye && c < 0 && Jo(a))), Gn.length && !ye && gc();
}, dm = function(a) {
  var c = parseFloat(a);
  return (c || c === 0) && (a + "").match(o2).length < 2 ? c : ie(a) ? a.trim() : a;
}, _m = function(a) {
  return a;
}, tl = function(a, c) {
  for (var f in c)
    f in a || (a[f] = c[f]);
  return a;
}, v2 = function(a) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && a || r === "ease" || (c[r] = f[r]);
  };
}, Sa = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, X1 = function _(a, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (a[f] = Yl(c[f]) ? _(a[f] || (a[f] = {}), c[f]) : c[f]);
  return a;
}, Sc = function(a, c) {
  var f = {}, r;
  for (r in a)
    r in c || (f[r] = a[r]);
  return f;
}, Ei = function(a) {
  var c = a.parent || Qt, f = a.keyframes ? v2(pe(a.keyframes)) : tl;
  if (Re(a.inherit))
    for (; c; )
      f(a, c.vars.defaults), c = c.parent || c._dp;
  return a;
}, y2 = function(a, c) {
  for (var f = a.length, r = f === c.length; r && f-- && a[f] === c[f]; )
    ;
  return f < 0;
}, mm = function(a, c, f, r, s) {
  var h = a[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = a[f], a[f] = c), c._next ? c._next._prev = c : a[r] = c, c._prev = h, c.parent = c._dp = a, c;
}, Ac = function(a, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : a[f] === c && (a[f] = h), h ? h._prev = s : a[r] === c && (a[r] = s), c._next = c._prev = c.parent = null;
}, jn = function(a, c) {
  a.parent && (!c || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, gu = function(a, c) {
  if (a && (!c || c._end > a._dur || c._start < 0))
    for (var f = a; f; )
      f._dirty = 1, f = f.parent;
  return a;
}, g2 = function(a) {
  for (var c = a.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return a;
}, Do = function(a, c, f, r) {
  return a._startAt && (ye ? a._startAt.revert(_c) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(c, !0, r));
}, S2 = function _(a) {
  return !a || a._ts && _(a.parent);
}, j1 = function(a) {
  return a._repeat ? pa(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, pa = function(a, c) {
  var f = Math.floor(a = Vt(a / c));
  return a && f === a ? f - 1 : f;
}, pc = function(a, c) {
  return (a - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, Mc = function(a) {
  return a._end = Vt(a._start + (a._tDur / Math.abs(a._ts || a._rts || Ut) || 0));
}, Dc = function(a, c) {
  var f = a._dp;
  return f && f.smoothChildTiming && a._ts && (a._start = Vt(f._time - (a._ts > 0 ? c / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - c) / -a._ts)), Mc(a), f._dirty || gu(f, a)), a;
}, vm = function(a, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < a._time && (c._dur || !c.add)) && (f = pc(a.rawTime(), c), (!c._dur || Bi(0, c.totalDuration(), f) - c._tTime > Ut) && c.render(f, !0)), gu(a, c)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (f = a; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    a._zTime = -Ut;
  }
}, Hl = function(a, c, f, r) {
  return c.parent && jn(c), c._start = Vt((nn(f) ? f : !f && Tc(c) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : f || a !== Qt ? sl(a, f, c) : a._time) + c._delay), c._end = Vt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), mm(a, c, "_first", "_last", a._sort ? "_start" : 0), Tc(c) || (a._recent = c), r || vm(a, c), a._ts < 0 && Dc(a, a._tTime), a;
}, ym = function(a, c) {
  return (Pe.ScrollTrigger || Qo("scrollTrigger", c)) && Pe.ScrollTrigger.create(c, a);
}, gm = function(a, c, f, r, s) {
  if (ko(a, c, s), !a._initted)
    return 1;
  if (!f && a._pt && !ye && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && sm !== ke.frame)
    return Gn.push(a), a._lazy = [s, r], 1;
}, p2 = function _(a) {
  var c = a.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Tc = function(a) {
  var c = a.data;
  return c === "isFromStart" || c === "isStart";
}, T2 = function(a, c, f, r) {
  var s = a.ratio, h = c < 0 || !c && (!a._start && p2(a) && !(!a._initted && Tc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Tc(a)) ? 0 : 1, d = a._rDelay, y = 0, g, v, S;
  if (d && a._repeat && (y = Bi(0, a._tDur, c), v = pa(y, d), a._yoyo && v & 1 && (h = 1 - h), v !== pa(a._tTime, d) && (s = 1 - h, a.vars.repeatRefresh && a._initted && a.invalidate())), h !== s || ye || r || a._zTime === Ut || !c && a._zTime) {
    if (!a._initted && gm(a, c, r, f, y))
      return;
    for (S = a._zTime, a._zTime = c || (f ? Ut : 0), f || (f = c && !S), a.ratio = h, a._from && (h = 1 - h), a._time = 0, a._tTime = y, g = a._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && Do(a, c, f, !0), a._onUpdate && !f && We(a, "onUpdate"), y && a._repeat && !f && a.parent && We(a, "onRepeat"), (c >= a._tDur || c < 0) && a.ratio === h && (h && jn(a, 1), !f && !ye && (We(a, h ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = c);
}, b2 = function(a, c, f) {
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
}, Ta = function(a, c, f, r) {
  var s = a._repeat, h = Vt(c) || 0, d = a._tTime / a._tDur;
  return d && !r && (a._time *= h / a._dur), a._dur = h, a._tDur = s ? s < 0 ? 1e10 : Vt(h * (s + 1) + a._rDelay * s) : h, d > 0 && !r && Dc(a, a._tTime = a._tDur * d), a.parent && Mc(a), f || gu(a.parent, a), a;
}, w1 = function(a) {
  return a instanceof xe ? gu(a) : Ta(a, a._dur);
}, E2 = {
  _start: 0,
  endTime: Di,
  totalDuration: Di
}, sl = function _(a, c, f) {
  var r = a.labels, s = a._recent || E2, h = a.duration() >= ol ? s.endTime(!1) : a._dur, d, y, g;
  return ie(c) && (isNaN(c) || c in r) ? (y = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), y === "<" || y === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (y === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (y = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (y = y / 100 * (pe(f) ? f[0] : f).totalDuration()), d > 1 ? _(a, c.substr(0, d - 1), f) + y : h + y)) : c == null ? h : +c;
}, Oi = function(a, c, f) {
  var r = nn(c[1]), s = (r ? 2 : 1) + (a < 2 ? 0 : 1), h = c[s], d, y;
  if (r && (h.duration = c[1]), h.parent = f, a) {
    for (d = h, y = f; y && !("immediateRender" in d); )
      d = y.vars.defaults || {}, y = Re(y.vars.inherit) && y.parent;
    h.immediateRender = Re(d.immediateRender), a < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new te(c[0], h, c[s + 1]);
}, Qn = function(a, c) {
  return a || a === 0 ? c(a) : c;
}, Bi = function(a, c, f) {
  return f < a ? a : f > c ? c : f;
}, Se = function(a, c) {
  return !ie(a) || !(c = h2.exec(a)) ? "" : c[1];
}, O2 = function(a, c, f) {
  return Qn(f, function(r) {
    return Bi(a, c, r);
  });
}, Co = [].slice, Sm = function(a, c) {
  return a && Yl(a) && "length" in a && (!c && !a.length || a.length - 1 in a && Yl(a[0])) && !a.nodeType && a !== Ul;
}, z2 = function(a, c, f) {
  return f === void 0 && (f = []), a.forEach(function(r) {
    var s;
    return ie(r) && !c || Sm(r, 1) ? (s = f).push.apply(s, hl(r)) : f.push(r);
  }) || f;
}, hl = function(a, c, f) {
  return jt && !c && jt.selector ? jt.selector(a) : ie(a) && !f && (Ao || !ba()) ? Co.call((c || Vo).querySelectorAll(a), 0) : pe(a) ? z2(a, f) : Sm(a) ? Co.call(a, 0) : a ? [a] : [];
}, No = function(a) {
  return a = hl(a)[0] || Mi("Invalid scope") || {}, function(c) {
    var f = a.current || a.nativeElement || a;
    return hl(c, f.querySelectorAll ? f : f === a ? Mi("Invalid scope") || Vo.createElement("div") : a);
  };
}, pm = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, Tm = function(a) {
  if (Jt(a))
    return a;
  var c = Yl(a) ? a : {
    each: a
  }, f = Su(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, y = isNaN(r) || d, g = c.axis, v = r, S = r;
  return ie(r) ? v = S = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && y && (v = r[0], S = r[1]), function(b, D, U) {
    var T = (U || c).length, R = h[T], X, q, V, Q, G, J, Y, j, L;
    if (!R) {
      if (L = c.grid === "auto" ? 0 : (c.grid || [1, ol])[1], !L) {
        for (Y = -ol; Y < (Y = U[L++].getBoundingClientRect().left) && L < T; )
          ;
        L < T && L--;
      }
      for (R = h[T] = [], X = y ? Math.min(L, T) * v - 0.5 : r % L, q = L === ol ? 0 : y ? T * S / L - 0.5 : r / L | 0, Y = 0, j = ol, J = 0; J < T; J++)
        V = J % L - X, Q = q - (J / L | 0), R[J] = G = g ? Math.abs(g === "y" ? Q : V) : nm(V * V + Q * Q), G > Y && (Y = G), G < j && (j = G);
      r === "random" && pm(R), R.max = Y - j, R.min = j, R.v = T = (parseFloat(c.amount) || parseFloat(c.each) * (L > T ? T - 1 : g ? g === "y" ? T / L : L : Math.max(L, T / L)) || 0) * (r === "edges" ? -1 : 1), R.b = T < 0 ? s - T : s, R.u = Se(c.amount || c.each) || 0, f = f && T < 0 ? G2(f) : f;
    }
    return T = (R[b] - R.min) / R.max || 0, Vt(R.b + (f ? f(T) : T) * R.v) + R.u;
  };
}, xo = function(a) {
  var c = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(f) {
    var r = Vt(Math.round(parseFloat(f) / a) * a * c);
    return (r - r % 1) / c + (nn(f) ? 0 : Se(f));
  };
}, bm = function(a, c) {
  var f = pe(a), r, s;
  return !f && Yl(a) && (r = f = a.radius || ol, a.values ? (a = hl(a.values), (s = !nn(a[0])) && (r *= r)) : a = xo(a.increment)), Qn(c, f ? Jt(a) ? function(h) {
    return s = a(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), y = parseFloat(s ? h.y : 0), g = ol, v = 0, S = a.length, b, D; S--; )
      s ? (b = a[S].x - d, D = a[S].y - y, b = b * b + D * D) : b = Math.abs(a[S] - d), b < g && (g = b, v = S);
    return v = !r || g <= r ? a[v] : h, s || v === h || nn(h) ? v : v + Se(h);
  } : xo(a));
}, Em = function(a, c, f, r) {
  return Qn(pe(a) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return pe(a) ? a[~~(Math.random() * a.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((a - f / 2 + Math.random() * (c - a + f * 0.99)) / f) * f * r) / r;
  });
}, A2 = function() {
  for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, M2 = function(a, c) {
  return function(f) {
    return a(parseFloat(f)) + (c || Se(f));
  };
}, D2 = function(a, c, f) {
  return zm(a, c, 0, 1, f);
}, Om = function(a, c, f) {
  return Qn(f, function(r) {
    return a[~~c(r)];
  });
}, C2 = function _(a, c, f) {
  var r = c - a;
  return pe(a) ? Om(a, _(0, a.length), c) : Qn(f, function(s) {
    return (r + (s - a) % r) % r + a;
  });
}, N2 = function _(a, c, f) {
  var r = c - a, s = r * 2;
  return pe(a) ? Om(a, _(0, a.length - 1), c) : Qn(f, function(h) {
    return h = (s + (h - a) % s) % s || 0, a + (h > r ? s - h : h);
  });
}, Ci = function(a) {
  return a.replace(r2, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(s2);
    return Em(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, zm = function(a, c, f, r, s) {
  var h = c - a, d = r - f;
  return Qn(s, function(y) {
    return f + ((y - a) / h * d || 0);
  });
}, x2 = function _(a, c, f, r) {
  var s = isNaN(a + c) ? 0 : function(D) {
    return (1 - D) * a + D * c;
  };
  if (!s) {
    var h = ie(a), d = {}, y, g, v, S, b;
    if (f === !0 && (r = 1) && (f = null), h)
      a = {
        p: a
      }, c = {
        p: c
      };
    else if (pe(a) && !pe(c)) {
      for (v = [], S = a.length, b = S - 2, g = 1; g < S; g++)
        v.push(_(a[g - 1], a[g]));
      S--, s = function(U) {
        U *= S;
        var T = Math.min(b, ~~U);
        return v[T](U - T);
      }, f = c;
    } else r || (a = Sa(pe(a) ? [] : {}, a));
    if (!v) {
      for (y in c)
        Fo.call(d, a, y, "get", c[y]);
      s = function(U) {
        return Io(U, d) || (h ? a.p : a);
      };
    }
  }
  return Qn(f, s);
}, V1 = function(a, c, f) {
  var r = a.labels, s = ol, h, d, y;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (y = h, s = d);
  return y;
}, We = function(a, c, f) {
  var r = a.vars, s = r[c], h = jt, d = a._ctx, y, g, v;
  if (s)
    return y = r[c + "Params"], g = r.callbackScope || a, f && Gn.length && gc(), d && (jt = d), v = y ? s.apply(g, y) : s.call(g), jt = h, v;
}, Ti = function(a) {
  return jn(a), a.scrollTrigger && a.scrollTrigger.kill(!!ye), a.progress() < 1 && We(a, "onInterrupt"), a;
}, ma, Am = [], Mm = function(a) {
  if (a)
    if (a = !a.name && a.default || a, wo() || a.headless) {
      var c = a.name, f = Jt(a), r = c && !f && a.init ? function() {
        this._props = [];
      } : a, s = {
        init: Di,
        render: Io,
        add: Fo,
        kill: F2,
        modifier: J2,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: $o,
        aliases: {},
        register: 0
      };
      if (ba(), a !== r) {
        if (Fe[c])
          return;
        tl(r, tl(Sc(a, s), h)), Sa(r.prototype, Sa(s, Sc(a, h))), Fe[r.prop = c] = r, a.targetTest && (mc.push(r), Lo[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      rm(c, r), a.register && a.register(Ye, r, He);
    } else
      Am.push(a);
}, Bt = 255, bi = {
  aqua: [0, Bt, Bt],
  lime: [0, Bt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Bt],
  navy: [0, 0, 128],
  white: [Bt, Bt, Bt],
  olive: [128, 128, 0],
  yellow: [Bt, Bt, 0],
  orange: [Bt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Bt, 0, 0],
  pink: [Bt, 192, 203],
  cyan: [0, Bt, Bt],
  transparent: [Bt, Bt, Bt, 0]
}, So = function(a, c, f) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? c + (f - c) * a * 6 : a < 0.5 ? f : a * 3 < 2 ? c + (f - c) * (2 / 3 - a) * 6 : c) * Bt + 0.5 | 0;
}, Dm = function(a, c, f) {
  var r = a ? nn(a) ? [a >> 16, a >> 8 & Bt, a & Bt] : 0 : bi.black, s, h, d, y, g, v, S, b, D, U;
  if (!r) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), bi[a])
      r = bi[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (s = a.charAt(1), h = a.charAt(2), d = a.charAt(3), a = "#" + s + s + h + h + d + d + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return r = parseInt(a.substr(1, 6), 16), [r >> 16, r >> 8 & Bt, r & Bt, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), r = [a >> 16, a >> 8 & Bt, a & Bt];
    } else if (a.substr(0, 3) === "hsl") {
      if (r = U = a.match(q1), !c)
        y = +r[0] % 360 / 360, g = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (g + 1) : v + g - v * g, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = So(y + 1 / 3, s, h), r[1] = So(y, s, h), r[2] = So(y - 1 / 3, s, h);
      else if (~a.indexOf("="))
        return r = a.match(am), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = a.match(q1) || bi.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Bt, h = r[1] / Bt, d = r[2] / Bt, S = Math.max(s, h, d), b = Math.min(s, h, d), v = (S + b) / 2, S === b ? y = g = 0 : (D = S - b, g = v > 0.5 ? D / (2 - S - b) : D / (S + b), y = S === s ? (h - d) / D + (h < d ? 6 : 0) : S === h ? (d - s) / D + 2 : (s - h) / D + 4, y *= 60), r[0] = ~~(y + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, Cm = function(a) {
  var c = [], f = [], r = -1;
  return a.split(Xn).forEach(function(s) {
    var h = s.match(_a) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Q1 = function(a, c, f) {
  var r = "", s = (a + r).match(Xn), h = c ? "hsla(" : "rgba(", d = 0, y, g, v, S;
  if (!s)
    return a;
  if (s = s.map(function(b) {
    return (b = Dm(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (v = Cm(a), y = f.c, y.join(r) !== v.c.join(r)))
    for (g = a.replace(Xn, "1").split(_a), S = g.length - 1; d < S; d++)
      r += g[d] + (~y.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : f).shift());
  if (!g)
    for (g = a.split(Xn), S = g.length - 1; d < S; d++)
      r += g[d] + s[d];
  return r + g[S];
}, Xn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in bi)
    _ += "|" + a + "\\b";
  return new RegExp(_ + ")", "gi");
})(), R2 = /hsl[a]?\(/, Nm = function(a) {
  var c = a.join(" "), f;
  if (Xn.lastIndex = 0, Xn.test(c))
    return f = R2.test(c), a[1] = Q1(a[1], f), a[0] = Q1(a[0], f, Cm(a[1])), !0;
}, Ni, ke = (function() {
  var _ = Date.now, a = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], y, g, v, S, b, D, U = function T(R) {
    var X = _() - r, q = R === !0, V, Q, G, J;
    if ((X > a || X < 0) && (f += X - c), r += X, G = r - f, V = G - h, (V > 0 || q) && (J = ++S.frame, b = G - S.time * 1e3, S.time = G = G / 1e3, h += V + (V >= s ? 0 : s - V), Q = 1), q || (y = g(T)), Q)
      for (D = 0; D < d.length; D++)
        d[D](G, b, J, R);
  };
  return S = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(R) {
      return b / (1e3 / (R || 60));
    },
    wake: function() {
      fm && (!Ao && wo() && (Ul = Ao = window, Vo = Ul.document || {}, Pe.gsap = Ye, (Ul.gsapVersions || (Ul.gsapVersions = [])).push(Ye.version), cm(yc || Ul.GreenSockGlobals || !Ul.gsap && Ul || {}), Am.forEach(Mm)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, y && S.sleep(), g = v || function(R) {
        return setTimeout(R, h - S.time * 1e3 + 1 | 0);
      }, Ni = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(y), Ni = 0, g = Di;
    },
    lagSmoothing: function(R, X) {
      a = R || 1 / 0, c = Math.min(X || 33, a);
    },
    fps: function(R) {
      s = 1e3 / (R || 240), h = S.time * 1e3 + s;
    },
    add: function(R, X, q) {
      var V = X ? function(Q, G, J, Y) {
        R(Q, G, J, Y), S.remove(V);
      } : R;
      return S.remove(R), d[q ? "unshift" : "push"](V), ba(), V;
    },
    remove: function(R, X) {
      ~(X = d.indexOf(R)) && d.splice(X, 1) && D >= X && D--;
    },
    _listeners: d
  }, S;
})(), ba = function() {
  return !Ni && ke.wake();
}, gt = {}, U2 = /^[\d.\-M][\d.\-,\s]/, H2 = /["']/g, B2 = function(a) {
  for (var c = {}, f = a.substr(1, a.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, y, g; s < h; s++)
    y = f[s], d = s !== h - 1 ? y.lastIndexOf(",") : y.length, g = y.substr(0, d), c[r] = isNaN(g) ? g.replace(H2, "").trim() : +g, r = y.substr(d + 1).trim();
  return c;
}, Y2 = function(a) {
  var c = a.indexOf("(") + 1, f = a.indexOf(")"), r = a.indexOf("(", c);
  return a.substring(c, ~r && r < f ? a.indexOf(")", f + 1) : f);
}, q2 = function(a) {
  var c = (a + "").split("("), f = gt[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~a.indexOf("{") ? [B2(c[1])] : Y2(a).split(",").map(dm)) : gt._CE && U2.test(a) ? gt._CE("", a) : f;
}, G2 = function(a) {
  return function(c) {
    return 1 - a(1 - c);
  };
}, Su = function(a, c) {
  return a && (Jt(a) ? a : gt[a] || q2(a)) || c;
}, Tu = function(a, c, f, r) {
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
  return Ue(a, function(d) {
    gt[d] = Pe[d] = s, gt[h = d.toLowerCase()] = f;
    for (var y in s)
      gt[h + (y === "easeIn" ? ".in" : y === "easeOut" ? ".out" : ".inOut")] = gt[d + "." + y] = s[y];
  }), s;
}, xm = function(a) {
  return function(c) {
    return c < 0.5 ? (1 - a(1 - c * 2)) / 2 : 0.5 + a((c - 0.5) * 2) / 2;
  };
}, po = function _(a, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (a ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / zo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * c2((v - h) * s) + 1;
  }, y = a === "out" ? d : a === "in" ? function(g) {
    return 1 - d(1 - g);
  } : xm(d);
  return s = zo / s, y.config = function(g, v) {
    return _(a, g, v);
  }, y;
}, To = function _(a, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = a === "out" ? f : a === "in" ? function(s) {
    return 1 - f(1 - s);
  } : xm(f);
  return r.config = function(s) {
    return _(a, s);
  }, r;
};
Ue("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, a) {
  var c = a < 5 ? a + 1 : a;
  Tu(_ + ",Power" + (c - 1), a ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
gt.Linear.easeNone = gt.none = gt.Linear.easeIn;
Tu("Elastic", po("in"), po("out"), po());
(function(_, a) {
  var c = 1 / a, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / a, 2) + 0.75 : d < r ? _ * (d -= 2.25 / a) * d + 0.9375 : _ * Math.pow(d - 2.625 / a, 2) + 0.984375;
  };
  Tu("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
Tu("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Tu("Circ", function(_) {
  return -(nm(1 - _ * _) - 1);
});
Tu("Sine", function(_) {
  return _ === 1 ? 1 : -f2(_ * a2) + 1;
});
Tu("Back", To("in"), To("out"), To());
gt.SteppedEase = gt.steps = Pe.SteppedEase = {
  config: function(a, c) {
    a === void 0 && (a = 1);
    var f = 1 / a, r = a + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Ut;
    return function(d) {
      return ((r * Bi(0, h, d) | 0) + s) * f;
    };
  }
};
Ai.ease = gt["quad.out"];
Ue("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Zo += _ + "," + _ + "Params,";
});
var Rm = function(a, c) {
  this.id = i2++, a._gsap = this, this.target = a, this.harness = c, this.get = c ? c.get : om, this.set = c ? c.getSetter : $o;
}, xi = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, Ta(this, +c.duration, 1, 1), this.data = c.data, jt && (this._ctx = jt, jt.data.push(this)), Ni || ke.wake();
  }
  var a = _.prototype;
  return a.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, a.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, Ta(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(f, r) {
    if (ba(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Dc(this, f), !s._dp || s.parent || vm(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && Hl(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Ut || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), hm(this, f, r)), this;
  }, a.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + j1(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, a.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + j1(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? pa(this._tTime, s) + 1 : 1;
  }, a.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Ut ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? pc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Ut ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Bi(-Math.abs(this._delay), d, s), r !== !1), Mc(this), g2(this);
  }, a.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        ba(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Ut, h;
        if (s)
          for (this._tTime -= Ut, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Ut) {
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
      return r && (r._sort || !this.parent) && Hl(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(f) {
    return this._start + (Re(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? pc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, a.revert = function(f) {
    f === void 0 && (f = _2);
    var r = ye;
    return ye = f, Jo(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), ye = r, this;
  }, a.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, a.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, w1(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, w1(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, a.seek = function(f, r) {
    return this.totalTime(sl(this, f), Re(r));
  }, a.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, Re(r)), this._dur || (this._zTime = -Ut), this;
  }, a.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, a.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, a.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Ut : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Ut, this;
  }, a.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Ut);
  }, a.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, a.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Jt(f) ? f : _m, y = function() {
        var v = r.then;
        r.then = null, s && s(), Jt(d) && (d = d(r)) && (d.then || d === r) && (r.then = v), h(d), r.then = v;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? y() : r._prom = y;
    });
  }, a.kill = function() {
    Ti(this);
  }, _;
})();
tl(xi.prototype, {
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
  _zTime: -Ut,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var xe = /* @__PURE__ */ (function(_) {
  lm(a, _);
  function a(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = Re(f.sortChildren), Qt && Hl(f.parent || Qt, en(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && ym(en(s), f.scrollTrigger), s;
  }
  var c = a.prototype;
  return c.to = function(r, s, h) {
    return Oi(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Oi(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Oi(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, Ei(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new te(r, s, sl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return Hl(this, te.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, y, g, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = v, h.parent = this, new te(r, h, sl(this, y)), this;
  }, c.staggerFrom = function(r, s, h, d, y, g, v) {
    return h.runBackwards = 1, Ei(h).immediateRender = Re(h.immediateRender), this.staggerTo(r, s, h, d, y, g, v);
  }, c.staggerFromTo = function(r, s, h, d, y, g, v, S) {
    return d.startAt = h, Ei(d).immediateRender = Re(d.immediateRender), this.staggerTo(r, s, d, y, g, v, S);
  }, c.render = function(r, s, h) {
    var d = this._time, y = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, v = r <= 0 ? 0 : Vt(r), S = this._zTime < 0 != r < 0 && (this._initted || !g), b, D, U, T, R, X, q, V, Q, G, J, Y;
    if (this !== Qt && v > y && r >= 0 && (v = y), v !== this._tTime || h || S) {
      if (d !== this._time && g && (v += this._time - d, r += this._time - d), b = v, Q = this._start, V = this._ts, X = !V, S && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (J = this._yoyo, R = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(R * 100 + r, s, h);
        if (b = Vt(v % R), v === y ? (T = this._repeat, b = g) : (G = Vt(v / R), T = ~~G, T && T === G && (b = g, T--), b > g && (b = g)), G = pa(this._tTime, R), !d && this._tTime && G !== T && this._tTime - G * R - this._dur <= 0 && (G = T), J && T & 1 && (b = g - b, Y = 1), T !== G && !this._lock) {
          var j = J && G & 1, L = j === (J && T & 1);
          if (T < G && (j = !j), d = j ? 0 : v % g ? g : v, this._lock = 1, this.render(d || (Y ? 0 : Vt(T * R)), s, !g)._lock = 0, this._tTime = v, !s && this.parent && We(this, "onRepeat"), this.vars.repeatRefresh && !Y && (this.invalidate()._lock = 1, G = T), d && d !== this._time || X !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, y = this._tDur, L && (this._lock = 2, d = j ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !Y && this.invalidate()), this._lock = 0, !this._ts && !X)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (q = b2(this, Vt(d), Vt(b)), q && (v -= b - (b = q._start))), this._tTime = v, this._time = b, this._act = !!V, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && g && !s && !G && (We(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || b >= D._start) && D._ts && q !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (b - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (b - D._start) * D._ts, s, h), b !== this._time || !this._ts && !X) {
              q = 0, U && (v += this._zTime = -Ut);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var $ = r < 0 ? r : b; D; ) {
          if (U = D._prev, (D._act || $ <= D._end) && D._ts && q !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? ($ - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + ($ - D._start) * D._ts, s, h || ye && Jo(D)), b !== this._time || !this._ts && !X) {
              q = 0, U && (v += this._zTime = $ ? -Ut : Ut);
              break;
            }
          }
          D = U;
        }
      }
      if (q && !s && (this.pause(), q.render(b >= d ? 0 : -Ut)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = Q, Mc(this), this.render(r, s, h);
      this._onUpdate && !s && We(this, "onUpdate", !0), (v === y && this._tTime >= this.totalDuration() || !v && d) && (Q === this._start || Math.abs(V) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (v === y && this._ts > 0 || !v && this._ts < 0) && jn(this, 1), !s && !(r < 0 && !d) && (v || d || !y) && (We(this, v === y && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < y && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (nn(s) || (s = sl(this, s, r)), !(r instanceof xi)) {
      if (pe(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (ie(r))
        return this.addLabel(r, s);
      if (Jt(r))
        r = te.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? Hl(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -ol);
    for (var y = [], g = this._first; g; )
      g._start >= d && (g instanceof te ? s && y.push(g) : (h && y.push(g), r && y.push.apply(y, g.getChildren(!0, s, h)))), g = g._next;
    return y;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return ie(r) ? this.removeLabel(r) : Jt(r) ? this.killTweensOf(r) : (r.parent === this && Ac(this, r), r === this._recent && (this._recent = this._last), gu(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Vt(ke.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = sl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = te.delayedCall(0, s || Di, h);
    return d.data = "isPause", this._hasPause = 1, Hl(this, d, sl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = sl(this, r); s; )
      s._start === r && s.data === "isPause" && jn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), y = d.length; y--; )
      Bn !== d[y] && d[y].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = hl(r), y = this._first, g = nn(s), v; y; )
      y instanceof te ? m2(y._targets, d) && (g ? (!Bn || y._initted && y._ts) && y.globalTime(0) <= s && y.globalTime(y.totalDuration()) > s : !s || y.isActive()) && h.push(y) : (v = y.getTweensOf(d, s)).length && h.push.apply(h, v), y = y._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = sl(h, r), y = s, g = y.startAt, v = y.onStart, S = y.onStartParams, b = y.immediateRender, D, U = te.to(h, tl({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Ut,
      onStart: function() {
        if (h.pause(), !D) {
          var R = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== R && Ta(U, R, 0, 1).render(U._time, !0, !0), D = 1;
        }
        v && v.apply(U, S || []);
      }
    }, s));
    return b ? U.render(0) : U;
  }, c.tweenFromTo = function(r, s, h) {
    return this.tweenTo(s, tl({
      startAt: {
        time: sl(this, r)
      }
    }, h));
  }, c.recent = function() {
    return this._recent;
  }, c.nextLabel = function(r) {
    return r === void 0 && (r = this._time), V1(this, sl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), V1(this, sl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Ut);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, y = this.labels, g;
    for (r = Vt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in y)
        y[g] >= h && (y[g] += r);
    return gu(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), gu(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, y = ol, g, v, S;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (S = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), v = d._start, v > y && h._sort && d._ts && !h._lock ? (h._lock = 1, Hl(h, d, v - d._delay, 1)._lock = 0) : y = v, v < 0 && d._ts && (s -= v, (!S && !h._dp || S && S.smoothChildTiming) && (h._start += Vt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), y = 0), d._end > s && d._ts && (s = d._end), d = g;
      Ta(h, h === Qt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, a.updateRoot = function(r) {
    if (Qt._ts && (hm(Qt, pc(r, Qt)), sm = ke.frame), ke.frame >= G1) {
      G1 += Ie.autoSleep || 120;
      var s = Qt._first;
      if ((!s || !s._ts) && Ie.autoSleep && ke._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || ke.sleep();
      }
    }
  }, a;
})(xi);
tl(xe.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var X2 = function(a, c, f, r, s, h, d) {
  var y = new He(this._pt, a, c, 0, 1, qm, null, s), g = 0, v = 0, S, b, D, U, T, R, X, q;
  for (y.b = f, y.e = r, f += "", r += "", (X = ~r.indexOf("random(")) && (r = Ci(r)), h && (q = [f, r], h(q, a, c), f = q[0], r = q[1]), b = f.match(yo) || []; S = yo.exec(r); )
    U = S[0], T = r.substring(g, S.index), D ? D = (D + 1) % 5 : T.substr(-5) === "rgba(" && (D = 1), U !== b[v++] && (R = parseFloat(b[v - 1]) || 0, y._pt = {
      _next: y._pt,
      p: T || v === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: R,
      c: U.charAt(1) === "=" ? va(R, U) - R : parseFloat(U) - R,
      m: D && D < 4 ? Math.round : 0
    }, g = yo.lastIndex);
  return y.c = g < r.length ? r.substring(g, r.length) : "", y.fp = d, (im.test(r) || X) && (y.e = 0), this._pt = y, y;
}, Fo = function(a, c, f, r, s, h, d, y, g, v) {
  Jt(r) && (r = r(s || 0, a, h));
  var S = a[c], b = f !== "get" ? f : Jt(S) ? g ? a[c.indexOf("set") || !Jt(a["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : a[c]() : S, D = Jt(S) ? g ? L2 : Bm : Wo, U;
  if (ie(r) && (~r.indexOf("random(") && (r = Ci(r)), r.charAt(1) === "=" && (U = va(b, r) + (Se(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Ro)
    return !isNaN(b * r) && r !== "" ? (U = new He(this._pt, a, c, +b || 0, r - (b || 0), typeof S == "boolean" ? K2 : Ym, 0, D), g && (U.fp = g), d && U.modifier(d, this, a), this._pt = U) : (!S && !(c in a) && Qo(c, r), X2.call(this, a, c, b, r, D, y || Ie.stringFilter, g));
}, j2 = function(a, c, f, r, s) {
  if (Jt(a) && (a = zi(a, s, c, f, r)), !Yl(a) || a.style && a.nodeType || pe(a) || um(a))
    return ie(a) ? zi(a, s, c, f, r) : a;
  var h = {}, d;
  for (d in a)
    h[d] = zi(a[d], s, c, f, r);
  return h;
}, Um = function(a, c, f, r, s, h) {
  var d, y, g, v;
  if (Fe[a] && (d = new Fe[a]()).init(s, d.rawVars ? c[a] : j2(c[a], r, s, h, f), f, r, h) !== !1 && (f._pt = y = new He(f._pt, s, a, 0, 1, d.render, d, 0, d.priority), f !== ma))
    for (g = f._ptLookup[f._targets.indexOf(s)], v = d._props.length; v--; )
      g[d._props[v]] = y;
  return d;
}, Bn, Ro, ko = function _(a, c, f) {
  var r = a.vars, s = r.ease, h = r.startAt, d = r.immediateRender, y = r.lazy, g = r.onUpdate, v = r.runBackwards, S = r.yoyoEase, b = r.keyframes, D = r.autoRevert, U = a._dur, T = a._startAt, R = a._targets, X = a.parent, q = X && X.data === "nested" ? X.vars.targets : R, V = a._overwrite === "auto" && !Xo, Q = a.timeline, G = r.easeReverse || S, J, Y, j, L, $, st, it, rt, At, ht, Z, F, I;
  if (Q && (!b || !s) && (s = "none"), a._ease = Su(s, Ai.ease), a._rEase = G && (Su(G) || a._ease), a._from = !Q && !!r.runBackwards, a._from && (a.ratio = 1), !Q || b && !r.stagger) {
    if (rt = R[0] ? yu(R[0]).harness : 0, F = rt && r[rt.prop], J = Sc(r, Lo), T && (T._zTime < 0 && T.progress(1), c < 0 && v && d && !D ? T.render(-1, !0) : T.revert(v && U ? _c : d2), T._lazy = 0), h) {
      if (jn(a._startAt = te.set(R, tl({
        data: "isStart",
        overwrite: !1,
        parent: X,
        immediateRender: !0,
        lazy: !T && Re(y),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return We(a, "onUpdate");
        },
        stagger: 0
      }, h))), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (ye || !d && !D) && a._startAt.revert(_c), d && U && c <= 0 && f <= 0) {
        c && (a._zTime = c);
        return;
      }
    } else if (v && U && !T) {
      if (c && (d = !1), j = tl({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && Re(y),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: X
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), F && (j[rt.prop] = F), jn(a._startAt = te.set(R, j)), a._startAt._dp = 0, a._startAt._sat = a, c < 0 && (ye ? a._startAt.revert(_c) : a._startAt.render(-1, !0)), a._zTime = c, !d)
        _(a._startAt, Ut, Ut);
      else if (!c)
        return;
    }
    for (a._pt = a._ptCache = 0, y = U && Re(y) || y && !U, Y = 0; Y < R.length; Y++) {
      if ($ = R[Y], it = $._gsap || Ko(R)[Y]._gsap, a._ptLookup[Y] = ht = {}, Mo[it.id] && Gn.length && gc(), Z = q === R ? Y : q.indexOf($), rt && (At = new rt()).init($, F || J, a, Z, q) !== !1 && (a._pt = L = new He(a._pt, $, At.name, 0, 1, At.render, At, 0, At.priority), At._props.forEach(function(St) {
        ht[St] = L;
      }), At.priority && (st = 1)), !rt || F)
        for (j in J)
          Fe[j] && (At = Um(j, J, a, Z, $, q)) ? At.priority && (st = 1) : ht[j] = L = Fo.call(a, $, j, "get", J[j], Z, q, 0, r.stringFilter);
      a._op && a._op[Y] && a.kill($, a._op[Y]), V && a._pt && (Bn = a, Qt.killTweensOf($, ht, a.globalTime(c)), I = !a.parent, Bn = 0), a._pt && y && (Mo[it.id] = 1);
    }
    st && Gm(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = g, a._initted = (!a._op || a._pt) && !I, b && c <= 0 && Q.render(ol, !0, !0);
}, w2 = function(a, c, f, r, s, h, d, y) {
  var g = (a._pt && a._ptCache || (a._ptCache = {}))[c], v, S, b, D;
  if (!g)
    for (g = a._ptCache[c] = [], b = a._ptLookup, D = a._targets.length; D--; ) {
      if (v = b[D][c], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== c && v.fp !== c; )
          v = v._next;
      if (!v)
        return Ro = 1, a.vars[c] = "+=0", ko(a, d), Ro = 0, y ? Mi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(v);
    }
  for (D = g.length; D--; )
    S = g[D], v = S._pt || S, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = f - v.s, S.e && (S.e = kt(f) + Se(S.e)), S.b && (S.b = v.s + Se(S.b));
}, V2 = function(a, c) {
  var f = a[0] ? yu(a[0]).harness : 0, r = f && f.aliases, s, h, d, y;
  if (!r)
    return c;
  s = Sa({}, c);
  for (h in r)
    if (h in s)
      for (y = r[h].split(","), d = y.length; d--; )
        s[y[d]] = s[h];
  return s;
}, Q2 = function(a, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (pe(c))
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
}, zi = function(a, c, f, r, s) {
  return Jt(a) ? a.call(c, f, r, s) : ie(a) && ~a.indexOf("random(") ? Ci(a) : a;
}, bc = Zo + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Hm = {};
Ue(bc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return Hm[_] = 1;
});
bc = bc.split(",");
var te = /* @__PURE__ */ (function(_) {
  lm(a, _);
  function a(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : Ei(r)) || this;
    var y = d.vars, g = y.duration, v = y.delay, S = y.immediateRender, b = y.stagger, D = y.overwrite, U = y.keyframes, T = y.defaults, R = y.scrollTrigger, X = r.parent || Qt, q = (pe(f) || um(f) ? nn(f[0]) : "length" in r) ? [f] : hl(f), V, Q, G, J, Y, j, L, $;
    if (d._targets = q.length ? Ko(q) : Mi("GSAP target " + f + " not found. https://gsap.com", !Ie.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || b || dc(g) || dc(v)) {
      r = d.vars;
      var st = r.easeReverse || r.yoyoEase;
      if (V = d.timeline = new xe({
        data: "nested",
        defaults: T || {},
        targets: X && X.data === "nested" ? X.vars.targets : q
      }), V.kill(), V.parent = V._dp = en(d), V._start = 0, b || dc(g) || dc(v)) {
        if (J = q.length, L = b && Tm(b), Yl(b))
          for (Y in b)
            ~bc.indexOf(Y) && ($ || ($ = {}), $[Y] = b[Y]);
        for (Q = 0; Q < J; Q++)
          G = Sc(r, Hm), G.stagger = 0, st && (G.easeReverse = st), $ && Sa(G, $), j = q[Q], G.duration = +zi(g, en(d), Q, j, q), G.delay = (+zi(v, en(d), Q, j, q) || 0) - d._delay, !b && J === 1 && G.delay && (d._delay = v = G.delay, d._start += v, G.delay = 0), V.to(j, G, L ? L(Q, j, q) : 0), V._ease = gt.none;
        V.duration() ? g = v = 0 : d.timeline = 0;
      } else if (U) {
        Ei(tl(V.vars.defaults, {
          ease: "none"
        })), V._ease = Su(U.ease || r.ease || "none");
        var it = 0, rt, At, ht;
        if (pe(U))
          U.forEach(function(Z) {
            return V.to(q, Z, ">");
          }), V.duration();
        else {
          G = {};
          for (Y in U)
            Y === "ease" || Y === "easeEach" || Q2(Y, U[Y], G, U.easeEach);
          for (Y in G)
            for (rt = G[Y].sort(function(Z, F) {
              return Z.t - F.t;
            }), it = 0, Q = 0; Q < rt.length; Q++)
              At = rt[Q], ht = {
                ease: At.e,
                duration: (At.t - (Q ? rt[Q - 1].t : 0)) / 100 * g
              }, ht[Y] = At.v, V.to(q, ht, it), it += ht.duration;
          V.duration() < g && V.to({}, {
            duration: g - V.duration()
          });
        }
      }
      g || d.duration(g = V.duration());
    } else
      d.timeline = 0;
    return D === !0 && !Xo && (Bn = en(d), Qt.killTweensOf(q), Bn = 0), Hl(X, en(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (S || !g && !U && d._start === Vt(X._time) && Re(S) && S2(en(d)) && X.data !== "nested") && (d._tTime = -Ut, d.render(Math.max(0, -v) || 0)), R && ym(en(d), R), d;
  }
  var c = a.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, y = this._tDur, g = this._dur, v = r < 0, S = r > y - Ut && !v ? y : r < Ut ? 0 : r, b, D, U, T, R, X, q, V;
    if (!g)
      T2(this, r, s, h);
    else if (S !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = S, V = this.timeline, this._repeat) {
        if (T = g + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(T * 100 + r, s, h);
        if (b = Vt(S % T), S === y ? (U = this._repeat, b = g) : (R = Vt(S / T), U = ~~R, U && U === R ? (b = g, U--) : b > g && (b = g)), X = this._yoyo && U & 1, X && (b = g - b), R = pa(this._tTime, T), b === d && !h && this._initted && U === R)
          return this._tTime = S, this;
        U !== R && this.vars.repeatRefresh && !X && !this._lock && b !== T && this._initted && (this._lock = h = 1, this.render(Vt(T * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (gm(this, v ? r : b, h, s, S))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== R))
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
      if (this._from && (this.ratio = q = 1 - q), this._tTime = S, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && S && !s && !R && (We(this, "onStart"), this._tTime !== S))
        return this;
      for (D = this._pt; D; )
        D.r(q, D.d), D = D._next;
      V && V.render(r < 0 ? r : V._dur * V._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && Do(this, r, s, h), We(this, "onUpdate")), this._repeat && U !== R && this.vars.onRepeat && !s && this.parent && We(this, "onRepeat"), (S === this._tDur || !S) && this._tTime === S && (v && !this._onUpdate && Do(this, r, !0, !0), (r || !g) && (S === this._tDur && this._ts > 0 || !S && this._ts < 0) && jn(this, 1), !s && !(v && !d) && (S || d || X) && (We(this, S === y ? "onComplete" : "onReverseComplete", !0), this._prom && !(S < y && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, y) {
    Ni || ke.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || ko(this, g), v = this._ease(g / this._dur), w2(this, r, s, h, d, v, g, y) ? this.resetTo(r, s, h, d, 1) : (Dc(this, 0), this.parent || mm(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Ti(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ye), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Bn && Bn.vars.overwrite !== !0)._first || Ti(this), this.parent && h !== this.timeline.totalDuration() && Ta(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, y = r ? hl(r) : d, g = this._ptLookup, v = this._pt, S, b, D, U, T, R, X;
    if ((!s || s === "all") && y2(d, y))
      return s === "all" && (this._pt = 0), Ti(this);
    for (S = this._op = this._op || [], s !== "all" && (ie(s) && (T = {}, Ue(s, function(q) {
      return T[q] = 1;
    }), s = T), s = V2(d, s)), X = d.length; X--; )
      if (~y.indexOf(d[X])) {
        b = g[X], s === "all" ? (S[X] = s, U = b, D = {}) : (D = S[X] = S[X] || {}, U = s);
        for (T in U)
          R = b && b[T], R && ((!("kill" in R.d) || R.d.kill(T) === !0) && Ac(this, R, "_pt"), delete b[T]), D !== "all" && (D[T] = 1);
      }
    return this._initted && !this._pt && v && Ti(this), this;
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
    return Qt.killTweensOf(r, s, h);
  }, a;
})(xi);
tl(te.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Ue("staggerTo,staggerFrom,staggerFromTo", function(_) {
  te[_] = function() {
    var a = new xe(), c = Co.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), a[_].apply(a, c);
  };
});
var Wo = function(a, c, f) {
  return a[c] = f;
}, Bm = function(a, c, f) {
  return a[c](f);
}, L2 = function(a, c, f, r) {
  return a[c](r.fp, f);
}, Z2 = function(a, c, f) {
  return a.setAttribute(c, f);
}, $o = function(a, c) {
  return Jt(a[c]) ? Bm : jo(a[c]) && a.setAttribute ? Z2 : Wo;
}, Ym = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e6) / 1e6, c);
}, K2 = function(a, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * a), c);
}, qm = function(a, c) {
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
}, Io = function(a, c) {
  for (var f = c._pt; f; )
    f.r(a, f.d), f = f._next;
}, J2 = function(a, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(a, c, f), s = h;
}, F2 = function(a) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === a && !c.op || c.op === a ? Ac(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, k2 = function(a, c, f, r) {
  r.mSet(a, c, r.m.call(r.tween, f, r.mt), r);
}, Gm = function(a) {
  for (var c = a._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  a._pt = s;
}, He = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, y, g, v) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || Ym, this.d = y || this, this.set = g || Wo, this.pr = v || 0, this._next = c, c && (c._prev = this);
  }
  var a = _.prototype;
  return a.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = k2, this.m = f, this.mt = s, this.tween = r;
  }, _;
})();
Ue(Zo + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return Lo[_] = 1;
});
Pe.TweenMax = Pe.TweenLite = te;
Pe.TimelineLite = Pe.TimelineMax = xe;
Qt = new xe({
  sortChildren: !1,
  defaults: Ai,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Ie.stringFilter = Nm;
var pu = [], vc = {}, W2 = [], L1 = 0, $2 = 0, bo = function(a) {
  return (vc[a] || W2).map(function(c) {
    return c();
  });
}, Ri = function() {
  var a = Date.now(), c = [];
  a - L1 > 2 && (bo("matchMediaInit"), pu.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, y, g;
    for (d in r)
      h = Ul.matchMedia(r[d]).matches, h && (y = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), y && c.push(f));
  }), bo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), L1 = a, bo("matchMedia"));
}, Xm = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && No(f), this.data = [], this._r = [], this.isReverted = !1, this.id = $2++, c && this.add(c);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    Jt(f) && (s = r, r = f, f = Jt);
    var h = this, d = function() {
      var g = jt, v = h.selector, S;
      return g && g !== h && g.data.push(h), s && (h.selector = No(s)), jt = h, S = r.apply(h, arguments), Jt(S) && h._r.push(S), jt = g, h.selector = v, h.isReverted = !1, S;
    };
    return h.last = d, f === Jt ? d(h, function(y) {
      return h.add(null, y);
    }) : f ? h[f] = d : d;
  }, a.ignore = function(f) {
    var r = jt;
    jt = null, f(this), jt = r;
  }, a.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof te && !(r.parent && r.parent.data === "nested") && f.push(r);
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
      }).sort(function(v, S) {
        return S.g - v.g || -1 / 0;
      }).forEach(function(v) {
        return v.t.revert(f);
      }), y = s.data.length; y--; )
        g = s.data[y], g instanceof xe ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof te) && g.revert && g.revert(f);
      s._r.forEach(function(v) {
        return v(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = pu.length; h--; )
        pu[h].id === this.id && pu.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Ri) : d.removeEventListener("change", Ri);
      }), this._mqs = null;
    }
  }, a.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), I2 = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, jt && jt.data.push(this);
  }
  var a = _.prototype;
  return a.add = function(f, r, s) {
    Yl(f) || (f = {
      matches: f
    });
    var h = new Xm(0, s || this.scope), d = h.conditions = {}, y, g, v;
    jt && !h.selector && (h.selector = jt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? v = 1 : (y = Ul.matchMedia(f[g]), y && (pu.indexOf(h) < 0 && pu.push(h), (d[g] = y.matches) && (v = 1), y.addListener ? y.addListener(Ri) : y.addEventListener("change", Ri), (h._mqs || (h._mqs = [])).push(y)));
    return v && r(h, function(S) {
      return h.add(null, S);
    }), this;
  }, a.revert = function(f) {
    this.kill(f || {});
  }, a.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, _;
})(), Ec = {
  registerPlugin: function() {
    for (var a = arguments.length, c = new Array(a), f = 0; f < a; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return Mm(r);
    });
  },
  timeline: function(a) {
    return new xe(a);
  },
  getTweensOf: function(a, c) {
    return Qt.getTweensOf(a, c);
  },
  getProperty: function(a, c, f, r) {
    ie(a) && (a = hl(a)[0]);
    var s = yu(a || {}).get, h = f ? _m : dm;
    return f === "native" && (f = ""), a && (c ? h((Fe[c] && Fe[c].get || s)(a, c, f, r)) : function(d, y, g) {
      return h((Fe[d] && Fe[d].get || s)(a, d, y, g));
    });
  },
  quickSetter: function(a, c, f) {
    if (a = hl(a), a.length > 1) {
      var r = a.map(function(v) {
        return Ye.quickSetter(v, c, f);
      }), s = r.length;
      return function(v) {
        for (var S = s; S--; )
          r[S](v);
      };
    }
    a = a[0] || {};
    var h = Fe[c], d = yu(a), y = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(v) {
      var S = new h();
      ma._pt = 0, S.init(a, f ? v + f : v, ma, 0, [a]), S.render(1, S), ma._pt && Io(1, ma);
    } : d.set(a, y);
    return h ? g : function(v) {
      return g(a, y, f ? v + f : v, d, 1);
    };
  },
  quickTo: function(a, c, f) {
    var r, s = Ye.to(a, tl((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(y, g, v) {
      return s.resetTo(c, y, g, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(a) {
    return Qt.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = Su(a.ease, Ai.ease)), X1(Ai, a || {});
  },
  config: function(a) {
    return X1(Ie, a || {});
  },
  registerEffect: function(a) {
    var c = a.name, f = a.effect, r = a.plugins, s = a.defaults, h = a.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !Fe[d] && !Pe[d] && Mi(c + " effect requires " + d + " plugin.");
    }), go[c] = function(d, y, g) {
      return f(hl(d), tl(y || {}, s), g);
    }, h && (xe.prototype[c] = function(d, y, g) {
      return this.add(go[c](d, Yl(y) ? y : (g = y) && {}, this), g);
    });
  },
  registerEase: function(a, c) {
    gt[a] = Su(c);
  },
  parseEase: function(a, c) {
    return arguments.length ? Su(a, c) : gt;
  },
  getById: function(a) {
    return Qt.getById(a);
  },
  exportRoot: function(a, c) {
    a === void 0 && (a = {});
    var f = new xe(a), r, s;
    for (f.smoothChildTiming = Re(a.smoothChildTiming), Qt.remove(f), f._dp = 0, f._time = f._tTime = Qt._time, r = Qt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof te && r.vars.onComplete === r._targets[0])) && Hl(f, r, r._start - r._delay), r = s;
    return Hl(Qt, f, 0), f;
  },
  context: function(a, c) {
    return a ? new Xm(a, c) : jt;
  },
  matchMedia: function(a) {
    return new I2(a);
  },
  matchMediaRefresh: function() {
    return pu.forEach(function(a) {
      var c = a.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && a.revert();
    }) || Ri();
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
    wrap: C2,
    wrapYoyo: N2,
    distribute: Tm,
    random: Em,
    snap: bm,
    normalize: D2,
    getUnit: Se,
    clamp: O2,
    splitColor: Dm,
    toArray: hl,
    selector: No,
    mapRange: zm,
    pipe: A2,
    unitize: M2,
    interpolate: x2,
    shuffle: pm
  },
  install: cm,
  effects: go,
  ticker: ke,
  updateRoot: xe.updateRoot,
  plugins: Fe,
  globalTimeline: Qt,
  core: {
    PropTween: He,
    globals: rm,
    Tween: te,
    Timeline: xe,
    Animation: xi,
    getCache: yu,
    _removeLinkedListItem: Ac,
    reverting: function() {
      return ye;
    },
    context: function(a) {
      return a && jt && (jt.data.push(a), a._ctx = jt), jt;
    },
    suppressOverwrites: function(a) {
      return Xo = a;
    }
  }
};
Ue("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return Ec[_] = te[_];
});
ke.add(xe.updateRoot);
ma = Ec.to({}, {
  duration: 0
});
var P2 = function(a, c) {
  for (var f = a._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, tS = function(a, c) {
  var f = a._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = a._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = P2(h, r)), h && h.modifier && h.modifier(c[r], a, f[s], r));
}, Eo = function(a, c) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var y, g;
        if (ie(s) && (y = {}, Ue(s, function(v) {
          return y[v] = 1;
        }), s = y), c) {
          y = {};
          for (g in s)
            y[g] = c(s[g]);
          s = y;
        }
        tS(d, s);
      };
    }
  };
}, Ye = Ec.registerPlugin({
  name: "attr",
  init: function(a, c, f, r, s) {
    var h, d, y;
    this.tween = f;
    for (h in c)
      y = a.getAttribute(h) || "", d = this.add(a, "setAttribute", (y || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = y, this._props.push(h);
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
}, Eo("roundProps", xo), Eo("modifiers"), Eo("snap", bm)) || Ec;
te.version = xe.version = Ye.version = "3.15.1";
fm = 1;
wo() && ba();
gt.Power0;
gt.Power1;
gt.Power2;
gt.Power3;
gt.Power4;
gt.Linear;
gt.Quad;
gt.Cubic;
gt.Quart;
gt.Quint;
gt.Strong;
gt.Elastic;
gt.Back;
gt.SteppedEase;
gt.Bounce;
gt.Sine;
gt.Expo;
gt.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Z1, Yn, ya, Po, vu, K1, t0, eS = function() {
  return typeof window < "u";
}, un = {}, mu = 180 / Math.PI, ga = Math.PI / 180, da = Math.atan2, J1 = 1e8, e0 = /([A-Z])/g, lS = /(left|right|width|margin|padding|x)/i, nS = /[\s,\(]\S/, Bl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Uo = function(a, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, uS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u, c);
}, aS = function(a, c) {
  return c.set(c.t, c.p, a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, iS = function(a, c) {
  return c.set(c.t, c.p, a === 1 ? c.e : a ? Math.round((c.s + c.c * a) * 1e4) / 1e4 + c.u : c.b, c);
}, fS = function(a, c) {
  var f = c.s + c.c * a;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, jm = function(a, c) {
  return c.set(c.t, c.p, a ? c.e : c.b, c);
}, wm = function(a, c) {
  return c.set(c.t, c.p, a !== 1 ? c.b : c.e, c);
}, cS = function(a, c, f) {
  return a.style[c] = f;
}, rS = function(a, c, f) {
  return a.style.setProperty(c, f);
}, sS = function(a, c, f) {
  return a._gsap[c] = f;
}, oS = function(a, c, f) {
  return a._gsap.scaleX = a._gsap.scaleY = f;
}, hS = function(a, c, f, r, s) {
  var h = a._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, dS = function(a, c, f, r, s) {
  var h = a._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Lt = "transform", Be = Lt + "Origin", _S = function _(a, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (a in un && s) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = Bl[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(d) {
        return f.tfm[d] = ln(r, d);
      }) : this.tfm[a] = h.x ? h[a] : ln(r, a), a === Be && (this.tfm.zOrigin = h.zOrigin);
    else
      return Bl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf(Lt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Be, c, "")), a = Lt;
  }
  (s || c) && this.props.push(a, c, s[a]);
}, Vm = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, mS = function() {
  var a = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < a.length; s += 3)
    a[s + 1] ? a[s + 1] === 2 ? c[a[s]](a[s + 2]) : c[a[s]] = a[s + 2] : a[s + 2] ? f[a[s]] = a[s + 2] : f.removeProperty(a[s].substr(0, 2) === "--" ? a[s] : a[s].replace(e0, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = t0(), (!s || !s.isStart) && !f[Lt] && (Vm(f), r.zOrigin && f[Be] && (f[Be] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, Qm = function(a, c) {
  var f = {
    target: a,
    props: [],
    revert: mS,
    save: _S
  };
  return a._gsap || Ye.core.getCache(a), c && a.style && a.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, Lm, Ho = function(a, c) {
  var f = Yn.createElementNS ? Yn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : Yn.createElement(a);
  return f && f.style ? f : Yn.createElement(a);
}, $e = function _(a, c, f) {
  var r = getComputedStyle(a);
  return r[c] || r.getPropertyValue(c.replace(e0, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(a, Ea(c) || c, 1) || "";
}, F1 = "O,Moz,ms,Ms,Webkit".split(","), Ea = function(a, c, f) {
  var r = c || vu, s = r.style, h = 5;
  if (a in s && !f)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); h-- && !(F1[h] + a in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? F1[h] : "") + a;
}, Bo = function() {
  eS() && window.document && (Z1 = window, Yn = Z1.document, ya = Yn.documentElement, vu = Ho("div") || {
    style: {}
  }, Ho("div"), Lt = Ea(Lt), Be = Lt + "Origin", vu.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Lm = !!Ea("perspective"), t0 = Ye.core.reverting, Po = 1);
}, k1 = function(a) {
  var c = a.ownerSVGElement, f = Ho("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = a.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), ya.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), ya.removeChild(f), s;
}, W1 = function(a, c) {
  for (var f = c.length; f--; )
    if (a.hasAttribute(c[f]))
      return a.getAttribute(c[f]);
}, Zm = function(a) {
  var c, f;
  try {
    c = a.getBBox();
  } catch {
    c = k1(a), f = 1;
  }
  return c && (c.width || c.height) || f || (c = k1(a)), c && !c.width && !c.x && !c.y ? {
    x: +W1(a, ["x", "cx", "x1"]) || 0,
    y: +W1(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, Km = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && Zm(a));
}, wn = function(a, c) {
  if (c) {
    var f = a.style, r;
    c in un && c !== Be && (c = Lt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(e0, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, qn = function(a, c, f, r, s, h) {
  var d = new He(a._pt, c, f, 0, 1, h ? wm : jm);
  return a._pt = d, d.b = r, d.e = s, a._props.push(f), d;
}, $1 = {
  deg: 1,
  rad: 1,
  turn: 1
}, vS = {
  grid: 1,
  flex: 1
}, Vn = function _(a, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = vu.style, y = lS.test(c), g = a.tagName.toLowerCase() === "svg", v = (g ? "client" : "offset") + (y ? "Width" : "Height"), S = 100, b = r === "px", D = r === "%", U, T, R, X;
  if (r === h || !s || $1[r] || $1[h])
    return s;
  if (h !== "px" && !b && (s = _(a, c, f, "px")), X = a.getCTM && Km(a), (D || h === "%") && (un[c] || ~c.indexOf("adius")))
    return U = X ? a.getBBox()[y ? "width" : "height"] : a[v], kt(D ? s / U * S : s / 100 * U);
  if (d[y ? "width" : "height"] = S + (b ? h : r), T = r !== "rem" && ~c.indexOf("adius") || r === "em" && a.appendChild && !g ? a : a.parentNode, X && (T = (a.ownerSVGElement || {}).parentNode), (!T || T === Yn || !T.appendChild) && (T = Yn.body), R = T._gsap, R && D && R.width && y && R.time === ke.time && !R.uncache)
    return kt(s / R.width * S);
  if (D && (c === "height" || c === "width")) {
    var q = a.style[c];
    a.style[c] = S + r, U = a[v], q ? a.style[c] = q : wn(a, c);
  } else
    (D || h === "%") && !vS[$e(T, "display")] && (d.position = $e(a, "position")), T === a && (d.position = "static"), T.appendChild(vu), U = vu[v], T.removeChild(vu), d.position = "absolute";
  return y && D && (R = yu(T), R.time = ke.time, R.width = T[v]), kt(b ? U * s / S : U && s ? S / U * s : 0);
}, ln = function(a, c, f, r) {
  var s;
  return Po || Bo(), c in Bl && c !== "transform" && (c = Bl[c], ~c.indexOf(",") && (c = c.split(",")[0])), un[c] && c !== "transform" ? (s = Hi(a, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : zc($e(a, Be)) + " " + s.zOrigin + "px") : (s = a.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Oc[c] && Oc[c](a, c, f) || $e(a, c) || om(a, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? Vn(a, c, s, f) + f : s;
}, yS = function(a, c, f, r) {
  if (!f || f === "none") {
    var s = Ea(c, a, 1), h = s && $e(a, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = $e(a, "borderTopColor"));
  }
  var d = new He(this._pt, a.style, c, 0, 1, qm), y = 0, g = 0, v, S, b, D, U, T, R, X, q, V, Q, G;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = $e(a, r.substring(4, r.indexOf(")")))), r === "auto" && (T = a.style[c], a.style[c] = r, r = $e(a, c) || r, T ? a.style[c] = T : wn(a, c)), v = [f, r], Nm(v), f = v[0], r = v[1], b = f.match(_a) || [], G = r.match(_a) || [], G.length) {
    for (; S = _a.exec(r); )
      R = S[0], q = r.substring(y, S.index), U ? U = (U + 1) % 5 : (q.substr(-5) === "rgba(" || q.substr(-5) === "hsla(") && (U = 1), R !== (T = b[g++] || "") && (D = parseFloat(T) || 0, Q = T.substr((D + "").length), R.charAt(1) === "=" && (R = va(D, R) + Q), X = parseFloat(R), V = R.substr((X + "").length), y = _a.lastIndex - V.length, V || (V = V || Ie.units[c] || Q, y === r.length && (r += V, d.e += V)), Q !== V && (D = Vn(a, c, T, V) || 0), d._pt = {
        _next: d._pt,
        p: q || g === 1 ? q : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: X - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = y < r.length ? r.substring(y, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? wm : jm;
  return im.test(r) && (d.e = 0), this._pt = d, d;
}, I1 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, gS = function(a) {
  var c = a.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (a = f, f = r, r = a), c[0] = I1[f] || f, c[1] = I1[r] || r, c.join(" ");
}, SS = function(a, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, y, g;
    if (s === "all" || s === !0)
      r.cssText = "", y = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], un[d] && (y = 1, d = d === "transformOrigin" ? Be : Lt), wn(f, d);
    y && (wn(f, Lt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", Hi(f, 1), h.uncache = 1, Vm(r)));
  }
}, Oc = {
  clearProps: function(a, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = a._pt = new He(a._pt, c, f, 0, 0, SS);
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
}, Ui = [1, 0, 0, 1, 0, 0], Jm = {}, Fm = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, P1 = function(a) {
  var c = $e(a, Lt);
  return Fm(c) ? Ui : c.substr(7).match(am).map(kt);
}, l0 = function(a, c) {
  var f = a._gsap || yu(a), r = a.style, s = P1(a), h, d, y, g;
  return f.svg && a.getAttribute("transform") ? (y = a.transform.baseVal.consolidate().matrix, s = [y.a, y.b, y.c, y.d, y.e, y.f], s.join(",") === "1,0,0,1,0,0" ? Ui : s) : (s === Ui && !a.offsetParent && a !== ya && !f.svg && (y = r.display, r.display = "block", h = a.parentNode, (!h || !a.offsetParent && !a.getBoundingClientRect().width) && (g = 1, d = a.nextElementSibling, ya.appendChild(a)), s = P1(a), y ? r.display = y : wn(a, "display"), g && (d ? h.insertBefore(a, d) : h ? h.appendChild(a) : ya.removeChild(a))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Yo = function(a, c, f, r, s, h) {
  var d = a._gsap, y = s || l0(a, !0), g = d.xOrigin || 0, v = d.yOrigin || 0, S = d.xOffset || 0, b = d.yOffset || 0, D = y[0], U = y[1], T = y[2], R = y[3], X = y[4], q = y[5], V = c.split(" "), Q = parseFloat(V[0]) || 0, G = parseFloat(V[1]) || 0, J, Y, j, L;
  f ? y !== Ui && (Y = D * R - U * T) && (j = Q * (R / Y) + G * (-T / Y) + (T * q - R * X) / Y, L = Q * (-U / Y) + G * (D / Y) - (D * q - U * X) / Y, Q = j, G = L) : (J = Zm(a), Q = J.x + (~V[0].indexOf("%") ? Q / 100 * J.width : Q), G = J.y + (~(V[1] || V[0]).indexOf("%") ? G / 100 * J.height : G)), r || r !== !1 && d.smooth ? (X = Q - g, q = G - v, d.xOffset = S + (X * D + q * T) - X, d.yOffset = b + (X * U + q * R) - q) : d.xOffset = d.yOffset = 0, d.xOrigin = Q, d.yOrigin = G, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, a.style[Be] = "0px 0px", h && (qn(h, d, "xOrigin", g, Q), qn(h, d, "yOrigin", v, G), qn(h, d, "xOffset", S, d.xOffset), qn(h, d, "yOffset", b, d.yOffset)), a.setAttribute("data-svg-origin", Q + " " + G);
}, Hi = function(a, c) {
  var f = a._gsap || new Rm(a);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = a.style, s = f.scaleX < 0, h = "px", d = "deg", y = getComputedStyle(a), g = $e(a, Be) || "0", v, S, b, D, U, T, R, X, q, V, Q, G, J, Y, j, L, $, st, it, rt, At, ht, Z, F, I, St, mt, fe, ce, Sl, O, w;
  return v = S = b = T = R = X = q = V = Q = 0, D = U = 1, f.svg = !!(a.getCTM && Km(a)), y.translate && ((y.translate !== "none" || y.scale !== "none" || y.rotate !== "none") && (r[Lt] = (y.translate !== "none" ? "translate3d(" + (y.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (y.rotate !== "none" ? "rotate(" + y.rotate + ") " : "") + (y.scale !== "none" ? "scale(" + y.scale.split(" ").join(",") + ") " : "") + (y[Lt] !== "none" ? y[Lt] : "")), r.scale = r.rotate = r.translate = "none"), Y = l0(a, f.svg), f.svg && (f.uncache ? (I = a.getBBox(), g = f.xOrigin - I.x + "px " + (f.yOrigin - I.y) + "px", F = "") : F = !c && a.getAttribute("data-svg-origin"), Yo(a, F || g, !!F || f.originIsAbsolute, f.smooth !== !1, Y)), G = f.xOrigin || 0, J = f.yOrigin || 0, Y !== Ui && (st = Y[0], it = Y[1], rt = Y[2], At = Y[3], v = ht = Y[4], S = Z = Y[5], Y.length === 6 ? (D = Math.sqrt(st * st + it * it), U = Math.sqrt(At * At + rt * rt), T = st || it ? da(it, st) * mu : 0, q = rt || At ? da(rt, At) * mu + T : 0, q && (U *= Math.abs(Math.cos(q * ga))), f.svg && (v -= G - (G * st + J * rt), S -= J - (G * it + J * At))) : (w = Y[6], Sl = Y[7], mt = Y[8], fe = Y[9], ce = Y[10], O = Y[11], v = Y[12], S = Y[13], b = Y[14], j = da(w, ce), R = j * mu, j && (L = Math.cos(-j), $ = Math.sin(-j), F = ht * L + mt * $, I = Z * L + fe * $, St = w * L + ce * $, mt = ht * -$ + mt * L, fe = Z * -$ + fe * L, ce = w * -$ + ce * L, O = Sl * -$ + O * L, ht = F, Z = I, w = St), j = da(-rt, ce), X = j * mu, j && (L = Math.cos(-j), $ = Math.sin(-j), F = st * L - mt * $, I = it * L - fe * $, St = rt * L - ce * $, O = At * $ + O * L, st = F, it = I, rt = St), j = da(it, st), T = j * mu, j && (L = Math.cos(j), $ = Math.sin(j), F = st * L + it * $, I = ht * L + Z * $, it = it * L - st * $, Z = Z * L - ht * $, st = F, ht = I), R && Math.abs(R) + Math.abs(T) > 359.9 && (R = T = 0, X = 180 - X), D = kt(Math.sqrt(st * st + it * it + rt * rt)), U = kt(Math.sqrt(Z * Z + w * w)), j = da(ht, Z), q = Math.abs(j) > 2e-4 ? j * mu : 0, Q = O ? 1 / (O < 0 ? -O : O) : 0), f.svg && (F = a.getAttribute("transform"), f.forceCSS = a.setAttribute("transform", "") || !Fm($e(a, Lt)), F && a.setAttribute("transform", F))), Math.abs(q) > 90 && Math.abs(q) < 270 && (s ? (D *= -1, q += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (U *= -1, q += q <= 0 ? 180 : -180)), c = c || f.uncache, f.x = v - ((f.xPercent = v && (!c && f.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetWidth * f.xPercent / 100 : 0) + h, f.y = S - ((f.yPercent = S && (!c && f.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-S) ? -50 : 0))) ? a.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = kt(D), f.scaleY = kt(U), f.rotation = kt(T) + d, f.rotationX = kt(R) + d, f.rotationY = kt(X) + d, f.skewX = q + d, f.skewY = V + d, f.transformPerspective = Q + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[Be] = zc(g)), f.xOffset = f.yOffset = 0, f.force3D = Ie.force3D, f.renderTransform = f.svg ? TS : Lm ? km : pS, f.uncache = 0, f;
}, zc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Oo = function(a, c, f) {
  var r = Se(c);
  return kt(parseFloat(c) + parseFloat(Vn(a, "x", f + "px", r))) + r;
}, pS = function(a, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, km(a, c);
}, du = "0deg", pi = "0px", _u = ") ", km = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.z, g = f.rotation, v = f.rotationY, S = f.rotationX, b = f.skewX, D = f.skewY, U = f.scaleX, T = f.scaleY, R = f.transformPerspective, X = f.force3D, q = f.target, V = f.zOrigin, Q = "", G = X === "auto" && a && a !== 1 || X === !0;
  if (V && (S !== du || v !== du)) {
    var J = parseFloat(v) * ga, Y = Math.sin(J), j = Math.cos(J), L;
    J = parseFloat(S) * ga, L = Math.cos(J), h = Oo(q, h, Y * L * -V), d = Oo(q, d, -Math.sin(J) * -V), y = Oo(q, y, j * L * -V + V);
  }
  R !== pi && (Q += "perspective(" + R + _u), (r || s) && (Q += "translate(" + r + "%, " + s + "%) "), (G || h !== pi || d !== pi || y !== pi) && (Q += y !== pi || G ? "translate3d(" + h + ", " + d + ", " + y + ") " : "translate(" + h + ", " + d + _u), g !== du && (Q += "rotate(" + g + _u), v !== du && (Q += "rotateY(" + v + _u), S !== du && (Q += "rotateX(" + S + _u), (b !== du || D !== du) && (Q += "skew(" + b + ", " + D + _u), (U !== 1 || T !== 1) && (Q += "scale(" + U + ", " + T + _u), q.style[Lt] = Q || "translate(0, 0)";
}, TS = function(a, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.rotation, g = f.skewX, v = f.skewY, S = f.scaleX, b = f.scaleY, D = f.target, U = f.xOrigin, T = f.yOrigin, R = f.xOffset, X = f.yOffset, q = f.forceCSS, V = parseFloat(h), Q = parseFloat(d), G, J, Y, j, L;
  y = parseFloat(y), g = parseFloat(g), v = parseFloat(v), v && (v = parseFloat(v), g += v, y += v), y || g ? (y *= ga, g *= ga, G = Math.cos(y) * S, J = Math.sin(y) * S, Y = Math.sin(y - g) * -b, j = Math.cos(y - g) * b, g && (v *= ga, L = Math.tan(g - v), L = Math.sqrt(1 + L * L), Y *= L, j *= L, v && (L = Math.tan(v), L = Math.sqrt(1 + L * L), G *= L, J *= L)), G = kt(G), J = kt(J), Y = kt(Y), j = kt(j)) : (G = S, j = b, J = Y = 0), (V && !~(h + "").indexOf("px") || Q && !~(d + "").indexOf("px")) && (V = Vn(D, "x", h, "px"), Q = Vn(D, "y", d, "px")), (U || T || R || X) && (V = kt(V + U - (U * G + T * Y) + R), Q = kt(Q + T - (U * J + T * j) + X)), (r || s) && (L = D.getBBox(), V = kt(V + r / 100 * L.width), Q = kt(Q + s / 100 * L.height)), L = "matrix(" + G + "," + J + "," + Y + "," + j + "," + V + "," + Q + ")", D.setAttribute("transform", L), q && (D.style[Lt] = L);
}, bS = function(a, c, f, r, s) {
  var h = 360, d = ie(s), y = parseFloat(s) * (d && ~s.indexOf("rad") ? mu : 1), g = y - r, v = r + g + "deg", S, b;
  return d && (S = s.split("_")[1], S === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), S === "cw" && g < 0 ? g = (g + h * J1) % h - ~~(g / h) * h : S === "ccw" && g > 0 && (g = (g - h * J1) % h - ~~(g / h) * h)), a._pt = b = new He(a._pt, c, f, r, g, uS), b.e = v, b.u = "deg", a._props.push(f), b;
}, tm = function(a, c) {
  for (var f in c)
    a[f] = c[f];
  return a;
}, ES = function(a, c, f) {
  var r = tm({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, y, g, v, S, b, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Lt] = c, d = Hi(f, 1), wn(f, Lt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[Lt], h[Lt] = c, d = Hi(f, 1), h[Lt] = g);
  for (y in un)
    g = r[y], v = d[y], g !== v && s.indexOf(y) < 0 && (D = Se(g), U = Se(v), S = D !== U ? Vn(f, y, g, U) : parseFloat(g), b = parseFloat(v), a._pt = new He(a._pt, d, y, S, b - S, Uo), a._pt.u = U || 0, a._props.push(y));
  tm(d, r);
};
Ue("padding,margin,Width,Radius", function(_, a) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (a < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return a < 2 ? _ + d : "border" + d + _;
  });
  Oc[a > 1 ? "border" + _ : _] = function(d, y, g, v, S) {
    var b, D;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return ln(d, U, g);
      }), D = b.join(" "), D.split(b[0]).length === 5 ? b[0] : D;
    b = (v + "").split(" "), D = {}, h.forEach(function(U, T) {
      return D[U] = b[T] = b[T] || b[(T - 1) / 2 | 0];
    }), d.init(y, D, S);
  };
});
var Wm = {
  name: "css",
  register: Bo,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, c, f, r, s) {
    var h = this._props, d = a.style, y = f.vars.startAt, g, v, S, b, D, U, T, R, X, q, V, Q, G, J, Y, j, L;
    Po || Bo(), this.styles = this.styles || Qm(a), j = this.styles.props, this.tween = f;
    for (T in c)
      if (T !== "autoRound" && (v = c[T], !(Fe[T] && Um(T, c, f, r, a, s)))) {
        if (D = typeof v, U = Oc[T], D === "function" && (v = v.call(f, r, a, s), D = typeof v), D === "string" && ~v.indexOf("random(") && (v = Ci(v)), U)
          U(this, a, T, v, f) && (Y = 1);
        else if (T.substr(0, 2) === "--")
          g = (getComputedStyle(a).getPropertyValue(T) + "").trim(), v += "", Xn.lastIndex = 0, Xn.test(g) || (R = Se(g), X = Se(v), X ? R !== X && (g = Vn(a, T, g, X) + X) : R && (v += R)), this.add(d, "setProperty", g, v, r, s, 0, 0, T), h.push(T), j.push(T, 0, d[T]);
        else if (D !== "undefined") {
          if (y && T in y ? (g = typeof y[T] == "function" ? y[T].call(f, r, a, s) : y[T], ie(g) && ~g.indexOf("random(") && (g = Ci(g)), Se(g + "") || g === "auto" || (g += Ie.units[T] || Se(ln(a, T)) || ""), (g + "").charAt(1) === "=" && (g = ln(a, T))) : g = ln(a, T), b = parseFloat(g), q = D === "string" && v.charAt(1) === "=" && v.substr(0, 2), q && (v = v.substr(2)), S = parseFloat(v), T in Bl && (T === "autoAlpha" && (b === 1 && ln(a, "visibility") === "hidden" && S && (b = 0), j.push("visibility", 0, d.visibility), qn(this, d, "visibility", b ? "inherit" : "hidden", S ? "inherit" : "hidden", !S)), T !== "scale" && T !== "transform" && (T = Bl[T], ~T.indexOf(",") && (T = T.split(",")[0]))), V = T in un, V) {
            if (this.styles.save(T), L = v, D === "string" && v.substring(0, 6) === "var(--") {
              if (v = $e(a, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var $ = a.style.perspective;
                a.style.perspective = v, v = $e(a, "perspective"), $ ? a.style.perspective = $ : wn(a, "perspective");
              }
              S = parseFloat(v);
            }
            if (Q || (G = a._gsap, G.renderTransform && !c.parseTransform || Hi(a, c.parseTransform), J = c.smoothOrigin !== !1 && G.smooth, Q = this._pt = new He(this._pt, d, Lt, 0, 1, G.renderTransform, G, 0, -1), Q.dep = 1), T === "scale")
              this._pt = new He(this._pt, G, "scaleY", G.scaleY, (q ? va(G.scaleY, q + S) : S) - G.scaleY || 0, Uo), this._pt.u = 0, h.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              j.push(Be, 0, d[Be]), v = gS(v), G.svg ? Yo(a, v, 0, J, 0, this) : (X = parseFloat(v.split(" ")[2]) || 0, X !== G.zOrigin && qn(this, G, "zOrigin", G.zOrigin, X), qn(this, d, T, zc(g), zc(v)));
              continue;
            } else if (T === "svgOrigin") {
              Yo(a, v, 1, J, 0, this);
              continue;
            } else if (T in Jm) {
              bS(this, G, T, b, q ? va(b, q + v) : v);
              continue;
            } else if (T === "smoothOrigin") {
              qn(this, G, "smooth", G.smooth, v);
              continue;
            } else if (T === "force3D") {
              G[T] = v;
              continue;
            } else if (T === "transform") {
              ES(this, v, a);
              continue;
            }
          } else T in d || (T = Ea(T) || T);
          if (V || (S || S === 0) && (b || b === 0) && !nS.test(v) && T in d)
            R = (g + "").substr((b + "").length), S || (S = 0), X = Se(v) || (T in Ie.units ? Ie.units[T] : R), R !== X && (b = Vn(a, T, g, X)), this._pt = new He(this._pt, V ? G : d, T, b, (q ? va(b, q + S) : S) - b, !V && (X === "px" || T === "zIndex") && c.autoRound !== !1 ? fS : Uo), this._pt.u = X || 0, V && L !== v ? (this._pt.b = g, this._pt.e = L, this._pt.r = iS) : R !== X && X !== "%" && (this._pt.b = g, this._pt.r = aS);
          else if (T in d)
            yS.call(this, a, T, g, q ? q + v : v);
          else if (T in a)
            this.add(a, T, g || a[T], q ? q + v : v, r, s);
          else if (T !== "parseTransform") {
            Qo(T, v);
            continue;
          }
          V || (T in d ? j.push(T, 0, d[T]) : typeof a[T] == "function" ? j.push(T, 2, a[T]()) : j.push(T, 1, g || a[T])), h.push(T);
        }
      }
    Y && Gm(this);
  },
  render: function(a, c) {
    if (c.tween._time || !t0())
      for (var f = c._pt; f; )
        f.r(a, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: ln,
  aliases: Bl,
  getSetter: function(a, c, f) {
    var r = Bl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in un && c !== Be && (a._gsap.x || ln(a, "x")) ? f && K1 === f ? c === "scale" ? oS : sS : (K1 = f || {}) && (c === "scale" ? hS : dS) : a.style && !jo(a.style[c]) ? cS : ~c.indexOf("-") ? rS : $o(a, c);
  },
  core: {
    _removeProperty: wn,
    _getMatrix: l0
  }
};
Ye.utils.checkPrefix = Ea;
Ye.core.getStyleSaver = Qm;
(function(_, a, c, f) {
  var r = Ue(_ + "," + a + "," + c, function(s) {
    un[s] = 1;
  });
  Ue(a, function(s) {
    Ie.units[s] = "deg", Jm[s] = 1;
  }), Bl[r[13]] = _ + "," + a, Ue(f, function(s) {
    var h = s.split(":");
    Bl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Ue("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  Ie.units[_] = "px";
});
Ye.registerPlugin(Wm);
var tn = Ye.registerPlugin(Wm) || Ye;
tn.core.Tween;
const OS = ({
  size: _ = 64,
  color: a = "#1D70B8",
  className: c,
  style: f
}) => /* @__PURE__ */ Dt.jsx(
  "svg",
  {
    width: _,
    height: _,
    viewBox: "0 0 64 60",
    fill: a,
    xmlns: "http://www.w3.org/2000/svg",
    className: c,
    style: { display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...f },
    "aria-hidden": "true",
    children: /* @__PURE__ */ Dt.jsxs("g", { className: "govuk-logo-crown", children: [
      /* @__PURE__ */ Dt.jsx("circle", { cx: "20", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "10.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "3.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "31.7", cy: "30.6", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "43.3", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "53.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("circle", { cx: "59.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ Dt.jsx("path", { d: "M33.1,9.8c.2-.1.3-.3.5-.5l4.6,2.4v-6.8l-4.6,1.5c-.1-.2-.3-.3-.5-.5l1.9-5.9h-6.7l1.9,5.9c-.2.1-.3.3-.5.5l-4.6-1.5v6.8l4.6-2.4c.1.2.3.3.5.5l-2.6,8c-.9,2.8,1.2,5.7,4.1,5.7h0c3,0,5.1-2.9,4.1-5.7l-2.6-8ZM37,37.9s-3.4,3.8-4.1,6.1c2.2,0,4.2-.5,6.4-2.8l-.7,8.5c-2-2.8-4.4-4.1-5.7-3.8.1,3.1.5,6.7,5.8,7.2,3.7.3,6.7-1.5,7-3.8.4-2.6-2-4.3-3.7-1.6-1.4-4.5,2.4-6.1,4.9-3.2-1.9-4.5-1.8-7.7,2.4-10.9,3,4,2.6,7.3-1.2,11.1,2.4-1.3,6.2,0,4,4.6-1.2-2.8-3.7-2.2-4.2.2-.3,1.7.7,3.7,3,4.2,1.9.3,4.7-.9,7-5.9-1.3,0-2.4.7-3.9,1.7l2.4-8c.6,2.3,1.4,3.7,2.2,4.5.6-1.6.5-2.8,0-5.3l5,1.8c-2.6,3.6-5.2,8.7-7.3,17.5-7.4-1.1-15.7-1.7-24.5-1.7h0c-8.8,0-17.1.6-24.5,1.7-2.1-8.9-4.7-13.9-7.3-17.5l5-1.8c-.5,2.5-.6,3.7,0,5.3.8-.8,1.6-2.3,2.2-4.5l2.4,8c-1.5-1-2.6-1.7-3.9-1.7,2.3,5,5.2,6.2,7,5.9,2.3-.4,3.3-2.4,3-4.2-.5-2.4-3-3.1-4.2-.2-2.2-4.6,1.6-6,4-4.6-3.7-3.7-4.2-7.1-1.2-11.1,4.2,3.2,4.3,6.4,2.4,10.9,2.5-2.8,6.3-1.3,4.9,3.2-1.8-2.7-4.1-1-3.7,1.6.3,2.3,3.3,4.1,7,3.8,5.4-.5,5.7-4.2,5.8-7.2-1.3-.2-3.7,1-5.7,3.8l-.7-8.5c2.2,2.3,4.2,2.7,6.4,2.8-.7-2.3-4.1-6.1-4.1-6.1h10.6,0Z" })
    ] })
  }
);
function zS() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const AS = ({
  width: _ = "100%",
  height: a = "100%",
  headline: c = "Government Standard",
  tagline: f = "Architectural specification and open-source standards powering this site.",
  badgeText: r = "OPEN SPECIFICATION",
  statusText: s = "WCAG 2.2 AA Verified • Open Source",
  ctaLabel: h = "View Repository",
  href: d = "https://github.com/goldlabelapps/government-standard",
  target: y = "_blank",
  autoPlay: g = !0,
  loop: v = !0,
  speed: S = 1,
  onComplete: b,
  className: D,
  style: U
}) => {
  const T = Pl.useRef(null), R = Pl.useRef(null), X = Pl.useRef(null), q = Pl.useRef(null), V = Pl.useRef(null), Q = Pl.useRef(null), G = Pl.useRef(null);
  Pl.useEffect(() => {
    const Y = T.current, j = R.current, L = X.current, $ = q.current, st = V.current, it = Q.current;
    if (!Y || !j || !L || !$ || !st)
      return;
    if (zS()) {
      tn.set([j, L, $, st], { opacity: 1, scale: 1, y: 0 }), it && tn.set(it, { opacity: 0 }), b == null || b();
      return;
    }
    const rt = tn.timeline({
      paused: !g,
      repeat: v ? -1 : 0,
      repeatDelay: 4.5,
      onComplete: () => {
        b == null || b();
      }
    });
    return rt.timeScale(S), tn.set(j, { opacity: 0, scale: 0.72, y: -12 }), tn.set(L, { opacity: 0, y: -8 }), tn.set($, { opacity: 0, y: 14 }), tn.set(st, { opacity: 0, scale: 0.95 }), it && tn.set(it, { left: "-15%", opacity: 0 }), rt.to(j, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.85,
      ease: "back.out(1.4)"
    }).to(
      L,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out"
      },
      "-=0.45"
    ).to(
      $,
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: "power2.out"
      },
      "-=0.35"
    ).to(
      st,
      {
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: "back.out(1.2)"
      },
      "-=0.25"
    ), it && rt.to(
      it,
      {
        left: "115%",
        opacity: 0.65,
        duration: 1.4,
        ease: "power1.inOut"
      },
      "+=0.2"
    ).to(
      it,
      {
        opacity: 0,
        duration: 0.2
      },
      "-=0.2"
    ), rt.to(
      j,
      {
        scale: 1.04,
        duration: 0.4,
        yoyo: !0,
        repeat: 1,
        ease: "sine.inOut"
      },
      "+=0.8"
    ), G.current = rt, () => {
      rt.kill(), G.current = null;
    };
  }, [g, v, S, b]);
  const J = {
    position: "relative",
    width: typeof _ == "number" ? `${_}px` : _,
    height: typeof a == "number" ? `${a}px` : a,
    minHeight: "220px",
    backgroundColor: "#FFFFFF",
    color: "#0B0C0C",
    fontFamily: '"GDS Transport", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflow: "hidden",
    boxSizing: "border-box",
    border: "none",
    boxShadow: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1.5rem 2rem",
    gap: "1.5rem",
    ...U
  };
  return /* @__PURE__ */ Dt.jsxs(
    "div",
    {
      ref: T,
      className: `flash-govmint ${D || ""}`,
      style: J,
      "data-movieclip": "govmint",
      children: [
        /* @__PURE__ */ Dt.jsx(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              backgroundImage: "linear-gradient(90deg, rgba(11, 12, 12, 0.03) 1px, transparent 1px), linear-gradient(rgba(11, 12, 12, 0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px, 24px 24px",
              zIndex: 1
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ Dt.jsx(
          "div",
          {
            ref: Q,
            style: {
              position: "absolute",
              top: 0,
              bottom: 0,
              width: "60px",
              background: "linear-gradient(90deg, transparent 0%, rgba(29, 112, 184, 0.12) 50%, transparent 100%)",
              pointerEvents: "none",
              zIndex: 2
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ Dt.jsxs(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "1.5rem",
              zIndex: 3,
              minWidth: 0
            },
            children: [
              /* @__PURE__ */ Dt.jsx("div", { ref: R, style: { flexShrink: 0 }, children: /* @__PURE__ */ Dt.jsx(OS, { size: 64, color: "#1D70B8" }) }),
              /* @__PURE__ */ Dt.jsxs("div", { ref: q, style: { display: "flex", flexDirection: "column", gap: "0.35rem", minWidth: 0 }, children: [
                /* @__PURE__ */ Dt.jsxs("div", { ref: X, style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
                  /* @__PURE__ */ Dt.jsxs(
                    "span",
                    {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.35rem",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        backgroundColor: "#0B0C0C",
                        color: "#FFFFFF",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "2px",
                        lineHeight: 1.2
                      },
                      children: [
                        /* @__PURE__ */ Dt.jsx(
                          "span",
                          {
                            style: {
                              width: "6px",
                              height: "6px",
                              borderRadius: "50%",
                              backgroundColor: "#FFDD00",
                              display: "inline-block"
                            }
                          }
                        ),
                        r
                      ]
                    }
                  ),
                  s ? /* @__PURE__ */ Dt.jsx(
                    "span",
                    {
                      style: {
                        fontSize: "0.8rem",
                        color: "#505A5F",
                        letterSpacing: "0.04em"
                      },
                      children: s
                    }
                  ) : null
                ] }),
                /* @__PURE__ */ Dt.jsx(
                  "h2",
                  {
                    style: {
                      margin: 0,
                      fontSize: "1.85rem",
                      fontWeight: 700,
                      color: "#0B0C0C",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.15
                    },
                    children: c
                  }
                ),
                /* @__PURE__ */ Dt.jsx(
                  "p",
                  {
                    style: {
                      margin: 0,
                      fontSize: "0.95rem",
                      color: "#505A5F",
                      lineHeight: 1.35,
                      maxWidth: "540px"
                    },
                    children: f
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ Dt.jsx("div", { style: { zIndex: 3, flexShrink: 0 }, children: /* @__PURE__ */ Dt.jsxs(
          "a",
          {
            ref: V,
            href: d,
            target: y,
            rel: y === "_blank" ? "noopener noreferrer" : void 0,
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              padding: "0.75rem 1.35rem",
              backgroundColor: "#00703C",
              color: "#FFFFFF",
              fontSize: "1rem",
              fontWeight: 700,
              textDecoration: "none",
              borderRadius: "2px",
              border: "none",
              boxShadow: "0 2px 0 #002D18",
              cursor: "pointer",
              transition: "background-color 0.15s ease"
            },
            onMouseEnter: (Y) => {
              Y.currentTarget.style.backgroundColor = "#005A30";
            },
            onMouseLeave: (Y) => {
              Y.currentTarget.style.backgroundColor = "#00703C";
            },
            children: [
              /* @__PURE__ */ Dt.jsx(
                "svg",
                {
                  width: "18",
                  height: "18",
                  viewBox: "0 0 16 16",
                  fill: "currentColor",
                  "aria-hidden": "true",
                  style: { flexShrink: 0 },
                  children: /* @__PURE__ */ Dt.jsx("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" })
                }
              ),
              /* @__PURE__ */ Dt.jsx("span", { children: h }),
              /* @__PURE__ */ Dt.jsx(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 16 16",
                  fill: "none",
                  xmlns: "http://www.w3.org/2000/svg",
                  "aria-hidden": "true",
                  style: { flexShrink: 0 },
                  children: /* @__PURE__ */ Dt.jsx(
                    "path",
                    {
                      d: "M6 3L11 8L6 13",
                      stroke: "#FFFFFF",
                      strokeWidth: "2.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round"
                    }
                  )
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}, qo = {
  id: "govmint",
  name: "Govmint Flash Movie",
  version: "1.0.0",
  description: "Vector GOV.UK GDS government standards banner with Tudor Crown heraldry, royal blue background, and repository call to action.",
  author: "Goldlabel°",
  stage: {
    width: "100%",
    height: "100%",
    aspectRatio: "16/9",
    backgroundColor: "#FFFFFF",
    fps: 60
  },
  defaultProps: {
    headline: "Government Standard",
    tagline: "Architectural specification and open-source standards powering this site.",
    badgeText: "OPEN SPECIFICATION",
    statusText: "WCAG 2.2 AA Verified • Open Source",
    ctaLabel: "View Repository",
    href: "https://github.com/goldlabelapps/government-standard",
    target: "_blank",
    autoPlay: !0,
    loop: !0,
    speed: 1
  }
};
function MS(_) {
  const a = _.container, c = l2.createRoot(a);
  let f = {
    ...qo.defaultProps,
    ..._.props,
    onComplete: () => {
      var s;
      (s = _.onComplete) == null || s.call(_), _.dispatchEvent("flash:complete", { id: qo.id });
    }
  };
  const r = (s) => {
    c.render(kg.createElement(AS, s));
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
        console.warn("[GovmintMovie] Error during root unmount:", s);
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
const DS = {
  manifest: qo,
  mount: MS
};
var em;
typeof window < "u" && ((em = window.FlashPlayer) == null || em.registerMovie(DS));
export {
  DS as default,
  DS as definition,
  qo as manifest,
  MS as mount
};

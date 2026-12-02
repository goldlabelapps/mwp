function $g(_) {
  return _ && _.__esModule && Object.prototype.hasOwnProperty.call(_, "default") ? _.default : _;
}
var ho = { exports: {} }, ft = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xm;
function Ig() {
  if (xm) return ft;
  xm = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), f = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), s = Symbol.for("react.consumer"), h = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), v = Symbol.for("react.lazy"), p = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), D = Symbol.iterator;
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
  }, C = Object.assign, w = {};
  function G(O, V, lt) {
    this.props = O, this.context = V, this.refs = w, this.updater = lt || T;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(O, V) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, V, "setState");
  }, G.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function L() {
  }
  L.prototype = G.prototype;
  function Q(O, V, lt) {
    this.props = O, this.context = V, this.refs = w, this.updater = lt || T;
  }
  var j = Q.prototype = new L();
  j.constructor = Q, C(j, G.prototype), j.isPureReactComponent = !0;
  var J = Array.isArray;
  function B() {
  }
  var H = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function F(O, V, lt) {
    var nt = lt.ref;
    return {
      $$typeof: _,
      type: O,
      key: V,
      ref: nt !== void 0 ? nt : null,
      props: lt
    };
  }
  function et(O, V) {
    return F(O.type, V, O.props);
  }
  function at(O) {
    return typeof O == "object" && O !== null && O.$$typeof === _;
  }
  function ct(O) {
    var V = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function(lt) {
      return V[lt];
    });
  }
  var dt = /\/+/g;
  function rt(O, V) {
    return typeof O == "object" && O !== null && O.key != null ? ct("" + O.key) : V.toString(36);
  }
  function Z(O) {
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
  function k(O, V, lt, nt, bt) {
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
            case _:
            case u:
              zt = !0;
              break;
            case v:
              return zt = O._init, k(
                zt(O._payload),
                V,
                lt,
                nt,
                bt
              );
          }
      }
    if (zt)
      return bt = bt(O), zt = nt === "" ? "." + rt(O, 0) : nt, J(bt) ? (lt = "", zt != null && (lt = zt.replace(dt, "$&/") + "/"), k(bt, V, lt, "", function(wl) {
        return wl;
      })) : bt != null && (at(bt) && (bt = et(
        bt,
        lt + (bt.key == null || O && O.key === bt.key ? "" : ("" + bt.key).replace(
          dt,
          "$&/"
        ) + "/") + zt
      )), V.push(bt)), 1;
    zt = 0;
    var P = nt === "" ? "." : nt + ":";
    if (J(O))
      for (var it = 0; it < O.length; it++)
        nt = O[it], Et = P + rt(nt, it), zt += k(
          nt,
          V,
          lt,
          Et,
          bt
        );
    else if (it = U(O), typeof it == "function")
      for (O = it.call(O), it = 0; !(nt = O.next()).done; )
        nt = nt.value, Et = P + rt(nt, it++), zt += k(
          nt,
          V,
          lt,
          Et,
          bt
        );
    else if (Et === "object") {
      if (typeof O.then == "function")
        return k(
          Z(O),
          V,
          lt,
          nt,
          bt
        );
      throw V = String(O), Error(
        "Objects are not valid as a React child (found: " + (V === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : V) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return zt;
  }
  function I(O, V, lt) {
    if (O == null) return O;
    var nt = [], bt = 0;
    return k(O, nt, "", "", function(Et) {
      return V.call(lt, Et, bt++);
    }), nt;
  }
  function St(O) {
    if (O._status === -1) {
      var V = O._result, lt = V();
      lt.then(
        function(nt) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = nt, lt.status === void 0 && (lt.status = "fulfilled", lt.value = nt));
        },
        function(nt) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = nt, lt.status === void 0 && (lt.status = "rejected", lt.reason = nt));
        }
      ), O._status === -1 && (O._status = 0, O._result = lt);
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
  function ce(O) {
    var V = H.T, lt = {};
    lt.types = V !== null ? V.types : null, H.T = lt;
    try {
      var nt = O(), bt = H.S;
      bt !== null && bt(lt, nt), typeof nt == "object" && nt !== null && typeof nt.then == "function" && nt.then(B, vt);
    } catch (Et) {
      vt(Et);
    } finally {
      V !== null && lt.types !== null && (V.types = lt.types), H.T = V;
    }
  }
  function re(O) {
    var V = H.T;
    if (V !== null) {
      var lt = V.types;
      lt === null ? V.types = [O] : lt.indexOf(O) === -1 && lt.push(O);
    } else ce(re.bind(null, O));
  }
  var Tl = {
    map: I,
    forEach: function(O, V, lt) {
      I(
        O,
        function() {
          V.apply(this, arguments);
        },
        lt
      );
    },
    count: function(O) {
      var V = 0;
      return I(O, function() {
        V++;
      }), V;
    },
    toArray: function(O) {
      return I(O, function(V) {
        return V;
      }) || [];
    },
    only: function(O) {
      if (!at(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return ft.Activity = p, ft.Children = Tl, ft.Component = G, ft.Fragment = c, ft.Profiler = r, ft.PureComponent = Q, ft.StrictMode = f, ft.Suspense = y, ft.ViewTransition = b, ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, ft.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return H.H.useMemoCache(O);
    }
  }, ft.addTransitionType = re, ft.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, ft.cacheSignal = function() {
    return null;
  }, ft.cloneElement = function(O, V, lt) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var nt = C({}, O.props), bt = O.key;
    if (V != null)
      for (Et in V.key !== void 0 && (bt = "" + V.key), V)
        !X.call(V, Et) || Et === "key" || Et === "__self" || Et === "__source" || Et === "ref" && V.ref === void 0 || (nt[Et] = V[Et]);
    var Et = arguments.length - 2;
    if (Et === 1) nt.children = lt;
    else if (1 < Et) {
      for (var zt = Array(Et), P = 0; P < Et; P++)
        zt[P] = arguments[P + 2];
      nt.children = zt;
    }
    return F(O.type, bt, nt);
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
  }, ft.createElement = function(O, V, lt) {
    var nt, bt = {}, Et = null;
    if (V != null)
      for (nt in V.key !== void 0 && (Et = "" + V.key), V)
        X.call(V, nt) && nt !== "key" && nt !== "__self" && nt !== "__source" && (bt[nt] = V[nt]);
    var zt = arguments.length - 2;
    if (zt === 1) bt.children = lt;
    else if (1 < zt) {
      for (var P = Array(zt), it = 0; it < zt; it++)
        P[it] = arguments[it + 2];
      bt.children = P;
    }
    if (O && O.defaultProps)
      for (nt in zt = O.defaultProps, zt)
        bt[nt] === void 0 && (bt[nt] = zt[nt]);
    return F(O, Et, bt);
  }, ft.createRef = function() {
    return { current: null };
  }, ft.forwardRef = function(O) {
    return { $$typeof: d, render: O };
  }, ft.isValidElement = at, ft.lazy = function(O) {
    return {
      $$typeof: v,
      _payload: { _status: -1, _result: O },
      _init: St
    };
  }, ft.memo = function(O, V) {
    return {
      $$typeof: g,
      type: O,
      compare: V === void 0 ? null : V
    };
  }, ft.startTransition = ce, ft.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, ft.use = function(O) {
    return H.H.use(O);
  }, ft.useActionState = function(O, V, lt) {
    return H.H.useActionState(O, V, lt);
  }, ft.useCallback = function(O, V) {
    return H.H.useCallback(O, V);
  }, ft.useContext = function(O) {
    return H.H.useContext(O);
  }, ft.useDebugValue = function() {
  }, ft.useDeferredValue = function(O, V) {
    return H.H.useDeferredValue(O, V);
  }, ft.useEffect = function(O, V) {
    return H.H.useEffect(O, V);
  }, ft.useEffectEvent = function(O) {
    return H.H.useEffectEvent(O);
  }, ft.useId = function() {
    return H.H.useId();
  }, ft.useImperativeHandle = function(O, V, lt) {
    return H.H.useImperativeHandle(O, V, lt);
  }, ft.useInsertionEffect = function(O, V) {
    return H.H.useInsertionEffect(O, V);
  }, ft.useLayoutEffect = function(O, V) {
    return H.H.useLayoutEffect(O, V);
  }, ft.useMemo = function(O, V) {
    return H.H.useMemo(O, V);
  }, ft.useOptimistic = function(O, V) {
    return H.H.useOptimistic(O, V);
  }, ft.useReducer = function(O, V, lt) {
    return H.H.useReducer(O, V, lt);
  }, ft.useRef = function(O) {
    return H.H.useRef(O);
  }, ft.useState = function(O) {
    return H.H.useState(O);
  }, ft.useSyncExternalStore = function(O, V, lt) {
    return H.H.useSyncExternalStore(
      O,
      V,
      lt
    );
  }, ft.useTransition = function() {
    return H.H.useTransition();
  }, ft.version = "19.3.1", ft;
}
var Nm;
function Go() {
  return Nm || (Nm = 1, ho.exports = Ig()), ho.exports;
}
var Ae = Go();
const Pg = /* @__PURE__ */ $g(Ae);
var _o = { exports: {} }, Si = {}, mo = { exports: {} }, vo = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cm;
function t2() {
  return Cm || (Cm = 1, (function(_) {
    function u(Z, k) {
      var I = Z.length;
      Z.push(k);
      t: for (; 0 < I; ) {
        var St = I - 1 >>> 1, vt = Z[St];
        if (0 < r(vt, k))
          Z[St] = k, Z[I] = vt, I = St;
        else break t;
      }
    }
    function c(Z) {
      return Z.length === 0 ? null : Z[0];
    }
    function f(Z) {
      if (Z.length === 0) return null;
      var k = Z[0], I = Z.pop();
      if (I !== k) {
        Z[0] = I;
        t: for (var St = 0, vt = Z.length, ce = vt >>> 1; St < ce; ) {
          var re = 2 * (St + 1) - 1, Tl = Z[re], O = re + 1, V = Z[O];
          if (0 > r(Tl, I))
            O < vt && 0 > r(V, Tl) ? (Z[St] = V, Z[O] = I, St = O) : (Z[St] = Tl, Z[re] = I, St = re);
          else if (O < vt && 0 > r(V, I))
            Z[St] = V, Z[O] = I, St = O;
          else break t;
        }
      }
      return k;
    }
    function r(Z, k) {
      var I = Z.sortIndex - k.sortIndex;
      return I !== 0 ? I : Z.id - k.id;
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
    var y = [], g = [], v = 1, p = null, b = 3, D = !1, U = !1, T = !1, C = !1, w = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function Q(Z) {
      for (var k = c(g); k !== null; ) {
        if (k.callback === null) f(g);
        else if (k.startTime <= Z)
          f(g), k.sortIndex = k.expirationTime, u(y, k);
        else break;
        k = c(g);
      }
    }
    function j(Z) {
      if (T = !1, Q(Z), !U)
        if (c(y) !== null)
          U = !0, J || (J = !0, at());
        else {
          var k = c(g);
          k !== null && rt(j, k.startTime - Z);
        }
    }
    var J = !1, B = -1, H = 5, X = -1;
    function F() {
      return C ? !0 : !(_.unstable_now() - X < H);
    }
    function et() {
      if (C = !1, J) {
        var Z = _.unstable_now();
        X = Z;
        var k = !0;
        try {
          t: {
            U = !1, T && (T = !1, G(B), B = -1), D = !0;
            var I = b;
            try {
              e: {
                for (Q(Z), p = c(y); p !== null && !(p.expirationTime > Z && F()); ) {
                  var St = p.callback;
                  if (typeof St == "function") {
                    p.callback = null, b = p.priorityLevel;
                    var vt = St(
                      p.expirationTime <= Z
                    );
                    if (Z = _.unstable_now(), typeof vt == "function") {
                      p.callback = vt, Q(Z), k = !0;
                      break e;
                    }
                    p === c(y) && f(y), Q(Z);
                  } else f(y);
                  p = c(y);
                }
                if (p !== null) k = !0;
                else {
                  var ce = c(g);
                  ce !== null && rt(
                    j,
                    ce.startTime - Z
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
          k ? at() : J = !1;
        }
      }
    }
    var at;
    if (typeof L == "function")
      at = function() {
        L(et);
      };
    else if (typeof MessageChannel < "u") {
      var ct = new MessageChannel(), dt = ct.port2;
      ct.port1.onmessage = et, at = function() {
        dt.postMessage(null);
      };
    } else
      at = function() {
        w(et, 0);
      };
    function rt(Z, k) {
      B = w(function() {
        Z(_.unstable_now());
      }, k);
    }
    _.unstable_IdlePriority = 5, _.unstable_ImmediatePriority = 1, _.unstable_LowPriority = 4, _.unstable_NormalPriority = 3, _.unstable_Profiling = null, _.unstable_UserBlockingPriority = 2, _.unstable_cancelCallback = function(Z) {
      Z.callback = null;
    }, _.unstable_forceFrameRate = function(Z) {
      0 > Z || 125 < Z ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < Z ? Math.floor(1e3 / Z) : 5;
    }, _.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, _.unstable_next = function(Z) {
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
        return Z();
      } finally {
        b = I;
      }
    }, _.unstable_requestPaint = function() {
      C = !0;
    }, _.unstable_runWithPriority = function(Z, k) {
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
        return k();
      } finally {
        b = I;
      }
    }, _.unstable_scheduleCallback = function(Z, k, I) {
      var St = _.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? St + I : St) : I = St, Z) {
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
      return vt = I + vt, Z = {
        id: v++,
        callback: k,
        priorityLevel: Z,
        startTime: I,
        expirationTime: vt,
        sortIndex: -1
      }, I > St ? (Z.sortIndex = I, u(g, Z), c(y) === null && Z === c(g) && (T ? (G(B), B = -1) : T = !0, rt(j, I - St))) : (Z.sortIndex = vt, u(y, Z), U || D || (U = !0, J || (J = !0, at()))), Z;
    }, _.unstable_shouldYield = F, _.unstable_wrapCallback = function(Z) {
      var k = b;
      return function() {
        var I = b;
        b = k;
        try {
          return Z.apply(this, arguments);
        } finally {
          b = I;
        }
      };
    };
  })(vo)), vo;
}
var Rm;
function e2() {
  return Rm || (Rm = 1, mo.exports = t2()), mo.exports;
}
var yo = { exports: {} }, ye = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Um;
function l2() {
  if (Um) return ye;
  Um = 1;
  var _ = Go();
  function u(v) {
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
        throw Error(u(522));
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
  return ye.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = f, ye.browser = function(v) {
    return { $$typeof: s, _reason: v };
  }, ye.createPortal = function(v, p) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(u(299));
    return d(v, p, null, b);
  }, ye.flushSync = function(v) {
    var p = y.T, b = f.p;
    try {
      if (y.T = null, f.p = 2, v) return v();
    } finally {
      y.T = p, f.p = b, f.d.f();
    }
  }, ye.preconnect = function(v, p) {
    typeof v == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, f.d.C(v, p));
  }, ye.prefetchDNS = function(v) {
    typeof v == "string" && f.d.D(v);
  }, ye.preinit = function(v, p) {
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
  }, ye.preinitModule = function(v, p) {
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
  }, ye.preload = function(v, p) {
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
  }, ye.preloadModule = function(v, p) {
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
  }, ye.requestFormReset = function(v) {
    f.d.r(v);
  }, ye.unstable_batchedUpdates = function(v, p) {
    return v(p);
  }, ye.useFormState = function(v, p, b) {
    return y.H.useFormState(v, p, b);
  }, ye.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, ye.version = "19.3.1", ye;
}
var Hm;
function n2() {
  if (Hm) return yo.exports;
  Hm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), yo.exports = l2(), yo.exports;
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
var Ym;
function a2() {
  if (Ym) return Si;
  Ym = 1;
  var _ = e2(), u = Go(), c = n2();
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
      var a = l.return;
      if (a === null) break;
      var i = a.alternate;
      if (i === null) {
        if (n = a.return, n !== null) {
          l = n;
          continue;
        }
        break;
      }
      if (a.child === i.child) {
        for (i = a.child; i; ) {
          if (i === l) return y(a), t;
          if (i === n) return y(a), e;
          i = i.sibling;
        }
        throw Error(f(188));
      }
      if (l.return !== n.return) l = a, n = i;
      else {
        for (var o = !1, m = a.child; m; ) {
          if (m === l) {
            o = !0, l = a, n = i;
            break;
          }
          if (m === n) {
            o = !0, n = a, l = i;
            break;
          }
          m = m.sibling;
        }
        if (!o) {
          for (m = i.child; m; ) {
            if (m === l) {
              o = !0, l = i, n = a;
              break;
            }
            if (m === n) {
              o = !0, n = i, l = a;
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
  function p(t, e, l, n, a, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, n, a, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        l,
        n,
        a,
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
  function C(t) {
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
  var w = null, G = null;
  function L(t, e, l) {
    return t === l ? !0 : t === e ? (w = t, !0) : !1;
  }
  function Q(t, e, l) {
    return t === l ? (G = t, !1) : t === e ? (G !== null && (w = t), !0) : !1;
  }
  function j(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function J(t, e, l) {
    for (var n = 0, a = t; a; a = l(a)) n++;
    a = 0;
    for (var i = e; i; i = l(i)) a++;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; n--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var B = Object.assign, H = Symbol.for("react.element"), X = Symbol.for("react.transitional.element"), F = Symbol.for("react.portal"), et = Symbol.for("react.fragment"), at = Symbol.for("react.strict_mode"), ct = Symbol.for("react.profiler"), dt = Symbol.for("react.consumer"), rt = Symbol.for("react.context"), Z = Symbol.for("react.forward_ref"), k = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), St = Symbol.for("react.memo"), vt = Symbol.for("react.lazy"), ce = Symbol.for("react.activity"), re = Symbol.for("react.legacy_hidden"), Tl = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), V = Symbol.for("react.recoverable"), lt = Symbol.iterator;
  function nt(t) {
    return t === null || typeof t != "object" ? null : (t = lt && t[lt] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var bt = Symbol.for("react.client.reference");
  function Et(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case et:
        return "Fragment";
      case ct:
        return "Profiler";
      case at:
        return "StrictMode";
      case k:
        return "Suspense";
      case I:
        return "SuspenseList";
      case ce:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case F:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case dt:
          return (t._context.displayName || "Context") + ".Consumer";
        case Z:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case St:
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
  var zt = Array.isArray, P = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, it = c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, wl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Cc = [], Oa = -1;
  function bl(t) {
    return { current: t };
  }
  function se(t) {
    0 > Oa || (t.current = Cc[Oa], Cc[Oa] = null, Oa--);
  }
  function qt(t, e) {
    Oa++, Cc[Oa] = t.current, t.current = e;
  }
  var El = bl(null), Au = bl(null), un = bl(null), Xi = bl(null);
  function wi(t, e) {
    switch (qt(un, e), qt(Au, t), qt(El, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? X_(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = X_(e), t = w_(e, t);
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
    se(El), qt(El, t);
  }
  function za() {
    se(El), se(Au), se(un);
  }
  function Rc(t) {
    var e = t.memoizedState;
    e !== null && (hu._currentValue = e.memoizedState, qt(Xi, t)), e = El.current;
    var l = w_(e, t.type);
    e !== l && (qt(Au, t), qt(El, l));
  }
  function Gi(t) {
    Au.current === t && (se(El), se(Au)), Xi.current === t && (se(Xi), hu._currentValue = wl);
  }
  var Uc, u0;
  function fn(t) {
    if (Uc === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        Uc = e && e[1] || "", u0 = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Uc + t + u0;
  }
  var Hc = !1;
  function Yc(t, e) {
    if (!t || Hc) return "";
    Hc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (K) {
                  var z = K;
                }
                Reflect.construct(t, [], q);
              } else {
                try {
                  q.call();
                } catch (K) {
                  z = K;
                }
                q = !1;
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
                  }), q = !0, new t();
                } finally {
                  q && (N !== void 0 ? Object.defineProperty(t.prototype, "props", N) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (K) {
                z = K;
              }
              (q = t()) && typeof q.catch == "function" && q.catch(function() {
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
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = n.DetermineComponentFrameRoot(), o = i[0], m = i[1];
      if (o && m) {
        var S = o.split(`
`), M = m.split(`
`);
        for (a = n = 0; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < M.length && !M[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === S.length || a === M.length)
          for (n = S.length - 1, a = M.length - 1; 1 <= n && 0 <= a && S[n] !== M[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (S[n] !== M[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || S[n] !== M[a]) {
                  var R = `
` + S[n].replace(" at new ", " at ");
                  return t.displayName && R.includes("<anonymous>") && (R = R.replace("<anonymous>", t.displayName)), R;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      Hc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? fn(l) : "";
  }
  function ev(t, e) {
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
        return Yc(t.type, !1);
      case 11:
        return Yc(t.type.render, !1);
      case 1:
        return Yc(t.type, !0);
      case 31:
        return fn("Activity");
      case 30:
        return fn("ViewTransition");
      default:
        return "";
    }
  }
  function i0(t) {
    try {
      var e = "", l = null;
      do
        e += ev(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var qc = Object.prototype.hasOwnProperty, Bc = _.unstable_scheduleCallback, Xc = _.unstable_cancelCallback, lv = _.unstable_shouldYield, nv = _.unstable_requestPaint, we = _.unstable_now, av = _.unstable_getCurrentPriorityLevel, f0 = _.unstable_ImmediatePriority, c0 = _.unstable_UserBlockingPriority, ji = _.unstable_NormalPriority, uv = _.unstable_LowPriority, r0 = _.unstable_IdlePriority, iv = _.log, fv = _.unstable_setDisableYieldValue, Mu = null, Ge = null;
  function cn(t) {
    if (typeof iv == "function" && fv(t), Ge && typeof Ge.setStrictMode == "function")
      try {
        Ge.setStrictMode(Mu, t);
      } catch {
      }
  }
  var je = Math.clz32 ? Math.clz32 : sv, cv = Math.log, rv = Math.LN2;
  function sv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (cv(t) / rv | 0) | 0;
  }
  var Vi = 256, Li = 262144, Qi = 4194304;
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
  function Zi(t, e, l) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, i = t.suspendedLanes, o = t.pingedLanes;
    t = t.warmLanes;
    var m = n & 134217727;
    return m !== 0 ? (n = m & ~i, n !== 0 ? a = Qn(n) : (o &= m, o !== 0 ? a = Qn(o) : l || (l = m & ~t, l !== 0 && (a = Qn(l))))) : (m = n & ~i, m !== 0 ? a = Qn(m) : o !== 0 ? a = Qn(o) : l || (l = n & ~t, l !== 0 && (a = Qn(l)))), a === 0 ? 0 : e !== 0 && e !== a && (e & i) === 0 && (i = a & -a, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : a;
  }
  function Du(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function s0(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var n = 31 - je(l), a = 1 << n;
        e |= t[n], l &= ~a;
      }
    return e;
  }
  function ov(t, e) {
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
  function o0() {
    var t = Qi;
    return Qi <<= 1, (Qi & 62914560) === 0 && (Qi = 4194304), t;
  }
  function wc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function xu(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function hv(t, e, l, n, a, i) {
    var o = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var m = t.entanglements, S = t.expirationTimes, M = t.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var R = 31 - je(l), q = 1 << R;
      m[R] = 0, S[R] = -1;
      var z = M[R];
      if (z !== null)
        for (M[R] = null, R = 0; R < z.length; R++) {
          var N = z[R];
          N !== null && (N.lane &= -536870913);
        }
      l &= ~q;
    }
    n !== 0 && h0(t, n, 0), i !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(o & ~e));
  }
  function h0(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var n = 31 - je(e);
    t.entangledLanes |= e, t.entanglements[n] = t.entanglements[n] | 1073741824 | l & 261930;
  }
  function d0(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var n = 31 - je(l), a = 1 << n;
      a & e | t[n] & e && (t[n] |= e), l &= ~a;
    }
  }
  function _0(t, e) {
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
  function jc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function m0() {
    var t = it.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : bm(t.type));
  }
  function v0(t, e) {
    var l = it.p;
    try {
      return it.p = t, e();
    } finally {
      it.p = l;
    }
  }
  var Gl = Math.random().toString(36).slice(2), oe = "__reactFiber$" + Gl, Me = "__reactProps$" + Gl, Aa = "__reactContainer$" + Gl, y0 = "__reactEvents$" + Gl, dv = "__reactListeners$" + Gl, _v = "__reactHandles$" + Gl, g0 = "__reactResources$" + Gl, Nu = "__reactMarker$" + Gl, Ki = "__reactLoad$" + Gl;
  function Ji(t) {
    delete t[oe], delete t[Me], delete t[dv], delete t[_v];
  }
  function Zn(t) {
    var e;
    if (e = t[oe]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Aa] || l[oe]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = lm(t); t !== null; ) {
            if (l = t[oe]) return l;
            t = lm(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ma(t) {
    if (t = t[oe] || t[Aa]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Cu(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(f(33));
  }
  function Da(t) {
    var e = t[g0];
    return e || (e = t[g0] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function ne(t) {
    t[Nu] = !0;
  }
  function p0(t) {
    t[Ki] = void 0;
  }
  var S0 = /* @__PURE__ */ new Set(), T0 = {};
  function Kn(t, e) {
    xa(t, e), xa(t + "Capture", e);
  }
  function xa(t, e) {
    for (T0[t] = e, t = 0; t < e.length; t++)
      S0.add(e[t]);
  }
  var mv = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), b0 = {}, E0 = {};
  function vv(t) {
    return qc.call(E0, t) ? !0 : qc.call(b0, t) ? !1 : mv.test(t) ? E0[t] = !0 : (b0[t] = !0, !1);
  }
  var Ot = !1;
  function O0() {
    var t = Ot;
    return Ot = !1, t;
  }
  function Fi(t, e, l) {
    if (vv(e))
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
  function ki(t, e, l) {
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
  function jl(t, e, l, n) {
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
  function z0(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function yv(t, e, l) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, i = n.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return a.call(this);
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
  function Vc(t) {
    if (!t._valueTracker) {
      var e = z0(t) ? "checked" : "value";
      t._valueTracker = yv(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function A0(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), n = "";
    return t && (n = z0(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== l ? (e.setValue(t), !0) : !1;
  }
  var gv = /[\n"\\]/g;
  function nl(t) {
    return t.replace(
      gv,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Lc(t, e, l, n, a, i, o, m) {
    t.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.type = o : t.removeAttribute("type"), e != null ? o === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ve(e)) : t.value !== "" + Ve(e) && (t.value = "" + Ve(e)) : o !== "submit" && o !== "reset" || t.removeAttribute("value"), e != null ? o === "number" && t.value == e ? Qc(t, Ve(t.value)) : Qc(t, Ve(e)) : l != null ? Qc(t, Ve(l)) : n != null && t.removeAttribute("value"), a == null && i != null && (t.defaultChecked = !!i), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? t.name = "" + Ve(m) : t.removeAttribute("name");
  }
  function M0(t, e, l, n, a, i, o, m) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Vc(t);
        return;
      }
      l = l != null ? "" + Ve(l) : "", e = e != null ? "" + Ve(e) : l, m || e === t.value || (t.value = e), t.defaultValue = e;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = m ? t.checked : !!n, t.defaultChecked = !!n, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.name = o), Vc(t);
  }
  function Qc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Na(t, e, l, n) {
    if (t = t.options, e) {
      e = {};
      for (var a = 0; a < l.length; a++)
        e["$" + l[a]] = !0;
      for (l = 0; l < t.length; l++)
        a = e.hasOwnProperty("$" + t[l].value), t[l].selected !== a && (t[l].selected = a), a && n && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ve(l), e = null, a = 0; a < t.length; a++) {
        if (t[a].value === l) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        e !== null || t[a].disabled || (e = t[a]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function D0(t, e, l) {
    if (e != null && (e = "" + Ve(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ve(l) : "";
  }
  function x0(t, e, l, n) {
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
    l = Ve(e), t.defaultValue = l, n = t.textContent, n === l && n !== "" && n !== null && (t.value = n), Vc(t);
  }
  function Ca(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var pv = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function N0(t, e, l) {
    var n = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? n ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : n ? t.setProperty(e, l) : typeof l != "number" || l === 0 || pv.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function C0(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(f(62));
    if (t = t.style, l != null) {
      for (var n in l)
        !l.hasOwnProperty(n) || e != null && e.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", Ot = !0);
      for (var a in e)
        n = e[a], e.hasOwnProperty(a) && l[a] !== n && (N0(t, a, n), Ot = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && N0(t, i, e[i]);
  }
  function Zc(t) {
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
  var Sv = /* @__PURE__ */ new Map([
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
  ]), Tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Wi(t) {
    return Tv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Ol() {
  }
  var Kc = null;
  function Jc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ra = null, Ua = null;
  function R0(t) {
    var e = Ma(t);
    if (e && (t = e.stateNode)) {
      var l = t[Me] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (Lc(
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
                var a = n[Me] || null;
                if (!a) throw Error(f(90));
                Lc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (e = 0; e < l.length; e++)
              n = l[e], n.form === t.form && A0(n);
          }
          break t;
        case "textarea":
          D0(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Na(t, !!l.multiple, e, !1);
      }
    }
  }
  var Fc = !1;
  function U0(t, e, l) {
    if (Fc) return t(e, l);
    Fc = !0;
    try {
      var n = t(e);
      return n;
    } finally {
      if (Fc = !1, (Ra !== null || Ua !== null) && ($f(), Ra && (e = Ra, t = Ua, Ua = Ra = null, R0(e), t)))
        for (e = 0; e < t.length; e++) R0(t[e]);
    }
  }
  function Ru(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var n = l[Me] || null;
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
  var Vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), kc = !1;
  if (Vl)
    try {
      var Uu = {};
      Object.defineProperty(Uu, "passive", {
        get: function() {
          kc = !0;
        }
      }), window.addEventListener("test", Uu, Uu), window.removeEventListener("test", Uu, Uu);
    } catch {
      kc = !1;
    }
  var rn = null, Wc = null, $i = null;
  function H0() {
    if ($i) return $i;
    var t, e = Wc, l = e.length, n, a = "value" in rn ? rn.value : rn.textContent, i = a.length;
    for (t = 0; t < l && e[t] === a[t]; t++) ;
    var o = l - t;
    for (n = 1; n <= o && e[l - n] === a[i - n]; n++) ;
    return $i = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function Ii(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Pi() {
    return !0;
  }
  function Y0() {
    return !1;
  }
  function be(t) {
    function e(l, n, a, i, o) {
      this._reactName = l, this._targetInst = a, this.type = n, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var m in t)
        t.hasOwnProperty(m) && (l = t[m], this[m] = l ? l(i) : i[m]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Pi : Y0, this.isPropagationStopped = Y0, this;
    }
    return B(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Pi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Pi);
      },
      persist: function() {
      },
      isPersistent: Pi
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
  }, tf = be(sn), Hu = B({}, sn, { view: 0, detail: 0 }), bv = be(Hu), $c, Ic, Yu, ef = B({}, Hu, {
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
    getModifierState: tr,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Yu && (Yu && t.type === "mousemove" ? ($c = t.screenX - Yu.screenX, Ic = t.screenY - Yu.screenY) : Ic = $c = 0, Yu = t), $c);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ic;
    }
  }), q0 = be(ef), Ev = B({}, ef, { dataTransfer: 0 }), Ov = be(Ev), zv = B({}, Hu, { relatedTarget: 0 }), Pc = be(zv), Av = B({}, sn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Mv = be(Av), Dv = B({}, sn, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), xv = be(Dv), Nv = B({}, sn, { data: 0 }), B0 = be(Nv), Cv = {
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
  }, Rv = {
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
  }, Uv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Hv(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Uv[t]) ? !!e[t] : !1;
  }
  function tr() {
    return Hv;
  }
  var Yv = B({}, Hu, {
    key: function(t) {
      if (t.key) {
        var e = Cv[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ii(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Rv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: tr,
    charCode: function(t) {
      return t.type === "keypress" ? Ii(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ii(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), qv = be(Yv), Bv = B({}, ef, {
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
  }), X0 = be(Bv), Xv = B({}, sn, { submitter: 0 }), wv = be(Xv), Gv = B({}, Hu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tr
  }), jv = be(Gv), Vv = B({}, sn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Lv = be(Vv), Qv = B({}, ef, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Zv = be(Qv), Kv = B({}, sn, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Jv = be(Kv), Fv = [9, 13, 27, 32], er = Vl && "CompositionEvent" in window, qu = null;
  Vl && "documentMode" in document && (qu = document.documentMode);
  var kv = Vl && "TextEvent" in window && !qu, w0 = Vl && (!er || qu && 8 < qu && 11 >= qu), G0 = " ", j0 = !1;
  function V0(t, e) {
    switch (t) {
      case "keyup":
        return Fv.indexOf(e.keyCode) !== -1;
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
  function L0(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ha = !1;
  function Wv(t, e) {
    switch (t) {
      case "compositionend":
        return L0(e);
      case "keypress":
        return e.which !== 32 ? null : (j0 = !0, G0);
      case "textInput":
        return t = e.data, t === G0 && j0 ? null : t;
      default:
        return null;
    }
  }
  function $v(t, e) {
    if (Ha)
      return t === "compositionend" || !er && V0(t, e) ? (t = H0(), $i = Wc = rn = null, Ha = !1, t) : null;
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
        return w0 && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Iv = {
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
  function Q0(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Iv[t.type] : e === "textarea";
  }
  function Z0(t, e, l, n) {
    Ra ? Ua ? Ua.push(n) : Ua = [n] : Ra = n, e = nc(e, "onChange"), 0 < e.length && (l = new tf(
      "onChange",
      "change",
      null,
      l,
      n
    ), t.push({ event: l, listeners: e }));
  }
  var Bu = null, Xu = null;
  function Pv(t) {
    R_(t, 0);
  }
  function lf(t) {
    var e = Cu(t);
    if (A0(e)) return t;
  }
  function K0(t, e) {
    if (t === "change") return e;
  }
  var J0 = !1;
  if (Vl) {
    var lr;
    if (Vl) {
      var nr = "oninput" in document;
      if (!nr) {
        var F0 = document.createElement("div");
        F0.setAttribute("oninput", "return;"), nr = typeof F0.oninput == "function";
      }
      lr = nr;
    } else lr = !1;
    J0 = lr && (!document.documentMode || 9 < document.documentMode);
  }
  function k0() {
    Bu && (Bu.detachEvent("onpropertychange", W0), Xu = Bu = null);
  }
  function W0(t) {
    if (t.propertyName === "value" && lf(Xu)) {
      var e = [];
      Z0(
        e,
        Xu,
        t,
        Jc(t)
      ), U0(Pv, e);
    }
  }
  function ty(t, e, l) {
    t === "focusin" ? (k0(), Bu = e, Xu = l, Bu.attachEvent("onpropertychange", W0)) : t === "focusout" && k0();
  }
  function ey(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return lf(Xu);
  }
  function ly(t, e) {
    if (t === "click") return lf(e);
  }
  function ny(t, e) {
    if (t === "input" || t === "change")
      return lf(e);
  }
  function ay(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Le = typeof Object.is == "function" ? Object.is : ay;
  function wu(t, e) {
    if (Le(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), n = Object.keys(e);
    if (l.length !== n.length) return !1;
    for (n = 0; n < l.length; n++) {
      var a = l[n];
      if (!qc.call(e, a) || !Le(t[a], e[a]))
        return !1;
    }
    return !0;
  }
  function ar(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function $0(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function I0(t, e) {
    var l = $0(t);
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
      l = $0(l);
    }
  }
  function P0(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? P0(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function th(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = ar(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = ar(t.document);
    }
    return e;
  }
  function ur(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var uy = Vl && "documentMode" in document && 11 >= document.documentMode, Ya = null, ir = null, Gu = null, fr = !1;
  function eh(t, e, l) {
    var n = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    fr || Ya == null || Ya !== ar(n) || (n = Ya, "selectionStart" in n && ur(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Gu && wu(Gu, n) || (Gu = n, n = nc(ir, "onSelect"), 0 < n.length && (e = new tf(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: n }), e.target = Ya)));
  }
  function Jn(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var qa = {
    animationend: Jn("Animation", "AnimationEnd"),
    animationiteration: Jn("Animation", "AnimationIteration"),
    animationstart: Jn("Animation", "AnimationStart"),
    transitionrun: Jn("Transition", "TransitionRun"),
    transitionstart: Jn("Transition", "TransitionStart"),
    transitioncancel: Jn("Transition", "TransitionCancel"),
    transitionend: Jn("Transition", "TransitionEnd")
  }, cr = {}, lh = {};
  Vl && (lh = document.createElement("div").style, "AnimationEvent" in window || (delete qa.animationend.animation, delete qa.animationiteration.animation, delete qa.animationstart.animation), "TransitionEvent" in window || delete qa.transitionend.transition);
  function Fn(t) {
    if (cr[t]) return cr[t];
    if (!qa[t]) return t;
    var e = qa[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in lh)
        return cr[t] = e[l];
    return t;
  }
  var nh = Fn("animationend"), ah = Fn("animationiteration"), uh = Fn("animationstart"), iy = Fn("transitionrun"), fy = Fn("transitionstart"), cy = Fn("transitioncancel"), ih = Fn("transitionend"), fh = /* @__PURE__ */ new Map(), rr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  rr.push("scrollEnd");
  function ml(t, e) {
    fh.set(t, e), Kn(e, [t]);
  }
  var ry = 0;
  function Ll(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = pl.identifierPrefix;
    var l = ry++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function ch(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = lu;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = t[l[n]];
        if (a != null) {
          if (a === "none") return "none";
          e = e == null ? a : e + (" " + a);
        }
      }
    return e ?? t.default;
  }
  function Ql(t, e) {
    return t = ch(t), e = ch(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var nf = typeof reportError == "function" ? reportError : function(t) {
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
  }, al = [], Ba = 0, sr = 0;
  function af() {
    for (var t = Ba, e = sr = Ba = 0; e < t; ) {
      var l = al[e];
      al[e++] = null;
      var n = al[e];
      al[e++] = null;
      var a = al[e];
      al[e++] = null;
      var i = al[e];
      if (al[e++] = null, n !== null && a !== null) {
        var o = n.pending;
        o === null ? a.next = a : (a.next = o.next, o.next = a), n.pending = a;
      }
      i !== 0 && rh(l, a, i);
    }
  }
  function uf(t, e, l, n) {
    al[Ba++] = t, al[Ba++] = e, al[Ba++] = l, al[Ba++] = n, sr |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function or(t, e, l, n) {
    return uf(t, e, l, n), ff(t);
  }
  function kn(t, e) {
    return uf(t, null, null, e), ff(t);
  }
  function rh(t, e, l) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l);
    for (var a = !1, i = t.return; i !== null; )
      i.childLanes |= l, n = i.alternate, n !== null && (n.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (a = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, a && e !== null && (a = 31 - je(l), t = i.hiddenUpdates, n = t[a], n === null ? t[a] = [e] : n.push(e), e.lane = l | 536870912), i) : null;
  }
  function ff(t) {
    if (50 < ci)
      throw ci = 0, Wf = null, Error(f(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Xa = {};
  function sy(t, e, l, n) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function De(t, e, l, n) {
    return new sy(t, e, l, n);
  }
  function hr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Zl(t, e) {
    var l = t.alternate;
    return l === null ? (l = De(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function sh(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function cf(t, e, l, n, a, i) {
    var o = 0;
    if (n = t, typeof n == "function") hr(n) && (o = 1);
    else if (typeof n == "string")
      o = Xg(
        t,
        l,
        El.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case ce:
          return t = De(31, l, e, a), t.elementType = ce, t.lanes = i, t;
        case et:
          return Wn(l.children, a, i, e);
        case at:
          o = 8, a |= 24;
          break;
        case ct:
          return t = De(12, l, e, a | 2), t.elementType = ct, t.lanes = i, t;
        case k:
          return t = De(13, l, e, a), t.elementType = k, t.lanes = i, t;
        case I:
          return t = De(19, l, e, a), t.elementType = I, t.lanes = i, t;
        case re:
        case O:
          return t = a | 32, t = De(30, l, e, t), t.elementType = O, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case rt:
                o = 10;
                break t;
              case dt:
                o = 9;
                break t;
              case Z:
                o = 11;
                break t;
              case St:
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
    return e = De(o, l, e, a), e.elementType = t, e.type = n, e.lanes = i, e;
  }
  function Wn(t, e, l, n) {
    return t = De(7, t, n, e), t.lanes = l, t;
  }
  function dr(t, e, l) {
    return t = De(6, t, null, e), t.lanes = l, t;
  }
  function oh(t) {
    var e = De(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function _r(t, e, l) {
    return e = De(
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
  var hh = /* @__PURE__ */ new WeakMap();
  function ul(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = hh.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: i0(e)
      }, hh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: i0(e)
    };
  }
  var wa = [], Ga = 0, rf = null, ju = 0, il = [], fl = 0, on = null, zl = 1, Al = "";
  function Kl(t, e) {
    wa[Ga++] = ju, wa[Ga++] = rf, rf = t, ju = e;
  }
  function dh(t, e, l) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = on, on = t;
    var n = zl;
    t = Al;
    var a = 32 - je(n) - 1;
    n &= ~(1 << a), l += 1;
    var i = 32 - je(e) + a;
    if (30 < i) {
      var o = a - a % 5;
      i = (n & (1 << o) - 1).toString(32), n >>= o, a -= o, zl = 1 << 32 - je(e) + a | l << a | n, Al = i + t;
    } else
      zl = 1 << i | l << a | n, Al = t;
  }
  function sf(t) {
    t.return !== null && (Kl(t, 1), dh(t, 1, 0));
  }
  function mr(t) {
    for (; t === rf; )
      rf = wa[--Ga], wa[Ga] = null, ju = wa[--Ga], wa[Ga] = null;
    for (; t === on; )
      on = il[--fl], il[fl] = null, Al = il[--fl], il[fl] = null, zl = il[--fl], il[fl] = null;
  }
  function _h(t, e) {
    il[fl++] = zl, il[fl++] = Al, il[fl++] = on, zl = e.id, Al = e.overflow, on = t;
  }
  var ae = null, Bt = null, ht = !1, hn = null, cl = !1, vr = Error(f(519));
  function dn(t) {
    var e = Error(
      f(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Vu(ul(e, t)), vr;
  }
  function mh(t) {
    var e = t.stateNode, l = t.type, n = t.memoizedProps;
    switch (e[oe] = t, e[Me] = n, l) {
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
        for (l = 0; l < si.length; l++)
          mt(si[l], e);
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
        mt("invalid", e), M0(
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
        mt("invalid", e), x0(e, n.value, n.defaultValue, n.children);
    }
    l = n.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || n.suppressHydrationWarning === !0 || q_(e.textContent, l) ? (n.popover != null && (mt("beforetoggle", e), mt("toggle", e)), n.onScroll != null && mt("scroll", e), n.onScrollEnd != null && mt("scrollend", e), n.onClick != null && (e.onclick = Ol), e = !0) : e = !1, e || dn(t, !0);
  }
  function of(t) {
    for (ae = t.return; ae; )
      switch (ae.tag) {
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
          ae = ae.return;
      }
  }
  function ja(t) {
    if (t !== ae) return !1;
    if (!ht) return of(t), ht = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || Ks(t.type, t.memoizedProps)), l = !l), l && Bt && dn(t), of(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Bt = em(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(317));
      Bt = em(t);
    } else
      e === 27 ? (e = Bt, xn(t.type) ? (t = eo, eo = null, Bt = t) : Bt = e) : Bt = ae ? sl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function $n() {
    Bt = ae = null, ht = !1;
  }
  function yr() {
    var t = hn;
    return t !== null && (Ce === null ? Ce = t : Ce.push.apply(
      Ce,
      t
    ), hn = null), t;
  }
  function Vu(t) {
    hn === null ? hn = [t] : hn.push(t);
  }
  var gr = bl(null), In = null, Jl = null;
  function _n(t, e, l) {
    qt(gr, e._currentValue), e._currentValue = l;
  }
  function Fl(t) {
    t._currentValue = gr.current, se(gr);
  }
  function hf(t, e, l) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, n !== null && (n.childLanes |= e)) : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function pr(t, e, l, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var i = a.dependencies;
      if (i !== null) {
        var o = a.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var m = i;
          i = a;
          for (var S = 0; S < e.length; S++)
            if (m.context === e[S]) {
              i.lanes |= l, m = i.alternate, m !== null && (m.lanes |= l), hf(
                i.return,
                l,
                t
              ), n || (o = null);
              break t;
            }
          i = m.next;
        }
      } else if (a.tag === 18) {
        if (o = a.return, o === null) throw Error(f(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), hf(o, l, t), o = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= l, o = a.alternate, o !== null && (o.lanes |= l), hf(
          a.return,
          l,
          t
        ), o = a.child, o = o !== null ? o.sibling : null) : o = a.child;
      if (o !== null) o.return = a;
      else
        for (o = a; o !== null; ) {
          if (o === t) {
            o = null;
            break;
          }
          if (a = o.sibling, a !== null) {
            a.return = o.return, o = a;
            break;
          }
          o = o.return;
        }
      a = o;
    }
  }
  function Pn(t, e, l, n) {
    t = null;
    for (var a = e, i = !1; a !== null; ) {
      if (!i) {
        if ((a.flags & 524288) !== 0) i = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var o = a.alternate;
        if (o === null) throw Error(f(387));
        if (o = o.memoizedProps, o !== null) {
          var m = a.type;
          Le(a.pendingProps.value, o.value) || (t !== null ? t.push(m) : t = [m]);
        }
      } else if (a === Xi.current) {
        if (o = a.alternate, o === null) throw Error(f(387));
        o.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(hu) : t = [hu]);
      }
      a = a.return;
    }
    return t !== null && pr(
      e,
      t,
      l,
      n
    ), e.flags |= 262144, t !== null;
  }
  function df(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Le(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ta(t) {
    In = t, Jl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function he(t) {
    return vh(In, t);
  }
  function _f(t, e) {
    return In === null && ta(t), vh(t, e);
  }
  function vh(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, Jl === null) {
      if (t === null) throw Error(f(308));
      Jl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Jl = Jl.next = e;
    return l;
  }
  var oy = typeof AbortController < "u" ? AbortController : function() {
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
  }, hy = _.unstable_scheduleCallback, dy = _.unstable_NormalPriority, Wt = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Sr() {
    return {
      controller: new oy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Lu(t) {
    t.refCount--, t.refCount === 0 && hy(dy, function() {
      t.controller.abort();
    });
  }
  function yh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var n = e[t];
        l.indexOf(n) === -1 && l.push(n);
      }
    }
  }
  var Qu = null;
  function _y(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Zu = null, Tr = 0, ea = 0, Va = null;
  function my(t, e) {
    if (Zu === null) {
      var l = Zu = [];
      Tr = 0, ea = Bs(), Va = {
        status: "pending",
        value: void 0,
        then: function(n) {
          l.push(n);
        }
      };
    }
    return Tr++, e.then(gh, gh), e;
  }
  function gh() {
    if (--Tr === 0 && (Qu = null, Zu !== null)) {
      Va !== null && (Va.status = "fulfilled");
      var t = Zu;
      Zu = null, ea = 0, Va = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function vy(t, e) {
    var l = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        l.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = e;
        for (var a = 0; a < l.length; a++) (0, l[a])(e);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < l.length; a++)
          (0, l[a])(void 0);
      }
    ), n;
  }
  var ph = P.S;
  P.S = function(t, e) {
    if (o_ = we(), typeof e == "object" && e !== null && typeof e.then == "function" && my(t, e), Qu !== null)
      for (var l = iu; l !== null; )
        yh(l, Qu), l = l.next;
    if (l = t.types, l !== null) {
      for (var n = iu; n !== null; )
        yh(n, l), n = n.next;
      if (ea !== 0) {
        n = Qu, n === null && (n = Qu = []);
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.indexOf(i) === -1 && n.push(i);
        }
      }
    }
    ph !== null && ph(t, e);
  };
  var la = bl(null);
  function br() {
    var t = la.current;
    return t !== null ? t : Ut.pooledCache;
  }
  function mf(t, e) {
    e === null ? qt(la, la.current) : qt(la, e.pool);
  }
  function Sh() {
    var t = br();
    return t === null ? null : { parent: Wt._currentValue, pool: t };
  }
  var La = Error(f(460)), Er = Error(f(474)), vf = Error(f(542)), yf = { then: function() {
  } };
  function Th(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function bh(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Ol, Ol), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Oh(t), t === void 0 && !("reason" in e) ? Error(f(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Ol, Ol);
        else {
          if (t = Ut, t !== null && 100 < t.shellSuspendCounter)
            throw Error(f(482));
          t = e, t.status = "pending", t.then(
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (e.status === "pending") {
                var a = e;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Oh(t), t;
        }
        throw aa = e, La;
    }
  }
  function na(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (aa = l, La) : l;
    }
  }
  var aa = null;
  function Eh() {
    if (aa === null) throw Error(f(459));
    var t = aa;
    return aa = null, t;
  }
  function Oh(t) {
    if (t === La || t === vf)
      throw Error(f(483));
  }
  var Qa = null, Ku = 0;
  function gf(t) {
    var e = Ku;
    return Ku += 1, Qa === null && (Qa = []), bh(Qa, t, e);
  }
  function mn(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function pf(t, e) {
    throw e.$$typeof === H ? Error(f(525)) : (t = Object.prototype.toString.call(e), Error(
      f(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function zh(t) {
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
    function a(A, E) {
      return A = Zl(A, E), A.index = 0, A.sibling = null, A;
    }
    function i(A, E, x) {
      return A.index = x, t ? (x = A.alternate, x !== null ? (x = x.index, x < E ? (A.flags |= 2, E) : x) : (A.flags |= 134217730, E)) : (A.flags |= 1048576, E);
    }
    function o(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, E, x, Y) {
      return E === null || E.tag !== 6 ? (E = dr(x, A.mode, Y), E.return = A, E) : (E = a(E, x), E.return = A, E);
    }
    function S(A, E, x, Y) {
      var W = x.type;
      return W === et ? (A = R(
        A,
        E,
        x.props.children,
        Y,
        x.key
      ), mn(A, x), A) : E !== null && (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === vt && na(W) === E.type) ? (E = a(E, x.props), mn(E, x), E.return = A, E) : (E = cf(
        x.type,
        x.key,
        x.props,
        null,
        A.mode,
        Y
      ), mn(E, x), E.return = A, E);
    }
    function M(A, E, x, Y) {
      return E === null || E.tag !== 4 || E.stateNode.containerInfo !== x.containerInfo || E.stateNode.implementation !== x.implementation ? (E = _r(x, A.mode, Y), E.return = A, E) : (E = a(E, x.children || []), E.return = A, E);
    }
    function R(A, E, x, Y, W) {
      return E === null || E.tag !== 7 ? (E = Wn(
        x,
        A.mode,
        Y,
        W
      ), E.return = A, E) : (E = a(E, x), E.return = A, E);
    }
    function q(A, E, x) {
      if (typeof E == "string" && E !== "" || typeof E == "number" || typeof E == "bigint")
        return E = dr(
          "" + E,
          A.mode,
          x
        ), E.return = A, E;
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case X:
            return x = cf(
              E.type,
              E.key,
              E.props,
              null,
              A.mode,
              x
            ), mn(x, E), x.return = A, x;
          case F:
            return E = _r(
              E,
              A.mode,
              x
            ), E.return = A, E;
          case vt:
            return E = na(E), q(A, E, x);
        }
        if (zt(E) || nt(E))
          return E = Wn(
            E,
            A.mode,
            x,
            null
          ), E.return = A, E;
        if (typeof E.then == "function")
          return q(A, gf(E), x);
        if (E.$$typeof === rt)
          return q(
            A,
            _f(A, E),
            x
          );
        pf(A, E);
      }
      return null;
    }
    function z(A, E, x, Y) {
      var W = E !== null ? E.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return W !== null ? null : m(A, E, "" + x, Y);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case X:
            return x.key === W ? S(A, E, x, Y) : null;
          case F:
            return x.key === W ? M(A, E, x, Y) : null;
          case vt:
            return x = na(x), z(A, E, x, Y);
        }
        if (zt(x) || nt(x))
          return W !== null ? null : R(A, E, x, Y, null);
        if (typeof x.then == "function")
          return z(
            A,
            E,
            gf(x),
            Y
          );
        if (x.$$typeof === rt)
          return z(
            A,
            E,
            _f(A, x),
            Y
          );
        pf(A, x);
      }
      return null;
    }
    function N(A, E, x, Y, W) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return A = A.get(x) || null, m(E, A, "" + Y, W);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case X:
            return A = A.get(
              Y.key === null ? x : Y.key
            ) || null, S(E, A, Y, W);
          case F:
            return A = A.get(
              Y.key === null ? x : Y.key
            ) || null, M(E, A, Y, W);
          case vt:
            return Y = na(Y), N(
              A,
              E,
              x,
              Y,
              W
            );
        }
        if (zt(Y) || nt(Y))
          return A = A.get(x) || null, R(E, A, Y, W, null);
        if (typeof Y.then == "function")
          return N(
            A,
            E,
            x,
            gf(Y),
            W
          );
        if (Y.$$typeof === rt)
          return N(
            A,
            E,
            x,
            _f(E, Y),
            W
          );
        pf(E, Y);
      }
      return null;
    }
    function K(A, E, x, Y) {
      for (var W = null, gt = null, tt = E, ut = E = 0, Pt = null; tt !== null && ut < x.length; ut++) {
        tt.index > ut ? (Pt = tt, tt = null) : Pt = tt.sibling;
        var Tt = z(
          A,
          tt,
          x[ut],
          Y
        );
        if (Tt === null) {
          tt === null && (tt = Pt);
          break;
        }
        t && tt && Tt.alternate === null && e(A, tt), E = i(Tt, E, ut), gt === null ? W = Tt : gt.sibling = Tt, gt = Tt, tt = Pt;
      }
      if (ut === x.length)
        return l(A, tt), ht && Kl(A, ut), W;
      if (tt === null) {
        for (; ut < x.length; ut++)
          tt = q(A, x[ut], Y), tt !== null && (E = i(
            tt,
            E,
            ut
          ), gt === null ? W = tt : gt.sibling = tt, gt = tt);
        return ht && Kl(A, ut), W;
      }
      for (tt = n(tt); ut < x.length; ut++)
        Pt = N(
          tt,
          A,
          ut,
          x[ut],
          Y
        ), Pt !== null && (t && (Tt = Pt.alternate, Tt !== null && tt.delete(Tt.key === null ? ut : Tt.key)), E = i(
          Pt,
          E,
          ut
        ), gt === null ? W = Pt : gt.sibling = Pt, gt = Pt);
      return t && tt.forEach(function(Hn) {
        return e(A, Hn);
      }), ht && Kl(A, ut), W;
    }
    function $(A, E, x, Y) {
      if (x == null) throw Error(f(151));
      for (var W = null, gt = null, tt = E, ut = E = 0, Pt = null, Tt = x.next(); tt !== null && !Tt.done; ut++, Tt = x.next()) {
        tt.index > ut ? (Pt = tt, tt = null) : Pt = tt.sibling;
        var Hn = z(A, tt, Tt.value, Y);
        if (Hn === null) {
          tt === null && (tt = Pt);
          break;
        }
        t && tt && Hn.alternate === null && e(A, tt), E = i(Hn, E, ut), gt === null ? W = Hn : gt.sibling = Hn, gt = Hn, tt = Pt;
      }
      if (Tt.done)
        return l(A, tt), ht && Kl(A, ut), W;
      if (tt === null) {
        for (; !Tt.done; ut++, Tt = x.next())
          Tt = q(A, Tt.value, Y), Tt !== null && (E = i(Tt, E, ut), gt === null ? W = Tt : gt.sibling = Tt, gt = Tt);
        return ht && Kl(A, ut), W;
      }
      for (tt = n(tt); !Tt.done; ut++, Tt = x.next())
        Tt = N(tt, A, ut, Tt.value, Y), Tt !== null && (t && (Pt = Tt.alternate, Pt !== null && tt.delete(
          Pt.key === null ? ut : Pt.key
        )), E = i(Tt, E, ut), gt === null ? W = Tt : gt.sibling = Tt, gt = Tt);
      return t && tt.forEach(function(Wg) {
        return e(A, Wg);
      }), ht && Kl(A, ut), W;
    }
    function ot(A, E, x, Y) {
      if (typeof x == "object" && x !== null && x.type === et && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case X:
            t: {
              for (var W = x.key; E !== null; ) {
                if (E.key === W) {
                  if (W = x.type, W === et) {
                    if (E.tag === 7) {
                      l(
                        A,
                        E.sibling
                      ), Y = a(
                        E,
                        x.props.children
                      ), mn(Y, x), Y.return = A, A = Y;
                      break t;
                    }
                  } else if (E.elementType === W || typeof W == "object" && W !== null && W.$$typeof === vt && na(W) === E.type) {
                    l(
                      A,
                      E.sibling
                    ), Y = a(E, x.props), mn(Y, x), Y.return = A, A = Y;
                    break t;
                  }
                  l(A, E);
                  break;
                } else e(A, E);
                E = E.sibling;
              }
              x.type === et ? (Y = Wn(
                x.props.children,
                A.mode,
                Y,
                x.key
              ), mn(Y, x), Y.return = A, A = Y) : (Y = cf(
                x.type,
                x.key,
                x.props,
                null,
                A.mode,
                Y
              ), mn(Y, x), Y.return = A, A = Y);
            }
            return o(A);
          case F:
            t: {
              for (W = x.key; E !== null; ) {
                if (E.key === W)
                  if (E.tag === 4 && E.stateNode.containerInfo === x.containerInfo && E.stateNode.implementation === x.implementation) {
                    l(
                      A,
                      E.sibling
                    ), Y = a(E, x.children || []), Y.return = A, A = Y;
                    break t;
                  } else {
                    l(A, E);
                    break;
                  }
                else e(A, E);
                E = E.sibling;
              }
              Y = _r(x, A.mode, Y), Y.return = A, A = Y;
            }
            return o(A);
          case vt:
            return x = na(x), ot(
              A,
              E,
              x,
              Y
            );
        }
        if (zt(x))
          return K(
            A,
            E,
            x,
            Y
          );
        if (nt(x)) {
          if (W = nt(x), typeof W != "function") throw Error(f(150));
          return x = W.call(x), $(
            A,
            E,
            x,
            Y
          );
        }
        if (typeof x.then == "function")
          return ot(
            A,
            E,
            gf(x),
            Y
          );
        if (x.$$typeof === rt)
          return ot(
            A,
            E,
            _f(A, x),
            Y
          );
        pf(A, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, E !== null && E.tag === 6 ? (l(A, E.sibling), Y = a(E, x), Y.return = A, A = Y) : (l(A, E), Y = dr(x, A.mode, Y), Y.return = A, A = Y), o(A)) : l(A, E);
    }
    return function(A, E, x, Y) {
      try {
        Ku = 0;
        var W = ot(
          A,
          E,
          x,
          Y
        );
        return Qa = null, W;
      } catch (tt) {
        if (tt === La || tt === vf) throw tt;
        var gt = De(29, tt, null, A.mode);
        return gt.lanes = Y, gt.return = A, gt;
      } finally {
      }
    };
  }
  var ua = zh(!0), Ah = zh(!1), vn = !1;
  function Or(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function zr(t, e) {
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
      var a = n.pending;
      return a === null ? e.next = e : (e.next = a.next, a.next = e), n.pending = e, e = ff(t), rh(t, null, l), e;
    }
    return uf(t, n, e, l), ff(t);
  }
  function Ju(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, d0(t, l);
    }
  }
  function Ar(t, e) {
    var l = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, l === n)) {
      var a = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? a = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? a = i = e : i = i.next = e;
      } else a = i = e;
      l = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: i,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var Mr = !1;
  function Fu() {
    if (Mr) {
      var t = Va;
      if (t !== null) throw t;
    }
  }
  function ku(t, e, l, n) {
    Mr = !1;
    var a = t.updateQueue;
    vn = !1;
    var i = a.firstBaseUpdate, o = a.lastBaseUpdate, m = a.shared.pending;
    if (m !== null) {
      a.shared.pending = null;
      var S = m, M = S.next;
      S.next = null, o === null ? i = M : o.next = M, o = S;
      var R = t.alternate;
      R !== null && (R = R.updateQueue, m = R.lastBaseUpdate, m !== o && (m === null ? R.firstBaseUpdate = M : m.next = M, R.lastBaseUpdate = S));
    }
    if (i !== null) {
      var q = a.baseState;
      o = 0, R = M = S = null, m = i;
      do {
        var z = m.lane & -536870913, N = z !== m.lane;
        if (N ? (yt & z) === z : (n & z) === z) {
          z !== 0 && z === ea && (Mr = !0), R !== null && (R = R.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          t: {
            var K = t, $ = m;
            z = e;
            var ot = l;
            switch ($.tag) {
              case 1:
                if (K = $.payload, typeof K == "function") {
                  q = K.call(ot, q, z);
                  break t;
                }
                q = K;
                break t;
              case 3:
                K.flags = K.flags & -65537 | 128;
              case 0:
                if (K = $.payload, z = typeof K == "function" ? K.call(ot, q, z) : K, z == null) break t;
                q = B({}, q, z);
                break t;
              case 2:
                vn = !0;
            }
          }
          z = m.callback, z !== null && (t.flags |= 64, N && (t.flags |= 8192), N = a.callbacks, N === null ? a.callbacks = [z] : N.push(z));
        } else
          N = {
            lane: z,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, R === null ? (M = R = N, S = q) : R = R.next = N, o |= z;
        if (m = m.next, m === null) {
          if (m = a.shared.pending, m === null)
            break;
          N = m, m = N.next, N.next = null, a.lastBaseUpdate = N, a.shared.pending = null;
        }
      } while (!0);
      R === null && (S = q), a.baseState = S, a.firstBaseUpdate = M, a.lastBaseUpdate = R, i === null && (a.shared.lanes = 0), zn |= o, t.lanes = o, t.memoizedState = q;
    }
  }
  function Mh(t, e) {
    if (typeof t != "function")
      throw Error(f(191, t));
    t.call(e);
  }
  function Dh(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        Mh(l[t], e);
  }
  var pn = bl(null), Sf = bl(0);
  function xh(t, e) {
    t = Pl, qt(Sf, t), qt(pn, e), Pl = t | e.baseLanes;
  }
  function Dr() {
    qt(Sf, Pl), qt(pn, pn.current);
  }
  function xr() {
    Pl = Sf.current, se(pn), se(Sf);
  }
  var de = bl(null), pe = null;
  function Sn(t) {
    var e = t.alternate;
    qt(_e, _e.current & 1), qt(de, t), pe === null && (e === null || pn.current !== null || e.memoizedState !== null) && (pe = t);
  }
  function Nr(t) {
    qt(_e, _e.current), qt(de, t), pe === null && (pe = t);
  }
  function Nh(t) {
    t.tag === 22 ? (qt(_e, _e.current), qt(de, t), pe === null && (pe = t)) : Tn();
  }
  function Tn() {
    qt(_e, _e.current), qt(de, de.current);
  }
  function Qe(t) {
    se(de), pe === t && (pe = null), se(_e);
  }
  var _e = bl(0);
  function Wu(t, e) {
    qt(de, de.current), qt(_e, e);
  }
  function Cr(t) {
    se(_e), se(de), pe === t && (pe = null);
  }
  function Tf(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ps(l) || to(l)))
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
  var kl = 0, st = null, Ct = null, $t = null, bf = !1, Za = !1, ia = !1, Ef = 0, $u = 0, Ka = null, yy = 0;
  function Zt() {
    throw Error(f(321));
  }
  function Rr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Le(t[l], e[l])) return !1;
    return !0;
  }
  function Ur(t, e, l, n, a, i) {
    return kl = i, st = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, P.H = t === null || t.memoizedState === null ? dd : _d, ia = !1, i = l(n, a), ia = !1, Za && (i = Rh(
      e,
      l,
      n,
      a
    )), Ch(t), i;
  }
  function Ch(t) {
    P.H = Nf;
    var e = Ct !== null && Ct.next !== null;
    if (kl = 0, $t = Ct = st = null, bf = !1, $u = 0, Ka = null, e) throw Error(f(300));
    t === null || It || (t = t.dependencies, t !== null && df(t) && (It = !0));
  }
  function Rh(t, e, l, n) {
    st = t;
    var a = 0;
    do {
      if (Za && (Ka = null), $u = 0, Za = !1, 25 <= a) throw Error(f(301));
      if (a += 1, $t = Ct = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      P.H = zy, i = e(l, n);
    } while (Za);
    return i;
  }
  function gy() {
    var t = P.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Iu(e) : e, t = t.useState()[0], (Ct !== null ? Ct.memoizedState : null) !== t && (st.flags |= 1024), e;
  }
  function Hr() {
    var t = Ef !== 0;
    return Ef = 0, t;
  }
  function Yr(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function qr(t) {
    if (bf) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      bf = !1;
    }
    kl = 0, $t = Ct = st = null, Za = !1, $u = Ef = 0, Ka = null;
  }
  function Ee() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return $t === null ? st.memoizedState = $t = t : $t = $t.next = t, $t;
  }
  function Ft() {
    if (Ct === null) {
      var t = st.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ct.next;
    var e = $t === null ? st.memoizedState : $t.next;
    if (e !== null)
      $t = e, Ct = t;
    else {
      if (t === null)
        throw st.alternate === null ? Error(f(467)) : Error(f(310));
      Ct = t, t = {
        memoizedState: Ct.memoizedState,
        baseState: Ct.baseState,
        baseQueue: Ct.baseQueue,
        queue: Ct.queue,
        next: null
      }, $t === null ? st.memoizedState = $t = t : $t = $t.next = t;
    }
    return $t;
  }
  function Of() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Iu(t) {
    var e = $u;
    return $u += 1, Ka === null && (Ka = []), t = bh(Ka, t, e), e = st, ($t === null ? e.memoizedState : $t.next) === null && (e = e.alternate, P.H = e === null || e.memoizedState === null ? dd : _d), t;
  }
  function zf(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Iu(t);
      if (t.$$typeof === V) return;
      if (t.$$typeof === rt) return he(t);
    }
    throw Error(f(438, String(t)));
  }
  function Br(t) {
    var e = null, l = st.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var n = st.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (e = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Of(), st.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), n = 0; n < t; n++)
        l[n] = Tl;
    return e.index++, l;
  }
  function Wl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Af(t) {
    var e = Ft();
    return Xr(e, Ct, t);
  }
  function Xr(t, e, l) {
    var n = t.queue;
    if (n === null) throw Error(f(311));
    n.lastRenderedReducer = l;
    var a = t.baseQueue, i = n.pending;
    if (i !== null) {
      if (a !== null) {
        var o = a.next;
        a.next = i.next, i.next = o;
      }
      e.baseQueue = a = i, n.pending = null;
    }
    if (i = t.baseState, a === null) t.memoizedState = i;
    else {
      e = a.next;
      var m = o = null, S = null, M = e, R = !1;
      do {
        var q = M.lane & -536870913;
        if (q !== M.lane ? (yt & q) === q : (kl & q) === q) {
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
            }), q === ea && (R = !0);
          else if ((kl & z) === z) {
            M = M.next, z === ea && (R = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: M.revertLane,
              gesture: null,
              action: M.action,
              hasEagerState: M.hasEagerState,
              eagerState: M.eagerState,
              next: null
            }, S === null ? (m = S = q, o = i) : S = S.next = q, st.lanes |= z, zn |= z;
          q = M.action, ia && l(i, q), i = M.hasEagerState ? M.eagerState : l(i, q);
        } else
          z = {
            lane: q,
            revertLane: M.revertLane,
            gesture: M.gesture,
            action: M.action,
            hasEagerState: M.hasEagerState,
            eagerState: M.eagerState,
            next: null
          }, S === null ? (m = S = z, o = i) : S = S.next = z, st.lanes |= q, zn |= q;
        M = M.next;
      } while (M !== null && M !== e);
      if (S === null ? o = i : S.next = m, !Le(i, t.memoizedState) && (It = !0, R && (l = Va, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = o, t.baseQueue = S, n.lastRenderedState = i;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function wr(t) {
    var e = Ft(), l = e.queue;
    if (l === null) throw Error(f(311));
    l.lastRenderedReducer = t;
    var n = l.dispatch, a = l.pending, i = e.memoizedState;
    if (a !== null) {
      l.pending = null;
      var o = a = a.next;
      do
        i = t(i, o.action), o = o.next;
      while (o !== a);
      Le(i, e.memoizedState) || (It = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, n];
  }
  function Uh(t, e, l) {
    var n = st, a = Ft(), i = ht;
    if (i) {
      if (l === void 0) throw Error(f(407));
      l = l();
    } else l = e();
    var o = !Le(
      (Ct || a).memoizedState,
      l
    );
    if (o && (a.memoizedState = l, It = !0), a = a.queue, Vr(qh.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== e || o || $t !== null && ($t.memoizedState.tag & 1) !== 0, Ja(
      t ? 9 : 8,
      { destroy: void 0 },
      Yh.bind(null, n, a, l, e),
      null
    ), t) {
      if (n.flags |= 2048, Ut === null) throw Error(f(349));
      i || (kl & 127) !== 0 || Hh(n, e, l);
    }
    return l;
  }
  function Hh(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = st.updateQueue, e === null ? (e = Of(), st.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Yh(t, e, l, n) {
    e.value = l, e.getSnapshot = n, Bh(e) && Xh(t);
  }
  function qh(t, e, l) {
    return l(function() {
      Bh(e) && Xh(t);
    });
  }
  function Bh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Le(t, l);
    } catch {
      return !0;
    }
  }
  function Xh(t) {
    var e = kn(t, 2);
    e !== null && Re(e, t, 2);
  }
  function Gr(t) {
    var e = Ee();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ia) {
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
  function wh(t, e, l, n) {
    return t.baseState = l, Xr(
      t,
      Ct,
      typeof n == "function" ? n : Wl
    );
  }
  function py(t, e, l, n, a) {
    if (xf(t)) throw Error(f(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: a,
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
    var l = e.action, n = e.payload, a = t.state;
    if (e.isTransition) {
      var i = P.T, o = {};
      o.types = i !== null ? i.types : null, P.T = o;
      try {
        var m = l(a, n), S = P.S;
        S !== null && S(o, m), jh(t, e, m);
      } catch (M) {
        jr(t, e, M);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), P.T = i;
      }
    } else
      try {
        i = l(a, n), jh(t, e, i);
      } catch (M) {
        jr(t, e, M);
      }
  }
  function jh(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(n) {
        Vh(t, e, n);
      },
      function(n) {
        return jr(t, e, n);
      }
    ) : Vh(t, e, l);
  }
  function Vh(t, e, l) {
    e.status = "fulfilled", e.value = l, Lh(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Gh(t, l)));
  }
  function jr(t, e, l) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        e.status = "rejected", e.reason = l, Lh(e), e = e.next;
      while (e !== n);
    }
    t.action = null;
  }
  function Lh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Qh(t, e) {
    return e;
  }
  function Zh(t, e) {
    if (ht) {
      var l = Ut.formState;
      if (l !== null) {
        t: {
          var n = st;
          if (ht) {
            if (Bt) {
              e: {
                for (var a = Bt, i = cl; a.nodeType !== 8; ) {
                  if (!i) {
                    a = null;
                    break e;
                  }
                  if (a = sl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break e;
                  }
                }
                i = a.data, a = i === "F!" || i === "F" ? a : null;
              }
              if (a) {
                Bt = sl(
                  a.nextSibling
                ), n = a.data === "F!";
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
    return l = Ee(), l.memoizedState = l.baseState = e, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Qh,
      lastRenderedState: e
    }, l.queue = n, l = sd.bind(
      null,
      st,
      n
    ), n.dispatch = l, n = Gr(!1), i = Jr.bind(
      null,
      st,
      !1,
      n.queue
    ), n = Ee(), a = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, l = py.bind(
      null,
      st,
      a,
      i,
      l
    ), a.dispatch = l, n.memoizedState = t, [e, l, !1];
  }
  function Kh(t) {
    var e = Ft();
    return Jh(e, Ct, t);
  }
  function Jh(t, e, l) {
    if (e = Xr(
      t,
      e,
      Qh
    )[0], t = Af(Wl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var n = Iu(e);
      } catch (o) {
        throw o === La ? vf : o;
      }
    else n = e;
    e = Ft();
    var a = e.queue, i = a.dispatch;
    return l !== e.memoizedState && (st.flags |= 2048, Ja(
      9,
      { destroy: void 0 },
      Sy.bind(null, a, l),
      null
    )), [n, i, t];
  }
  function Sy(t, e) {
    t.action = e;
  }
  function Fh(t) {
    var e = Ft(), l = Ct;
    if (l !== null)
      return Jh(e, l, t);
    Ft(), e = e.memoizedState, l = Ft();
    var n = l.queue.dispatch;
    return l.memoizedState = t, [e, n, !1];
  }
  function Ja(t, e, l, n) {
    return t = { tag: t, create: l, deps: n, inst: e, next: null }, e = st.updateQueue, e === null && (e = Of(), st.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (n = l.next, l.next = t, t.next = n, e.lastEffect = t), t;
  }
  function kh() {
    return Ft().memoizedState;
  }
  function Mf(t, e, l, n) {
    var a = Ee();
    st.flags |= t, a.memoizedState = Ja(
      1 | e,
      { destroy: void 0 },
      l,
      n === void 0 ? null : n
    );
  }
  function Df(t, e, l, n) {
    var a = Ft();
    n = n === void 0 ? null : n;
    var i = a.memoizedState.inst;
    Ct !== null && n !== null && Rr(n, Ct.memoizedState.deps) ? a.memoizedState = Ja(e, i, l, n) : (st.flags |= t, a.memoizedState = Ja(
      1 | e,
      i,
      l,
      n
    ));
  }
  function Wh(t, e) {
    Mf(8390656, 8, t, e);
  }
  function Vr(t, e) {
    Df(2048, 8, t, e);
  }
  function Ty(t) {
    st.flags |= 4;
    var e = st.updateQueue;
    if (e === null)
      e = Of(), st.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function $h(t) {
    var e = Ft().memoizedState;
    return Ty({ ref: e, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(f(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Ih(t, e) {
    return Df(4, 2, t, e);
  }
  function Ph(t, e) {
    return Df(4, 4, t, e);
  }
  function td(t, e) {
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
  function ed(t, e, l) {
    l = l != null ? l.concat([t]) : null, Df(4, 4, td.bind(null, e, t), l);
  }
  function Lr() {
  }
  function ld(t, e) {
    var l = Ft();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    return e !== null && Rr(e, n[1]) ? n[0] : (l.memoizedState = [t, e], t);
  }
  function nd(t, e) {
    var l = Ft();
    e = e === void 0 ? null : e;
    var n = l.memoizedState;
    if (e !== null && Rr(e, n[1]))
      return n[0];
    if (n = t(), ia) {
      cn(!0);
      try {
        t();
      } finally {
        cn(!1);
      }
    }
    return l.memoizedState = [n, e], n;
  }
  function Qr(t, e, l) {
    return l === void 0 || (kl & 1073741824) !== 0 && (yt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = d_(), st.lanes |= t, zn |= t, l);
  }
  function ad(t, e, l, n) {
    return Le(l, e) ? l : pn.current !== null ? (t = Qr(t, l, n), Le(t, e) || (It = !0), t) : (kl & 106) === 0 || (kl & 1073741824) !== 0 && (yt & 261930) === 0 ? (It = !0, t.memoizedState = l) : (t = d_(), st.lanes |= t, zn |= t, e);
  }
  function ud(t, e, l, n, a) {
    var i = it.p;
    it.p = i !== 0 && 8 > i ? i : 8;
    var o = P.T, m = {};
    m.types = o !== null ? o.types : null, P.T = m, Jr(t, !1, e, l);
    try {
      var S = a(), M = P.S;
      if (M !== null && M(m, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var R = vy(
          S,
          n
        );
        Pu(
          t,
          e,
          R,
          Fe(t)
        );
      } else
        Pu(
          t,
          e,
          n,
          Fe(t)
        );
    } catch (q) {
      Pu(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: q },
        Fe()
      );
    } finally {
      it.p = i, o !== null && m.types !== null && (o.types = m.types), P.T = o;
    }
  }
  function by() {
  }
  function Zr(t, e, l, n) {
    if (t.tag !== 5) throw Error(f(476));
    var a = id(t).queue;
    ud(
      t,
      a,
      e,
      wl,
      l === null ? by : function() {
        return fd(t), l(n);
      }
    );
  }
  function id(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: wl,
      baseState: wl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Wl,
        lastRenderedState: wl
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
  function fd(t) {
    var e = id(t);
    e.next === null && (e = t.alternate.memoizedState), Pu(
      t,
      e.next.queue,
      {},
      Fe()
    );
  }
  function Kr() {
    return he(hu);
  }
  function cd() {
    return Ft().memoizedState;
  }
  function rd() {
    return Ft().memoizedState;
  }
  function Ey(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Fe();
          t = yn(l);
          var n = gn(e, t, l);
          n !== null && (Re(n, e, l), Ju(n, e, l)), e = { cache: Sr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Oy(t, e, l) {
    var n = Fe();
    l = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xf(t) ? od(e, l) : (l = or(t, e, l, n), l !== null && (Re(l, t, n), hd(l, e, n)));
  }
  function sd(t, e, l) {
    var n = Fe();
    Pu(t, e, l, n);
  }
  function Pu(t, e, l, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (xf(t)) od(e, a);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var o = e.lastRenderedState, m = i(o, l);
          if (a.hasEagerState = !0, a.eagerState = m, Le(m, o))
            return uf(t, e, a, 0), Ut === null && af(), !1;
        } catch {
        } finally {
        }
      if (l = or(t, e, a, n), l !== null)
        return Re(l, t, n), hd(l, e, n), !0;
    }
    return !1;
  }
  function Jr(t, e, l, n) {
    if (n = {
      lane: 2,
      revertLane: Bs(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, xf(t)) {
      if (e) throw Error(f(479));
    } else
      e = or(
        t,
        l,
        n,
        2
      ), e !== null && Re(e, t, 2);
  }
  function xf(t) {
    var e = t.alternate;
    return t === st || e !== null && e === st;
  }
  function od(t, e) {
    Za = bf = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function hd(t, e, l) {
    if ((l & 4194048) !== 0) {
      var n = e.lanes;
      n &= t.pendingLanes, l |= n, e.lanes = l, d0(t, l);
    }
  }
  var Nf = {
    readContext: he,
    use: zf,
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
  }, dd = {
    readContext: he,
    use: zf,
    useCallback: function(t, e) {
      return Ee().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: he,
    useEffect: Wh,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, Mf(
        4194308,
        4,
        td.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return Mf(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Mf(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = Ee();
      e = e === void 0 ? null : e;
      var n = t();
      if (ia) {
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
      var n = Ee();
      if (l !== void 0) {
        var a = l(e);
        if (ia) {
          cn(!0);
          try {
            l(e);
          } finally {
            cn(!1);
          }
        }
      } else a = e;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = Oy.bind(
        null,
        st,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var e = Ee();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Gr(t);
      var e = t.queue, l = sd.bind(null, st, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: Lr,
    useDeferredValue: function(t, e) {
      var l = Ee();
      return Qr(l, t, e);
    },
    useTransition: function() {
      var t = Gr(!1);
      return t = ud.bind(
        null,
        st,
        t.queue,
        !0,
        !1
      ), Ee().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var n = st, a = Ee();
      if (ht) {
        if (l === void 0)
          throw Error(f(407));
        l = l();
      } else {
        if (l = e(), Ut === null)
          throw Error(f(349));
        (yt & 127) !== 0 || Hh(n, e, l);
      }
      a.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return a.queue = i, Wh(qh.bind(null, n, i, t), [
        t
      ]), n.flags |= 2048, Ja(
        9,
        { destroy: void 0 },
        Yh.bind(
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
      var t = Ee(), e = Ut.identifierPrefix;
      if (ht) {
        var l = Al, n = zl;
        l = (n & ~(1 << 32 - je(n) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Ef++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = yy++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Kr,
    useFormState: Zh,
    useActionState: Zh,
    useOptimistic: function(t) {
      var e = Ee();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = Jr.bind(
        null,
        st,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: Br,
    useCacheRefresh: function() {
      return Ee().memoizedState = Ey.bind(
        null,
        st
      );
    },
    useEffectEvent: function(t) {
      var e = Ee(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((At & 2) !== 0)
          throw Error(f(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, _d = {
    readContext: he,
    use: zf,
    useCallback: ld,
    useContext: he,
    useEffect: Vr,
    useImperativeHandle: ed,
    useInsertionEffect: Ih,
    useLayoutEffect: Ph,
    useMemo: nd,
    useReducer: Af,
    useRef: kh,
    useState: function() {
      return Af(Wl);
    },
    useDebugValue: Lr,
    useDeferredValue: function(t, e) {
      var l = Ft();
      return ad(
        l,
        Ct.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Af(Wl)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Iu(t),
        e
      ];
    },
    useSyncExternalStore: Uh,
    useId: cd,
    useHostTransitionStatus: Kr,
    useFormState: Kh,
    useActionState: Kh,
    useOptimistic: function(t, e) {
      var l = Ft();
      return wh(l, Ct, t, e);
    },
    useMemoCache: Br,
    useCacheRefresh: rd,
    useEffectEvent: $h
  }, zy = {
    readContext: he,
    use: zf,
    useCallback: ld,
    useContext: he,
    useEffect: Vr,
    useImperativeHandle: ed,
    useInsertionEffect: Ih,
    useLayoutEffect: Ph,
    useMemo: nd,
    useReducer: wr,
    useRef: kh,
    useState: function() {
      return wr(Wl);
    },
    useDebugValue: Lr,
    useDeferredValue: function(t, e) {
      var l = Ft();
      return Ct === null ? Qr(l, t, e) : ad(
        l,
        Ct.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = wr(Wl)[0], e = Ft().memoizedState;
      return [
        typeof t == "boolean" ? t : Iu(t),
        e
      ];
    },
    useSyncExternalStore: Uh,
    useId: cd,
    useHostTransitionStatus: Kr,
    useFormState: Fh,
    useActionState: Fh,
    useOptimistic: function(t, e) {
      var l = Ft();
      return Ct !== null ? wh(l, Ct, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: Br,
    useCacheRefresh: rd,
    useEffectEvent: $h
  };
  function Fr(t, e, l, n) {
    e = t.memoizedState, l = l(n, e), l = l == null ? e : B({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var kr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var n = Fe(), a = yn(n);
      a.payload = e, l != null && (a.callback = l), e = gn(t, a, n), e !== null && (Re(e, t, n), Ju(e, t, n));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var n = Fe(), a = yn(n);
      a.tag = 1, a.payload = e, l != null && (a.callback = l), e = gn(t, a, n), e !== null && (Re(e, t, n), Ju(e, t, n));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Fe(), n = yn(l);
      n.tag = 2, e != null && (n.callback = e), e = gn(t, n, l), e !== null && (Re(e, t, l), Ju(e, t, l));
    }
  };
  function md(t, e, l, n, a, i, o) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, i, o) : e.prototype && e.prototype.isPureReactComponent ? !wu(l, n) || !wu(a, i) : !0;
  }
  function vd(t, e, l, n) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, n), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, n), e.state !== t && kr.enqueueReplaceState(e, e.state, null);
  }
  function fa(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var n in e)
        n !== "ref" && (l[n] = e[n]);
    }
    if (t = t.defaultProps) {
      l === e && (l = B({}, l));
      for (var a in t)
        l[a] === void 0 && (l[a] = t[a]);
    }
    return l;
  }
  function yd(t) {
    nf(t);
  }
  function gd(t) {
    console.error(t);
  }
  function pd(t) {
    nf(t);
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
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Wr(t, e, l) {
    return l = yn(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Cf(t, e);
    }, l;
  }
  function Td(t) {
    return t = yn(t), t.tag = 3, t;
  }
  function bd(t, e, l, n) {
    var a = l.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var i = n.value;
      t.payload = function() {
        return a(i);
      }, t.callback = function() {
        Sd(e, l, n);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (t.callback = function() {
      Sd(e, l, n), typeof a != "function" && (An === null ? An = /* @__PURE__ */ new Set([this]) : An.add(this));
      var m = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function Ay(t, e, l, n, a) {
    if (l.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (e = l.alternate, e !== null && Pn(
        e,
        l,
        a,
        !0
      ), l = de.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return pe === null ? If() : l.alternate === null && Kt === 0 && (Kt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = a, n === yf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([n]) : e.add(n), Hs(t, n, a)), !1;
          case 22:
            return l.flags |= 65536, n === yf ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([n]) : l.add(n)), Hs(t, n, a)), !1;
        }
        throw Error(f(435, l.tag));
      }
      return Hs(t, n, a), If(), !1;
    }
    if (ht)
      return e = de.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = a, n !== vr && (t = Error(f(422), { cause: n }), Vu(ul(t, l)))) : (n !== vr && (e = Error(f(423), {
        cause: n
      }), Vu(
        ul(e, l)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = ul(n, l), a = Wr(
        t.stateNode,
        n,
        a
      ), Ar(t, a), Kt !== 4 && (Kt = 2)), !1;
    var i = Error(f(520), { cause: n });
    if (i = ul(i, l), fi === null ? fi = [i] : fi.push(i), Kt !== 4 && (Kt = 2), e === null) return !0;
    n = ul(n, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = a & -a, l.lanes |= t, t = Wr(l.stateNode, n, t), Ar(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (An === null || !An.has(i))))
            return l.flags |= 65536, a &= -a, l.lanes |= a, a = Td(a), bd(
              a,
              t,
              l,
              n
            ), Ar(l, a), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var $r = Error(f(461)), It = !1;
  function ee(t, e, l, n) {
    e.child = t === null ? Ah(e, null, l, n) : ua(
      e,
      t.child,
      l,
      n
    );
  }
  function Ed(t, e, l, n, a) {
    l = l.render;
    var i = e.ref;
    if ("ref" in n) {
      var o = {};
      for (var m in n)
        m !== "ref" && (o[m] = n[m]);
    } else o = n;
    return ta(e), n = Ur(
      t,
      e,
      l,
      o,
      i,
      a
    ), m = Hr(), t !== null && !It ? (Yr(t, e, a), $l(t, e, a)) : (ht && m && sf(e), e.flags |= 1, ee(t, e, n, a), e.child);
  }
  function Od(t, e, l, n, a) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !hr(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, zd(
        t,
        e,
        i,
        n,
        a
      )) : (t = cf(
        l.type,
        null,
        n,
        e,
        e.mode,
        a
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !us(t, a)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : wu, l(o, n) && t.ref === e.ref)
        return $l(t, e, a);
    }
    return e.flags |= 1, t = Zl(i, n), t.ref = e.ref, t.return = e, e.child = t;
  }
  function zd(t, e, l, n, a) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (wu(i, n) && t.ref === e.ref)
        if (It = !1, e.pendingProps = n = i, us(t, a))
          (t.flags & 131072) !== 0 && (It = !0);
        else
          return e.lanes = t.lanes, $l(t, e, a);
    }
    return Ir(
      t,
      e,
      l,
      n,
      a
    );
  }
  function Ad(t, e, l, n) {
    var a = n.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (n = e.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~i;
        } else n = 0, e.child = null;
        return Md(
          t,
          e,
          i,
          l,
          n
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && mf(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? xh(e, i) : Dr(), Nh(e);
      else
        return n = e.lanes = 536870912, Md(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          n
        );
    } else
      i !== null ? (mf(e, i.cachePool), xh(e, i), Tn(), e.memoizedState = null) : (t !== null && mf(e, null), Dr(), Tn());
    return ee(t, e, a, l), e.child;
  }
  function ti(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function Md(t, e, l, n, a) {
    var i = br();
    return i = i === null ? null : { parent: Wt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && mf(e, null), Dr(), Nh(e), t !== null && Pn(t, e, n, !0), e.childLanes = a, null;
  }
  function Rf(t, e) {
    return e = Uf(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Dd(t, e, l) {
    return ua(e, t.child, null, l), t = Rf(e, e.pendingProps), t.flags |= 2, Qe(e), e.memoizedState = null, t;
  }
  function My(t, e, l) {
    var n = e.pendingProps, a = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ht) {
        if (n.mode === "hidden")
          return t = Rf(e, n), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, ti(null, t);
        if (Nr(e), (t = Bt) ? (t = tm(
          t,
          cl
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = oh(t), l.return = e, e.child = l, ae = e, Bt = null)) : t = null, t === null) throw dn(e);
        return e.lanes = 536870912, null;
      }
      return Rf(e, n);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (Nr(e), a)
        if (e.flags & 256)
          e.flags &= -257, e = Dd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(f(558));
      else if (It || Pn(t, e, l, !1), a = (l & t.childLanes) !== 0, It || a) {
        if (pn.current === null) {
          if (n = Ut, n !== null && (o = _0(n, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, kn(t, o), Re(n, t, o), $r;
          If();
        }
        e = Dd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Bt = sl(o.nextSibling), ae = e, ht = !0, hn = null, cl = !1, t !== null && _h(e, t), e = Rf(e, n), e.flags |= 134221824;
      return e;
    }
    return t = Zl(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Fa(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(f(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Ir(t, e, l, n, a) {
    return ta(e), l = Ur(
      t,
      e,
      l,
      n,
      void 0,
      a
    ), n = Hr(), t !== null && !It ? (Yr(t, e, a), $l(t, e, a)) : (ht && n && sf(e), e.flags |= 1, ee(t, e, l, a), e.child);
  }
  function xd(t, e, l, n, a, i) {
    return ta(e), e.updateQueue = null, l = Rh(
      e,
      n,
      l,
      a
    ), Ch(t), n = Hr(), t !== null && !It ? (Yr(t, e, i), $l(t, e, i)) : (ht && n && sf(e), e.flags |= 1, ee(t, e, l, i), e.child);
  }
  function Nd(t, e, l, n, a) {
    if (ta(e), e.stateNode === null) {
      var i = Xa, o = l.contextType;
      typeof o == "object" && o !== null && (i = he(o)), i = new l(n, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = kr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = n, i.state = e.memoizedState, i.refs = {}, Or(e), o = l.contextType, i.context = typeof o == "object" && o !== null ? he(o) : Xa, i.state = e.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Fr(
        e,
        l,
        o,
        n
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && kr.enqueueReplaceState(i, i.state, null), ku(e, n, i, a), Fu(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !0;
    } else if (t === null) {
      i = e.stateNode;
      var m = e.memoizedProps, S = fa(l, m);
      i.props = S;
      var M = i.context, R = l.contextType;
      o = Xa, typeof R == "object" && R !== null && (o = he(R));
      var q = l.getDerivedStateFromProps;
      R = typeof q == "function" || typeof i.getSnapshotBeforeUpdate == "function", m = e.pendingProps !== m, R || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (m || M !== o) && vd(
        e,
        i,
        n,
        o
      ), vn = !1;
      var z = e.memoizedState;
      i.state = z, ku(e, n, i, a), Fu(), M = e.memoizedState, m || z !== M || vn ? (typeof q == "function" && (Fr(
        e,
        l,
        q,
        n
      ), M = e.memoizedState), (S = vn || md(
        e,
        l,
        S,
        n,
        z,
        M,
        o
      )) ? (R || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = n, e.memoizedState = M), i.props = n, i.state = M, i.context = o, n = S) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), n = !1);
    } else {
      i = e.stateNode, zr(t, e), o = e.memoizedProps, R = fa(l, o), i.props = R, q = e.pendingProps, z = i.context, M = l.contextType, S = Xa, typeof M == "object" && M !== null && (S = he(M)), m = l.getDerivedStateFromProps, (M = typeof m == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== q || z !== S) && vd(
        e,
        i,
        n,
        S
      ), vn = !1, z = e.memoizedState, i.state = z, ku(e, n, i, a), Fu();
      var N = e.memoizedState;
      o !== q || z !== N || vn || t !== null && t.dependencies !== null && df(t.dependencies) ? (typeof m == "function" && (Fr(
        e,
        l,
        m,
        n
      ), N = e.memoizedState), (R = vn || md(
        e,
        l,
        R,
        n,
        z,
        N,
        S
      ) || t !== null && t.dependencies !== null && df(t.dependencies)) ? (M || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(n, N, S), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        n,
        N,
        S
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = n, e.memoizedState = N), i.props = n, i.state = N, i.context = S, n = R) : (typeof i.componentDidUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), n = !1);
    }
    return i = n, Fa(t, e), n = (e.flags & 128) !== 0, i || n ? (i = e.stateNode, l = n && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && n ? (e.child = ua(
      e,
      t.child,
      null,
      a
    ), e.child = ua(
      e,
      null,
      l,
      a
    )) : ee(t, e, l, a), e.memoizedState = i.state, t = e.child) : t = $l(
      t,
      e,
      a
    ), t;
  }
  function Cd(t, e, l, n) {
    return $n(), e.flags |= 256, ee(t, e, l, n), e.child;
  }
  var Pr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ts(t) {
    return { baseLanes: t, cachePool: Sh() };
  }
  function es(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Je), t;
  }
  function Rd(t, e, l) {
    var n = e.pendingProps, a = !1, i = (e.flags & 128) !== 0, o;
    if ((o = i) || (o = t !== null && t.memoizedState === null ? !1 : (_e.current & 2) !== 0), o && (a = !0, e.flags &= -129), o = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ht) {
        if (a ? Sn(e) : Tn(), (t = Bt) ? (t = tm(
          t,
          cl
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: on !== null ? { id: zl, overflow: Al } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = oh(t), l.return = e, e.child = l, ae = e, Bt = null)) : t = null, t === null) throw dn(e);
        return to(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = n.children, n = n.fallback, a ? (Tn(), a = e.mode, i = Uf(
        { mode: "hidden", children: i },
        a
      ), n = Wn(
        n,
        a,
        l,
        null
      ), i.return = e, n.return = e, i.sibling = n, e.child = i, n = e.child, n.memoizedState = ts(l), n.childLanes = es(
        t,
        o,
        l
      ), e.memoizedState = Pr, ti(null, n)) : (Sn(e), ls(e, i));
    }
    var m = t.memoizedState;
    if (m !== null) {
      var S = m.dehydrated;
      if (S !== null)
        return Dy(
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
    return a ? (Tn(), a = n.fallback, i = e.mode, m = t.child, S = m.sibling, n = Zl(m, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = m.subtreeFlags & 1206910976, S !== null ? a = Zl(S, a) : (a = Wn(
      a,
      i,
      l,
      null
    ), a.flags |= 2), a.return = e, n.return = e, n.sibling = a, e.child = n, ti(null, n), n = e.child, a = t.child.memoizedState, a === null ? a = ts(l) : (i = a.cachePool, i !== null ? (m = Wt._currentValue, i = i.parent !== m ? { parent: m, pool: m } : i) : i = Sh(), a = {
      baseLanes: a.baseLanes | l,
      cachePool: i
    }), n.memoizedState = a, n.childLanes = es(
      t,
      o,
      l
    ), e.memoizedState = Pr, ti(t.child, n)) : (Sn(e), l = t.child, t = l.sibling, l = Zl(l, {
      mode: "visible",
      children: n.children
    }), l.return = e, l.sibling = null, t !== null && (o = e.deletions, o === null ? (e.deletions = [t], e.flags |= 16) : o.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function ls(t, e) {
    return e = Uf(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function Uf(t, e) {
    return t = De(22, t, null, e), t.lanes = 0, t;
  }
  function Hf(t, e, l) {
    return ua(e, t.child, null, l), t = ls(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Dy(t, e, l, n, a, i, o, m) {
    if (l)
      return e.flags & 256 ? (Sn(e), e.flags &= -257, Hf(
        t,
        e,
        m
      )) : e.memoizedState !== null ? (Tn(), e.child = t.child, e.flags |= 128, null) : (Tn(), i = a.fallback, o = e.mode, a = Uf(
        { mode: "visible", children: a.children },
        o
      ), i = Wn(
        i,
        o,
        m,
        null
      ), i.flags |= 2, a.return = e, i.return = e, a.sibling = i, e.child = a, ua(e, t.child, null, m), a = e.child, a.memoizedState = ts(m), a.childLanes = es(
        t,
        n,
        m
      ), e.memoizedState = Pr, ti(null, a));
    if (Sn(e), to(i)) {
      if (n = i.nextSibling && i.nextSibling.dataset, n) var S = n.dgst;
      return n = S, n !== "" && (a = Error(f(419)), a.stack = "", a.digest = n, Vu({ value: a, source: null, stack: null })), Hf(
        t,
        e,
        m
      );
    }
    if (It || Pn(t, e, m, !1), n = (m & t.childLanes) !== 0, It || n) {
      if (pn.current !== null)
        return Hf(
          t,
          e,
          m
        );
      if (n = Ut, n !== null && (a = _0(
        n,
        m
      ), a !== 0 && a !== o.retryLane))
        throw o.retryLane = a, kn(t, a), Re(n, t, a), $r;
      return Ps(i) || If(), Hf(
        t,
        e,
        m
      );
    }
    return Ps(i) ? (e.flags |= 192, e.child = t.child, null) : (t = o.treeContext, Bt = sl(i.nextSibling), ae = e, ht = !0, hn = null, cl = !1, t !== null && _h(e, t), e = ls(
      e,
      a.children
    ), e.flags |= 134221824, e);
  }
  function Ud(t, e, l) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), hf(t.return, e, l);
  }
  function Hd(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Tf(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function Yf(t, e, l, n, a, i) {
    var o = t.memoizedState;
    o === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: l,
      tailMode: a,
      treeForkCount: i
    } : (o.isBackwards = e, o.rendering = null, o.renderingStartTime = 0, o.last = n, o.tail = l, o.tailMode = a, o.treeForkCount = i);
  }
  function ns(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function as(t, e, l) {
    var n = e.pendingProps, a = n.revealOrder, i = n.tail;
    n = n.children;
    var o = _e.current;
    if (e.flags & 128)
      return Wu(e, o), null;
    var m = (o & 2) !== 0;
    if (m ? (o = o & 1 | 2, e.flags |= 128) : o &= 1, Wu(e, o), a === "backwards" && t !== null ? (ns(t), ee(t, e, n, l), ns(t)) : ee(t, e, n, l), n = ht ? ju : 0, !m && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Ud(t, l, e);
        else if (t.tag === 19)
          Ud(t, l, e);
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
    switch (a) {
      case "backwards":
        l = Hd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null, ns(e)), Yf(
          e,
          !0,
          a,
          null,
          i,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, a = e.child, e.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && Tf(t) === null) {
            e.child = a;
            break;
          }
          t = a.sibling, a.sibling = l, l = a, a = t;
        }
        Yf(
          e,
          !0,
          l,
          null,
          i,
          n
        );
        break;
      case "together":
        Yf(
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
        l = Hd(e.child), l === null ? (a = e.child, e.child = null) : (a = l.sibling, l.sibling = null), Yf(
          e,
          !1,
          a,
          l,
          i,
          n
        );
    }
    return e.child;
  }
  function Yd(t, e, l) {
    var n = e.pendingProps;
    return _n(e, e.type, n.value), ee(t, e, n.children, l), e.child;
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
  function us(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && df(t)));
  }
  function xy(t, e, l) {
    switch (e.tag) {
      case 3:
        wi(e, e.stateNode.containerInfo), _n(e, Wt, t.memoizedState.cache), $n();
        break;
      case 27:
      case 5:
        Rc(e);
        break;
      case 4:
        wi(e, e.stateNode.containerInfo);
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
          return e.flags |= 128, Nr(e), null;
        break;
      case 13:
        var n = e.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Sn(e), e.flags |= 128, null;
          n = Pn(
            t,
            e,
            l,
            !1
          );
          var a = e.child.childLanes;
          return n || (l & a) !== 0 ? Rd(t, e, l) : (Sn(e), t = $l(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Sn(e);
        break;
      case 19:
        if (e.flags & 128)
          return as(
            t,
            e,
            l
          );
        if (a = (t.flags & 128) !== 0, n = (l & e.childLanes) !== 0, n || (Pn(
          t,
          e,
          l,
          !1
        ), n = (l & e.childLanes) !== 0), a) {
          if (n)
            return as(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (a = e.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), Wu(e, _e.current), n) break;
        return null;
      case 22:
        return e.lanes = 0, Ad(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        _n(e, Wt, t.memoizedState.cache);
    }
    return $l(t, e, l);
  }
  function qd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        It = !0;
      else {
        if (!us(t, l) && (e.flags & 128) === 0)
          return It = !1, xy(
            t,
            e,
            l
          );
        It = (t.flags & 131072) !== 0;
      }
    else
      It = !1, ht && (e.flags & 1048576) !== 0 && dh(e, ju, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var n = e.pendingProps;
          if (t = na(e.elementType), e.type = t, typeof t == "function")
            hr(t) ? (n = fa(t, n), e.tag = 1, e = Nd(
              null,
              e,
              t,
              n,
              l
            )) : (e.tag = 0, e = Ir(
              null,
              e,
              t,
              n,
              l
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === Z) {
                e.tag = 11, e = Ed(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === St) {
                e.tag = 14, e = Od(
                  null,
                  e,
                  t,
                  n,
                  l
                );
                break t;
              } else if (a === rt) {
                e.tag = 10, e.type = t, e = Yd(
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
        return Ir(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return n = e.type, a = fa(
          n,
          e.pendingProps
        ), Nd(
          t,
          e,
          n,
          a,
          l
        );
      case 3:
        t: {
          if (wi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(f(387));
          n = e.pendingProps;
          var i = e.memoizedState;
          a = i.element, zr(t, e), ku(e, n, null, l);
          var o = e.memoizedState;
          if (n = o.cache, _n(e, Wt, n), n !== i.cache && pr(
            e,
            [Wt],
            l,
            !0
          ), Fu(), n = o.element, i.isDehydrated)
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
            } else if (n !== a) {
              a = ul(
                Error(f(424)),
                e
              ), Vu(a), e = Cd(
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
              for (Bt = sl(t.firstChild), ae = e, ht = !0, hn = null, cl = !0, l = Ah(
                e,
                null,
                n,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if ($n(), n === a) {
              e = $l(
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
        return Fa(t, e), t === null ? (l = fm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : ht || (e.stateNode = G_(
          e.type,
          e.pendingProps,
          un.current,
          e
        )) : e.memoizedState = fm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Rc(e), t === null && ht && (n = e.stateNode = nm(
          e.type,
          e.pendingProps,
          un.current
        ), ae = e, cl = !0, a = Bt, xn(e.type) ? (eo = a, Bt = sl(n.firstChild)) : Bt = a), ee(
          t,
          e,
          e.pendingProps.children,
          l
        ), Fa(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ht && ((a = n = Bt) && (n = Eg(
          n,
          e.type,
          e.pendingProps,
          cl
        ), n !== null ? (e.stateNode = n, ae = e, Bt = sl(n.firstChild), cl = !1, a = !0) : a = !1), a || dn(e)), Rc(e), a = e.type, i = e.pendingProps, o = t !== null ? t.memoizedProps : null, n = i.children, Ks(a, i) ? n = null : o !== null && Ks(a, o) && (e.flags |= 32), e.memoizedState !== null && (a = Ur(
          t,
          e,
          gy,
          null,
          null,
          l
        ), hu._currentValue = a), Fa(t, e), ee(t, e, n, l), e.child;
      case 6:
        return t === null && ht && ((t = l = Bt) && (l = Og(
          l,
          e.pendingProps,
          cl
        ), l !== null ? (e.stateNode = l, ae = e, Bt = null, t = !0) : t = !1), t || dn(e)), null;
      case 13:
        return Rd(t, e, l);
      case 4:
        return wi(
          e,
          e.stateNode.containerInfo
        ), n = e.pendingProps, t === null ? e.child = ua(
          e,
          null,
          n,
          l
        ) : ee(t, e, n, l), e.child;
      case 11:
        return Ed(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return n = e.pendingProps, Fa(t, e), ee(t, e, n, l), e.child;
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
        return Yd(t, e, l);
      case 9:
        return a = e.type._context, n = e.pendingProps.children, ta(e), a = he(a), n = n(a), e.flags |= 1, ee(t, e, n, l), e.child;
      case 14:
        return Od(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return zd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return as(t, e, l);
      case 31:
        return My(t, e, l);
      case 22:
        return Ad(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return ta(e), n = he(Wt), t === null ? (a = br(), a === null && (a = Ut, i = Sr(), a.pooledCache = i, i.refCount++, i !== null && (a.pooledCacheLanes |= l), a = i), e.memoizedState = { parent: n, cache: a }, Or(e), _n(e, Wt, a)) : ((t.lanes & l) !== 0 && (zr(t, e), ku(e, null, null, l), Fu()), a = t.memoizedState, i = e.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, e.memoizedState = a, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = a), _n(e, Wt, n)) : (n = i.cache, _n(e, Wt, n), n !== a.cache && pr(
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
        }), n = e.pendingProps, n.name != null && n.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ht && sf(e), t !== null && t.memoizedProps.name !== n.name ? e.flags |= 4194816 : Fa(t, e), ee(t, e, n.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(f(156, e.tag));
  }
  function Il(t) {
    t.flags |= 4;
  }
  function is(t, e, l, n, a) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? om(e, n) : om(e, n) && (n.src !== l.src || n.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (y_()) t.flags |= 8192;
        else
          throw aa = yf, Er;
    } else t.flags &= -16777217;
  }
  function Bd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !hm(e))
      if (y_()) t.flags |= 8192;
      else
        throw aa = yf, Er;
  }
  function qf(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? o0() : 536870912, t.lanes |= e, Pa |= e);
  }
  function ei(t, e) {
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
  function Xt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, n = 0;
    if (e)
      for (var a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        l |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = l, e;
  }
  function Ny(t, e, l) {
    var n = e.pendingProps;
    switch (mr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Xt(e), null;
      case 1:
        return Xt(e), null;
      case 3:
        return l = e.stateNode, n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Fl(Wt), za(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (ja(e) ? Il(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, yr())), Xt(e), null;
      case 26:
        var a = e.type, i = e.memoizedState;
        return t === null ? (Il(e), i !== null ? (Xt(e), Bd(e, i)) : (Xt(e), is(
          e,
          a,
          null,
          n,
          l
        ))) : i ? i !== t.memoizedState ? (Il(e), Xt(e), Bd(e, i)) : (Xt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== n && Il(e), Xt(e), is(
          e,
          a,
          t,
          n,
          l
        )), null;
      case 27:
        if (Gi(e), l = un.current, a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          t = El.current, ja(e) ? mh(e) : (t = nm(a, n, l), e.stateNode = t, Il(e));
        }
        return Xt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Gi(e), a = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== n && Il(e);
        else {
          if (!n) {
            if (e.stateNode === null)
              throw Error(f(166));
            return Xt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = El.current, ja(e))
            mh(e);
          else {
            var o = hi(
              un.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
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
                    i = typeof n.is == "string" ? o.createElement(a, { is: n.is }) : o.createElement(a);
                }
            }
            i[oe] = e, i[Me] = n;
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
            t: switch (ve(i, a, n), a) {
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
        return Xt(e), e.subtreeFlags &= -33554433, is(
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
          if (t = un.current, ja(e)) {
            if (t = e.stateNode, l = e.memoizedProps, n = null, a = ae, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[oe] = e, t = !!(t.nodeValue === l || n !== null && n.suppressHydrationWarning === !0 || q_(t.nodeValue, l)), t || dn(e, !0);
          } else
            t = hi(t).createTextNode(
              n
            ), t[oe] = e, e.stateNode = t;
        }
        return Xt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (n = ja(e), l !== null) {
            if (t === null) {
              if (!n) throw Error(f(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(f(557));
              t[oe] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), t = !1;
          } else
            l = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Qe(e), e) : (Qe(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(f(558));
        }
        return Xt(e), null;
      case 13:
        if (n = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = ja(e), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(f(318));
              if (a = e.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(f(317));
              a[oe] = e;
            } else
              $n(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Xt(e), a = !1;
          } else
            a = yr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return e.flags & 256 ? (Qe(e), e) : (Qe(e), null);
        }
        return Qe(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = n !== null, t = t !== null && t.memoizedState !== null, l && (n = e.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), i = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (i = n.memoizedState.cachePool.pool), i !== a && (n.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), qf(e, e.updateQueue), Xt(e), null);
      case 4:
        return za(), t === null && js(e.stateNode.containerInfo), e.flags |= 67108864, Xt(e), null;
      case 10:
        return Fl(e.type), Xt(e), null;
      case 19:
        if (Cr(e), n = e.memoizedState, n === null) return Xt(e), null;
        if (a = (e.flags & 128) !== 0, i = n.rendering, i === null)
          if (a) ei(n, !1);
          else {
            if (Kt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = Tf(t), i !== null) {
                  for (e.flags |= 128, ei(n, !1), t = i.updateQueue, e.updateQueue = t, qf(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    sh(l, t), l = l.sibling;
                  return Wu(
                    e,
                    _e.current & 1 | 2
                  ), ht && Kl(e, n.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            n.tail !== null && we() > Ff && (e.flags |= 128, a = !0, ei(n, !1), e.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = Tf(i), t !== null) {
              if (e.flags |= 128, a = !0, t = t.updateQueue, e.updateQueue = t, qf(e, t), ei(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !i.alternate && !ht)
                return Xt(e), null;
            } else
              2 * we() - n.renderingStartTime > Ff && l !== 536870912 && (e.flags |= 128, a = !0, ei(n, !1), e.lanes = 4194304);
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
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = we(), t.sibling = null, i = _e.current, i = a ? i & 1 | 2 : i & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !l || ht ? Wu(e, i) : (l = i, qt(de, e), qt(_e, l), pe === null && (pe = e)), ht && Kl(e, n.treeForkCount), t;
        }
        return Xt(e), null;
      case 22:
      case 23:
        return Qe(e), xr(), n = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (e.flags |= 8192) : n && (e.flags |= 8192), n ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Xt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Xt(e), l = e.updateQueue, l !== null && qf(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), n = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), n !== l && (e.flags |= 2048), t !== null && se(la), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), Fl(Wt), Xt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Xt(e), null;
    }
    throw Error(f(156, e.tag));
  }
  function Cy(t, e) {
    switch (mr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Fl(Wt), za(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Gi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Qe(e), e.alternate === null)
            throw Error(f(340));
          $n();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Qe(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(f(340));
          $n();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Cr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return za(), null;
      case 10:
        return Fl(e.type), null;
      case 22:
      case 23:
        return Qe(e), xr(), t !== null && se(la), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Fl(Wt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Xd(t, e) {
    switch (mr(e), e.tag) {
      case 3:
        Fl(Wt), za();
        break;
      case 26:
      case 27:
      case 5:
        Gi(e);
        break;
      case 4:
        za();
        break;
      case 31:
        e.memoizedState !== null && Qe(e);
        break;
      case 13:
        Qe(e);
        break;
      case 19:
        Cr(e);
        break;
      case 10:
        Fl(e.type);
        break;
      case 22:
      case 23:
        Qe(e), xr(), t !== null && se(la);
        break;
      case 24:
        Fl(Wt);
    }
  }
  function li(t, e) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        l = a;
        do {
          if ((l.tag & t) === t) {
            n = void 0;
            var i = l.create, o = l.inst;
            n = i(), o.destroy = n;
          }
          l = l.next;
        } while (l !== a);
      }
    } catch (m) {
      xt(e, e.return, m);
    }
  }
  function bn(t, e, l) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            var o = n.inst, m = o.destroy;
            if (m !== void 0) {
              o.destroy = void 0, a = e;
              var S = l, M = m;
              try {
                M();
              } catch (R) {
                xt(
                  a,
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
      xt(e, e.return, R);
    }
  }
  function wd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        Dh(e, l);
      } catch (n) {
        xt(t, t.return, n);
      }
    }
  }
  function Gd(t, e, l) {
    l.props = fa(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (n) {
      xt(t, e, n);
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
            var a = t.stateNode, i = Ll(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== i) && (a.ref = J_(i)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var o = new ke(t);
              p(
                t.child,
                !1,
                Tg,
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
  function me(t, e) {
    var l = t.ref, n = t.refCleanup;
    if (l !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          xt(t, e, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (a) {
          xt(t, e, a);
        }
      else l.current = null;
  }
  function Bf(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        P_(
          t.stateNode,
          e[l]
        );
  }
  function jd(t) {
    for (var e = t.return; e !== null && (cs(e) && P_(t.stateNode, e.stateNode), !fs(e)); )
      e = e.return;
  }
  function ni(t) {
    for (var e = t.return; e !== null && (cs(e) && bg(t.stateNode, e.stateNode), !fs(e)); )
      e = e.return;
  }
  function fs(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function cs(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function rs(t) {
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
    } catch (a) {
      xt(t, t.return, a);
    }
  }
  function ss(t, e, l) {
    try {
      var n = t.stateNode;
      ng(n, t.type, l, e), n[Me] = e;
    } catch (a) {
      xt(t, t.return, a);
    }
  }
  function Vd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && xn(t.type) || t.tag === 4;
  }
  function os(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Vd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && xn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function hs(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(a, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(a), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Ol)), Bf(t, n), Ot = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, xn(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (hs(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        hs(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Xf(t, e, l, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, e ? l.insertBefore(a, e) : l.appendChild(a), Bf(t, n), Ot = !0;
    else if (a !== 4 && (a === 27 && (Bf(t, n), n = null, xn(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (Xf(
        t,
        e,
        l,
        n
      ), t = t.sibling; t !== null; )
        Xf(
          t,
          e,
          l,
          n
        ), t = t.sibling;
  }
  function Ld(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var n = t.type, a = e.attributes; a.length; )
        e.removeAttributeNode(a[0]);
      ve(e, n, l), e[oe] = t, e[Me] = l;
    } catch (i) {
      xt(t, t.return, i);
    }
  }
  var wf = !1, Ze = null;
  function Qd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (wf = !0);
  }
  var Dl = null;
  function Zd() {
    var t = Dl;
    return Dl = null, t;
  }
  var xe = 0;
  function ka(t, e, l, n, a) {
    return xe = 0, Kd(
      t.child,
      e,
      l,
      n,
      a
    );
  }
  function Kd(t, e, l, n, a) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var o = t.stateNode;
        if (n !== null) {
          var m = ks(o);
          n.push(m), m.view && (i = !0);
        } else
          i || ks(o).view && (i = !0);
        wf = !0, Z_(
          o,
          xe === 0 ? e : e + "_" + xe,
          l
        ), xe++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || Kd(
        t.child,
        e,
        l,
        n,
        a
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function xl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? K_(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || xl(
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
          e = Ql(e.default, e.share), e !== "none" && (ka(
            t,
            l,
            e,
            null,
            !1
          ) || xl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function ds(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, n = t.memoizedProps, a = Ll(n, l), i = Ql(
        n.default,
        l.paired ? n.share : n.enter
      );
      i !== "none" ? ka(t, a, i, null, !1) ? (Gf(t), l.paired || e || nu(t, n.onEnter)) : xl(t.child, !1) : Gf(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ds(t, e), t = t.sibling;
    else Gf(t);
  }
  function _s(t) {
    if (Ze !== null && Ze.size !== 0) {
      var e = Ze;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, n = l.name;
              if (n != null && n !== "auto") {
                var a = e.get(n);
                if (a !== void 0) {
                  var i = Ql(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (ka(
                    t,
                    n,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, a.paired = i, i.paired = a, nu(t, l.onShare)) : xl(t.child, !1)), e.delete(n), e.size === 0) break;
                }
              }
            }
            _s(t);
          }
          t = t.sibling;
        }
    }
  }
  function ms(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = Ll(e, t.stateNode), n = Ze !== null ? Ze.get(l) : void 0, a = Ql(
        e.default,
        n !== void 0 ? e.share : e.exit
      );
      a !== "none" && (ka(t, l, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Ze.delete(l), nu(t, e.onShare)) : nu(t, e.onExit) : xl(t.child, !1)), Ze !== null && _s(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ms(t), t = t.sibling;
    else
      Ze !== null && _s(t);
  }
  function Jd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = Ll(e, t.stateNode);
        e = Ql(e.default, e.update), t.flags &= -5, e !== "none" && ka(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Jd(t);
      t = t.sibling;
    }
  }
  function vs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, xl(t.child, !1));
          }
          vs(t);
        }
        t = t.sibling;
      }
  }
  function jf(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, xl(t.child, !1), vs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        jf(t), t = t.sibling;
    else vs(t);
  }
  function Fd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? xl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Fd(t), t = t.sibling;
  }
  function ys(t, e, l, n, a, i, o) {
    for (var m = !1; e !== null; ) {
      if (e.tag === 5) {
        var S = e.stateNode;
        if (i !== null && xe < i.length) {
          var M = i[xe], R = ks(S);
          (M.view || R.view) && (m = !0);
          var q;
          if (q = (t.flags & 4) === 0)
            if (R.clip) q = !0;
            else {
              q = M.rect;
              var z = R.rect;
              q = q.y !== z.y || q.x !== z.x || q.height !== z.height || q.width !== z.width;
            }
          q && (t.flags |= 4), R.abs ? R = !M.abs : (M = M.rect, R = R.rect, R = M.height !== R.height || M.width !== R.width), R && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Z_(
          S,
          xe === 0 ? l : l + "_" + xe,
          a
        ), m && (t.flags & 4) !== 0 || (Dl === null && (Dl = []), Dl.push(
          S,
          xe === 0 ? n : n + "_" + xe,
          e.memoizedProps
        )), xe++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o ? t.flags |= e.flags & 32 : ys(
        t,
        e.child,
        l,
        n,
        a,
        i,
        o
      ) && (m = !0));
      e = e.sibling;
    }
    return m;
  }
  function kd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, n = t.stateNode, a = Ll(l, n), i = Ql(l.default, l.update), o;
        o = t.memoizedState, t.memoizedState = null, n = t;
        var m = t.child;
        xe = 0, a = ys(
          n,
          m,
          a,
          a,
          i,
          o,
          !1
        ), (t.flags & 4) !== 0 && a && nu(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && kd(t);
      t = t.sibling;
    }
  }
  var ue = !1, Mt = !1, Nl = !1, gs = !1, Wd = typeof WeakSet == "function" ? WeakSet : Set, ie = null, Cl = !1, ai = !1, Vf = !1, ps = !1;
  function Ry(t, e, l) {
    if (t = t.containerInfo, Qs = du, t = th(t), ur(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var i = a.anchorOffset, o = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break t;
            }
            var m = 0, S = -1, M = -1, R = 0, q = 0, z = t, N = null;
            e: for (; ; ) {
              for (var K; z !== n || i !== 0 && z.nodeType !== 3 || (S = m + i), z !== o || a !== 0 && z.nodeType !== 3 || (M = m + a), z.nodeType === 3 && (m += z.nodeValue.length), (K = z.firstChild) !== null; )
                N = z, z = K;
              for (; ; ) {
                if (z === t) break e;
                if (N === n && ++R === i && (S = m), N === o && ++q === a && (M = m), (K = z.nextSibling) !== null) break;
                z = N, N = z.parentNode;
              }
              z = K;
            }
            n = S === -1 || M === -1 ? null : { start: S, end: M };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Zs = { focusedElem: t, selectionRange: n }, du = !1, l = (l & 335544064) === l, ie = e, e = l ? 9270 : 1024; ie !== null; ) {
      if (t = ie, l && (n = t.deletions, n !== null))
        for (i = 0; i < n.length; i++)
          l && ms(n[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Qd(t), Lf(l);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && l && ms(n), Lf(l);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            l && Qd(t), Lf(l);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & e) !== 0 && n !== null ? (n.return = t, ie = n) : (l && Jd(t), Lf(l));
      }
    }
    Ze = null;
  }
  function Lf(t) {
    for (; ie !== null; ) {
      var e = ie, l = t, n = e.alternate, a = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            l = void 0, a = n.memoizedProps, n = n.memoizedState;
            var i = e.stateNode;
            try {
              var o = fa(
                e.type,
                a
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
          if ((a & 1024) !== 0) {
            if (n = e.stateNode.containerInfo, l = n.nodeType, l === 9)
              Is(n);
            else if (l === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Is(n);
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
          ), a = e.memoizedProps, a = Ql(a.default, a.update), a !== "none" && ka(
            n,
            l,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(f(163));
      }
      if (n = e.sibling, n !== null) {
        n.return = e.return, ie = n;
        break;
      }
      ie = e.return;
    }
  }
  function $d(t, e, l) {
    var n = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Rl(t, l), n & 4 && li(5, l);
        break;
      case 1:
        if (Rl(t, l), n & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (o) {
              xt(l, l.return, o);
            }
          else {
            var a = fa(
              l.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                a,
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
        n & 64 && wd(l), n & 512 && Ml(l, l.return);
        break;
      case 3:
        if (Rl(t, l), n & 64 && (t = l.updateQueue, t !== null)) {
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
            Dh(t, e);
          } catch (o) {
            xt(l, l.return, o);
          }
        }
        break;
      case 27:
        e === null && n & 4 && Ld(l);
      case 26:
      case 5:
        Rl(t, l), e === null && n & 4 && rs(l), n & 512 && Ml(l, l.return);
        break;
      case 12:
        Rl(t, l);
        break;
      case 31:
        Rl(t, l), n & 4 && e_(t, l);
        break;
      case 13:
        Rl(t, l), n & 4 && l_(t, l), n & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Qy.bind(
          null,
          l
        ), zg(t, l))));
        break;
      case 22:
        if (n = l.memoizedState !== null || ue, !n) {
          var i = e !== null && e.memoizedState !== null || Mt;
          e = ue, a = Mt, ue = n, (Mt = i) && !a ? (n = 2, (l.subtreeFlags & 8772) !== 0 && (n |= 1), gl(
            t,
            l,
            n
          )) : Rl(t, l), ue = e, Mt = a;
        }
        break;
      case 30:
        Rl(t, l), n & 512 && Ml(l, l.return);
        break;
      case 7:
        n & 512 && Ml(l, l.return);
      default:
        Rl(t, l);
    }
  }
  function Ss(t, e) {
    for (t = t.child; t !== null; )
      Id(t, e), t = t.sibling;
  }
  function Id(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var n = l.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, i = t.memoizedProps.style, o = i != null && i.hasOwnProperty("display") ? i.display : null;
            a.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (S) {
          xt(t, t.return, S);
        }
        Ts(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ot = !0;
        } catch (S) {
          xt(t, t.return, S);
        }
        break;
      case 18:
        try {
          var m = t.stateNode;
          e ? Q_(m, !0) : Q_(t.stateNode, !1);
        } catch (S) {
          xt(t, t.return, S);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Ss(t, e);
        break;
      default:
        Ss(t, e);
    }
  }
  function Ts(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, n = e;
          switch (l.tag) {
            case 4:
              Id(l, n);
              break t;
            case 22:
              l.memoizedState === null && Ts(l, n);
              break t;
            default:
              Ts(l, n);
          }
        }
        t = t.sibling;
      }
  }
  function Pd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Pd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ji(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var wt = null, Ne = !1;
  function vl(t, e, l) {
    for (l = l.child; l !== null; )
      t_(t, e, l), l = l.sibling;
  }
  function t_(t, e, l) {
    if (Ge && typeof Ge.onCommitFiberUnmount == "function")
      try {
        Ge.onCommitFiberUnmount(Mu, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Mt || me(l, e), vl(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Mt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Mt || me(l, e), ni(l);
        var n = wt, a = Ne;
        xn(l.type) && (wt = l.stateNode, Ne = !1), vl(
          t,
          e,
          l
        ), am(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), wt = n, Ne = a;
        break;
      case 5:
        Mt || me(l, e), ni(l);
      case 6:
        if (l.tag === 6 && ni(l), n = wt, a = Ne, wt = null, vl(
          t,
          e,
          l
        ), wt = n, Ne = a, wt !== null)
          if (Ne)
            try {
              (wt.nodeType === 9 ? wt.body : wt.nodeName === "HTML" ? wt.ownerDocument.body : wt).removeChild(l.stateNode), Ot = !0;
            } catch (i) {
              xt(
                l,
                e,
                i
              );
            }
          else
            try {
              wt.removeChild(l.stateNode), Ot = !0;
            } catch (i) {
              xt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        wt !== null && (Ne ? (t = wt, L_(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), _u(t)) : L_(wt, l.stateNode));
        break;
      case 4:
        n = wt, a = Ne, wt = l.stateNode.containerInfo, Ne = !0, vl(
          t,
          e,
          l
        ), wt = n, Ne = a;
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
        Mt || (me(l, e), n = l.stateNode, typeof n.componentWillUnmount == "function" && Gd(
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
        me(l, e), vl(
          t,
          e,
          l
        );
        break;
      case 7:
        Mt || me(l, e), vl(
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
  function e_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        _u(t);
      } catch (l) {
        xt(e, e.return, l);
      }
    }
  }
  function l_(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        _u(t);
      } catch (l) {
        xt(e, e.return, l);
      }
  }
  function Uy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Wd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Wd()), e;
      default:
        throw Error(f(435, t.tag));
    }
  }
  function Qf(t, e) {
    var l = Uy(t);
    e.forEach(function(n) {
      if (!l.has(n)) {
        l.add(n);
        var a = Zy.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function Oe(t, e, l) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a], o = t, m = e, S = m;
        t: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (xn(S.type)) {
                wt = S.stateNode, Ne = !1;
                break t;
              }
              break;
            case 5:
              wt = S.stateNode, Ne = !1;
              break t;
            case 3:
            case 4:
              wt = S.stateNode.containerInfo, Ne = !0;
              break t;
          }
          S = S.return;
        }
        if (wt === null) throw Error(f(160));
        t_(o, m, i), wt = null, Ne = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        n_(e, t, l), e = e.sibling;
  }
  var yl = null;
  function n_(t, e, l) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var i = 0; i < n.length; i++) {
            var o = n[i];
            o.ref.impl = o.nextImpl;
          }
        Oe(e, t, l), ze(t), a & 4 && (bn(3, t, t.return), li(3, t), bn(5, t, t.return));
        break;
      case 1:
        Oe(e, t, l), ze(t), a & 512 && (Mt || n === null || me(n, n.return)), a & 64 && ue && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = yl, Oe(e, t, l), ze(t), a & 512 && (Mt || n === null || me(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, l = t.memoizedState, n === null)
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
                    e = t.type, l = t.memoizedProps, a = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[Nu] || n[oe] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(e), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), ve(n, e, l), n[oe] = t, ne(n), e = n;
                        break t;
                      case "link":
                        if (i = sm(
                          "link",
                          "href",
                          a
                        ).get(e + (l.href || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && n.getAttribute("rel") === (l.rel == null ? null : l.rel) && n.getAttribute("title") === (l.title == null ? null : l.title) && n.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), ve(n, e, l), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (i = sm(
                          "meta",
                          "content",
                          a
                        ).get(e + (l.content || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (n = i[o], n.getAttribute("content") === (l.content == null ? null : "" + l.content) && n.getAttribute("name") === (l.name == null ? null : l.name) && n.getAttribute("property") === (l.property == null ? null : l.property) && n.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && n.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(o, 1);
                              break e;
                            }
                        }
                        n = a.createElement(e), ve(n, e, l), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(f(468, e));
                    }
                    n[oe] = t, ne(n), e = n;
                  }
                  t.stateNode = e;
                }
              else
                ue || uo(i, t.type, t.stateNode);
            else
              t.stateNode = rm(
                i,
                l,
                t.memoizedProps
              );
          else
            a !== l ? (a === null ? (e = n.stateNode, e === null || Mt || e.parentNode.removeChild(e)) : a.count--, l === null ? ue || uo(i, t.type, t.stateNode) : rm(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && ss(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        Oe(e, t, l), ze(t), a & 512 && (Mt || n === null || me(n, n.return)), n !== null && a & 4 && ss(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (i = Nl, Nl = !1, Oe(e, t, l), Nl = i, ze(t), a & 512 && (Mt || n === null || me(n, n.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ca(e, ""), Ot = !0;
          } catch (R) {
            xt(t, t.return, R);
          }
        }
        a & 4 && t.stateNode != null && (e = t.memoizedProps, ss(
          t,
          e,
          n !== null ? n.memoizedProps : e
        )), a & 1024 && (gs = !0);
        break;
      case 6:
        if (Oe(e, t, l), ze(t), a & 4) {
          if (t.stateNode === null)
            throw Error(f(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, Ot = !0;
          } catch (R) {
            xt(t, t.return, R);
          }
        }
        break;
      case 3:
        if (Ot = !1, uc = null, i = yl, yl = di(e.containerInfo), Oe(e, t, l), yl = i, ze(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            _u(e.containerInfo);
          } catch (R) {
            xt(t, t.return, R);
          }
        gs && (gs = !1, a_(t)), Ot = !1;
        break;
      case 4:
        a = Nl, Nl = ue, n = O0(), i = yl, yl = di(
          t.stateNode.containerInfo
        ), Oe(e, t, l), ze(t), yl = i, Ot && ai && (Vf = !0), Ot = n, Nl = a;
        break;
      case 12:
        Oe(e, t, l), ze(t);
        break;
      case 31:
        Oe(e, t, l), ze(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 13:
        Oe(e, t, l), ze(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Jf = we()), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, o = n !== null && n.memoizedState !== null;
        var m = ue, S = Mt, M = Nl;
        ue = m || i, Nl = M || i, Mt = S || o, Oe(e, t, l), Mt = S, Nl = M, ue = m, ze(t), a & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || n === null || o || ue || Mt || (e = o || Mt, l = ue, n = Mt, ue = i || ue, Mt = e, En(t, 2), ue = l, Mt = n), !i && Nl || Ss(t, i)), a & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, Qf(t, l))));
        break;
      case 19:
        Oe(e, t, l), ze(t), a & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Qf(t, e)));
        break;
      case 30:
        a & 512 && (Mt || n === null || me(n, n.return)), a = O0(), i = ai, o = (l & 335544064) === l, m = t.memoizedProps, ai = o && Ql(
          m.default,
          m.update
        ) !== "none", Oe(e, t, l), ze(t), o && n !== null && Ot && (t.flags |= 4), ai = i, Ot = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Mt || n === null || me(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        Oe(e, t, l), ze(t);
    }
  }
  function ze(t) {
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
        for (var a = t.return; a !== null; ) {
          if (cs(a)) {
            var i = a.stateNode;
            n === null ? n = [i] : n.push(i);
          }
          if (fs(a)) break;
          a = a.return;
        }
        var o = n;
        if (l == null) throw Error(f(160));
        switch (l.tag) {
          case 27:
            var m = l.stateNode, S = os(t);
            Xf(
              t,
              S,
              m,
              o
            );
            break;
          case 5:
            var M = l.stateNode;
            l.flags & 32 && (Ca(M, ""), l.flags &= -33);
            var R = os(t);
            Xf(
              t,
              R,
              M,
              o
            );
            break;
          case 3:
          case 4:
            var q = l.stateNode.containerInfo, z = os(t);
            hs(
              t,
              z,
              q,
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
  function a_(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        a_(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, du = !0, e.reset(), du = !1), t = t.sibling;
      }
  }
  function Wa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        u_(e, t), e = e.sibling;
    else kd(e);
  }
  function u_(t, e) {
    var l = t.alternate;
    if (l === null) ds(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (ps = Cl = !1, Zd(), Wa(e, t), !Cl && !Vf) {
            if (t = Dl, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                l = t[n];
                var a = t[n + 1];
                K_(l, t[n + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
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
            )), ps = !0;
          }
          Dl = null;
          break;
        case 5:
          Wa(e, t);
          break;
        case 4:
          n = Cl, Cl = !1, Wa(e, t), Cl && (Vf = !0), Cl = n;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? ds(t, !1) : Wa(e, t));
          break;
        case 30:
          n = Cl, a = Zd(), Cl = !1, Wa(e, t), Cl && (t.flags |= 4);
          var i = t.memoizedProps, o = t.stateNode;
          e = Ll(i, o), o = Ll(l.memoizedProps, o);
          var m = Ql(i.default, i.update);
          m === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, xe = 0, e = ys(
            t,
            l,
            e,
            o,
            m,
            i,
            !0
          ), xe !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (nu(
            t,
            t.memoizedProps.onUpdate
          ), Dl = a) : a !== null && (a.push.apply(a, Dl), Dl = a), Cl = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          Wa(e, t);
      }
  }
  function Rl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        $d(t, e.alternate, e), e = e.sibling;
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
          me(l, l.return);
          var a = l.stateNode;
          typeof a.componentWillUnmount == "function" && Gd(
            l,
            l.return,
            a
          ), En(
            l,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && am(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          me(l, l.return), l.tag !== 5 && l.tag !== 27 || ni(l), En(
            l,
            n
          );
          break;
        case 6:
          ni(l);
          break;
        case 26:
          me(l, l.return), a = l.stateNode, l.memoizedState !== null || a === null || Mt || a.parentNode.removeChild(a), En(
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
          me(l, l.return), En(
            l,
            n
          );
          break;
        case 7:
          me(l, l.return);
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
      var n = e.alternate, a = t, i = e, o = i.flags, m = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          gl(
            a,
            i,
            l
          ), li(4, i);
          break;
        case 1:
          if (gl(
            a,
            i,
            l
          ), n = i, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (R) {
              xt(n, n.return, R);
            }
          if (n = i, a = n.updateQueue, a !== null) {
            var S = n.stateNode;
            try {
              var M = a.shared.hiddenCallbacks;
              if (M !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < M.length; a++)
                  Mh(M[a], S);
            } catch (R) {
              xt(n, n.return, R);
            }
          }
          m && o & 64 && wd(i), Ml(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Ld(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || jd(i), gl(
            a,
            i,
            l
          ), m && n === null && o & 4 && rs(i), Ml(i, i.return);
          break;
        case 6:
          jd(i);
          break;
        case 26:
          S = i.stateNode, i.memoizedState !== null || S === null || ue || uo(
            di(S.ownerDocument),
            i.type,
            S
          ), gl(
            a,
            i,
            l
          ), m && n === null && o & 4 && rs(i), Ml(i, i.return);
          break;
        case 12:
          gl(
            a,
            i,
            l
          );
          break;
        case 31:
          gl(
            a,
            i,
            l
          ), m && o & 4 && e_(a, i);
          break;
        case 13:
          gl(
            a,
            i,
            l
          ), m && o & 4 && l_(a, i);
          break;
        case 22:
          i.memoizedState === null && gl(
            a,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 30:
          gl(
            a,
            i,
            l
          ), Ml(i, i.return);
          break;
        case 7:
          Ml(i, i.return);
        default:
          gl(
            a,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function bs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Lu(l));
  }
  function Es(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Lu(t));
  }
  function rl(t, e, l, n) {
    var a = (l & 335544064) === l;
    if (e.subtreeFlags & (a ? 10262 : 10256))
      for (e = e.child; e !== null; )
        i_(
          t,
          e,
          l,
          n
        ), e = e.sibling;
    else a && Fd(e);
  }
  function i_(t, e, l, n) {
    var a = (l & 335544064) === l;
    a && e.alternate === null && e.return !== null && e.return.alternate !== null && jf(e);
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
        ), i & 2048 && li(9, e);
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
        ), a && ps && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Lu(i)));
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
            var o = e.memoizedProps, m = o.id, S = o.onPostCommit;
            typeof S == "function" && S(
              m,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (M) {
            xt(e, e.return, M);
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
        o = e.stateNode, m = e.alternate, e.memoizedState !== null ? (a && m !== null && m.memoizedState === null && jf(m), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : ui(
          t,
          e
        )) : (a && m !== null && m.memoizedState !== null && jf(e), o._visibility & 2 ? rl(
          t,
          e,
          l,
          n
        ) : (o._visibility |= 2, $a(
          t,
          e,
          l,
          n,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && bs(m, e);
        break;
      case 24:
        rl(
          t,
          e,
          l,
          n
        ), i & 2048 && Es(e.alternate, e);
        break;
      case 30:
        a && (i = e.alternate, i !== null && (xl(i.child, !0), xl(e.child, !0))), rl(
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
  function $a(t, e, l, n, a) {
    for (a = a && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, o = e, m = l, S = n, M = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          $a(
            i,
            o,
            m,
            S,
            a
          ), li(8, o);
          break;
        case 23:
          break;
        case 22:
          var R = o.stateNode;
          o.memoizedState !== null ? R._visibility & 2 ? $a(
            i,
            o,
            m,
            S,
            a
          ) : ui(
            i,
            o
          ) : (R._visibility |= 2, $a(
            i,
            o,
            m,
            S,
            a
          )), a && M & 2048 && bs(
            o.alternate,
            o
          );
          break;
        case 24:
          $a(
            i,
            o,
            m,
            S,
            a
          ), a && M & 2048 && Es(o.alternate, o);
          break;
        default:
          $a(
            i,
            o,
            m,
            S,
            a
          );
      }
      e = e.sibling;
    }
  }
  function ui(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, n = e, a = n.flags;
        switch (n.tag) {
          case 22:
            ui(l, n), a & 2048 && bs(
              n.alternate,
              n
            );
            break;
          case 24:
            ui(l, n), a & 2048 && Es(n.alternate, n);
            break;
          default:
            ui(l, n);
        }
        e = e.sibling;
      }
  }
  var ca = 8192;
  function ra(t, e, l) {
    if (t.subtreeFlags & ca)
      for (t = t.child; t !== null; )
        f_(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function f_(t, e, l) {
    switch (t.tag) {
      case 26:
        ra(
          t,
          e,
          l
        ), t.flags & ca && (t.memoizedState !== null ? wg(
          l,
          yl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && _m(l, t)));
        break;
      case 5:
        ra(
          t,
          e,
          l
        ), t.flags & ca && (t = t.stateNode, (e & 335544128) === e && _m(l, t));
        break;
      case 3:
      case 4:
        var n = yl;
        yl = di(t.stateNode.containerInfo), ra(
          t,
          e,
          l
        ), yl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = ca, ca = 16777216, ra(
          t,
          e,
          l
        ), ca = n) : ra(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ca) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Ze === null && (Ze = /* @__PURE__ */ new Map()), Ze.set(n, a);
        }
        ra(
          t,
          e,
          l
        );
        break;
      default:
        ra(
          t,
          e,
          l
        );
    }
  }
  function c_(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ii(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ie = n, s_(
            n,
            t
          );
        }
      c_(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        r_(t), t = t.sibling;
  }
  function r_(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ii(t), t.flags & 2048 && bn(9, t, t.return);
        break;
      case 3:
        ii(t);
        break;
      case 12:
        ii(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Zf(t)) : ii(t);
        break;
      default:
        ii(t);
    }
  }
  function Zf(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var n = e[l];
          ie = n, s_(
            n,
            t
          );
        }
      c_(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          bn(8, e, e.return), Zf(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, Zf(e));
          break;
        default:
          Zf(e);
      }
      t = t.sibling;
    }
  }
  function s_(t, e) {
    for (; ie !== null; ) {
      var l = ie;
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
          Lu(l.memoizedState.cache);
      }
      if (n = l.child, n !== null) n.return = l, ie = n;
      else
        t: for (l = t; ie !== null; ) {
          n = ie;
          var a = n.sibling, i = n.return;
          if (Pd(n), n === l) {
            ie = null;
            break t;
          }
          if (a !== null) {
            a.return = i, ie = a;
            break t;
          }
          ie = i;
        }
    }
  }
  var Hy = {
    getCacheForType: function(t) {
      var e = he(Wt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return he(Wt).controller.signal;
    }
  }, Yy = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Ut = null, _t = null, yt = 0, Dt = 0, Ke = null, On = !1, Ia = !1, Os = !1, Pl = 0, Kt = 0, zn = 0, sa = 0, Kf = 0, Je = 0, Pa = 0, fi = null, Ce = null, zs = !1, Jf = 0, o_ = 0, Ff = 1 / 0, kf = null, An = null, jt = 0, pl = null, oa = null, Ul = 0, As = 0, Ms = null, h_ = null, tu = null, eu = null, lu = null, ci = 0, Wf = null;
  function Fe() {
    return (At & 2) !== 0 && yt !== 0 ? yt & -yt : P.T !== null ? Bs() : m0();
  }
  function d_() {
    if (Je === 0)
      if ((yt & 536870912) === 0 || ht) {
        var t = Li;
        Li <<= 1, (Li & 3932160) === 0 && (Li = 262144), Je = t;
      } else Je = 536870912;
    return t = de.current, t !== null && (t.flags |= 32), Je;
  }
  function nu(t, e) {
    if (e != null) {
      var l = t.stateNode, n = l.ref;
      n === null && (n = l.ref = J_(
        Ll(t.memoizedProps, l)
      )), eu === null && (eu = []), eu.push(e.bind(null, n));
    }
  }
  function Re(t, e, l) {
    (t === Ut && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (au(t, 0), Mn(
      t,
      yt,
      Je,
      !1
    )), xu(t, l), ((At & 2) === 0 || t !== Ut) && (t === Ut && ((At & 2) === 0 && (sa |= l), Kt === 4 && Mn(
      t,
      yt,
      Je,
      !1
    )), Hl(t));
  }
  function __(t, e, l) {
    if ((At & 6) !== 0) throw Error(f(327));
    var n = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || Du(t, e), a = n ? Xy(t, e) : xs(t, e, !0), i = n;
    do {
      if (a === 0) {
        Ia && !n && Mn(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !qy(l)) {
          a = xs(t, e, !1), i = !1;
          continue;
        }
        if (a === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = t.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            e = o;
            t: {
              var m = t;
              a = fi;
              var S = m.current.memoizedState.isDehydrated;
              if (S && (au(m, o).flags |= 256), o = xs(
                m,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (Os && !S) {
                  m.errorRecoveryDisabledLanes |= i, sa |= i, a = 4;
                  break t;
                }
                i = Ce, Ce = a, i !== null && (Ce === null ? Ce = i : Ce.push.apply(
                  Ce,
                  i
                ));
              }
              a = o;
            }
            if (i = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          au(t, 0), Mn(t, e, 0, !0);
          break;
        }
        t: {
          switch (n = t, i = a, i) {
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
                Je,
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
          if ((e & 62914560) === e && (a = Jf + 300 - we(), 10 < a)) {
            if (Mn(
              n,
              e,
              Je,
              !On
            ), Zi(n, 0, !0) !== 0) break t;
            Ul = e, n.timeoutHandle = Fs(
              m_.bind(
                null,
                n,
                l,
                Ce,
                kf,
                zs,
                e,
                Je,
                sa,
                Pa,
                On,
                i,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          m_(
            n,
            l,
            Ce,
            kf,
            zs,
            e,
            Je,
            sa,
            Pa,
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
  function m_(t, e, l, n, a, i, o, m, S, M, R, q, z, N) {
    t.timeoutHandle = -1;
    var K = e.subtreeFlags, $ = (i & 335544064) === i;
    if (q = null, ($ || K & 8192 || (K & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ol
    }, Ze = null, f_(
      e,
      i,
      q
    ), $ && (K = q, $ = t.containerInfo, $ = ($.nodeType === 9 ? $ : $.ownerDocument).__reactViewTransition, $ != null && (K.count++, K.waitingForViewTransition = !0, K = vi.bind(K), $.finished.then(K, K))), K = (i & 62914560) === i ? Jf - we() : (i & 4194048) === i ? o_ - we() : 0, K = Gg(
      q,
      K
    ), K !== null)) {
      Ul = i, t.cancelPendingCommit = K(
        E_.bind(
          null,
          t,
          e,
          i,
          l,
          n,
          a,
          o,
          m,
          S,
          M,
          R,
          q,
          null,
          z,
          N
        )
      ), Mn(t, i, o, !M);
      return;
    }
    E_(
      t,
      e,
      i,
      l,
      n,
      a,
      o,
      m,
      S,
      M,
      R,
      q
    );
  }
  function qy(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var n = 0; n < l.length; n++) {
          var a = l[n], i = a.getSnapshot;
          a = a.value;
          try {
            if (!Le(i(), a)) return !1;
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
    e = s0(t, e), e &= ~Kf, e &= ~sa, t.suspendedLanes |= e, t.pingedLanes &= ~e, n && (t.warmLanes |= e), n = t.expirationTimes;
    for (var a = e; 0 < a; ) {
      var i = 31 - je(a), o = 1 << i;
      n[i] = -1, a &= ~o;
    }
    l !== 0 && h0(t, l, e);
  }
  function $f() {
    return (At & 6) === 0 ? (ri(0), !1) : !0;
  }
  function Ds() {
    if (_t !== null) {
      if (Dt === 0)
        var t = _t.return;
      else
        t = _t, Jl = In = null, qr(t), Qa = null, Ku = 0, t = _t;
      for (; t !== null; )
        Xd(t.alternate, t), t = t.return;
      _t = null;
    }
  }
  function au(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, ig(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), Ul = 0, Ds(), Ut = t, _t = l = Zl(t.current, null), yt = e, Dt = 0, Ke = null, On = !1, Ia = Du(t, e), Os = !1, Pa = Je = Kf = sa = zn = Kt = 0, Ce = fi = null, zs = !1, Pl = s0(t, e), af(), l;
  }
  function v_(t, e) {
    st = null, P.H = Nf, e === La || e === vf ? (e = Eh(), Dt = 3) : e === Er ? (e = Eh(), Dt = 4) : Dt = e === $r ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ke = e, _t === null && (Kt = 1, Cf(
      t,
      ul(e, t.current)
    ));
  }
  function y_() {
    var t = de.current;
    return t === null ? !0 : (yt & 4194048) === yt ? pe === null : (yt & 62914560) === yt || (yt & 536870912) !== 0 ? t === pe : !1;
  }
  function g_() {
    var t = P.H;
    return P.H = Nf, t === null ? Nf : t;
  }
  function p_() {
    var t = P.A;
    return P.A = Hy, t;
  }
  function If() {
    Kt = 4, On || (yt & 4194048) !== yt && de.current !== null || (Ia = !0), (zn & 134217727) === 0 && (sa & 134217727) === 0 || Ut === null || Mn(
      Ut,
      yt,
      Je,
      !1
    );
  }
  function xs(t, e, l) {
    var n = At;
    At |= 2;
    var a = g_(), i = p_();
    (Ut !== t || yt !== e) && (kf = null, au(t, e)), e = !1;
    var o = Kt;
    t: do
      try {
        if (Dt !== 0 && _t !== null) {
          var m = _t, S = Ke;
          switch (Dt) {
            case 8:
              Ds(), o = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              de.current === null && (e = !0);
              var M = Dt;
              if (Dt = 0, Ke = null, uu(t, m, S, M), l && Ia) {
                o = 0;
                break t;
              }
              break;
            default:
              M = Dt, Dt = 0, Ke = null, uu(t, m, S, M);
          }
        }
        By(), o = Kt;
        break;
      } catch (R) {
        v_(t, R);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Jl = In = null, At = n, P.H = a, P.A = i, _t === null && (Ut = null, yt = 0, af()), o;
  }
  function By() {
    for (; _t !== null; ) S_(_t);
  }
  function Xy(t, e) {
    var l = At;
    At |= 2;
    var n = g_(), a = p_();
    Ut !== t || yt !== e ? (kf = null, Ff = we() + 500, au(t, e)) : Ia = Du(
      t,
      e
    );
    t: do
      try {
        if (Dt !== 0 && _t !== null) {
          e = _t;
          var i = Ke;
          e: switch (Dt) {
            case 1:
              Dt = 0, Ke = null, uu(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Th(i)) {
                Dt = 0, Ke = null, T_(e);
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
              Th(i) ? (Dt = 0, Ke = null, T_(e)) : (Dt = 0, Ke = null, uu(t, e, i, 7));
              break;
            case 5:
              var o = null;
              switch (_t.tag) {
                case 26:
                  o = _t.memoizedState;
                case 5:
                case 27:
                  var m = _t;
                  if (o ? hm(o) : m.stateNode.complete) {
                    Dt = 0, Ke = null;
                    var S = m.sibling;
                    if (S !== null) _t = S;
                    else {
                      var M = m.return;
                      M !== null ? (_t = M, Pf(M)) : _t = null;
                    }
                    break e;
                  }
              }
              Dt = 0, Ke = null, uu(t, e, i, 5);
              break;
            case 6:
              Dt = 0, Ke = null, uu(t, e, i, 6);
              break;
            case 8:
              Ds(), Kt = 6;
              break t;
            default:
              throw Error(f(462));
          }
        }
        wy();
        break;
      } catch (R) {
        v_(t, R);
      }
    while (!0);
    return Jl = In = null, P.H = n, P.A = a, At = l, _t !== null ? 0 : (Ut = null, yt = 0, af(), Kt);
  }
  function wy() {
    for (; _t !== null && !lv(); )
      S_(_t);
  }
  function S_(t) {
    var e = qd(t.alternate, t, Pl);
    t.memoizedProps = t.pendingProps, e === null ? Pf(t) : _t = e;
  }
  function T_(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = xd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          yt
        );
        break;
      case 11:
        e = xd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          yt
        );
        break;
      case 5:
        qr(e);
        var n = e;
        n === ae && (ht ? (of(n), n.tag === 5 && n.stateNode != null && (Bt = n.stateNode)) : (of(n), ht = !0));
      default:
        Xd(l, e), e = _t = sh(e, Pl), e = qd(l, e, Pl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Pf(t) : _t = e;
  }
  function uu(t, e, l, n) {
    Jl = In = null, qr(e), Qa = null, Ku = 0;
    var a = e.return;
    try {
      if (Ay(
        t,
        a,
        e,
        l,
        yt
      )) {
        Kt = 1, Cf(
          t,
          ul(l, t.current)
        ), _t = null;
        return;
      }
    } catch (i) {
      if (a !== null) throw _t = a, i;
      Kt = 1, Cf(
        t,
        ul(l, t.current)
      ), _t = null;
      return;
    }
    e.flags & 32768 ? (ht || n === 1 ? t = !0 : Ia || (yt & 536870912) !== 0 ? t = !1 : (On = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = de.current, n !== null && n.tag === 13 && (n.flags |= 16384))), b_(e, t)) : Pf(e);
  }
  function Pf(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        b_(
          e,
          On
        );
        return;
      }
      t = e.return;
      var l = Ny(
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
    Kt === 0 && (Kt = 5);
  }
  function b_(t, e) {
    do {
      var l = Cy(t.alternate, t);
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
    Kt = 6, _t = null;
  }
  function E_(t, e, l, n, a, i, o, m, S, M, R, q) {
    t.cancelPendingCommit = null;
    do
      tc();
    while (jt !== 0);
    if ((At & 6) !== 0) throw Error(f(327));
    if (e !== null) {
      if (e === t.current) throw Error(f(177));
      t === Ut && (_t = Ut = null, yt = 0), oa = e, pl = t, Ul = l, Ms = a, h_ = n, Gy(
        t,
        e,
        l,
        o,
        m,
        S,
        q
      );
    }
  }
  function Gy(t, e, l, n, a, i, o) {
    var m = e.lanes | e.childLanes;
    if (As = m, m |= sr, hv(
      t,
      l,
      m,
      n,
      a,
      i
    ), eu = null, (l & 335544064) === l ? (lu = _y(t), n = 10262) : (lu = null, n = 10256), (e.subtreeFlags & n) !== 0 || (e.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Ky(ji, function() {
      return Us(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), wf = !1, n = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || n) {
      n = P.T, P.T = null, a = it.p, it.p = 2, i = At, At |= 4;
      try {
        Ry(t, e, l);
      } finally {
        At = i, it.p = a, P.T = n;
      }
    }
    jt = 1, wf ? tu = hg(
      o,
      t.containerInfo,
      lu,
      Ns,
      Cs,
      Vy,
      Rs,
      Us,
      jy
    ) : (Ns(), Cs(), Rs());
  }
  function jy(t) {
    if (jt !== 0) {
      var e = pl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Vy() {
    jt === 3 && (jt = 0, u_(oa, pl), jt = 4);
  }
  function Ns() {
    if (jt === 1) {
      jt = 0;
      var t = pl, e = oa, l = Ul, n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        n = P.T, P.T = null;
        var a = it.p;
        it.p = 2;
        var i = At;
        At |= 4;
        try {
          ai = Vf = !1, n_(e, t, l), l = Zs;
          var o = th(t.containerInfo), m = l.focusedElem, S = l.selectionRange;
          if (o !== m && m && m.ownerDocument && P0(
            m.ownerDocument.documentElement,
            m
          )) {
            if (S !== null && ur(m)) {
              var M = S.start, R = S.end;
              if (R === void 0 && (R = M), "selectionStart" in m)
                m.selectionStart = M, m.selectionEnd = Math.min(
                  R,
                  m.value.length
                );
              else {
                var q = m.ownerDocument || document, z = q && q.defaultView || window;
                if (z.getSelection) {
                  var N = z.getSelection(), K = m.textContent.length, $ = Math.min(S.start, K), ot = S.end === void 0 ? $ : Math.min(S.end, K);
                  !N.extend && $ > ot && (o = ot, ot = $, $ = o);
                  var A = I0(
                    m,
                    $
                  ), E = I0(
                    m,
                    ot
                  );
                  if (A && E && (N.rangeCount !== 1 || N.anchorNode !== A.node || N.anchorOffset !== A.offset || N.focusNode !== E.node || N.focusOffset !== E.offset)) {
                    var x = q.createRange();
                    x.setStart(A.node, A.offset), N.removeAllRanges(), $ > ot ? (N.addRange(x), N.extend(E.node, E.offset)) : (x.setEnd(E.node, E.offset), N.addRange(x));
                  }
                }
              }
            }
            for (q = [], N = m; N = N.parentNode; )
              N.nodeType === 1 && q.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < q.length; m++) {
              var Y = q[m];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          du = !!Qs, Zs = Qs = null;
        } finally {
          At = i, it.p = a, P.T = n;
        }
      }
      t.current = e, jt = 2;
    }
  }
  function Cs() {
    if (jt === 2) {
      jt = 0;
      var t = pl, e = oa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = P.T, P.T = null;
        var n = it.p;
        it.p = 2;
        var a = At;
        At |= 4;
        try {
          $d(t, e.alternate, e);
        } finally {
          At = a, it.p = n, P.T = l;
        }
      }
      jt = 3;
    }
  }
  function Rs() {
    if (jt === 4 || jt === 3) {
      jt = 0;
      var t = tu;
      tu = null, nv();
      var e = pl, l = oa, n = Ul, a = h_, i = (n & 335544064) === n ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? jt = 5 : (jt = 0, oa = pl = null, O_(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (An = null), jc(n), l = l.stateNode, Ge && typeof Ge.onCommitFiberRoot == "function")
        try {
          Ge.onCommitFiberRoot(
            Mu,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        l = P.T, i = it.p, it.p = 2, P.T = null;
        try {
          for (var o = e.onRecoverableError, m = 0; m < a.length; m++) {
            var S = a[m];
            o(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          P.T = l, it.p = i;
        }
      }
      if (a = eu, o = lu, lu = null, a !== null && (eu = null, o === null && (o = []), t !== null))
        for (S = 0; S < a.length; S++)
          l = (0, a[S])(
            o
          ), l !== void 0 && t.finished.finally(l);
      (Ul & 3) !== 0 && tc(), Hl(e), i = e.pendingLanes, (n & 261930) !== 0 && (i & 42) !== 0 ? e === Wf ? ci++ : (ci = 0, Wf = e) : (ci = 0, Wf = null), ri(0);
    }
  }
  function O_(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Lu(e)));
  }
  function tc() {
    return tu !== null && (tu.skipTransition(), tu = null), Ns(), Cs(), Rs(), Us();
  }
  function Us() {
    if (jt !== 5) return !1;
    var t = pl, e = As;
    As = 0;
    var l = jc(Ul), n = P.T, a = it.p;
    try {
      it.p = 32 > l ? 32 : l, P.T = null, l = Ms, Ms = null;
      var i = pl, o = Ul;
      if (jt = 0, oa = pl = null, Ul = 0, (At & 6) !== 0) throw Error(f(331));
      var m = At;
      if (At |= 4, r_(i.current), i_(
        i,
        i.current,
        o,
        l
      ), At = m, ri(0, !1), Ge && typeof Ge.onPostCommitFiberRoot == "function")
        try {
          Ge.onPostCommitFiberRoot(Mu, i);
        } catch {
        }
      return !0;
    } finally {
      it.p = a, P.T = n, O_(t, e);
    }
  }
  function z_(t, e, l) {
    e = ul(l, e), e = Wr(t.stateNode, e, 2), t = gn(t, e, 2), t !== null && (xu(t, 2), Hl(t));
  }
  function xt(t, e, l) {
    if (t.tag === 3)
      z_(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          z_(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (An === null || !An.has(n))) {
            t = ul(l, t), l = Td(2), n = gn(e, l, 2), n !== null && (bd(
              l,
              n,
              e,
              t
            ), xu(n, 2), Hl(n));
            break;
          }
        }
        e = e.return;
      }
  }
  function Hs(t, e, l) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Yy();
      var a = /* @__PURE__ */ new Set();
      n.set(e, a);
    } else
      a = n.get(e), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(e, a));
    a.has(l) || (Os = !0, a.add(l), t = Ly.bind(null, t, e, l), e.then(t, t));
  }
  function Ly(t, e, l) {
    var n = t.pingCache;
    n !== null && n.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Ut === t && (yt & l) === l && ((Kt === 4 || Kt === 3 && (yt & 62914560) === yt && 300 > we() - Jf) && (At & 2) === 0 ? au(t, 0) : Kf |= l, Pa === yt && (Pa = 0)), Hl(t);
  }
  function A_(t, e) {
    e === 0 && (e = o0()), t = kn(t, e), t !== null && (xu(t, e), Hl(t));
  }
  function Qy(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), A_(t, l);
  }
  function Zy(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (l = a.retryLane);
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
    n !== null && n.delete(e), A_(t, l);
  }
  function Ky(t, e) {
    return Bc(t, e);
  }
  var iu = null, fu = null, Ys = !1, ec = !1, qs = !1, Dn = 0;
  function Hl(t) {
    t !== fu && t.next === null && (fu === null ? iu = fu = t : fu = fu.next = t), ec = !0, Ys || (Ys = !0, Fy());
  }
  function ri(t, e) {
    if (!qs && ec) {
      qs = !0;
      do
        for (var l = !1, n = iu; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var i = 0;
            else {
              var o = n.suspendedLanes, m = n.pingedLanes;
              i = (1 << 31 - je(42 | t) + 1) - 1, i &= a & ~(o & ~m), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, N_(n, i));
          } else
            i = yt, i = Zi(
              n,
              n === Ut ? i : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (i & 3) === 0 || Du(n, i) || (l = !0, N_(n, i));
          n = n.next;
        }
      while (l);
      qs = !1;
    }
  }
  function Jy() {
    M_();
  }
  function M_() {
    ec = Ys = !1;
    var t = 0;
    Dn !== 0 && ug() && (t = Dn);
    for (var e = we(), l = null, n = iu; n !== null; ) {
      var a = n.next, i = D_(n, e);
      i === 0 ? (n.next = null, l === null ? iu = a : l.next = a, a === null && (fu = l)) : (l = n, (t !== 0 || (i & 3) !== 0) && (ec = !0)), n = a;
    }
    jt !== 0 && jt !== 5 || ri(t), Dn !== 0 && (Dn = 0);
  }
  function D_(t, e) {
    for (var l = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - je(i), m = 1 << o, S = a[o];
      S === -1 ? ((m & l) === 0 || (m & n) !== 0) && (a[o] = ov(m, e)) : S <= e && (t.expiredLanes |= m), i &= ~m;
    }
    if (e = Ut, l = yt, l = Zi(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, l === 0 || t === e && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && Xc(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || Du(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (n !== null && Xc(n), jc(l)) {
        case 2:
        case 8:
          l = c0;
          break;
        case 32:
          l = ji;
          break;
        case 268435456:
          l = r0;
          break;
        default:
          l = ji;
      }
      return n = x_.bind(null, t), l = Bc(l, n), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return n !== null && n !== null && Xc(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function x_(t, e) {
    if (jt !== 0 && jt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (tc() && t.callbackNode !== l)
      return null;
    var n = yt;
    return n = Zi(
      t,
      t === Ut ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (__(t, n, e), D_(t, we()), t.callbackNode != null && t.callbackNode === l ? x_.bind(null, t) : null);
  }
  function N_(t, e) {
    if (tc()) return null;
    __(t, e, !0);
  }
  function Fy() {
    fg(function() {
      (At & 6) !== 0 ? Bc(
        f0,
        Jy
      ) : M_();
    });
  }
  function Bs() {
    if (Dn === 0) {
      var t = ea;
      t === 0 && (t = Vi, Vi <<= 1, (Vi & 261888) === 0 && (Vi = 256)), Dn = t;
    }
    return Dn;
  }
  function C_(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Wi(t);
  }
  function ky(t, e, l, n, a) {
    if (e === "submit" && l && l.stateNode === a) {
      var i = C_(
        (a[Me] || null).action
      ), o = n.submitter;
      o && (e = (e = o[Me] || null) ? C_(e.formAction) : o.getAttribute("formAction"), e !== null && (i = e, o = null));
      var m = new tf(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Dn !== 0) {
                  var S = new FormData(a, o);
                  Zr(
                    l,
                    {
                      pending: !0,
                      data: S,
                      method: a.method,
                      action: i
                    },
                    null,
                    S
                  );
                }
              } else
                typeof i == "function" && (m.preventDefault(), S = new FormData(a, o), Zr(
                  l,
                  {
                    pending: !0,
                    data: S,
                    method: a.method,
                    action: i
                  },
                  i,
                  S
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Xs = 0; Xs < rr.length; Xs++) {
    var ws = rr[Xs], Wy = ws.toLowerCase(), $y = ws[0].toUpperCase() + ws.slice(1);
    ml(
      Wy,
      "on" + $y
    );
  }
  ml(nh, "onAnimationEnd"), ml(ah, "onAnimationIteration"), ml(uh, "onAnimationStart"), ml("dblclick", "onDoubleClick"), ml("focusin", "onFocus"), ml("focusout", "onBlur"), ml(iy, "onTransitionRun"), ml(fy, "onTransitionStart"), ml(cy, "onTransitionCancel"), ml(ih, "onTransitionEnd"), xa("onMouseEnter", ["mouseout", "mouseover"]), xa("onMouseLeave", ["mouseout", "mouseover"]), xa("onPointerEnter", ["pointerout", "pointerover"]), xa("onPointerLeave", ["pointerout", "pointerover"]), Kn(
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
  var si = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Iy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(si)
  );
  function R_(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var n = t[l], a = n.event;
      n = n.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var m = n[o], S = m.instance, M = m.currentTarget;
            if (m = m.listener, S !== i && a.isPropagationStopped())
              break t;
            i = m, a.currentTarget = M;
            try {
              i(a);
            } catch (R) {
              nf(R);
            }
            a.currentTarget = null, i = S;
          }
        else
          for (o = 0; o < n.length; o++) {
            if (m = n[o], S = m.instance, M = m.currentTarget, m = m.listener, S !== i && a.isPropagationStopped())
              break t;
            i = m, a.currentTarget = M;
            try {
              i(a);
            } catch (R) {
              nf(R);
            }
            a.currentTarget = null, i = S;
          }
      }
    }
  }
  function mt(t, e) {
    var l = e[y0];
    l === void 0 && (l = e[y0] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    l.has(n) || (U_(e, t, 2, !1), l.add(n));
  }
  function Gs(t, e, l) {
    var n = 0;
    e && (n |= 4), U_(
      l,
      t,
      n,
      e
    );
  }
  var lc = "_reactListening" + Math.random().toString(36).slice(2);
  function js(t) {
    if (!t[lc]) {
      t[lc] = !0, S0.forEach(function(l) {
        l !== "selectionchange" && (Iy.has(l) || Gs(l, !1, t), Gs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[lc] || (e[lc] = !0, Gs("selectionchange", !1, e));
    }
  }
  function U_(t, e, l, n) {
    switch (bm(e)) {
      case 2:
        var a = Qg;
        break;
      case 8:
        a = Zg;
        break;
      default:
        a = fo;
    }
    l = a.bind(
      null,
      e,
      l,
      t
    ), a = void 0, !kc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: a
    }) : t.addEventListener(e, l, !0) : a !== void 0 ? t.addEventListener(e, l, {
      passive: a
    }) : t.addEventListener(e, l, !1);
  }
  function Vs(t, e, l, n, a) {
    var i = n;
    if ((e & 1) === 0 && (e & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var m = n.stateNode.containerInfo;
          if (m === a) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var S = o.tag;
              if ((S === 3 || S === 4) && o.stateNode.containerInfo === a)
                return;
              o = o.return;
            }
          for (; m !== null; ) {
            if (o = Zn(m), o === null) return;
            if (S = o.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              n = i = o;
              continue t;
            }
            m = m.parentNode;
          }
        }
        n = n.return;
      }
    U0(function() {
      var M = i, R = Jc(l), q = [];
      t: {
        var z = fh.get(t);
        if (z !== void 0) {
          var N = tf, K = t;
          switch (t) {
            case "keypress":
              if (Ii(l) === 0) break t;
            case "keydown":
            case "keyup":
              N = qv;
              break;
            case "focusin":
              K = "focus", N = Pc;
              break;
            case "focusout":
              K = "blur", N = Pc;
              break;
            case "beforeblur":
            case "afterblur":
              N = Pc;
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
              N = q0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = Ov;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = jv;
              break;
            case nh:
            case ah:
            case uh:
              N = Mv;
              break;
            case ih:
              N = Lv;
              break;
            case "scroll":
            case "scrollend":
              N = bv;
              break;
            case "wheel":
              N = Zv;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = xv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = X0;
              break;
            case "submit":
              N = wv;
              break;
            case "toggle":
            case "beforetoggle":
              N = Jv;
          }
          var $ = (e & 4) !== 0, ot = !$ && (t === "scroll" || t === "scrollend"), A = $ ? z !== null ? z + "Capture" : null : z;
          $ = [];
          for (var E = M, x; E !== null; ) {
            var Y = E;
            if (x = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || x === null || A === null || (Y = Ru(E, A), Y != null && $.push(
              oi(E, Y, x)
            )), ot) break;
            E = E.return;
          }
          0 < $.length && (z = new N(
            z,
            K,
            null,
            l,
            R
          ), q.push({ event: z, listeners: $ }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (N = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", N && l !== Kc && (K = l.relatedTarget || l.fromElement) && (Zn(K) || K[Aa]))
            break t;
          (z || N) && (K = R.window === R ? R : (N = R.ownerDocument) ? N.defaultView || N.parentWindow : window, z ? (N = l.relatedTarget || l.toElement, z = M, N = N ? Zn(N) : null, N !== null && (ot = s(N), $ = N.tag, N !== ot || $ !== 5 && $ !== 27 && $ !== 6) && (N = null)) : (z = null, N = M), z !== N && ($ = q0, Y = "onMouseLeave", A = "onMouseEnter", E = "mouse", (t === "pointerout" || t === "pointerover") && ($ = X0, Y = "onPointerLeave", A = "onPointerEnter", E = "pointer"), ot = z == null ? K : Cu(z), x = N == null ? K : Cu(N), K = new $(
            Y,
            E + "leave",
            z,
            l,
            R
          ), K.target = ot, K.relatedTarget = x, Y = null, Zn(R) === M && ($ = new $(
            A,
            E + "enter",
            N,
            l,
            R
          ), $.target = x, $.relatedTarget = ot, Y = $), ot = Y, $ = z && N ? J(
            z,
            N,
            Py
          ) : null, z !== null && H_(
            q,
            K,
            z,
            $,
            !1
          ), N !== null && ot !== null && H_(
            q,
            ot,
            N,
            $,
            !0
          )));
        }
        t: {
          if (z = M ? Cu(M) : window, N = z.nodeName && z.nodeName.toLowerCase(), N === "select" || N === "input" && z.type === "file")
            var W = K0;
          else if (Q0(z))
            if (J0)
              W = ny;
            else {
              W = ey;
              var gt = ty;
            }
          else
            N = z.nodeName, !N || N.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? M && Zc(M.elementType) && (W = K0) : W = ly;
          if (W && (W = W(t, M))) {
            Z0(
              q,
              W,
              l,
              R
            );
            break t;
          }
          gt && gt(t, z, M);
        }
        switch (gt = M ? Cu(M) : window, t) {
          case "focusin":
            (Q0(gt) || gt.contentEditable === "true") && (Ya = gt, ir = M, Gu = null);
            break;
          case "focusout":
            Gu = ir = Ya = null;
            break;
          case "mousedown":
            fr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            fr = !1, eh(q, l, R);
            break;
          case "selectionchange":
            if (uy) break;
          case "keydown":
          case "keyup":
            eh(q, l, R);
        }
        var tt;
        if (er)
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
          Ha ? V0(t, l) && (ut = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (ut = "onCompositionStart");
        ut && (w0 && l.locale !== "ko" && (Ha || ut !== "onCompositionStart" ? ut === "onCompositionEnd" && Ha && (tt = H0()) : (rn = R, Wc = "value" in rn ? rn.value : rn.textContent, Ha = !0)), gt = nc(M, ut), 0 < gt.length && (ut = new B0(
          ut,
          t,
          null,
          l,
          R
        ), q.push({ event: ut, listeners: gt }), tt ? ut.data = tt : (tt = L0(l), tt !== null && (ut.data = tt)))), (tt = kv ? Wv(t, l) : $v(t, l)) && (ut = nc(M, "onBeforeInput"), 0 < ut.length && (gt = new B0(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          R
        ), q.push({
          event: gt,
          listeners: ut
        }), gt.data = tt)), ky(
          q,
          t,
          M,
          l,
          R
        );
      }
      R_(q, e);
    });
  }
  function oi(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function nc(t, e) {
    for (var l = e + "Capture", n = []; t !== null; ) {
      var a = t, i = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || i === null || (a = Ru(t, l), a != null && n.unshift(
        oi(t, a, i)
      ), a = Ru(t, e), a != null && n.push(
        oi(t, a, i)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function Py(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function H_(t, e, l, n, a) {
    for (var i = e._reactName, o = []; l !== null && l !== n; ) {
      var m = l, S = m.alternate, M = m.stateNode;
      if (m = m.tag, S !== null && S === n) break;
      m !== 5 && m !== 26 && m !== 27 || M === null || (S = M, a ? (M = Ru(l, i), M != null && o.unshift(
        oi(l, M, S)
      )) : a || (M = Ru(l, i), M != null && o.push(
        oi(l, M, S)
      ))), l = l.return;
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var tg = /\r\n?/g, eg = /\u0000|\uFFFD/g;
  function Y_(t) {
    return (typeof t == "string" ? t : "" + t).replace(tg, `
`).replace(eg, "");
  }
  function q_(t, e) {
    return e = Y_(e), Y_(t) === e;
  }
  function Nt(t, e, l, n, a, i) {
    switch (l) {
      case "children":
        if (typeof n == "string")
          e === "body" || e === "textarea" && n === "" || Ca(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          e !== "body" && Ca(t, "" + n);
        else return;
        break;
      case "className":
        ki(t, "class", n);
        break;
      case "tabIndex":
        ki(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ki(t, l, n);
        break;
      case "style":
        C0(t, n, i);
        return;
      case "data":
        if (e !== "object") {
          ki(t, "data", n);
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
        n = Wi(n), t.setAttribute(l, n);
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
          typeof i == "function" && (l === "formAction" ? (e !== "input" && Nt(t, e, "name", a.name, a, null), Nt(
            t,
            e,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Nt(
            t,
            e,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Nt(
            t,
            e,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Nt(t, e, "encType", a.encType, a, null), Nt(t, e, "method", a.method, a, null), Nt(t, e, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(l);
          break;
        }
        n = Wi(n), t.setAttribute(l, n);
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
            if (a.children != null) throw Error(f(60));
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
        l = Wi(n), t.setAttributeNS(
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
        mt("beforetoggle", t), mt("toggle", t), Fi(t, "popover", n);
        break;
      case "xlinkActuate":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        jl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        jl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Fi(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Sv.get(l) || l, Fi(t, l, n);
        else return;
    }
    Ot = !0;
  }
  function Ls(t, e, l, n, a, i) {
    switch (l) {
      case "style":
        C0(t, n, i);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(f(61));
          if (l = n.__html, l != null) {
            if (a.children != null) throw Error(f(60));
            (i != null ? i.__html : void 0) !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Ca(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Ca(t, "" + n);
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
            if (l[0] === "o" && l[1] === "n" && (a = l.endsWith("Capture"), i = l.slice(2, a ? l.length - 7 : void 0), e = t[Me] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, a), typeof n == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, n, a);
              break t;
            }
            Ot = !0, l in t ? t[l] = n : n === !0 ? t.setAttribute(l, "") : Fi(t, l, n);
          }
        return;
    }
    Ot = !0;
  }
  function ve(t, e, l) {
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
        var n = !1, a = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(f(137, e));
                default:
                  Nt(t, e, i, o, l, null);
              }
          }
        a && Nt(t, e, "srcSet", l.srcSet, l, null), n && Nt(t, e, "src", l.src, l, null);
        return;
      case "input":
        mt("invalid", t);
        var m = i = o = a = null, S = null, M = null;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var R = l[n];
            if (R != null)
              switch (n) {
                case "name":
                  a = R;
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
                  Nt(t, e, n, R, l, null);
              }
          }
        M0(
          t,
          i,
          m,
          S,
          M,
          o,
          a,
          !1
        );
        return;
      case "select":
        mt("invalid", t), n = o = i = null;
        for (a in l)
          if (l.hasOwnProperty(a) && (m = l[a], m != null))
            switch (a) {
              case "value":
                i = m;
                break;
              case "defaultValue":
                o = m;
                break;
              case "multiple":
                n = m;
              default:
                Nt(t, e, a, m, l, null);
            }
        e = i, l = o, t.multiple = !!n, e != null ? Na(t, !!n, e, !1) : l != null && Na(t, !!n, l, !0);
        return;
      case "textarea":
        mt("invalid", t), i = a = n = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (m = l[o], m != null))
            switch (o) {
              case "value":
                n = m;
                break;
              case "defaultValue":
                a = m;
                break;
              case "children":
                i = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(f(91));
                break;
              default:
                Nt(t, e, o, m, l, null);
            }
        x0(t, n, a, i);
        return;
      case "option":
        for (S in l)
          if (l.hasOwnProperty(S) && (n = l[S], n != null))
            switch (S) {
              case "selected":
                t.selected = n && typeof n != "function" && typeof n != "symbol";
                break;
              default:
                Nt(t, e, S, n, l, null);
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
        for (n = 0; n < si.length; n++)
          mt(si[n], t);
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
        if (Zc(e)) {
          for (R in l)
            l.hasOwnProperty(R) && (n = l[R], n !== void 0 && Ls(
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
      l.hasOwnProperty(m) && (n = l[m], n != null && Nt(t, e, m, n, l, null));
  }
  var lg = {};
  function ng(t, e, l, n) {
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
        var a = null, i = null, o = null, m = null, S = null, M = null, R = null;
        for (N in l) {
          var q = l[N];
          if (l.hasOwnProperty(N) && q != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = q;
              default:
                n.hasOwnProperty(N) || Nt(t, e, N, null, n, q);
            }
        }
        for (var z in n) {
          var N = n[z];
          if (q = l[z], n.hasOwnProperty(z) && (N != null || q != null))
            switch (z) {
              case "type":
                N !== q && (Ot = !0), i = N;
                break;
              case "name":
                N !== q && (Ot = !0), a = N;
                break;
              case "checked":
                N !== q && (Ot = !0), M = N;
                break;
              case "defaultChecked":
                N !== q && (Ot = !0), R = N;
                break;
              case "value":
                N !== q && (Ot = !0), o = N;
                break;
              case "defaultValue":
                N !== q && (Ot = !0), m = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(f(137, e));
                break;
              default:
                N !== q && Nt(
                  t,
                  e,
                  z,
                  N,
                  n,
                  q
                );
            }
        }
        Lc(
          t,
          o,
          m,
          S,
          M,
          R,
          i,
          a
        );
        return;
      case "select":
        N = o = m = z = null;
        for (i in l)
          if (S = l[i], l.hasOwnProperty(i) && S != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                N = S;
              default:
                n.hasOwnProperty(i) || Nt(
                  t,
                  e,
                  i,
                  null,
                  n,
                  S
                );
            }
        for (a in n)
          if (i = n[a], S = l[a], n.hasOwnProperty(a) && (i != null || S != null))
            switch (a) {
              case "value":
                i !== S && (Ot = !0), z = i;
                break;
              case "defaultValue":
                i !== S && (Ot = !0), m = i;
                break;
              case "multiple":
                i !== S && (Ot = !0), o = i;
              default:
                i !== S && Nt(
                  t,
                  e,
                  a,
                  i,
                  n,
                  S
                );
            }
        e = m, l = o, n = N, z != null ? Na(t, !!l, z, !1) : !!n != !!l && (e != null ? Na(t, !!l, e, !0) : Na(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        N = z = null;
        for (m in l)
          if (a = l[m], l.hasOwnProperty(m) && a != null && !n.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Nt(t, e, m, null, n, a);
            }
        for (o in n)
          if (a = n[o], i = l[o], n.hasOwnProperty(o) && (a != null || i != null))
            switch (o) {
              case "value":
                a !== i && (Ot = !0), z = a;
                break;
              case "defaultValue":
                a !== i && (Ot = !0), N = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(f(91));
                break;
              default:
                a !== i && Nt(t, e, o, a, n, i);
            }
        D0(t, z, N);
        return;
      case "option":
        for (var K in l)
          if (z = l[K], l.hasOwnProperty(K) && z != null && !n.hasOwnProperty(K))
            switch (K) {
              case "selected":
                t.selected = !1;
                break;
              default:
                Nt(
                  t,
                  e,
                  K,
                  null,
                  n,
                  z
                );
            }
        for (S in n)
          if (z = n[S], N = l[S], n.hasOwnProperty(S) && z !== N && (z != null || N != null))
            switch (S) {
              case "selected":
                z !== N && (Ot = !0), t.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Nt(
                  t,
                  e,
                  S,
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
        if (Zc(e)) {
          for (var ot in l)
            z = l[ot], l.hasOwnProperty(ot) && z !== void 0 && !n.hasOwnProperty(ot) && Ls(
              t,
              e,
              ot,
              void 0,
              n,
              z
            );
          for (R in n)
            z = n[R], N = l[R], !n.hasOwnProperty(R) || z === N || z === void 0 && N === void 0 || Ls(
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
    for (q in n)
      z = n[q], N = l[q], !n.hasOwnProperty(q) || z === N || z == null && N == null || Nt(t, e, q, z, n, N);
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
  function ag() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), n = 0; n < l.length; n++) {
        var a = l[n], i = a.transferSize, o = a.initiatorType, m = a.duration;
        if (i && m && B_(o)) {
          for (o = 0, m = a.responseEnd, n += 1; n < l.length; n++) {
            var S = l[n], M = S.startTime;
            if (M > m) break;
            var R = S.transferSize, q = S.initiatorType;
            R && B_(q) && (S = S.responseEnd, o += R * (S < m ? 1 : (m - M) / (S - M)));
          }
          if (--n, e += 8 * (i + o) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Qs = null, Zs = null;
  function hi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function X_(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function w_(t, e) {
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
    return l = hi(
      l
    ).createElement(t), l[oe] = n, l[Me] = e, ve(l, t, e), ne(l), l;
  }
  function Ks(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Js = null;
  function ug() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Js ? !1 : (Js = t, !0) : (Js = null, !1);
  }
  var Fs = typeof setTimeout == "function" ? setTimeout : void 0, ig = typeof clearTimeout == "function" ? clearTimeout : void 0, j_ = typeof Promise == "function" ? Promise : void 0, V_ = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Fs, fg = typeof queueMicrotask == "function" ? queueMicrotask : typeof j_ < "u" ? function(t) {
    return j_.resolve(null).then(t).catch(cg);
  } : Fs;
  function cg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function xn(t) {
    return t === "head";
  }
  function L_(t, e) {
    var l = e, n = 0;
    do {
      var a = l.nextSibling;
      if (t.removeChild(l), a && a.nodeType === 8)
        if (l = a.data, l === "/$" || l === "/&") {
          if (n === 0) {
            t.removeChild(a), _u(e);
            return;
          }
          n--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          n++;
        else if (l === "html")
          lo(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, lo(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, m = i.nodeName;
            i[Nu] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && lo(t.ownerDocument.body);
      l = a;
    } while (l);
    _u(e);
  }
  function Q_(t, e) {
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
  function Z_(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var n = 1;
      else
        for (var a = n = 0; a < e.length; a++) {
          var i = e[a];
          0 < i.width && 0 < i.height && n++;
        }
      n === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function K_(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function rg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ks(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return rg(e, l, t);
  }
  function sg(t) {
    return t.documentElement.clientHeight;
  }
  function og(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function hg(t, e, l, n, a, i, o, m, S) {
    var M = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var R = M.startViewTransition({
        update: function() {
          var z = M.defaultView, N = z.navigation && z.navigation.transition, K = M.fonts.status;
          n();
          var $ = [];
          if (K === "loaded" && (sg(M), M.fonts.status === "loading" && $.push(M.fonts.ready)), K = $.length, t !== null)
            for (var ot = t.suspenseyImages, A = 0, E = 0; E < ot.length; E++) {
              var x = ot[E];
              if (!x.complete) {
                var Y = x.getBoundingClientRect();
                if (0 < Y.bottom && 0 < Y.right && Y.top < z.innerHeight && Y.left < z.innerWidth) {
                  if (A += dm(x), A > ic) {
                    $.length = K;
                    break;
                  }
                  x = new Promise(
                    og.bind(x)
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
            ]).then(a, a), (N ? Promise.allSettled([N.finished, z]) : z).then(i, i);
          if (a(), N)
            return N.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      M.__reactViewTransition = R;
      var q = [];
      return R.ready.then(
        function() {
          for (var z = M.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < z.length; N++) {
            var K = z[N], $ = K.effect, ot = $.pseudoElement;
            if (ot != null && ot.startsWith("::view-transition")) {
              q.push(K), K = $.getKeyframes();
              for (var A = ot = void 0, E = !0, x = 0; x < K.length; x++) {
                var Y = K[x], W = Y.width;
                if (ot === void 0) ot = W;
                else if (ot !== W) {
                  E = !1;
                  break;
                }
                if (W = Y.height, A === void 0) A = W;
                else if (A !== W) {
                  E = !1;
                  break;
                }
                delete Y.width, delete Y.height, Y.transform === "none" && delete Y.transform;
              }
              E && ot !== void 0 && A !== void 0 && ($.setKeyframes(K), E = getComputedStyle(
                $.target,
                $.pseudoElement
              ), E.width !== ot || E.height !== A) && (E = K[0], E.width = ot, E.height = A, E = K[K.length - 1], E.width = ot, E.height = A, $.setKeyframes(K));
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
            n(), a(), o();
          }
        }
      ), R.finished.finally(function() {
        for (var z = 0; z < q.length; z++)
          q[z].cancel();
        M.__reactViewTransition === R && (M.__reactViewTransition = null), m();
      }), R;
    } catch {
      return n(), a(), o(), null;
    }
  }
  function ha(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  ha.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : B({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, ha.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < l.length; a++) {
      var i = l[a].effect;
      i !== null && i.target === t && i.pseudoElement === e && n.push(l[a]);
    }
    return n;
  }, ha.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function J_(t) {
    return {
      name: t,
      group: new ha("group", t),
      imagePair: new ha("image-pair", t),
      old: new ha("old", t),
      new: new ha("new", t)
    };
  }
  function ke(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  ke.prototype.addEventListener = function(t, e, l) {
    var n = null, a = null;
    if (!(l != null && typeof l != "boolean" && (n = l.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (k_(i, t, e, l) === -1) {
        var o = this, m = e;
        l != null && typeof l != "boolean" && l.once === !0 && (m = function(S) {
          o.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, S) : e.handleEvent(S);
        }), n !== null && (a = o.removeEventListener.bind(
          o,
          t,
          e,
          l
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = cu(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: m,
          cleanup: a
        }), p(
          this._fragmentFiber.child,
          !1,
          dg,
          t,
          m,
          n
        );
      }
      this._eventListeners = i;
    }
  };
  function dg(t, e, l, n) {
    return C(t).addEventListener(
      e,
      l,
      n
    ), !1;
  }
  ke.prototype.removeEventListener = function(t, e, l) {
    var n = this._eventListeners;
    if (n !== null && (e = k_(
      n,
      t,
      e,
      l
    ), e !== -1)) {
      var a = n[e];
      l = a.attachedListener;
      var i = a.cleanup;
      a = cu(a.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        _g,
        t,
        l,
        a
      ), n.splice(e, 1), i !== null && i();
    }
  };
  function _g(t, e, l, n) {
    return C(t).removeEventListener(
      e,
      l,
      n
    ), !1;
  }
  function cu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function F_(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function k_(t, e, l, n) {
    if (t.length === 0) return -1;
    n = F_(n);
    for (var a = 0; a < t.length; a++) {
      var i = t[a];
      if (i.type === e && i.listener === l && F_(i.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  ke.prototype.dispatchEvent = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = C(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var n = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var a = 0; a < l.length; a++) {
          var i = l[a];
          n.addEventListener(
            i.type,
            i.attachedListener,
            cu(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(n), t = n.dispatchEvent(t), l)
        for (a = 0; a < l.length; a++)
          i = l[a], n.removeEventListener(
            i.type,
            i.attachedListener,
            cu(i.optionsOrUseCapture)
          );
      return e.removeChild(n), t;
    }
    return e.dispatchEvent(t);
  }, ke.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      W_,
      t,
      void 0,
      void 0
    );
  };
  function W_(t, e) {
    return t.tag === 6 ? !1 : (t = C(t), Ag(t, e));
  }
  ke.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Ws,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !W_(e[l], t); l--) ;
  };
  function Ws(t, e) {
    return e.push(t), !1;
  }
  ke.prototype.blur = function() {
    var t = b(
      this._fragmentFiber
    );
    t !== null && (t = C(t), t = hi(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      mg,
      t,
      void 0,
      void 0
    ));
  };
  function mg(t, e) {
    return t.tag === 6 ? !1 : (t = C(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  ke.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      vg,
      t,
      void 0,
      void 0
    );
  };
  function vg(t, e) {
    return t.tag === 6 || (t = C(t), e.observe(t)), !1;
  }
  ke.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        yg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Sl.length; l++) {
        var n = Sl[l];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Sl[e++] = n;
      }
      Sl.length = e;
    }
  };
  function yg(t, e) {
    return t.tag === 6 || (t = C(t), e.unobserve(t)), !1;
  }
  var Sl = [], $s = !1;
  function gg(t, e, l) {
    Sl.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), $s || ($s = !0, Mg(function() {
      $s = !1;
      var n = Sl;
      Sl = [];
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  ke.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      pg,
      t,
      void 0,
      void 0
    ), t;
  };
  function pg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = C(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  ke.prototype.getRootNode = function(t) {
    var e = b(
      this._fragmentFiber
    );
    return e === null ? this : C(e).getRootNode(t);
  }, ke.prototype.compareDocumentPosition = function(t) {
    var e = b(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      Ws,
      l,
      void 0,
      void 0
    );
    var n = C(e);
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
      var a = n = l.compareDocumentPosition(t);
      return l === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = U(e)[1], l === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = C(l).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = C(l[0]), a = C(l[l.length - 1]);
    var i = D(this._fragmentFiber) ? e.parentElement : n;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = e.compareDocumentPosition(t), m = a.compareDocumentPosition(t), S = o & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = n && i && o & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, e = n && e === t || i && a === t || S || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && e === t || !i && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Sg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Sg(t, e, l, n, a) {
    var i = Zn(a);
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
        return i = a.ownerDocument, a === i || a === i.documentElement || a === i.body;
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
      j
    ), e === null ? e = !1 : (p(
      e,
      !0,
      L,
      i,
      l
    ), i = w, w = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === n) && (e = J(
      n,
      i,
      j
    ), e === null ? e = !1 : (p(
      e,
      !0,
      Q,
      i,
      n
    ), i = w, G = w = null, e = i !== null)), e) : !1;
  }
  function $_(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  ke.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(f(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Ws,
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
        t = C(n), $_(t, l);
        return;
      }
      if (n = C(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          l = "host" in n ? n.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = l ? e.length - 1 : 0; n !== (l ? -1 : e.length); ) {
      var a = e[n];
      a.tag === 6 ? (a = C(a), $_(a, l)) : C(a).scrollIntoView(t), n += l ? -1 : 1;
    }
  };
  function Tg(t, e) {
    return t = C(t), I_(t, e), !1;
  }
  function I_(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function P_(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          cu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, m = 0; m < Sl.length; m++) {
        var S = Sl[m];
        (S.fragmentInstance !== e || S.observer !== i || S.instance !== t) && (Sl[o++] = S);
      }
      Sl.length = o, i.observe(t);
    }), I_(t, e));
  }
  function bg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var a = l[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          cu(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? gg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Is(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Is(l), Ji(l);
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
  function Eg(t, e, l, n) {
    for (; t.nodeType === 1; ) {
      var a = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[Nu])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = sl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Og(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function tm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = sl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ps(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function to(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function zg(t, e) {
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
  var eo = null;
  function em(t) {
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
  function lm(t) {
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
  function Ag(t, e) {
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
  function Mg(t) {
    V_(function() {
      V_(function(e) {
        return t(e);
      });
    });
  }
  function nm(t, e, l) {
    switch (e = hi(l), t) {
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
  function am(t, e, l) {
    for (var n in l) {
      var a = l[n];
      l.hasOwnProperty(n) && a != null && Nt(t, e, n, null, lg, a);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Ol && (t.onclick = null), Ji(t);
  }
  function lo(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ji(t);
  }
  var ol = /* @__PURE__ */ new Map(), um = /* @__PURE__ */ new Set();
  function di(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var tn = it.d;
  it.d = {
    f: Dg,
    r: xg,
    D: Ng,
    C: Cg,
    L: Rg,
    m: Ug,
    X: Yg,
    S: Hg,
    M: qg
  };
  function Dg() {
    var t = tn.f(), e = $f();
    return t || e;
  }
  function xg(t) {
    var e = Ma(t);
    e !== null && e.tag === 5 && e.type === "form" ? fd(e) : tn.r(t);
  }
  var ru = typeof document > "u" ? null : document;
  function im(t, e, l) {
    var n = ru;
    if (n && typeof e == "string" && e) {
      var a = nl(e);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof l == "string" && (a += '[crossorigin="' + l + '"]'), um.has(a) || (um.add(a), t = { rel: t, crossOrigin: l, href: e }, n.querySelector(a) === null && (e = n.createElement("link"), ve(e, "link", t), ne(e), n.head.appendChild(e)));
    }
  }
  function Ng(t) {
    tn.D(t), im("dns-prefetch", t, null);
  }
  function Cg(t, e) {
    tn.C(t, e), im("preconnect", t, e);
  }
  function Rg(t, e, l) {
    tn.L(t, e, l);
    var n = ru;
    if (n && t && e) {
      var a = 'link[rel="preload"][as="' + nl(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (a += '[imagesrcset="' + nl(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (a += '[imagesizes="' + nl(
        l.imageSizes
      ) + '"]')) : a += '[href="' + nl(t) + '"]';
      var i = a;
      switch (e) {
        case "style":
          i = su(t);
          break;
        case "script":
          i = ou(t);
      }
      if (!(ol.has(i) || (t = B(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), ol.set(i, t), n.querySelector(a) !== null || e === "style" && n.querySelector(_i(i)) || e === "script" && n.querySelector(mi(i))))) {
        var o = n.createElement("link");
        ve(o, "link", t), e === "style" && (o[Ki] = !0, o.onload = o.onerror = function() {
          p0(o);
        }), ne(o), n.head.appendChild(o);
      }
    }
  }
  function Ug(t, e) {
    tn.m(t, e);
    var l = ru;
    if (l && t) {
      var n = e && typeof e.as == "string" ? e.as : "script", a = 'link[rel="modulepreload"][as="' + nl(n) + '"][href="' + nl(t) + '"]', i = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = ou(t);
      }
      if (!ol.has(i) && (t = B({ rel: "modulepreload", href: t }, e), ol.set(i, t), l.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(mi(i)))
              return;
        }
        n = l.createElement("link"), ve(n, "link", t), ne(n), l.head.appendChild(n);
      }
    }
  }
  function Hg(t, e, l) {
    tn.S(t, e, l);
    var n = ru;
    if (n && t) {
      var a = Da(n).hoistableStyles, i = su(t);
      e = e || "default";
      var o = a.get(i);
      if (!o) {
        var m = { loading: 0, preload: null };
        if (o = n.querySelector(
          _i(i)
        ))
          m.loading = 5;
        else {
          t = B(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = ol.get(i)) && no(t, l);
          var S = o = n.createElement("link");
          ne(S), ve(S, "link", t), S._p = new Promise(function(M, R) {
            S.onload = M, S.onerror = R;
          }), S.addEventListener("load", function() {
            m.loading |= 1;
          }), S.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, ac(o, e, n);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: m
        }, a.set(i, o);
      }
    }
  }
  function Yg(t, e) {
    tn.X(t, e);
    var l = ru;
    if (l && t) {
      var n = Da(l).hoistableScripts, a = ou(t), i = n.get(a);
      i || (i = l.querySelector(mi(a)), i || (t = B({ src: t, async: !0 }, e), (e = ol.get(a)) && ao(t, e), i = l.createElement("script"), ne(i), ve(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function qg(t, e) {
    tn.M(t, e);
    var l = ru;
    if (l && t) {
      var n = Da(l).hoistableScripts, a = ou(t), i = n.get(a);
      i || (i = l.querySelector(mi(a)), i || (t = B({ src: t, async: !0, type: "module" }, e), (e = ol.get(a)) && ao(t, e), i = l.createElement("script"), ne(i), ve(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, n.set(a, i));
    }
  }
  function fm(t, e, l, n) {
    var a = (a = un.current) ? di(a) : null;
    if (!a) throw Error(f(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = su(l.href), e = Da(
          a
        ).hoistableStyles, n = e.get(l), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = su(l.href);
          var i = Da(
            a
          ).hoistableStyles, o = i.get(t);
          if (o || (a = a.ownerDocument || a, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, o), (i = a.querySelector(
            _i(t)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = ol.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, ol.set(t, i)), Bg(
            a,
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
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = ou(l), e = Da(
          a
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
  function su(t) {
    return 'href="' + nl(t) + '"';
  }
  function _i(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function cm(t) {
    return B({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Bg(t, e, l, n) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[Ki] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[Ki] = !0, e.onload = e.onerror = p0.bind(null, e), ve(e, "link", l), ne(e), t.head.appendChild(e);
    n.preload = e, e.addEventListener("load", function() {
      return n.loading |= 1;
    }), e.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function ou(t) {
    return '[src="' + nl(t) + '"]';
  }
  function mi(t) {
    return "script[async]" + t;
  }
  function rm(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + nl(l.href) + '"]'
          );
          if (n)
            return e.instance = n, ne(n), n;
          var a = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), ne(n), ve(n, "style", a), ac(n, l.precedence, t), e.instance = n;
        case "stylesheet":
          a = su(l.href);
          var i = t.querySelector(
            _i(a)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, ne(i), i;
          n = cm(l), (a = ol.get(a)) && no(n, a), i = (t.ownerDocument || t).createElement("link"), ne(i);
          var o = i;
          return o._p = new Promise(function(m, S) {
            o.onload = m, o.onerror = S;
          }), ve(i, "link", n), e.state.loading |= 4, ac(i, l.precedence, t), e.instance = i;
        case "script":
          return i = ou(l.src), (a = t.querySelector(
            mi(i)
          )) ? (e.instance = a, ne(a), a) : (n = l, (a = ol.get(i)) && (n = B({}, l), ao(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), ne(a), ve(a, "link", n), t.head.appendChild(a), e.instance = a);
        case "void":
          return null;
        default:
          throw Error(f(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (n = e.instance, e.state.loading |= 4, ac(n, l.precedence, t));
    return e.instance;
  }
  function ac(t, e, l) {
    for (var n = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, i = a, o = 0; o < n.length; o++) {
      var m = n[o];
      if (m.dataset.precedence === e) i = m;
      else if (i !== a) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function no(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function ao(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var uc = null;
  function sm(t, e, l) {
    if (uc === null) {
      var n = /* @__PURE__ */ new Map(), a = uc = /* @__PURE__ */ new Map();
      a.set(l, n);
    } else
      a = uc, n = a.get(l), n || (n = /* @__PURE__ */ new Map(), a.set(l, n));
    if (n.has(t)) return n;
    for (n.set(t, null), l = l.getElementsByTagName(t), a = 0; a < l.length; a++) {
      var i = l[a];
      if (!(i[Nu] || i[oe] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(e) || "";
        o = t + o;
        var m = n.get(o);
        m ? m.push(i) : n.set(o, [i]);
      }
    }
    return n;
  }
  function uo(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Xg(t, e, l) {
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
  function om(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function hm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function dm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function _m(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += dm(e), t.suspenseyImages.push(e)), t = jg.bind(t), e.decode().then(t, t));
  }
  function wg(t, e, l, n) {
    if (l.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var a = su(n.href), i = e.querySelector(
          _i(a)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = vi.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, ne(i);
          return;
        }
        i = e.ownerDocument || e, n = cm(n), (a = ol.get(a)) && no(n, a), i = i.createElement("link"), ne(i);
        var o = i;
        o._p = new Promise(function(m, S) {
          o.onload = m, o.onerror = S;
        }), ve(i, "link", n), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = vi.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var ic = 0;
  function Gg(t, e) {
    return t.stylesheets && t.count === 0 && cc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var n = setTimeout(function() {
        if (t.stylesheets && cc(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && ic === 0 && (ic = 62500 * ag());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && cc(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > ic ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function mm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) cc(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function vi() {
    this.count--, mm(this);
  }
  function jg() {
    this.imgCount--, mm(this);
  }
  var fc = null;
  function cc(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, fc = /* @__PURE__ */ new Map(), e.forEach(Vg, t), fc = null, vi.call(t));
  }
  function Vg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = fc.get(t);
      if (l) var n = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), fc.set(t, l);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < a.length; i++) {
          var o = a[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), n = o);
        }
        n && l.set(null, n);
      }
      a = e.instance, o = a.getAttribute("data-precedence"), i = l.get(o) || n, i === n && l.set(null, a), l.set(o, a), this.count++, n = vi.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), i ? i.parentNode.insertBefore(a, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), e.state.loading |= 4;
    }
  }
  var hu = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: wl,
    _currentValue2: wl,
    _threadCount: 0
  };
  function Lg(t, e, l, n, a, i, o, m, S) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wc(0), this.hiddenUpdates = wc(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function vm(t, e, l, n, a, i, o, m, S, M, R, q) {
    return t = new Lg(
      t,
      e,
      l,
      o,
      S,
      M,
      R,
      q,
      m
    ), e = 1, i === !0 && (e |= 24), i = De(3, null, null, e), t.current = i, i.stateNode = t, e = Sr(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: n,
      isDehydrated: l,
      cache: e
    }, Or(i), t;
  }
  function ym(t) {
    return t ? (t = Xa, t) : Xa;
  }
  function gm(t, e, l, n, a, i) {
    a = ym(a), n.context === null ? n.context = a : n.pendingContext = a, n = yn(e), n.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (n.callback = i), l = gn(t, n, e), l !== null && (Re(l, t, e), Ju(l, t, e));
  }
  function pm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function io(t, e) {
    pm(t, e), (t = t.alternate) && pm(t, e);
  }
  function Sm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = kn(t, 67108864);
      e !== null && Re(e, t, 67108864), io(t, 67108864);
    }
  }
  function Tm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Fe();
      e = Gc(e);
      var l = kn(t, e);
      l !== null && Re(l, t, e), io(t, e);
    }
  }
  var du = !0;
  function Qg(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var i = it.p;
    try {
      it.p = 2, fo(t, e, l, n);
    } finally {
      it.p = i, P.T = a;
    }
  }
  function Zg(t, e, l, n) {
    var a = P.T;
    P.T = null;
    var i = it.p;
    try {
      it.p = 8, fo(t, e, l, n);
    } finally {
      it.p = i, P.T = a;
    }
  }
  function fo(t, e, l, n) {
    if (du) {
      var a = co(n);
      if (a === null)
        Vs(
          t,
          e,
          n,
          rc,
          l
        ), Em(t, n);
      else if (Jg(
        a,
        t,
        e,
        l,
        n
      ))
        n.stopPropagation();
      else if (Em(t, n), e & 4 && -1 < Kg.indexOf(t)) {
        for (; a !== null; ) {
          var i = Ma(a);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = Qn(i.pendingLanes);
                  if (o !== 0) {
                    var m = i;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; o; ) {
                      var S = 1 << 31 - je(o);
                      m.entanglements[1] |= S, o &= ~S;
                    }
                    Hl(i), (At & 6) === 0 && (Ff = we() + 500, ri(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = kn(i, 2), m !== null && Re(m, i, 2), $f(), io(i, 2);
            }
          if (i = co(n), i === null && Vs(
            t,
            e,
            n,
            rc,
            l
          ), i === a) break;
          a = i;
        }
        a !== null && n.stopPropagation();
      } else
        Vs(
          t,
          e,
          n,
          null,
          l
        );
    }
  }
  function co(t) {
    return t = Jc(t), ro(t);
  }
  var rc = null;
  function ro(t) {
    if (rc = null, t = Zn(t), t !== null) {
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
    return rc = t, null;
  }
  function bm(t) {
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
        switch (av()) {
          case f0:
            return 2;
          case c0:
            return 8;
          case ji:
          case uv:
            return 32;
          case r0:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var so = !1, Nn = null, Cn = null, Rn = null, yi = /* @__PURE__ */ new Map(), gi = /* @__PURE__ */ new Map(), Un = [], Kg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Em(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Nn = null;
        break;
      case "dragenter":
      case "dragleave":
        Cn = null;
        break;
      case "mouseover":
      case "mouseout":
        Rn = null;
        break;
      case "pointerover":
      case "pointerout":
        yi.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gi.delete(e.pointerId);
    }
  }
  function pi(t, e, l, n, a, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: n,
      nativeEvent: i,
      targetContainers: [a]
    }, e !== null && (e = Ma(e), e !== null && Sm(e)), t) : (t.eventSystemFlags |= n, e = t.targetContainers, a !== null && e.indexOf(a) === -1 && e.push(a), t);
  }
  function Jg(t, e, l, n, a) {
    switch (e) {
      case "focusin":
        return Nn = pi(
          Nn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "dragenter":
        return Cn = pi(
          Cn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "mouseover":
        return Rn = pi(
          Rn,
          t,
          e,
          l,
          n,
          a
        ), !0;
      case "pointerover":
        var i = a.pointerId;
        return yi.set(
          i,
          pi(
            yi.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return i = a.pointerId, gi.set(
          i,
          pi(
            gi.get(i) || null,
            t,
            e,
            l,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function Om(t) {
    var e = Zn(t.target);
    if (e !== null) {
      var l = s(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = h(l), e !== null) {
            t.blockedOn = e, v0(t.priority, function() {
              Tm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = d(l), e !== null) {
            t.blockedOn = e, v0(t.priority, function() {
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
  function sc(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = co(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var n = new l.constructor(
          l.type,
          l
        );
        Kc = n, l.target.dispatchEvent(n), Kc = null;
      } else
        return e = Ma(l), e !== null && Sm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function zm(t, e, l) {
    sc(t) && l.delete(e);
  }
  function Fg() {
    so = !1, Nn !== null && sc(Nn) && (Nn = null), Cn !== null && sc(Cn) && (Cn = null), Rn !== null && sc(Rn) && (Rn = null), yi.forEach(zm), gi.forEach(zm);
  }
  function oc(t, e) {
    t.blockedOn === e && (t.blockedOn = null, so || (so = !0, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      Fg
    )));
  }
  var hc = null;
  function Am(t) {
    hc !== t && (hc = t, _.unstable_scheduleCallback(
      _.unstable_NormalPriority,
      function() {
        hc === t && (hc = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], n = t[e + 1], a = t[e + 2];
          if (typeof n != "function") {
            if (ro(n || l) === null)
              continue;
            break;
          }
          var i = Ma(l);
          i !== null && (t.splice(e, 3), e -= 3, Zr(
            i,
            {
              pending: !0,
              data: a,
              method: l.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function _u(t) {
    function e(S) {
      return oc(S, t);
    }
    Nn !== null && oc(Nn, t), Cn !== null && oc(Cn, t), Rn !== null && oc(Rn, t), yi.forEach(e), gi.forEach(e);
    for (var l = 0; l < Un.length; l++) {
      var n = Un[l];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < Un.length && (l = Un[0], l.blockedOn === null); )
      Om(l), l.blockedOn === null && Un.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (n = 0; n < l.length; n += 3) {
        var a = l[n], i = l[n + 1], o = a[Me] || null;
        if (typeof i == "function")
          o || Am(l);
        else if (o) {
          var m = null;
          if (i && i.hasAttribute("formAction")) {
            if (a = i, o = i[Me] || null)
              m = o.formAction;
            else if (ro(a) !== null) continue;
          } else m = o.action;
          typeof m == "function" ? l[n + 1] = m : (l.splice(n, 3), n -= 3), Am(l);
        }
      }
  }
  function Mm() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return a = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      a !== null && (a(), a = null), n || setTimeout(l, 20);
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
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), a !== null && (a(), a = null);
      };
    }
  }
  function oo(t) {
    this._internalRoot = t;
  }
  dc.prototype.render = oo.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(f(409));
    var l = e.current, n = Fe();
    gm(l, n, t, e, null, null);
  }, dc.prototype.unmount = oo.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      gm(t.current, 2, null, t, null, null), $f(), e[Aa] = null;
    }
  };
  function dc(t) {
    this._internalRoot = t;
  }
  dc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = m0();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Un.length && e !== 0 && e < Un[l].priority; l++) ;
      Un.splice(l, 0, t), l === 0 && Om(t);
    }
  };
  var Dm = u.version;
  if (Dm !== "19.3.1")
    throw Error(
      f(
        527,
        Dm,
        "19.3.1"
      )
    );
  it.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(f(188)) : (t = Object.keys(t).join(","), Error(f(268, t)));
    return t = g(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var kg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: P,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var _c = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!_c.isDisabled && _c.supportsFiber)
      try {
        Mu = _c.inject(
          kg
        ), Ge = _c;
      } catch {
      }
  }
  return Si.createRoot = function(t, e) {
    if (!r(t)) throw Error(f(299));
    var l = !1, n = "", a = yd, i = gd, o = pd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (n = e.identifierPrefix), e.onUncaughtError !== void 0 && (a = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError)), e = vm(
      t,
      1,
      !1,
      null,
      null,
      l,
      n,
      null,
      a,
      i,
      o,
      Mm
    ), t[Aa] = e.current, js(t), new oo(e);
  }, Si.hydrateRoot = function(t, e, l) {
    if (!r(t)) throw Error(f(299));
    var n = !1, a = "", i = yd, o = gd, m = pd, S = null;
    return l != null && (l.unstable_strictMode === !0 && (n = !0), l.identifierPrefix !== void 0 && (a = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (m = l.onRecoverableError), l.formState !== void 0 && (S = l.formState)), e = vm(
      t,
      1,
      !0,
      e,
      l ?? null,
      n,
      a,
      S,
      i,
      o,
      m,
      Mm
    ), e.context = ym(null), l = e.current, n = Fe(), n = Gc(n), a = yn(n), a.callback = null, gn(l, a, n), l = n, e.current.lanes = l, xu(e, l), Hl(e), t[Aa] = e.current, js(t), new dc(e);
  }, Si.version = "19.3.1", Si;
}
var qm;
function u2() {
  if (qm) return _o.exports;
  qm = 1;
  function _() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_);
      } catch (u) {
        console.error(u);
      }
  }
  return _(), _o.exports = a2(), _o.exports;
}
var i2 = u2(), go = { exports: {} }, Ti = {};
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
function f2() {
  if (Bm) return Ti;
  Bm = 1;
  var _ = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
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
  return Ti.Fragment = u, Ti.jsx = c, Ti.jsxs = c, Ti;
}
var Xm;
function c2() {
  return Xm || (Xm = 1, go.exports = f2()), go.exports;
}
var Yt = c2();
function en(_) {
  if (_ === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return _;
}
function u1(_, u) {
  _.prototype = Object.create(u.prototype), _.prototype.constructor = _, _.__proto__ = u;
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
}, Di = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, jo, ge, Gt, dl = 1e8, Rt = 1 / dl, Mo = Math.PI * 2, r2 = Mo / 4, s2 = 0, i1 = Math.sqrt, o2 = Math.cos, h2 = Math.sin, fe = function(u) {
  return typeof u == "string";
}, Jt = function(u) {
  return typeof u == "function";
}, nn = function(u) {
  return typeof u == "number";
}, Vo = function(u) {
  return typeof u > "u";
}, Xl = function(u) {
  return typeof u == "object";
}, He = function(u) {
  return u !== !1;
}, Lo = function() {
  return typeof window < "u";
}, mc = function(u) {
  return Jt(u) || fe(u);
}, f1 = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Te = Array.isArray, d2 = /random\([^)]+\)/g, _2 = /,\s*/g, wm = /(?:-?\.?\d|\.)+/gi, c1 = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, vu = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, po = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, r1 = /[+-]=-?[.\d]+/, m2 = /[^,'"\[\]\s]+/gi, v2 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, Lt, Yl, Do, Qo, el = {}, pc = {}, s1, o1 = function(u) {
  return (pc = Tu(u, el)) && Xe;
}, Zo = function(u, c) {
  return console.warn("Invalid property", u, "set to", c, "Missing plugin? gsap.registerPlugin()");
}, xi = function(u, c) {
  return !c && console.warn(u);
}, h1 = function(u, c) {
  return u && (el[u] = c) && pc && (pc[u] = c) || el;
}, Ni = function() {
  return 0;
}, y2 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, vc = {
  suppressEvents: !0,
  kill: !1
}, g2 = {
  suppressEvents: !0
}, Ko = {}, Xn = [], xo = {}, d1, We = {}, So = {}, Gm = 30, yc = [], Jo = "", Fo = function(u) {
  var c = u[0], f, r;
  if (Xl(c) || Jt(c) || (u = [u]), !(f = (c._gsap || {}).harness)) {
    for (r = yc.length; r-- && !yc[r].targetTest(c); )
      ;
    f = yc[r];
  }
  for (r = u.length; r--; )
    u[r] && (u[r]._gsap || (u[r]._gsap = new Y1(u[r], f))) || u.splice(r, 1);
  return u;
}, pa = function(u) {
  return u._gsap || Fo(_l(u))[0]._gsap;
}, _1 = function(u, c, f) {
  return (f = u[c]) && Jt(f) ? u[c]() : Vo(f) && u.getAttribute && u.getAttribute(c) || f;
}, Ye = function(u, c) {
  return (u = u.split(",")).forEach(c) || u;
}, kt = function(u) {
  return Math.round(u * 1e5) / 1e5 || 0;
}, Vt = function(u) {
  return Math.round(u * 1e7) / 1e7 || 0;
}, gu = function(u, c) {
  var f = c.charAt(0), r = parseFloat(c.substr(2));
  return u = parseFloat(u), f === "+" ? u + r : f === "-" ? u - r : f === "*" ? u * r : u / r;
}, p2 = function(u, c) {
  for (var f = c.length, r = 0; u.indexOf(c[r]) < 0 && ++r < f; )
    ;
  return r < f;
}, Sc = function() {
  var u = Xn.length, c = Xn.slice(0), f, r;
  for (xo = {}, Xn.length = 0, f = 0; f < u; f++)
    r = c[f], r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
}, ko = function(u) {
  return !!(u._initted || u._startAt || u.add);
}, m1 = function(u, c, f, r) {
  Xn.length && !ge && Sc(), u.render(c, f, !!(ge && c < 0 && ko(u))), Xn.length && !ge && Sc();
}, v1 = function(u) {
  var c = parseFloat(u);
  return (c || c === 0) && (u + "").match(m2).length < 2 ? c : fe(u) ? u.trim() : u;
}, y1 = function(u) {
  return u;
}, ll = function(u, c) {
  for (var f in c)
    f in u || (u[f] = c[f]);
  return u;
}, S2 = function(u) {
  return function(c, f) {
    for (var r in f)
      r in c || r === "duration" && u || r === "ease" || (c[r] = f[r]);
  };
}, Tu = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, jm = function _(u, c) {
  for (var f in c)
    f !== "__proto__" && f !== "constructor" && f !== "prototype" && (u[f] = Xl(c[f]) ? _(u[f] || (u[f] = {}), c[f]) : c[f]);
  return u;
}, Tc = function(u, c) {
  var f = {}, r;
  for (r in u)
    r in c || (f[r] = u[r]);
  return f;
}, zi = function(u) {
  var c = u.parent || Lt, f = u.keyframes ? S2(Te(u.keyframes)) : ll;
  if (He(u.inherit))
    for (; c; )
      f(u, c.vars.defaults), c = c.parent || c._dp;
  return u;
}, T2 = function(u, c) {
  for (var f = u.length, r = f === c.length; r && f-- && u[f] === c[f]; )
    ;
  return f < 0;
}, g1 = function(u, c, f, r, s) {
  var h = u[r], d;
  if (s)
    for (d = c[s]; h && h[s] > d; )
      h = h._prev;
  return h ? (c._next = h._next, h._next = c) : (c._next = u[f], u[f] = c), c._next ? c._next._prev = c : u[r] = c, c._prev = h, c.parent = c._dp = u, c;
}, Dc = function(u, c, f, r) {
  f === void 0 && (f = "_first"), r === void 0 && (r = "_last");
  var s = c._prev, h = c._next;
  s ? s._next = h : u[f] === c && (u[f] = h), h ? h._prev = s : u[r] === c && (u[r] = s), c._next = c._prev = c.parent = null;
}, Gn = function(u, c) {
  u.parent && (!c || u.parent.autoRemoveChildren) && u.parent.remove && u.parent.remove(u), u._act = 0;
}, Sa = function(u, c) {
  if (u && (!c || c._end > u._dur || c._start < 0))
    for (var f = u; f; )
      f._dirty = 1, f = f.parent;
  return u;
}, b2 = function(u) {
  for (var c = u.parent; c && c.parent; )
    c._dirty = 1, c.totalDuration(), c = c.parent;
  return u;
}, No = function(u, c, f, r) {
  return u._startAt && (ge ? u._startAt.revert(vc) : u.vars.immediateRender && !u.vars.autoRevert || u._startAt.render(c, !0, r));
}, E2 = function _(u) {
  return !u || u._ts && _(u.parent);
}, Vm = function(u) {
  return u._repeat ? bu(u._tTime, u = u.duration() + u._rDelay) * u : 0;
}, bu = function(u, c) {
  var f = Math.floor(u = Vt(u / c));
  return u && f === u ? f - 1 : f;
}, bc = function(u, c) {
  return (u - c._start) * c._ts + (c._ts >= 0 ? 0 : c._dirty ? c.totalDuration() : c._tDur);
}, xc = function(u) {
  return u._end = Vt(u._start + (u._tDur / Math.abs(u._ts || u._rts || Rt) || 0));
}, Nc = function(u, c) {
  var f = u._dp;
  return f && f.smoothChildTiming && u._ts && (u._start = Vt(f._time - (u._ts > 0 ? c / u._ts : ((u._dirty ? u.totalDuration() : u._tDur) - c) / -u._ts)), xc(u), f._dirty || Sa(f, u)), u;
}, p1 = function(u, c) {
  var f;
  if ((c._time || !c._dur && c._initted || c._start < u._time && (c._dur || !c.add)) && (f = bc(u.rawTime(), c), (!c._dur || Bi(0, c.totalDuration(), f) - c._tTime > Rt) && c.render(f, !0)), Sa(u, c)._dp && u._initted && u._time >= u._dur && u._ts) {
    if (u._dur < u.duration())
      for (f = u; f._dp; )
        f.rawTime() >= 0 && f.totalTime(f._tTime), f = f._dp;
    u._zTime = -Rt;
  }
}, ql = function(u, c, f, r) {
  return c.parent && Gn(c), c._start = Vt((nn(f) ? f : !f && Ec(c) && (!u._last || u._last._start >= u._time) ? u._last ? u._last._start : u._time : f || u !== Lt ? hl(u, f, c) : u._time) + c._delay), c._end = Vt(c._start + (c.totalDuration() / Math.abs(c.timeScale()) || 0)), g1(u, c, "_first", "_last", u._sort ? "_start" : 0), Ec(c) || (u._recent = c), r || p1(u, c), u._ts < 0 && Nc(u, u._tTime), u;
}, S1 = function(u, c) {
  return (el.ScrollTrigger || Zo("scrollTrigger", c)) && el.ScrollTrigger.create(c, u);
}, T1 = function(u, c, f, r, s) {
  if ($o(u, c, s), !u._initted)
    return 1;
  if (!f && u._pt && !ge && (u._dur && u.vars.lazy !== !1 || !u._dur && u.vars.lazy) && d1 !== $e.frame)
    return Xn.push(u), u._lazy = [s, r], 1;
}, O2 = function _(u) {
  var c = u.parent;
  return c && c._ts && c._initted && !c._lock && (c.rawTime() < 0 || _(c));
}, Ec = function(u) {
  var c = u.data;
  return c === "isFromStart" || c === "isStart";
}, z2 = function(u, c, f, r) {
  var s = u.ratio, h = c < 0 || !c && (!u._start && O2(u) && !(!u._initted && Ec(u)) || (u._ts < 0 || u._dp._ts < 0) && !Ec(u)) ? 0 : 1, d = u._rDelay, y = 0, g, v, p;
  if (d && u._repeat && (y = Bi(0, u._tDur, c), v = bu(y, d), u._yoyo && v & 1 && (h = 1 - h), v !== bu(u._tTime, d) && (s = 1 - h, u.vars.repeatRefresh && u._initted && u.invalidate())), h !== s || ge || r || u._zTime === Rt || !c && u._zTime) {
    if (!u._initted && T1(u, c, r, f, y))
      return;
    for (p = u._zTime, u._zTime = c || (f ? Rt : 0), f || (f = c && !p), u.ratio = h, u._from && (h = 1 - h), u._time = 0, u._tTime = y, g = u._pt; g; )
      g.r(h, g.d), g = g._next;
    c < 0 && No(u, c, f, !0), u._onUpdate && !f && Ie(u, "onUpdate"), y && u._repeat && !f && u.parent && Ie(u, "onRepeat"), (c >= u._tDur || c < 0) && u.ratio === h && (h && Gn(u, 1), !f && !ge && (Ie(u, h ? "onComplete" : "onReverseComplete", !0), u._prom && u._prom()));
  } else u._zTime || (u._zTime = c);
}, A2 = function(u, c, f) {
  var r;
  if (f > c)
    for (r = u._first; r && r._start <= f; ) {
      if (r.data === "isPause" && r._start > c)
        return r;
      r = r._next;
    }
  else
    for (r = u._last; r && r._start >= f; ) {
      if (r.data === "isPause" && r._start < c)
        return r;
      r = r._prev;
    }
}, Eu = function(u, c, f, r) {
  var s = u._repeat, h = Vt(c) || 0, d = u._tTime / u._tDur;
  return d && !r && (u._time *= h / u._dur), u._dur = h, u._tDur = s ? s < 0 ? 1e10 : Vt(h * (s + 1) + u._rDelay * s) : h, d > 0 && !r && Nc(u, u._tTime = u._tDur * d), u.parent && xc(u), f || Sa(u.parent, u), u;
}, Lm = function(u) {
  return u instanceof Ue ? Sa(u) : Eu(u, u._dur);
}, M2 = {
  _start: 0,
  endTime: Ni,
  totalDuration: Ni
}, hl = function _(u, c, f) {
  var r = u.labels, s = u._recent || M2, h = u.duration() >= dl ? s.endTime(!1) : u._dur, d, y, g;
  return fe(c) && (isNaN(c) || c in r) ? (y = c.charAt(0), g = c.substr(-1) === "%", d = c.indexOf("="), y === "<" || y === ">" ? (d >= 0 && (c = c.replace(/=/, "")), (y === "<" ? s._start : s.endTime(s._repeat >= 0)) + (parseFloat(c.substr(1)) || 0) * (g ? (d < 0 ? s : f).totalDuration() / 100 : 1)) : d < 0 ? (c in r || (r[c] = h), r[c]) : (y = parseFloat(c.charAt(d - 1) + c.substr(d + 1)), g && f && (y = y / 100 * (Te(f) ? f[0] : f).totalDuration()), d > 1 ? _(u, c.substr(0, d - 1), f) + y : h + y)) : c == null ? h : +c;
}, Ai = function(u, c, f) {
  var r = nn(c[1]), s = (r ? 2 : 1) + (u < 2 ? 0 : 1), h = c[s], d, y;
  if (r && (h.duration = c[1]), h.parent = f, u) {
    for (d = h, y = f; y && !("immediateRender" in d); )
      d = y.vars.defaults || {}, y = He(y.vars.inherit) && y.parent;
    h.immediateRender = He(d.immediateRender), u < 2 ? h.runBackwards = 1 : h.startAt = c[s - 1];
  }
  return new te(c[0], h, c[s + 1]);
}, Ln = function(u, c) {
  return u || u === 0 ? c(u) : c;
}, Bi = function(u, c, f) {
  return f < u ? u : f > c ? c : f;
}, Se = function(u, c) {
  return !fe(u) || !(c = v2.exec(u)) ? "" : c[1];
}, D2 = function(u, c, f) {
  return Ln(f, function(r) {
    return Bi(u, c, r);
  });
}, Co = [].slice, b1 = function(u, c) {
  return u && Xl(u) && "length" in u && (!c && !u.length || u.length - 1 in u && Xl(u[0])) && !u.nodeType && u !== Yl;
}, x2 = function(u, c, f) {
  return f === void 0 && (f = []), u.forEach(function(r) {
    var s;
    return fe(r) && !c || b1(r, 1) ? (s = f).push.apply(s, _l(r)) : f.push(r);
  }) || f;
}, _l = function(u, c, f) {
  return Gt && !c && Gt.selector ? Gt.selector(u) : fe(u) && !f && (Do || !Ou()) ? Co.call((c || Qo).querySelectorAll(u), 0) : Te(u) ? x2(u, f) : b1(u) ? Co.call(u, 0) : u ? [u] : [];
}, Ro = function(u) {
  return u = _l(u)[0] || xi("Invalid scope") || {}, function(c) {
    var f = u.current || u.nativeElement || u;
    return _l(c, f.querySelectorAll ? f : f === u ? xi("Invalid scope") || Qo.createElement("div") : u);
  };
}, E1 = function(u) {
  return u.sort(function() {
    return 0.5 - Math.random();
  });
}, O1 = function(u) {
  if (Jt(u))
    return u;
  var c = Xl(u) ? u : {
    each: u
  }, f = Ta(c.ease), r = c.from || 0, s = parseFloat(c.base) || 0, h = {}, d = r > 0 && r < 1, y = isNaN(r) || d, g = c.axis, v = r, p = r;
  return fe(r) ? v = p = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[r] || 0 : !d && y && (v = r[0], p = r[1]), function(b, D, U) {
    var T = (U || c).length, C = h[T], w, G, L, Q, j, J, B, H, X;
    if (!C) {
      if (X = c.grid === "auto" ? 0 : (c.grid || [1, dl])[1], !X) {
        for (B = -dl; B < (B = U[X++].getBoundingClientRect().left) && X < T; )
          ;
        X < T && X--;
      }
      for (C = h[T] = [], w = y ? Math.min(X, T) * v - 0.5 : r % X, G = X === dl ? 0 : y ? T * p / X - 0.5 : r / X | 0, B = 0, H = dl, J = 0; J < T; J++)
        L = J % X - w, Q = G - (J / X | 0), C[J] = j = g ? Math.abs(g === "y" ? Q : L) : i1(L * L + Q * Q), j > B && (B = j), j < H && (H = j);
      r === "random" && E1(C), C.max = B - H, C.min = H, C.v = T = (parseFloat(c.amount) || parseFloat(c.each) * (X > T ? T - 1 : g ? g === "y" ? T / X : X : Math.max(X, T / X)) || 0) * (r === "edges" ? -1 : 1), C.b = T < 0 ? s - T : s, C.u = Se(c.amount || c.each) || 0, f = f && T < 0 ? V2(f) : f;
    }
    return T = (C[b] - C.min) / C.max || 0, Vt(C.b + (f ? f(T) : T) * C.v) + C.u;
  };
}, Uo = function(u) {
  var c = Math.pow(10, ((u + "").split(".")[1] || "").length);
  return function(f) {
    var r = Vt(Math.round(parseFloat(f) / u) * u * c);
    return (r - r % 1) / c + (nn(f) ? 0 : Se(f));
  };
}, z1 = function(u, c) {
  var f = Te(u), r, s;
  return !f && Xl(u) && (r = f = u.radius || dl, u.values ? (u = _l(u.values), (s = !nn(u[0])) && (r *= r)) : u = Uo(u.increment)), Ln(c, f ? Jt(u) ? function(h) {
    return s = u(h), Math.abs(s - h) <= r ? s : h;
  } : function(h) {
    for (var d = parseFloat(s ? h.x : h), y = parseFloat(s ? h.y : 0), g = dl, v = 0, p = u.length, b, D; p--; )
      s ? (b = u[p].x - d, D = u[p].y - y, b = b * b + D * D) : b = Math.abs(u[p] - d), b < g && (g = b, v = p);
    return v = !r || g <= r ? u[v] : h, s || v === h || nn(h) ? v : v + Se(h);
  } : Uo(u));
}, A1 = function(u, c, f, r) {
  return Ln(Te(u) ? !c : f === !0 ? !!(f = 0) : !r, function() {
    return Te(u) ? u[~~(Math.random() * u.length)] : (f = f || 1e-5) && (r = f < 1 ? Math.pow(10, (f + "").length - 2) : 1) && Math.floor(Math.round((u - f / 2 + Math.random() * (c - u + f * 0.99)) / f) * f * r) / r;
  });
}, N2 = function() {
  for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
    c[f] = arguments[f];
  return function(r) {
    return c.reduce(function(s, h) {
      return h(s);
    }, r);
  };
}, C2 = function(u, c) {
  return function(f) {
    return u(parseFloat(f)) + (c || Se(f));
  };
}, R2 = function(u, c, f) {
  return D1(u, c, 0, 1, f);
}, M1 = function(u, c, f) {
  return Ln(f, function(r) {
    return u[~~c(r)];
  });
}, U2 = function _(u, c, f) {
  var r = c - u;
  return Te(u) ? M1(u, _(0, u.length), c) : Ln(f, function(s) {
    return (r + (s - u) % r) % r + u;
  });
}, H2 = function _(u, c, f) {
  var r = c - u, s = r * 2;
  return Te(u) ? M1(u, _(0, u.length - 1), c) : Ln(f, function(h) {
    return h = (s + (h - u) % s) % s || 0, u + (h > r ? s - h : h);
  });
}, Ci = function(u) {
  return u.replace(d2, function(c) {
    var f = c.indexOf("[") + 1, r = c.substring(f || 7, f ? c.indexOf("]") : c.length - 1).split(_2);
    return A1(f ? r : +r[0], f ? 0 : +r[1], +r[2] || 1e-5);
  });
}, D1 = function(u, c, f, r, s) {
  var h = c - u, d = r - f;
  return Ln(s, function(y) {
    return f + ((y - u) / h * d || 0);
  });
}, Y2 = function _(u, c, f, r) {
  var s = isNaN(u + c) ? 0 : function(D) {
    return (1 - D) * u + D * c;
  };
  if (!s) {
    var h = fe(u), d = {}, y, g, v, p, b;
    if (f === !0 && (r = 1) && (f = null), h)
      u = {
        p: u
      }, c = {
        p: c
      };
    else if (Te(u) && !Te(c)) {
      for (v = [], p = u.length, b = p - 2, g = 1; g < p; g++)
        v.push(_(u[g - 1], u[g]));
      p--, s = function(U) {
        U *= p;
        var T = Math.min(b, ~~U);
        return v[T](U - T);
      }, f = c;
    } else r || (u = Tu(Te(u) ? [] : {}, u));
    if (!v) {
      for (y in c)
        Wo.call(d, u, y, "get", c[y]);
      s = function(U) {
        return t0(U, d) || (h ? u.p : u);
      };
    }
  }
  return Ln(f, s);
}, Qm = function(u, c, f) {
  var r = u.labels, s = dl, h, d, y;
  for (h in r)
    d = r[h] - c, d < 0 == !!f && d && s > (d = Math.abs(d)) && (y = h, s = d);
  return y;
}, Ie = function(u, c, f) {
  var r = u.vars, s = r[c], h = Gt, d = u._ctx, y, g, v;
  if (s)
    return y = r[c + "Params"], g = r.callbackScope || u, f && Xn.length && Sc(), d && (Gt = d), v = y ? s.apply(g, y) : s.call(g), Gt = h, v;
}, Ei = function(u) {
  return Gn(u), u.scrollTrigger && u.scrollTrigger.kill(!!ge), u.progress() < 1 && Ie(u, "onInterrupt"), u;
}, yu, x1 = [], N1 = function(u) {
  if (u)
    if (u = !u.name && u.default || u, Lo() || u.headless) {
      var c = u.name, f = Jt(u), r = c && !f && u.init ? function() {
        this._props = [];
      } : u, s = {
        init: Ni,
        render: t0,
        add: Wo,
        kill: I2,
        modifier: $2,
        rawVars: 0
      }, h = {
        targetTest: 0,
        get: 0,
        getSetter: Po,
        aliases: {},
        register: 0
      };
      if (Ou(), u !== r) {
        if (We[c])
          return;
        ll(r, ll(Tc(u, s), h)), Tu(r.prototype, Tu(s, Tc(u, h))), We[r.prop = c] = r, u.targetTest && (yc.push(r), Ko[c] = 1), c = (c === "css" ? "CSS" : c.charAt(0).toUpperCase() + c.substr(1)) + "Plugin";
      }
      h1(c, r), u.register && u.register(Xe, r, qe);
    } else
      x1.push(u);
}, Ht = 255, Oi = {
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
}, To = function(u, c, f) {
  return u += u < 0 ? 1 : u > 1 ? -1 : 0, (u * 6 < 1 ? c + (f - c) * u * 6 : u < 0.5 ? f : u * 3 < 2 ? c + (f - c) * (2 / 3 - u) * 6 : c) * Ht + 0.5 | 0;
}, C1 = function(u, c, f) {
  var r = u ? nn(u) ? [u >> 16, u >> 8 & Ht, u & Ht] : 0 : Oi.black, s, h, d, y, g, v, p, b, D, U;
  if (!r) {
    if (u.substr(-1) === "," && (u = u.substr(0, u.length - 1)), Oi[u])
      r = Oi[u];
    else if (u.charAt(0) === "#") {
      if (u.length < 6 && (s = u.charAt(1), h = u.charAt(2), d = u.charAt(3), u = "#" + s + s + h + h + d + d + (u.length === 5 ? u.charAt(4) + u.charAt(4) : "")), u.length === 9)
        return r = parseInt(u.substr(1, 6), 16), [r >> 16, r >> 8 & Ht, r & Ht, parseInt(u.substr(7), 16) / 255];
      u = parseInt(u.substr(1), 16), r = [u >> 16, u >> 8 & Ht, u & Ht];
    } else if (u.substr(0, 3) === "hsl") {
      if (r = U = u.match(wm), !c)
        y = +r[0] % 360 / 360, g = +r[1] / 100, v = +r[2] / 100, h = v <= 0.5 ? v * (g + 1) : v + g - v * g, s = v * 2 - h, r.length > 3 && (r[3] *= 1), r[0] = To(y + 1 / 3, s, h), r[1] = To(y, s, h), r[2] = To(y - 1 / 3, s, h);
      else if (~u.indexOf("="))
        return r = u.match(c1), f && r.length < 4 && (r[3] = 1), r;
    } else
      r = u.match(wm) || Oi.transparent;
    r = r.map(Number);
  }
  return c && !U && (s = r[0] / Ht, h = r[1] / Ht, d = r[2] / Ht, p = Math.max(s, h, d), b = Math.min(s, h, d), v = (p + b) / 2, p === b ? y = g = 0 : (D = p - b, g = v > 0.5 ? D / (2 - p - b) : D / (p + b), y = p === s ? (h - d) / D + (h < d ? 6 : 0) : p === h ? (d - s) / D + 2 : (s - h) / D + 4, y *= 60), r[0] = ~~(y + 0.5), r[1] = ~~(g * 100 + 0.5), r[2] = ~~(v * 100 + 0.5)), f && r.length < 4 && (r[3] = 1), r;
}, R1 = function(u) {
  var c = [], f = [], r = -1;
  return u.split(wn).forEach(function(s) {
    var h = s.match(vu) || [];
    c.push.apply(c, h), f.push(r += h.length + 1);
  }), c.c = f, c;
}, Zm = function(u, c, f) {
  var r = "", s = (u + r).match(wn), h = c ? "hsla(" : "rgba(", d = 0, y, g, v, p;
  if (!s)
    return u;
  if (s = s.map(function(b) {
    return (b = C1(b, c, 1)) && h + (c ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), f && (v = R1(u), y = f.c, y.join(r) !== v.c.join(r)))
    for (g = u.replace(wn, "1").split(vu), p = g.length - 1; d < p; d++)
      r += g[d] + (~y.indexOf(d) ? s.shift() || h + "0,0,0,0)" : (v.length ? v : s.length ? s : f).shift());
  if (!g)
    for (g = u.split(wn), p = g.length - 1; d < p; d++)
      r += g[d] + s[d];
  return r + g[p];
}, wn = (function() {
  var _ = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", u;
  for (u in Oi)
    _ += "|" + u + "\\b";
  return new RegExp(_ + ")", "gi");
})(), q2 = /hsl[a]?\(/, U1 = function(u) {
  var c = u.join(" "), f;
  if (wn.lastIndex = 0, wn.test(c))
    return f = q2.test(c), u[1] = Zm(u[1], f), u[0] = Zm(u[0], f, R1(u[1])), !0;
}, Ri, $e = (function() {
  var _ = Date.now, u = 500, c = 33, f = _(), r = f, s = 1e3 / 240, h = s, d = [], y, g, v, p, b, D, U = function T(C) {
    var w = _() - r, G = C === !0, L, Q, j, J;
    if ((w > u || w < 0) && (f += w - c), r += w, j = r - f, L = j - h, (L > 0 || G) && (J = ++p.frame, b = j - p.time * 1e3, p.time = j = j / 1e3, h += L + (L >= s ? 0 : s - L), Q = 1), G || (y = g(T)), Q)
      for (D = 0; D < d.length; D++)
        d[D](j, b, J, C);
  };
  return p = {
    time: 0,
    frame: 0,
    tick: function() {
      U(!0);
    },
    deltaRatio: function(C) {
      return b / (1e3 / (C || 60));
    },
    wake: function() {
      s1 && (!Do && Lo() && (Yl = Do = window, Qo = Yl.document || {}, el.gsap = Xe, (Yl.gsapVersions || (Yl.gsapVersions = [])).push(Xe.version), o1(pc || Yl.GreenSockGlobals || !Yl.gsap && Yl || {}), x1.forEach(N1)), v = typeof requestAnimationFrame < "u" && requestAnimationFrame, y && p.sleep(), g = v || function(C) {
        return setTimeout(C, h - p.time * 1e3 + 1 | 0);
      }, Ri = 1, U(2));
    },
    sleep: function() {
      (v ? cancelAnimationFrame : clearTimeout)(y), Ri = 0, g = Ni;
    },
    lagSmoothing: function(C, w) {
      u = C || 1 / 0, c = Math.min(w || 33, u);
    },
    fps: function(C) {
      s = 1e3 / (C || 240), h = p.time * 1e3 + s;
    },
    add: function(C, w, G) {
      var L = w ? function(Q, j, J, B) {
        C(Q, j, J, B), p.remove(L);
      } : C;
      return p.remove(C), d[G ? "unshift" : "push"](L), Ou(), L;
    },
    remove: function(C, w) {
      ~(w = d.indexOf(C)) && d.splice(w, 1) && D >= w && D--;
    },
    _listeners: d
  }, p;
})(), Ou = function() {
  return !Ri && $e.wake();
}, pt = {}, B2 = /^[\d.\-M][\d.\-,\s]/, X2 = /["']/g, w2 = function(u) {
  for (var c = {}, f = u.substr(1, u.length - 3).split(":"), r = f[0], s = 1, h = f.length, d, y, g; s < h; s++)
    y = f[s], d = s !== h - 1 ? y.lastIndexOf(",") : y.length, g = y.substr(0, d), c[r] = isNaN(g) ? g.replace(X2, "").trim() : +g, r = y.substr(d + 1).trim();
  return c;
}, G2 = function(u) {
  var c = u.indexOf("(") + 1, f = u.indexOf(")"), r = u.indexOf("(", c);
  return u.substring(c, ~r && r < f ? u.indexOf(")", f + 1) : f);
}, j2 = function(u) {
  var c = (u + "").split("("), f = pt[c[0]];
  return f && c.length > 1 && f.config ? f.config.apply(null, ~u.indexOf("{") ? [w2(c[1])] : G2(u).split(",").map(v1)) : pt._CE && B2.test(u) ? pt._CE("", u) : f;
}, V2 = function(u) {
  return function(c) {
    return 1 - u(1 - c);
  };
}, Ta = function(u, c) {
  return u && (Jt(u) ? u : pt[u] || j2(u)) || c;
}, Ea = function(u, c, f, r) {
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
  return Ye(u, function(d) {
    pt[d] = el[d] = s, pt[h = d.toLowerCase()] = f;
    for (var y in s)
      pt[h + (y === "easeIn" ? ".in" : y === "easeOut" ? ".out" : ".inOut")] = pt[d + "." + y] = s[y];
  }), s;
}, H1 = function(u) {
  return function(c) {
    return c < 0.5 ? (1 - u(1 - c * 2)) / 2 : 0.5 + u((c - 0.5) * 2) / 2;
  };
}, bo = function _(u, c, f) {
  var r = c >= 1 ? c : 1, s = (f || (u ? 0.3 : 0.45)) / (c < 1 ? c : 1), h = s / Mo * (Math.asin(1 / r) || 0), d = function(v) {
    return v === 1 ? 1 : r * Math.pow(2, -10 * v) * h2((v - h) * s) + 1;
  }, y = u === "out" ? d : u === "in" ? function(g) {
    return 1 - d(1 - g);
  } : H1(d);
  return s = Mo / s, y.config = function(g, v) {
    return _(u, g, v);
  }, y;
}, Eo = function _(u, c) {
  c === void 0 && (c = 1.70158);
  var f = function(h) {
    return h ? --h * h * ((c + 1) * h + c) + 1 : 0;
  }, r = u === "out" ? f : u === "in" ? function(s) {
    return 1 - f(1 - s);
  } : H1(f);
  return r.config = function(s) {
    return _(u, s);
  }, r;
};
Ye("Linear,Quad,Cubic,Quart,Quint,Strong", function(_, u) {
  var c = u < 5 ? u + 1 : u;
  Ea(_ + ",Power" + (c - 1), u ? function(f) {
    return Math.pow(f, c);
  } : function(f) {
    return f;
  }, function(f) {
    return 1 - Math.pow(1 - f, c);
  }, function(f) {
    return f < 0.5 ? Math.pow(f * 2, c) / 2 : 1 - Math.pow((1 - f) * 2, c) / 2;
  });
});
pt.Linear.easeNone = pt.none = pt.Linear.easeIn;
Ea("Elastic", bo("in"), bo("out"), bo());
(function(_, u) {
  var c = 1 / u, f = 2 * c, r = 2.5 * c, s = function(d) {
    return d < c ? _ * d * d : d < f ? _ * Math.pow(d - 1.5 / u, 2) + 0.75 : d < r ? _ * (d -= 2.25 / u) * d + 0.9375 : _ * Math.pow(d - 2.625 / u, 2) + 0.984375;
  };
  Ea("Bounce", function(h) {
    return 1 - s(1 - h);
  }, s);
})(7.5625, 2.75);
Ea("Expo", function(_) {
  return Math.pow(2, 10 * (_ - 1)) * _ + _ * _ * _ * _ * _ * _ * (1 - _);
});
Ea("Circ", function(_) {
  return -(i1(1 - _ * _) - 1);
});
Ea("Sine", function(_) {
  return _ === 1 ? 1 : -o2(_ * r2) + 1;
});
Ea("Back", Eo("in"), Eo("out"), Eo());
pt.SteppedEase = pt.steps = el.SteppedEase = {
  config: function(u, c) {
    u === void 0 && (u = 1);
    var f = 1 / u, r = u + (c ? 0 : 1), s = c ? 1 : 0, h = 1 - Rt;
    return function(d) {
      return ((r * Bi(0, h, d) | 0) + s) * f;
    };
  }
};
Di.ease = pt["quad.out"];
Ye("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(_) {
  return Jo += _ + "," + _ + "Params,";
});
var Y1 = function(u, c) {
  this.id = s2++, u._gsap = this, this.target = u, this.harness = c, this.get = c ? c.get : _1, this.set = c ? c.getSetter : Po;
}, Ui = /* @__PURE__ */ (function() {
  function _(c) {
    this.vars = c, this._delay = +c.delay || 0, (this._repeat = c.repeat === 1 / 0 ? -2 : c.repeat || 0) && (this._rDelay = c.repeatDelay || 0, this._yoyo = !!c.yoyo || !!c.yoyoEase), this._ts = 1, Eu(this, +c.duration, 1, 1), this.data = c.data, Gt && (this._ctx = Gt, Gt.data.push(this)), Ri || $e.wake();
  }
  var u = _.prototype;
  return u.delay = function(f) {
    return f || f === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + f - this._delay), this._delay = f, this) : this._delay;
  }, u.duration = function(f) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? f + (f + this._rDelay) * this._repeat : f) : this.totalDuration() && this._dur;
  }, u.totalDuration = function(f) {
    return arguments.length ? (this._dirty = 0, Eu(this, this._repeat < 0 ? f : (f - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, u.totalTime = function(f, r) {
    if (Ou(), !arguments.length)
      return this._tTime;
    var s = this._dp;
    if (s && s.smoothChildTiming && this._ts) {
      for (Nc(this, f), !s._dp || s.parent || p1(s, this); s && s.parent; )
        s.parent._time !== s._start + (s._ts >= 0 ? s._tTime / s._ts : (s.totalDuration() - s._tTime) / -s._ts) && s.totalTime(s._tTime, !0), s = s.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && f < this._tDur || this._ts < 0 && f > 0 || !this._tDur && !f) && ql(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== f || !this._dur && !r || this._initted && Math.abs(this._zTime) === Rt || !this._initted && this._dur && f || !f && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = f), m1(this, f, r)), this;
  }, u.time = function(f, r) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), f + Vm(this)) % (this._dur + this._rDelay) || (f ? this._dur : 0), r) : this._time;
  }, u.totalProgress = function(f, r) {
    return arguments.length ? this.totalTime(this.totalDuration() * f, r) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, u.progress = function(f, r) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - f : f) + Vm(this), r) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, u.iteration = function(f, r) {
    var s = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (f - 1) * s, r) : this._repeat ? bu(this._tTime, s) + 1 : 1;
  }, u.timeScale = function(f, r) {
    if (!arguments.length)
      return this._rts === -Rt ? 0 : this._rts;
    if (this._rts === f)
      return this;
    var s = this.parent && this._ts ? bc(this.parent._time, this) : this._tTime, h = this._rts < 0;
    this._rts = +f || 0, this._ts = this._ps || f === -Rt ? 0 : this._rts;
    var d = this.totalDuration();
    return (h !== this._rts < 0 || s > 0 && s < d) && this.totalTime(Bi(-Math.abs(this._delay), d, s), r !== !1), xc(this), b2(this);
  }, u.paused = function(f) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== f)
      if (this._ps = f, f)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Ou(), this._ts = this._rts;
        var r = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, s = this.progress() === 1 && Math.abs(this._zTime) !== Rt, h;
        if (s)
          for (this._tTime -= Rt, h = this._first; h; ) {
            if (!h._dur && h._zTime < 0 && h._ts && h._start <= r + Rt) {
              s = !1;
              break;
            }
            h = h._next;
          }
        this.totalTime(r, s);
      }
    return this;
  }, u.startTime = function(f) {
    if (arguments.length) {
      this._start = Vt(f);
      var r = this.parent || this._dp;
      return r && (r._sort || !this.parent) && ql(r, this, this._start - this._delay), this;
    }
    return this._start;
  }, u.endTime = function(f) {
    return this._start + (He(f) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, u.rawTime = function(f) {
    var r = this.parent || this._dp;
    return r ? f && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? bc(r.rawTime(f), this) : this._tTime : this._tTime;
  }, u.revert = function(f) {
    f === void 0 && (f = g2);
    var r = ge;
    return ge = f, ko(this) && (this.timeline && this.timeline.revert(f), this.totalTime(-0.01, f.suppressEvents)), this.data !== "nested" && f.kill !== !1 && this.kill(), ge = r, this;
  }, u.globalTime = function(f) {
    for (var r = this, s = arguments.length ? f : r.rawTime(); r; )
      s = r._start + s / (Math.abs(r._ts) || 1), r = r._dp;
    return !this.parent && this._sat ? this._sat.globalTime(f) : s;
  }, u.repeat = function(f) {
    return arguments.length ? (this._repeat = f === 1 / 0 ? -2 : f, Lm(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, u.repeatDelay = function(f) {
    if (arguments.length) {
      var r = this._time;
      return this._rDelay = f, Lm(this), r ? this.time(r) : this;
    }
    return this._rDelay;
  }, u.yoyo = function(f) {
    return arguments.length ? (this._yoyo = f, this) : this._yoyo;
  }, u.seek = function(f, r) {
    return this.totalTime(hl(this, f), He(r));
  }, u.restart = function(f, r) {
    return this.play().totalTime(f ? -this._delay : 0, He(r)), this._dur || (this._zTime = -Rt), this;
  }, u.play = function(f, r) {
    return f != null && this.seek(f, r), this.reversed(!1).paused(!1);
  }, u.reverse = function(f, r) {
    return f != null && this.seek(f || this.totalDuration(), r), this.reversed(!0).paused(!1);
  }, u.pause = function(f, r) {
    return f != null && this.seek(f, r), this.paused(!0);
  }, u.resume = function() {
    return this.paused(!1);
  }, u.reversed = function(f) {
    return arguments.length ? (!!f !== this.reversed() && this.timeScale(-this._rts || (f ? -Rt : 0)), this) : this._rts < 0;
  }, u.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Rt, this;
  }, u.isActive = function() {
    var f = this.parent || this._dp, r = this._start, s;
    return !!(!f || this._ts && this._initted && f.isActive() && (s = f.rawTime(!0)) >= r && s < this.endTime(!0) - Rt);
  }, u.eventCallback = function(f, r, s) {
    var h = this.vars;
    return arguments.length > 1 ? (r ? (h[f] = r, s && (h[f + "Params"] = s), f === "onUpdate" && (this._onUpdate = r)) : delete h[f], this) : h[f];
  }, u.then = function(f) {
    var r = this, s = r._prom;
    return new Promise(function(h) {
      var d = Jt(f) ? f : y1, y = function() {
        var v = r.then;
        r.then = null, s && s(), Jt(d) && (d = d(r)) && (d.then || d === r) && (r.then = v), h(d), r.then = v;
      };
      r._initted && r.totalProgress() === 1 && r._ts >= 0 || !r._tTime && r._ts < 0 ? y() : r._prom = y;
    });
  }, u.kill = function() {
    Ei(this);
  }, _;
})();
ll(Ui.prototype, {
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
  _zTime: -Rt,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Ue = /* @__PURE__ */ (function(_) {
  u1(u, _);
  function u(f, r) {
    var s;
    return f === void 0 && (f = {}), s = _.call(this, f) || this, s.labels = {}, s.smoothChildTiming = !!f.smoothChildTiming, s.autoRemoveChildren = !!f.autoRemoveChildren, s._sort = He(f.sortChildren), Lt && ql(f.parent || Lt, en(s), r), f.reversed && s.reverse(), f.paused && s.paused(!0), f.scrollTrigger && S1(en(s), f.scrollTrigger), s;
  }
  var c = u.prototype;
  return c.to = function(r, s, h) {
    return Ai(0, arguments, this), this;
  }, c.from = function(r, s, h) {
    return Ai(1, arguments, this), this;
  }, c.fromTo = function(r, s, h, d) {
    return Ai(2, arguments, this), this;
  }, c.set = function(r, s, h) {
    return s.duration = 0, s.parent = this, zi(s).repeatDelay || (s.repeat = 0), s.immediateRender = !!s.immediateRender, new te(r, s, hl(this, h), 1), this;
  }, c.call = function(r, s, h) {
    return ql(this, te.delayedCall(0, r, s), h);
  }, c.staggerTo = function(r, s, h, d, y, g, v) {
    return h.duration = s, h.stagger = h.stagger || d, h.onComplete = g, h.onCompleteParams = v, h.parent = this, new te(r, h, hl(this, y)), this;
  }, c.staggerFrom = function(r, s, h, d, y, g, v) {
    return h.runBackwards = 1, zi(h).immediateRender = He(h.immediateRender), this.staggerTo(r, s, h, d, y, g, v);
  }, c.staggerFromTo = function(r, s, h, d, y, g, v, p) {
    return d.startAt = h, zi(d).immediateRender = He(d.immediateRender), this.staggerTo(r, s, d, y, g, v, p);
  }, c.render = function(r, s, h) {
    var d = this._time, y = this._dirty ? this.totalDuration() : this._tDur, g = this._dur, v = r <= 0 ? 0 : Vt(r), p = this._zTime < 0 != r < 0 && (this._initted || !g), b, D, U, T, C, w, G, L, Q, j, J, B;
    if (this !== Lt && v > y && r >= 0 && (v = y), v !== this._tTime || h || p) {
      if (d !== this._time && g && (v += this._time - d, r += this._time - d), b = v, Q = this._start, L = this._ts, w = !L, p && (g || (d = this._zTime), (r || !s) && (this._zTime = r)), this._repeat) {
        if (J = this._yoyo, C = g + this._rDelay, this._repeat < -1 && r < 0)
          return this.totalTime(C * 100 + r, s, h);
        if (b = Vt(v % C), v === y ? (T = this._repeat, b = g) : (j = Vt(v / C), T = ~~j, T && T === j && (b = g, T--), b > g && (b = g)), j = bu(this._tTime, C), !d && this._tTime && j !== T && this._tTime - j * C - this._dur <= 0 && (j = T), J && T & 1 && (b = g - b, B = 1), T !== j && !this._lock) {
          var H = J && j & 1, X = H === (J && T & 1);
          if (T < j && (H = !H), d = H ? 0 : v % g ? g : v, this._lock = 1, this.render(d || (B ? 0 : Vt(T * C)), s, !g)._lock = 0, this._tTime = v, !s && this.parent && Ie(this, "onRepeat"), this.vars.repeatRefresh && !B && (this.invalidate()._lock = 1, j = T), d && d !== this._time || w !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (g = this._dur, y = this._tDur, X && (this._lock = 2, d = H ? g : -1e-4, this.render(d, !0), this.vars.repeatRefresh && !B && this.invalidate()), this._lock = 0, !this._ts && !w)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (G = A2(this, Vt(d), Vt(b)), G && (v -= b - (b = G._start))), this._tTime = v, this._time = b, this._act = !!L, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = r, d = 0), !d && v && g && !s && !j && (Ie(this, "onStart"), this._tTime !== v))
        return this;
      if (b >= d && r >= 0)
        for (D = this._first; D; ) {
          if (U = D._next, (D._act || b >= D._start) && D._ts && G !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (b - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (b - D._start) * D._ts, s, h), b !== this._time || !this._ts && !w) {
              G = 0, U && (v += this._zTime = -Rt);
              break;
            }
          }
          D = U;
        }
      else {
        D = this._last;
        for (var F = r < 0 ? r : b; D; ) {
          if (U = D._prev, (D._act || F <= D._end) && D._ts && G !== D) {
            if (D.parent !== this)
              return this.render(r, s, h);
            if (D.render(D._ts > 0 ? (F - D._start) * D._ts : (D._dirty ? D.totalDuration() : D._tDur) + (F - D._start) * D._ts, s, h || ge && ko(D)), b !== this._time || !this._ts && !w) {
              G = 0, U && (v += this._zTime = F ? -Rt : Rt);
              break;
            }
          }
          D = U;
        }
      }
      if (G && !s && (this.pause(), G.render(b >= d ? 0 : -Rt)._zTime = b >= d ? 1 : -1, this._ts))
        return this._start = Q, xc(this), this.render(r, s, h);
      this._onUpdate && !s && Ie(this, "onUpdate", !0), (v === y && this._tTime >= this.totalDuration() || !v && d) && (Q === this._start || Math.abs(L) !== Math.abs(this._ts)) && (this._lock || ((r || !g) && (v === y && this._ts > 0 || !v && this._ts < 0) && Gn(this, 1), !s && !(r < 0 && !d) && (v || d || !y) && (Ie(this, v === y && r >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < y && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, c.add = function(r, s) {
    var h = this;
    if (nn(s) || (s = hl(this, s, r)), !(r instanceof Ui)) {
      if (Te(r))
        return r.forEach(function(d) {
          return h.add(d, s);
        }), this;
      if (fe(r))
        return this.addLabel(r, s);
      if (Jt(r))
        r = te.delayedCall(0, r);
      else
        return this;
    }
    return this !== r ? ql(this, r, s) : this;
  }, c.getChildren = function(r, s, h, d) {
    r === void 0 && (r = !0), s === void 0 && (s = !0), h === void 0 && (h = !0), d === void 0 && (d = -dl);
    for (var y = [], g = this._first; g; )
      g._start >= d && (g instanceof te ? s && y.push(g) : (h && y.push(g), r && y.push.apply(y, g.getChildren(!0, s, h)))), g = g._next;
    return y;
  }, c.getById = function(r) {
    for (var s = this.getChildren(1, 1, 1), h = s.length; h--; )
      if (s[h].vars.id === r)
        return s[h];
  }, c.remove = function(r) {
    return fe(r) ? this.removeLabel(r) : Jt(r) ? this.killTweensOf(r) : (r.parent === this && Dc(this, r), r === this._recent && (this._recent = this._last), Sa(this));
  }, c.totalTime = function(r, s) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = Vt($e.time - (this._ts > 0 ? r / this._ts : (this.totalDuration() - r) / -this._ts))), _.prototype.totalTime.call(this, r, s), this._forcing = 0, this) : this._tTime;
  }, c.addLabel = function(r, s) {
    return this.labels[r] = hl(this, s), this;
  }, c.removeLabel = function(r) {
    return delete this.labels[r], this;
  }, c.addPause = function(r, s, h) {
    var d = te.delayedCall(0, s || Ni, h);
    return d.data = "isPause", this._hasPause = 1, ql(this, d, hl(this, r));
  }, c.removePause = function(r) {
    var s = this._first;
    for (r = hl(this, r); s; )
      s._start === r && s.data === "isPause" && Gn(s), s = s._next;
  }, c.killTweensOf = function(r, s, h) {
    for (var d = this.getTweensOf(r, h), y = d.length; y--; )
      Yn !== d[y] && d[y].kill(r, s);
    return this;
  }, c.getTweensOf = function(r, s) {
    for (var h = [], d = _l(r), y = this._first, g = nn(s), v; y; )
      y instanceof te ? p2(y._targets, d) && (g ? (!Yn || y._initted && y._ts) && y.globalTime(0) <= s && y.globalTime(y.totalDuration()) > s : !s || y.isActive()) && h.push(y) : (v = y.getTweensOf(d, s)).length && h.push.apply(h, v), y = y._next;
    return h;
  }, c.tweenTo = function(r, s) {
    s = s || {};
    var h = this, d = hl(h, r), y = s, g = y.startAt, v = y.onStart, p = y.onStartParams, b = y.immediateRender, D, U = te.to(h, ll({
      ease: s.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: d,
      overwrite: "auto",
      duration: s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale()) || Rt,
      onStart: function() {
        if (h.pause(), !D) {
          var C = s.duration || Math.abs((d - (g && "time" in g ? g.time : h._time)) / h.timeScale());
          U._dur !== C && Eu(U, C, 0, 1).render(U._time, !0, !0), D = 1;
        }
        v && v.apply(U, p || []);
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
    return r === void 0 && (r = this._time), Qm(this, hl(this, r));
  }, c.previousLabel = function(r) {
    return r === void 0 && (r = this._time), Qm(this, hl(this, r), 1);
  }, c.currentLabel = function(r) {
    return arguments.length ? this.seek(r, !0) : this.previousLabel(this._time + Rt);
  }, c.shiftChildren = function(r, s, h) {
    h === void 0 && (h = 0);
    var d = this._first, y = this.labels, g;
    for (r = Vt(r); d; )
      d._start >= h && (d._start += r, d._end += r), d = d._next;
    if (s)
      for (g in y)
        y[g] >= h && (y[g] += r);
    return Sa(this);
  }, c.invalidate = function(r) {
    var s = this._first;
    for (this._lock = 0; s; )
      s.invalidate(r), s = s._next;
    return _.prototype.invalidate.call(this, r);
  }, c.clear = function(r) {
    r === void 0 && (r = !0);
    for (var s = this._first, h; s; )
      h = s._next, this.remove(s), s = h;
    return this._dp && (this._time = this._tTime = this._pTime = 0), r && (this.labels = {}), Sa(this);
  }, c.totalDuration = function(r) {
    var s = 0, h = this, d = h._last, y = dl, g, v, p;
    if (arguments.length)
      return h.timeScale((h._repeat < 0 ? h.duration() : h.totalDuration()) / (h.reversed() ? -r : r));
    if (h._dirty) {
      for (p = h.parent; d; )
        g = d._prev, d._dirty && d.totalDuration(), v = d._start, v > y && h._sort && d._ts && !h._lock ? (h._lock = 1, ql(h, d, v - d._delay, 1)._lock = 0) : y = v, v < 0 && d._ts && (s -= v, (!p && !h._dp || p && p.smoothChildTiming) && (h._start += Vt(v / h._ts), h._time -= v, h._tTime -= v), h.shiftChildren(-v, !1, -1 / 0), y = 0), d._end > s && d._ts && (s = d._end), d = g;
      Eu(h, h === Lt && h._time > s ? h._time : s, 1, 1), h._dirty = 0;
    }
    return h._tDur;
  }, u.updateRoot = function(r) {
    if (Lt._ts && (m1(Lt, bc(r, Lt)), d1 = $e.frame), $e.frame >= Gm) {
      Gm += tl.autoSleep || 120;
      var s = Lt._first;
      if ((!s || !s._ts) && tl.autoSleep && $e._listeners.length < 2) {
        for (; s && !s._ts; )
          s = s._next;
        s || $e.sleep();
      }
    }
  }, u;
})(Ui);
ll(Ue.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var L2 = function(u, c, f, r, s, h, d) {
  var y = new qe(this._pt, u, c, 0, 1, G1, null, s), g = 0, v = 0, p, b, D, U, T, C, w, G;
  for (y.b = f, y.e = r, f += "", r += "", (w = ~r.indexOf("random(")) && (r = Ci(r)), h && (G = [f, r], h(G, u, c), f = G[0], r = G[1]), b = f.match(po) || []; p = po.exec(r); )
    U = p[0], T = r.substring(g, p.index), D ? D = (D + 1) % 5 : T.substr(-5) === "rgba(" && (D = 1), U !== b[v++] && (C = parseFloat(b[v - 1]) || 0, y._pt = {
      _next: y._pt,
      p: T || v === 1 ? T : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: C,
      c: U.charAt(1) === "=" ? gu(C, U) - C : parseFloat(U) - C,
      m: D && D < 4 ? Math.round : 0
    }, g = po.lastIndex);
  return y.c = g < r.length ? r.substring(g, r.length) : "", y.fp = d, (r1.test(r) || w) && (y.e = 0), this._pt = y, y;
}, Wo = function(u, c, f, r, s, h, d, y, g, v) {
  Jt(r) && (r = r(s || 0, u, h));
  var p = u[c], b = f !== "get" ? f : Jt(p) ? g ? u[c.indexOf("set") || !Jt(u["get" + c.substr(3)]) ? c : "get" + c.substr(3)](g) : u[c]() : p, D = Jt(p) ? g ? F2 : X1 : Io, U;
  if (fe(r) && (~r.indexOf("random(") && (r = Ci(r)), r.charAt(1) === "=" && (U = gu(b, r) + (Se(b) || 0), (U || U === 0) && (r = U))), !v || b !== r || Ho)
    return !isNaN(b * r) && r !== "" ? (U = new qe(this._pt, u, c, +b || 0, r - (b || 0), typeof p == "boolean" ? W2 : w1, 0, D), g && (U.fp = g), d && U.modifier(d, this, u), this._pt = U) : (!p && !(c in u) && Zo(c, r), L2.call(this, u, c, b, r, D, y || tl.stringFilter, g));
}, Q2 = function(u, c, f, r, s) {
  if (Jt(u) && (u = Mi(u, s, c, f, r)), !Xl(u) || u.style && u.nodeType || Te(u) || f1(u))
    return fe(u) ? Mi(u, s, c, f, r) : u;
  var h = {}, d;
  for (d in u)
    h[d] = Mi(u[d], s, c, f, r);
  return h;
}, q1 = function(u, c, f, r, s, h) {
  var d, y, g, v;
  if (We[u] && (d = new We[u]()).init(s, d.rawVars ? c[u] : Q2(c[u], r, s, h, f), f, r, h) !== !1 && (f._pt = y = new qe(f._pt, s, u, 0, 1, d.render, d, 0, d.priority), f !== yu))
    for (g = f._ptLookup[f._targets.indexOf(s)], v = d._props.length; v--; )
      g[d._props[v]] = y;
  return d;
}, Yn, Ho, $o = function _(u, c, f) {
  var r = u.vars, s = r.ease, h = r.startAt, d = r.immediateRender, y = r.lazy, g = r.onUpdate, v = r.runBackwards, p = r.yoyoEase, b = r.keyframes, D = r.autoRevert, U = u._dur, T = u._startAt, C = u._targets, w = u.parent, G = w && w.data === "nested" ? w.vars.targets : C, L = u._overwrite === "auto" && !jo, Q = u.timeline, j = r.easeReverse || p, J, B, H, X, F, et, at, ct, dt, rt, Z, k, I;
  if (Q && (!b || !s) && (s = "none"), u._ease = Ta(s, Di.ease), u._rEase = j && (Ta(j) || u._ease), u._from = !Q && !!r.runBackwards, u._from && (u.ratio = 1), !Q || b && !r.stagger) {
    if (ct = C[0] ? pa(C[0]).harness : 0, k = ct && r[ct.prop], J = Tc(r, Ko), T && (T._zTime < 0 && T.progress(1), c < 0 && v && d && !D ? T.render(-1, !0) : T.revert(v && U ? vc : y2), T._lazy = 0), h) {
      if (Gn(u._startAt = te.set(C, ll({
        data: "isStart",
        overwrite: !1,
        parent: w,
        immediateRender: !0,
        lazy: !T && He(y),
        startAt: null,
        delay: 0,
        onUpdate: g && function() {
          return Ie(u, "onUpdate");
        },
        stagger: 0
      }, h))), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (ge || !d && !D) && u._startAt.revert(vc), d && U && c <= 0 && f <= 0) {
        c && (u._zTime = c);
        return;
      }
    } else if (v && U && !T) {
      if (c && (d = !1), H = ll({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: d && !T && He(y),
        immediateRender: d,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: w
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, J), k && (H[ct.prop] = k), Gn(u._startAt = te.set(C, H)), u._startAt._dp = 0, u._startAt._sat = u, c < 0 && (ge ? u._startAt.revert(vc) : u._startAt.render(-1, !0)), u._zTime = c, !d)
        _(u._startAt, Rt, Rt);
      else if (!c)
        return;
    }
    for (u._pt = u._ptCache = 0, y = U && He(y) || y && !U, B = 0; B < C.length; B++) {
      if (F = C[B], at = F._gsap || Fo(C)[B]._gsap, u._ptLookup[B] = rt = {}, xo[at.id] && Xn.length && Sc(), Z = G === C ? B : G.indexOf(F), ct && (dt = new ct()).init(F, k || J, u, Z, G) !== !1 && (u._pt = X = new qe(u._pt, F, dt.name, 0, 1, dt.render, dt, 0, dt.priority), dt._props.forEach(function(St) {
        rt[St] = X;
      }), dt.priority && (et = 1)), !ct || k)
        for (H in J)
          We[H] && (dt = q1(H, J, u, Z, F, G)) ? dt.priority && (et = 1) : rt[H] = X = Wo.call(u, F, H, "get", J[H], Z, G, 0, r.stringFilter);
      u._op && u._op[B] && u.kill(F, u._op[B]), L && u._pt && (Yn = u, Lt.killTweensOf(F, rt, u.globalTime(c)), I = !u.parent, Yn = 0), u._pt && y && (xo[at.id] = 1);
    }
    et && j1(u), u._onInit && u._onInit(u);
  }
  u._onUpdate = g, u._initted = (!u._op || u._pt) && !I, b && c <= 0 && Q.render(dl, !0, !0);
}, Z2 = function(u, c, f, r, s, h, d, y) {
  var g = (u._pt && u._ptCache || (u._ptCache = {}))[c], v, p, b, D;
  if (!g)
    for (g = u._ptCache[c] = [], b = u._ptLookup, D = u._targets.length; D--; ) {
      if (v = b[D][c], v && v.d && v.d._pt)
        for (v = v.d._pt; v && v.p !== c && v.fp !== c; )
          v = v._next;
      if (!v)
        return Ho = 1, u.vars[c] = "+=0", $o(u, d), Ho = 0, y ? xi(c + " not eligible for reset. Try splitting into individual properties") : 1;
      g.push(v);
    }
  for (D = g.length; D--; )
    p = g[D], v = p._pt || p, v.s = (r || r === 0) && !s ? r : v.s + (r || 0) + h * v.c, v.c = f - v.s, p.e && (p.e = kt(f) + Se(p.e)), p.b && (p.b = v.s + Se(p.b));
}, K2 = function(u, c) {
  var f = u[0] ? pa(u[0]).harness : 0, r = f && f.aliases, s, h, d, y;
  if (!r)
    return c;
  s = Tu({}, c);
  for (h in r)
    if (h in s)
      for (y = r[h].split(","), d = y.length; d--; )
        s[y[d]] = s[h];
  return s;
}, J2 = function(u, c, f, r) {
  var s = c.ease || r || "power1.inOut", h, d;
  if (Te(c))
    d = f[u] || (f[u] = []), c.forEach(function(y, g) {
      return d.push({
        t: g / (c.length - 1) * 100,
        v: y,
        e: s
      });
    });
  else
    for (h in c)
      d = f[h] || (f[h] = []), h === "ease" || d.push({
        t: parseFloat(u),
        v: c[h],
        e: s
      });
}, Mi = function(u, c, f, r, s) {
  return Jt(u) ? u.call(c, f, r, s) : fe(u) && ~u.indexOf("random(") ? Ci(u) : u;
}, Oc = Jo + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", B1 = {};
Ye(Oc + ",id,stagger,delay,duration,paused,scrollTrigger", function(_) {
  return B1[_] = 1;
});
Oc = Oc.split(",");
var te = /* @__PURE__ */ (function(_) {
  u1(u, _);
  function u(f, r, s, h) {
    var d;
    typeof r == "number" && (s.duration = r, r = s, s = null), d = _.call(this, h ? r : zi(r)) || this;
    var y = d.vars, g = y.duration, v = y.delay, p = y.immediateRender, b = y.stagger, D = y.overwrite, U = y.keyframes, T = y.defaults, C = y.scrollTrigger, w = r.parent || Lt, G = (Te(f) || f1(f) ? nn(f[0]) : "length" in r) ? [f] : _l(f), L, Q, j, J, B, H, X, F;
    if (d._targets = G.length ? Fo(G) : xi("GSAP target " + f + " not found. https://gsap.com", !tl.nullTargetWarn) || [], d._ptLookup = [], d._overwrite = D, U || b || mc(g) || mc(v)) {
      r = d.vars;
      var et = r.easeReverse || r.yoyoEase;
      if (L = d.timeline = new Ue({
        data: "nested",
        defaults: T || {},
        targets: w && w.data === "nested" ? w.vars.targets : G
      }), L.kill(), L.parent = L._dp = en(d), L._start = 0, b || mc(g) || mc(v)) {
        if (J = G.length, X = b && O1(b), Xl(b))
          for (B in b)
            ~Oc.indexOf(B) && (F || (F = {}), F[B] = b[B]);
        for (Q = 0; Q < J; Q++)
          j = Tc(r, B1), j.stagger = 0, et && (j.easeReverse = et), F && Tu(j, F), H = G[Q], j.duration = +Mi(g, en(d), Q, H, G), j.delay = (+Mi(v, en(d), Q, H, G) || 0) - d._delay, !b && J === 1 && j.delay && (d._delay = v = j.delay, d._start += v, j.delay = 0), L.to(H, j, X ? X(Q, H, G) : 0), L._ease = pt.none;
        L.duration() ? g = v = 0 : d.timeline = 0;
      } else if (U) {
        zi(ll(L.vars.defaults, {
          ease: "none"
        })), L._ease = Ta(U.ease || r.ease || "none");
        var at = 0, ct, dt, rt;
        if (Te(U))
          U.forEach(function(Z) {
            return L.to(G, Z, ">");
          }), L.duration();
        else {
          j = {};
          for (B in U)
            B === "ease" || B === "easeEach" || J2(B, U[B], j, U.easeEach);
          for (B in j)
            for (ct = j[B].sort(function(Z, k) {
              return Z.t - k.t;
            }), at = 0, Q = 0; Q < ct.length; Q++)
              dt = ct[Q], rt = {
                ease: dt.e,
                duration: (dt.t - (Q ? ct[Q - 1].t : 0)) / 100 * g
              }, rt[B] = dt.v, L.to(G, rt, at), at += rt.duration;
          L.duration() < g && L.to({}, {
            duration: g - L.duration()
          });
        }
      }
      g || d.duration(g = L.duration());
    } else
      d.timeline = 0;
    return D === !0 && !jo && (Yn = en(d), Lt.killTweensOf(G), Yn = 0), ql(w, en(d), s), r.reversed && d.reverse(), r.paused && d.paused(!0), (p || !g && !U && d._start === Vt(w._time) && He(p) && E2(en(d)) && w.data !== "nested") && (d._tTime = -Rt, d.render(Math.max(0, -v) || 0)), C && S1(en(d), C), d;
  }
  var c = u.prototype;
  return c.render = function(r, s, h) {
    var d = this._time, y = this._tDur, g = this._dur, v = r < 0, p = r > y - Rt && !v ? y : r < Rt ? 0 : r, b, D, U, T, C, w, G, L;
    if (!g)
      z2(this, r, s, h);
    else if (p !== this._tTime || !r || h || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== v || this._lazy) {
      if (b = p, L = this.timeline, this._repeat) {
        if (T = g + this._rDelay, this._repeat < -1 && v)
          return this.totalTime(T * 100 + r, s, h);
        if (b = Vt(p % T), p === y ? (U = this._repeat, b = g) : (C = Vt(p / T), U = ~~C, U && U === C ? (b = g, U--) : b > g && (b = g)), w = this._yoyo && U & 1, w && (b = g - b), C = bu(this._tTime, T), b === d && !h && this._initted && U === C)
          return this._tTime = p, this;
        U !== C && this.vars.repeatRefresh && !w && !this._lock && b !== T && this._initted && (this._lock = h = 1, this.render(Vt(T * U), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (T1(this, v ? r : b, h, s, p))
          return this._tTime = 0, this;
        if (d !== this._time && !(h && this.vars.repeatRefresh && U !== C))
          return this;
        if (g !== this._dur)
          return this.render(r, s, h);
      }
      if (this._rEase) {
        var Q = b < d;
        if (Q !== this._inv) {
          var j = Q ? d : g - d;
          this._inv = Q, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = d, this._invRecip = j ? (Q ? -1 : 1) / j : 0, this._invScale = Q ? -this.ratio : 1 - this.ratio, this._invEase = Q ? this._rEase : this._ease;
        }
        this.ratio = G = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = G = this._ease(b / g);
      if (this._from && (this.ratio = G = 1 - G), this._tTime = p, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !d && p && !s && !C && (Ie(this, "onStart"), this._tTime !== p))
        return this;
      for (D = this._pt; D; )
        D.r(G, D.d), D = D._next;
      L && L.render(r < 0 ? r : L._dur * L._ease(b / this._dur), s, h) || this._startAt && (this._zTime = r), this._onUpdate && !s && (v && No(this, r, s, h), Ie(this, "onUpdate")), this._repeat && U !== C && this.vars.onRepeat && !s && this.parent && Ie(this, "onRepeat"), (p === this._tDur || !p) && this._tTime === p && (v && !this._onUpdate && No(this, r, !0, !0), (r || !g) && (p === this._tDur && this._ts > 0 || !p && this._ts < 0) && Gn(this, 1), !s && !(v && !d) && (p || d || w) && (Ie(this, p === y ? "onComplete" : "onReverseComplete", !0), this._prom && !(p < y && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, c.targets = function() {
    return this._targets;
  }, c.invalidate = function(r) {
    return (!r || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(r), _.prototype.invalidate.call(this, r);
  }, c.resetTo = function(r, s, h, d, y) {
    Ri || $e.wake(), this._ts || this.play();
    var g = Math.min(this._dur, (this._dp._time - this._start) * this._ts), v;
    return this._initted || $o(this, g), v = this._ease(g / this._dur), Z2(this, r, s, h, d, v, g, y) ? this.resetTo(r, s, h, d, 1) : (Nc(this, 0), this.parent || g1(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, c.kill = function(r, s) {
    if (s === void 0 && (s = "all"), !r && (!s || s === "all"))
      return this._lazy = this._pt = 0, this.parent ? Ei(this) : this.scrollTrigger && this.scrollTrigger.kill(!!ge), this;
    if (this.timeline) {
      var h = this.timeline.totalDuration();
      return this.timeline.killTweensOf(r, s, Yn && Yn.vars.overwrite !== !0)._first || Ei(this), this.parent && h !== this.timeline.totalDuration() && Eu(this, this._dur * this.timeline._tDur / h, 0, 1), this;
    }
    var d = this._targets, y = r ? _l(r) : d, g = this._ptLookup, v = this._pt, p, b, D, U, T, C, w;
    if ((!s || s === "all") && T2(d, y))
      return s === "all" && (this._pt = 0), Ei(this);
    for (p = this._op = this._op || [], s !== "all" && (fe(s) && (T = {}, Ye(s, function(G) {
      return T[G] = 1;
    }), s = T), s = K2(d, s)), w = d.length; w--; )
      if (~y.indexOf(d[w])) {
        b = g[w], s === "all" ? (p[w] = s, U = b, D = {}) : (D = p[w] = p[w] || {}, U = s);
        for (T in U)
          C = b && b[T], C && ((!("kill" in C.d) || C.d.kill(T) === !0) && Dc(this, C, "_pt"), delete b[T]), D !== "all" && (D[T] = 1);
      }
    return this._initted && !this._pt && v && Ei(this), this;
  }, u.to = function(r, s) {
    return new u(r, s, arguments[2]);
  }, u.from = function(r, s) {
    return Ai(1, arguments);
  }, u.delayedCall = function(r, s, h, d) {
    return new u(s, 0, {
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
  }, u.fromTo = function(r, s, h) {
    return Ai(2, arguments);
  }, u.set = function(r, s) {
    return s.duration = 0, s.repeatDelay || (s.repeat = 0), new u(r, s);
  }, u.killTweensOf = function(r, s, h) {
    return Lt.killTweensOf(r, s, h);
  }, u;
})(Ui);
ll(te.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
Ye("staggerTo,staggerFrom,staggerFromTo", function(_) {
  te[_] = function() {
    var u = new Ue(), c = Co.call(arguments, 0);
    return c.splice(_ === "staggerFromTo" ? 5 : 4, 0, 0), u[_].apply(u, c);
  };
});
var Io = function(u, c, f) {
  return u[c] = f;
}, X1 = function(u, c, f) {
  return u[c](f);
}, F2 = function(u, c, f, r) {
  return u[c](r.fp, f);
}, k2 = function(u, c, f) {
  return u.setAttribute(c, f);
}, Po = function(u, c) {
  return Jt(u[c]) ? X1 : Vo(u[c]) && u.setAttribute ? k2 : Io;
}, w1 = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e6) / 1e6, c);
}, W2 = function(u, c) {
  return c.set(c.t, c.p, !!(c.s + c.c * u), c);
}, G1 = function(u, c) {
  var f = c._pt, r = "";
  if (!u && c.b)
    r = c.b;
  else if (u === 1 && c.e)
    r = c.e;
  else {
    for (; f; )
      r = f.p + (f.m ? f.m(f.s + f.c * u) : Math.round((f.s + f.c * u) * 1e4) / 1e4) + r, f = f._next;
    r += c.c;
  }
  c.set(c.t, c.p, r, c);
}, t0 = function(u, c) {
  for (var f = c._pt; f; )
    f.r(u, f.d), f = f._next;
}, $2 = function(u, c, f, r) {
  for (var s = this._pt, h; s; )
    h = s._next, s.p === r && s.modifier(u, c, f), s = h;
}, I2 = function(u) {
  for (var c = this._pt, f, r; c; )
    r = c._next, c.p === u && !c.op || c.op === u ? Dc(this, c, "_pt") : c.dep || (f = 1), c = r;
  return !f;
}, P2 = function(u, c, f, r) {
  r.mSet(u, c, r.m.call(r.tween, f, r.mt), r);
}, j1 = function(u) {
  for (var c = u._pt, f, r, s, h; c; ) {
    for (f = c._next, r = s; r && r.pr > c.pr; )
      r = r._next;
    (c._prev = r ? r._prev : h) ? c._prev._next = c : s = c, (c._next = r) ? r._prev = c : h = c, c = f;
  }
  u._pt = s;
}, qe = /* @__PURE__ */ (function() {
  function _(c, f, r, s, h, d, y, g, v) {
    this.t = f, this.s = s, this.c = h, this.p = r, this.r = d || w1, this.d = y || this, this.set = g || Io, this.pr = v || 0, this._next = c, c && (c._prev = this);
  }
  var u = _.prototype;
  return u.modifier = function(f, r, s) {
    this.mSet = this.mSet || this.set, this.set = P2, this.m = f, this.mt = s, this.tween = r;
  }, _;
})();
Ye(Jo + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(_) {
  return Ko[_] = 1;
});
el.TweenMax = el.TweenLite = te;
el.TimelineLite = el.TimelineMax = Ue;
Lt = new Ue({
  sortChildren: !1,
  defaults: Di,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
tl.stringFilter = U1;
var ba = [], gc = {}, tp = [], Km = 0, ep = 0, Oo = function(u) {
  return (gc[u] || tp).map(function(c) {
    return c();
  });
}, Hi = function() {
  var u = Date.now(), c = [];
  u - Km > 2 && (Oo("matchMediaInit"), ba.forEach(function(f) {
    var r = f.queries, s = f.conditions, h, d, y, g;
    for (d in r)
      h = Yl.matchMedia(r[d]).matches, h && (y = 1), h !== s[d] && (s[d] = h, g = 1);
    g && (f.revert(), y && c.push(f));
  }), Oo("matchMediaRevert"), c.forEach(function(f) {
    return f.onMatch(f, function(r) {
      return f.add(null, r);
    });
  }), Km = u, Oo("matchMedia"));
}, V1 = /* @__PURE__ */ (function() {
  function _(c, f) {
    this.selector = f && Ro(f), this.data = [], this._r = [], this.isReverted = !1, this.id = ep++, c && this.add(c);
  }
  var u = _.prototype;
  return u.add = function(f, r, s) {
    Jt(f) && (s = r, r = f, f = Jt);
    var h = this, d = function() {
      var g = Gt, v = h.selector, p;
      return g && g !== h && g.data.push(h), s && (h.selector = Ro(s)), Gt = h, p = r.apply(h, arguments), Jt(p) && h._r.push(p), Gt = g, h.selector = v, h.isReverted = !1, p;
    };
    return h.last = d, f === Jt ? d(h, function(y) {
      return h.add(null, y);
    }) : f ? h[f] = d : d;
  }, u.ignore = function(f) {
    var r = Gt;
    Gt = null, f(this), Gt = r;
  }, u.getTweens = function() {
    var f = [];
    return this.data.forEach(function(r) {
      return r instanceof _ ? f.push.apply(f, r.getTweens()) : r instanceof te && !(r.parent && r.parent.data === "nested") && f.push(r);
    }), f;
  }, u.clear = function() {
    this._r.length = this.data.length = 0;
  }, u.kill = function(f, r) {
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
        g = s.data[y], g instanceof Ue ? g.data !== "nested" && (g.scrollTrigger && g.scrollTrigger.revert(), g.kill()) : !(g instanceof te) && g.revert && g.revert(f);
      s._r.forEach(function(v) {
        return v(f, s);
      }), s.isReverted = !0;
    })() : this.data.forEach(function(d) {
      return d.kill && d.kill();
    }), this.clear(), r) {
      for (var h = ba.length; h--; )
        ba[h].id === this.id && ba.splice(h, 1);
      this._mqs && this._mqs.forEach(function(d) {
        return d.removeListener ? d.removeListener(Hi) : d.removeEventListener("change", Hi);
      }), this._mqs = null;
    }
  }, u.revert = function(f) {
    this.kill(f || {});
  }, _;
})(), lp = /* @__PURE__ */ (function() {
  function _(c) {
    this.contexts = [], this.scope = c, Gt && Gt.data.push(this);
  }
  var u = _.prototype;
  return u.add = function(f, r, s) {
    Xl(f) || (f = {
      matches: f
    });
    var h = new V1(0, s || this.scope), d = h.conditions = {}, y, g, v;
    Gt && !h.selector && (h.selector = Gt.selector), this.contexts.push(h), r = h.add("onMatch", r), h.queries = f;
    for (g in f)
      g === "all" ? v = 1 : (y = Yl.matchMedia(f[g]), y && (ba.indexOf(h) < 0 && ba.push(h), (d[g] = y.matches) && (v = 1), y.addListener ? y.addListener(Hi) : y.addEventListener("change", Hi), (h._mqs || (h._mqs = [])).push(y)));
    return v && r(h, function(p) {
      return h.add(null, p);
    }), this;
  }, u.revert = function(f) {
    this.kill(f || {});
  }, u.kill = function(f) {
    this.contexts.forEach(function(r) {
      return r.kill(f, !0);
    });
  }, _;
})(), zc = {
  registerPlugin: function() {
    for (var u = arguments.length, c = new Array(u), f = 0; f < u; f++)
      c[f] = arguments[f];
    c.forEach(function(r) {
      return N1(r);
    });
  },
  timeline: function(u) {
    return new Ue(u);
  },
  getTweensOf: function(u, c) {
    return Lt.getTweensOf(u, c);
  },
  getProperty: function(u, c, f, r) {
    fe(u) && (u = _l(u)[0]);
    var s = pa(u || {}).get, h = f ? y1 : v1;
    return f === "native" && (f = ""), u && (c ? h((We[c] && We[c].get || s)(u, c, f, r)) : function(d, y, g) {
      return h((We[d] && We[d].get || s)(u, d, y, g));
    });
  },
  quickSetter: function(u, c, f) {
    if (u = _l(u), u.length > 1) {
      var r = u.map(function(v) {
        return Xe.quickSetter(v, c, f);
      }), s = r.length;
      return function(v) {
        for (var p = s; p--; )
          r[p](v);
      };
    }
    u = u[0] || {};
    var h = We[c], d = pa(u), y = d.harness && (d.harness.aliases || {})[c] || c, g = h ? function(v) {
      var p = new h();
      yu._pt = 0, p.init(u, f ? v + f : v, yu, 0, [u]), p.render(1, p), yu._pt && t0(1, yu);
    } : d.set(u, y);
    return h ? g : function(v) {
      return g(u, y, f ? v + f : v, d, 1);
    };
  },
  quickTo: function(u, c, f) {
    var r, s = Xe.to(u, ll((r = {}, r[c] = "+=0.1", r.paused = !0, r.stagger = 0, r), f || {})), h = function(y, g, v) {
      return s.resetTo(c, y, g, v);
    };
    return h.tween = s, h;
  },
  isTweening: function(u) {
    return Lt.getTweensOf(u, !0).length > 0;
  },
  defaults: function(u) {
    return u && u.ease && (u.ease = Ta(u.ease, Di.ease)), jm(Di, u || {});
  },
  config: function(u) {
    return jm(tl, u || {});
  },
  registerEffect: function(u) {
    var c = u.name, f = u.effect, r = u.plugins, s = u.defaults, h = u.extendTimeline;
    (r || "").split(",").forEach(function(d) {
      return d && !We[d] && !el[d] && xi(c + " effect requires " + d + " plugin.");
    }), So[c] = function(d, y, g) {
      return f(_l(d), ll(y || {}, s), g);
    }, h && (Ue.prototype[c] = function(d, y, g) {
      return this.add(So[c](d, Xl(y) ? y : (g = y) && {}, this), g);
    });
  },
  registerEase: function(u, c) {
    pt[u] = Ta(c);
  },
  parseEase: function(u, c) {
    return arguments.length ? Ta(u, c) : pt;
  },
  getById: function(u) {
    return Lt.getById(u);
  },
  exportRoot: function(u, c) {
    u === void 0 && (u = {});
    var f = new Ue(u), r, s;
    for (f.smoothChildTiming = He(u.smoothChildTiming), Lt.remove(f), f._dp = 0, f._time = f._tTime = Lt._time, r = Lt._first; r; )
      s = r._next, (c || !(!r._dur && r instanceof te && r.vars.onComplete === r._targets[0])) && ql(f, r, r._start - r._delay), r = s;
    return ql(Lt, f, 0), f;
  },
  context: function(u, c) {
    return u ? new V1(u, c) : Gt;
  },
  matchMedia: function(u) {
    return new lp(u);
  },
  matchMediaRefresh: function() {
    return ba.forEach(function(u) {
      var c = u.conditions, f, r;
      for (r in c)
        c[r] && (c[r] = !1, f = 1);
      f && u.revert();
    }) || Hi();
  },
  addEventListener: function(u, c) {
    var f = gc[u] || (gc[u] = []);
    ~f.indexOf(c) || f.push(c);
  },
  removeEventListener: function(u, c) {
    var f = gc[u], r = f && f.indexOf(c);
    r >= 0 && f.splice(r, 1);
  },
  utils: {
    wrap: U2,
    wrapYoyo: H2,
    distribute: O1,
    random: A1,
    snap: z1,
    normalize: R2,
    getUnit: Se,
    clamp: D2,
    splitColor: C1,
    toArray: _l,
    selector: Ro,
    mapRange: D1,
    pipe: N2,
    unitize: C2,
    interpolate: Y2,
    shuffle: E1
  },
  install: o1,
  effects: So,
  ticker: $e,
  updateRoot: Ue.updateRoot,
  plugins: We,
  globalTimeline: Lt,
  core: {
    PropTween: qe,
    globals: h1,
    Tween: te,
    Timeline: Ue,
    Animation: Ui,
    getCache: pa,
    _removeLinkedListItem: Dc,
    reverting: function() {
      return ge;
    },
    context: function(u) {
      return u && Gt && (Gt.data.push(u), u._ctx = Gt), Gt;
    },
    suppressOverwrites: function(u) {
      return jo = u;
    }
  }
};
Ye("to,from,fromTo,delayedCall,set,killTweensOf", function(_) {
  return zc[_] = te[_];
});
$e.add(Ue.updateRoot);
yu = zc.to({}, {
  duration: 0
});
var np = function(u, c) {
  for (var f = u._pt; f && f.p !== c && f.op !== c && f.fp !== c; )
    f = f._next;
  return f;
}, ap = function(u, c) {
  var f = u._targets, r, s, h;
  for (r in c)
    for (s = f.length; s--; )
      h = u._ptLookup[s][r], h && (h = h.d) && (h._pt && (h = np(h, r)), h && h.modifier && h.modifier(c[r], u, f[s], r));
}, zo = function(u, c) {
  return {
    name: u,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(r, s, h) {
      h._onInit = function(d) {
        var y, g;
        if (fe(s) && (y = {}, Ye(s, function(v) {
          return y[v] = 1;
        }), s = y), c) {
          y = {};
          for (g in s)
            y[g] = c(s[g]);
          s = y;
        }
        ap(d, s);
      };
    }
  };
}, Xe = zc.registerPlugin({
  name: "attr",
  init: function(u, c, f, r, s) {
    var h, d, y;
    this.tween = f;
    for (h in c)
      y = u.getAttribute(h) || "", d = this.add(u, "setAttribute", (y || 0) + "", c[h], r, s, 0, 0, h), d.op = h, d.b = y, this._props.push(h);
  },
  render: function(u, c) {
    for (var f = c._pt; f; )
      ge ? f.set(f.t, f.p, f.b, f) : f.r(u, f.d), f = f._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(u, c) {
    for (var f = c.length; f--; )
      this.add(u, f, u[f] || 0, c[f], 0, 0, 0, 0, 0, 1);
  }
}, zo("roundProps", Uo), zo("modifiers"), zo("snap", z1)) || zc;
te.version = Ue.version = Xe.version = "3.15.1";
s1 = 1;
Lo() && Ou();
pt.Power0;
pt.Power1;
pt.Power2;
pt.Power3;
pt.Power4;
pt.Linear;
pt.Quad;
pt.Cubic;
pt.Quart;
pt.Quint;
pt.Strong;
pt.Elastic;
pt.Back;
pt.SteppedEase;
pt.Bounce;
pt.Sine;
pt.Expo;
pt.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Jm, qn, pu, e0, ga, Fm, l0, up = function() {
  return typeof window < "u";
}, an = {}, ya = 180 / Math.PI, Su = Math.PI / 180, mu = Math.atan2, km = 1e8, n0 = /([A-Z])/g, ip = /(left|right|width|margin|padding|x)/i, fp = /[\s,\(]\S/, Bl = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, Yo = function(u, c) {
  return c.set(c.t, c.p, Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, cp = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u, c);
}, rp = function(u, c) {
  return c.set(c.t, c.p, u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, sp = function(u, c) {
  return c.set(c.t, c.p, u === 1 ? c.e : u ? Math.round((c.s + c.c * u) * 1e4) / 1e4 + c.u : c.b, c);
}, op = function(u, c) {
  var f = c.s + c.c * u;
  c.set(c.t, c.p, ~~(f + (f < 0 ? -0.5 : 0.5)) + c.u, c);
}, L1 = function(u, c) {
  return c.set(c.t, c.p, u ? c.e : c.b, c);
}, Q1 = function(u, c) {
  return c.set(c.t, c.p, u !== 1 ? c.b : c.e, c);
}, hp = function(u, c, f) {
  return u.style[c] = f;
}, dp = function(u, c, f) {
  return u.style.setProperty(c, f);
}, _p = function(u, c, f) {
  return u._gsap[c] = f;
}, mp = function(u, c, f) {
  return u._gsap.scaleX = u._gsap.scaleY = f;
}, vp = function(u, c, f, r, s) {
  var h = u._gsap;
  h.scaleX = h.scaleY = f, h.renderTransform(s, h);
}, yp = function(u, c, f, r, s) {
  var h = u._gsap;
  h[c] = f, h.renderTransform(s, h);
}, Qt = "transform", Be = Qt + "Origin", gp = function _(u, c) {
  var f = this, r = this.target, s = r.style, h = r._gsap;
  if (u in an && s) {
    if (this.tfm = this.tfm || {}, u !== "transform")
      u = Bl[u] || u, ~u.indexOf(",") ? u.split(",").forEach(function(d) {
        return f.tfm[d] = ln(r, d);
      }) : this.tfm[u] = h.x ? h[u] : ln(r, u), u === Be && (this.tfm.zOrigin = h.zOrigin);
    else
      return Bl.transform.split(",").forEach(function(d) {
        return _.call(f, d, c);
      });
    if (this.props.indexOf(Qt) >= 0)
      return;
    h.svg && (this.svgo = r.getAttribute("data-svg-origin"), this.props.push(Be, c, "")), u = Qt;
  }
  (s || c) && this.props.push(u, c, s[u]);
}, Z1 = function(u) {
  u.translate && (u.removeProperty("translate"), u.removeProperty("scale"), u.removeProperty("rotate"));
}, pp = function() {
  var u = this.props, c = this.target, f = c.style, r = c._gsap, s, h;
  for (s = 0; s < u.length; s += 3)
    u[s + 1] ? u[s + 1] === 2 ? c[u[s]](u[s + 2]) : c[u[s]] = u[s + 2] : u[s + 2] ? f[u[s]] = u[s + 2] : f.removeProperty(u[s].substr(0, 2) === "--" ? u[s] : u[s].replace(n0, "-$1").toLowerCase());
  if (this.tfm) {
    for (h in this.tfm)
      r[h] = this.tfm[h];
    r.svg && (r.renderTransform(), c.setAttribute("data-svg-origin", this.svgo || "")), s = l0(), (!s || !s.isStart) && !f[Qt] && (Z1(f), r.zOrigin && f[Be] && (f[Be] += " " + r.zOrigin + "px", r.zOrigin = 0, r.renderTransform()), r.uncache = 1);
  }
}, K1 = function(u, c) {
  var f = {
    target: u,
    props: [],
    revert: pp,
    save: gp
  };
  return u._gsap || Xe.core.getCache(u), c && u.style && u.nodeType && c.split(",").forEach(function(r) {
    return f.save(r);
  }), f;
}, J1, qo = function(u, c) {
  var f = qn.createElementNS ? qn.createElementNS((c || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), u) : qn.createElement(u);
  return f && f.style ? f : qn.createElement(u);
}, Pe = function _(u, c, f) {
  var r = getComputedStyle(u);
  return r[c] || r.getPropertyValue(c.replace(n0, "-$1").toLowerCase()) || r.getPropertyValue(c) || !f && _(u, zu(c) || c, 1) || "";
}, Wm = "O,Moz,ms,Ms,Webkit".split(","), zu = function(u, c, f) {
  var r = c || ga, s = r.style, h = 5;
  if (u in s && !f)
    return u;
  for (u = u.charAt(0).toUpperCase() + u.substr(1); h-- && !(Wm[h] + u in s); )
    ;
  return h < 0 ? null : (h === 3 ? "ms" : h >= 0 ? Wm[h] : "") + u;
}, Bo = function() {
  up() && window.document && (Jm = window, qn = Jm.document, pu = qn.documentElement, ga = qo("div") || {
    style: {}
  }, qo("div"), Qt = zu(Qt), Be = Qt + "Origin", ga.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", J1 = !!zu("perspective"), l0 = Xe.core.reverting, e0 = 1);
}, $m = function(u) {
  var c = u.ownerSVGElement, f = qo("svg", c && c.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), r = u.cloneNode(!0), s;
  r.style.display = "block", f.appendChild(r), pu.appendChild(f);
  try {
    s = r.getBBox();
  } catch {
  }
  return f.removeChild(r), pu.removeChild(f), s;
}, Im = function(u, c) {
  for (var f = c.length; f--; )
    if (u.hasAttribute(c[f]))
      return u.getAttribute(c[f]);
}, F1 = function(u) {
  var c, f;
  try {
    c = u.getBBox();
  } catch {
    c = $m(u), f = 1;
  }
  return c && (c.width || c.height) || f || (c = $m(u)), c && !c.width && !c.x && !c.y ? {
    x: +Im(u, ["x", "cx", "x1"]) || 0,
    y: +Im(u, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : c;
}, k1 = function(u) {
  return !!(u.getCTM && (!u.parentNode || u.ownerSVGElement) && F1(u));
}, jn = function(u, c) {
  if (c) {
    var f = u.style, r;
    c in an && c !== Be && (c = Qt), f.removeProperty ? (r = c.substr(0, 2), (r === "ms" || c.substr(0, 6) === "webkit") && (c = "-" + c), f.removeProperty(r === "--" ? c : c.replace(n0, "-$1").toLowerCase())) : f.removeAttribute(c);
  }
}, Bn = function(u, c, f, r, s, h) {
  var d = new qe(u._pt, c, f, 0, 1, h ? Q1 : L1);
  return u._pt = d, d.b = r, d.e = s, u._props.push(f), d;
}, Pm = {
  deg: 1,
  rad: 1,
  turn: 1
}, Sp = {
  grid: 1,
  flex: 1
}, Vn = function _(u, c, f, r) {
  var s = parseFloat(f) || 0, h = (f + "").trim().substr((s + "").length) || "px", d = ga.style, y = ip.test(c), g = u.tagName.toLowerCase() === "svg", v = (g ? "client" : "offset") + (y ? "Width" : "Height"), p = 100, b = r === "px", D = r === "%", U, T, C, w;
  if (r === h || !s || Pm[r] || Pm[h])
    return s;
  if (h !== "px" && !b && (s = _(u, c, f, "px")), w = u.getCTM && k1(u), (D || h === "%") && (an[c] || ~c.indexOf("adius")))
    return U = w ? u.getBBox()[y ? "width" : "height"] : u[v], kt(D ? s / U * p : s / 100 * U);
  if (d[y ? "width" : "height"] = p + (b ? h : r), T = r !== "rem" && ~c.indexOf("adius") || r === "em" && u.appendChild && !g ? u : u.parentNode, w && (T = (u.ownerSVGElement || {}).parentNode), (!T || T === qn || !T.appendChild) && (T = qn.body), C = T._gsap, C && D && C.width && y && C.time === $e.time && !C.uncache)
    return kt(s / C.width * p);
  if (D && (c === "height" || c === "width")) {
    var G = u.style[c];
    u.style[c] = p + r, U = u[v], G ? u.style[c] = G : jn(u, c);
  } else
    (D || h === "%") && !Sp[Pe(T, "display")] && (d.position = Pe(u, "position")), T === u && (d.position = "static"), T.appendChild(ga), U = ga[v], T.removeChild(ga), d.position = "absolute";
  return y && D && (C = pa(T), C.time = $e.time, C.width = T[v]), kt(b ? U * s / p : U && s ? p / U * s : 0);
}, ln = function(u, c, f, r) {
  var s;
  return e0 || Bo(), c in Bl && c !== "transform" && (c = Bl[c], ~c.indexOf(",") && (c = c.split(",")[0])), an[c] && c !== "transform" ? (s = qi(u, r), s = c !== "transformOrigin" ? s[c] : s.svg ? s.origin : Mc(Pe(u, Be)) + " " + s.zOrigin + "px") : (s = u.style[c], (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) && (s = Ac[c] && Ac[c](u, c, f) || Pe(u, c) || _1(u, c) || (c === "opacity" ? 1 : 0))), f && !~(s + "").trim().indexOf(" ") ? Vn(u, c, s, f) + f : s;
}, Tp = function(u, c, f, r) {
  if (!f || f === "none") {
    var s = zu(c, u, 1), h = s && Pe(u, s, 1);
    h && h !== f ? (c = s, f = h) : c === "borderColor" && (f = Pe(u, "borderTopColor"));
  }
  var d = new qe(this._pt, u.style, c, 0, 1, G1), y = 0, g = 0, v, p, b, D, U, T, C, w, G, L, Q, j;
  if (d.b = f, d.e = r, f += "", r += "", r.substring(0, 6) === "var(--" && (r = Pe(u, r.substring(4, r.indexOf(")")))), r === "auto" && (T = u.style[c], u.style[c] = r, r = Pe(u, c) || r, T ? u.style[c] = T : jn(u, c)), v = [f, r], U1(v), f = v[0], r = v[1], b = f.match(vu) || [], j = r.match(vu) || [], j.length) {
    for (; p = vu.exec(r); )
      C = p[0], G = r.substring(y, p.index), U ? U = (U + 1) % 5 : (G.substr(-5) === "rgba(" || G.substr(-5) === "hsla(") && (U = 1), C !== (T = b[g++] || "") && (D = parseFloat(T) || 0, Q = T.substr((D + "").length), C.charAt(1) === "=" && (C = gu(D, C) + Q), w = parseFloat(C), L = C.substr((w + "").length), y = vu.lastIndex - L.length, L || (L = L || tl.units[c] || Q, y === r.length && (r += L, d.e += L)), Q !== L && (D = Vn(u, c, T, L) || 0), d._pt = {
        _next: d._pt,
        p: G || g === 1 ? G : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: D,
        c: w - D,
        m: U && U < 4 || c === "zIndex" ? Math.round : 0
      });
    d.c = y < r.length ? r.substring(y, r.length) : "";
  } else
    d.r = c === "display" && r === "none" ? Q1 : L1;
  return r1.test(r) && (d.e = 0), this._pt = d, d;
}, t1 = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, bp = function(u) {
  var c = u.split(" "), f = c[0], r = c[1] || "50%";
  return (f === "top" || f === "bottom" || r === "left" || r === "right") && (u = f, f = r, r = u), c[0] = t1[f] || f, c[1] = t1[r] || r, c.join(" ");
}, Ep = function(u, c) {
  if (c.tween && c.tween._time === c.tween._dur) {
    var f = c.t, r = f.style, s = c.u, h = f._gsap, d, y, g;
    if (s === "all" || s === !0)
      r.cssText = "", y = 1;
    else
      for (s = s.split(","), g = s.length; --g > -1; )
        d = s[g], an[d] && (y = 1, d = d === "transformOrigin" ? Be : Qt), jn(f, d);
    y && (jn(f, Qt), h && (h.svg && f.removeAttribute("transform"), r.scale = r.rotate = r.translate = "none", qi(f, 1), h.uncache = 1, Z1(r)));
  }
}, Ac = {
  clearProps: function(u, c, f, r, s) {
    if (s.data !== "isFromStart") {
      var h = u._pt = new qe(u._pt, c, f, 0, 0, Ep);
      return h.u = r, h.pr = -10, h.tween = s, u._props.push(f), 1;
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
}, Yi = [1, 0, 0, 1, 0, 0], W1 = {}, $1 = function(u) {
  return u === "matrix(1, 0, 0, 1, 0, 0)" || u === "none" || !u;
}, e1 = function(u) {
  var c = Pe(u, Qt);
  return $1(c) ? Yi : c.substr(7).match(c1).map(kt);
}, a0 = function(u, c) {
  var f = u._gsap || pa(u), r = u.style, s = e1(u), h, d, y, g;
  return f.svg && u.getAttribute("transform") ? (y = u.transform.baseVal.consolidate().matrix, s = [y.a, y.b, y.c, y.d, y.e, y.f], s.join(",") === "1,0,0,1,0,0" ? Yi : s) : (s === Yi && !u.offsetParent && u !== pu && !f.svg && (y = r.display, r.display = "block", h = u.parentNode, (!h || !u.offsetParent && !u.getBoundingClientRect().width) && (g = 1, d = u.nextElementSibling, pu.appendChild(u)), s = e1(u), y ? r.display = y : jn(u, "display"), g && (d ? h.insertBefore(u, d) : h ? h.appendChild(u) : pu.removeChild(u))), c && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
}, Xo = function(u, c, f, r, s, h) {
  var d = u._gsap, y = s || a0(u, !0), g = d.xOrigin || 0, v = d.yOrigin || 0, p = d.xOffset || 0, b = d.yOffset || 0, D = y[0], U = y[1], T = y[2], C = y[3], w = y[4], G = y[5], L = c.split(" "), Q = parseFloat(L[0]) || 0, j = parseFloat(L[1]) || 0, J, B, H, X;
  f ? y !== Yi && (B = D * C - U * T) && (H = Q * (C / B) + j * (-T / B) + (T * G - C * w) / B, X = Q * (-U / B) + j * (D / B) - (D * G - U * w) / B, Q = H, j = X) : (J = F1(u), Q = J.x + (~L[0].indexOf("%") ? Q / 100 * J.width : Q), j = J.y + (~(L[1] || L[0]).indexOf("%") ? j / 100 * J.height : j)), r || r !== !1 && d.smooth ? (w = Q - g, G = j - v, d.xOffset = p + (w * D + G * T) - w, d.yOffset = b + (w * U + G * C) - G) : d.xOffset = d.yOffset = 0, d.xOrigin = Q, d.yOrigin = j, d.smooth = !!r, d.origin = c, d.originIsAbsolute = !!f, u.style[Be] = "0px 0px", h && (Bn(h, d, "xOrigin", g, Q), Bn(h, d, "yOrigin", v, j), Bn(h, d, "xOffset", p, d.xOffset), Bn(h, d, "yOffset", b, d.yOffset)), u.setAttribute("data-svg-origin", Q + " " + j);
}, qi = function(u, c) {
  var f = u._gsap || new Y1(u);
  if ("x" in f && !c && !f.uncache)
    return f;
  var r = u.style, s = f.scaleX < 0, h = "px", d = "deg", y = getComputedStyle(u), g = Pe(u, Be) || "0", v, p, b, D, U, T, C, w, G, L, Q, j, J, B, H, X, F, et, at, ct, dt, rt, Z, k, I, St, vt, ce, re, Tl, O, V;
  return v = p = b = T = C = w = G = L = Q = 0, D = U = 1, f.svg = !!(u.getCTM && k1(u)), y.translate && ((y.translate !== "none" || y.scale !== "none" || y.rotate !== "none") && (r[Qt] = (y.translate !== "none" ? "translate3d(" + (y.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (y.rotate !== "none" ? "rotate(" + y.rotate + ") " : "") + (y.scale !== "none" ? "scale(" + y.scale.split(" ").join(",") + ") " : "") + (y[Qt] !== "none" ? y[Qt] : "")), r.scale = r.rotate = r.translate = "none"), B = a0(u, f.svg), f.svg && (f.uncache ? (I = u.getBBox(), g = f.xOrigin - I.x + "px " + (f.yOrigin - I.y) + "px", k = "") : k = !c && u.getAttribute("data-svg-origin"), Xo(u, k || g, !!k || f.originIsAbsolute, f.smooth !== !1, B)), j = f.xOrigin || 0, J = f.yOrigin || 0, B !== Yi && (et = B[0], at = B[1], ct = B[2], dt = B[3], v = rt = B[4], p = Z = B[5], B.length === 6 ? (D = Math.sqrt(et * et + at * at), U = Math.sqrt(dt * dt + ct * ct), T = et || at ? mu(at, et) * ya : 0, G = ct || dt ? mu(ct, dt) * ya + T : 0, G && (U *= Math.abs(Math.cos(G * Su))), f.svg && (v -= j - (j * et + J * ct), p -= J - (j * at + J * dt))) : (V = B[6], Tl = B[7], vt = B[8], ce = B[9], re = B[10], O = B[11], v = B[12], p = B[13], b = B[14], H = mu(V, re), C = H * ya, H && (X = Math.cos(-H), F = Math.sin(-H), k = rt * X + vt * F, I = Z * X + ce * F, St = V * X + re * F, vt = rt * -F + vt * X, ce = Z * -F + ce * X, re = V * -F + re * X, O = Tl * -F + O * X, rt = k, Z = I, V = St), H = mu(-ct, re), w = H * ya, H && (X = Math.cos(-H), F = Math.sin(-H), k = et * X - vt * F, I = at * X - ce * F, St = ct * X - re * F, O = dt * F + O * X, et = k, at = I, ct = St), H = mu(at, et), T = H * ya, H && (X = Math.cos(H), F = Math.sin(H), k = et * X + at * F, I = rt * X + Z * F, at = at * X - et * F, Z = Z * X - rt * F, et = k, rt = I), C && Math.abs(C) + Math.abs(T) > 359.9 && (C = T = 0, w = 180 - w), D = kt(Math.sqrt(et * et + at * at + ct * ct)), U = kt(Math.sqrt(Z * Z + V * V)), H = mu(rt, Z), G = Math.abs(H) > 2e-4 ? H * ya : 0, Q = O ? 1 / (O < 0 ? -O : O) : 0), f.svg && (k = u.getAttribute("transform"), f.forceCSS = u.setAttribute("transform", "") || !$1(Pe(u, Qt)), k && u.setAttribute("transform", k))), Math.abs(G) > 90 && Math.abs(G) < 270 && (s ? (D *= -1, G += T <= 0 ? 180 : -180, T += T <= 0 ? 180 : -180) : (U *= -1, G += G <= 0 ? 180 : -180)), c = c || f.uncache, f.x = v - ((f.xPercent = v && (!c && f.xPercent || (Math.round(u.offsetWidth / 2) === Math.round(-v) ? -50 : 0))) ? u.offsetWidth * f.xPercent / 100 : 0) + h, f.y = p - ((f.yPercent = p && (!c && f.yPercent || (Math.round(u.offsetHeight / 2) === Math.round(-p) ? -50 : 0))) ? u.offsetHeight * f.yPercent / 100 : 0) + h, f.z = b + h, f.scaleX = kt(D), f.scaleY = kt(U), f.rotation = kt(T) + d, f.rotationX = kt(C) + d, f.rotationY = kt(w) + d, f.skewX = G + d, f.skewY = L + d, f.transformPerspective = Q + h, (f.zOrigin = parseFloat(g.split(" ")[2]) || !c && f.zOrigin || 0) && (r[Be] = Mc(g)), f.xOffset = f.yOffset = 0, f.force3D = tl.force3D, f.renderTransform = f.svg ? zp : J1 ? I1 : Op, f.uncache = 0, f;
}, Mc = function(u) {
  return (u = u.split(" "))[0] + " " + u[1];
}, Ao = function(u, c, f) {
  var r = Se(c);
  return kt(parseFloat(c) + parseFloat(Vn(u, "x", f + "px", r))) + r;
}, Op = function(u, c) {
  c.z = "0px", c.rotationY = c.rotationX = "0deg", c.force3D = 0, I1(u, c);
}, da = "0deg", bi = "0px", _a = ") ", I1 = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.z, g = f.rotation, v = f.rotationY, p = f.rotationX, b = f.skewX, D = f.skewY, U = f.scaleX, T = f.scaleY, C = f.transformPerspective, w = f.force3D, G = f.target, L = f.zOrigin, Q = "", j = w === "auto" && u && u !== 1 || w === !0;
  if (L && (p !== da || v !== da)) {
    var J = parseFloat(v) * Su, B = Math.sin(J), H = Math.cos(J), X;
    J = parseFloat(p) * Su, X = Math.cos(J), h = Ao(G, h, B * X * -L), d = Ao(G, d, -Math.sin(J) * -L), y = Ao(G, y, H * X * -L + L);
  }
  C !== bi && (Q += "perspective(" + C + _a), (r || s) && (Q += "translate(" + r + "%, " + s + "%) "), (j || h !== bi || d !== bi || y !== bi) && (Q += y !== bi || j ? "translate3d(" + h + ", " + d + ", " + y + ") " : "translate(" + h + ", " + d + _a), g !== da && (Q += "rotate(" + g + _a), v !== da && (Q += "rotateY(" + v + _a), p !== da && (Q += "rotateX(" + p + _a), (b !== da || D !== da) && (Q += "skew(" + b + ", " + D + _a), (U !== 1 || T !== 1) && (Q += "scale(" + U + ", " + T + _a), G.style[Qt] = Q || "translate(0, 0)";
}, zp = function(u, c) {
  var f = c || this, r = f.xPercent, s = f.yPercent, h = f.x, d = f.y, y = f.rotation, g = f.skewX, v = f.skewY, p = f.scaleX, b = f.scaleY, D = f.target, U = f.xOrigin, T = f.yOrigin, C = f.xOffset, w = f.yOffset, G = f.forceCSS, L = parseFloat(h), Q = parseFloat(d), j, J, B, H, X;
  y = parseFloat(y), g = parseFloat(g), v = parseFloat(v), v && (v = parseFloat(v), g += v, y += v), y || g ? (y *= Su, g *= Su, j = Math.cos(y) * p, J = Math.sin(y) * p, B = Math.sin(y - g) * -b, H = Math.cos(y - g) * b, g && (v *= Su, X = Math.tan(g - v), X = Math.sqrt(1 + X * X), B *= X, H *= X, v && (X = Math.tan(v), X = Math.sqrt(1 + X * X), j *= X, J *= X)), j = kt(j), J = kt(J), B = kt(B), H = kt(H)) : (j = p, H = b, J = B = 0), (L && !~(h + "").indexOf("px") || Q && !~(d + "").indexOf("px")) && (L = Vn(D, "x", h, "px"), Q = Vn(D, "y", d, "px")), (U || T || C || w) && (L = kt(L + U - (U * j + T * B) + C), Q = kt(Q + T - (U * J + T * H) + w)), (r || s) && (X = D.getBBox(), L = kt(L + r / 100 * X.width), Q = kt(Q + s / 100 * X.height)), X = "matrix(" + j + "," + J + "," + B + "," + H + "," + L + "," + Q + ")", D.setAttribute("transform", X), G && (D.style[Qt] = X);
}, Ap = function(u, c, f, r, s) {
  var h = 360, d = fe(s), y = parseFloat(s) * (d && ~s.indexOf("rad") ? ya : 1), g = y - r, v = r + g + "deg", p, b;
  return d && (p = s.split("_")[1], p === "short" && (g %= h, g !== g % (h / 2) && (g += g < 0 ? h : -h)), p === "cw" && g < 0 ? g = (g + h * km) % h - ~~(g / h) * h : p === "ccw" && g > 0 && (g = (g - h * km) % h - ~~(g / h) * h)), u._pt = b = new qe(u._pt, c, f, r, g, cp), b.e = v, b.u = "deg", u._props.push(f), b;
}, l1 = function(u, c) {
  for (var f in c)
    u[f] = c[f];
  return u;
}, Mp = function(u, c, f) {
  var r = l1({}, f._gsap), s = "perspective,force3D,transformOrigin,svgOrigin", h = f.style, d, y, g, v, p, b, D, U;
  r.svg ? (g = f.getAttribute("transform"), f.setAttribute("transform", ""), h[Qt] = c, d = qi(f, 1), jn(f, Qt), f.setAttribute("transform", g)) : (g = getComputedStyle(f)[Qt], h[Qt] = c, d = qi(f, 1), h[Qt] = g);
  for (y in an)
    g = r[y], v = d[y], g !== v && s.indexOf(y) < 0 && (D = Se(g), U = Se(v), p = D !== U ? Vn(f, y, g, U) : parseFloat(g), b = parseFloat(v), u._pt = new qe(u._pt, d, y, p, b - p, Yo), u._pt.u = U || 0, u._props.push(y));
  l1(d, r);
};
Ye("padding,margin,Width,Radius", function(_, u) {
  var c = "Top", f = "Right", r = "Bottom", s = "Left", h = (u < 3 ? [c, f, r, s] : [c + s, c + f, r + f, r + s]).map(function(d) {
    return u < 2 ? _ + d : "border" + d + _;
  });
  Ac[u > 1 ? "border" + _ : _] = function(d, y, g, v, p) {
    var b, D;
    if (arguments.length < 4)
      return b = h.map(function(U) {
        return ln(d, U, g);
      }), D = b.join(" "), D.split(b[0]).length === 5 ? b[0] : D;
    b = (v + "").split(" "), D = {}, h.forEach(function(U, T) {
      return D[U] = b[T] = b[T] || b[(T - 1) / 2 | 0];
    }), d.init(y, D, p);
  };
});
var P1 = {
  name: "css",
  register: Bo,
  targetTest: function(u) {
    return u.style && u.nodeType;
  },
  init: function(u, c, f, r, s) {
    var h = this._props, d = u.style, y = f.vars.startAt, g, v, p, b, D, U, T, C, w, G, L, Q, j, J, B, H, X;
    e0 || Bo(), this.styles = this.styles || K1(u), H = this.styles.props, this.tween = f;
    for (T in c)
      if (T !== "autoRound" && (v = c[T], !(We[T] && q1(T, c, f, r, u, s)))) {
        if (D = typeof v, U = Ac[T], D === "function" && (v = v.call(f, r, u, s), D = typeof v), D === "string" && ~v.indexOf("random(") && (v = Ci(v)), U)
          U(this, u, T, v, f) && (B = 1);
        else if (T.substr(0, 2) === "--")
          g = (getComputedStyle(u).getPropertyValue(T) + "").trim(), v += "", wn.lastIndex = 0, wn.test(g) || (C = Se(g), w = Se(v), w ? C !== w && (g = Vn(u, T, g, w) + w) : C && (v += C)), this.add(d, "setProperty", g, v, r, s, 0, 0, T), h.push(T), H.push(T, 0, d[T]);
        else if (D !== "undefined") {
          if (y && T in y ? (g = typeof y[T] == "function" ? y[T].call(f, r, u, s) : y[T], fe(g) && ~g.indexOf("random(") && (g = Ci(g)), Se(g + "") || g === "auto" || (g += tl.units[T] || Se(ln(u, T)) || ""), (g + "").charAt(1) === "=" && (g = ln(u, T))) : g = ln(u, T), b = parseFloat(g), G = D === "string" && v.charAt(1) === "=" && v.substr(0, 2), G && (v = v.substr(2)), p = parseFloat(v), T in Bl && (T === "autoAlpha" && (b === 1 && ln(u, "visibility") === "hidden" && p && (b = 0), H.push("visibility", 0, d.visibility), Bn(this, d, "visibility", b ? "inherit" : "hidden", p ? "inherit" : "hidden", !p)), T !== "scale" && T !== "transform" && (T = Bl[T], ~T.indexOf(",") && (T = T.split(",")[0]))), L = T in an, L) {
            if (this.styles.save(T), X = v, D === "string" && v.substring(0, 6) === "var(--") {
              if (v = Pe(u, v.substring(4, v.indexOf(")"))), v.substring(0, 5) === "calc(") {
                var F = u.style.perspective;
                u.style.perspective = v, v = Pe(u, "perspective"), F ? u.style.perspective = F : jn(u, "perspective");
              }
              p = parseFloat(v);
            }
            if (Q || (j = u._gsap, j.renderTransform && !c.parseTransform || qi(u, c.parseTransform), J = c.smoothOrigin !== !1 && j.smooth, Q = this._pt = new qe(this._pt, d, Qt, 0, 1, j.renderTransform, j, 0, -1), Q.dep = 1), T === "scale")
              this._pt = new qe(this._pt, j, "scaleY", j.scaleY, (G ? gu(j.scaleY, G + p) : p) - j.scaleY || 0, Yo), this._pt.u = 0, h.push("scaleY", T), T += "X";
            else if (T === "transformOrigin") {
              H.push(Be, 0, d[Be]), v = bp(v), j.svg ? Xo(u, v, 0, J, 0, this) : (w = parseFloat(v.split(" ")[2]) || 0, w !== j.zOrigin && Bn(this, j, "zOrigin", j.zOrigin, w), Bn(this, d, T, Mc(g), Mc(v)));
              continue;
            } else if (T === "svgOrigin") {
              Xo(u, v, 1, J, 0, this);
              continue;
            } else if (T in W1) {
              Ap(this, j, T, b, G ? gu(b, G + v) : v);
              continue;
            } else if (T === "smoothOrigin") {
              Bn(this, j, "smooth", j.smooth, v);
              continue;
            } else if (T === "force3D") {
              j[T] = v;
              continue;
            } else if (T === "transform") {
              Mp(this, v, u);
              continue;
            }
          } else T in d || (T = zu(T) || T);
          if (L || (p || p === 0) && (b || b === 0) && !fp.test(v) && T in d)
            C = (g + "").substr((b + "").length), p || (p = 0), w = Se(v) || (T in tl.units ? tl.units[T] : C), C !== w && (b = Vn(u, T, g, w)), this._pt = new qe(this._pt, L ? j : d, T, b, (G ? gu(b, G + p) : p) - b, !L && (w === "px" || T === "zIndex") && c.autoRound !== !1 ? op : Yo), this._pt.u = w || 0, L && X !== v ? (this._pt.b = g, this._pt.e = X, this._pt.r = sp) : C !== w && w !== "%" && (this._pt.b = g, this._pt.r = rp);
          else if (T in d)
            Tp.call(this, u, T, g, G ? G + v : v);
          else if (T in u)
            this.add(u, T, g || u[T], G ? G + v : v, r, s);
          else if (T !== "parseTransform") {
            Zo(T, v);
            continue;
          }
          L || (T in d ? H.push(T, 0, d[T]) : typeof u[T] == "function" ? H.push(T, 2, u[T]()) : H.push(T, 1, g || u[T])), h.push(T);
        }
      }
    B && j1(this);
  },
  render: function(u, c) {
    if (c.tween._time || !l0())
      for (var f = c._pt; f; )
        f.r(u, f.d), f = f._next;
    else
      c.styles.revert();
  },
  get: ln,
  aliases: Bl,
  getSetter: function(u, c, f) {
    var r = Bl[c];
    return r && r.indexOf(",") < 0 && (c = r), c in an && c !== Be && (u._gsap.x || ln(u, "x")) ? f && Fm === f ? c === "scale" ? mp : _p : (Fm = f || {}) && (c === "scale" ? vp : yp) : u.style && !Vo(u.style[c]) ? hp : ~c.indexOf("-") ? dp : Po(u, c);
  },
  core: {
    _removeProperty: jn,
    _getMatrix: a0
  }
};
Xe.utils.checkPrefix = zu;
Xe.core.getStyleSaver = K1;
(function(_, u, c, f) {
  var r = Ye(_ + "," + u + "," + c, function(s) {
    an[s] = 1;
  });
  Ye(u, function(s) {
    tl.units[s] = "deg", W1[s] = 1;
  }), Bl[r[13]] = _ + "," + u, Ye(f, function(s) {
    var h = s.split(":");
    Bl[h[1]] = r[h[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
Ye("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(_) {
  tl.units[_] = "px";
});
Xe.registerPlugin(P1);
var le = Xe.registerPlugin(P1) || Xe;
le.core.Tween;
function Dp({
  color: _,
  fillColor: u = "#FCFF20",
  frontColor: c = "#FFFFFF",
  backColor: f = "#FFFFFF",
  strokeColor: r = "#000000",
  width: s = "365.270812px",
  height: h = "750px",
  ...d
}) {
  const y = _ ?? u;
  return /* @__PURE__ */ Yt.jsx("svg", { width: s, height: h, viewBox: "0 0 365.270812 750", ...d, children: /* @__PURE__ */ Yt.jsx("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ Yt.jsxs("g", { id: "bolt", children: [
    /* @__PURE__ */ Yt.jsx(
      "polygon",
      {
        id: "black",
        fill: f,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ Yt.jsx(
      "polygon",
      {
        id: "blue",
        fill: c,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ Yt.jsx(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: r,
        strokeWidth: "10",
        fill: y,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const tv = Ae.forwardRef(
  function({
    char: u,
    charIndex: c = 0,
    wordIndex: f = 0,
    totalIndex: r = 0,
    color: s = "#FFFFFF",
    fontFamily: h,
    className: d,
    style: y,
    ...g
  }, v) {
    const p = u === " " || u === " ";
    return /* @__PURE__ */ Yt.jsx(
      "span",
      {
        ref: v,
        "data-movieclip": "ident-char",
        "data-ident-char": c,
        "data-ident-word": f,
        "data-char-index": r,
        "data-char": u,
        className: `ident-char ${d ?? ""}`.trim(),
        style: {
          display: "inline-block",
          position: "relative",
          color: s,
          fontFamily: h ?? "'Press Start 2P', 'Silkscreen', 'Pixelify Sans', 'Courier New', monospace",
          lineHeight: 1,
          willChange: "transform, opacity",
          imageRendering: "pixelated",
          WebkitFontSmoothing: "none",
          MozOsxFontSmoothing: "grayscale",
          userSelect: "none",
          ...y
        },
        ...g,
        children: p ? " " : u
      }
    );
  }
);
tv.displayName = "IdentChar";
function xp({
  className: _,
  style: u,
  preserveAspectRatio: c = "xMidYMid slice",
  ...f
}) {
  const r = Ae.useId();
  return /* @__PURE__ */ Yt.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      "data-movieclip": "ident-sky",
      viewBox: "0 0 1200 630",
      preserveAspectRatio: c,
      className: `ident-sky ${_ ?? ""}`.trim(),
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        ...u
      },
      ...f,
      children: [
        /* @__PURE__ */ Yt.jsx("title", { children: "sky" }),
        /* @__PURE__ */ Yt.jsx("defs", { children: /* @__PURE__ */ Yt.jsxs(
          "radialGradient",
          {
            id: r,
            cx: "50%",
            cy: "50%",
            fx: "50%",
            fy: "50%",
            r: "109.24886%",
            gradientTransform: "translate(0.5, 0.5), scale(0.525, 1), rotate(91.6928), translate(-0.5, -0.5)",
            children: [
              /* @__PURE__ */ Yt.jsx("stop", { stopColor: "#DAEFF3", offset: "0%" }),
              /* @__PURE__ */ Yt.jsx("stop", { stopColor: "#6EC1D4", offset: "100%" })
            ]
          }
        ) }),
        /* @__PURE__ */ Yt.jsx("g", { id: "Page-1", stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ Yt.jsx("rect", { id: "sky", fill: `url(#${r})`, x: "0", y: "0", width: "1200", height: "630" }) })
      ]
    }
  );
}
function ma() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Np = "'Press Start 2P', 'Silkscreen', 'Pixelify Sans', 'Courier New', monospace", va = {
  transformOrigin: "50% 62%",
  entrance: {
    from: { scaleX: 0.72, scaleY: 1.28, rotation: -12, y: -22 },
    squash: { scaleX: 1.24, scaleY: 0.78, rotation: 7, y: 8, duration: 0.09, ease: "power2.in" },
    rebound: {
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      y: 0,
      duration: 0.92,
      ease: "elastic.out(1.35, 0.28)"
    }
  },
  idle: {
    repeatDelay: 2.8,
    squash: { scaleX: 1.14, scaleY: 0.86, rotation: -4, y: 4, duration: 0.07, ease: "power2.out" },
    rebound: {
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      y: 0,
      duration: 0.78,
      ease: "elastic.out(1.3, 0.3)"
    }
  },
  hover: {
    squash: { scaleX: 1.12, scaleY: 0.88, rotation: 5, y: 2, duration: 0.06, ease: "power2.out" },
    rebound: {
      scaleX: 1.05,
      scaleY: 1.05,
      rotation: -3,
      y: -4,
      duration: 0.62,
      ease: "elastic.out(1.35, 0.34)"
    }
  },
  press: {
    scaleX: 1.18,
    scaleY: 0.8,
    rotation: -6,
    y: 6,
    duration: 0.065,
    ease: "power2.out"
  },
  boing: {
    squash: { scaleX: 1.22, scaleY: 0.76, rotation: 9, y: 8, duration: 0.06, ease: "power2.out" },
    rebound: {
      scaleX: 1.05,
      scaleY: 1.05,
      rotation: 0,
      y: -2,
      duration: 0.85,
      ease: "elastic.out(1.45, 0.26)"
    }
  },
  rest: {
    scaleX: 1,
    scaleY: 1,
    rotation: 0,
    y: 0,
    duration: 0.45,
    ease: "elastic.out(1.05, 0.45)"
  }
}, Cp = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
};
function n1(_, u, c, f = "#FFFFFF") {
  return _.map((r, s) => {
    const h = u + s;
    return /* @__PURE__ */ Yt.jsx(
      "span",
      {
        "data-ident-word": h,
        style: {
          display: "inline-flex",
          whiteSpace: "nowrap"
        },
        children: Array.from(r).map((d, y) => {
          const g = c.current++;
          return /* @__PURE__ */ Yt.jsx(
            tv,
            {
              char: d,
              charIndex: y,
              wordIndex: h,
              totalIndex: g,
              color: f
            },
            `${h}-${y}`
          );
        })
      },
      `${r}-${h}`
    );
  });
}
function Rp({
  width: _ = "100%",
  height: u = "100%",
  headline: c = "Modern Flash",
  autoPlay: f = !0,
  loop: r = !0,
  speed: s = 1,
  background: h = "sky",
  onComplete: d,
  className: y,
  style: g
}) {
  const v = Ae.useRef(null), p = Ae.useRef(null), b = Ae.useRef(null), D = Ae.useRef(!1), { leadingWords: U, trailingWords: T } = Ae.useMemo(() => {
    const H = c.trim().split(/\s+/).filter(Boolean);
    if (H.length <= 1)
      return { leadingWords: [], trailingWords: H };
    const X = Math.floor(H.length / 2);
    return {
      leadingWords: H.slice(0, X),
      trailingWords: H.slice(X)
    };
  }, [c]), C = Ae.useCallback(() => {
    b.current && (b.current.kill(), b.current = null);
  }, []), w = Ae.useCallback(() => {
    const H = p.current;
    if (!H || !r || ma()) return;
    C();
    const { idle: X, transformOrigin: F } = va, et = le.timeline({
      repeat: -1,
      repeatDelay: X.repeatDelay,
      delay: X.repeatDelay
    });
    et.timeScale(s), et.to(H, { ...X.squash, transformOrigin: F }).to(H, { ...X.rebound, transformOrigin: F }), b.current = et;
  }, [r, s, C]);
  Ae.useEffect(() => {
    var et;
    const H = p.current;
    if (!H) return;
    const X = (et = v.current) == null ? void 0 : et.querySelectorAll(
      '[data-movieclip="ident-char"]'
    ), F = le.context(() => {
      if (ma() || !f) {
        le.set(H, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          y: 0,
          transformOrigin: va.transformOrigin
        }), X && X.length > 0 && le.set(X, {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0
        }), d == null || d(), r && !ma() && w();
        return;
      }
      const { entrance: at, transformOrigin: ct } = va;
      le.set(H, { ...at.from, transformOrigin: ct }), X && X.length > 0 && le.set(X, {
        opacity: 0,
        scale: 0.3,
        y: (rt) => rt % 2 === 0 ? -14 : 14,
        rotation: (rt) => rt % 2 === 0 ? -8 : 8
      });
      const dt = le.timeline({
        onComplete: () => {
          d == null || d(), r && !D.current && w();
        }
      });
      dt.timeScale(s), dt.to(H, { ...at.squash, transformOrigin: ct }).to(H, {
        ...at.rebound,
        transformOrigin: ct
      }), X && X.length > 0 && dt.to(
        X,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0,
          duration: 0.44,
          stagger: 0.035,
          ease: "back.out(2.2)"
        },
        0.16
      );
    }, v);
    return () => {
      C(), F.revert();
    };
  }, [f, r, s, d, w, C]);
  const G = Ae.useCallback(() => {
    var ct;
    D.current = !0;
    const H = p.current;
    if (!H || ma()) return;
    C(), le.killTweensOf(H);
    const { hover: X, transformOrigin: F } = va, et = le.timeline();
    et.timeScale(s), et.to(H, { ...X.squash, transformOrigin: F }).to(H, { ...X.rebound, transformOrigin: F });
    const at = (ct = v.current) == null ? void 0 : ct.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    at && at.length > 0 && le.to(at, {
      scale: 1.08,
      duration: 0.16,
      stagger: 0.015,
      yoyo: !0,
      repeat: 1,
      ease: "power1.out"
    });
  }, [s, C]), L = Ae.useCallback(() => {
    var at;
    const H = p.current;
    if (!H || ma()) return;
    C(), le.killTweensOf(H);
    const { press: X, transformOrigin: F } = va;
    le.to(H, { ...X, transformOrigin: F });
    const et = (at = v.current) == null ? void 0 : at.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    et && et.length > 0 && le.to(et, { y: 2, scale: 0.95, duration: 0.06 });
  }, [C]), Q = Ae.useCallback(() => {
    var rt;
    const H = p.current;
    if (!H || ma()) return;
    C(), le.killTweensOf(H);
    const { boing: X, rest: F, transformOrigin: et } = va, at = D.current ? X.rebound : { ...X.rebound, scaleX: F.scaleX, scaleY: F.scaleY, y: F.y }, ct = le.timeline({
      onComplete: () => {
        !D.current && r && w();
      }
    });
    ct.timeScale(s), ct.to(H, { ...X.squash, transformOrigin: et }).to(H, { ...at, transformOrigin: et });
    const dt = (rt = v.current) == null ? void 0 : rt.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    dt && dt.length > 0 && ct.to(
      dt,
      {
        y: -10,
        duration: 0.1,
        stagger: {
          each: 0.02,
          from: "center"
        },
        yoyo: !0,
        repeat: 1,
        ease: "power2.out"
      },
      0.04
    );
  }, [r, s, w, C]), j = Ae.useCallback(() => {
    var at;
    D.current = !1;
    const H = p.current;
    if (!H || ma()) return;
    le.killTweensOf(H);
    const { rest: X, transformOrigin: F } = va;
    le.to(H, {
      ...X,
      transformOrigin: F,
      onComplete: () => {
        r && !D.current && w();
      }
    });
    const et = (at = v.current) == null ? void 0 : at.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    et && et.length > 0 && le.to(et, {
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.22,
      ease: "power2.out"
    });
  }, [r, w]), J = U.length > 0, B = { current: 0 };
  return /* @__PURE__ */ Yt.jsxs(
    "section",
    {
      ref: v,
      "aria-label": "Modern Flash Ident",
      "data-movieclip": "ident",
      "data-ident-layout": "square",
      className: `flash-ident ${y ?? ""}`.trim(),
      style: {
        position: "relative",
        width: _,
        height: u,
        minHeight: "220px",
        containerType: "size",
        overflow: "hidden",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 4cqmin, 40px)",
        boxSizing: "border-box",
        userSelect: "none",
        fontFamily: Np,
        ...g
      },
      children: [
        h === "sky" ? /* @__PURE__ */ Yt.jsx(xp, {}) : h && h !== "none" ? h : null,
        /* @__PURE__ */ Yt.jsx("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&display=swap');
        .flash-ident [data-movieclip="ident-char"] {
          image-rendering: pixelated;
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
        }
      ` }),
        /* @__PURE__ */ Yt.jsx("h1", { style: Cp, children: c }),
        /* @__PURE__ */ Yt.jsxs(
          "div",
          {
            "data-ident-lockup": "square",
            style: {
              position: "relative",
              width: "min(92cqw, 92cqh)",
              height: "min(92cqw, 92cqh)",
              aspectRatio: "1 / 1",
              containerType: "size",
              display: "grid",
              placeItems: "center"
            },
            children: [
              /* @__PURE__ */ Yt.jsx(
                "button",
                {
                  ref: p,
                  type: "button",
                  "aria-label": "Sproing lightning bolt",
                  "data-ident-bolt": "true",
                  onPointerEnter: G,
                  onPointerDown: L,
                  onPointerLeave: j,
                  onClick: Q,
                  style: {
                    gridArea: "1 / 1",
                    alignSelf: "center",
                    justifySelf: "center",
                    appearance: "none",
                    background: "transparent",
                    border: 0,
                    padding: 0,
                    margin: 0,
                    minWidth: "44px",
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    willChange: "transform",
                    zIndex: 1
                  },
                  children: /* @__PURE__ */ Yt.jsx(
                    Dp,
                    {
                      color: "#FCFF20",
                      frontColor: "#FFFFFF",
                      backColor: "#1E293B",
                      strokeColor: "#000000",
                      "aria-hidden": "true",
                      style: {
                        display: "block",
                        height: "clamp(140px, 84cqw, 720px)",
                        width: "auto",
                        pointerEvents: "none",
                        filter: "drop-shadow(0 0 24px rgba(252, 255, 32, 0.22))"
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ Yt.jsxs(
                "div",
                {
                  "aria-hidden": "true",
                  "data-ident-wordmark": "true",
                  style: {
                    gridArea: "1 / 1",
                    alignSelf: "center",
                    justifySelf: "center",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "clamp(4px, 1.6cqw, 12px)",
                    transform: "translateY(calc(clamp(140px, 84cqw, 720px) * 0.155))",
                    pointerEvents: "none",
                    zIndex: 2
                  },
                  children: [
                    J ? /* @__PURE__ */ Yt.jsx(
                      "div",
                      {
                        "data-ident-tier": "leading",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.18em",
                          fontSize: "clamp(23px, 10cqw, 76px)",
                          fontWeight: 700,
                          lineHeight: 1,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: "#FFFFFF",
                          textShadow: "-3px -3px 0px rgba(0, 0, 0, 0.95), 3px 3px 0px rgba(0, 0, 0, 0.95), 0 0 20px rgba(255, 255, 255, 0.25)",
                          pointerEvents: "none"
                        },
                        children: n1(U, 0, B, "#FFFFFF")
                      }
                    ) : null,
                    /* @__PURE__ */ Yt.jsx(
                      "div",
                      {
                        "data-ident-tier": "trailing",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.18em",
                          fontSize: "clamp(26px, 11.5cqw, 88px)",
                          fontWeight: 700,
                          lineHeight: 1,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: "#FFFFFF",
                          textShadow: "-3px -3px 0px rgba(0, 0, 0, 0.95), 3px 3px 0px rgba(0, 0, 0, 0.95), 0 0 20px rgba(255, 255, 255, 0.25)",
                          pointerEvents: "none",
                          zIndex: 3
                        },
                        children: n1(T, U.length, B, "#FFFFFF")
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
}
const wo = {
  id: "ident",
  name: "Modern Flash Ident",
  version: "1.0.0",
  description: "Vector brand ident with GSAP sproing physics, split-flap typography, and audio cues.",
  author: "Goldlabel°",
  stage: {
    width: "100%",
    height: "100%",
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    headline: "Modern Flash",
    tagline: "Vector motion for the modern web.",
    ctaLabel: "Explore Modern Flash",
    href: "https://modern-flash.pro",
    target: "_blank",
    showDomainBadge: !0,
    autoPlay: !0,
    loop: !0,
    speed: 1,
    soundEnabled: !0,
    background: "sky"
  }
};
function Up(_) {
  const u = _.container, c = i2.createRoot(u);
  let f = {
    ...wo.defaultProps,
    ..._.props,
    onComplete: () => {
      var s;
      (s = _.onComplete) == null || s.call(_), _.dispatchEvent("flash:complete", { id: wo.id });
    }
  };
  const r = (s) => {
    c.render(Pg.createElement(Rp, s));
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
        console.warn("[IdentMovie] Error during root unmount:", s);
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
const Hp = {
  manifest: wo,
  mount: Up
};
var a1;
typeof window < "u" && ((a1 = window.FlashPlayer) == null || a1.registerMovie(Hp));
export {
  Hp as default,
  Hp as definition,
  wo as manifest,
  Up as mount
};

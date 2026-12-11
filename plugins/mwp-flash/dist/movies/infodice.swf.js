var X8 = Object.defineProperty;
var Z8 = (r, a, l) => a in r ? X8(r, a, { enumerable: !0, configurable: !0, writable: !0, value: l }) : r[a] = l;
var Zn = (r, a, l) => Z8(r, typeof a != "symbol" ? a + "" : a, l);
function vf(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var L1 = { exports: {} }, _e = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lm;
function Q8() {
  if (lm) return _e;
  lm = 1;
  var r = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), u = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), m = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), g = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function T(z) {
    return z === null || typeof z != "object" ? null : (z = C && z[C] || z["@@iterator"], typeof z == "function" ? z : null);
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
  }, E = Object.assign, L = {};
  function U(z, J, de) {
    this.props = z, this.context = J, this.refs = L, this.updater = de || S;
  }
  U.prototype.isReactComponent = {}, U.prototype.setState = function(z, J) {
    if (typeof z != "object" && typeof z != "function" && z != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, z, J, "setState");
  }, U.prototype.forceUpdate = function(z) {
    this.updater.enqueueForceUpdate(this, z, "forceUpdate");
  };
  function F() {
  }
  F.prototype = U.prototype;
  function V(z, J, de) {
    this.props = z, this.context = J, this.refs = L, this.updater = de || S;
  }
  var B = V.prototype = new F();
  B.constructor = V, E(B, U.prototype), B.isPureReactComponent = !0;
  var Q = Array.isArray;
  function k() {
  }
  var j = { H: null, A: null, T: null, S: null }, q = Object.prototype.hasOwnProperty;
  function K(z, J, de) {
    var ce = de.ref;
    return {
      $$typeof: r,
      type: z,
      key: J,
      ref: ce !== void 0 ? ce : null,
      props: de
    };
  }
  function ne(z, J) {
    return K(z.type, J, z.props);
  }
  function te(z) {
    return typeof z == "object" && z !== null && z.$$typeof === r;
  }
  function I(z) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + z.replace(/[=:]/g, function(de) {
      return J[de];
    });
  }
  var le = /\/+/g;
  function ae(z, J) {
    return typeof z == "object" && z !== null && z.key != null ? I("" + z.key) : J.toString(36);
  }
  function Y(z) {
    switch (z.status) {
      case "fulfilled":
        return z.value;
      case "rejected":
        throw z.reason;
      default:
        switch (typeof z.status == "string" ? z.then(k, k) : (z.status = "pending", z.then(
          function(J) {
            z.status === "pending" && (z.status = "fulfilled", z.value = J);
          },
          function(J) {
            z.status === "pending" && (z.status = "rejected", z.reason = J);
          }
        )), z.status) {
          case "fulfilled":
            return z.value;
          case "rejected":
            throw z.reason;
        }
    }
    throw z;
  }
  function W(z, J, de, ce, Se) {
    var Ee = typeof z;
    (Ee === "undefined" || Ee === "boolean") && (z = null);
    var Re = !1;
    if (z === null) Re = !0;
    else
      switch (Ee) {
        case "bigint":
        case "string":
        case "number":
          Re = !0;
          break;
        case "object":
          switch (z.$$typeof) {
            case r:
            case a:
              Re = !0;
              break;
            case g:
              return Re = z._init, W(
                Re(z._payload),
                J,
                de,
                ce,
                Se
              );
          }
      }
    if (Re)
      return Se = Se(z), Re = ce === "" ? "." + ae(z, 0) : ce, Q(Se) ? (de = "", Re != null && (de = Re.replace(le, "$&/") + "/"), W(Se, J, de, "", function(Dn) {
        return Dn;
      })) : Se != null && (te(Se) && (Se = ne(
        Se,
        de + (Se.key == null || z && z.key === Se.key ? "" : ("" + Se.key).replace(
          le,
          "$&/"
        ) + "/") + Re
      )), J.push(Se)), 1;
    Re = 0;
    var fe = ce === "" ? "." : ce + ":";
    if (Q(z))
      for (var pe = 0; pe < z.length; pe++)
        ce = z[pe], Ee = fe + ae(ce, pe), Re += W(
          ce,
          J,
          de,
          Ee,
          Se
        );
    else if (pe = T(z), typeof pe == "function")
      for (z = pe.call(z), pe = 0; !(ce = z.next()).done; )
        ce = ce.value, Ee = fe + ae(ce, pe++), Re += W(
          ce,
          J,
          de,
          Ee,
          Se
        );
    else if (Ee === "object") {
      if (typeof z.then == "function")
        return W(
          Y(z),
          J,
          de,
          ce,
          Se
        );
      throw J = String(z), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(z).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Re;
  }
  function ie(z, J, de) {
    if (z == null) return z;
    var ce = [], Se = 0;
    return W(z, ce, "", "", function(Ee) {
      return J.call(de, Ee, Se++);
    }), ce;
  }
  function ue(z) {
    if (z._status === -1) {
      var J = z._result, de = J();
      de.then(
        function(ce) {
          (z._status === 0 || z._status === -1) && (z._status = 1, z._result = ce, de.status === void 0 && (de.status = "fulfilled", de.value = ce));
        },
        function(ce) {
          (z._status === 0 || z._status === -1) && (z._status = 2, z._result = ce, de.status === void 0 && (de.status = "rejected", de.reason = ce));
        }
      ), z._status === -1 && (z._status = 0, z._result = de);
    }
    if (z._status === 1) return z._result.default;
    throw z._result;
  }
  var ve = typeof reportError == "function" ? reportError : function(z) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof z == "object" && z !== null && typeof z.message == "string" ? String(z.message) : String(z),
        error: z
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", z);
      return;
    }
    console.error(z);
  };
  function We(z) {
    var J = j.T, de = {};
    de.types = J !== null ? J.types : null, j.T = de;
    try {
      var ce = z(), Se = j.S;
      Se !== null && Se(de, ce), typeof ce == "object" && ce !== null && typeof ce.then == "function" && ce.then(k, ve);
    } catch (Ee) {
      ve(Ee);
    } finally {
      J !== null && de.types !== null && (J.types = de.types), j.T = J;
    }
  }
  function Be(z) {
    var J = j.T;
    if (J !== null) {
      var de = J.types;
      de === null ? J.types = [z] : de.indexOf(z) === -1 && de.push(z);
    } else We(Be.bind(null, z));
  }
  var Ot = {
    map: ie,
    forEach: function(z, J, de) {
      ie(
        z,
        function() {
          J.apply(this, arguments);
        },
        de
      );
    },
    count: function(z) {
      var J = 0;
      return ie(z, function() {
        J++;
      }), J;
    },
    toArray: function(z) {
      return ie(z, function(J) {
        return J;
      }) || [];
    },
    only: function(z) {
      if (!te(z))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return z;
    }
  };
  return _e.Activity = v, _e.Children = Ot, _e.Component = U, _e.Fragment = l, _e.Profiler = c, _e.PureComponent = V, _e.StrictMode = u, _e.Suspense = p, _e.ViewTransition = b, _e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = j, _e.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(z) {
      return j.H.useMemoCache(z);
    }
  }, _e.addTransitionType = Be, _e.cache = function(z) {
    return function() {
      return z.apply(null, arguments);
    };
  }, _e.cacheSignal = function() {
    return null;
  }, _e.cloneElement = function(z, J, de) {
    if (z == null)
      throw Error(
        "The argument must be a React element, but you passed " + z + "."
      );
    var ce = E({}, z.props), Se = z.key;
    if (J != null)
      for (Ee in J.key !== void 0 && (Se = "" + J.key), J)
        !q.call(J, Ee) || Ee === "key" || Ee === "__self" || Ee === "__source" || Ee === "ref" && J.ref === void 0 || (ce[Ee] = J[Ee]);
    var Ee = arguments.length - 2;
    if (Ee === 1) ce.children = de;
    else if (1 < Ee) {
      for (var Re = Array(Ee), fe = 0; fe < Ee; fe++)
        Re[fe] = arguments[fe + 2];
      ce.children = Re;
    }
    return K(z.type, Se, ce);
  }, _e.createContext = function(z) {
    return z = {
      $$typeof: d,
      _currentValue: z,
      _currentValue2: z,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, z.Provider = z, z.Consumer = {
      $$typeof: f,
      _context: z
    }, z;
  }, _e.createElement = function(z, J, de) {
    var ce, Se = {}, Ee = null;
    if (J != null)
      for (ce in J.key !== void 0 && (Ee = "" + J.key), J)
        q.call(J, ce) && ce !== "key" && ce !== "__self" && ce !== "__source" && (Se[ce] = J[ce]);
    var Re = arguments.length - 2;
    if (Re === 1) Se.children = de;
    else if (1 < Re) {
      for (var fe = Array(Re), pe = 0; pe < Re; pe++)
        fe[pe] = arguments[pe + 2];
      Se.children = fe;
    }
    if (z && z.defaultProps)
      for (ce in Re = z.defaultProps, Re)
        Se[ce] === void 0 && (Se[ce] = Re[ce]);
    return K(z, Ee, Se);
  }, _e.createRef = function() {
    return { current: null };
  }, _e.forwardRef = function(z) {
    return { $$typeof: m, render: z };
  }, _e.isValidElement = te, _e.lazy = function(z) {
    return {
      $$typeof: g,
      _payload: { _status: -1, _result: z },
      _init: ue
    };
  }, _e.memo = function(z, J) {
    return {
      $$typeof: y,
      type: z,
      compare: J === void 0 ? null : J
    };
  }, _e.startTransition = We, _e.unstable_useCacheRefresh = function() {
    return j.H.useCacheRefresh();
  }, _e.use = function(z) {
    return j.H.use(z);
  }, _e.useActionState = function(z, J, de) {
    return j.H.useActionState(z, J, de);
  }, _e.useCallback = function(z, J) {
    return j.H.useCallback(z, J);
  }, _e.useContext = function(z) {
    return j.H.useContext(z);
  }, _e.useDebugValue = function() {
  }, _e.useDeferredValue = function(z, J) {
    return j.H.useDeferredValue(z, J);
  }, _e.useEffect = function(z, J) {
    return j.H.useEffect(z, J);
  }, _e.useEffectEvent = function(z) {
    return j.H.useEffectEvent(z);
  }, _e.useId = function() {
    return j.H.useId();
  }, _e.useImperativeHandle = function(z, J, de) {
    return j.H.useImperativeHandle(z, J, de);
  }, _e.useInsertionEffect = function(z, J) {
    return j.H.useInsertionEffect(z, J);
  }, _e.useLayoutEffect = function(z, J) {
    return j.H.useLayoutEffect(z, J);
  }, _e.useMemo = function(z, J) {
    return j.H.useMemo(z, J);
  }, _e.useOptimistic = function(z, J) {
    return j.H.useOptimistic(z, J);
  }, _e.useReducer = function(z, J, de) {
    return j.H.useReducer(z, J, de);
  }, _e.useRef = function(z) {
    return j.H.useRef(z);
  }, _e.useState = function(z) {
    return j.H.useState(z);
  }, _e.useSyncExternalStore = function(z, J, de) {
    return j.H.useSyncExternalStore(
      z,
      J,
      de
    );
  }, _e.useTransition = function() {
    return j.H.useTransition();
  }, _e.version = "19.3.1", _e;
}
var rm;
function _f() {
  return rm || (rm = 1, L1.exports = Q8()), L1.exports;
}
var G = _f();
const q8 = /* @__PURE__ */ vf(G);
var B1 = { exports: {} }, xu = {}, D1 = { exports: {} }, j1 = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var um;
function K8() {
  return um || (um = 1, (function(r) {
    function a(Y, W) {
      var ie = Y.length;
      Y.push(W);
      e: for (; 0 < ie; ) {
        var ue = ie - 1 >>> 1, ve = Y[ue];
        if (0 < c(ve, W))
          Y[ue] = W, Y[ie] = ve, ie = ue;
        else break e;
      }
    }
    function l(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function u(Y) {
      if (Y.length === 0) return null;
      var W = Y[0], ie = Y.pop();
      if (ie !== W) {
        Y[0] = ie;
        e: for (var ue = 0, ve = Y.length, We = ve >>> 1; ue < We; ) {
          var Be = 2 * (ue + 1) - 1, Ot = Y[Be], z = Be + 1, J = Y[z];
          if (0 > c(Ot, ie))
            z < ve && 0 > c(J, Ot) ? (Y[ue] = J, Y[z] = ie, ue = z) : (Y[ue] = Ot, Y[Be] = ie, ue = Be);
          else if (z < ve && 0 > c(J, ie))
            Y[ue] = J, Y[z] = ie, ue = z;
          else break e;
        }
      }
      return W;
    }
    function c(Y, W) {
      var ie = Y.sortIndex - W.sortIndex;
      return ie !== 0 ? ie : Y.id - W.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      r.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, m = d.now();
      r.unstable_now = function() {
        return d.now() - m;
      };
    }
    var p = [], y = [], g = 1, v = null, b = 3, C = !1, T = !1, S = !1, E = !1, L = typeof setTimeout == "function" ? setTimeout : null, U = typeof clearTimeout == "function" ? clearTimeout : null, F = typeof setImmediate < "u" ? setImmediate : null;
    function V(Y) {
      for (var W = l(y); W !== null; ) {
        if (W.callback === null) u(y);
        else if (W.startTime <= Y)
          u(y), W.sortIndex = W.expirationTime, a(p, W);
        else break;
        W = l(y);
      }
    }
    function B(Y) {
      if (S = !1, V(Y), !T)
        if (l(p) !== null)
          T = !0, Q || (Q = !0, te());
        else {
          var W = l(y);
          W !== null && ae(B, W.startTime - Y);
        }
    }
    var Q = !1, k = -1, j = 5, q = -1;
    function K() {
      return E ? !0 : !(r.unstable_now() - q < j);
    }
    function ne() {
      if (E = !1, Q) {
        var Y = r.unstable_now();
        q = Y;
        var W = !0;
        try {
          e: {
            T = !1, S && (S = !1, U(k), k = -1), C = !0;
            var ie = b;
            try {
              t: {
                for (V(Y), v = l(p); v !== null && !(v.expirationTime > Y && K()); ) {
                  var ue = v.callback;
                  if (typeof ue == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var ve = ue(
                      v.expirationTime <= Y
                    );
                    if (Y = r.unstable_now(), typeof ve == "function") {
                      v.callback = ve, V(Y), W = !0;
                      break t;
                    }
                    v === l(p) && u(p), V(Y);
                  } else u(p);
                  v = l(p);
                }
                if (v !== null) W = !0;
                else {
                  var We = l(y);
                  We !== null && ae(
                    B,
                    We.startTime - Y
                  ), W = !1;
                }
              }
              break e;
            } finally {
              v = null, b = ie, C = !1;
            }
            W = void 0;
          }
        } finally {
          W ? te() : Q = !1;
        }
      }
    }
    var te;
    if (typeof F == "function")
      te = function() {
        F(ne);
      };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), le = I.port2;
      I.port1.onmessage = ne, te = function() {
        le.postMessage(null);
      };
    } else
      te = function() {
        L(ne, 0);
      };
    function ae(Y, W) {
      k = L(function() {
        Y(r.unstable_now());
      }, W);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, r.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : j = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, r.unstable_next = function(Y) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = b;
      }
      var ie = b;
      b = W;
      try {
        return Y();
      } finally {
        b = ie;
      }
    }, r.unstable_requestPaint = function() {
      E = !0;
    }, r.unstable_runWithPriority = function(Y, W) {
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
      var ie = b;
      b = Y;
      try {
        return W();
      } finally {
        b = ie;
      }
    }, r.unstable_scheduleCallback = function(Y, W, ie) {
      var ue = r.unstable_now();
      switch (typeof ie == "object" && ie !== null ? (ie = ie.delay, ie = typeof ie == "number" && 0 < ie ? ue + ie : ue) : ie = ue, Y) {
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
      return ve = ie + ve, Y = {
        id: g++,
        callback: W,
        priorityLevel: Y,
        startTime: ie,
        expirationTime: ve,
        sortIndex: -1
      }, ie > ue ? (Y.sortIndex = ie, a(y, Y), l(p) === null && Y === l(y) && (S ? (U(k), k = -1) : S = !0, ae(B, ie - ue))) : (Y.sortIndex = ve, a(p, Y), T || C || (T = !0, Q || (Q = !0, te()))), Y;
    }, r.unstable_shouldYield = K, r.unstable_wrapCallback = function(Y) {
      var W = b;
      return function() {
        var ie = b;
        b = W;
        try {
          return Y.apply(this, arguments);
        } finally {
          b = ie;
        }
      };
    };
  })(j1)), j1;
}
var om;
function J8() {
  return om || (om = 1, D1.exports = K8()), D1.exports;
}
var N1 = { exports: {} }, Ut = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cm;
function I8() {
  if (cm) return Ut;
  cm = 1;
  var r = _f();
  function a(g) {
    var v = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + g + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var u = {
    d: {
      f: l,
      r: function() {
        throw Error(a(522));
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
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function m(g, v, b) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: C == null ? null : C === d ? d : "" + C,
      children: g,
      containerInfo: v,
      implementation: b
    };
  }
  var p = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, v) {
    if (g === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Ut.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, Ut.browser = function(g) {
    return { $$typeof: f, _reason: g };
  }, Ut.createPortal = function(g, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return m(g, v, null, b);
  }, Ut.flushSync = function(g) {
    var v = p.T, b = u.p;
    try {
      if (p.T = null, u.p = 2, g) return g();
    } finally {
      p.T = v, u.p = b, u.d.f();
    }
  }, Ut.preconnect = function(g, v) {
    typeof g == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, u.d.C(g, v));
  }, Ut.prefetchDNS = function(g) {
    typeof g == "string" && u.d.D(g);
  }, Ut.preinit = function(g, v) {
    if (typeof g == "string" && v && typeof v.as == "string") {
      var b = v.as, C = y(b, v.crossOrigin), T = typeof v.integrity == "string" ? v.integrity : void 0, S = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? u.d.S(
        g,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: C,
          integrity: T,
          fetchPriority: S
        }
      ) : b === "script" && u.d.X(g, {
        crossOrigin: C,
        integrity: T,
        fetchPriority: S,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Ut.preinitModule = function(g, v) {
    if (typeof g == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          u.d.M(g, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && u.d.M(g);
  }, Ut.preload = function(g, v) {
    if (typeof g == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, C = y(b, v.crossOrigin);
      u.d.L(g, b, {
        crossOrigin: C,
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
  }, Ut.preloadModule = function(g, v) {
    if (typeof g == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        u.d.m(g, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else u.d.m(g);
  }, Ut.requestFormReset = function(g) {
    u.d.r(g);
  }, Ut.unstable_batchedUpdates = function(g, v) {
    return g(v);
  }, Ut.useFormState = function(g, v, b) {
    return p.H.useFormState(g, v, b);
  }, Ut.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Ut.version = "19.3.1", Ut;
}
var sm;
function hh() {
  if (sm) return N1.exports;
  sm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), N1.exports = I8(), N1.exports;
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
var fm;
function W8() {
  if (fm) return xu;
  fm = 1;
  var r = J8(), a = _f(), l = hh();
  function u(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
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
  function m(e) {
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
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(u(188));
      return t !== e ? null : e;
    }
    for (var n = e, i = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var s = o.alternate;
      if (s === null) {
        if (i = o.return, i !== null) {
          n = i;
          continue;
        }
        break;
      }
      if (o.child === s.child) {
        for (s = o.child; s; ) {
          if (s === n) return p(o), e;
          if (s === i) return p(o), t;
          s = s.sibling;
        }
        throw Error(u(188));
      }
      if (n.return !== i.return) n = o, i = s;
      else {
        for (var h = !1, _ = o.child; _; ) {
          if (_ === n) {
            h = !0, n = o, i = s;
            break;
          }
          if (_ === i) {
            h = !0, i = o, n = s;
            break;
          }
          _ = _.sibling;
        }
        if (!h) {
          for (_ = s.child; _; ) {
            if (_ === n) {
              h = !0, n = s, i = o;
              break;
            }
            if (_ === i) {
              h = !0, i = s, n = o;
              break;
            }
            _ = _.sibling;
          }
          if (!h) throw Error(u(189));
        }
      }
      if (n.alternate !== i) throw Error(u(190));
    }
    if (n.tag !== 3) throw Error(u(188));
    return n.stateNode.current === n ? e : t;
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
  function v(e, t, n, i, o, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, i, o, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        i,
        o,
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
  function C(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function T(e) {
    var t = [null, null], n = b(e);
    return n === null || S(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function S(e, t, n, i) {
    for (; n !== null; ) {
      if (n === t) i.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (i.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && S(
        e,
        t,
        n.child,
        i
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function E(e) {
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
  var L = null, U = null;
  function F(e, t, n) {
    return e === n ? !0 : e === t ? (L = e, !0) : !1;
  }
  function V(e, t, n) {
    return e === n ? (U = e, !1) : e === t ? (U !== null && (L = e), !0) : !1;
  }
  function B(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Q(e, t, n) {
    for (var i = 0, o = e; o; o = n(o)) i++;
    o = 0;
    for (var s = t; s; s = n(s)) o++;
    for (; 0 < i - o; ) e = n(e), i--;
    for (; 0 < o - i; ) t = n(t), o--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var k = Object.assign, j = Symbol.for("react.element"), q = Symbol.for("react.transitional.element"), K = Symbol.for("react.portal"), ne = Symbol.for("react.fragment"), te = Symbol.for("react.strict_mode"), I = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), ae = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), ie = Symbol.for("react.suspense_list"), ue = Symbol.for("react.memo"), ve = Symbol.for("react.lazy"), We = Symbol.for("react.activity"), Be = Symbol.for("react.legacy_hidden"), Ot = Symbol.for("react.memo_cache_sentinel"), z = Symbol.for("react.view_transition"), J = Symbol.for("react.recoverable"), de = Symbol.iterator;
  function ce(e) {
    return e === null || typeof e != "object" ? null : (e = de && e[de] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = Symbol.for("react.client.reference");
  function Ee(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ne:
        return "Fragment";
      case I:
        return "Profiler";
      case te:
        return "StrictMode";
      case W:
        return "Suspense";
      case ie:
        return "SuspenseList";
      case We:
        return "Activity";
      case z:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case K:
          return "Portal";
        case ae:
          return e.displayName || "Context";
        case le:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ue:
          return t = e.displayName || null, t !== null ? t : Ee(e.type) || "Memo";
        case ve:
          t = e._payload, e = e._init;
          try {
            return Ee(e(t));
          } catch {
          }
      }
    return null;
  }
  var Re = Array.isArray, fe = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, pe = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Dn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, gt = [], Ta = -1;
  function tn(e) {
    return { current: e };
  }
  function st(e) {
    0 > Ta || (e.current = gt[Ta], gt[Ta] = null, Ta--);
  }
  function Ve(e, t) {
    Ta++, gt[Ta] = e.current, e.current = t;
  }
  var Qt = tn(null), In = tn(null), nn = tn(null), ra = tn(null);
  function pl(e, t) {
    switch (Ve(nn, t), Ve(In, e), Ve(Qt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? h3(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = h3(t), e = p3(t, e);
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
    st(Qt), Ve(Qt, e);
  }
  function jn() {
    st(Qt), st(In), st(nn);
  }
  function za(e) {
    var t = e.memoizedState;
    t !== null && (ur._currentValue = t.memoizedState, Ve(ra, e)), t = Qt.current;
    var n = p3(t, e.type);
    t !== n && (Ve(In, e), Ve(Qt, n));
  }
  function ua(e) {
    In.current === e && (st(Qt), st(In)), ra.current === e && (st(ra), ur._currentValue = Dn);
  }
  var Li, Aa;
  function oa(e) {
    if (Li === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Li = t && t[1] || "", Aa = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Li + e + Aa;
  }
  var zr = !1;
  function gl(e, t) {
    if (!e || zr) return "";
    zr = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Z = function() {
                throw Error();
              };
              if (Object.defineProperty(Z.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Z, []);
                } catch (ee) {
                  var R = ee;
                }
                Reflect.construct(e, [], Z);
              } else {
                try {
                  Z.call();
                } catch (ee) {
                  R = ee;
                }
                Z = !1;
                try {
                  var N = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Z = !0, new e();
                } finally {
                  Z && (N !== void 0 ? Object.defineProperty(e.prototype, "props", N) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ee) {
                R = ee;
              }
              (Z = e()) && typeof Z.catch == "function" && Z.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && R && typeof ee.stack == "string")
              return [ee.stack, R.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var s = i.DetermineComponentFrameRoot(), h = s[0], _ = s[1];
      if (h && _) {
        var w = h.split(`
`), O = _.split(`
`);
        for (o = i = 0; i < w.length && !w[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; o < O.length && !O[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (i === w.length || o === O.length)
          for (i = w.length - 1, o = O.length - 1; 1 <= i && 0 <= o && w[i] !== O[o]; )
            o--;
        for (; 1 <= i && 0 <= o; i--, o--)
          if (w[i] !== O[o]) {
            if (i !== 1 || o !== 1)
              do
                if (i--, o--, 0 > o || w[i] !== O[o]) {
                  var H = `
` + w[i].replace(" at new ", " at ");
                  return e.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", e.displayName)), H;
                }
              while (1 <= i && 0 <= o);
            break;
          }
      }
    } finally {
      zr = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? oa(n) : "";
  }
  function Ar(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return oa(e.type);
      case 16:
        return oa("Lazy");
      case 13:
        return e.child !== t && t !== null ? oa("Suspense Fallback") : oa("Suspense");
      case 19:
        return oa("SuspenseList");
      case 0:
      case 15:
        return gl(e.type, !1);
      case 11:
        return gl(e.type.render, !1);
      case 1:
        return gl(e.type, !0);
      case 31:
        return oa("Activity");
      case 30:
        return oa("ViewTransition");
      default:
        return "";
    }
  }
  function $u(e) {
    try {
      var t = "", n = null;
      do
        t += Ar(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var Ea = Object.prototype.hasOwnProperty, Er = r.unstable_scheduleCallback, Rr = r.unstable_cancelCallback, is = r.unstable_shouldYield, eo = r.unstable_requestPaint, qt = r.unstable_now, P = r.unstable_getCurrentPriorityLevel, re = r.unstable_ImmediatePriority, $ = r.unstable_UserBlockingPriority, Te = r.unstable_NormalPriority, be = r.unstable_LowPriority, lt = r.unstable_IdlePriority, an = r.log, Ja = r.unstable_setDisableYieldValue, ft = null, Me = null;
  function Yt(e) {
    if (typeof an == "function" && Ja(e), Me && typeof Me.setStrictMode == "function")
      try {
        Me.setStrictMode(ft, e);
      } catch {
      }
  }
  var Lt = Math.clz32 ? Math.clz32 : no, to = Math.log, yl = Math.LN2;
  function no(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (to(e) / yl | 0) | 0;
  }
  var Wn = 256, vl = 262144, _l = 4194304;
  function Kt(e) {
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
  function bl(e, t, n) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var o = 0, s = e.suspendedLanes, h = e.pingedLanes;
    e = e.warmLanes;
    var _ = i & 134217727;
    return _ !== 0 ? (i = _ & ~s, i !== 0 ? o = Kt(i) : (h &= _, h !== 0 ? o = Kt(h) : n || (n = _ & ~e, n !== 0 && (o = Kt(n))))) : (_ = i & ~s, _ !== 0 ? o = Kt(_) : h !== 0 ? o = Kt(h) : n || (n = i & ~e, n !== 0 && (o = Kt(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & s) === 0 && (s = o & -o, n = t & -t, s >= n || s === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function Bi(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function ao(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var i = 31 - Lt(n), o = 1 << i;
        t |= e[i], n &= ~o;
      }
    return t;
  }
  function i6(e, t) {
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
  function Vf() {
    var e = _l;
    return _l <<= 1, (_l & 62914560) === 0 && (_l = 4194304), e;
  }
  function ls(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Mr(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function l6(e, t, n, i, o, s) {
    var h = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var _ = e.entanglements, w = e.expirationTimes, O = e.hiddenUpdates;
    for (n = h & ~n; 0 < n; ) {
      var H = 31 - Lt(n), Z = 1 << H;
      _[H] = 0, w[H] = -1;
      var R = O[H];
      if (R !== null)
        for (O[H] = null, H = 0; H < R.length; H++) {
          var N = R[H];
          N !== null && (N.lane &= -536870913);
        }
      n &= ~Z;
    }
    i !== 0 && Yf(e, i, 0), s !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(h & ~t));
  }
  function Yf(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - Lt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | n & 261930;
  }
  function Gf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var i = 31 - Lt(n), o = 1 << i;
      o & t | e[i] & t && (e[i] |= t), n &= ~o;
    }
  }
  function Xf(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : rs(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function rs(e) {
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
  function us(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Zf() {
    var e = pe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : P3(e.type));
  }
  function Qf(e, t) {
    var n = pe.p;
    try {
      return pe.p = e, t();
    } finally {
      pe.p = n;
    }
  }
  var Ra = Math.random().toString(36).slice(2), Bt = "__reactFiber$" + Ra, ln = "__reactProps$" + Ra, xl = "__reactContainer$" + Ra, qf = "__reactEvents$" + Ra, r6 = "__reactListeners$" + Ra, u6 = "__reactHandles$" + Ra, Kf = "__reactResources$" + Ra, Or = "__reactMarker$" + Ra, io = "__reactLoad$" + Ra;
  function lo(e) {
    delete e[Bt], delete e[ln], delete e[r6], delete e[u6];
  }
  function Di(e) {
    var t;
    if (t = e[Bt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[xl] || n[Bt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = L3(e); e !== null; ) {
            if (n = e[Bt]) return n;
            e = L3(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Cl(e) {
    if (e = e[Bt] || e[xl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Lr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(u(33));
  }
  function Sl(e) {
    var t = e[Kf];
    return t || (t = e[Kf] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Tt(e) {
    e[Or] = !0;
  }
  function Jf(e) {
    e[io] = void 0;
  }
  var If = /* @__PURE__ */ new Set(), Wf = {};
  function ji(e, t) {
    wl(e, t), wl(e + "Capture", t);
  }
  function wl(e, t) {
    for (Wf[e] = t, e = 0; e < t.length; e++)
      If.add(t[e]);
  }
  var o6 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Pf = {}, $f = {};
  function c6(e) {
    return Ea.call($f, e) ? !0 : Ea.call(Pf, e) ? !1 : o6.test(e) ? $f[e] = !0 : (Pf[e] = !0, !1);
  }
  var Ne = !1;
  function e2() {
    var e = Ne;
    return Ne = !1, e;
  }
  function ro(e, t, n) {
    if (c6(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function uo(e, t, n) {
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
  function Ma(e, t, n, i) {
    if (i === null) e.removeAttribute(n);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, i);
    }
  }
  function yn(e) {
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
  function t2(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function s6(e, t, n) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var o = i.get, s = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(h) {
          n = "" + h, s.call(this, h);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(h) {
          n = "" + h;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function os(e) {
    if (!e._valueTracker) {
      var t = t2(e) ? "checked" : "value";
      e._valueTracker = s6(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function n2(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), i = "";
    return e && (i = t2(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== n ? (t.setValue(e), !0) : !1;
  }
  var f6 = /[\n"\\]/g;
  function Nn(e) {
    return e.replace(
      f6,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function cs(e, t, n, i, o, s, h, _) {
    e.name = "", h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" ? e.type = h : e.removeAttribute("type"), t != null ? h === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + yn(t)) : e.value !== "" + yn(t) && (e.value = "" + yn(t)) : h !== "submit" && h !== "reset" || e.removeAttribute("value"), t != null ? h === "number" && e.value == t ? ss(e, yn(e.value)) : ss(e, yn(t)) : n != null ? ss(e, yn(n)) : i != null && e.removeAttribute("value"), o == null && s != null && (e.defaultChecked = !!s), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? e.name = "" + yn(_) : e.removeAttribute("name");
  }
  function a2(e, t, n, i, o, s, h, _) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || n != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        os(e);
        return;
      }
      n = n != null ? "" + yn(n) : "", t = t != null ? "" + yn(t) : n, _ || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? o, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = _ ? e.checked : !!i, e.defaultChecked = !!i, h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.name = h), os(e);
  }
  function ss(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Tl(e, t, n, i) {
    if (e = e.options, t) {
      t = {};
      for (var o = 0; o < n.length; o++)
        t["$" + n[o]] = !0;
      for (n = 0; n < e.length; n++)
        o = t.hasOwnProperty("$" + e[n].value), e[n].selected !== o && (e[n].selected = o), o && i && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + yn(n), t = null, o = 0; o < e.length; o++) {
        if (e[o].value === n) {
          e[o].selected = !0, i && (e[o].defaultSelected = !0);
          return;
        }
        t !== null || e[o].disabled || (t = e[o]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function i2(e, t, n) {
    if (t != null && (t = "" + yn(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + yn(n) : "";
  }
  function l2(e, t, n, i) {
    if (t == null) {
      if (i != null) {
        if (n != null) throw Error(u(92));
        if (Re(i)) {
          if (1 < i.length) throw Error(u(93));
          i = i[0];
        }
        n = i;
      }
      n == null && (n = ""), t = n;
    }
    n = yn(t), e.defaultValue = n, i = e.textContent, i === n && i !== "" && i !== null && (e.value = i), os(e);
  }
  function zl(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var d6 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function r2(e, t, n) {
    var i = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, n) : typeof n != "number" || n === 0 || d6.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function u2(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(u(62));
    if (e = e.style, n != null) {
      for (var i in n)
        !n.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", Ne = !0);
      for (var o in t)
        i = t[o], t.hasOwnProperty(o) && n[o] !== i && (r2(e, o, i), Ne = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && r2(e, s, t[s]);
  }
  function fs(e) {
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
  var m6 = /* @__PURE__ */ new Map([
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
  ]), h6 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function oo(e) {
    return h6.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ca() {
  }
  var ds = null;
  function ms(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Al = null, El = null;
  function o2(e) {
    var t = Cl(e);
    if (t && (e = t.stateNode)) {
      var n = e[ln] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (cs(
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
              'input[name="' + Nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var i = n[t];
              if (i !== e && i.form === e.form) {
                var o = i[ln] || null;
                if (!o) throw Error(u(90));
                cs(
                  i,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              i = n[t], i.form === e.form && n2(i);
          }
          break e;
        case "textarea":
          i2(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Tl(e, !!n.multiple, t, !1);
      }
    }
  }
  var hs = !1;
  function c2(e, t, n) {
    if (hs) return e(t, n);
    hs = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (hs = !1, (Al !== null || El !== null) && (cc(), Al && (t = Al, e = El, El = Al = null, o2(t), e)))
        for (t = 0; t < e.length; t++) o2(e[t]);
    }
  }
  function Br(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var i = n[ln] || null;
    if (i === null) return null;
    n = i[t];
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
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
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
  var Oa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ps = !1;
  if (Oa)
    try {
      var Dr = {};
      Object.defineProperty(Dr, "passive", {
        get: function() {
          ps = !0;
        }
      }), window.addEventListener("test", Dr, Dr), window.removeEventListener("test", Dr, Dr);
    } catch {
      ps = !1;
    }
  var Ia = null, gs = null, co = null;
  function s2() {
    if (co) return co;
    var e, t = gs, n = t.length, i, o = "value" in Ia ? Ia.value : Ia.textContent, s = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var h = n - e;
    for (i = 1; i <= h && t[n - i] === o[s - i]; i++) ;
    return co = o.slice(e, 1 < i ? 1 - i : void 0);
  }
  function so(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function fo() {
    return !0;
  }
  function f2() {
    return !1;
  }
  function Jt(e) {
    function t(n, i, o, s, h) {
      this._reactName = n, this._targetInst = o, this.type = i, this.nativeEvent = s, this.target = h, this.currentTarget = null;
      for (var _ in e)
        e.hasOwnProperty(_) && (n = e[_], this[_] = n ? n(s) : s[_]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? fo : f2, this.isPropagationStopped = f2, this;
    }
    return k(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = fo);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = fo);
      },
      persist: function() {
      },
      isPersistent: fo
    }), t;
  }
  var Wa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, mo = Jt(Wa), jr = k({}, Wa, { view: 0, detail: 0 }), p6 = Jt(jr), ys, vs, Nr, ho = k({}, jr, {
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
    getModifierState: bs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Nr && (Nr && e.type === "mousemove" ? (ys = e.screenX - Nr.screenX, vs = e.screenY - Nr.screenY) : vs = ys = 0, Nr = e), ys);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : vs;
    }
  }), d2 = Jt(ho), g6 = k({}, ho, { dataTransfer: 0 }), y6 = Jt(g6), v6 = k({}, jr, { relatedTarget: 0 }), _s = Jt(v6), _6 = k({}, Wa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), b6 = Jt(_6), x6 = k({}, Wa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), C6 = Jt(x6), S6 = k({}, Wa, { data: 0 }), m2 = Jt(S6), w6 = {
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
  }, T6 = {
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
  }, z6 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function A6(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = z6[e]) ? !!t[e] : !1;
  }
  function bs() {
    return A6;
  }
  var E6 = k({}, jr, {
    key: function(e) {
      if (e.key) {
        var t = w6[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = so(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? T6[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bs,
    charCode: function(e) {
      return e.type === "keypress" ? so(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? so(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), R6 = Jt(E6), M6 = k({}, ho, {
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
  }), h2 = Jt(M6), O6 = k({}, Wa, { submitter: 0 }), L6 = Jt(O6), B6 = k({}, jr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bs
  }), D6 = Jt(B6), j6 = k({}, Wa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), N6 = Jt(j6), k6 = k({}, ho, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), H6 = Jt(k6), U6 = k({}, Wa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), F6 = Jt(U6), V6 = [9, 13, 27, 32], xs = Oa && "CompositionEvent" in window, kr = null;
  Oa && "documentMode" in document && (kr = document.documentMode);
  var Y6 = Oa && "TextEvent" in window && !kr, p2 = Oa && (!xs || kr && 8 < kr && 11 >= kr), g2 = " ", y2 = !1;
  function v2(e, t) {
    switch (e) {
      case "keyup":
        return V6.indexOf(t.keyCode) !== -1;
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
  function _2(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Rl = !1;
  function G6(e, t) {
    switch (e) {
      case "compositionend":
        return _2(t);
      case "keypress":
        return t.which !== 32 ? null : (y2 = !0, g2);
      case "textInput":
        return e = t.data, e === g2 && y2 ? null : e;
      default:
        return null;
    }
  }
  function X6(e, t) {
    if (Rl)
      return e === "compositionend" || !xs && v2(e, t) ? (e = s2(), co = gs = Ia = null, Rl = !1, e) : null;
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
        return p2 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Z6 = {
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
  function b2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Z6[e.type] : t === "textarea";
  }
  function x2(e, t, n, i) {
    Al ? El ? El.push(i) : El = [i] : Al = i, t = pc(t, "onChange"), 0 < t.length && (n = new mo(
      "onChange",
      "change",
      null,
      n,
      i
    ), e.push({ event: n, listeners: t }));
  }
  var Hr = null, Ur = null;
  function Q6(e) {
    o3(e, 0);
  }
  function po(e) {
    var t = Lr(e);
    if (n2(t)) return e;
  }
  function C2(e, t) {
    if (e === "change") return t;
  }
  var S2 = !1;
  if (Oa) {
    var Cs;
    if (Oa) {
      var Ss = "oninput" in document;
      if (!Ss) {
        var w2 = document.createElement("div");
        w2.setAttribute("oninput", "return;"), Ss = typeof w2.oninput == "function";
      }
      Cs = Ss;
    } else Cs = !1;
    S2 = Cs && (!document.documentMode || 9 < document.documentMode);
  }
  function T2() {
    Hr && (Hr.detachEvent("onpropertychange", z2), Ur = Hr = null);
  }
  function z2(e) {
    if (e.propertyName === "value" && po(Ur)) {
      var t = [];
      x2(
        t,
        Ur,
        e,
        ms(e)
      ), c2(Q6, t);
    }
  }
  function q6(e, t, n) {
    e === "focusin" ? (T2(), Hr = t, Ur = n, Hr.attachEvent("onpropertychange", z2)) : e === "focusout" && T2();
  }
  function K6(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return po(Ur);
  }
  function J6(e, t) {
    if (e === "click") return po(t);
  }
  function I6(e, t) {
    if (e === "input" || e === "change")
      return po(t);
  }
  function W6(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var vn = typeof Object.is == "function" ? Object.is : W6;
  function Fr(e, t) {
    if (vn(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), i = Object.keys(t);
    if (n.length !== i.length) return !1;
    for (i = 0; i < n.length; i++) {
      var o = n[i];
      if (!Ea.call(t, o) || !vn(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function ws(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function A2(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function E2(e, t) {
    var n = A2(e);
    e = 0;
    for (var i; n; ) {
      if (n.nodeType === 3) {
        if (i = e + n.textContent.length, e <= t && i >= t)
          return { node: n, offset: t - e };
        e = i;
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
      n = A2(n);
    }
  }
  function R2(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? R2(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function M2(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ws(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ws(e.document);
    }
    return t;
  }
  function Ts(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var P6 = Oa && "documentMode" in document && 11 >= document.documentMode, Ml = null, zs = null, Vr = null, As = !1;
  function O2(e, t, n) {
    var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    As || Ml == null || Ml !== ws(i) || (i = Ml, "selectionStart" in i && Ts(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), Vr && Fr(Vr, i) || (Vr = i, i = pc(zs, "onSelect"), 0 < i.length && (t = new mo(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: i }), t.target = Ml)));
  }
  function Ni(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Ol = {
    animationend: Ni("Animation", "AnimationEnd"),
    animationiteration: Ni("Animation", "AnimationIteration"),
    animationstart: Ni("Animation", "AnimationStart"),
    transitionrun: Ni("Transition", "TransitionRun"),
    transitionstart: Ni("Transition", "TransitionStart"),
    transitioncancel: Ni("Transition", "TransitionCancel"),
    transitionend: Ni("Transition", "TransitionEnd")
  }, Es = {}, L2 = {};
  Oa && (L2 = document.createElement("div").style, "AnimationEvent" in window || (delete Ol.animationend.animation, delete Ol.animationiteration.animation, delete Ol.animationstart.animation), "TransitionEvent" in window || delete Ol.transitionend.transition);
  function ki(e) {
    if (Es[e]) return Es[e];
    if (!Ol[e]) return e;
    var t = Ol[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in L2)
        return Es[e] = t[n];
    return e;
  }
  var B2 = ki("animationend"), D2 = ki("animationiteration"), j2 = ki("animationstart"), $6 = ki("transitionrun"), ep = ki("transitionstart"), tp = ki("transitioncancel"), N2 = ki("transitionend"), k2 = /* @__PURE__ */ new Map(), Rs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Rs.push("scrollEnd");
  function Pn(e, t) {
    k2.set(e, t), ji(t, [e]);
  }
  var np = 0;
  function La(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = na.identifierPrefix;
    var n = np++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function H2(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Wl;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = e[n[i]];
        if (o != null) {
          if (o === "none") return "none";
          t = t == null ? o : t + (" " + o);
        }
      }
    return t ?? e.default;
  }
  function Ba(e, t) {
    return e = H2(e), t = H2(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var go = typeof reportError == "function" ? reportError : function(e) {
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
  }, kn = [], Ll = 0, Ms = 0;
  function yo() {
    for (var e = Ll, t = Ms = Ll = 0; t < e; ) {
      var n = kn[t];
      kn[t++] = null;
      var i = kn[t];
      kn[t++] = null;
      var o = kn[t];
      kn[t++] = null;
      var s = kn[t];
      if (kn[t++] = null, i !== null && o !== null) {
        var h = i.pending;
        h === null ? o.next = o : (o.next = h.next, h.next = o), i.pending = o;
      }
      s !== 0 && U2(n, o, s);
    }
  }
  function vo(e, t, n, i) {
    kn[Ll++] = e, kn[Ll++] = t, kn[Ll++] = n, kn[Ll++] = i, Ms |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function Os(e, t, n, i) {
    return vo(e, t, n, i), _o(e);
  }
  function Hi(e, t) {
    return vo(e, null, null, t), _o(e);
  }
  function U2(e, t, n) {
    e.lanes |= n;
    var i = e.alternate;
    i !== null && (i.lanes |= n);
    for (var o = !1, s = e.return; s !== null; )
      s.childLanes |= n, i = s.alternate, i !== null && (i.childLanes |= n), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (o = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, o && t !== null && (o = 31 - Lt(n), e = s.hiddenUpdates, i = e[o], i === null ? e[o] = [t] : i.push(t), t.lane = n | 536870912), s) : null;
  }
  function _o(e) {
    if (50 < cu)
      throw cu = 0, oc = null, Error(u(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Bl = {};
  function ap(e, t, n, i) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function rn(e, t, n, i) {
    return new ap(e, t, n, i);
  }
  function Ls(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Da(e, t) {
    var n = e.alternate;
    return n === null ? (n = rn(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function F2(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function bo(e, t, n, i, o, s) {
    var h = 0;
    if (i = e, typeof i == "function") Ls(i) && (h = 1);
    else if (typeof i == "string")
      h = O8(
        e,
        n,
        Qt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case We:
          return e = rn(31, n, t, o), e.elementType = We, e.lanes = s, e;
        case ne:
          return Ui(n.children, o, s, t);
        case te:
          h = 8, o |= 24;
          break;
        case I:
          return e = rn(12, n, t, o | 2), e.elementType = I, e.lanes = s, e;
        case W:
          return e = rn(13, n, t, o), e.elementType = W, e.lanes = s, e;
        case ie:
          return e = rn(19, n, t, o), e.elementType = ie, e.lanes = s, e;
        case Be:
        case z:
          return e = o | 32, e = rn(30, n, t, e), e.elementType = z, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case ae:
                h = 10;
                break e;
              case le:
                h = 9;
                break e;
              case Y:
                h = 11;
                break e;
              case ue:
                h = 14;
                break e;
              case ve:
                h = 16, i = null;
                break e;
            }
          h = 29, n = Error(
            u(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = rn(h, n, t, o), t.elementType = e, t.type = i, t.lanes = s, t;
  }
  function Ui(e, t, n, i) {
    return e = rn(7, e, i, t), e.lanes = n, e;
  }
  function Bs(e, t, n) {
    return e = rn(6, e, null, t), e.lanes = n, e;
  }
  function V2(e) {
    var t = rn(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ds(e, t, n) {
    return t = rn(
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
  var Y2 = /* @__PURE__ */ new WeakMap();
  function Hn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Y2.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: $u(t)
      }, Y2.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: $u(t)
    };
  }
  var Dl = [], jl = 0, xo = null, Yr = 0, Un = [], Fn = 0, Pa = null, sa = 1, fa = "";
  function ja(e, t) {
    Dl[jl++] = Yr, Dl[jl++] = xo, xo = e, Yr = t;
  }
  function G2(e, t, n) {
    Un[Fn++] = sa, Un[Fn++] = fa, Un[Fn++] = Pa, Pa = e;
    var i = sa;
    e = fa;
    var o = 32 - Lt(i) - 1;
    i &= ~(1 << o), n += 1;
    var s = 32 - Lt(t) + o;
    if (30 < s) {
      var h = o - o % 5;
      s = (i & (1 << h) - 1).toString(32), i >>= h, o -= h, sa = 1 << 32 - Lt(t) + o | n << o | i, fa = s + e;
    } else
      sa = 1 << s | n << o | i, fa = e;
  }
  function Co(e) {
    e.return !== null && (ja(e, 1), G2(e, 1, 0));
  }
  function js(e) {
    for (; e === xo; )
      xo = Dl[--jl], Dl[jl] = null, Yr = Dl[--jl], Dl[jl] = null;
    for (; e === Pa; )
      Pa = Un[--Fn], Un[Fn] = null, fa = Un[--Fn], Un[Fn] = null, sa = Un[--Fn], Un[Fn] = null;
  }
  function X2(e, t) {
    Un[Fn++] = sa, Un[Fn++] = fa, Un[Fn++] = Pa, sa = t.id, fa = t.overflow, Pa = e;
  }
  var zt = null, Pe = null, we = !1, $a = null, Vn = !1, Ns = Error(u(519));
  function ei(e) {
    var t = Error(
      u(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gr(Hn(t, e)), Ns;
  }
  function Z2(e) {
    var t = e.stateNode, n = e.type, i = e.memoizedProps;
    switch (t[Bt] = e, t[ln] = i, n) {
      case "dialog":
        Ae("cancel", t), Ae("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ae("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < fu.length; n++)
          Ae(fu[n], t);
        break;
      case "source":
        Ae("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ae("error", t), Ae("load", t);
        break;
      case "details":
        Ae("toggle", t);
        break;
      case "input":
        Ae("invalid", t), a2(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        Ae("invalid", t);
        break;
      case "textarea":
        Ae("invalid", t), l2(t, i.value, i.defaultValue, i.children);
    }
    n = i.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || i.suppressHydrationWarning === !0 || d3(t.textContent, n) ? (i.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), i.onScroll != null && Ae("scroll", t), i.onScrollEnd != null && Ae("scrollend", t), i.onClick != null && (t.onclick = ca), t = !0) : t = !1, t || ei(e, !0);
  }
  function So(e) {
    for (zt = e.return; zt; )
      switch (zt.tag) {
        case 5:
        case 31:
        case 13:
          Vn = !1;
          return;
        case 27:
        case 3:
          Vn = !0;
          return;
        default:
          zt = zt.return;
      }
  }
  function Nl(e) {
    if (e !== zt) return !1;
    if (!we) return So(e), we = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || d1(e.type, e.memoizedProps)), n = !n), n && Pe && ei(e), So(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Pe = O3(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(317));
      Pe = O3(e);
    } else
      t === 27 ? (t = Pe, gi(e.type) ? (e = x1, x1 = null, Pe = e) : Pe = t) : Pe = zt ? Gn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Fi() {
    Pe = zt = null, we = !1;
  }
  function ks() {
    var e = $a;
    return e !== null && (cn === null ? cn = e : cn.push.apply(
      cn,
      e
    ), $a = null), e;
  }
  function Gr(e) {
    $a === null ? $a = [e] : $a.push(e);
  }
  var Hs = tn(null), Vi = null, Na = null;
  function ti(e, t, n) {
    Ve(Hs, t._currentValue), t._currentValue = n;
  }
  function ka(e) {
    e._currentValue = Hs.current, st(Hs);
  }
  function wo(e, t, n) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Us(e, t, n, i) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var s = o.dependencies;
      if (s !== null) {
        var h = o.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var _ = s;
          s = o;
          for (var w = 0; w < t.length; w++)
            if (_.context === t[w]) {
              s.lanes |= n, _ = s.alternate, _ !== null && (_.lanes |= n), wo(
                s.return,
                n,
                e
              ), i || (h = null);
              break e;
            }
          s = _.next;
        }
      } else if (o.tag === 18) {
        if (h = o.return, h === null) throw Error(u(341));
        h.lanes |= n, s = h.alternate, s !== null && (s.lanes |= n), wo(h, n, e), h = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, h = o.alternate, h !== null && (h.lanes |= n), wo(
          o.return,
          n,
          e
        ), h = o.child, h = h !== null ? h.sibling : null) : h = o.child;
      if (h !== null) h.return = o;
      else
        for (h = o; h !== null; ) {
          if (h === e) {
            h = null;
            break;
          }
          if (o = h.sibling, o !== null) {
            o.return = h.return, h = o;
            break;
          }
          h = h.return;
        }
      o = h;
    }
  }
  function Yi(e, t, n, i) {
    e = null;
    for (var o = t, s = !1; o !== null; ) {
      if (!s) {
        if ((o.flags & 524288) !== 0) s = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var h = o.alternate;
        if (h === null) throw Error(u(387));
        if (h = h.memoizedProps, h !== null) {
          var _ = o.type;
          vn(o.pendingProps.value, h.value) || (e !== null ? e.push(_) : e = [_]);
        }
      } else if (o === ra.current) {
        if (h = o.alternate, h === null) throw Error(u(387));
        h.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(ur) : e = [ur]);
      }
      o = o.return;
    }
    return e !== null && Us(
      t,
      e,
      n,
      i
    ), t.flags |= 262144, e !== null;
  }
  function To(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!vn(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Gi(e) {
    Vi = e, Na = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function Dt(e) {
    return Q2(Vi, e);
  }
  function zo(e, t) {
    return Vi === null && Gi(e), Q2(e, t);
  }
  function Q2(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Na === null) {
      if (e === null) throw Error(u(308));
      Na = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Na = Na.next = t;
    return n;
  }
  var ip = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, lp = r.unstable_scheduleCallback, rp = r.unstable_NormalPriority, _t = {
    $$typeof: ae,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fs() {
    return {
      controller: new ip(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xr(e) {
    e.refCount--, e.refCount === 0 && lp(rp, function() {
      e.controller.abort();
    });
  }
  function q2(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        n.indexOf(i) === -1 && n.push(i);
      }
    }
  }
  var Zr = null;
  function up(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Qr = null, Vs = 0, Xi = 0, kl = null;
  function op(e, t) {
    if (Qr === null) {
      var n = Qr = [];
      Vs = 0, Xi = a1(), kl = {
        status: "pending",
        value: void 0,
        then: function(i) {
          n.push(i);
        }
      };
    }
    return Vs++, t.then(K2, K2), t;
  }
  function K2() {
    if (--Vs === 0 && (Zr = null, Qr !== null)) {
      kl !== null && (kl.status = "fulfilled");
      var e = Qr;
      Qr = null, Xi = 0, kl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function cp(e, t) {
    var n = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var o = 0; o < n.length; o++) (0, n[o])(t);
      },
      function(o) {
        for (i.status = "rejected", i.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), i;
  }
  var J2 = fe.S;
  fe.S = function(e, t) {
    if (V4 = qt(), typeof t == "object" && t !== null && typeof t.then == "function" && op(e, t), Zr !== null)
      for (var n = tr; n !== null; )
        q2(n, Zr), n = n.next;
    if (n = e.types, n !== null) {
      for (var i = tr; i !== null; )
        q2(i, n), i = i.next;
      if (Xi !== 0) {
        i = Zr, i === null && (i = Zr = []);
        for (var o = 0; o < n.length; o++) {
          var s = n[o];
          i.indexOf(s) === -1 && i.push(s);
        }
      }
    }
    J2 !== null && J2(e, t);
  };
  var Zi = tn(null);
  function Ys() {
    var e = Zi.current;
    return e !== null ? e : Je.pooledCache;
  }
  function Ao(e, t) {
    t === null ? Ve(Zi, Zi.current) : Ve(Zi, t.pool);
  }
  function I2() {
    var e = Ys();
    return e === null ? null : { parent: _t._currentValue, pool: e };
  }
  var Hl = Error(u(460)), Gs = Error(u(474)), Eo = Error(u(542)), Ro = { then: function() {
  } };
  function W2(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function P2(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ca, ca), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, ed(e), e === void 0 && !("reason" in t) ? Error(u(600)) : e;
      default:
        if (typeof t.status == "string") t.then(ca, ca);
        else {
          if (e = Je, e !== null && 100 < e.shellSuspendCounter)
            throw Error(u(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var o = t;
                o.status = "fulfilled", o.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var o = t;
                o.status = "rejected", o.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, ed(e), e;
        }
        throw qi = t, Hl;
    }
  }
  function Qi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (qi = n, Hl) : n;
    }
  }
  var qi = null;
  function $2() {
    if (qi === null) throw Error(u(459));
    var e = qi;
    return qi = null, e;
  }
  function ed(e) {
    if (e === Hl || e === Eo)
      throw Error(u(483));
  }
  var Ul = null, qr = 0;
  function Mo(e) {
    var t = qr;
    return qr += 1, Ul === null && (Ul = []), P2(Ul, e, t);
  }
  function ni(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Oo(e, t) {
    throw t.$$typeof === j ? Error(u(525)) : (e = Object.prototype.toString.call(t), Error(
      u(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function td(e) {
    function t(M, A) {
      if (e) {
        var D = M.deletions;
        D === null ? (M.deletions = [A], M.flags |= 16) : D.push(A);
      }
    }
    function n(M, A) {
      if (!e) return null;
      for (; A !== null; )
        t(M, A), A = A.sibling;
      return null;
    }
    function i(M) {
      for (var A = /* @__PURE__ */ new Map(); M !== null; )
        M.key === null ? A.set(M.index, M) : A.set(M.key, M), M = M.sibling;
      return A;
    }
    function o(M, A) {
      return M = Da(M, A), M.index = 0, M.sibling = null, M;
    }
    function s(M, A, D) {
      return M.index = D, e ? (D = M.alternate, D !== null ? (D = D.index, D < A ? (M.flags |= 2, A) : D) : (M.flags |= 134217730, A)) : (M.flags |= 1048576, A);
    }
    function h(M) {
      return e && M.alternate === null && (M.flags |= 134217730), M;
    }
    function _(M, A, D, X) {
      return A === null || A.tag !== 6 ? (A = Bs(D, M.mode, X), A.return = M, A) : (A = o(A, D), A.return = M, A);
    }
    function w(M, A, D, X) {
      var oe = D.type;
      return oe === ne ? (M = H(
        M,
        A,
        D.props.children,
        X,
        D.key
      ), ni(M, D), M) : A !== null && (A.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === ve && Qi(oe) === A.type) ? (A = o(A, D.props), ni(A, D), A.return = M, A) : (A = bo(
        D.type,
        D.key,
        D.props,
        null,
        M.mode,
        X
      ), ni(A, D), A.return = M, A);
    }
    function O(M, A, D, X) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== D.containerInfo || A.stateNode.implementation !== D.implementation ? (A = Ds(D, M.mode, X), A.return = M, A) : (A = o(A, D.children || []), A.return = M, A);
    }
    function H(M, A, D, X, oe) {
      return A === null || A.tag !== 7 ? (A = Ui(
        D,
        M.mode,
        X,
        oe
      ), A.return = M, A) : (A = o(A, D), A.return = M, A);
    }
    function Z(M, A, D) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Bs(
          "" + A,
          M.mode,
          D
        ), A.return = M, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case q:
            return D = bo(
              A.type,
              A.key,
              A.props,
              null,
              M.mode,
              D
            ), ni(D, A), D.return = M, D;
          case K:
            return A = Ds(
              A,
              M.mode,
              D
            ), A.return = M, A;
          case ve:
            return A = Qi(A), Z(M, A, D);
        }
        if (Re(A) || ce(A))
          return A = Ui(
            A,
            M.mode,
            D,
            null
          ), A.return = M, A;
        if (typeof A.then == "function")
          return Z(M, Mo(A), D);
        if (A.$$typeof === ae)
          return Z(
            M,
            zo(M, A),
            D
          );
        Oo(M, A);
      }
      return null;
    }
    function R(M, A, D, X) {
      var oe = A !== null ? A.key : null;
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return oe !== null ? null : _(M, A, "" + D, X);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case q:
            return D.key === oe ? w(M, A, D, X) : null;
          case K:
            return D.key === oe ? O(M, A, D, X) : null;
          case ve:
            return D = Qi(D), R(M, A, D, X);
        }
        if (Re(D) || ce(D))
          return oe !== null ? null : H(M, A, D, X, null);
        if (typeof D.then == "function")
          return R(
            M,
            A,
            Mo(D),
            X
          );
        if (D.$$typeof === ae)
          return R(
            M,
            A,
            zo(M, D),
            X
          );
        Oo(M, D);
      }
      return null;
    }
    function N(M, A, D, X, oe) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return M = M.get(D) || null, _(A, M, "" + X, oe);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case q:
            return M = M.get(
              X.key === null ? D : X.key
            ) || null, w(A, M, X, oe);
          case K:
            return M = M.get(
              X.key === null ? D : X.key
            ) || null, O(A, M, X, oe);
          case ve:
            return X = Qi(X), N(
              M,
              A,
              D,
              X,
              oe
            );
        }
        if (Re(X) || ce(X))
          return M = M.get(D) || null, H(A, M, X, oe, null);
        if (typeof X.then == "function")
          return N(
            M,
            A,
            D,
            Mo(X),
            oe
          );
        if (X.$$typeof === ae)
          return N(
            M,
            A,
            D,
            zo(A, X),
            oe
          );
        Oo(A, X);
      }
      return null;
    }
    function ee(M, A, D, X) {
      for (var oe = null, Le = null, me = A, ge = A = 0, Ct = null; me !== null && ge < D.length; ge++) {
        me.index > ge ? (Ct = me, me = null) : Ct = me.sibling;
        var je = R(
          M,
          me,
          D[ge],
          X
        );
        if (je === null) {
          me === null && (me = Ct);
          break;
        }
        e && me && je.alternate === null && t(M, me), A = s(je, A, ge), Le === null ? oe = je : Le.sibling = je, Le = je, me = Ct;
      }
      if (ge === D.length)
        return n(M, me), we && ja(M, ge), oe;
      if (me === null) {
        for (; ge < D.length; ge++)
          me = Z(M, D[ge], X), me !== null && (A = s(
            me,
            A,
            ge
          ), Le === null ? oe = me : Le.sibling = me, Le = me);
        return we && ja(M, ge), oe;
      }
      for (me = i(me); ge < D.length; ge++)
        Ct = N(
          me,
          M,
          ge,
          D[ge],
          X
        ), Ct !== null && (e && (je = Ct.alternate, je !== null && me.delete(je.key === null ? ge : je.key)), A = s(
          Ct,
          A,
          ge
        ), Le === null ? oe = Ct : Le.sibling = Ct, Le = Ct);
      return e && me.forEach(function(xi) {
        return t(M, xi);
      }), we && ja(M, ge), oe;
    }
    function se(M, A, D, X) {
      if (D == null) throw Error(u(151));
      for (var oe = null, Le = null, me = A, ge = A = 0, Ct = null, je = D.next(); me !== null && !je.done; ge++, je = D.next()) {
        me.index > ge ? (Ct = me, me = null) : Ct = me.sibling;
        var xi = R(M, me, je.value, X);
        if (xi === null) {
          me === null && (me = Ct);
          break;
        }
        e && me && xi.alternate === null && t(M, me), A = s(xi, A, ge), Le === null ? oe = xi : Le.sibling = xi, Le = xi, me = Ct;
      }
      if (je.done)
        return n(M, me), we && ja(M, ge), oe;
      if (me === null) {
        for (; !je.done; ge++, je = D.next())
          je = Z(M, je.value, X), je !== null && (A = s(je, A, ge), Le === null ? oe = je : Le.sibling = je, Le = je);
        return we && ja(M, ge), oe;
      }
      for (me = i(me); !je.done; ge++, je = D.next())
        je = N(me, M, ge, je.value, X), je !== null && (e && (Ct = je.alternate, Ct !== null && me.delete(
          Ct.key === null ? ge : Ct.key
        )), A = s(je, A, ge), Le === null ? oe = je : Le.sibling = je, Le = je);
      return e && me.forEach(function(G8) {
        return t(M, G8);
      }), we && ja(M, ge), oe;
    }
    function Ce(M, A, D, X) {
      if (typeof D == "object" && D !== null && D.type === ne && D.key === null && D.props.ref === void 0 && (D = D.props.children), typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case q:
            e: {
              for (var oe = D.key; A !== null; ) {
                if (A.key === oe) {
                  if (oe = D.type, oe === ne) {
                    if (A.tag === 7) {
                      n(
                        M,
                        A.sibling
                      ), X = o(
                        A,
                        D.props.children
                      ), ni(X, D), X.return = M, M = X;
                      break e;
                    }
                  } else if (A.elementType === oe || typeof oe == "object" && oe !== null && oe.$$typeof === ve && Qi(oe) === A.type) {
                    n(
                      M,
                      A.sibling
                    ), X = o(A, D.props), ni(X, D), X.return = M, M = X;
                    break e;
                  }
                  n(M, A);
                  break;
                } else t(M, A);
                A = A.sibling;
              }
              D.type === ne ? (X = Ui(
                D.props.children,
                M.mode,
                X,
                D.key
              ), ni(X, D), X.return = M, M = X) : (X = bo(
                D.type,
                D.key,
                D.props,
                null,
                M.mode,
                X
              ), ni(X, D), X.return = M, M = X);
            }
            return h(M);
          case K:
            e: {
              for (oe = D.key; A !== null; ) {
                if (A.key === oe)
                  if (A.tag === 4 && A.stateNode.containerInfo === D.containerInfo && A.stateNode.implementation === D.implementation) {
                    n(
                      M,
                      A.sibling
                    ), X = o(A, D.children || []), X.return = M, M = X;
                    break e;
                  } else {
                    n(M, A);
                    break;
                  }
                else t(M, A);
                A = A.sibling;
              }
              X = Ds(D, M.mode, X), X.return = M, M = X;
            }
            return h(M);
          case ve:
            return D = Qi(D), Ce(
              M,
              A,
              D,
              X
            );
        }
        if (Re(D))
          return ee(
            M,
            A,
            D,
            X
          );
        if (ce(D)) {
          if (oe = ce(D), typeof oe != "function") throw Error(u(150));
          return D = oe.call(D), se(
            M,
            A,
            D,
            X
          );
        }
        if (typeof D.then == "function")
          return Ce(
            M,
            A,
            Mo(D),
            X
          );
        if (D.$$typeof === ae)
          return Ce(
            M,
            A,
            zo(M, D),
            X
          );
        Oo(M, D);
      }
      return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D, A !== null && A.tag === 6 ? (n(M, A.sibling), X = o(A, D), X.return = M, M = X) : (n(M, A), X = Bs(D, M.mode, X), X.return = M, M = X), h(M)) : n(M, A);
    }
    return function(M, A, D, X) {
      try {
        qr = 0;
        var oe = Ce(
          M,
          A,
          D,
          X
        );
        return Ul = null, oe;
      } catch (me) {
        if (me === Hl || me === Eo) throw me;
        var Le = rn(29, me, null, M.mode);
        return Le.lanes = X, Le.return = M, Le;
      } finally {
      }
    };
  }
  var Ki = td(!0), nd = td(!1), ai = !1;
  function Xs(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zs(e, t) {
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
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (ke & 2) !== 0) {
      var o = i.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), i.pending = t, t = _o(e), U2(e, null, n), t;
    }
    return vo(e, i, t, n), _o(e);
  }
  function Kr(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Gf(e, n);
    }
  }
  function Qs(e, t) {
    var n = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, n === i)) {
      var o = null, s = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var h = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          s === null ? o = s = h : s = s.next = h, n = n.next;
        } while (n !== null);
        s === null ? o = s = t : s = s.next = t;
      } else o = s = t;
      n = {
        baseState: i.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: s,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var qs = !1;
  function Jr() {
    if (qs) {
      var e = kl;
      if (e !== null) throw e;
    }
  }
  function Ir(e, t, n, i) {
    qs = !1;
    var o = e.updateQueue;
    ai = !1;
    var s = o.firstBaseUpdate, h = o.lastBaseUpdate, _ = o.shared.pending;
    if (_ !== null) {
      o.shared.pending = null;
      var w = _, O = w.next;
      w.next = null, h === null ? s = O : h.next = O, h = w;
      var H = e.alternate;
      H !== null && (H = H.updateQueue, _ = H.lastBaseUpdate, _ !== h && (_ === null ? H.firstBaseUpdate = O : _.next = O, H.lastBaseUpdate = w));
    }
    if (s !== null) {
      var Z = o.baseState;
      h = 0, H = O = w = null, _ = s;
      do {
        var R = _.lane & -536870913, N = R !== _.lane;
        if (N ? (Oe & R) === R : (i & R) === R) {
          R !== 0 && R === Xi && (qs = !0), H !== null && (H = H.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, se = _;
            R = t;
            var Ce = n;
            switch (se.tag) {
              case 1:
                if (ee = se.payload, typeof ee == "function") {
                  Z = ee.call(Ce, Z, R);
                  break e;
                }
                Z = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = se.payload, R = typeof ee == "function" ? ee.call(Ce, Z, R) : ee, R == null) break e;
                Z = k({}, Z, R);
                break e;
              case 2:
                ai = !0;
            }
          }
          R = _.callback, R !== null && (e.flags |= 64, N && (e.flags |= 8192), N = o.callbacks, N === null ? o.callbacks = [R] : N.push(R));
        } else
          N = {
            lane: R,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, H === null ? (O = H = N, w = Z) : H = H.next = N, h |= R;
        if (_ = _.next, _ === null) {
          if (_ = o.shared.pending, _ === null)
            break;
          N = _, _ = N.next, N.next = null, o.lastBaseUpdate = N, o.shared.pending = null;
        }
      } while (!0);
      H === null && (w = Z), o.baseState = w, o.firstBaseUpdate = O, o.lastBaseUpdate = H, s === null && (o.shared.lanes = 0), di |= h, e.lanes = h, e.memoizedState = Z;
    }
  }
  function ad(e, t) {
    if (typeof e != "function")
      throw Error(u(191, e));
    e.call(t);
  }
  function id(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        ad(n[e], t);
  }
  var ri = tn(null), Lo = tn(0);
  function ld(e, t) {
    e = Ya, Ve(Lo, e), Ve(ri, t), Ya = e | t.baseLanes;
  }
  function Ks() {
    Ve(Lo, Ya), Ve(ri, ri.current);
  }
  function Js() {
    Ya = Lo.current, st(ri), st(Lo);
  }
  var jt = tn(null), Gt = null;
  function ui(e) {
    var t = e.alternate;
    Ve(Nt, Nt.current & 1), Ve(jt, e), Gt === null && (t === null || ri.current !== null || t.memoizedState !== null) && (Gt = e);
  }
  function Is(e) {
    Ve(Nt, Nt.current), Ve(jt, e), Gt === null && (Gt = e);
  }
  function rd(e) {
    e.tag === 22 ? (Ve(Nt, Nt.current), Ve(jt, e), Gt === null && (Gt = e)) : oi();
  }
  function oi() {
    Ve(Nt, Nt.current), Ve(jt, jt.current);
  }
  function _n(e) {
    st(jt), Gt === e && (Gt = null), st(Nt);
  }
  var Nt = tn(0);
  function Wr(e, t) {
    Ve(jt, jt.current), Ve(Nt, t);
  }
  function Ws(e) {
    st(Nt), st(jt), Gt === e && (Gt = null);
  }
  function Bo(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || _1(n) || b1(n)))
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
  var Ha = 0, xe = null, Ze = null, bt = null, Do = !1, Fl = !1, Ji = !1, jo = 0, Pr = 0, Vl = null, sp = 0;
  function dt() {
    throw Error(u(321));
  }
  function Ps(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!vn(e[n], t[n])) return !1;
    return !0;
  }
  function $s(e, t, n, i, o, s) {
    return Ha = s, xe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, fe.H = e === null || e.memoizedState === null ? Gd : Xd, Ji = !1, s = n(i, o), Ji = !1, Fl && (s = od(
      t,
      n,
      i,
      o
    )), ud(e), s;
  }
  function ud(e) {
    fe.H = Yo;
    var t = Ze !== null && Ze.next !== null;
    if (Ha = 0, bt = Ze = xe = null, Do = !1, Pr = 0, Vl = null, t) throw Error(u(300));
    e === null || xt || (e = e.dependencies, e !== null && To(e) && (xt = !0));
  }
  function od(e, t, n, i) {
    xe = e;
    var o = 0;
    do {
      if (Fl && (Vl = null), Pr = 0, Fl = !1, 25 <= o) throw Error(u(301));
      if (o += 1, bt = Ze = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      fe.H = vp, s = t(n, i);
    } while (Fl);
    return s;
  }
  function fp() {
    var e = fe.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? $r(t) : t, e = e.useState()[0], (Ze !== null ? Ze.memoizedState : null) !== e && (xe.flags |= 1024), t;
  }
  function e0() {
    var e = jo !== 0;
    return jo = 0, e;
  }
  function t0(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function n0(e) {
    if (Do) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Do = !1;
    }
    Ha = 0, bt = Ze = xe = null, Fl = !1, Pr = jo = 0, Vl = null;
  }
  function It() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return bt === null ? xe.memoizedState = bt = e : bt = bt.next = e, bt;
  }
  function yt() {
    if (Ze === null) {
      var e = xe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ze.next;
    var t = bt === null ? xe.memoizedState : bt.next;
    if (t !== null)
      bt = t, Ze = e;
    else {
      if (e === null)
        throw xe.alternate === null ? Error(u(467)) : Error(u(310));
      Ze = e, e = {
        memoizedState: Ze.memoizedState,
        baseState: Ze.baseState,
        baseQueue: Ze.baseQueue,
        queue: Ze.queue,
        next: null
      }, bt === null ? xe.memoizedState = bt = e : bt = bt.next = e;
    }
    return bt;
  }
  function No() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function $r(e) {
    var t = Pr;
    return Pr += 1, Vl === null && (Vl = []), e = P2(Vl, e, t), t = xe, (bt === null ? t.memoizedState : bt.next) === null && (t = t.alternate, fe.H = t === null || t.memoizedState === null ? Gd : Xd), e;
  }
  function ko(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return $r(e);
      if (e.$$typeof === J) return;
      if (e.$$typeof === ae) return Dt(e);
    }
    throw Error(u(438, String(e)));
  }
  function a0(e) {
    var t = null, n = xe.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var i = xe.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = No(), xe.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), i = 0; i < e; i++)
        n[i] = Ot;
    return t.index++, n;
  }
  function Ua(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ho(e) {
    var t = yt();
    return i0(t, Ze, e);
  }
  function i0(e, t, n) {
    var i = e.queue;
    if (i === null) throw Error(u(311));
    i.lastRenderedReducer = n;
    var o = e.baseQueue, s = i.pending;
    if (s !== null) {
      if (o !== null) {
        var h = o.next;
        o.next = s.next, s.next = h;
      }
      t.baseQueue = o = s, i.pending = null;
    }
    if (s = e.baseState, o === null) e.memoizedState = s;
    else {
      t = o.next;
      var _ = h = null, w = null, O = t, H = !1;
      do {
        var Z = O.lane & -536870913;
        if (Z !== O.lane ? (Oe & Z) === Z : (Ha & Z) === Z) {
          var R = O.revertLane;
          if (R === 0)
            w !== null && (w = w.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), Z === Xi && (H = !0);
          else if ((Ha & R) === R) {
            O = O.next, R === Xi && (H = !0);
            continue;
          } else
            Z = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, w === null ? (_ = w = Z, h = s) : w = w.next = Z, xe.lanes |= R, di |= R;
          Z = O.action, Ji && n(s, Z), s = O.hasEagerState ? O.eagerState : n(s, Z);
        } else
          R = {
            lane: Z,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, w === null ? (_ = w = R, h = s) : w = w.next = R, xe.lanes |= Z, di |= Z;
        O = O.next;
      } while (O !== null && O !== t);
      if (w === null ? h = s : w.next = _, !vn(s, e.memoizedState) && (xt = !0, H && (n = kl, n !== null)))
        throw n;
      e.memoizedState = s, e.baseState = h, e.baseQueue = w, i.lastRenderedState = s;
    }
    return o === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function l0(e) {
    var t = yt(), n = t.queue;
    if (n === null) throw Error(u(311));
    n.lastRenderedReducer = e;
    var i = n.dispatch, o = n.pending, s = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var h = o = o.next;
      do
        s = e(s, h.action), h = h.next;
      while (h !== o);
      vn(s, t.memoizedState) || (xt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
    }
    return [s, i];
  }
  function cd(e, t, n) {
    var i = xe, o = yt(), s = we;
    if (s) {
      if (n === void 0) throw Error(u(407));
      n = n();
    } else n = t();
    var h = !vn(
      (Ze || o).memoizedState,
      n
    );
    if (h && (o.memoizedState = n, xt = !0), o = o.queue, o0(dd.bind(null, i, o, e), [
      e
    ]), e = o.getSnapshot !== t || h || bt !== null && (bt.memoizedState.tag & 1) !== 0, Yl(
      e ? 9 : 8,
      { destroy: void 0 },
      fd.bind(null, i, o, n, t),
      null
    ), e) {
      if (i.flags |= 2048, Je === null) throw Error(u(349));
      s || (Ha & 127) !== 0 || sd(i, t, n);
    }
    return n;
  }
  function sd(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = xe.updateQueue, t === null ? (t = No(), xe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function fd(e, t, n, i) {
    t.value = n, t.getSnapshot = i, md(t) && hd(e);
  }
  function dd(e, t, n) {
    return n(function() {
      md(t) && hd(e);
    });
  }
  function md(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !vn(e, n);
    } catch {
      return !0;
    }
  }
  function hd(e) {
    var t = Hi(e, 2);
    t !== null && sn(t, e, 2);
  }
  function r0(e) {
    var t = It();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Ji) {
        Yt(!0);
        try {
          n();
        } finally {
          Yt(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ua,
      lastRenderedState: e
    }, t;
  }
  function pd(e, t, n, i) {
    return e.baseState = n, i0(
      e,
      Ze,
      typeof i == "function" ? i : Ua
    );
  }
  function dp(e, t, n, i, o) {
    if (Vo(e)) throw Error(u(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(h) {
          s.listeners.push(h);
        }
      };
      fe.T !== null ? n(!0) : s.isTransition = !1, i(s), n = t.pending, n === null ? (s.next = t.pending = s, gd(t, s)) : (s.next = n.next, t.pending = n.next = s);
    }
  }
  function gd(e, t) {
    var n = t.action, i = t.payload, o = e.state;
    if (t.isTransition) {
      var s = fe.T, h = {};
      h.types = s !== null ? s.types : null, fe.T = h;
      try {
        var _ = n(o, i), w = fe.S;
        w !== null && w(h, _), yd(e, t, _);
      } catch (O) {
        u0(e, t, O);
      } finally {
        s !== null && h.types !== null && (s.types = h.types), fe.T = s;
      }
    } else
      try {
        s = n(o, i), yd(e, t, s);
      } catch (O) {
        u0(e, t, O);
      }
  }
  function yd(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(i) {
        vd(e, t, i);
      },
      function(i) {
        return u0(e, t, i);
      }
    ) : vd(e, t, n);
  }
  function vd(e, t, n) {
    t.status = "fulfilled", t.value = n, _d(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, gd(e, n)));
  }
  function u0(e, t, n) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = n, _d(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function _d(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function bd(e, t) {
    return t;
  }
  function xd(e, t) {
    if (we) {
      var n = Je.formState;
      if (n !== null) {
        e: {
          var i = xe;
          if (we) {
            if (Pe) {
              t: {
                for (var o = Pe, s = Vn; o.nodeType !== 8; ) {
                  if (!s) {
                    o = null;
                    break t;
                  }
                  if (o = Gn(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break t;
                  }
                }
                s = o.data, o = s === "F!" || s === "F" ? o : null;
              }
              if (o) {
                Pe = Gn(
                  o.nextSibling
                ), i = o.data === "F!";
                break e;
              }
            }
            ei(i);
          }
          i = !1;
        }
        i && (t = n[0]);
      }
    }
    return n = It(), n.memoizedState = n.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: bd,
      lastRenderedState: t
    }, n.queue = i, n = Fd.bind(
      null,
      xe,
      i
    ), i.dispatch = n, i = r0(!1), s = m0.bind(
      null,
      xe,
      !1,
      i.queue
    ), i = It(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = o, n = dp.bind(
      null,
      xe,
      o,
      s,
      n
    ), o.dispatch = n, i.memoizedState = e, [t, n, !1];
  }
  function Cd(e) {
    var t = yt();
    return Sd(t, Ze, e);
  }
  function Sd(e, t, n) {
    if (t = i0(
      e,
      t,
      bd
    )[0], e = Ho(Ua)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = $r(t);
      } catch (h) {
        throw h === Hl ? Eo : h;
      }
    else i = t;
    t = yt();
    var o = t.queue, s = o.dispatch;
    return n !== t.memoizedState && (xe.flags |= 2048, Yl(
      9,
      { destroy: void 0 },
      mp.bind(null, o, n),
      null
    )), [i, s, e];
  }
  function mp(e, t) {
    e.action = t;
  }
  function wd(e) {
    var t = yt(), n = Ze;
    if (n !== null)
      return Sd(t, n, e);
    yt(), t = t.memoizedState, n = yt();
    var i = n.queue.dispatch;
    return n.memoizedState = e, [t, i, !1];
  }
  function Yl(e, t, n, i) {
    return e = { tag: e, create: n, deps: i, inst: t, next: null }, t = xe.updateQueue, t === null && (t = No(), xe.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (i = n.next, n.next = e, e.next = i, t.lastEffect = e), e;
  }
  function Td() {
    return yt().memoizedState;
  }
  function Uo(e, t, n, i) {
    var o = It();
    xe.flags |= e, o.memoizedState = Yl(
      1 | t,
      { destroy: void 0 },
      n,
      i === void 0 ? null : i
    );
  }
  function Fo(e, t, n, i) {
    var o = yt();
    i = i === void 0 ? null : i;
    var s = o.memoizedState.inst;
    Ze !== null && i !== null && Ps(i, Ze.memoizedState.deps) ? o.memoizedState = Yl(t, s, n, i) : (xe.flags |= e, o.memoizedState = Yl(
      1 | t,
      s,
      n,
      i
    ));
  }
  function zd(e, t) {
    Uo(8390656, 8, e, t);
  }
  function o0(e, t) {
    Fo(2048, 8, e, t);
  }
  function hp(e) {
    xe.flags |= 4;
    var t = xe.updateQueue;
    if (t === null)
      t = No(), xe.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Ad(e) {
    var t = yt().memoizedState;
    return hp({ ref: t, nextImpl: e }), function() {
      if ((ke & 2) !== 0) throw Error(u(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ed(e, t) {
    return Fo(4, 2, e, t);
  }
  function Rd(e, t) {
    return Fo(4, 4, e, t);
  }
  function Md(e, t) {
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
  function Od(e, t, n) {
    n = n != null ? n.concat([e]) : null, Fo(4, 4, Md.bind(null, t, e), n);
  }
  function c0() {
  }
  function Ld(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    return t !== null && Ps(t, i[1]) ? i[0] : (n.memoizedState = [e, t], e);
  }
  function Bd(e, t) {
    var n = yt();
    t = t === void 0 ? null : t;
    var i = n.memoizedState;
    if (t !== null && Ps(t, i[1]))
      return i[0];
    if (i = e(), Ji) {
      Yt(!0);
      try {
        e();
      } finally {
        Yt(!1);
      }
    }
    return n.memoizedState = [i, t], i;
  }
  function s0(e, t, n) {
    return n === void 0 || (Ha & 1073741824) !== 0 && (Oe & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = G4(), xe.lanes |= e, di |= e, n);
  }
  function Dd(e, t, n, i) {
    return vn(n, t) ? n : ri.current !== null ? (e = s0(e, n, i), vn(e, t) || (xt = !0), e) : (Ha & 106) === 0 || (Ha & 1073741824) !== 0 && (Oe & 261930) === 0 ? (xt = !0, e.memoizedState = n) : (e = G4(), xe.lanes |= e, di |= e, t);
  }
  function jd(e, t, n, i, o) {
    var s = pe.p;
    pe.p = s !== 0 && 8 > s ? s : 8;
    var h = fe.T, _ = {};
    _.types = h !== null ? h.types : null, fe.T = _, m0(e, !1, t, n);
    try {
      var w = o(), O = fe.S;
      if (O !== null && O(_, w), w !== null && typeof w == "object" && typeof w.then == "function") {
        var H = cp(
          w,
          i
        );
        eu(
          e,
          t,
          H,
          Sn(e)
        );
      } else
        eu(
          e,
          t,
          i,
          Sn(e)
        );
    } catch (Z) {
      eu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Z },
        Sn()
      );
    } finally {
      pe.p = s, h !== null && _.types !== null && (h.types = _.types), fe.T = h;
    }
  }
  function pp() {
  }
  function f0(e, t, n, i) {
    if (e.tag !== 5) throw Error(u(476));
    var o = Nd(e).queue;
    jd(
      e,
      o,
      t,
      Dn,
      n === null ? pp : function() {
        return kd(e), n(i);
      }
    );
  }
  function Nd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Dn,
      baseState: Dn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ua,
        lastRenderedState: Dn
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
        lastRenderedReducer: Ua,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function kd(e) {
    var t = Nd(e);
    t.next === null && (t = e.alternate.memoizedState), eu(
      e,
      t.next.queue,
      {},
      Sn()
    );
  }
  function d0() {
    return Dt(ur);
  }
  function Hd() {
    return yt().memoizedState;
  }
  function Ud() {
    return yt().memoizedState;
  }
  function gp(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Sn();
          e = ii(n);
          var i = li(t, e, n);
          i !== null && (sn(i, t, n), Kr(i, t, n)), t = { cache: Fs() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function yp(e, t, n) {
    var i = Sn();
    n = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vo(e) ? Vd(t, n) : (n = Os(e, t, n, i), n !== null && (sn(n, e, i), Yd(n, t, i)));
  }
  function Fd(e, t, n) {
    var i = Sn();
    eu(e, t, n, i);
  }
  function eu(e, t, n, i) {
    var o = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Vo(e)) Vd(t, o);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var h = t.lastRenderedState, _ = s(h, n);
          if (o.hasEagerState = !0, o.eagerState = _, vn(_, h))
            return vo(e, t, o, 0), Je === null && yo(), !1;
        } catch {
        } finally {
        }
      if (n = Os(e, t, o, i), n !== null)
        return sn(n, e, i), Yd(n, t, i), !0;
    }
    return !1;
  }
  function m0(e, t, n, i) {
    if (i = {
      lane: 2,
      revertLane: a1(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vo(e)) {
      if (t) throw Error(u(479));
    } else
      t = Os(
        e,
        n,
        i,
        2
      ), t !== null && sn(t, e, 2);
  }
  function Vo(e) {
    var t = e.alternate;
    return e === xe || t !== null && t === xe;
  }
  function Vd(e, t) {
    Fl = Do = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Yd(e, t, n) {
    if ((n & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, n |= i, t.lanes = n, Gf(e, n);
    }
  }
  var Yo = {
    readContext: Dt,
    use: ko,
    useCallback: dt,
    useContext: dt,
    useEffect: dt,
    useImperativeHandle: dt,
    useLayoutEffect: dt,
    useInsertionEffect: dt,
    useMemo: dt,
    useReducer: dt,
    useRef: dt,
    useState: dt,
    useDebugValue: dt,
    useDeferredValue: dt,
    useTransition: dt,
    useSyncExternalStore: dt,
    useId: dt,
    useHostTransitionStatus: dt,
    useFormState: dt,
    useActionState: dt,
    useOptimistic: dt,
    useMemoCache: dt,
    useCacheRefresh: dt,
    useEffectEvent: dt
  }, Gd = {
    readContext: Dt,
    use: ko,
    useCallback: function(e, t) {
      return It().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: Dt,
    useEffect: zd,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Uo(
        4194308,
        4,
        Md.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Uo(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Uo(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = It();
      t = t === void 0 ? null : t;
      var i = e();
      if (Ji) {
        Yt(!0);
        try {
          e();
        } finally {
          Yt(!1);
        }
      }
      return n.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, n) {
      var i = It();
      if (n !== void 0) {
        var o = n(t);
        if (Ji) {
          Yt(!0);
          try {
            n(t);
          } finally {
            Yt(!1);
          }
        }
      } else o = t;
      return i.memoizedState = i.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, i.queue = e, e = e.dispatch = yp.bind(
        null,
        xe,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = It();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = r0(e);
      var t = e.queue, n = Fd.bind(null, xe, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: c0,
    useDeferredValue: function(e, t) {
      var n = It();
      return s0(n, e, t);
    },
    useTransition: function() {
      var e = r0(!1);
      return e = jd.bind(
        null,
        xe,
        e.queue,
        !0,
        !1
      ), It().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var i = xe, o = It();
      if (we) {
        if (n === void 0)
          throw Error(u(407));
        n = n();
      } else {
        if (n = t(), Je === null)
          throw Error(u(349));
        (Oe & 127) !== 0 || sd(i, t, n);
      }
      o.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return o.queue = s, zd(dd.bind(null, i, s, e), [
        e
      ]), i.flags |= 2048, Yl(
        9,
        { destroy: void 0 },
        fd.bind(
          null,
          i,
          s,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = It(), t = Je.identifierPrefix;
      if (we) {
        var n = fa, i = sa;
        n = (i & ~(1 << 32 - Lt(i) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = jo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = sp++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: d0,
    useFormState: xd,
    useActionState: xd,
    useOptimistic: function(e) {
      var t = It();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = m0.bind(
        null,
        xe,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: a0,
    useCacheRefresh: function() {
      return It().memoizedState = gp.bind(
        null,
        xe
      );
    },
    useEffectEvent: function(e) {
      var t = It(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((ke & 2) !== 0)
          throw Error(u(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Xd = {
    readContext: Dt,
    use: ko,
    useCallback: Ld,
    useContext: Dt,
    useEffect: o0,
    useImperativeHandle: Od,
    useInsertionEffect: Ed,
    useLayoutEffect: Rd,
    useMemo: Bd,
    useReducer: Ho,
    useRef: Td,
    useState: function() {
      return Ho(Ua);
    },
    useDebugValue: c0,
    useDeferredValue: function(e, t) {
      var n = yt();
      return Dd(
        n,
        Ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ho(Ua)[0], t = yt().memoizedState;
      return [
        typeof e == "boolean" ? e : $r(e),
        t
      ];
    },
    useSyncExternalStore: cd,
    useId: Hd,
    useHostTransitionStatus: d0,
    useFormState: Cd,
    useActionState: Cd,
    useOptimistic: function(e, t) {
      var n = yt();
      return pd(n, Ze, e, t);
    },
    useMemoCache: a0,
    useCacheRefresh: Ud,
    useEffectEvent: Ad
  }, vp = {
    readContext: Dt,
    use: ko,
    useCallback: Ld,
    useContext: Dt,
    useEffect: o0,
    useImperativeHandle: Od,
    useInsertionEffect: Ed,
    useLayoutEffect: Rd,
    useMemo: Bd,
    useReducer: l0,
    useRef: Td,
    useState: function() {
      return l0(Ua);
    },
    useDebugValue: c0,
    useDeferredValue: function(e, t) {
      var n = yt();
      return Ze === null ? s0(n, e, t) : Dd(
        n,
        Ze.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = l0(Ua)[0], t = yt().memoizedState;
      return [
        typeof e == "boolean" ? e : $r(e),
        t
      ];
    },
    useSyncExternalStore: cd,
    useId: Hd,
    useHostTransitionStatus: d0,
    useFormState: wd,
    useActionState: wd,
    useOptimistic: function(e, t) {
      var n = yt();
      return Ze !== null ? pd(n, Ze, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: a0,
    useCacheRefresh: Ud,
    useEffectEvent: Ad
  };
  function h0(e, t, n, i) {
    t = e.memoizedState, n = n(i, t), n = n == null ? t : k({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var p0 = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var i = Sn(), o = ii(i);
      o.payload = t, n != null && (o.callback = n), t = li(e, o, i), t !== null && (sn(t, e, i), Kr(t, e, i));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var i = Sn(), o = ii(i);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = li(e, o, i), t !== null && (sn(t, e, i), Kr(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Sn(), i = ii(n);
      i.tag = 2, t != null && (i.callback = t), t = li(e, i, n), t !== null && (sn(t, e, n), Kr(t, e, n));
    }
  };
  function Zd(e, t, n, i, o, s, h) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, s, h) : t.prototype && t.prototype.isPureReactComponent ? !Fr(n, i) || !Fr(o, s) : !0;
  }
  function Qd(e, t, n, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, i), t.state !== e && p0.enqueueReplaceState(t, t.state, null);
  }
  function Ii(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var i in t)
        i !== "ref" && (n[i] = t[i]);
    }
    if (e = e.defaultProps) {
      n === t && (n = k({}, n));
      for (var o in e)
        n[o] === void 0 && (n[o] = e[o]);
    }
    return n;
  }
  function qd(e) {
    go(e);
  }
  function Kd(e) {
    console.error(e);
  }
  function Jd(e) {
    go(e);
  }
  function Go(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Id(e, t, n) {
    try {
      var i = e.onCaughtError;
      i(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function g0(e, t, n) {
    return n = ii(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Go(e, t);
    }, n;
  }
  function Wd(e) {
    return e = ii(e), e.tag = 3, e;
  }
  function Pd(e, t, n, i) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var s = i.value;
      e.payload = function() {
        return o(s);
      }, e.callback = function() {
        Id(t, n, i);
      };
    }
    var h = n.stateNode;
    h !== null && typeof h.componentDidCatch == "function" && (e.callback = function() {
      Id(t, n, i), typeof o != "function" && (mi === null ? mi = /* @__PURE__ */ new Set([this]) : mi.add(this));
      var _ = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function _p(e, t, n, i, o) {
    if (n.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = n.alternate, t !== null && Yi(
        t,
        n,
        o,
        !0
      ), n = jt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Gt === null ? sc() : n.alternate === null && mt === 0 && (mt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, i === Ro ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), e1(e, i, o)), !1;
          case 22:
            return n.flags |= 65536, i === Ro ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), e1(e, i, o)), !1;
        }
        throw Error(u(435, n.tag));
      }
      return e1(e, i, o), sc(), !1;
    }
    if (we)
      return t = jt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, i !== Ns && (e = Error(u(422), { cause: i }), Gr(Hn(e, n)))) : (i !== Ns && (t = Error(u(423), {
        cause: i
      }), Gr(
        Hn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, i = Hn(i, n), o = g0(
        e.stateNode,
        i,
        o
      ), Qs(e, o), mt !== 4 && (mt = 2)), !1;
    var s = Error(u(520), { cause: i });
    if (s = Hn(s, n), ou === null ? ou = [s] : ou.push(s), mt !== 4 && (mt = 2), t === null) return !0;
    i = Hn(i, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = g0(n.stateNode, i, e), Qs(n, e), !1;
        case 1:
          if (t = n.type, s = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (mi === null || !mi.has(s))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = Wd(o), Pd(
              o,
              e,
              n,
              i
            ), Qs(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var y0 = Error(u(461)), xt = !1;
  function wt(e, t, n, i) {
    t.child = e === null ? nd(t, null, n, i) : Ki(
      t,
      e.child,
      n,
      i
    );
  }
  function $d(e, t, n, i, o) {
    n = n.render;
    var s = t.ref;
    if ("ref" in i) {
      var h = {};
      for (var _ in i)
        _ !== "ref" && (h[_] = i[_]);
    } else h = i;
    return Gi(t), i = $s(
      e,
      t,
      n,
      h,
      s,
      o
    ), _ = e0(), e !== null && !xt ? (t0(e, t, o), Fa(e, t, o)) : (we && _ && Co(t), t.flags |= 1, wt(e, t, i, o), t.child);
  }
  function e4(e, t, n, i, o) {
    if (e === null) {
      var s = n.type;
      return typeof s == "function" && !Ls(s) && s.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = s, t4(
        e,
        t,
        s,
        i,
        o
      )) : (e = bo(
        n.type,
        null,
        i,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !T0(e, o)) {
      var h = s.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Fr, n(h, i) && e.ref === t.ref)
        return Fa(e, t, o);
    }
    return t.flags |= 1, e = Da(s, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function t4(e, t, n, i, o) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Fr(s, i) && e.ref === t.ref)
        if (xt = !1, t.pendingProps = i = s, T0(e, o))
          (e.flags & 131072) !== 0 && (xt = !0);
        else
          return t.lanes = e.lanes, Fa(e, t, o);
    }
    return v0(
      e,
      t,
      n,
      i,
      o
    );
  }
  function n4(e, t, n, i) {
    var o = i.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | n : n, e !== null) {
          for (i = t.child = e.child, o = 0; i !== null; )
            o = o | i.lanes | i.childLanes, i = i.sibling;
          i = o & ~s;
        } else i = 0, t.child = null;
        return a4(
          e,
          t,
          s,
          n,
          i
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Ao(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? ld(t, s) : Ks(), rd(t);
      else
        return i = t.lanes = 536870912, a4(
          e,
          t,
          s !== null ? s.baseLanes | n : n,
          n,
          i
        );
    } else
      s !== null ? (Ao(t, s.cachePool), ld(t, s), oi(), t.memoizedState = null) : (e !== null && Ao(t, null), Ks(), oi());
    return wt(e, t, o, n), t.child;
  }
  function tu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function a4(e, t, n, i, o) {
    var s = Ys();
    return s = s === null ? null : { parent: _t._currentValue, pool: s }, t.memoizedState = {
      baseLanes: n,
      cachePool: s
    }, e !== null && Ao(t, null), Ks(), rd(t), e !== null && Yi(e, t, i, !0), t.childLanes = o, null;
  }
  function Xo(e, t) {
    return t = Zo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function i4(e, t, n) {
    return Ki(t, e.child, null, n), e = Xo(t, t.pendingProps), e.flags |= 2, _n(t), t.memoizedState = null, e;
  }
  function bp(e, t, n) {
    var i = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (i.mode === "hidden")
          return e = Xo(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, tu(null, e);
        if (Is(t), (e = Pe) ? (e = M3(
          e,
          Vn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pa !== null ? { id: sa, overflow: fa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = V2(e), n.return = t, t.child = n, zt = t, Pe = null)) : e = null, e === null) throw ei(t);
        return t.lanes = 536870912, null;
      }
      return Xo(t, i);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var h = s.dehydrated;
      if (Is(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = i4(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(u(558));
      else if (xt || Yi(e, t, n, !1), o = (n & e.childLanes) !== 0, xt || o) {
        if (ri.current === null) {
          if (i = Je, i !== null && (h = Xf(i, n), h !== 0 && h !== s.retryLane))
            throw s.retryLane = h, Hi(e, h), sn(i, e, h), y0;
          sc();
        }
        t = i4(
          e,
          t,
          n
        );
      } else
        e = s.treeContext, Pe = Gn(h.nextSibling), zt = t, we = !0, $a = null, Vn = !1, e !== null && X2(t, e), t = Xo(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Da(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Gl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(u(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function v0(e, t, n, i, o) {
    return Gi(t), n = $s(
      e,
      t,
      n,
      i,
      void 0,
      o
    ), i = e0(), e !== null && !xt ? (t0(e, t, o), Fa(e, t, o)) : (we && i && Co(t), t.flags |= 1, wt(e, t, n, o), t.child);
  }
  function l4(e, t, n, i, o, s) {
    return Gi(t), t.updateQueue = null, n = od(
      t,
      i,
      n,
      o
    ), ud(e), i = e0(), e !== null && !xt ? (t0(e, t, s), Fa(e, t, s)) : (we && i && Co(t), t.flags |= 1, wt(e, t, n, s), t.child);
  }
  function r4(e, t, n, i, o) {
    if (Gi(t), t.stateNode === null) {
      var s = Bl, h = n.contextType;
      typeof h == "object" && h !== null && (s = Dt(h)), s = new n(i, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = p0, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = i, s.state = t.memoizedState, s.refs = {}, Xs(t), h = n.contextType, s.context = typeof h == "object" && h !== null ? Dt(h) : Bl, s.state = t.memoizedState, h = n.getDerivedStateFromProps, typeof h == "function" && (h0(
        t,
        n,
        h,
        i
      ), s.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (h = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), h !== s.state && p0.enqueueReplaceState(s, s.state, null), Ir(t, i, s, o), Jr(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      s = t.stateNode;
      var _ = t.memoizedProps, w = Ii(n, _);
      s.props = w;
      var O = s.context, H = n.contextType;
      h = Bl, typeof H == "object" && H !== null && (h = Dt(H));
      var Z = n.getDerivedStateFromProps;
      H = typeof Z == "function" || typeof s.getSnapshotBeforeUpdate == "function", _ = t.pendingProps !== _, H || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (_ || O !== h) && Qd(
        t,
        s,
        i,
        h
      ), ai = !1;
      var R = t.memoizedState;
      s.state = R, Ir(t, i, s, o), Jr(), O = t.memoizedState, _ || R !== O || ai ? (typeof Z == "function" && (h0(
        t,
        n,
        Z,
        i
      ), O = t.memoizedState), (w = ai || Zd(
        t,
        n,
        w,
        i,
        R,
        O,
        h
      )) ? (H || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = O), s.props = i, s.state = O, s.context = h, i = w) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      s = t.stateNode, Zs(e, t), h = t.memoizedProps, H = Ii(n, h), s.props = H, Z = t.pendingProps, R = s.context, O = n.contextType, w = Bl, typeof O == "object" && O !== null && (w = Dt(O)), _ = n.getDerivedStateFromProps, (O = typeof _ == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (h !== Z || R !== w) && Qd(
        t,
        s,
        i,
        w
      ), ai = !1, R = t.memoizedState, s.state = R, Ir(t, i, s, o), Jr();
      var N = t.memoizedState;
      h !== Z || R !== N || ai || e !== null && e.dependencies !== null && To(e.dependencies) ? (typeof _ == "function" && (h0(
        t,
        n,
        _,
        i
      ), N = t.memoizedState), (H = ai || Zd(
        t,
        n,
        H,
        i,
        R,
        N,
        w
      ) || e !== null && e.dependencies !== null && To(e.dependencies)) ? (O || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, N, w), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        i,
        N,
        w
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = N), s.props = i, s.state = N, s.context = w, i = H) : (typeof s.componentDidUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return s = i, Gl(e, t), i = (t.flags & 128) !== 0, s || i ? (s = t.stateNode, n = i && typeof n.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && i ? (t.child = Ki(
      t,
      e.child,
      null,
      o
    ), t.child = Ki(
      t,
      null,
      n,
      o
    )) : wt(e, t, n, o), t.memoizedState = s.state, e = t.child) : e = Fa(
      e,
      t,
      o
    ), e;
  }
  function u4(e, t, n, i) {
    return Fi(), t.flags |= 256, wt(e, t, n, i), t.child;
  }
  var _0 = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function b0(e) {
    return { baseLanes: e, cachePool: I2() };
  }
  function x0(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Cn), e;
  }
  function o4(e, t, n) {
    var i = t.pendingProps, o = !1, s = (t.flags & 128) !== 0, h;
    if ((h = s) || (h = e !== null && e.memoizedState === null ? !1 : (Nt.current & 2) !== 0), h && (o = !0, t.flags &= -129), h = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (o ? ui(t) : oi(), (e = Pe) ? (e = M3(
          e,
          Vn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Pa !== null ? { id: sa, overflow: fa } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = V2(e), n.return = t, t.child = n, zt = t, Pe = null)) : e = null, e === null) throw ei(t);
        return b1(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = i.children, i = i.fallback, o ? (oi(), o = t.mode, s = Zo(
        { mode: "hidden", children: s },
        o
      ), i = Ui(
        i,
        o,
        n,
        null
      ), s.return = t, i.return = t, s.sibling = i, t.child = s, i = t.child, i.memoizedState = b0(n), i.childLanes = x0(
        e,
        h,
        n
      ), t.memoizedState = _0, tu(null, i)) : (ui(t), C0(t, s));
    }
    var _ = e.memoizedState;
    if (_ !== null) {
      var w = _.dehydrated;
      if (w !== null)
        return xp(
          e,
          t,
          s,
          h,
          i,
          w,
          _,
          n
        );
    }
    return o ? (oi(), o = i.fallback, s = t.mode, _ = e.child, w = _.sibling, i = Da(_, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = _.subtreeFlags & 1206910976, w !== null ? o = Da(w, o) : (o = Ui(
      o,
      s,
      n,
      null
    ), o.flags |= 2), o.return = t, i.return = t, i.sibling = o, t.child = i, tu(null, i), i = t.child, o = e.child.memoizedState, o === null ? o = b0(n) : (s = o.cachePool, s !== null ? (_ = _t._currentValue, s = s.parent !== _ ? { parent: _, pool: _ } : s) : s = I2(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: s
    }), i.memoizedState = o, i.childLanes = x0(
      e,
      h,
      n
    ), t.memoizedState = _0, tu(e.child, i)) : (ui(t), n = e.child, e = n.sibling, n = Da(n, {
      mode: "visible",
      children: i.children
    }), n.return = t, n.sibling = null, e !== null && (h = t.deletions, h === null ? (t.deletions = [e], t.flags |= 16) : h.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function C0(e, t) {
    return t = Zo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Zo(e, t) {
    return e = rn(22, e, null, t), e.lanes = 0, e;
  }
  function Qo(e, t, n) {
    return Ki(t, e.child, null, n), e = C0(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function xp(e, t, n, i, o, s, h, _) {
    if (n)
      return t.flags & 256 ? (ui(t), t.flags &= -257, Qo(
        e,
        t,
        _
      )) : t.memoizedState !== null ? (oi(), t.child = e.child, t.flags |= 128, null) : (oi(), s = o.fallback, h = t.mode, o = Zo(
        { mode: "visible", children: o.children },
        h
      ), s = Ui(
        s,
        h,
        _,
        null
      ), s.flags |= 2, o.return = t, s.return = t, o.sibling = s, t.child = o, Ki(t, e.child, null, _), o = t.child, o.memoizedState = b0(_), o.childLanes = x0(
        e,
        i,
        _
      ), t.memoizedState = _0, tu(null, o));
    if (ui(t), b1(s)) {
      if (i = s.nextSibling && s.nextSibling.dataset, i) var w = i.dgst;
      return i = w, i !== "" && (o = Error(u(419)), o.stack = "", o.digest = i, Gr({ value: o, source: null, stack: null })), Qo(
        e,
        t,
        _
      );
    }
    if (xt || Yi(e, t, _, !1), i = (_ & e.childLanes) !== 0, xt || i) {
      if (ri.current !== null)
        return Qo(
          e,
          t,
          _
        );
      if (i = Je, i !== null && (o = Xf(
        i,
        _
      ), o !== 0 && o !== h.retryLane))
        throw h.retryLane = o, Hi(e, o), sn(i, e, o), y0;
      return _1(s) || sc(), Qo(
        e,
        t,
        _
      );
    }
    return _1(s) ? (t.flags |= 192, t.child = e.child, null) : (e = h.treeContext, Pe = Gn(s.nextSibling), zt = t, we = !0, $a = null, Vn = !1, e !== null && X2(t, e), t = C0(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function c4(e, t, n) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), wo(e.return, t, n);
  }
  function s4(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Bo(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function qo(e, t, n, i, o, s) {
    var h = e.memoizedState;
    h === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: n,
      tailMode: o,
      treeForkCount: s
    } : (h.isBackwards = t, h.rendering = null, h.renderingStartTime = 0, h.last = i, h.tail = n, h.tailMode = o, h.treeForkCount = s);
  }
  function S0(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function w0(e, t, n) {
    var i = t.pendingProps, o = i.revealOrder, s = i.tail;
    i = i.children;
    var h = Nt.current;
    if (t.flags & 128)
      return Wr(t, h), null;
    var _ = (h & 2) !== 0;
    if (_ ? (h = h & 1 | 2, t.flags |= 128) : h &= 1, Wr(t, h), o === "backwards" && e !== null ? (S0(e), wt(e, t, i, n), S0(e)) : wt(e, t, i, n), i = we ? Yr : 0, !_ && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && c4(e, n, t);
        else if (e.tag === 19)
          c4(e, n, t);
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
    switch (o) {
      case "backwards":
        n = s4(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, S0(t)), qo(
          t,
          !0,
          o,
          null,
          s,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && Bo(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        qo(
          t,
          !0,
          n,
          null,
          s,
          i
        );
        break;
      case "together":
        qo(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = s4(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), qo(
          t,
          !1,
          o,
          n,
          s,
          i
        );
    }
    return t.child;
  }
  function f4(e, t, n) {
    var i = t.pendingProps;
    return ti(t, t.type, i.value), wt(e, t, i.children, n), t.child;
  }
  function Fa(e, t, n) {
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
      for (e = t.child, n = Da(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Da(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function T0(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && To(e)));
  }
  function Cp(e, t, n) {
    switch (t.tag) {
      case 3:
        pl(t, t.stateNode.containerInfo), ti(t, _t, e.memoizedState.cache), Fi();
        break;
      case 27:
      case 5:
        za(t);
        break;
      case 4:
        pl(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Is(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return ui(t), t.flags |= 128, null;
          i = Yi(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return i || (n & o) !== 0 ? o4(e, t, n) : (ui(t), e = Fa(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        ui(t);
        break;
      case 19:
        if (t.flags & 128)
          return w0(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, i = (n & t.childLanes) !== 0, i || (Yi(
          e,
          t,
          n,
          !1
        ), i = (n & t.childLanes) !== 0), o) {
          if (i)
            return w0(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Wr(t, Nt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, n4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ti(t, _t, e.memoizedState.cache);
    }
    return Fa(e, t, n);
  }
  function d4(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        xt = !0;
      else {
        if (!T0(e, n) && (t.flags & 128) === 0)
          return xt = !1, Cp(
            e,
            t,
            n
          );
        xt = (e.flags & 131072) !== 0;
      }
    else
      xt = !1, we && (t.flags & 1048576) !== 0 && G2(t, Yr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = Qi(t.elementType), t.type = e, typeof e == "function")
            Ls(e) ? (i = Ii(e, i), t.tag = 1, t = r4(
              null,
              t,
              e,
              i,
              n
            )) : (t.tag = 0, t = v0(
              null,
              t,
              e,
              i,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === Y) {
                t.tag = 11, t = $d(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (o === ue) {
                t.tag = 14, t = e4(
                  null,
                  t,
                  e,
                  i,
                  n
                );
                break e;
              } else if (o === ae) {
                t.tag = 10, t.type = e, t = f4(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Ee(e) || e, Error(u(306, t, ""));
          }
        }
        return t;
      case 0:
        return v0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return i = t.type, o = Ii(
          i,
          t.pendingProps
        ), r4(
          e,
          t,
          i,
          o,
          n
        );
      case 3:
        e: {
          if (pl(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(u(387));
          i = t.pendingProps;
          var s = t.memoizedState;
          o = s.element, Zs(e, t), Ir(t, i, null, n);
          var h = t.memoizedState;
          if (i = h.cache, ti(t, _t, i), i !== s.cache && Us(
            t,
            [_t],
            n,
            !0
          ), Jr(), i = h.element, s.isDehydrated)
            if (s = {
              element: i,
              isDehydrated: !1,
              cache: h.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = u4(
                e,
                t,
                i,
                n
              );
              break e;
            } else if (i !== o) {
              o = Hn(
                Error(u(424)),
                t
              ), Gr(o), t = u4(
                e,
                t,
                i,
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
              for (Pe = Gn(e.firstChild), zt = t, we = !0, $a = null, Vn = !0, n = nd(
                t,
                null,
                i,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Fi(), i === o) {
              t = Fa(
                e,
                t,
                n
              );
              break e;
            }
            wt(e, t, i, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Gl(e, t), e === null ? (n = k3(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : we || (t.stateNode = g3(
          t.type,
          t.pendingProps,
          nn.current,
          t
        )) : t.memoizedState = k3(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return za(t), e === null && we && (i = t.stateNode = B3(
          t.type,
          t.pendingProps,
          nn.current
        ), zt = t, Vn = !0, o = Pe, gi(t.type) ? (x1 = o, Pe = Gn(i.firstChild)) : Pe = o), wt(
          e,
          t,
          t.pendingProps.children,
          n
        ), Gl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((o = i = Pe) && (i = g8(
          i,
          t.type,
          t.pendingProps,
          Vn
        ), i !== null ? (t.stateNode = i, zt = t, Pe = Gn(i.firstChild), Vn = !1, o = !0) : o = !1), o || ei(t)), za(t), o = t.type, s = t.pendingProps, h = e !== null ? e.memoizedProps : null, i = s.children, d1(o, s) ? i = null : h !== null && d1(o, h) && (t.flags |= 32), t.memoizedState !== null && (o = $s(
          e,
          t,
          fp,
          null,
          null,
          n
        ), ur._currentValue = o), Gl(e, t), wt(e, t, i, n), t.child;
      case 6:
        return e === null && we && ((e = n = Pe) && (n = y8(
          n,
          t.pendingProps,
          Vn
        ), n !== null ? (t.stateNode = n, zt = t, Pe = null, e = !0) : e = !1), e || ei(t)), null;
      case 13:
        return o4(e, t, n);
      case 4:
        return pl(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = Ki(
          t,
          null,
          i,
          n
        ) : wt(e, t, i, n), t.child;
      case 11:
        return $d(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return i = t.pendingProps, Gl(e, t), wt(e, t, i, n), t.child;
      case 8:
        return wt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return wt(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return f4(e, t, n);
      case 9:
        return o = t.type._context, i = t.pendingProps.children, Gi(t), o = Dt(o), i = i(o), t.flags |= 1, wt(e, t, i, n), t.child;
      case 14:
        return e4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return t4(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return w0(e, t, n);
      case 31:
        return bp(e, t, n);
      case 22:
        return n4(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Gi(t), i = Dt(_t), e === null ? (o = Ys(), o === null && (o = Je, s = Fs(), o.pooledCache = s, s.refCount++, s !== null && (o.pooledCacheLanes |= n), o = s), t.memoizedState = { parent: i, cache: o }, Xs(t), ti(t, _t, o)) : ((e.lanes & n) !== 0 && (Zs(e, t), Ir(t, null, null, n), Jr()), o = e.memoizedState, s = t.memoizedState, o.parent !== i ? (o = { parent: i, cache: i }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), ti(t, _t, i)) : (i = s.cache, ti(t, _t, i), i !== o.cache && Us(
          t,
          [_t],
          n,
          !0
        ))), wt(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && Co(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : Gl(e, t), wt(e, t, i.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(u(156, t.tag));
  }
  function Va(e) {
    e.flags |= 4;
  }
  function z0(e, t, n, i, o) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = n === null ? V3(t, i) : V3(t, i) && (i.src !== n.src || i.srcSet !== n.srcSet)), s) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (q4()) e.flags |= 8192;
        else
          throw qi = Ro, Gs;
    } else e.flags &= -16777217;
  }
  function m4(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Y3(t))
      if (q4()) e.flags |= 8192;
      else
        throw qi = Ro, Gs;
  }
  function Ko(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Vf() : 536870912, e.lanes |= t, Kl |= t);
  }
  function nu(e, t) {
    if (!we)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, i = null; n !== null; )
            n.alternate !== null && (i = n), n = n.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function $e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, i = 0;
    if (t)
      for (var o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, i |= o.subtreeFlags & 1206910976, i |= o.flags & 1206910976, o.return = e, o = o.sibling;
    else
      for (o = e.child; o !== null; )
        n |= o.lanes | o.childLanes, i |= o.subtreeFlags, i |= o.flags, o.return = e, o = o.sibling;
    return e.subtreeFlags |= i, e.childLanes = n, t;
  }
  function Sp(e, t, n) {
    var i = t.pendingProps;
    switch (js(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return $e(t), null;
      case 1:
        return $e(t), null;
      case 3:
        return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), ka(_t), jn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Nl(t) ? Va(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ks())), $e(t), null;
      case 26:
        var o = t.type, s = t.memoizedState;
        return e === null ? (Va(t), s !== null ? ($e(t), m4(t, s)) : ($e(t), z0(
          t,
          o,
          null,
          i,
          n
        ))) : s ? s !== e.memoizedState ? (Va(t), $e(t), m4(t, s)) : ($e(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && Va(t), $e(t), z0(
          t,
          o,
          e,
          i,
          n
        )), null;
      case 27:
        if (ua(t), n = nn.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Va(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), t.subtreeFlags &= -33554433, null;
          }
          e = Qt.current, Nl(t) ? Z2(t) : (e = B3(o, i, n), t.stateNode = e, Va(t));
        }
        return $e(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ua(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && Va(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(u(166));
            return $e(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Qt.current, Nl(t))
            Z2(t);
          else {
            var h = mu(
              nn.current
            );
            switch (s) {
              case 1:
                s = h.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                s = h.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    s = h.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    s = h.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    s = h.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof i.is == "string" ? h.createElement("select", {
                      is: i.is
                    }) : h.createElement("select"), i.multiple ? s.multiple = !0 : i.size && (s.size = i.size);
                    break;
                  default:
                    s = typeof i.is == "string" ? h.createElement(o, { is: i.is }) : h.createElement(o);
                }
            }
            s[Bt] = t, s[ln] = i;
            e: for (h = t.child; h !== null; ) {
              if (h.tag === 5 || h.tag === 6)
                s.appendChild(h.stateNode);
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
            t.stateNode = s;
            e: switch (Ht(s, o, i), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && Va(t);
          }
        }
        return $e(t), t.subtreeFlags &= -33554433, z0(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && Va(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(u(166));
          if (e = nn.current, Nl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, i = null, o = zt, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  i = o.memoizedProps;
              }
            e[Bt] = t, e = !!(e.nodeValue === n || i !== null && i.suppressHydrationWarning === !0 || d3(e.nodeValue, n)), e || ei(t, !0);
          } else
            e = mu(e).createTextNode(
              i
            ), e[Bt] = t, t.stateNode = e;
        }
        return $e(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Nl(t), n !== null) {
            if (e === null) {
              if (!i) throw Error(u(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(u(557));
              e[Bt] = t;
            } else
              Fi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), e = !1;
          } else
            n = ks(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (_n(t), t) : (_n(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(u(558));
        }
        return $e(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = Nl(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(u(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(u(317));
              o[Bt] = t;
            } else
              Fi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            $e(t), o = !1;
          } else
            o = ks(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (_n(t), t) : (_n(t), null);
        }
        return _n(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, o = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (o = i.alternate.memoizedState.cachePool.pool), s = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (s = i.memoizedState.cachePool.pool), s !== o && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ko(t, t.updateQueue), $e(t), null);
      case 4:
        return jn(), e === null && u1(t.stateNode.containerInfo), t.flags |= 67108864, $e(t), null;
      case 10:
        return ka(t.type), $e(t), null;
      case 19:
        if (Ws(t), i = t.memoizedState, i === null) return $e(t), null;
        if (o = (t.flags & 128) !== 0, s = i.rendering, s === null)
          if (o) nu(i, !1);
          else {
            if (mt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Bo(e), s !== null) {
                  for (t.flags |= 128, nu(i, !1), e = s.updateQueue, t.updateQueue = e, Ko(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    F2(n, e), n = n.sibling;
                  return Wr(
                    t,
                    Nt.current & 1 | 2
                  ), we && ja(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && qt() > rc && (t.flags |= 128, o = !0, nu(i, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = Bo(s), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Ko(t, e), nu(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !s.alternate && !we)
                return $e(t), null;
            } else
              2 * qt() - i.renderingStartTime > rc && n !== 536870912 && (t.flags |= 128, o = !0, nu(i, !1), t.lanes = 4194304);
          i.isBackwards ? (s.sibling = t.child, t.child = s) : (e = i.last, e !== null ? e.sibling = s : t.child = s, i.last = s);
        }
        if (i.tail !== null) {
          e = i.tail;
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = qt(), e.sibling = null, s = Nt.current, s = o ? s & 1 | 2 : s & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || we ? Wr(t, s) : (n = s, Ve(jt, t), Ve(Nt, n), Gt === null && (Gt = t)), we && ja(t, i.treeForkCount), e;
        }
        return $e(t), null;
      case 22:
      case 23:
        return _n(t), Js(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && ($e(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : $e(t), n = t.updateQueue, n !== null && Ko(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && st(Zi), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ka(_t), $e(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, $e(t), null;
    }
    throw Error(u(156, t.tag));
  }
  function wp(e, t) {
    switch (js(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ka(_t), jn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ua(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (_n(t), t.alternate === null)
            throw Error(u(340));
          Fi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (_n(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(u(340));
          Fi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ws(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return jn(), null;
      case 10:
        return ka(t.type), null;
      case 22:
      case 23:
        return _n(t), Js(), e !== null && st(Zi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ka(_t), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function h4(e, t) {
    switch (js(t), t.tag) {
      case 3:
        ka(_t), jn();
        break;
      case 26:
      case 27:
      case 5:
        ua(t);
        break;
      case 4:
        jn();
        break;
      case 31:
        t.memoizedState !== null && _n(t);
        break;
      case 13:
        _n(t);
        break;
      case 19:
        Ws(t);
        break;
      case 10:
        ka(t.type);
        break;
      case 22:
      case 23:
        _n(t), Js(), e !== null && st(Zi);
        break;
      case 24:
        ka(_t);
    }
  }
  function au(e, t) {
    try {
      var n = t.updateQueue, i = n !== null ? n.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            i = void 0;
            var s = n.create, h = n.inst;
            i = s(), h.destroy = i;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (_) {
      Ge(t, t.return, _);
    }
  }
  function ci(e, t, n) {
    try {
      var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var s = o.next;
        i = s;
        do {
          if ((i.tag & e) === e) {
            var h = i.inst, _ = h.destroy;
            if (_ !== void 0) {
              h.destroy = void 0, o = t;
              var w = n, O = _;
              try {
                O();
              } catch (H) {
                Ge(
                  o,
                  w,
                  H
                );
              }
            }
          }
          i = i.next;
        } while (i !== s);
      }
    } catch (H) {
      Ge(t, t.return, H);
    }
  }
  function p4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        id(t, n);
      } catch (i) {
        Ge(e, e.return, i);
      }
    }
  }
  function g4(e, t, n) {
    n.props = Ii(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (i) {
      Ge(e, t, i);
    }
  }
  function da(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            var o = e.stateNode, s = La(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== s) && (o.ref = S3(s)), i = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var h = new wn(e);
              v(
                e.child,
                !1,
                h8,
                h,
                void 0,
                void 0
              ), e.stateNode = h;
            }
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(i) : n.current = i;
      }
    } catch (_) {
      Ge(e, t, _);
    }
  }
  function kt(e, t) {
    var n = e.ref, i = e.refCleanup;
    if (n !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (o) {
          Ge(e, t, o);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Ge(e, t, o);
        }
      else n.current = null;
  }
  function Jo(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        R3(
          e.stateNode,
          t[n]
        );
  }
  function y4(e) {
    for (var t = e.return; t !== null && (E0(t) && R3(e.stateNode, t.stateNode), !A0(t)); )
      t = t.return;
  }
  function iu(e) {
    for (var t = e.return; t !== null && (E0(t) && p8(e.stateNode, t.stateNode), !A0(t)); )
      t = t.return;
  }
  function A0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function E0(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function R0(e) {
    var t = e.type, n = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && i.focus();
          break e;
        case "img":
          n.src ? i.src = n.src : n.srcSet && (i.srcset = n.srcSet);
      }
    } catch (o) {
      Ge(e, e.return, o);
    }
  }
  function M0(e, t, n) {
    try {
      var i = e.stateNode;
      Ip(i, e.type, n, t), i[ln] = t;
    } catch (o) {
      Ge(e, e.return, o);
    }
  }
  function v4(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && gi(e.type) || e.tag === 4;
  }
  function O0(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || v4(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && gi(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function L0(e, t, n, i) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = ca)), Jo(e, i), Ne = !0;
    else if (o !== 4 && (o === 27 && (Jo(e, i), i = null, gi(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (L0(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        L0(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function Io(e, t, n, i) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), Jo(e, i), Ne = !0;
    else if (o !== 4 && (o === 27 && (Jo(e, i), i = null, gi(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Io(
        e,
        t,
        n,
        i
      ), e = e.sibling; e !== null; )
        Io(
          e,
          t,
          n,
          i
        ), e = e.sibling;
  }
  function _4(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var i = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      Ht(t, i, n), t[Bt] = e, t[ln] = n;
    } catch (s) {
      Ge(e, e.return, s);
    }
  }
  var Wo = !1, bn = null;
  function b4(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Wo = !0);
  }
  var ma = null;
  function x4() {
    var e = ma;
    return ma = null, e;
  }
  var un = 0;
  function Xl(e, t, n, i, o) {
    return un = 0, C4(
      e.child,
      t,
      n,
      i,
      o
    );
  }
  function C4(e, t, n, i, o) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var h = e.stateNode;
        if (i !== null) {
          var _ = p1(h);
          i.push(_), _.view && (s = !0);
        } else
          s || p1(h).view && (s = !0);
        Wo = !0, x3(
          h,
          un === 0 ? t : t + "_" + un,
          n
        ), un++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || C4(
        e.child,
        t,
        n,
        i,
        o
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function ha(e, t) {
    for (; e !== null; )
      e.tag === 5 ? C3(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ha(
        e.child,
        t
      )), e = e.sibling;
  }
  function Po(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Po(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(u(544));
          var n = t.name;
          t = Ba(t.default, t.share), t !== "none" && (Xl(
            e,
            n,
            t,
            null,
            !1
          ) || ha(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function B0(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, i = e.memoizedProps, o = La(i, n), s = Ba(
        i.default,
        n.paired ? i.share : i.enter
      );
      s !== "none" ? Xl(e, o, s, null, !1) ? (Po(e), n.paired || t || Pl(e, i.onEnter)) : ha(e.child, !1) : Po(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        B0(e, t), e = e.sibling;
    else Po(e);
  }
  function D0(e) {
    if (bn !== null && bn.size !== 0) {
      var t = bn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, i = n.name;
              if (i != null && i !== "auto") {
                var o = t.get(i);
                if (o !== void 0) {
                  var s = Ba(
                    n.default,
                    n.share
                  );
                  if (s !== "none" && (Xl(
                    e,
                    i,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, o.paired = s, s.paired = o, Pl(e, n.onShare)) : ha(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            D0(e);
          }
          e = e.sibling;
        }
    }
  }
  function j0(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = La(t, e.stateNode), i = bn !== null ? bn.get(n) : void 0, o = Ba(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      o !== "none" && (Xl(e, n, o, null, !1) ? i !== void 0 ? (o = e.stateNode, i.paired = o, o.paired = i, bn.delete(n), Pl(e, t.onShare)) : Pl(e, t.onExit) : ha(e.child, !1)), bn !== null && D0(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        j0(e), e = e.sibling;
    else
      bn !== null && D0(e);
  }
  function S4(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = La(t, e.stateNode);
        t = Ba(t.default, t.update), e.flags &= -5, t !== "none" && Xl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && S4(e);
      e = e.sibling;
    }
  }
  function N0(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ha(e.child, !1));
          }
          N0(e);
        }
        e = e.sibling;
      }
  }
  function $o(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ha(e.child, !1), N0(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        $o(e), e = e.sibling;
    else N0(e);
  }
  function w4(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ha(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && w4(e), e = e.sibling;
  }
  function k0(e, t, n, i, o, s, h) {
    for (var _ = !1; t !== null; ) {
      if (t.tag === 5) {
        var w = t.stateNode;
        if (s !== null && un < s.length) {
          var O = s[un], H = p1(w);
          (O.view || H.view) && (_ = !0);
          var Z;
          if (Z = (e.flags & 4) === 0)
            if (H.clip) Z = !0;
            else {
              Z = O.rect;
              var R = H.rect;
              Z = Z.y !== R.y || Z.x !== R.x || Z.height !== R.height || Z.width !== R.width;
            }
          Z && (e.flags |= 4), H.abs ? H = !O.abs : (O = O.rect, H = H.rect, H = O.height !== H.height || O.width !== H.width), H && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && x3(
          w,
          un === 0 ? n : n + "_" + un,
          o
        ), _ && (e.flags & 4) !== 0 || (ma === null && (ma = []), ma.push(
          w,
          un === 0 ? i : i + "_" + un,
          t.memoizedProps
        )), un++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && h ? e.flags |= t.flags & 32 : k0(
        e,
        t.child,
        n,
        i,
        o,
        s,
        h
      ) && (_ = !0));
      t = t.sibling;
    }
    return _;
  }
  function T4(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, i = e.stateNode, o = La(n, i), s = Ba(n.default, n.update), h;
        h = e.memoizedState, e.memoizedState = null, i = e;
        var _ = e.child;
        un = 0, o = k0(
          i,
          _,
          o,
          o,
          s,
          h,
          !1
        ), (e.flags & 4) !== 0 && o && Pl(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && T4(e);
      e = e.sibling;
    }
  }
  var At = !1, He = !1, pa = !1, H0 = !1, z4 = typeof WeakSet == "function" ? WeakSet : Set, Et = null, ga = !1, lu = !1, ec = !1, U0 = !1;
  function Tp(e, t, n) {
    if (e = e.containerInfo, s1 = or, e = M2(e), Ts(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var o = i.getSelection && i.getSelection();
          if (o && o.rangeCount !== 0) {
            i = o.anchorNode;
            var s = o.anchorOffset, h = o.focusNode;
            o = o.focusOffset;
            try {
              i.nodeType, h.nodeType;
            } catch {
              i = null;
              break e;
            }
            var _ = 0, w = -1, O = -1, H = 0, Z = 0, R = e, N = null;
            t: for (; ; ) {
              for (var ee; R !== i || s !== 0 && R.nodeType !== 3 || (w = _ + s), R !== h || o !== 0 && R.nodeType !== 3 || (O = _ + o), R.nodeType === 3 && (_ += R.nodeValue.length), (ee = R.firstChild) !== null; )
                N = R, R = ee;
              for (; ; ) {
                if (R === e) break t;
                if (N === i && ++H === s && (w = _), N === h && ++Z === o && (O = _), (ee = R.nextSibling) !== null) break;
                R = N, N = R.parentNode;
              }
              R = ee;
            }
            i = w === -1 || O === -1 ? null : { start: w, end: O };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (f1 = { focusedElem: e, selectionRange: i }, or = !1, n = (n & 335544064) === n, Et = t, t = n ? 9270 : 1024; Et !== null; ) {
      if (e = Et, n && (i = e.deletions, i !== null))
        for (s = 0; s < i.length; s++)
          n && j0(i[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && b4(e), tc(n);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && n && j0(i), tc(n);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            n && b4(e), tc(n);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, Et = i) : (n && S4(e), tc(n));
      }
    }
    bn = null;
  }
  function tc(e) {
    for (; Et !== null; ) {
      var t = Et, n = e, i = t.alternate, o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && i !== null) {
            n = void 0, o = i.memoizedProps, i = i.memoizedState;
            var s = t.stateNode;
            try {
              var h = Ii(
                t.type,
                o
              );
              n = s.getSnapshotBeforeUpdate(
                h,
                i
              ), s.__reactInternalSnapshotBeforeUpdate = n;
            } catch (_) {
              Ge(t, t.return, _);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, n = i.nodeType, n === 9)
              v1(i);
            else if (n === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  v1(i);
                  break;
                default:
                  i.textContent = "";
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
          n && i !== null && (n = La(
            i.memoizedProps,
            i.stateNode
          ), o = t.memoizedProps, o = Ba(o.default, o.update), o !== "none" && Xl(
            i,
            n,
            o,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(u(163));
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, Et = i;
        break;
      }
      Et = t.return;
    }
  }
  function A4(e, t, n) {
    var i = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ya(e, n), i & 4 && au(5, n);
        break;
      case 1:
        if (ya(e, n), i & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (h) {
              Ge(n, n.return, h);
            }
          else {
            var o = Ii(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                o,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (h) {
              Ge(
                n,
                n.return,
                h
              );
            }
          }
        i & 64 && p4(n), i & 512 && da(n, n.return);
        break;
      case 3:
        if (ya(e, n), i & 64 && (e = n.updateQueue, e !== null)) {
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
            id(e, t);
          } catch (h) {
            Ge(n, n.return, h);
          }
        }
        break;
      case 27:
        t === null && i & 4 && _4(n);
      case 26:
      case 5:
        ya(e, n), t === null && i & 4 && R0(n), i & 512 && da(n, n.return);
        break;
      case 12:
        ya(e, n);
        break;
      case 31:
        ya(e, n), i & 4 && O4(e, n);
        break;
      case 13:
        ya(e, n), i & 4 && L4(e, n), i & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = kp.bind(
          null,
          n
        ), v8(e, n))));
        break;
      case 22:
        if (i = n.memoizedState !== null || At, !i) {
          var s = t !== null && t.memoizedState !== null || He;
          t = At, o = He, At = i, (He = s) && !o ? (i = 2, (n.subtreeFlags & 8772) !== 0 && (i |= 1), ta(
            e,
            n,
            i
          )) : ya(e, n), At = t, He = o;
        }
        break;
      case 30:
        ya(e, n), i & 512 && da(n, n.return);
        break;
      case 7:
        i & 512 && da(n, n.return);
      default:
        ya(e, n);
    }
  }
  function F0(e, t) {
    for (e = e.child; e !== null; )
      E4(e, t), e = e.sibling;
  }
  function E4(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var i = n.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var o = e.stateNode, s = e.memoizedProps.style, h = s != null && s.hasOwnProperty("display") ? s.display : null;
            o.style.display = h == null || typeof h == "boolean" ? "" : ("" + h).trim();
          }
        } catch (w) {
          Ge(e, e.return, w);
        }
        V0(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ne = !0;
        } catch (w) {
          Ge(e, e.return, w);
        }
        break;
      case 18:
        try {
          var _ = e.stateNode;
          t ? b3(_, !0) : b3(e.stateNode, !1);
        } catch (w) {
          Ge(e, e.return, w);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && F0(e, t);
        break;
      default:
        F0(e, t);
    }
  }
  function V0(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, i = t;
          switch (n.tag) {
            case 4:
              E4(n, i);
              break e;
            case 22:
              n.memoizedState === null && V0(n, i);
              break e;
            default:
              V0(n, i);
          }
        }
        e = e.sibling;
      }
  }
  function R4(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, R4(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && lo(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var tt = null, on = !1;
  function $n(e, t, n) {
    for (n = n.child; n !== null; )
      M4(e, t, n), n = n.sibling;
  }
  function M4(e, t, n) {
    if (Me && typeof Me.onCommitFiberUnmount == "function")
      try {
        Me.onCommitFiberUnmount(ft, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        He || kt(n, t), $n(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !He && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        He || kt(n, t), iu(n);
        var i = tt, o = on;
        gi(n.type) && (tt = n.stateNode, on = !1), $n(
          e,
          t,
          n
        ), D3(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), tt = i, on = o;
        break;
      case 5:
        He || kt(n, t), iu(n);
      case 6:
        if (n.tag === 6 && iu(n), i = tt, o = on, tt = null, $n(
          e,
          t,
          n
        ), tt = i, on = o, tt !== null)
          if (on)
            try {
              (tt.nodeType === 9 ? tt.body : tt.nodeName === "HTML" ? tt.ownerDocument.body : tt).removeChild(n.stateNode), Ne = !0;
            } catch (s) {
              Ge(
                n,
                t,
                s
              );
            }
          else
            try {
              tt.removeChild(n.stateNode), Ne = !0;
            } catch (s) {
              Ge(
                n,
                t,
                s
              );
            }
        break;
      case 18:
        tt !== null && (on ? (e = tt, _3(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), cr(e)) : _3(tt, n.stateNode));
        break;
      case 4:
        i = tt, o = on, tt = n.stateNode.containerInfo, on = !0, $n(
          e,
          t,
          n
        ), tt = i, on = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ci(2, n, t), He || ci(4, n, t), $n(
          e,
          t,
          n
        );
        break;
      case 1:
        He || (kt(n, t), i = n.stateNode, typeof i.componentWillUnmount == "function" && g4(
          n,
          t,
          i
        )), $n(
          e,
          t,
          n
        );
        break;
      case 21:
        $n(
          e,
          t,
          n
        );
        break;
      case 22:
        He = (i = He) || n.memoizedState !== null, $n(
          e,
          t,
          n
        ), He = i;
        break;
      case 30:
        kt(n, t), $n(
          e,
          t,
          n
        );
        break;
      case 7:
        He || kt(n, t), $n(
          e,
          t,
          n
        );
        break;
      default:
        $n(
          e,
          t,
          n
        );
    }
  }
  function O4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        cr(e);
      } catch (n) {
        Ge(t, t.return, n);
      }
    }
  }
  function L4(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        cr(e);
      } catch (n) {
        Ge(t, t.return, n);
      }
  }
  function zp(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new z4()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new z4()), t;
      default:
        throw Error(u(435, e.tag));
    }
  }
  function nc(e, t) {
    var n = zp(e);
    t.forEach(function(i) {
      if (!n.has(i)) {
        n.add(i);
        var o = Hp.bind(null, e, i);
        i.then(o, o);
      }
    });
  }
  function Wt(e, t, n) {
    var i = t.deletions;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var s = i[o], h = e, _ = t, w = _;
        e: for (; w !== null; ) {
          switch (w.tag) {
            case 27:
              if (gi(w.type)) {
                tt = w.stateNode, on = !1;
                break e;
              }
              break;
            case 5:
              tt = w.stateNode, on = !1;
              break e;
            case 3:
            case 4:
              tt = w.stateNode.containerInfo, on = !0;
              break e;
          }
          w = w.return;
        }
        if (tt === null) throw Error(u(160));
        M4(h, _, s), tt = null, on = !1, h = s.alternate, h !== null && (h.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        B4(t, e, n), t = t.sibling;
  }
  var ea = null;
  function B4(e, t, n) {
    var i = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var s = 0; s < i.length; s++) {
            var h = i[s];
            h.ref.impl = h.nextImpl;
          }
        Wt(t, e, n), Pt(e), o & 4 && (ci(3, e, e.return), au(3, e), ci(5, e, e.return));
        break;
      case 1:
        Wt(t, e, n), Pt(e), o & 512 && (He || i === null || kt(i, i.return)), o & 64 && At && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (s = ea, Wt(t, e, n), Pt(e), o & 512 && (He || i === null || kt(i, i.return)), o & 4)
          if (o = i !== null ? i.memoizedState : null, n = e.memoizedState, i === null)
            if (n === null)
              if (e.stateNode === null)
                if (At)
                  e.stateNode = g3(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, o = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        i = o.getElementsByTagName("title")[0], (!i || i[Or] || i[Bt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = o.createElement(t), o.head.insertBefore(
                          i,
                          o.querySelector("head > title")
                        )), Ht(i, t, n), i[Bt] = e, Tt(i), t = i;
                        break e;
                      case "link":
                        if (s = F3(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (h = 0; h < s.length; h++)
                            if (i = s[h], i.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && i.getAttribute("rel") === (n.rel == null ? null : n.rel) && i.getAttribute("title") === (n.title == null ? null : n.title) && i.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              s.splice(h, 1);
                              break t;
                            }
                        }
                        i = o.createElement(t), Ht(i, t, n), o.head.appendChild(i);
                        break;
                      case "meta":
                        if (s = F3(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (h = 0; h < s.length; h++)
                            if (i = s[h], i.getAttribute("content") === (n.content == null ? null : "" + n.content) && i.getAttribute("name") === (n.name == null ? null : n.name) && i.getAttribute("property") === (n.property == null ? null : n.property) && i.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && i.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              s.splice(h, 1);
                              break t;
                            }
                        }
                        i = o.createElement(t), Ht(i, t, n), o.head.appendChild(i);
                        break;
                      default:
                        throw Error(u(468, t));
                    }
                    i[Bt] = e, Tt(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                At || T1(s, e.type, e.stateNode);
            else
              e.stateNode = U3(
                s,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = i.stateNode, t === null || He || t.parentNode.removeChild(t)) : o.count--, n === null ? At || T1(s, e.type, e.stateNode) : U3(s, n, e.memoizedProps)) : n === null && e.stateNode !== null && M0(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        Wt(t, e, n), Pt(e), o & 512 && (He || i === null || kt(i, i.return)), i !== null && o & 4 && M0(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (s = pa, pa = !1, Wt(t, e, n), pa = s, Pt(e), o & 512 && (He || i === null || kt(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            zl(t, ""), Ne = !0;
          } catch (H) {
            Ge(e, e.return, H);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, M0(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), o & 1024 && (H0 = !0);
        break;
      case 6:
        if (Wt(t, e, n), Pt(e), o & 4) {
          if (e.stateNode === null)
            throw Error(u(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ne = !0;
          } catch (H) {
            Ge(e, e.return, H);
          }
        }
        break;
      case 3:
        if (Ne = !1, yc = null, s = ea, ea = hu(t.containerInfo), Wt(t, e, n), ea = s, Pt(e), o & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            cr(t.containerInfo);
          } catch (H) {
            Ge(e, e.return, H);
          }
        H0 && (H0 = !1, D4(e)), Ne = !1;
        break;
      case 4:
        o = pa, pa = At, i = e2(), s = ea, ea = hu(
          e.stateNode.containerInfo
        ), Wt(t, e, n), Pt(e), ea = s, Ne && lu && (ec = !0), Ne = i, pa = o;
        break;
      case 12:
        Wt(t, e, n), Pt(e);
        break;
      case 31:
        Wt(t, e, n), Pt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nc(e, t)));
        break;
      case 13:
        Wt(t, e, n), Pt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (lc = qt()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nc(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, h = i !== null && i.memoizedState !== null;
        var _ = At, w = He, O = pa;
        At = _ || s, pa = O || s, He = w || h, Wt(t, e, n), He = w, pa = O, At = _, Pt(e), o & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || i === null || h || At || He || (t = h || He, n = At, i = He, At = s || At, He = t, si(e, 2), At = n, He = i), !s && pa || F0(e, s)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, nc(e, n))));
        break;
      case 19:
        Wt(t, e, n), Pt(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, nc(e, t)));
        break;
      case 30:
        o & 512 && (He || i === null || kt(i, i.return)), o = e2(), s = lu, h = (n & 335544064) === n, _ = e.memoizedProps, lu = h && Ba(
          _.default,
          _.update
        ) !== "none", Wt(t, e, n), Pt(e), h && i !== null && Ne && (e.flags |= 4), lu = s, Ne = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (He || i === null || kt(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        Wt(t, e, n), Pt(e);
    }
  }
  function Pt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, i = e.return; i !== null; ) {
          if (v4(i)) {
            n = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var o = e.return; o !== null; ) {
          if (E0(o)) {
            var s = o.stateNode;
            i === null ? i = [s] : i.push(s);
          }
          if (A0(o)) break;
          o = o.return;
        }
        var h = i;
        if (n == null) throw Error(u(160));
        switch (n.tag) {
          case 27:
            var _ = n.stateNode, w = O0(e);
            Io(
              e,
              w,
              _,
              h
            );
            break;
          case 5:
            var O = n.stateNode;
            n.flags & 32 && (zl(O, ""), n.flags &= -33);
            var H = O0(e);
            Io(
              e,
              H,
              O,
              h
            );
            break;
          case 3:
          case 4:
            var Z = n.stateNode.containerInfo, R = O0(e);
            L0(
              e,
              R,
              Z,
              h
            );
            break;
          default:
            throw Error(u(161));
        }
      } catch (N) {
        Ge(e, e.return, N);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function D4(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        D4(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, or = !0, t.reset(), or = !1), e = e.sibling;
      }
  }
  function Zl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        j4(t, e), t = t.sibling;
    else T4(t);
  }
  function j4(e, t) {
    var n = e.alternate;
    if (n === null) B0(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (U0 = ga = !1, x4(), Zl(t, e), !ga && !ec) {
            if (e = ma, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                n = e[i];
                var o = e[i + 1];
                C3(n, e[i + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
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
            )), U0 = !0;
          }
          ma = null;
          break;
        case 5:
          Zl(t, e);
          break;
        case 4:
          i = ga, ga = !1, Zl(t, e), ga && (ec = !0), ga = i;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? B0(e, !1) : Zl(t, e));
          break;
        case 30:
          i = ga, o = x4(), ga = !1, Zl(t, e), ga && (e.flags |= 4);
          var s = e.memoizedProps, h = e.stateNode;
          t = La(s, h), h = La(n.memoizedProps, h);
          var _ = Ba(s.default, s.update);
          _ === "none" ? t = !1 : (s = n.memoizedState, n.memoizedState = null, n = e.child, un = 0, t = k0(
            e,
            n,
            t,
            h,
            _,
            s,
            !0
          ), un !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Pl(
            e,
            e.memoizedProps.onUpdate
          ), ma = o) : o !== null && (o.push.apply(o, ma), ma = o), ga = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          Zl(t, e);
      }
  }
  function ya(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        A4(e, t.alternate, t), t = t.sibling;
  }
  function si(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, i = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ci(4, n, n.return), si(
            n,
            i
          );
          break;
        case 1:
          kt(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && g4(
            n,
            n.return,
            o
          ), si(
            n,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && D3(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          kt(n, n.return), n.tag !== 5 && n.tag !== 27 || iu(n), si(
            n,
            i
          );
          break;
        case 6:
          iu(n);
          break;
        case 26:
          kt(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || He || o.parentNode.removeChild(o), si(
            n,
            i
          );
          break;
        case 22:
          n.memoizedState === null && si(
            n,
            i
          );
          break;
        case 30:
          kt(n, n.return), si(
            n,
            i
          );
          break;
        case 7:
          kt(n, n.return);
        default:
          si(
            n,
            i
          );
      }
      e = e.sibling;
    }
  }
  function ta(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var i = t.alternate, o = e, s = t, h = s.flags, _ = (n & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          ta(
            o,
            s,
            n
          ), au(4, s);
          break;
        case 1:
          if (ta(
            o,
            s,
            n
          ), i = s, o = i.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (H) {
              Ge(i, i.return, H);
            }
          if (i = s, o = i.updateQueue, o !== null) {
            var w = i.stateNode;
            try {
              var O = o.shared.hiddenCallbacks;
              if (O !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < O.length; o++)
                  ad(O[o], w);
            } catch (H) {
              Ge(i, i.return, H);
            }
          }
          _ && h & 64 && p4(s), da(s, s.return);
          break;
        case 27:
          (n & 2) !== 0 && _4(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || y4(s), ta(
            o,
            s,
            n
          ), _ && i === null && h & 4 && R0(s), da(s, s.return);
          break;
        case 6:
          y4(s);
          break;
        case 26:
          w = s.stateNode, s.memoizedState !== null || w === null || At || T1(
            hu(w.ownerDocument),
            s.type,
            w
          ), ta(
            o,
            s,
            n
          ), _ && i === null && h & 4 && R0(s), da(s, s.return);
          break;
        case 12:
          ta(
            o,
            s,
            n
          );
          break;
        case 31:
          ta(
            o,
            s,
            n
          ), _ && h & 4 && O4(o, s);
          break;
        case 13:
          ta(
            o,
            s,
            n
          ), _ && h & 4 && L4(o, s);
          break;
        case 22:
          s.memoizedState === null && ta(
            o,
            s,
            n
          ), da(s, s.return);
          break;
        case 30:
          ta(
            o,
            s,
            n
          ), da(s, s.return);
          break;
        case 7:
          da(s, s.return);
        default:
          ta(
            o,
            s,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Y0(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Xr(n));
  }
  function G0(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Xr(e));
  }
  function Yn(e, t, n, i) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        N4(
          e,
          t,
          n,
          i
        ), t = t.sibling;
    else o && w4(t);
  }
  function N4(e, t, n, i) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && $o(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Yn(
          e,
          t,
          n,
          i
        ), s & 2048 && au(9, t);
        break;
      case 1:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 3:
        Yn(
          e,
          t,
          n,
          i
        ), o && U0 && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Xr(s)));
        break;
      case 12:
        if (s & 2048) {
          Yn(
            e,
            t,
            n,
            i
          ), s = t.stateNode;
          try {
            var h = t.memoizedProps, _ = h.id, w = h.onPostCommit;
            typeof w == "function" && w(
              _,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Ge(t, t.return, O);
          }
        } else
          Yn(
            e,
            t,
            n,
            i
          );
        break;
      case 31:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 13:
        Yn(
          e,
          t,
          n,
          i
        );
        break;
      case 23:
        break;
      case 22:
        h = t.stateNode, _ = t.alternate, t.memoizedState !== null ? (o && _ !== null && _.memoizedState === null && $o(_), h._visibility & 2 ? Yn(
          e,
          t,
          n,
          i
        ) : ru(
          e,
          t
        )) : (o && _ !== null && _.memoizedState !== null && $o(t), h._visibility & 2 ? Yn(
          e,
          t,
          n,
          i
        ) : (h._visibility |= 2, Ql(
          e,
          t,
          n,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Y0(_, t);
        break;
      case 24:
        Yn(
          e,
          t,
          n,
          i
        ), s & 2048 && G0(t.alternate, t);
        break;
      case 30:
        o && (s = t.alternate, s !== null && (ha(s.child, !0), ha(t.child, !0))), Yn(
          e,
          t,
          n,
          i
        );
        break;
      default:
        Yn(
          e,
          t,
          n,
          i
        );
    }
  }
  function Ql(e, t, n, i, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, h = t, _ = n, w = i, O = h.flags;
      switch (h.tag) {
        case 0:
        case 11:
        case 15:
          Ql(
            s,
            h,
            _,
            w,
            o
          ), au(8, h);
          break;
        case 23:
          break;
        case 22:
          var H = h.stateNode;
          h.memoizedState !== null ? H._visibility & 2 ? Ql(
            s,
            h,
            _,
            w,
            o
          ) : ru(
            s,
            h
          ) : (H._visibility |= 2, Ql(
            s,
            h,
            _,
            w,
            o
          )), o && O & 2048 && Y0(
            h.alternate,
            h
          );
          break;
        case 24:
          Ql(
            s,
            h,
            _,
            w,
            o
          ), o && O & 2048 && G0(h.alternate, h);
          break;
        default:
          Ql(
            s,
            h,
            _,
            w,
            o
          );
      }
      t = t.sibling;
    }
  }
  function ru(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, i = t, o = i.flags;
        switch (i.tag) {
          case 22:
            ru(n, i), o & 2048 && Y0(
              i.alternate,
              i
            );
            break;
          case 24:
            ru(n, i), o & 2048 && G0(i.alternate, i);
            break;
          default:
            ru(n, i);
        }
        t = t.sibling;
      }
  }
  var Wi = 8192;
  function Pi(e, t, n) {
    if (e.subtreeFlags & Wi)
      for (e = e.child; e !== null; )
        k4(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function k4(e, t, n) {
    switch (e.tag) {
      case 26:
        Pi(
          e,
          t,
          n
        ), e.flags & Wi && (e.memoizedState !== null ? L8(
          n,
          ea,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && X3(n, e)));
        break;
      case 5:
        Pi(
          e,
          t,
          n
        ), e.flags & Wi && (e = e.stateNode, (t & 335544128) === t && X3(n, e));
        break;
      case 3:
      case 4:
        var i = ea;
        ea = hu(e.stateNode.containerInfo), Pi(
          e,
          t,
          n
        ), ea = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = Wi, Wi = 16777216, Pi(
          e,
          t,
          n
        ), Wi = i) : Pi(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Wi) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var o = e.stateNode;
          o.paired = null, bn === null && (bn = /* @__PURE__ */ new Map()), bn.set(i, o);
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
  function H4(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function uu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Et = i, F4(
            i,
            e
          );
        }
      H4(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        U4(e), e = e.sibling;
  }
  function U4(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        uu(e), e.flags & 2048 && ci(9, e, e.return);
        break;
      case 3:
        uu(e);
        break;
      case 12:
        uu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ac(e)) : uu(e);
        break;
      default:
        uu(e);
    }
  }
  function ac(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var i = t[n];
          Et = i, F4(
            i,
            e
          );
        }
      H4(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ci(8, t, t.return), ac(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ac(t));
          break;
        default:
          ac(t);
      }
      e = e.sibling;
    }
  }
  function F4(e, t) {
    for (; Et !== null; ) {
      var n = Et;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          ci(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var i = n.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          Xr(n.memoizedState.cache);
      }
      if (i = n.child, i !== null) i.return = n, Et = i;
      else
        e: for (n = e; Et !== null; ) {
          i = Et;
          var o = i.sibling, s = i.return;
          if (R4(i), i === n) {
            Et = null;
            break e;
          }
          if (o !== null) {
            o.return = s, Et = o;
            break e;
          }
          Et = s;
        }
    }
  }
  var Ap = {
    getCacheForType: function(e) {
      var t = Dt(_t), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return Dt(_t).controller.signal;
    }
  }, Ep = typeof WeakMap == "function" ? WeakMap : Map, ke = 0, Je = null, ze = null, Oe = 0, Ye = 0, xn = null, fi = !1, ql = !1, X0 = !1, Ya = 0, mt = 0, di = 0, $i = 0, ic = 0, Cn = 0, Kl = 0, ou = null, cn = null, Z0 = !1, lc = 0, V4 = 0, rc = 1 / 0, uc = null, mi = null, rt = 0, na = null, el = null, va = 0, Q0 = 0, q0 = null, Y4 = null, Jl = null, Il = null, Wl = null, cu = 0, oc = null;
  function Sn() {
    return (ke & 2) !== 0 && Oe !== 0 ? Oe & -Oe : fe.T !== null ? a1() : Zf();
  }
  function G4() {
    if (Cn === 0)
      if ((Oe & 536870912) === 0 || we) {
        var e = vl;
        vl <<= 1, (vl & 3932160) === 0 && (vl = 262144), Cn = e;
      } else Cn = 536870912;
    return e = jt.current, e !== null && (e.flags |= 32), Cn;
  }
  function Pl(e, t) {
    if (t != null) {
      var n = e.stateNode, i = n.ref;
      i === null && (i = n.ref = S3(
        La(e.memoizedProps, n)
      )), Il === null && (Il = []), Il.push(t.bind(null, i));
    }
  }
  function sn(e, t, n) {
    (e === Je && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null) && ($l(e, 0), hi(
      e,
      Oe,
      Cn,
      !1
    )), Mr(e, n), ((ke & 2) === 0 || e !== Je) && (e === Je && ((ke & 2) === 0 && ($i |= n), mt === 4 && hi(
      e,
      Oe,
      Cn,
      !1
    )), _a(e));
  }
  function X4(e, t, n) {
    if ((ke & 6) !== 0) throw Error(u(327));
    var i = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Bi(e, t), o = i ? Op(e, t) : J0(e, t, !0), s = i;
    do {
      if (o === 0) {
        ql && !i && hi(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, s && !Rp(n)) {
          o = J0(e, t, !1), s = !1;
          continue;
        }
        if (o === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var h = 0;
          else
            h = e.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
          if (h !== 0) {
            t = h;
            e: {
              var _ = e;
              o = ou;
              var w = _.current.memoizedState.isDehydrated;
              if (w && ($l(_, h).flags |= 256), h = J0(
                _,
                h,
                !1
              ), h !== 2 && h !== 6) {
                if (X0 && !w) {
                  _.errorRecoveryDisabledLanes |= s, $i |= s, o = 4;
                  break e;
                }
                s = cn, cn = o, s !== null && (cn === null ? cn = s : cn.push.apply(
                  cn,
                  s
                ));
              }
              o = h;
            }
            if (s = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          $l(e, 0), hi(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, s = o, s) {
            case 0:
            case 1:
              throw Error(u(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              hi(
                i,
                t,
                Cn,
                !fi
              );
              break e;
            case 2:
              cn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(u(329));
          }
          if ((t & 62914560) === t && (o = lc + 300 - qt(), 10 < o)) {
            if (hi(
              i,
              t,
              Cn,
              !fi
            ), bl(i, 0, !0) !== 0) break e;
            va = t, i.timeoutHandle = h1(
              Z4.bind(
                null,
                i,
                n,
                cn,
                uc,
                Z0,
                t,
                Cn,
                $i,
                Kl,
                fi,
                s,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          Z4(
            i,
            n,
            cn,
            uc,
            Z0,
            t,
            Cn,
            $i,
            Kl,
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
    _a(e);
  }
  function Z4(e, t, n, i, o, s, h, _, w, O, H, Z, R, N) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, se = (s & 335544064) === s;
    if (Z = null, (se || ee & 8192 || (ee & 16785408) === 16785408) && (Z = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ca
    }, bn = null, k4(
      t,
      s,
      Z
    ), se && (ee = Z, se = e.containerInfo, se = (se.nodeType === 9 ? se : se.ownerDocument).__reactViewTransition, se != null && (ee.count++, ee.waitingForViewTransition = !0, ee = yu.bind(ee), se.finished.then(ee, ee))), ee = (s & 62914560) === s ? lc - qt() : (s & 4194048) === s ? V4 - qt() : 0, ee = B8(
      Z,
      ee
    ), ee !== null)) {
      va = s, e.cancelPendingCommit = ee(
        $4.bind(
          null,
          e,
          t,
          s,
          n,
          i,
          o,
          h,
          _,
          w,
          O,
          H,
          Z,
          null,
          R,
          N
        )
      ), hi(e, s, h, !O);
      return;
    }
    $4(
      e,
      t,
      s,
      n,
      i,
      o,
      h,
      _,
      w,
      O,
      H,
      Z
    );
  }
  function Rp(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var i = 0; i < n.length; i++) {
          var o = n[i], s = o.getSnapshot;
          o = o.value;
          try {
            if (!vn(s(), o)) return !1;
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
  function hi(e, t, n, i) {
    t = ao(e, t), t &= ~ic, t &= ~$i, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var s = 31 - Lt(o), h = 1 << s;
      i[s] = -1, o &= ~h;
    }
    n !== 0 && Yf(e, n, t);
  }
  function cc() {
    return (ke & 6) === 0 ? (su(0), !1) : !0;
  }
  function K0() {
    if (ze !== null) {
      if (Ye === 0)
        var e = ze.return;
      else
        e = ze, Na = Vi = null, n0(e), Ul = null, qr = 0, e = ze;
      for (; e !== null; )
        h4(e.alternate, e), e = e.return;
      ze = null;
    }
  }
  function $l(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, $p(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), va = 0, K0(), Je = e, ze = n = Da(e.current, null), Oe = t, Ye = 0, xn = null, fi = !1, ql = Bi(e, t), X0 = !1, Kl = Cn = ic = $i = di = mt = 0, cn = ou = null, Z0 = !1, Ya = ao(e, t), yo(), n;
  }
  function Q4(e, t) {
    xe = null, fe.H = Yo, t === Hl || t === Eo ? (t = $2(), Ye = 3) : t === Gs ? (t = $2(), Ye = 4) : Ye = t === y0 ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, xn = t, ze === null && (mt = 1, Go(
      e,
      Hn(t, e.current)
    ));
  }
  function q4() {
    var e = jt.current;
    return e === null ? !0 : (Oe & 4194048) === Oe ? Gt === null : (Oe & 62914560) === Oe || (Oe & 536870912) !== 0 ? e === Gt : !1;
  }
  function K4() {
    var e = fe.H;
    return fe.H = Yo, e === null ? Yo : e;
  }
  function J4() {
    var e = fe.A;
    return fe.A = Ap, e;
  }
  function sc() {
    mt = 4, fi || (Oe & 4194048) !== Oe && jt.current !== null || (ql = !0), (di & 134217727) === 0 && ($i & 134217727) === 0 || Je === null || hi(
      Je,
      Oe,
      Cn,
      !1
    );
  }
  function J0(e, t, n) {
    var i = ke;
    ke |= 2;
    var o = K4(), s = J4();
    (Je !== e || Oe !== t) && (uc = null, $l(e, t)), t = !1;
    var h = mt;
    e: do
      try {
        if (Ye !== 0 && ze !== null) {
          var _ = ze, w = xn;
          switch (Ye) {
            case 8:
              K0(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              jt.current === null && (t = !0);
              var O = Ye;
              if (Ye = 0, xn = null, er(e, _, w, O), n && ql) {
                h = 0;
                break e;
              }
              break;
            default:
              O = Ye, Ye = 0, xn = null, er(e, _, w, O);
          }
        }
        Mp(), h = mt;
        break;
      } catch (H) {
        Q4(e, H);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Na = Vi = null, ke = i, fe.H = o, fe.A = s, ze === null && (Je = null, Oe = 0, yo()), h;
  }
  function Mp() {
    for (; ze !== null; ) I4(ze);
  }
  function Op(e, t) {
    var n = ke;
    ke |= 2;
    var i = K4(), o = J4();
    Je !== e || Oe !== t ? (uc = null, rc = qt() + 500, $l(e, t)) : ql = Bi(
      e,
      t
    );
    e: do
      try {
        if (Ye !== 0 && ze !== null) {
          t = ze;
          var s = xn;
          t: switch (Ye) {
            case 1:
              Ye = 0, xn = null, er(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (W2(s)) {
                Ye = 0, xn = null, W4(t);
                break;
              }
              t = function() {
                Ye !== 2 && Ye !== 9 || Je !== e || (Ye = 7), _a(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ye = 7;
              break e;
            case 4:
              Ye = 5;
              break e;
            case 7:
              W2(s) ? (Ye = 0, xn = null, W4(t)) : (Ye = 0, xn = null, er(e, t, s, 7));
              break;
            case 5:
              var h = null;
              switch (ze.tag) {
                case 26:
                  h = ze.memoizedState;
                case 5:
                case 27:
                  var _ = ze;
                  if (h ? Y3(h) : _.stateNode.complete) {
                    Ye = 0, xn = null;
                    var w = _.sibling;
                    if (w !== null) ze = w;
                    else {
                      var O = _.return;
                      O !== null ? (ze = O, fc(O)) : ze = null;
                    }
                    break t;
                  }
              }
              Ye = 0, xn = null, er(e, t, s, 5);
              break;
            case 6:
              Ye = 0, xn = null, er(e, t, s, 6);
              break;
            case 8:
              K0(), mt = 6;
              break e;
            default:
              throw Error(u(462));
          }
        }
        Lp();
        break;
      } catch (H) {
        Q4(e, H);
      }
    while (!0);
    return Na = Vi = null, fe.H = i, fe.A = o, ke = n, ze !== null ? 0 : (Je = null, Oe = 0, yo(), mt);
  }
  function Lp() {
    for (; ze !== null && !is(); )
      I4(ze);
  }
  function I4(e) {
    var t = d4(e.alternate, e, Ya);
    e.memoizedProps = e.pendingProps, t === null ? fc(e) : ze = t;
  }
  function W4(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = l4(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Oe
        );
        break;
      case 11:
        t = l4(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Oe
        );
        break;
      case 5:
        n0(t);
        var i = t;
        i === zt && (we ? (So(i), i.tag === 5 && i.stateNode != null && (Pe = i.stateNode)) : (So(i), we = !0));
      default:
        h4(n, t), t = ze = F2(t, Ya), t = d4(n, t, Ya);
    }
    e.memoizedProps = e.pendingProps, t === null ? fc(e) : ze = t;
  }
  function er(e, t, n, i) {
    Na = Vi = null, n0(t), Ul = null, qr = 0;
    var o = t.return;
    try {
      if (_p(
        e,
        o,
        t,
        n,
        Oe
      )) {
        mt = 1, Go(
          e,
          Hn(n, e.current)
        ), ze = null;
        return;
      }
    } catch (s) {
      if (o !== null) throw ze = o, s;
      mt = 1, Go(
        e,
        Hn(n, e.current)
      ), ze = null;
      return;
    }
    t.flags & 32768 ? (we || i === 1 ? e = !0 : ql || (Oe & 536870912) !== 0 ? e = !1 : (fi = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = jt.current, i !== null && i.tag === 13 && (i.flags |= 16384))), P4(t, e)) : fc(t);
  }
  function fc(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        P4(
          t,
          fi
        );
        return;
      }
      e = t.return;
      var n = Sp(
        t.alternate,
        t,
        Ya
      );
      if (n !== null) {
        ze = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        ze = t;
        return;
      }
      ze = t = e;
    } while (t !== null);
    mt === 0 && (mt = 5);
  }
  function P4(e, t) {
    do {
      var n = wp(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, ze = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        ze = e;
        return;
      }
      ze = e = n;
    } while (e !== null);
    mt = 6, ze = null;
  }
  function $4(e, t, n, i, o, s, h, _, w, O, H, Z) {
    e.cancelPendingCommit = null;
    do
      dc();
    while (rt !== 0);
    if ((ke & 6) !== 0) throw Error(u(327));
    if (t !== null) {
      if (t === e.current) throw Error(u(177));
      e === Je && (ze = Je = null, Oe = 0), el = t, na = e, va = n, q0 = o, Y4 = i, Bp(
        e,
        t,
        n,
        h,
        _,
        w,
        Z
      );
    }
  }
  function Bp(e, t, n, i, o, s, h) {
    var _ = t.lanes | t.childLanes;
    if (Q0 = _, _ |= Ms, l6(
      e,
      n,
      _,
      i,
      o,
      s
    ), Il = null, (n & 335544064) === n ? (Wl = up(e), i = 10262) : (Wl = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Up(Te, function() {
      return $0(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Wo = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = fe.T, fe.T = null, o = pe.p, pe.p = 2, s = ke, ke |= 4;
      try {
        Tp(e, t, n);
      } finally {
        ke = s, pe.p = o, fe.T = i;
      }
    }
    rt = 1, Wo ? Jl = l8(
      h,
      e.containerInfo,
      Wl,
      I0,
      W0,
      jp,
      P0,
      $0,
      Dp
    ) : (I0(), W0(), P0());
  }
  function Dp(e) {
    if (rt !== 0) {
      var t = na.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function jp() {
    rt === 3 && (rt = 0, j4(el, na), rt = 4);
  }
  function I0() {
    if (rt === 1) {
      rt = 0;
      var e = na, t = el, n = va, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = fe.T, fe.T = null;
        var o = pe.p;
        pe.p = 2;
        var s = ke;
        ke |= 4;
        try {
          lu = ec = !1, B4(t, e, n), n = f1;
          var h = M2(e.containerInfo), _ = n.focusedElem, w = n.selectionRange;
          if (h !== _ && _ && _.ownerDocument && R2(
            _.ownerDocument.documentElement,
            _
          )) {
            if (w !== null && Ts(_)) {
              var O = w.start, H = w.end;
              if (H === void 0 && (H = O), "selectionStart" in _)
                _.selectionStart = O, _.selectionEnd = Math.min(
                  H,
                  _.value.length
                );
              else {
                var Z = _.ownerDocument || document, R = Z && Z.defaultView || window;
                if (R.getSelection) {
                  var N = R.getSelection(), ee = _.textContent.length, se = Math.min(w.start, ee), Ce = w.end === void 0 ? se : Math.min(w.end, ee);
                  !N.extend && se > Ce && (h = Ce, Ce = se, se = h);
                  var M = E2(
                    _,
                    se
                  ), A = E2(
                    _,
                    Ce
                  );
                  if (M && A && (N.rangeCount !== 1 || N.anchorNode !== M.node || N.anchorOffset !== M.offset || N.focusNode !== A.node || N.focusOffset !== A.offset)) {
                    var D = Z.createRange();
                    D.setStart(M.node, M.offset), N.removeAllRanges(), se > Ce ? (N.addRange(D), N.extend(A.node, A.offset)) : (D.setEnd(A.node, A.offset), N.addRange(D));
                  }
                }
              }
            }
            for (Z = [], N = _; N = N.parentNode; )
              N.nodeType === 1 && Z.push({
                element: N,
                left: N.scrollLeft,
                top: N.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < Z.length; _++) {
              var X = Z[_];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          or = !!s1, f1 = s1 = null;
        } finally {
          ke = s, pe.p = o, fe.T = i;
        }
      }
      e.current = t, rt = 2;
    }
  }
  function W0() {
    if (rt === 2) {
      rt = 0;
      var e = na, t = el, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = fe.T, fe.T = null;
        var i = pe.p;
        pe.p = 2;
        var o = ke;
        ke |= 4;
        try {
          A4(e, t.alternate, t);
        } finally {
          ke = o, pe.p = i, fe.T = n;
        }
      }
      rt = 3;
    }
  }
  function P0() {
    if (rt === 4 || rt === 3) {
      rt = 0;
      var e = Jl;
      Jl = null, eo();
      var t = na, n = el, i = va, o = Y4, s = (i & 335544064) === i ? 10262 : 10256;
      if ((n.subtreeFlags & s) !== 0 || (n.flags & s) !== 0 ? rt = 5 : (rt = 0, el = na = null, e3(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (mi = null), us(i), n = n.stateNode, Me && typeof Me.onCommitFiberRoot == "function")
        try {
          Me.onCommitFiberRoot(
            ft,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = fe.T, s = pe.p, pe.p = 2, fe.T = null;
        try {
          for (var h = t.onRecoverableError, _ = 0; _ < o.length; _++) {
            var w = o[_];
            h(w.value, {
              componentStack: w.stack
            });
          }
        } finally {
          fe.T = n, pe.p = s;
        }
      }
      if (o = Il, h = Wl, Wl = null, o !== null && (Il = null, h === null && (h = []), e !== null))
        for (w = 0; w < o.length; w++)
          n = (0, o[w])(
            h
          ), n !== void 0 && e.finished.finally(n);
      (va & 3) !== 0 && dc(), _a(t), s = t.pendingLanes, (i & 261930) !== 0 && (s & 42) !== 0 ? t === oc ? cu++ : (cu = 0, oc = t) : (cu = 0, oc = null), su(0);
    }
  }
  function e3(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Xr(t)));
  }
  function dc() {
    return Jl !== null && (Jl.skipTransition(), Jl = null), I0(), W0(), P0(), $0();
  }
  function $0() {
    if (rt !== 5) return !1;
    var e = na, t = Q0;
    Q0 = 0;
    var n = us(va), i = fe.T, o = pe.p;
    try {
      pe.p = 32 > n ? 32 : n, fe.T = null, n = q0, q0 = null;
      var s = na, h = va;
      if (rt = 0, el = na = null, va = 0, (ke & 6) !== 0) throw Error(u(331));
      var _ = ke;
      if (ke |= 4, U4(s.current), N4(
        s,
        s.current,
        h,
        n
      ), ke = _, su(0, !1), Me && typeof Me.onPostCommitFiberRoot == "function")
        try {
          Me.onPostCommitFiberRoot(ft, s);
        } catch {
        }
      return !0;
    } finally {
      pe.p = o, fe.T = i, e3(e, t);
    }
  }
  function t3(e, t, n) {
    t = Hn(n, t), t = g0(e.stateNode, t, 2), e = li(e, t, 2), e !== null && (Mr(e, 2), _a(e));
  }
  function Ge(e, t, n) {
    if (e.tag === 3)
      t3(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          t3(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (mi === null || !mi.has(i))) {
            e = Hn(n, e), n = Wd(2), i = li(t, n, 2), i !== null && (Pd(
              n,
              i,
              t,
              e
            ), Mr(i, 2), _a(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function e1(e, t, n) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Ep();
      var o = /* @__PURE__ */ new Set();
      i.set(t, o);
    } else
      o = i.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), i.set(t, o));
    o.has(n) || (X0 = !0, o.add(n), e = Np.bind(null, e, t, n), t.then(e, e));
  }
  function Np(e, t, n) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Je === e && (Oe & n) === n && ((mt === 4 || mt === 3 && (Oe & 62914560) === Oe && 300 > qt() - lc) && (ke & 2) === 0 ? $l(e, 0) : ic |= n, Kl === Oe && (Kl = 0)), _a(e);
  }
  function n3(e, t) {
    t === 0 && (t = Vf()), e = Hi(e, t), e !== null && (Mr(e, t), _a(e));
  }
  function kp(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), n3(e, n);
  }
  function Hp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(u(314));
    }
    i !== null && i.delete(t), n3(e, n);
  }
  function Up(e, t) {
    return Er(e, t);
  }
  var tr = null, nr = null, t1 = !1, mc = !1, n1 = !1, pi = 0;
  function _a(e) {
    e !== nr && e.next === null && (nr === null ? tr = nr = e : nr = nr.next = e), mc = !0, t1 || (t1 = !0, Vp());
  }
  function su(e, t) {
    if (!n1 && mc) {
      n1 = !0;
      do
        for (var n = !1, i = tr; i !== null; ) {
          if (e !== 0) {
            var o = i.pendingLanes;
            if (o === 0) var s = 0;
            else {
              var h = i.suspendedLanes, _ = i.pingedLanes;
              s = (1 << 31 - Lt(42 | e) + 1) - 1, s &= o & ~(h & ~_), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (n = !0, r3(i, s));
          } else
            s = Oe, s = bl(
              i,
              i === Je ? s : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (s & 3) === 0 || Bi(i, s) || (n = !0, r3(i, s));
          i = i.next;
        }
      while (n);
      n1 = !1;
    }
  }
  function Fp() {
    a3();
  }
  function a3() {
    mc = t1 = !1;
    var e = 0;
    pi !== 0 && Pp() && (e = pi);
    for (var t = qt(), n = null, i = tr; i !== null; ) {
      var o = i.next, s = i3(i, t);
      s === 0 ? (i.next = null, n === null ? tr = o : n.next = o, o === null && (nr = n)) : (n = i, (e !== 0 || (s & 3) !== 0) && (mc = !0)), i = o;
    }
    rt !== 0 && rt !== 5 || su(e), pi !== 0 && (pi = 0);
  }
  function i3(e, t) {
    for (var n = e.suspendedLanes, i = e.pingedLanes, o = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var h = 31 - Lt(s), _ = 1 << h, w = o[h];
      w === -1 ? ((_ & n) === 0 || (_ & i) !== 0) && (o[h] = i6(_, t)) : w <= t && (e.expiredLanes |= _), s &= ~_;
    }
    if (t = Je, n = Oe, n = bl(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, n === 0 || e === t && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && Rr(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Bi(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (i !== null && Rr(i), us(n)) {
        case 2:
        case 8:
          n = $;
          break;
        case 32:
          n = Te;
          break;
        case 268435456:
          n = lt;
          break;
        default:
          n = Te;
      }
      return i = l3.bind(null, e), n = Er(n, i), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return i !== null && i !== null && Rr(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function l3(e, t) {
    if (rt !== 0 && rt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (dc() && e.callbackNode !== n)
      return null;
    var i = Oe;
    return i = bl(
      e,
      e === Je ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (X4(e, i, t), i3(e, qt()), e.callbackNode != null && e.callbackNode === n ? l3.bind(null, e) : null);
  }
  function r3(e, t) {
    if (dc()) return null;
    X4(e, t, !0);
  }
  function Vp() {
    e8(function() {
      (ke & 6) !== 0 ? Er(
        re,
        Fp
      ) : a3();
    });
  }
  function a1() {
    if (pi === 0) {
      var e = Xi;
      e === 0 && (e = Wn, Wn <<= 1, (Wn & 261888) === 0 && (Wn = 256)), pi = e;
    }
    return pi;
  }
  function u3(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : oo(e);
  }
  function Yp(e, t, n, i, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var s = u3(
        (o[ln] || null).action
      ), h = i.submitter;
      h && (t = (t = h[ln] || null) ? u3(t.formAction) : h.getAttribute("formAction"), t !== null && (s = t, h = null));
      var _ = new mo(
        "action",
        "action",
        null,
        i,
        o
      );
      e.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (pi !== 0) {
                  var w = new FormData(o, h);
                  f0(
                    n,
                    {
                      pending: !0,
                      data: w,
                      method: o.method,
                      action: s
                    },
                    null,
                    w
                  );
                }
              } else
                typeof s == "function" && (_.preventDefault(), w = new FormData(o, h), f0(
                  n,
                  {
                    pending: !0,
                    data: w,
                    method: o.method,
                    action: s
                  },
                  s,
                  w
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var i1 = 0; i1 < Rs.length; i1++) {
    var l1 = Rs[i1], Gp = l1.toLowerCase(), Xp = l1[0].toUpperCase() + l1.slice(1);
    Pn(
      Gp,
      "on" + Xp
    );
  }
  Pn(B2, "onAnimationEnd"), Pn(D2, "onAnimationIteration"), Pn(j2, "onAnimationStart"), Pn("dblclick", "onDoubleClick"), Pn("focusin", "onFocus"), Pn("focusout", "onBlur"), Pn($6, "onTransitionRun"), Pn(ep, "onTransitionStart"), Pn(tp, "onTransitionCancel"), Pn(N2, "onTransitionEnd"), wl("onMouseEnter", ["mouseout", "mouseover"]), wl("onMouseLeave", ["mouseout", "mouseover"]), wl("onPointerEnter", ["pointerout", "pointerover"]), wl("onPointerLeave", ["pointerout", "pointerover"]), ji(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ji(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ji("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ji(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ji(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ji(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Zp = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fu)
  );
  function o3(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var i = e[n], o = i.event;
      i = i.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var h = i.length - 1; 0 <= h; h--) {
            var _ = i[h], w = _.instance, O = _.currentTarget;
            if (_ = _.listener, w !== s && o.isPropagationStopped())
              break e;
            s = _, o.currentTarget = O;
            try {
              s(o);
            } catch (H) {
              go(H);
            }
            o.currentTarget = null, s = w;
          }
        else
          for (h = 0; h < i.length; h++) {
            if (_ = i[h], w = _.instance, O = _.currentTarget, _ = _.listener, w !== s && o.isPropagationStopped())
              break e;
            s = _, o.currentTarget = O;
            try {
              s(o);
            } catch (H) {
              go(H);
            }
            o.currentTarget = null, s = w;
          }
      }
    }
  }
  function Ae(e, t) {
    var n = t[qf];
    n === void 0 && (n = t[qf] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    n.has(i) || (c3(t, e, 2, !1), n.add(i));
  }
  function r1(e, t, n) {
    var i = 0;
    t && (i |= 4), c3(
      n,
      e,
      i,
      t
    );
  }
  var hc = "_reactListening" + Math.random().toString(36).slice(2);
  function u1(e) {
    if (!e[hc]) {
      e[hc] = !0, If.forEach(function(n) {
        n !== "selectionchange" && (Zp.has(n) || r1(n, !1, e), r1(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[hc] || (t[hc] = !0, r1("selectionchange", !1, t));
    }
  }
  function c3(e, t, n, i) {
    switch (P3(t)) {
      case 2:
        var o = k8;
        break;
      case 8:
        o = H8;
        break;
      default:
        o = A1;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !ps || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), i ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function o1(e, t, n, i, o) {
    var s = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var h = i.tag;
        if (h === 3 || h === 4) {
          var _ = i.stateNode.containerInfo;
          if (_ === o) break;
          if (h === 4)
            for (h = i.return; h !== null; ) {
              var w = h.tag;
              if ((w === 3 || w === 4) && h.stateNode.containerInfo === o)
                return;
              h = h.return;
            }
          for (; _ !== null; ) {
            if (h = Di(_), h === null) return;
            if (w = h.tag, w === 5 || w === 6 || w === 26 || w === 27) {
              i = s = h;
              continue e;
            }
            _ = _.parentNode;
          }
        }
        i = i.return;
      }
    c2(function() {
      var O = s, H = ms(n), Z = [];
      e: {
        var R = k2.get(e);
        if (R !== void 0) {
          var N = mo, ee = e;
          switch (e) {
            case "keypress":
              if (so(n) === 0) break e;
            case "keydown":
            case "keyup":
              N = R6;
              break;
            case "focusin":
              ee = "focus", N = _s;
              break;
            case "focusout":
              ee = "blur", N = _s;
              break;
            case "beforeblur":
            case "afterblur":
              N = _s;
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
              N = d2;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              N = y6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              N = D6;
              break;
            case B2:
            case D2:
            case j2:
              N = b6;
              break;
            case N2:
              N = N6;
              break;
            case "scroll":
            case "scrollend":
              N = p6;
              break;
            case "wheel":
              N = H6;
              break;
            case "copy":
            case "cut":
            case "paste":
              N = C6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              N = h2;
              break;
            case "submit":
              N = L6;
              break;
            case "toggle":
            case "beforetoggle":
              N = F6;
          }
          var se = (t & 4) !== 0, Ce = !se && (e === "scroll" || e === "scrollend"), M = se ? R !== null ? R + "Capture" : null : R;
          se = [];
          for (var A = O, D; A !== null; ) {
            var X = A;
            if (D = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || D === null || M === null || (X = Br(A, M), X != null && se.push(
              du(A, X, D)
            )), Ce) break;
            A = A.return;
          }
          0 < se.length && (R = new N(
            R,
            ee,
            null,
            n,
            H
          ), Z.push({ event: R, listeners: se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (N = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", N && n !== ds && (ee = n.relatedTarget || n.fromElement) && (Di(ee) || ee[xl]))
            break e;
          (R || N) && (ee = H.window === H ? H : (N = H.ownerDocument) ? N.defaultView || N.parentWindow : window, R ? (N = n.relatedTarget || n.toElement, R = O, N = N ? Di(N) : null, N !== null && (Ce = f(N), se = N.tag, N !== Ce || se !== 5 && se !== 27 && se !== 6) && (N = null)) : (R = null, N = O), R !== N && (se = d2, X = "onMouseLeave", M = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (se = h2, X = "onPointerLeave", M = "onPointerEnter", A = "pointer"), Ce = R == null ? ee : Lr(R), D = N == null ? ee : Lr(N), ee = new se(
            X,
            A + "leave",
            R,
            n,
            H
          ), ee.target = Ce, ee.relatedTarget = D, X = null, Di(H) === O && (se = new se(
            M,
            A + "enter",
            N,
            n,
            H
          ), se.target = D, se.relatedTarget = Ce, X = se), Ce = X, se = R && N ? Q(
            R,
            N,
            Qp
          ) : null, R !== null && s3(
            Z,
            ee,
            R,
            se,
            !1
          ), N !== null && Ce !== null && s3(
            Z,
            Ce,
            N,
            se,
            !0
          )));
        }
        e: {
          if (R = O ? Lr(O) : window, N = R.nodeName && R.nodeName.toLowerCase(), N === "select" || N === "input" && R.type === "file")
            var oe = C2;
          else if (b2(R))
            if (S2)
              oe = I6;
            else {
              oe = K6;
              var Le = q6;
            }
          else
            N = R.nodeName, !N || N.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? O && fs(O.elementType) && (oe = C2) : oe = J6;
          if (oe && (oe = oe(e, O))) {
            x2(
              Z,
              oe,
              n,
              H
            );
            break e;
          }
          Le && Le(e, R, O);
        }
        switch (Le = O ? Lr(O) : window, e) {
          case "focusin":
            (b2(Le) || Le.contentEditable === "true") && (Ml = Le, zs = O, Vr = null);
            break;
          case "focusout":
            Vr = zs = Ml = null;
            break;
          case "mousedown":
            As = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            As = !1, O2(Z, n, H);
            break;
          case "selectionchange":
            if (P6) break;
          case "keydown":
          case "keyup":
            O2(Z, n, H);
        }
        var me;
        if (xs)
          e: {
            switch (e) {
              case "compositionstart":
                var ge = "onCompositionStart";
                break e;
              case "compositionend":
                ge = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ge = "onCompositionUpdate";
                break e;
            }
            ge = void 0;
          }
        else
          Rl ? v2(e, n) && (ge = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ge = "onCompositionStart");
        ge && (p2 && n.locale !== "ko" && (Rl || ge !== "onCompositionStart" ? ge === "onCompositionEnd" && Rl && (me = s2()) : (Ia = H, gs = "value" in Ia ? Ia.value : Ia.textContent, Rl = !0)), Le = pc(O, ge), 0 < Le.length && (ge = new m2(
          ge,
          e,
          null,
          n,
          H
        ), Z.push({ event: ge, listeners: Le }), me ? ge.data = me : (me = _2(n), me !== null && (ge.data = me)))), (me = Y6 ? G6(e, n) : X6(e, n)) && (ge = pc(O, "onBeforeInput"), 0 < ge.length && (Le = new m2(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          H
        ), Z.push({
          event: Le,
          listeners: ge
        }), Le.data = me)), Yp(
          Z,
          e,
          O,
          n,
          H
        );
      }
      o3(Z, t);
    });
  }
  function du(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function pc(e, t) {
    for (var n = t + "Capture", i = []; e !== null; ) {
      var o = e, s = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || s === null || (o = Br(e, n), o != null && i.unshift(
        du(e, o, s)
      ), o = Br(e, t), o != null && i.push(
        du(e, o, s)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function Qp(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function s3(e, t, n, i, o) {
    for (var s = t._reactName, h = []; n !== null && n !== i; ) {
      var _ = n, w = _.alternate, O = _.stateNode;
      if (_ = _.tag, w !== null && w === i) break;
      _ !== 5 && _ !== 26 && _ !== 27 || O === null || (w = O, o ? (O = Br(n, s), O != null && h.unshift(
        du(n, O, w)
      )) : o || (O = Br(n, s), O != null && h.push(
        du(n, O, w)
      ))), n = n.return;
    }
    h.length !== 0 && e.push({ event: t, listeners: h });
  }
  var qp = /\r\n?/g, Kp = /\u0000|\uFFFD/g;
  function f3(e) {
    return (typeof e == "string" ? e : "" + e).replace(qp, `
`).replace(Kp, "");
  }
  function d3(e, t) {
    return t = f3(t), f3(e) === t;
  }
  function Xe(e, t, n, i, o, s) {
    switch (n) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || zl(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && zl(e, "" + i);
        else return;
        break;
      case "className":
        uo(e, "class", i);
        break;
      case "tabIndex":
        uo(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        uo(e, n, i);
        break;
      case "style":
        u2(e, i, s);
        return;
      case "data":
        if (t !== "object") {
          uo(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = oo(i), e.setAttribute(n, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (n === "formAction" ? (t !== "input" && Xe(e, t, "name", o.name, o, null), Xe(
            e,
            t,
            "formEncType",
            o.formEncType,
            o,
            null
          ), Xe(
            e,
            t,
            "formMethod",
            o.formMethod,
            o,
            null
          ), Xe(
            e,
            t,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (Xe(e, t, "encType", o.encType, o, null), Xe(e, t, "method", o.method, o, null), Xe(e, t, "target", o.target, o, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(n);
          break;
        }
        i = oo(i), e.setAttribute(n, i);
        break;
      case "onClick":
        i != null && (e.onclick = ca);
        return;
      case "onScroll":
        i != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Ae("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (o.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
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
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = oo(i), e.setAttributeNS(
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
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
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
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(n, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(n, i) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(n) : e.setAttribute(n, i);
        break;
      case "popover":
        Ae("beforetoggle", e), Ae("toggle", e), ro(e, "popover", i);
        break;
      case "xlinkActuate":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Ma(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Ma(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        ro(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = m6.get(n) || n, ro(e, n, i);
        else return;
    }
    Ne = !0;
  }
  function c1(e, t, n, i, o, s) {
    switch (n) {
      case "style":
        u2(e, i, s);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(u(61));
          if (n = i.__html, n != null) {
            if (o.children != null) throw Error(u(60));
            (s != null ? s.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof i == "string") zl(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          zl(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Ae("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = ca);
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
        if (!Wf.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), s = n.slice(2, o ? n.length - 7 : void 0), t = e[ln] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(s, t, o), typeof i == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(s, i, o);
              break e;
            }
            Ne = !0, n in e ? e[n] = i : i === !0 ? e.setAttribute(n, "") : ro(e, n, i);
          }
        return;
    }
    Ne = !0;
  }
  function Ht(e, t, n) {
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
        Ae("error", e), Ae("load", e);
        var i = !1, o = !1, s;
        for (s in n)
          if (n.hasOwnProperty(s)) {
            var h = n[s];
            if (h != null)
              switch (s) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(u(137, t));
                default:
                  Xe(e, t, s, h, n, null);
              }
          }
        o && Xe(e, t, "srcSet", n.srcSet, n, null), i && Xe(e, t, "src", n.src, n, null);
        return;
      case "input":
        Ae("invalid", e);
        var _ = s = h = o = null, w = null, O = null;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var H = n[i];
            if (H != null)
              switch (i) {
                case "name":
                  o = H;
                  break;
                case "type":
                  h = H;
                  break;
                case "checked":
                  w = H;
                  break;
                case "defaultChecked":
                  O = H;
                  break;
                case "value":
                  s = H;
                  break;
                case "defaultValue":
                  _ = H;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (H != null)
                    throw Error(u(137, t));
                  break;
                default:
                  Xe(e, t, i, H, n, null);
              }
          }
        a2(
          e,
          s,
          _,
          w,
          O,
          h,
          o,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), i = h = s = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (_ = n[o], _ != null))
            switch (o) {
              case "value":
                s = _;
                break;
              case "defaultValue":
                h = _;
                break;
              case "multiple":
                i = _;
              default:
                Xe(e, t, o, _, n, null);
            }
        t = s, n = h, e.multiple = !!i, t != null ? Tl(e, !!i, t, !1) : n != null && Tl(e, !!i, n, !0);
        return;
      case "textarea":
        Ae("invalid", e), s = o = i = null;
        for (h in n)
          if (n.hasOwnProperty(h) && (_ = n[h], _ != null))
            switch (h) {
              case "value":
                i = _;
                break;
              case "defaultValue":
                o = _;
                break;
              case "children":
                s = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(u(91));
                break;
              default:
                Xe(e, t, h, _, n, null);
            }
        l2(e, i, o, s);
        return;
      case "option":
        for (w in n)
          if (n.hasOwnProperty(w) && (i = n[w], i != null))
            switch (w) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Xe(e, t, w, i, n, null);
            }
        return;
      case "dialog":
        Ae("beforetoggle", e), Ae("toggle", e), Ae("cancel", e), Ae("close", e);
        break;
      case "iframe":
      case "object":
        Ae("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < fu.length; i++)
          Ae(fu[i], e);
        break;
      case "image":
        Ae("error", e), Ae("load", e);
        break;
      case "details":
        Ae("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ae("error", e), Ae("load", e);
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
          if (n.hasOwnProperty(O) && (i = n[O], i != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(u(137, t));
              default:
                Xe(e, t, O, i, n, null);
            }
        return;
      default:
        if (fs(t)) {
          for (H in n)
            n.hasOwnProperty(H) && (i = n[H], i !== void 0 && c1(
              e,
              t,
              H,
              i,
              n,
              void 0
            ));
          return;
        }
    }
    for (_ in n)
      n.hasOwnProperty(_) && (i = n[_], i != null && Xe(e, t, _, i, n, null));
  }
  var Jp = {};
  function Ip(e, t, n, i) {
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
        var o = null, s = null, h = null, _ = null, w = null, O = null, H = null;
        for (N in n) {
          var Z = n[N];
          if (n.hasOwnProperty(N) && Z != null)
            switch (N) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                w = Z;
              default:
                i.hasOwnProperty(N) || Xe(e, t, N, null, i, Z);
            }
        }
        for (var R in i) {
          var N = i[R];
          if (Z = n[R], i.hasOwnProperty(R) && (N != null || Z != null))
            switch (R) {
              case "type":
                N !== Z && (Ne = !0), s = N;
                break;
              case "name":
                N !== Z && (Ne = !0), o = N;
                break;
              case "checked":
                N !== Z && (Ne = !0), O = N;
                break;
              case "defaultChecked":
                N !== Z && (Ne = !0), H = N;
                break;
              case "value":
                N !== Z && (Ne = !0), h = N;
                break;
              case "defaultValue":
                N !== Z && (Ne = !0), _ = N;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(u(137, t));
                break;
              default:
                N !== Z && Xe(
                  e,
                  t,
                  R,
                  N,
                  i,
                  Z
                );
            }
        }
        cs(
          e,
          h,
          _,
          w,
          O,
          H,
          s,
          o
        );
        return;
      case "select":
        N = h = _ = R = null;
        for (s in n)
          if (w = n[s], n.hasOwnProperty(s) && w != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                N = w;
              default:
                i.hasOwnProperty(s) || Xe(
                  e,
                  t,
                  s,
                  null,
                  i,
                  w
                );
            }
        for (o in i)
          if (s = i[o], w = n[o], i.hasOwnProperty(o) && (s != null || w != null))
            switch (o) {
              case "value":
                s !== w && (Ne = !0), R = s;
                break;
              case "defaultValue":
                s !== w && (Ne = !0), _ = s;
                break;
              case "multiple":
                s !== w && (Ne = !0), h = s;
              default:
                s !== w && Xe(
                  e,
                  t,
                  o,
                  s,
                  i,
                  w
                );
            }
        t = _, n = h, i = N, R != null ? Tl(e, !!n, R, !1) : !!i != !!n && (t != null ? Tl(e, !!n, t, !0) : Tl(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        N = R = null;
        for (_ in n)
          if (o = n[_], n.hasOwnProperty(_) && o != null && !i.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xe(e, t, _, null, i, o);
            }
        for (h in i)
          if (o = i[h], s = n[h], i.hasOwnProperty(h) && (o != null || s != null))
            switch (h) {
              case "value":
                o !== s && (Ne = !0), R = o;
                break;
              case "defaultValue":
                o !== s && (Ne = !0), N = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(u(91));
                break;
              default:
                o !== s && Xe(e, t, h, o, i, s);
            }
        i2(e, R, N);
        return;
      case "option":
        for (var ee in n)
          if (R = n[ee], n.hasOwnProperty(ee) && R != null && !i.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Xe(
                  e,
                  t,
                  ee,
                  null,
                  i,
                  R
                );
            }
        for (w in i)
          if (R = i[w], N = n[w], i.hasOwnProperty(w) && R !== N && (R != null || N != null))
            switch (w) {
              case "selected":
                R !== N && (Ne = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Xe(
                  e,
                  t,
                  w,
                  R,
                  i,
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
        for (var se in n)
          R = n[se], n.hasOwnProperty(se) && R != null && !i.hasOwnProperty(se) && Xe(e, t, se, null, i, R);
        for (O in i)
          if (R = i[O], N = n[O], i.hasOwnProperty(O) && R !== N && (R != null || N != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(u(137, t));
                break;
              default:
                Xe(
                  e,
                  t,
                  O,
                  R,
                  i,
                  N
                );
            }
        return;
      default:
        if (fs(t)) {
          for (var Ce in n)
            R = n[Ce], n.hasOwnProperty(Ce) && R !== void 0 && !i.hasOwnProperty(Ce) && c1(
              e,
              t,
              Ce,
              void 0,
              i,
              R
            );
          for (H in i)
            R = i[H], N = n[H], !i.hasOwnProperty(H) || R === N || R === void 0 && N === void 0 || c1(
              e,
              t,
              H,
              R,
              i,
              N
            );
          return;
        }
    }
    for (var M in n)
      R = n[M], n.hasOwnProperty(M) && R != null && !i.hasOwnProperty(M) && Xe(e, t, M, null, i, R);
    for (Z in i)
      R = i[Z], N = n[Z], !i.hasOwnProperty(Z) || R === N || R == null && N == null || Xe(e, t, Z, R, i, N);
  }
  function m3(e) {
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
  function Wp() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), i = 0; i < n.length; i++) {
        var o = n[i], s = o.transferSize, h = o.initiatorType, _ = o.duration;
        if (s && _ && m3(h)) {
          for (h = 0, _ = o.responseEnd, i += 1; i < n.length; i++) {
            var w = n[i], O = w.startTime;
            if (O > _) break;
            var H = w.transferSize, Z = w.initiatorType;
            H && m3(Z) && (w = w.responseEnd, h += H * (w < _ ? 1 : (_ - O) / (w - O)));
          }
          if (--i, t += 8 * (s + h) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var s1 = null, f1 = null;
  function mu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function h3(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function p3(e, t) {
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
  function g3(e, t, n, i) {
    return n = mu(
      n
    ).createElement(e), n[Bt] = i, n[ln] = t, Ht(n, e, t), Tt(n), n;
  }
  function d1(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var m1 = null;
  function Pp() {
    var e = window.event;
    return e && e.type === "popstate" ? e === m1 ? !1 : (m1 = e, !0) : (m1 = null, !1);
  }
  var h1 = typeof setTimeout == "function" ? setTimeout : void 0, $p = typeof clearTimeout == "function" ? clearTimeout : void 0, y3 = typeof Promise == "function" ? Promise : void 0, v3 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : h1, e8 = typeof queueMicrotask == "function" ? queueMicrotask : typeof y3 < "u" ? function(e) {
    return y3.resolve(null).then(e).catch(t8);
  } : h1;
  function t8(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function gi(e) {
    return e === "head";
  }
  function _3(e, t) {
    var n = t, i = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (i === 0) {
            e.removeChild(o), cr(t);
            return;
          }
          i--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          i++;
        else if (n === "html")
          C1(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, C1(n);
          for (var s = n.firstChild; s; ) {
            var h = s.nextSibling, _ = s.nodeName;
            s[Or] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && s.rel.toLowerCase() === "stylesheet" || n.removeChild(s), s = h;
          }
        } else
          n === "body" && C1(e.ownerDocument.body);
      n = o;
    } while (n);
    cr(t);
  }
  function b3(e, t) {
    var n = e;
    e = 0;
    do {
      var i = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), i && i.nodeType === 8)
        if (n = i.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = i;
    } while (n);
  }
  function x3(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var i = 1;
      else
        for (var o = i = 0; o < t.length; o++) {
          var s = t[o];
          0 < s.width && 0 < s.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function C3(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function n8(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function p1(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return n8(t, n, e);
  }
  function a8(e) {
    return e.documentElement.clientHeight;
  }
  function i8(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function l8(e, t, n, i, o, s, h, _, w) {
    var O = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var H = O.startViewTransition({
        update: function() {
          var R = O.defaultView, N = R.navigation && R.navigation.transition, ee = O.fonts.status;
          i();
          var se = [];
          if (ee === "loaded" && (a8(O), O.fonts.status === "loading" && se.push(O.fonts.ready)), ee = se.length, e !== null)
            for (var Ce = e.suspenseyImages, M = 0, A = 0; A < Ce.length; A++) {
              var D = Ce[A];
              if (!D.complete) {
                var X = D.getBoundingClientRect();
                if (0 < X.bottom && 0 < X.right && X.top < R.innerHeight && X.left < R.innerWidth) {
                  if (M += G3(D), M > vc) {
                    se.length = ee;
                    break;
                  }
                  D = new Promise(
                    i8.bind(D)
                  ), se.push(D);
                }
              }
            }
          if (0 < se.length)
            return R = Promise.race([
              Promise.all(se),
              new Promise(function(oe) {
                return setTimeout(oe, 500);
              })
            ]).then(o, o), (N ? Promise.allSettled([N.finished, R]) : R).then(s, s);
          if (o(), N)
            return N.finished.then(
              s,
              s
            );
          s();
        },
        types: n
      });
      O.__reactViewTransition = H;
      var Z = [];
      return H.ready.then(
        function() {
          for (var R = O.documentElement.getAnimations({
            subtree: !0
          }), N = 0; N < R.length; N++) {
            var ee = R[N], se = ee.effect, Ce = se.pseudoElement;
            if (Ce != null && Ce.startsWith("::view-transition")) {
              Z.push(ee), ee = se.getKeyframes();
              for (var M = Ce = void 0, A = !0, D = 0; D < ee.length; D++) {
                var X = ee[D], oe = X.width;
                if (Ce === void 0) Ce = oe;
                else if (Ce !== oe) {
                  A = !1;
                  break;
                }
                if (oe = X.height, M === void 0) M = oe;
                else if (M !== oe) {
                  A = !1;
                  break;
                }
                delete X.width, delete X.height, X.transform === "none" && delete X.transform;
              }
              A && Ce !== void 0 && M !== void 0 && (se.setKeyframes(ee), A = getComputedStyle(
                se.target,
                se.pseudoElement
              ), A.width !== Ce || A.height !== M) && (A = ee[0], A.width = Ce, A.height = M, A = ee[ee.length - 1], A.width = Ce, A.height = M, se.setKeyframes(ee));
            }
          }
          h();
        },
        function(R) {
          O.__reactViewTransition === H && (O.__reactViewTransition = null);
          try {
            if (typeof R == "object" && R !== null)
              switch (R.name) {
                case "InvalidStateError":
                  (R.message === "View transition was skipped because document visibility state is hidden." || R.message === "Skipping view transition because document visibility state has become hidden." || R.message === "Skipping view transition because viewport size changed." || R.message === "Transition was aborted because of invalid state") && (R = null);
              }
            R !== null && w(R);
          } finally {
            i(), o(), h();
          }
        }
      ), H.finished.finally(function() {
        for (var R = 0; R < Z.length; R++)
          Z[R].cancel();
        O.__reactViewTransition === H && (O.__reactViewTransition = null), _();
      }), H;
    } catch {
      return i(), o(), h(), null;
    }
  }
  function tl(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  tl.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : k({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, tl.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), i = [], o = 0; o < n.length; o++) {
      var s = n[o].effect;
      s !== null && s.target === e && s.pseudoElement === t && i.push(n[o]);
    }
    return i;
  }, tl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function S3(e) {
    return {
      name: e,
      group: new tl("group", e),
      imagePair: new tl("image-pair", e),
      old: new tl("old", e),
      new: new tl("new", e)
    };
  }
  function wn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  wn.prototype.addEventListener = function(e, t, n) {
    var i = null, o = null;
    if (!(n != null && typeof n != "boolean" && (i = n.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (T3(s, e, t, n) === -1) {
        var h = this, _ = t;
        n != null && typeof n != "boolean" && n.once === !0 && (_ = function(w) {
          h.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, w) : t.handleEvent(w);
        }), i !== null && (o = h.removeEventListener.bind(
          h,
          e,
          t,
          n
        ), i.addEventListener("abort", o, { once: !0 }), o = i.removeEventListener.bind(i, "abort", o)), i = ar(n), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: _,
          cleanup: o
        }), v(
          this._fragmentFiber.child,
          !1,
          r8,
          e,
          _,
          i
        );
      }
      this._eventListeners = s;
    }
  };
  function r8(e, t, n, i) {
    return E(e).addEventListener(
      t,
      n,
      i
    ), !1;
  }
  wn.prototype.removeEventListener = function(e, t, n) {
    var i = this._eventListeners;
    if (i !== null && (t = T3(
      i,
      e,
      t,
      n
    ), t !== -1)) {
      var o = i[t];
      n = o.attachedListener;
      var s = o.cleanup;
      o = ar(o.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        u8,
        e,
        n,
        o
      ), i.splice(t, 1), s !== null && s();
    }
  };
  function u8(e, t, n, i) {
    return E(e).removeEventListener(
      t,
      n,
      i
    ), !1;
  }
  function ar(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function w3(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function T3(e, t, n, i) {
    if (e.length === 0) return -1;
    i = w3(i);
    for (var o = 0; o < e.length; o++) {
      var s = e[o];
      if (s.type === t && s.listener === n && w3(s.optionsOrUseCapture) === i)
        return o;
    }
    return -1;
  }
  wn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = E(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var s = n[o];
          i.addEventListener(
            s.type,
            s.attachedListener,
            ar(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          s = n[o], i.removeEventListener(
            s.type,
            s.attachedListener,
            ar(s.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, wn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      z3,
      e,
      void 0,
      void 0
    );
  };
  function z3(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), _8(e, t));
  }
  wn.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      g1,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !z3(t[n], e); n--) ;
  };
  function g1(e, t) {
    return t.push(e), !1;
  }
  wn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = E(e), e = mu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      o8,
      e,
      void 0,
      void 0
    ));
  };
  function o8(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  wn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      c8,
      e,
      void 0,
      void 0
    );
  };
  function c8(e, t) {
    return e.tag === 6 || (e = E(e), t.observe(e)), !1;
  }
  wn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        s8,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < aa.length; n++) {
        var i = aa[n];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : aa[t++] = i;
      }
      aa.length = t;
    }
  };
  function s8(e, t) {
    return e.tag === 6 || (e = E(e), t.unobserve(e)), !1;
  }
  var aa = [], y1 = !1;
  function f8(e, t, n) {
    aa.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), y1 || (y1 = !0, b8(function() {
      y1 = !1;
      var i = aa;
      aa = [];
      for (var o = 0; o < i.length; o++) {
        var s = i[o];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  wn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      d8,
      e,
      void 0,
      void 0
    ), e;
  };
  function d8(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = E(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  wn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : E(t).getRootNode(e);
  }, wn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      g1,
      n,
      void 0,
      void 0
    );
    var i = E(t);
    if (n.length === 0) {
      if (n = i, C(this._fragmentFiber)) {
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
      var o = i = n.compareDocumentPosition(e);
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = T(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = E(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = E(n[0]), o = E(n[n.length - 1]);
    var s = C(this._fragmentFiber) ? t.parentElement : i;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var h = t.compareDocumentPosition(e), _ = o.compareDocumentPosition(e), w = h & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = i && s && h & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || s && o === e || w || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !s && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : h, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || m8(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function m8(e, t, n, i, o) {
    var s = Di(o);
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
        return s = o.ownerDocument, o === s || o === s.documentElement || o === s.body;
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === n) && (t = Q(
      n,
      s,
      B
    ), t === null ? t = !1 : (v(
      t,
      !0,
      F,
      s,
      n
    ), s = L, L = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === i) && (t = Q(
      i,
      s,
      B
    ), t === null ? t = !1 : (v(
      t,
      !0,
      V,
      s,
      i
    ), s = L, U = L = null, t = s !== null)), t) : !1;
  }
  function A3(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  wn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(u(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      g1,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var i = T(
        this._fragmentFiber
      );
      if (i = n ? i[1] || i[0] || b(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = E(i), A3(e, n);
        return;
      }
      if (i = E(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          n = "host" in i ? i.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        i.scrollIntoView(e);
      }
    }
    for (i = n ? t.length - 1 : 0; i !== (n ? -1 : t.length); ) {
      var o = t[i];
      o.tag === 6 ? (o = E(o), A3(o, n)) : E(o).scrollIntoView(e), i += n ? -1 : 1;
    }
  };
  function h8(e, t) {
    return e = E(e), E3(e, t), !1;
  }
  function E3(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function R3(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = n[i];
        e.addEventListener(
          o.type,
          o.attachedListener,
          ar(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      for (var h = 0, _ = 0; _ < aa.length; _++) {
        var w = aa[_];
        (w.fragmentInstance !== t || w.observer !== s || w.instance !== e) && (aa[h++] = w);
      }
      aa.length = h, s.observe(e);
    }), E3(e, t));
  }
  function p8(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var i = 0; i < n.length; i++) {
        var o = n[i];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          ar(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(s) {
      typeof s.rootMargin == "string" ? f8(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function v1(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          v1(n), lo(n);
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
  function g8(e, t, n, i) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Or])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = Gn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function y8(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function M3(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Gn(e.nextSibling), e === null)) return null;
    return e;
  }
  function _1(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function b1(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function v8(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), n.removeEventListener("DOMContentLoaded", i);
      };
      n.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function Gn(e) {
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
  var x1 = null;
  function O3(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Gn(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function L3(e) {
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
  function _8(e, t) {
    function n() {
      i = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var i = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return i;
  }
  function b8(e) {
    v3(function() {
      v3(function(t) {
        return e(t);
      });
    });
  }
  function B3(e, t, n) {
    switch (t = mu(n), e) {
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
  function D3(e, t, n) {
    for (var i in n) {
      var o = n[i];
      n.hasOwnProperty(i) && o != null && Xe(e, t, i, null, Jp, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ca && (e.onclick = null), lo(e);
  }
  function C1(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    lo(e);
  }
  var Xn = /* @__PURE__ */ new Map(), j3 = /* @__PURE__ */ new Set();
  function hu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ga = pe.d;
  pe.d = {
    f: x8,
    r: C8,
    D: S8,
    C: w8,
    L: T8,
    m: z8,
    X: E8,
    S: A8,
    M: R8
  };
  function x8() {
    var e = Ga.f(), t = cc();
    return e || t;
  }
  function C8(e) {
    var t = Cl(e);
    t !== null && t.tag === 5 && t.type === "form" ? kd(t) : Ga.r(e);
  }
  var ir = typeof document > "u" ? null : document;
  function N3(e, t, n) {
    var i = ir;
    if (i && typeof t == "string" && t) {
      var o = Nn(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), j3.has(o) || (j3.add(o), e = { rel: e, crossOrigin: n, href: t }, i.querySelector(o) === null && (t = i.createElement("link"), Ht(t, "link", e), Tt(t), i.head.appendChild(t)));
    }
  }
  function S8(e) {
    Ga.D(e), N3("dns-prefetch", e, null);
  }
  function w8(e, t) {
    Ga.C(e, t), N3("preconnect", e, t);
  }
  function T8(e, t, n) {
    Ga.L(e, t, n);
    var i = ir;
    if (i && e && t) {
      var o = 'link[rel="preload"][as="' + Nn(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Nn(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Nn(
        n.imageSizes
      ) + '"]')) : o += '[href="' + Nn(e) + '"]';
      var s = o;
      switch (t) {
        case "style":
          s = lr(e);
          break;
        case "script":
          s = rr(e);
      }
      if (!(Xn.has(s) || (e = k(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Xn.set(s, e), i.querySelector(o) !== null || t === "style" && i.querySelector(pu(s)) || t === "script" && i.querySelector(gu(s))))) {
        var h = i.createElement("link");
        Ht(h, "link", e), t === "style" && (h[io] = !0, h.onload = h.onerror = function() {
          Jf(h);
        }), Tt(h), i.head.appendChild(h);
      }
    }
  }
  function z8(e, t) {
    Ga.m(e, t);
    var n = ir;
    if (n && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Nn(i) + '"][href="' + Nn(e) + '"]', s = o;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = rr(e);
      }
      if (!Xn.has(s) && (e = k({ rel: "modulepreload", href: e }, t), Xn.set(s, e), n.querySelector(o) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(gu(s)))
              return;
        }
        i = n.createElement("link"), Ht(i, "link", e), Tt(i), n.head.appendChild(i);
      }
    }
  }
  function A8(e, t, n) {
    Ga.S(e, t, n);
    var i = ir;
    if (i && e) {
      var o = Sl(i).hoistableStyles, s = lr(e);
      t = t || "default";
      var h = o.get(s);
      if (!h) {
        var _ = { loading: 0, preload: null };
        if (h = i.querySelector(
          pu(s)
        ))
          _.loading = 5;
        else {
          e = k(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Xn.get(s)) && S1(e, n);
          var w = h = i.createElement("link");
          Tt(w), Ht(w, "link", e), w._p = new Promise(function(O, H) {
            w.onload = O, w.onerror = H;
          }), w.addEventListener("load", function() {
            _.loading |= 1;
          }), w.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, gc(h, t, i);
        }
        h = {
          type: "stylesheet",
          instance: h,
          count: 1,
          state: _
        }, o.set(s, h);
      }
    }
  }
  function E8(e, t) {
    Ga.X(e, t);
    var n = ir;
    if (n && e) {
      var i = Sl(n).hoistableScripts, o = rr(e), s = i.get(o);
      s || (s = n.querySelector(gu(o)), s || (e = k({ src: e, async: !0 }, t), (t = Xn.get(o)) && w1(e, t), s = n.createElement("script"), Tt(s), Ht(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(o, s));
    }
  }
  function R8(e, t) {
    Ga.M(e, t);
    var n = ir;
    if (n && e) {
      var i = Sl(n).hoistableScripts, o = rr(e), s = i.get(o);
      s || (s = n.querySelector(gu(o)), s || (e = k({ src: e, async: !0, type: "module" }, t), (t = Xn.get(o)) && w1(e, t), s = n.createElement("script"), Tt(s), Ht(s, "link", e), n.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(o, s));
    }
  }
  function k3(e, t, n, i) {
    var o = (o = nn.current) ? hu(o) : null;
    if (!o) throw Error(u(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = lr(n.href), t = Sl(
          o
        ).hoistableStyles, i = t.get(n), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = lr(n.href);
          var s = Sl(
            o
          ).hoistableStyles, h = s.get(e);
          if (h || (o = o.ownerDocument || o, h = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, h), (s = o.querySelector(
            pu(e)
          )) ? s._p || (h.instance = s, h.state.loading = 5) : (s = Xn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Xn.set(e, s)), M8(
            o,
            e,
            s,
            h.state
          ))), t && i === null)
            throw Error(u(528, ""));
          return h;
        }
        if (t && i !== null)
          throw Error(u(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = rr(n), t = Sl(
          o
        ).hoistableScripts, i = t.get(n), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(u(444, e));
    }
  }
  function lr(e) {
    return 'href="' + Nn(e) + '"';
  }
  function pu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function H3(e) {
    return k({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function M8(e, t, n, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[io] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[io] = !0, t.onload = t.onerror = Jf.bind(null, t), Ht(t, "link", n), Tt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function rr(e) {
    return '[src="' + Nn(e) + '"]';
  }
  function gu(e) {
    return "script[async]" + e;
  }
  function U3(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + Nn(n.href) + '"]'
          );
          if (i)
            return t.instance = i, Tt(i), i;
          var o = k({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), Tt(i), Ht(i, "style", o), gc(i, n.precedence, e), t.instance = i;
        case "stylesheet":
          o = lr(n.href);
          var s = e.querySelector(
            pu(o)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, Tt(s), s;
          i = H3(n), (o = Xn.get(o)) && S1(i, o), s = (e.ownerDocument || e).createElement("link"), Tt(s);
          var h = s;
          return h._p = new Promise(function(_, w) {
            h.onload = _, h.onerror = w;
          }), Ht(s, "link", i), t.state.loading |= 4, gc(s, n.precedence, e), t.instance = s;
        case "script":
          return s = rr(n.src), (o = e.querySelector(
            gu(s)
          )) ? (t.instance = o, Tt(o), o) : (i = n, (o = Xn.get(s)) && (i = k({}, n), w1(i, o)), e = e.ownerDocument || e, o = e.createElement("script"), Tt(o), Ht(o, "link", i), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(u(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, gc(i, n.precedence, e));
    return t.instance;
  }
  function gc(e, t, n) {
    for (var i = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = i.length ? i[i.length - 1] : null, s = o, h = 0; h < i.length; h++) {
      var _ = i[h];
      if (_.dataset.precedence === t) s = _;
      else if (s !== o) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function S1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function w1(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var yc = null;
  function F3(e, t, n) {
    if (yc === null) {
      var i = /* @__PURE__ */ new Map(), o = yc = /* @__PURE__ */ new Map();
      o.set(n, i);
    } else
      o = yc, i = o.get(n), i || (i = /* @__PURE__ */ new Map(), o.set(n, i));
    if (i.has(e)) return i;
    for (i.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var s = n[o];
      if (!(s[Or] || s[Bt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var h = s.getAttribute(t) || "";
        h = e + h;
        var _ = i.get(h);
        _ ? _.push(s) : i.set(h, [s]);
      }
    }
    return i;
  }
  function T1(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function O8(e, t, n) {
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
  function V3(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Y3(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function G3(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function X3(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += G3(t), e.suspenseyImages.push(t)), e = D8.bind(e), t.decode().then(e, e));
  }
  function L8(e, t, n, i) {
    if (n.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = lr(i.href), s = t.querySelector(
          pu(o)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = yu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = s, Tt(s);
          return;
        }
        s = t.ownerDocument || t, i = H3(i), (o = Xn.get(o)) && S1(i, o), s = s.createElement("link"), Tt(s);
        var h = s;
        h._p = new Promise(function(_, w) {
          h.onload = _, h.onerror = w;
        }), Ht(s, "link", i), n.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = yu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var vc = 0;
  function B8(e, t) {
    return e.stylesheets && e.count === 0 && bc(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var i = setTimeout(function() {
        if (e.stylesheets && bc(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && vc === 0 && (vc = 62500 * Wp());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && bc(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > vc ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(o);
      };
    } : null;
  }
  function Z3(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) bc(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function yu() {
    this.count--, Z3(this);
  }
  function D8() {
    this.imgCount--, Z3(this);
  }
  var _c = null;
  function bc(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, _c = /* @__PURE__ */ new Map(), t.forEach(j8, e), _c = null, yu.call(e));
  }
  function j8(e, t) {
    if (!(t.state.loading & 4)) {
      var n = _c.get(e);
      if (n) var i = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), _c.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < o.length; s++) {
          var h = o[s];
          (h.nodeName === "LINK" || h.getAttribute("media") !== "not all") && (n.set(h.dataset.precedence, h), i = h);
        }
        i && n.set(null, i);
      }
      o = t.instance, h = o.getAttribute("data-precedence"), s = n.get(h) || i, s === i && n.set(null, o), n.set(h, o), this.count++, i = yu.bind(this), o.addEventListener("load", i), o.addEventListener("error", i), s ? s.parentNode.insertBefore(o, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var ur = {
    $$typeof: ae,
    Provider: null,
    Consumer: null,
    _currentValue: Dn,
    _currentValue2: Dn,
    _threadCount: 0
  };
  function N8(e, t, n, i, o, s, h, _, w) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ls(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ls(0), this.hiddenUpdates = ls(null), this.identifierPrefix = i, this.onUncaughtError = o, this.onCaughtError = s, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = w, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Q3(e, t, n, i, o, s, h, _, w, O, H, Z) {
    return e = new N8(
      e,
      t,
      n,
      h,
      w,
      O,
      H,
      Z,
      _
    ), t = 1, s === !0 && (t |= 24), s = rn(3, null, null, t), e.current = s, s.stateNode = e, t = Fs(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: i,
      isDehydrated: n,
      cache: t
    }, Xs(s), e;
  }
  function q3(e) {
    return e ? (e = Bl, e) : Bl;
  }
  function K3(e, t, n, i, o, s) {
    o = q3(o), i.context === null ? i.context = o : i.pendingContext = o, i = ii(t), i.payload = { element: n }, s = s === void 0 ? null : s, s !== null && (i.callback = s), n = li(e, i, t), n !== null && (sn(n, e, t), Kr(n, e, t));
  }
  function J3(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function z1(e, t) {
    J3(e, t), (e = e.alternate) && J3(e, t);
  }
  function I3(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Hi(e, 67108864);
      t !== null && sn(t, e, 67108864), z1(e, 67108864);
    }
  }
  function W3(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Sn();
      t = rs(t);
      var n = Hi(e, t);
      n !== null && sn(n, e, t), z1(e, t);
    }
  }
  var or = !0;
  function k8(e, t, n, i) {
    var o = fe.T;
    fe.T = null;
    var s = pe.p;
    try {
      pe.p = 2, A1(e, t, n, i);
    } finally {
      pe.p = s, fe.T = o;
    }
  }
  function H8(e, t, n, i) {
    var o = fe.T;
    fe.T = null;
    var s = pe.p;
    try {
      pe.p = 8, A1(e, t, n, i);
    } finally {
      pe.p = s, fe.T = o;
    }
  }
  function A1(e, t, n, i) {
    if (or) {
      var o = E1(i);
      if (o === null)
        o1(
          e,
          t,
          i,
          xc,
          n
        ), $3(e, i);
      else if (F8(
        o,
        e,
        t,
        n,
        i
      ))
        i.stopPropagation();
      else if ($3(e, i), t & 4 && -1 < U8.indexOf(e)) {
        for (; o !== null; ) {
          var s = Cl(o);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var h = Kt(s.pendingLanes);
                  if (h !== 0) {
                    var _ = s;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; h; ) {
                      var w = 1 << 31 - Lt(h);
                      _.entanglements[1] |= w, h &= ~w;
                    }
                    _a(s), (ke & 6) === 0 && (rc = qt() + 500, su(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = Hi(s, 2), _ !== null && sn(_, s, 2), cc(), z1(s, 2);
            }
          if (s = E1(i), s === null && o1(
            e,
            t,
            i,
            xc,
            n
          ), s === o) break;
          o = s;
        }
        o !== null && i.stopPropagation();
      } else
        o1(
          e,
          t,
          i,
          null,
          n
        );
    }
  }
  function E1(e) {
    return e = ms(e), R1(e);
  }
  var xc = null;
  function R1(e) {
    if (xc = null, e = Di(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return xc = e, null;
  }
  function P3(e) {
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
        switch (P()) {
          case re:
            return 2;
          case $:
            return 8;
          case Te:
          case be:
            return 32;
          case lt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var M1 = !1, yi = null, vi = null, _i = null, vu = /* @__PURE__ */ new Map(), _u = /* @__PURE__ */ new Map(), bi = [], U8 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function $3(e, t) {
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
        vu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        _u.delete(t.pointerId);
    }
  }
  function bu(e, t, n, i, o, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: i,
      nativeEvent: s,
      targetContainers: [o]
    }, t !== null && (t = Cl(t), t !== null && I3(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function F8(e, t, n, i, o) {
    switch (t) {
      case "focusin":
        return yi = bu(
          yi,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "dragenter":
        return vi = bu(
          vi,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "mouseover":
        return _i = bu(
          _i,
          e,
          t,
          n,
          i,
          o
        ), !0;
      case "pointerover":
        var s = o.pointerId;
        return vu.set(
          s,
          bu(
            vu.get(s) || null,
            e,
            t,
            n,
            i,
            o
          )
        ), !0;
      case "gotpointercapture":
        return s = o.pointerId, _u.set(
          s,
          bu(
            _u.get(s) || null,
            e,
            t,
            n,
            i,
            o
          )
        ), !0;
    }
    return !1;
  }
  function em(e) {
    var t = Di(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = d(n), t !== null) {
            e.blockedOn = t, Qf(e.priority, function() {
              W3(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Qf(e.priority, function() {
              W3(n);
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
  function Cc(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = E1(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var i = new n.constructor(
          n.type,
          n
        );
        ds = i, n.target.dispatchEvent(i), ds = null;
      } else
        return t = Cl(n), t !== null && I3(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function tm(e, t, n) {
    Cc(e) && n.delete(t);
  }
  function V8() {
    M1 = !1, yi !== null && Cc(yi) && (yi = null), vi !== null && Cc(vi) && (vi = null), _i !== null && Cc(_i) && (_i = null), vu.forEach(tm), _u.forEach(tm);
  }
  function Sc(e, t) {
    e.blockedOn === t && (e.blockedOn = null, M1 || (M1 = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      V8
    )));
  }
  var wc = null;
  function nm(e) {
    wc !== e && (wc = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        wc === e && (wc = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], i = e[t + 1], o = e[t + 2];
          if (typeof i != "function") {
            if (R1(i || n) === null)
              continue;
            break;
          }
          var s = Cl(n);
          s !== null && (e.splice(t, 3), t -= 3, f0(
            s,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: i
            },
            i,
            o
          ));
        }
      }
    ));
  }
  function cr(e) {
    function t(w) {
      return Sc(w, e);
    }
    yi !== null && Sc(yi, e), vi !== null && Sc(vi, e), _i !== null && Sc(_i, e), vu.forEach(t), _u.forEach(t);
    for (var n = 0; n < bi.length; n++) {
      var i = bi[n];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < bi.length && (n = bi[0], n.blockedOn === null); )
      em(n), n.blockedOn === null && bi.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (i = 0; i < n.length; i += 3) {
        var o = n[i], s = n[i + 1], h = o[ln] || null;
        if (typeof s == "function")
          h || nm(n);
        else if (h) {
          var _ = null;
          if (s && s.hasAttribute("formAction")) {
            if (o = s, h = s[ln] || null)
              _ = h.formAction;
            else if (R1(o) !== null) continue;
          } else _ = h.action;
          typeof _ == "function" ? n[i + 1] = _ : (n.splice(i, 3), i -= 3), nm(n);
        }
      }
  }
  function am() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(h) {
            return o = h;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      o !== null && (o(), o = null), i || setTimeout(n, 20);
    }
    function n() {
      if (!i && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, o = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), o !== null && (o(), o = null);
      };
    }
  }
  function O1(e) {
    this._internalRoot = e;
  }
  Tc.prototype.render = O1.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(u(409));
    var n = t.current, i = Sn();
    K3(n, i, e, t, null, null);
  }, Tc.prototype.unmount = O1.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      K3(e.current, 2, null, e, null, null), cc(), t[xl] = null;
    }
  };
  function Tc(e) {
    this._internalRoot = e;
  }
  Tc.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Zf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < bi.length && t !== 0 && t < bi[n].priority; n++) ;
      bi.splice(n, 0, e), n === 0 && em(e);
    }
  };
  var im = a.version;
  if (im !== "19.3.1")
    throw Error(
      u(
        527,
        im,
        "19.3.1"
      )
    );
  pe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(u(188)) : (e = Object.keys(e).join(","), Error(u(268, e)));
    return e = y(t), e = e !== null ? g(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Y8 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: fe,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var zc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!zc.isDisabled && zc.supportsFiber)
      try {
        ft = zc.inject(
          Y8
        ), Me = zc;
      } catch {
      }
  }
  return xu.createRoot = function(e, t) {
    if (!c(e)) throw Error(u(299));
    var n = !1, i = "", o = qd, s = Kd, h = Jd;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (h = t.onRecoverableError)), t = Q3(
      e,
      1,
      !1,
      null,
      null,
      n,
      i,
      null,
      o,
      s,
      h,
      am
    ), e[xl] = t.current, u1(e), new O1(t);
  }, xu.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(u(299));
    var i = !1, o = "", s = qd, h = Kd, _ = Jd, w = null;
    return n != null && (n.unstable_strictMode === !0 && (i = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (s = n.onUncaughtError), n.onCaughtError !== void 0 && (h = n.onCaughtError), n.onRecoverableError !== void 0 && (_ = n.onRecoverableError), n.formState !== void 0 && (w = n.formState)), t = Q3(
      e,
      1,
      !0,
      t,
      n ?? null,
      i,
      o,
      w,
      s,
      h,
      _,
      am
    ), t.context = q3(null), n = t.current, i = Sn(), i = rs(i), o = ii(i), o.callback = null, li(n, o, i), n = i, t.current.lanes = n, Mr(t, n), _a(t), e[xl] = t.current, u1(e), new Tc(t);
  }, xu.version = "19.3.1", xu;
}
var dm;
function P8() {
  if (dm) return B1.exports;
  dm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (a) {
        console.error(a);
      }
  }
  return r(), B1.exports = W8(), B1.exports;
}
var $8 = P8(), k1 = { exports: {} }, Cu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mm;
function e9() {
  if (mm) return Cu;
  mm = 1;
  var r = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function l(u, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: r,
      type: u,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Cu.Fragment = a, Cu.jsx = l, Cu.jsxs = l, Cu;
}
var hm;
function t9() {
  return hm || (hm = 1, k1.exports = e9()), k1.exports;
}
var x = t9();
function Xa(r) {
  if (r === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function ph(r, a) {
  r.prototype = Object.create(a.prototype), r.prototype.constructor = r, r.__proto__ = a;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var On = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Uu = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, bf, Vt, at, Kn = 1e8, Qe = 1 / Kn, tf = Math.PI * 2, n9 = tf / 4, a9 = 0, gh = Math.sqrt, i9 = Math.cos, l9 = Math.sin, Rt = function(a) {
  return typeof a == "string";
}, ht = function(a) {
  return typeof a == "function";
}, qa = function(a) {
  return typeof a == "number";
}, xf = function(a) {
  return typeof a > "u";
}, wa = function(a) {
  return typeof a == "object";
}, dn = function(a) {
  return a !== !1;
}, Cf = function() {
  return typeof window < "u";
}, Ac = function(a) {
  return ht(a) || Rt(a);
}, yh = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Zt = Array.isArray, r9 = /random\([^)]+\)/g, u9 = /,\s*/g, pm = /(?:-?\.?\d|\.)+/gi, vh = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, pr = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, H1 = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, _h = /[+-]=-?[.\d]+/, o9 = /[^,'"\[\]\s]+/gi, c9 = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, ot, ba, nf, Sf, Ln = {}, Vc = {}, bh, xh = function(a) {
  return (Vc = br(a, Ln)) && gn;
}, wf = function(a, l) {
  return console.warn("Invalid property", a, "set to", l, "Missing plugin? gsap.registerPlugin()");
}, Fu = function(a, l) {
  return !l && console.warn(a);
}, Ch = function(a, l) {
  return a && (Ln[a] = l) && Vc && (Vc[a] = l) || Ln;
}, Vu = function() {
  return 0;
}, s9 = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, Nc = {
  suppressEvents: !0,
  kill: !1
}, f9 = {
  suppressEvents: !0
}, Tf = {}, zi = [], af = {}, Sh, An = {}, U1 = {}, gm = 30, kc = [], zf = "", Af = function(a) {
  var l = a[0], u, c;
  if (wa(l) || ht(l) || (a = [a]), !(u = (l._gsap || {}).harness)) {
    for (c = kc.length; c-- && !kc[c].targetTest(l); )
      ;
    u = kc[c];
  }
  for (c = a.length; c--; )
    a[c] && (a[c]._gsap || (a[c]._gsap = new Zh(a[c], u))) || a.splice(c, 1);
  return a;
}, ol = function(a) {
  return a._gsap || Af(Jn(a))[0]._gsap;
}, wh = function(a, l, u) {
  return (u = a[l]) && ht(u) ? a[l]() : xf(u) && a.getAttribute && a.getAttribute(l) || u;
}, mn = function(a, l) {
  return (a = a.split(",")).forEach(l) || a;
}, vt = function(a) {
  return Math.round(a * 1e5) / 1e5 || 0;
}, ut = function(a) {
  return Math.round(a * 1e7) / 1e7 || 0;
}, yr = function(a, l) {
  var u = l.charAt(0), c = parseFloat(l.substr(2));
  return a = parseFloat(a), u === "+" ? a + c : u === "-" ? a - c : u === "*" ? a * c : a / c;
}, d9 = function(a, l) {
  for (var u = l.length, c = 0; a.indexOf(l[c]) < 0 && ++c < u; )
    ;
  return c < u;
}, Yc = function() {
  var a = zi.length, l = zi.slice(0), u, c;
  for (af = {}, zi.length = 0, u = 0; u < a; u++)
    c = l[u], c && c._lazy && (c.render(c._lazy[0], c._lazy[1], !0)._lazy = 0);
}, Ef = function(a) {
  return !!(a._initted || a._startAt || a.add);
}, Th = function(a, l, u, c) {
  zi.length && !Vt && Yc(), a.render(l, u, !!(Vt && l < 0 && Ef(a))), zi.length && !Vt && Yc();
}, zh = function(a) {
  var l = parseFloat(a);
  return (l || l === 0) && (a + "").match(o9).length < 2 ? l : Rt(a) ? a.trim() : a;
}, Ah = function(a) {
  return a;
}, Bn = function(a, l) {
  for (var u in l)
    u in a || (a[u] = l[u]);
  return a;
}, m9 = function(a) {
  return function(l, u) {
    for (var c in u)
      c in l || c === "duration" && a || c === "ease" || (l[c] = u[c]);
  };
}, br = function(a, l) {
  for (var u in l)
    a[u] = l[u];
  return a;
}, ym = function r(a, l) {
  for (var u in l)
    u !== "__proto__" && u !== "constructor" && u !== "prototype" && (a[u] = wa(l[u]) ? r(a[u] || (a[u] = {}), l[u]) : l[u]);
  return a;
}, Gc = function(a, l) {
  var u = {}, c;
  for (c in a)
    c in l || (u[c] = a[c]);
  return u;
}, Lu = function(a) {
  var l = a.parent || ot, u = a.keyframes ? m9(Zt(a.keyframes)) : Bn;
  if (dn(a.inherit))
    for (; l; )
      u(a, l.vars.defaults), l = l.parent || l._dp;
  return a;
}, h9 = function(a, l) {
  for (var u = a.length, c = u === l.length; c && u-- && a[u] === l[u]; )
    ;
  return u < 0;
}, Eh = function(a, l, u, c, f) {
  var d = a[c], m;
  if (f)
    for (m = l[f]; d && d[f] > m; )
      d = d._prev;
  return d ? (l._next = d._next, d._next = l) : (l._next = a[u], a[u] = l), l._next ? l._next._prev = l : a[c] = l, l._prev = d, l.parent = l._dp = a, l;
}, $c = function(a, l, u, c) {
  u === void 0 && (u = "_first"), c === void 0 && (c = "_last");
  var f = l._prev, d = l._next;
  f ? f._next = d : a[u] === l && (a[u] = d), d ? d._prev = f : a[c] === l && (a[c] = f), l._next = l._prev = l.parent = null;
}, Ei = function(a, l) {
  a.parent && (!l || a.parent.autoRemoveChildren) && a.parent.remove && a.parent.remove(a), a._act = 0;
}, cl = function(a, l) {
  if (a && (!l || l._end > a._dur || l._start < 0))
    for (var u = a; u; )
      u._dirty = 1, u = u.parent;
  return a;
}, p9 = function(a) {
  for (var l = a.parent; l && l.parent; )
    l._dirty = 1, l.totalDuration(), l = l.parent;
  return a;
}, lf = function(a, l, u, c) {
  return a._startAt && (Vt ? a._startAt.revert(Nc) : a.vars.immediateRender && !a.vars.autoRevert || a._startAt.render(l, !0, c));
}, g9 = function r(a) {
  return !a || a._ts && r(a.parent);
}, vm = function(a) {
  return a._repeat ? xr(a._tTime, a = a.duration() + a._rDelay) * a : 0;
}, xr = function(a, l) {
  var u = Math.floor(a = ut(a / l));
  return a && u === a ? u - 1 : u;
}, Xc = function(a, l) {
  return (a - l._start) * l._ts + (l._ts >= 0 ? 0 : l._dirty ? l.totalDuration() : l._tDur);
}, es = function(a) {
  return a._end = ut(a._start + (a._tDur / Math.abs(a._ts || a._rts || Qe) || 0));
}, ts = function(a, l) {
  var u = a._dp;
  return u && u.smoothChildTiming && a._ts && (a._start = ut(u._time - (a._ts > 0 ? l / a._ts : ((a._dirty ? a.totalDuration() : a._tDur) - l) / -a._ts)), es(a), u._dirty || cl(u, a)), a;
}, Rh = function(a, l) {
  var u;
  if ((l._time || !l._dur && l._initted || l._start < a._time && (l._dur || !l.add)) && (u = Xc(a.rawTime(), l), (!l._dur || Ju(0, l.totalDuration(), u) - l._tTime > Qe) && l.render(u, !0)), cl(a, l)._dp && a._initted && a._time >= a._dur && a._ts) {
    if (a._dur < a.duration())
      for (u = a; u._dp; )
        u.rawTime() >= 0 && u.totalTime(u._tTime), u = u._dp;
    a._zTime = -Qe;
  }
}, xa = function(a, l, u, c) {
  return l.parent && Ei(l), l._start = ut((qa(u) ? u : !u && Zc(l) && (!a._last || a._last._start >= a._time) ? a._last ? a._last._start : a._time : u || a !== ot ? Qn(a, u, l) : a._time) + l._delay), l._end = ut(l._start + (l.totalDuration() / Math.abs(l.timeScale()) || 0)), Eh(a, l, "_first", "_last", a._sort ? "_start" : 0), Zc(l) || (a._recent = l), c || Rh(a, l), a._ts < 0 && ts(a, a._tTime), a;
}, Mh = function(a, l) {
  return (Ln.ScrollTrigger || wf("scrollTrigger", l)) && Ln.ScrollTrigger.create(l, a);
}, Oh = function(a, l, u, c, f) {
  if (Mf(a, l, f), !a._initted)
    return 1;
  if (!u && a._pt && !Vt && (a._dur && a.vars.lazy !== !1 || !a._dur && a.vars.lazy) && Sh !== En.frame)
    return zi.push(a), a._lazy = [f, c], 1;
}, y9 = function r(a) {
  var l = a.parent;
  return l && l._ts && l._initted && !l._lock && (l.rawTime() < 0 || r(l));
}, Zc = function(a) {
  var l = a.data;
  return l === "isFromStart" || l === "isStart";
}, v9 = function(a, l, u, c) {
  var f = a.ratio, d = l < 0 || !l && (!a._start && y9(a) && !(!a._initted && Zc(a)) || (a._ts < 0 || a._dp._ts < 0) && !Zc(a)) ? 0 : 1, m = a._rDelay, p = 0, y, g, v;
  if (m && a._repeat && (p = Ju(0, a._tDur, l), g = xr(p, m), a._yoyo && g & 1 && (d = 1 - d), g !== xr(a._tTime, m) && (f = 1 - d, a.vars.repeatRefresh && a._initted && a.invalidate())), d !== f || Vt || c || a._zTime === Qe || !l && a._zTime) {
    if (!a._initted && Oh(a, l, c, u, p))
      return;
    for (v = a._zTime, a._zTime = l || (u ? Qe : 0), u || (u = l && !v), a.ratio = d, a._from && (d = 1 - d), a._time = 0, a._tTime = p, y = a._pt; y; )
      y.r(d, y.d), y = y._next;
    l < 0 && lf(a, l, u, !0), a._onUpdate && !u && Rn(a, "onUpdate"), p && a._repeat && !u && a.parent && Rn(a, "onRepeat"), (l >= a._tDur || l < 0) && a.ratio === d && (d && Ei(a, 1), !u && !Vt && (Rn(a, d ? "onComplete" : "onReverseComplete", !0), a._prom && a._prom()));
  } else a._zTime || (a._zTime = l);
}, _9 = function(a, l, u) {
  var c;
  if (u > l)
    for (c = a._first; c && c._start <= u; ) {
      if (c.data === "isPause" && c._start > l)
        return c;
      c = c._next;
    }
  else
    for (c = a._last; c && c._start >= u; ) {
      if (c.data === "isPause" && c._start < l)
        return c;
      c = c._prev;
    }
}, Cr = function(a, l, u, c) {
  var f = a._repeat, d = ut(l) || 0, m = a._tTime / a._tDur;
  return m && !c && (a._time *= d / a._dur), a._dur = d, a._tDur = f ? f < 0 ? 1e10 : ut(d * (f + 1) + a._rDelay * f) : d, m > 0 && !c && ts(a, a._tTime = a._tDur * m), a.parent && es(a), u || cl(a.parent, a), a;
}, _m = function(a) {
  return a instanceof fn ? cl(a) : Cr(a, a._dur);
}, b9 = {
  _start: 0,
  endTime: Vu,
  totalDuration: Vu
}, Qn = function r(a, l, u) {
  var c = a.labels, f = a._recent || b9, d = a.duration() >= Kn ? f.endTime(!1) : a._dur, m, p, y;
  return Rt(l) && (isNaN(l) || l in c) ? (p = l.charAt(0), y = l.substr(-1) === "%", m = l.indexOf("="), p === "<" || p === ">" ? (m >= 0 && (l = l.replace(/=/, "")), (p === "<" ? f._start : f.endTime(f._repeat >= 0)) + (parseFloat(l.substr(1)) || 0) * (y ? (m < 0 ? f : u).totalDuration() / 100 : 1)) : m < 0 ? (l in c || (c[l] = d), c[l]) : (p = parseFloat(l.charAt(m - 1) + l.substr(m + 1)), y && u && (p = p / 100 * (Zt(u) ? u[0] : u).totalDuration()), m > 1 ? r(a, l.substr(0, m - 1), u) + p : d + p)) : l == null ? d : +l;
}, Bu = function(a, l, u) {
  var c = qa(l[1]), f = (c ? 2 : 1) + (a < 2 ? 0 : 1), d = l[f], m, p;
  if (c && (d.duration = l[1]), d.parent = u, a) {
    for (m = d, p = u; p && !("immediateRender" in m); )
      m = p.vars.defaults || {}, p = dn(p.vars.inherit) && p.parent;
    d.immediateRender = dn(m.immediateRender), a < 2 ? d.runBackwards = 1 : d.startAt = l[f - 1];
  }
  return new St(l[0], d, l[f + 1]);
}, Oi = function(a, l) {
  return a || a === 0 ? l(a) : l;
}, Ju = function(a, l, u) {
  return u < a ? a : u > l ? l : u;
}, Xt = function(a, l) {
  return !Rt(a) || !(l = c9.exec(a)) ? "" : l[1];
}, x9 = function(a, l, u) {
  return Oi(u, function(c) {
    return Ju(a, l, c);
  });
}, rf = [].slice, Lh = function(a, l) {
  return a && wa(a) && "length" in a && (!l && !a.length || a.length - 1 in a && wa(a[0])) && !a.nodeType && a !== ba;
}, C9 = function(a, l, u) {
  return u === void 0 && (u = []), a.forEach(function(c) {
    var f;
    return Rt(c) && !l || Lh(c, 1) ? (f = u).push.apply(f, Jn(c)) : u.push(c);
  }) || u;
}, Jn = function(a, l, u) {
  return at && !l && at.selector ? at.selector(a) : Rt(a) && !u && (nf || !Sr()) ? rf.call((l || Sf).querySelectorAll(a), 0) : Zt(a) ? C9(a, u) : Lh(a) ? rf.call(a, 0) : a ? [a] : [];
}, uf = function(a) {
  return a = Jn(a)[0] || Fu("Invalid scope") || {}, function(l) {
    var u = a.current || a.nativeElement || a;
    return Jn(l, u.querySelectorAll ? u : u === a ? Fu("Invalid scope") || Sf.createElement("div") : a);
  };
}, Bh = function(a) {
  return a.sort(function() {
    return 0.5 - Math.random();
  });
}, Dh = function(a) {
  if (ht(a))
    return a;
  var l = wa(a) ? a : {
    each: a
  }, u = sl(l.ease), c = l.from || 0, f = parseFloat(l.base) || 0, d = {}, m = c > 0 && c < 1, p = isNaN(c) || m, y = l.axis, g = c, v = c;
  return Rt(c) ? g = v = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[c] || 0 : !m && p && (g = c[0], v = c[1]), function(b, C, T) {
    var S = (T || l).length, E = d[S], L, U, F, V, B, Q, k, j, q;
    if (!E) {
      if (q = l.grid === "auto" ? 0 : (l.grid || [1, Kn])[1], !q) {
        for (k = -Kn; k < (k = T[q++].getBoundingClientRect().left) && q < S; )
          ;
        q < S && q--;
      }
      for (E = d[S] = [], L = p ? Math.min(q, S) * g - 0.5 : c % q, U = q === Kn ? 0 : p ? S * v / q - 0.5 : c / q | 0, k = 0, j = Kn, Q = 0; Q < S; Q++)
        F = Q % q - L, V = U - (Q / q | 0), E[Q] = B = y ? Math.abs(y === "y" ? V : F) : gh(F * F + V * V), B > k && (k = B), B < j && (j = B);
      c === "random" && Bh(E), E.max = k - j, E.min = j, E.v = S = (parseFloat(l.amount) || parseFloat(l.each) * (q > S ? S - 1 : y ? y === "y" ? S / q : q : Math.max(q, S / q)) || 0) * (c === "edges" ? -1 : 1), E.b = S < 0 ? f - S : f, E.u = Xt(l.amount || l.each) || 0, u = u && S < 0 ? j9(u) : u;
    }
    return S = (E[b] - E.min) / E.max || 0, ut(E.b + (u ? u(S) : S) * E.v) + E.u;
  };
}, of = function(a) {
  var l = Math.pow(10, ((a + "").split(".")[1] || "").length);
  return function(u) {
    var c = ut(Math.round(parseFloat(u) / a) * a * l);
    return (c - c % 1) / l + (qa(u) ? 0 : Xt(u));
  };
}, jh = function(a, l) {
  var u = Zt(a), c, f;
  return !u && wa(a) && (c = u = a.radius || Kn, a.values ? (a = Jn(a.values), (f = !qa(a[0])) && (c *= c)) : a = of(a.increment)), Oi(l, u ? ht(a) ? function(d) {
    return f = a(d), Math.abs(f - d) <= c ? f : d;
  } : function(d) {
    for (var m = parseFloat(f ? d.x : d), p = parseFloat(f ? d.y : 0), y = Kn, g = 0, v = a.length, b, C; v--; )
      f ? (b = a[v].x - m, C = a[v].y - p, b = b * b + C * C) : b = Math.abs(a[v] - m), b < y && (y = b, g = v);
    return g = !c || y <= c ? a[g] : d, f || g === d || qa(d) ? g : g + Xt(d);
  } : of(a));
}, Nh = function(a, l, u, c) {
  return Oi(Zt(a) ? !l : u === !0 ? !!(u = 0) : !c, function() {
    return Zt(a) ? a[~~(Math.random() * a.length)] : (u = u || 1e-5) && (c = u < 1 ? Math.pow(10, (u + "").length - 2) : 1) && Math.floor(Math.round((a - u / 2 + Math.random() * (l - a + u * 0.99)) / u) * u * c) / c;
  });
}, S9 = function() {
  for (var a = arguments.length, l = new Array(a), u = 0; u < a; u++)
    l[u] = arguments[u];
  return function(c) {
    return l.reduce(function(f, d) {
      return d(f);
    }, c);
  };
}, w9 = function(a, l) {
  return function(u) {
    return a(parseFloat(u)) + (l || Xt(u));
  };
}, T9 = function(a, l, u) {
  return Hh(a, l, 0, 1, u);
}, kh = function(a, l, u) {
  return Oi(u, function(c) {
    return a[~~l(c)];
  });
}, z9 = function r(a, l, u) {
  var c = l - a;
  return Zt(a) ? kh(a, r(0, a.length), l) : Oi(u, function(f) {
    return (c + (f - a) % c) % c + a;
  });
}, A9 = function r(a, l, u) {
  var c = l - a, f = c * 2;
  return Zt(a) ? kh(a, r(0, a.length - 1), l) : Oi(u, function(d) {
    return d = (f + (d - a) % f) % f || 0, a + (d > c ? f - d : d);
  });
}, Yu = function(a) {
  return a.replace(r9, function(l) {
    var u = l.indexOf("[") + 1, c = l.substring(u || 7, u ? l.indexOf("]") : l.length - 1).split(u9);
    return Nh(u ? c : +c[0], u ? 0 : +c[1], +c[2] || 1e-5);
  });
}, Hh = function(a, l, u, c, f) {
  var d = l - a, m = c - u;
  return Oi(f, function(p) {
    return u + ((p - a) / d * m || 0);
  });
}, E9 = function r(a, l, u, c) {
  var f = isNaN(a + l) ? 0 : function(C) {
    return (1 - C) * a + C * l;
  };
  if (!f) {
    var d = Rt(a), m = {}, p, y, g, v, b;
    if (u === !0 && (c = 1) && (u = null), d)
      a = {
        p: a
      }, l = {
        p: l
      };
    else if (Zt(a) && !Zt(l)) {
      for (g = [], v = a.length, b = v - 2, y = 1; y < v; y++)
        g.push(r(a[y - 1], a[y]));
      v--, f = function(T) {
        T *= v;
        var S = Math.min(b, ~~T);
        return g[S](T - S);
      }, u = l;
    } else c || (a = br(Zt(a) ? [] : {}, a));
    if (!g) {
      for (p in l)
        Rf.call(m, a, p, "get", l[p]);
      f = function(T) {
        return Bf(T, m) || (d ? a.p : a);
      };
    }
  }
  return Oi(u, f);
}, bm = function(a, l, u) {
  var c = a.labels, f = Kn, d, m, p;
  for (d in c)
    m = c[d] - l, m < 0 == !!u && m && f > (m = Math.abs(m)) && (p = d, f = m);
  return p;
}, Rn = function(a, l, u) {
  var c = a.vars, f = c[l], d = at, m = a._ctx, p, y, g;
  if (f)
    return p = c[l + "Params"], y = c.callbackScope || a, u && zi.length && Yc(), m && (at = m), g = p ? f.apply(y, p) : f.call(y), at = d, g;
}, Au = function(a) {
  return Ei(a), a.scrollTrigger && a.scrollTrigger.kill(!!Vt), a.progress() < 1 && Rn(a, "onInterrupt"), a;
}, gr, Uh = [], Fh = function(a) {
  if (a)
    if (a = !a.name && a.default || a, Cf() || a.headless) {
      var l = a.name, u = ht(a), c = l && !u && a.init ? function() {
        this._props = [];
      } : a, f = {
        init: Vu,
        render: Bf,
        add: Rf,
        kill: Z9,
        modifier: X9,
        rawVars: 0
      }, d = {
        targetTest: 0,
        get: 0,
        getSetter: Lf,
        aliases: {},
        register: 0
      };
      if (Sr(), a !== c) {
        if (An[l])
          return;
        Bn(c, Bn(Gc(a, f), d)), br(c.prototype, br(f, Gc(a, d))), An[c.prop = l] = c, a.targetTest && (kc.push(c), Tf[l] = 1), l = (l === "css" ? "CSS" : l.charAt(0).toUpperCase() + l.substr(1)) + "Plugin";
      }
      Ch(l, c), a.register && a.register(gn, c, hn);
    } else
      Uh.push(a);
}, Ie = 255, Eu = {
  aqua: [0, Ie, Ie],
  lime: [0, Ie, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, Ie],
  navy: [0, 0, 128],
  white: [Ie, Ie, Ie],
  olive: [128, 128, 0],
  yellow: [Ie, Ie, 0],
  orange: [Ie, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [Ie, 0, 0],
  pink: [Ie, 192, 203],
  cyan: [0, Ie, Ie],
  transparent: [Ie, Ie, Ie, 0]
}, F1 = function(a, l, u) {
  return a += a < 0 ? 1 : a > 1 ? -1 : 0, (a * 6 < 1 ? l + (u - l) * a * 6 : a < 0.5 ? u : a * 3 < 2 ? l + (u - l) * (2 / 3 - a) * 6 : l) * Ie + 0.5 | 0;
}, Vh = function(a, l, u) {
  var c = a ? qa(a) ? [a >> 16, a >> 8 & Ie, a & Ie] : 0 : Eu.black, f, d, m, p, y, g, v, b, C, T;
  if (!c) {
    if (a.substr(-1) === "," && (a = a.substr(0, a.length - 1)), Eu[a])
      c = Eu[a];
    else if (a.charAt(0) === "#") {
      if (a.length < 6 && (f = a.charAt(1), d = a.charAt(2), m = a.charAt(3), a = "#" + f + f + d + d + m + m + (a.length === 5 ? a.charAt(4) + a.charAt(4) : "")), a.length === 9)
        return c = parseInt(a.substr(1, 6), 16), [c >> 16, c >> 8 & Ie, c & Ie, parseInt(a.substr(7), 16) / 255];
      a = parseInt(a.substr(1), 16), c = [a >> 16, a >> 8 & Ie, a & Ie];
    } else if (a.substr(0, 3) === "hsl") {
      if (c = T = a.match(pm), !l)
        p = +c[0] % 360 / 360, y = +c[1] / 100, g = +c[2] / 100, d = g <= 0.5 ? g * (y + 1) : g + y - g * y, f = g * 2 - d, c.length > 3 && (c[3] *= 1), c[0] = F1(p + 1 / 3, f, d), c[1] = F1(p, f, d), c[2] = F1(p - 1 / 3, f, d);
      else if (~a.indexOf("="))
        return c = a.match(vh), u && c.length < 4 && (c[3] = 1), c;
    } else
      c = a.match(pm) || Eu.transparent;
    c = c.map(Number);
  }
  return l && !T && (f = c[0] / Ie, d = c[1] / Ie, m = c[2] / Ie, v = Math.max(f, d, m), b = Math.min(f, d, m), g = (v + b) / 2, v === b ? p = y = 0 : (C = v - b, y = g > 0.5 ? C / (2 - v - b) : C / (v + b), p = v === f ? (d - m) / C + (d < m ? 6 : 0) : v === d ? (m - f) / C + 2 : (f - d) / C + 4, p *= 60), c[0] = ~~(p + 0.5), c[1] = ~~(y * 100 + 0.5), c[2] = ~~(g * 100 + 0.5)), u && c.length < 4 && (c[3] = 1), c;
}, Yh = function(a) {
  var l = [], u = [], c = -1;
  return a.split(Ai).forEach(function(f) {
    var d = f.match(pr) || [];
    l.push.apply(l, d), u.push(c += d.length + 1);
  }), l.c = u, l;
}, xm = function(a, l, u) {
  var c = "", f = (a + c).match(Ai), d = l ? "hsla(" : "rgba(", m = 0, p, y, g, v;
  if (!f)
    return a;
  if (f = f.map(function(b) {
    return (b = Vh(b, l, 1)) && d + (l ? b[0] + "," + b[1] + "%," + b[2] + "%," + b[3] : b.join(",")) + ")";
  }), u && (g = Yh(a), p = u.c, p.join(c) !== g.c.join(c)))
    for (y = a.replace(Ai, "1").split(pr), v = y.length - 1; m < v; m++)
      c += y[m] + (~p.indexOf(m) ? f.shift() || d + "0,0,0,0)" : (g.length ? g : f.length ? f : u).shift());
  if (!y)
    for (y = a.split(Ai), v = y.length - 1; m < v; m++)
      c += y[m] + f[m];
  return c + y[v];
}, Ai = (function() {
  var r = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", a;
  for (a in Eu)
    r += "|" + a + "\\b";
  return new RegExp(r + ")", "gi");
})(), R9 = /hsl[a]?\(/, Gh = function(a) {
  var l = a.join(" "), u;
  if (Ai.lastIndex = 0, Ai.test(l))
    return u = R9.test(l), a[1] = xm(a[1], u), a[0] = xm(a[0], u, Yh(a[1])), !0;
}, Gu, En = (function() {
  var r = Date.now, a = 500, l = 33, u = r(), c = u, f = 1e3 / 240, d = f, m = [], p, y, g, v, b, C, T = function S(E) {
    var L = r() - c, U = E === !0, F, V, B, Q;
    if ((L > a || L < 0) && (u += L - l), c += L, B = c - u, F = B - d, (F > 0 || U) && (Q = ++v.frame, b = B - v.time * 1e3, v.time = B = B / 1e3, d += F + (F >= f ? 0 : f - F), V = 1), U || (p = y(S)), V)
      for (C = 0; C < m.length; C++)
        m[C](B, b, Q, E);
  };
  return v = {
    time: 0,
    frame: 0,
    tick: function() {
      T(!0);
    },
    deltaRatio: function(E) {
      return b / (1e3 / (E || 60));
    },
    wake: function() {
      bh && (!nf && Cf() && (ba = nf = window, Sf = ba.document || {}, Ln.gsap = gn, (ba.gsapVersions || (ba.gsapVersions = [])).push(gn.version), xh(Vc || ba.GreenSockGlobals || !ba.gsap && ba || {}), Uh.forEach(Fh)), g = typeof requestAnimationFrame < "u" && requestAnimationFrame, p && v.sleep(), y = g || function(E) {
        return setTimeout(E, d - v.time * 1e3 + 1 | 0);
      }, Gu = 1, T(2));
    },
    sleep: function() {
      (g ? cancelAnimationFrame : clearTimeout)(p), Gu = 0, y = Vu;
    },
    lagSmoothing: function(E, L) {
      a = E || 1 / 0, l = Math.min(L || 33, a);
    },
    fps: function(E) {
      f = 1e3 / (E || 240), d = v.time * 1e3 + f;
    },
    add: function(E, L, U) {
      var F = L ? function(V, B, Q, k) {
        E(V, B, Q, k), v.remove(F);
      } : E;
      return v.remove(E), m[U ? "unshift" : "push"](F), Sr(), F;
    },
    remove: function(E, L) {
      ~(L = m.indexOf(E)) && m.splice(L, 1) && C >= L && C--;
    },
    _listeners: m
  }, v;
})(), Sr = function() {
  return !Gu && En.wake();
}, De = {}, M9 = /^[\d.\-M][\d.\-,\s]/, O9 = /["']/g, L9 = function(a) {
  for (var l = {}, u = a.substr(1, a.length - 3).split(":"), c = u[0], f = 1, d = u.length, m, p, y; f < d; f++)
    p = u[f], m = f !== d - 1 ? p.lastIndexOf(",") : p.length, y = p.substr(0, m), l[c] = isNaN(y) ? y.replace(O9, "").trim() : +y, c = p.substr(m + 1).trim();
  return l;
}, B9 = function(a) {
  var l = a.indexOf("(") + 1, u = a.indexOf(")"), c = a.indexOf("(", l);
  return a.substring(l, ~c && c < u ? a.indexOf(")", u + 1) : u);
}, D9 = function(a) {
  var l = (a + "").split("("), u = De[l[0]];
  return u && l.length > 1 && u.config ? u.config.apply(null, ~a.indexOf("{") ? [L9(l[1])] : B9(a).split(",").map(zh)) : De._CE && M9.test(a) ? De._CE("", a) : u;
}, j9 = function(a) {
  return function(l) {
    return 1 - a(1 - l);
  };
}, sl = function(a, l) {
  return a && (ht(a) ? a : De[a] || D9(a)) || l;
}, dl = function(a, l, u, c) {
  u === void 0 && (u = function(p) {
    return 1 - l(1 - p);
  }), c === void 0 && (c = function(p) {
    return p < 0.5 ? l(p * 2) / 2 : 1 - l((1 - p) * 2) / 2;
  });
  var f = {
    easeIn: l,
    easeOut: u,
    easeInOut: c
  }, d;
  return mn(a, function(m) {
    De[m] = Ln[m] = f, De[d = m.toLowerCase()] = u;
    for (var p in f)
      De[d + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = De[m + "." + p] = f[p];
  }), f;
}, Xh = function(a) {
  return function(l) {
    return l < 0.5 ? (1 - a(1 - l * 2)) / 2 : 0.5 + a((l - 0.5) * 2) / 2;
  };
}, V1 = function r(a, l, u) {
  var c = l >= 1 ? l : 1, f = (u || (a ? 0.3 : 0.45)) / (l < 1 ? l : 1), d = f / tf * (Math.asin(1 / c) || 0), m = function(g) {
    return g === 1 ? 1 : c * Math.pow(2, -10 * g) * l9((g - d) * f) + 1;
  }, p = a === "out" ? m : a === "in" ? function(y) {
    return 1 - m(1 - y);
  } : Xh(m);
  return f = tf / f, p.config = function(y, g) {
    return r(a, y, g);
  }, p;
}, Y1 = function r(a, l) {
  l === void 0 && (l = 1.70158);
  var u = function(d) {
    return d ? --d * d * ((l + 1) * d + l) + 1 : 0;
  }, c = a === "out" ? u : a === "in" ? function(f) {
    return 1 - u(1 - f);
  } : Xh(u);
  return c.config = function(f) {
    return r(a, f);
  }, c;
};
mn("Linear,Quad,Cubic,Quart,Quint,Strong", function(r, a) {
  var l = a < 5 ? a + 1 : a;
  dl(r + ",Power" + (l - 1), a ? function(u) {
    return Math.pow(u, l);
  } : function(u) {
    return u;
  }, function(u) {
    return 1 - Math.pow(1 - u, l);
  }, function(u) {
    return u < 0.5 ? Math.pow(u * 2, l) / 2 : 1 - Math.pow((1 - u) * 2, l) / 2;
  });
});
De.Linear.easeNone = De.none = De.Linear.easeIn;
dl("Elastic", V1("in"), V1("out"), V1());
(function(r, a) {
  var l = 1 / a, u = 2 * l, c = 2.5 * l, f = function(m) {
    return m < l ? r * m * m : m < u ? r * Math.pow(m - 1.5 / a, 2) + 0.75 : m < c ? r * (m -= 2.25 / a) * m + 0.9375 : r * Math.pow(m - 2.625 / a, 2) + 0.984375;
  };
  dl("Bounce", function(d) {
    return 1 - f(1 - d);
  }, f);
})(7.5625, 2.75);
dl("Expo", function(r) {
  return Math.pow(2, 10 * (r - 1)) * r + r * r * r * r * r * r * (1 - r);
});
dl("Circ", function(r) {
  return -(gh(1 - r * r) - 1);
});
dl("Sine", function(r) {
  return r === 1 ? 1 : -i9(r * n9) + 1;
});
dl("Back", Y1("in"), Y1("out"), Y1());
De.SteppedEase = De.steps = Ln.SteppedEase = {
  config: function(a, l) {
    a === void 0 && (a = 1);
    var u = 1 / a, c = a + (l ? 0 : 1), f = l ? 1 : 0, d = 1 - Qe;
    return function(m) {
      return ((c * Ju(0, d, m) | 0) + f) * u;
    };
  }
};
Uu.ease = De["quad.out"];
mn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(r) {
  return zf += r + "," + r + "Params,";
});
var Zh = function(a, l) {
  this.id = a9++, a._gsap = this, this.target = a, this.harness = l, this.get = l ? l.get : wh, this.set = l ? l.getSetter : Lf;
}, Xu = /* @__PURE__ */ (function() {
  function r(l) {
    this.vars = l, this._delay = +l.delay || 0, (this._repeat = l.repeat === 1 / 0 ? -2 : l.repeat || 0) && (this._rDelay = l.repeatDelay || 0, this._yoyo = !!l.yoyo || !!l.yoyoEase), this._ts = 1, Cr(this, +l.duration, 1, 1), this.data = l.data, at && (this._ctx = at, at.data.push(this)), Gu || En.wake();
  }
  var a = r.prototype;
  return a.delay = function(u) {
    return u || u === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + u - this._delay), this._delay = u, this) : this._delay;
  }, a.duration = function(u) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? u + (u + this._rDelay) * this._repeat : u) : this.totalDuration() && this._dur;
  }, a.totalDuration = function(u) {
    return arguments.length ? (this._dirty = 0, Cr(this, this._repeat < 0 ? u : (u - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, a.totalTime = function(u, c) {
    if (Sr(), !arguments.length)
      return this._tTime;
    var f = this._dp;
    if (f && f.smoothChildTiming && this._ts) {
      for (ts(this, u), !f._dp || f.parent || Rh(f, this); f && f.parent; )
        f.parent._time !== f._start + (f._ts >= 0 ? f._tTime / f._ts : (f.totalDuration() - f._tTime) / -f._ts) && f.totalTime(f._tTime, !0), f = f.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && u < this._tDur || this._ts < 0 && u > 0 || !this._tDur && !u) && xa(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== u || !this._dur && !c || this._initted && Math.abs(this._zTime) === Qe || !this._initted && this._dur && u || !u && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = u), Th(this, u, c)), this;
  }, a.time = function(u, c) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), u + vm(this)) % (this._dur + this._rDelay) || (u ? this._dur : 0), c) : this._time;
  }, a.totalProgress = function(u, c) {
    return arguments.length ? this.totalTime(this.totalDuration() * u, c) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, a.progress = function(u, c) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - u : u) + vm(this), c) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, a.iteration = function(u, c) {
    var f = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (u - 1) * f, c) : this._repeat ? xr(this._tTime, f) + 1 : 1;
  }, a.timeScale = function(u, c) {
    if (!arguments.length)
      return this._rts === -Qe ? 0 : this._rts;
    if (this._rts === u)
      return this;
    var f = this.parent && this._ts ? Xc(this.parent._time, this) : this._tTime, d = this._rts < 0;
    this._rts = +u || 0, this._ts = this._ps || u === -Qe ? 0 : this._rts;
    var m = this.totalDuration();
    return (d !== this._rts < 0 || f > 0 && f < m) && this.totalTime(Ju(-Math.abs(this._delay), m, f), c !== !1), es(this), p9(this);
  }, a.paused = function(u) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== u)
      if (this._ps = u, u)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Sr(), this._ts = this._rts;
        var c = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, f = this.progress() === 1 && Math.abs(this._zTime) !== Qe, d;
        if (f)
          for (this._tTime -= Qe, d = this._first; d; ) {
            if (!d._dur && d._zTime < 0 && d._ts && d._start <= c + Qe) {
              f = !1;
              break;
            }
            d = d._next;
          }
        this.totalTime(c, f);
      }
    return this;
  }, a.startTime = function(u) {
    if (arguments.length) {
      this._start = ut(u);
      var c = this.parent || this._dp;
      return c && (c._sort || !this.parent) && xa(c, this, this._start - this._delay), this;
    }
    return this._start;
  }, a.endTime = function(u) {
    return this._start + (dn(u) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, a.rawTime = function(u) {
    var c = this.parent || this._dp;
    return c ? u && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Xc(c.rawTime(u), this) : this._tTime : this._tTime;
  }, a.revert = function(u) {
    u === void 0 && (u = f9);
    var c = Vt;
    return Vt = u, Ef(this) && (this.timeline && this.timeline.revert(u), this.totalTime(-0.01, u.suppressEvents)), this.data !== "nested" && u.kill !== !1 && this.kill(), Vt = c, this;
  }, a.globalTime = function(u) {
    for (var c = this, f = arguments.length ? u : c.rawTime(); c; )
      f = c._start + f / (Math.abs(c._ts) || 1), c = c._dp;
    return !this.parent && this._sat ? this._sat.globalTime(u) : f;
  }, a.repeat = function(u) {
    return arguments.length ? (this._repeat = u === 1 / 0 ? -2 : u, _m(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, a.repeatDelay = function(u) {
    if (arguments.length) {
      var c = this._time;
      return this._rDelay = u, _m(this), c ? this.time(c) : this;
    }
    return this._rDelay;
  }, a.yoyo = function(u) {
    return arguments.length ? (this._yoyo = u, this) : this._yoyo;
  }, a.seek = function(u, c) {
    return this.totalTime(Qn(this, u), dn(c));
  }, a.restart = function(u, c) {
    return this.play().totalTime(u ? -this._delay : 0, dn(c)), this._dur || (this._zTime = -Qe), this;
  }, a.play = function(u, c) {
    return u != null && this.seek(u, c), this.reversed(!1).paused(!1);
  }, a.reverse = function(u, c) {
    return u != null && this.seek(u || this.totalDuration(), c), this.reversed(!0).paused(!1);
  }, a.pause = function(u, c) {
    return u != null && this.seek(u, c), this.paused(!0);
  }, a.resume = function() {
    return this.paused(!1);
  }, a.reversed = function(u) {
    return arguments.length ? (!!u !== this.reversed() && this.timeScale(-this._rts || (u ? -Qe : 0)), this) : this._rts < 0;
  }, a.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -Qe, this;
  }, a.isActive = function() {
    var u = this.parent || this._dp, c = this._start, f;
    return !!(!u || this._ts && this._initted && u.isActive() && (f = u.rawTime(!0)) >= c && f < this.endTime(!0) - Qe);
  }, a.eventCallback = function(u, c, f) {
    var d = this.vars;
    return arguments.length > 1 ? (c ? (d[u] = c, f && (d[u + "Params"] = f), u === "onUpdate" && (this._onUpdate = c)) : delete d[u], this) : d[u];
  }, a.then = function(u) {
    var c = this, f = c._prom;
    return new Promise(function(d) {
      var m = ht(u) ? u : Ah, p = function() {
        var g = c.then;
        c.then = null, f && f(), ht(m) && (m = m(c)) && (m.then || m === c) && (c.then = g), d(m), c.then = g;
      };
      c._initted && c.totalProgress() === 1 && c._ts >= 0 || !c._tTime && c._ts < 0 ? p() : c._prom = p;
    });
  }, a.kill = function() {
    Au(this);
  }, r;
})();
Bn(Xu.prototype, {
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
  _zTime: -Qe,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var fn = /* @__PURE__ */ (function(r) {
  ph(a, r);
  function a(u, c) {
    var f;
    return u === void 0 && (u = {}), f = r.call(this, u) || this, f.labels = {}, f.smoothChildTiming = !!u.smoothChildTiming, f.autoRemoveChildren = !!u.autoRemoveChildren, f._sort = dn(u.sortChildren), ot && xa(u.parent || ot, Xa(f), c), u.reversed && f.reverse(), u.paused && f.paused(!0), u.scrollTrigger && Mh(Xa(f), u.scrollTrigger), f;
  }
  var l = a.prototype;
  return l.to = function(c, f, d) {
    return Bu(0, arguments, this), this;
  }, l.from = function(c, f, d) {
    return Bu(1, arguments, this), this;
  }, l.fromTo = function(c, f, d, m) {
    return Bu(2, arguments, this), this;
  }, l.set = function(c, f, d) {
    return f.duration = 0, f.parent = this, Lu(f).repeatDelay || (f.repeat = 0), f.immediateRender = !!f.immediateRender, new St(c, f, Qn(this, d), 1), this;
  }, l.call = function(c, f, d) {
    return xa(this, St.delayedCall(0, c, f), d);
  }, l.staggerTo = function(c, f, d, m, p, y, g) {
    return d.duration = f, d.stagger = d.stagger || m, d.onComplete = y, d.onCompleteParams = g, d.parent = this, new St(c, d, Qn(this, p)), this;
  }, l.staggerFrom = function(c, f, d, m, p, y, g) {
    return d.runBackwards = 1, Lu(d).immediateRender = dn(d.immediateRender), this.staggerTo(c, f, d, m, p, y, g);
  }, l.staggerFromTo = function(c, f, d, m, p, y, g, v) {
    return m.startAt = d, Lu(m).immediateRender = dn(m.immediateRender), this.staggerTo(c, f, m, p, y, g, v);
  }, l.render = function(c, f, d) {
    var m = this._time, p = this._dirty ? this.totalDuration() : this._tDur, y = this._dur, g = c <= 0 ? 0 : ut(c), v = this._zTime < 0 != c < 0 && (this._initted || !y), b, C, T, S, E, L, U, F, V, B, Q, k;
    if (this !== ot && g > p && c >= 0 && (g = p), g !== this._tTime || d || v) {
      if (m !== this._time && y && (g += this._time - m, c += this._time - m), b = g, V = this._start, F = this._ts, L = !F, v && (y || (m = this._zTime), (c || !f) && (this._zTime = c)), this._repeat) {
        if (Q = this._yoyo, E = y + this._rDelay, this._repeat < -1 && c < 0)
          return this.totalTime(E * 100 + c, f, d);
        if (b = ut(g % E), g === p ? (S = this._repeat, b = y) : (B = ut(g / E), S = ~~B, S && S === B && (b = y, S--), b > y && (b = y)), B = xr(this._tTime, E), !m && this._tTime && B !== S && this._tTime - B * E - this._dur <= 0 && (B = S), Q && S & 1 && (b = y - b, k = 1), S !== B && !this._lock) {
          var j = Q && B & 1, q = j === (Q && S & 1);
          if (S < B && (j = !j), m = j ? 0 : g % y ? y : g, this._lock = 1, this.render(m || (k ? 0 : ut(S * E)), f, !y)._lock = 0, this._tTime = g, !f && this.parent && Rn(this, "onRepeat"), this.vars.repeatRefresh && !k && (this.invalidate()._lock = 1, B = S), m && m !== this._time || L !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (y = this._dur, p = this._tDur, q && (this._lock = 2, m = j ? y : -1e-4, this.render(m, !0), this.vars.repeatRefresh && !k && this.invalidate()), this._lock = 0, !this._ts && !L)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (U = _9(this, ut(m), ut(b)), U && (g -= b - (b = U._start))), this._tTime = g, this._time = b, this._act = !!F, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = c, m = 0), !m && g && y && !f && !B && (Rn(this, "onStart"), this._tTime !== g))
        return this;
      if (b >= m && c >= 0)
        for (C = this._first; C; ) {
          if (T = C._next, (C._act || b >= C._start) && C._ts && U !== C) {
            if (C.parent !== this)
              return this.render(c, f, d);
            if (C.render(C._ts > 0 ? (b - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (b - C._start) * C._ts, f, d), b !== this._time || !this._ts && !L) {
              U = 0, T && (g += this._zTime = -Qe);
              break;
            }
          }
          C = T;
        }
      else {
        C = this._last;
        for (var K = c < 0 ? c : b; C; ) {
          if (T = C._prev, (C._act || K <= C._end) && C._ts && U !== C) {
            if (C.parent !== this)
              return this.render(c, f, d);
            if (C.render(C._ts > 0 ? (K - C._start) * C._ts : (C._dirty ? C.totalDuration() : C._tDur) + (K - C._start) * C._ts, f, d || Vt && Ef(C)), b !== this._time || !this._ts && !L) {
              U = 0, T && (g += this._zTime = K ? -Qe : Qe);
              break;
            }
          }
          C = T;
        }
      }
      if (U && !f && (this.pause(), U.render(b >= m ? 0 : -Qe)._zTime = b >= m ? 1 : -1, this._ts))
        return this._start = V, es(this), this.render(c, f, d);
      this._onUpdate && !f && Rn(this, "onUpdate", !0), (g === p && this._tTime >= this.totalDuration() || !g && m) && (V === this._start || Math.abs(F) !== Math.abs(this._ts)) && (this._lock || ((c || !y) && (g === p && this._ts > 0 || !g && this._ts < 0) && Ei(this, 1), !f && !(c < 0 && !m) && (g || m || !p) && (Rn(this, g === p && c >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(g < p && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, l.add = function(c, f) {
    var d = this;
    if (qa(f) || (f = Qn(this, f, c)), !(c instanceof Xu)) {
      if (Zt(c))
        return c.forEach(function(m) {
          return d.add(m, f);
        }), this;
      if (Rt(c))
        return this.addLabel(c, f);
      if (ht(c))
        c = St.delayedCall(0, c);
      else
        return this;
    }
    return this !== c ? xa(this, c, f) : this;
  }, l.getChildren = function(c, f, d, m) {
    c === void 0 && (c = !0), f === void 0 && (f = !0), d === void 0 && (d = !0), m === void 0 && (m = -Kn);
    for (var p = [], y = this._first; y; )
      y._start >= m && (y instanceof St ? f && p.push(y) : (d && p.push(y), c && p.push.apply(p, y.getChildren(!0, f, d)))), y = y._next;
    return p;
  }, l.getById = function(c) {
    for (var f = this.getChildren(1, 1, 1), d = f.length; d--; )
      if (f[d].vars.id === c)
        return f[d];
  }, l.remove = function(c) {
    return Rt(c) ? this.removeLabel(c) : ht(c) ? this.killTweensOf(c) : (c.parent === this && $c(this, c), c === this._recent && (this._recent = this._last), cl(this));
  }, l.totalTime = function(c, f) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = ut(En.time - (this._ts > 0 ? c / this._ts : (this.totalDuration() - c) / -this._ts))), r.prototype.totalTime.call(this, c, f), this._forcing = 0, this) : this._tTime;
  }, l.addLabel = function(c, f) {
    return this.labels[c] = Qn(this, f), this;
  }, l.removeLabel = function(c) {
    return delete this.labels[c], this;
  }, l.addPause = function(c, f, d) {
    var m = St.delayedCall(0, f || Vu, d);
    return m.data = "isPause", this._hasPause = 1, xa(this, m, Qn(this, c));
  }, l.removePause = function(c) {
    var f = this._first;
    for (c = Qn(this, c); f; )
      f._start === c && f.data === "isPause" && Ei(f), f = f._next;
  }, l.killTweensOf = function(c, f, d) {
    for (var m = this.getTweensOf(c, d), p = m.length; p--; )
      Si !== m[p] && m[p].kill(c, f);
    return this;
  }, l.getTweensOf = function(c, f) {
    for (var d = [], m = Jn(c), p = this._first, y = qa(f), g; p; )
      p instanceof St ? d9(p._targets, m) && (y ? (!Si || p._initted && p._ts) && p.globalTime(0) <= f && p.globalTime(p.totalDuration()) > f : !f || p.isActive()) && d.push(p) : (g = p.getTweensOf(m, f)).length && d.push.apply(d, g), p = p._next;
    return d;
  }, l.tweenTo = function(c, f) {
    f = f || {};
    var d = this, m = Qn(d, c), p = f, y = p.startAt, g = p.onStart, v = p.onStartParams, b = p.immediateRender, C, T = St.to(d, Bn({
      ease: f.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: m,
      overwrite: "auto",
      duration: f.duration || Math.abs((m - (y && "time" in y ? y.time : d._time)) / d.timeScale()) || Qe,
      onStart: function() {
        if (d.pause(), !C) {
          var E = f.duration || Math.abs((m - (y && "time" in y ? y.time : d._time)) / d.timeScale());
          T._dur !== E && Cr(T, E, 0, 1).render(T._time, !0, !0), C = 1;
        }
        g && g.apply(T, v || []);
      }
    }, f));
    return b ? T.render(0) : T;
  }, l.tweenFromTo = function(c, f, d) {
    return this.tweenTo(f, Bn({
      startAt: {
        time: Qn(this, c)
      }
    }, d));
  }, l.recent = function() {
    return this._recent;
  }, l.nextLabel = function(c) {
    return c === void 0 && (c = this._time), bm(this, Qn(this, c));
  }, l.previousLabel = function(c) {
    return c === void 0 && (c = this._time), bm(this, Qn(this, c), 1);
  }, l.currentLabel = function(c) {
    return arguments.length ? this.seek(c, !0) : this.previousLabel(this._time + Qe);
  }, l.shiftChildren = function(c, f, d) {
    d === void 0 && (d = 0);
    var m = this._first, p = this.labels, y;
    for (c = ut(c); m; )
      m._start >= d && (m._start += c, m._end += c), m = m._next;
    if (f)
      for (y in p)
        p[y] >= d && (p[y] += c);
    return cl(this);
  }, l.invalidate = function(c) {
    var f = this._first;
    for (this._lock = 0; f; )
      f.invalidate(c), f = f._next;
    return r.prototype.invalidate.call(this, c);
  }, l.clear = function(c) {
    c === void 0 && (c = !0);
    for (var f = this._first, d; f; )
      d = f._next, this.remove(f), f = d;
    return this._dp && (this._time = this._tTime = this._pTime = 0), c && (this.labels = {}), cl(this);
  }, l.totalDuration = function(c) {
    var f = 0, d = this, m = d._last, p = Kn, y, g, v;
    if (arguments.length)
      return d.timeScale((d._repeat < 0 ? d.duration() : d.totalDuration()) / (d.reversed() ? -c : c));
    if (d._dirty) {
      for (v = d.parent; m; )
        y = m._prev, m._dirty && m.totalDuration(), g = m._start, g > p && d._sort && m._ts && !d._lock ? (d._lock = 1, xa(d, m, g - m._delay, 1)._lock = 0) : p = g, g < 0 && m._ts && (f -= g, (!v && !d._dp || v && v.smoothChildTiming) && (d._start += ut(g / d._ts), d._time -= g, d._tTime -= g), d.shiftChildren(-g, !1, -1 / 0), p = 0), m._end > f && m._ts && (f = m._end), m = y;
      Cr(d, d === ot && d._time > f ? d._time : f, 1, 1), d._dirty = 0;
    }
    return d._tDur;
  }, a.updateRoot = function(c) {
    if (ot._ts && (Th(ot, Xc(c, ot)), Sh = En.frame), En.frame >= gm) {
      gm += On.autoSleep || 120;
      var f = ot._first;
      if ((!f || !f._ts) && On.autoSleep && En._listeners.length < 2) {
        for (; f && !f._ts; )
          f = f._next;
        f || En.sleep();
      }
    }
  }, a;
})(Xu);
Bn(fn.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var N9 = function(a, l, u, c, f, d, m) {
  var p = new hn(this._pt, a, l, 0, 1, Ih, null, f), y = 0, g = 0, v, b, C, T, S, E, L, U;
  for (p.b = u, p.e = c, u += "", c += "", (L = ~c.indexOf("random(")) && (c = Yu(c)), d && (U = [u, c], d(U, a, l), u = U[0], c = U[1]), b = u.match(H1) || []; v = H1.exec(c); )
    T = v[0], S = c.substring(y, v.index), C ? C = (C + 1) % 5 : S.substr(-5) === "rgba(" && (C = 1), T !== b[g++] && (E = parseFloat(b[g - 1]) || 0, p._pt = {
      _next: p._pt,
      p: S || g === 1 ? S : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: E,
      c: T.charAt(1) === "=" ? yr(E, T) - E : parseFloat(T) - E,
      m: C && C < 4 ? Math.round : 0
    }, y = H1.lastIndex);
  return p.c = y < c.length ? c.substring(y, c.length) : "", p.fp = m, (_h.test(c) || L) && (p.e = 0), this._pt = p, p;
}, Rf = function(a, l, u, c, f, d, m, p, y, g) {
  ht(c) && (c = c(f || 0, a, d));
  var v = a[l], b = u !== "get" ? u : ht(v) ? y ? a[l.indexOf("set") || !ht(a["get" + l.substr(3)]) ? l : "get" + l.substr(3)](y) : a[l]() : v, C = ht(v) ? y ? V9 : Kh : Of, T;
  if (Rt(c) && (~c.indexOf("random(") && (c = Yu(c)), c.charAt(1) === "=" && (T = yr(b, c) + (Xt(b) || 0), (T || T === 0) && (c = T))), !g || b !== c || cf)
    return !isNaN(b * c) && c !== "" ? (T = new hn(this._pt, a, l, +b || 0, c - (b || 0), typeof v == "boolean" ? G9 : Jh, 0, C), y && (T.fp = y), m && T.modifier(m, this, a), this._pt = T) : (!v && !(l in a) && wf(l, c), N9.call(this, a, l, b, c, C, p || On.stringFilter, y));
}, k9 = function(a, l, u, c, f) {
  if (ht(a) && (a = Du(a, f, l, u, c)), !wa(a) || a.style && a.nodeType || Zt(a) || yh(a))
    return Rt(a) ? Du(a, f, l, u, c) : a;
  var d = {}, m;
  for (m in a)
    d[m] = Du(a[m], f, l, u, c);
  return d;
}, Qh = function(a, l, u, c, f, d) {
  var m, p, y, g;
  if (An[a] && (m = new An[a]()).init(f, m.rawVars ? l[a] : k9(l[a], c, f, d, u), u, c, d) !== !1 && (u._pt = p = new hn(u._pt, f, a, 0, 1, m.render, m, 0, m.priority), u !== gr))
    for (y = u._ptLookup[u._targets.indexOf(f)], g = m._props.length; g--; )
      y[m._props[g]] = p;
  return m;
}, Si, cf, Mf = function r(a, l, u) {
  var c = a.vars, f = c.ease, d = c.startAt, m = c.immediateRender, p = c.lazy, y = c.onUpdate, g = c.runBackwards, v = c.yoyoEase, b = c.keyframes, C = c.autoRevert, T = a._dur, S = a._startAt, E = a._targets, L = a.parent, U = L && L.data === "nested" ? L.vars.targets : E, F = a._overwrite === "auto" && !bf, V = a.timeline, B = c.easeReverse || v, Q, k, j, q, K, ne, te, I, le, ae, Y, W, ie;
  if (V && (!b || !f) && (f = "none"), a._ease = sl(f, Uu.ease), a._rEase = B && (sl(B) || a._ease), a._from = !V && !!c.runBackwards, a._from && (a.ratio = 1), !V || b && !c.stagger) {
    if (I = E[0] ? ol(E[0]).harness : 0, W = I && c[I.prop], Q = Gc(c, Tf), S && (S._zTime < 0 && S.progress(1), l < 0 && g && m && !C ? S.render(-1, !0) : S.revert(g && T ? Nc : s9), S._lazy = 0), d) {
      if (Ei(a._startAt = St.set(E, Bn({
        data: "isStart",
        overwrite: !1,
        parent: L,
        immediateRender: !0,
        lazy: !S && dn(p),
        startAt: null,
        delay: 0,
        onUpdate: y && function() {
          return Rn(a, "onUpdate");
        },
        stagger: 0
      }, d))), a._startAt._dp = 0, a._startAt._sat = a, l < 0 && (Vt || !m && !C) && a._startAt.revert(Nc), m && T && l <= 0 && u <= 0) {
        l && (a._zTime = l);
        return;
      }
    } else if (g && T && !S) {
      if (l && (m = !1), j = Bn({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: m && !S && dn(p),
        immediateRender: m,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: L
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, Q), W && (j[I.prop] = W), Ei(a._startAt = St.set(E, j)), a._startAt._dp = 0, a._startAt._sat = a, l < 0 && (Vt ? a._startAt.revert(Nc) : a._startAt.render(-1, !0)), a._zTime = l, !m)
        r(a._startAt, Qe, Qe);
      else if (!l)
        return;
    }
    for (a._pt = a._ptCache = 0, p = T && dn(p) || p && !T, k = 0; k < E.length; k++) {
      if (K = E[k], te = K._gsap || Af(E)[k]._gsap, a._ptLookup[k] = ae = {}, af[te.id] && zi.length && Yc(), Y = U === E ? k : U.indexOf(K), I && (le = new I()).init(K, W || Q, a, Y, U) !== !1 && (a._pt = q = new hn(a._pt, K, le.name, 0, 1, le.render, le, 0, le.priority), le._props.forEach(function(ue) {
        ae[ue] = q;
      }), le.priority && (ne = 1)), !I || W)
        for (j in Q)
          An[j] && (le = Qh(j, Q, a, Y, K, U)) ? le.priority && (ne = 1) : ae[j] = q = Rf.call(a, K, j, "get", Q[j], Y, U, 0, c.stringFilter);
      a._op && a._op[k] && a.kill(K, a._op[k]), F && a._pt && (Si = a, ot.killTweensOf(K, ae, a.globalTime(l)), ie = !a.parent, Si = 0), a._pt && p && (af[te.id] = 1);
    }
    ne && Wh(a), a._onInit && a._onInit(a);
  }
  a._onUpdate = y, a._initted = (!a._op || a._pt) && !ie, b && l <= 0 && V.render(Kn, !0, !0);
}, H9 = function(a, l, u, c, f, d, m, p) {
  var y = (a._pt && a._ptCache || (a._ptCache = {}))[l], g, v, b, C;
  if (!y)
    for (y = a._ptCache[l] = [], b = a._ptLookup, C = a._targets.length; C--; ) {
      if (g = b[C][l], g && g.d && g.d._pt)
        for (g = g.d._pt; g && g.p !== l && g.fp !== l; )
          g = g._next;
      if (!g)
        return cf = 1, a.vars[l] = "+=0", Mf(a, m), cf = 0, p ? Fu(l + " not eligible for reset. Try splitting into individual properties") : 1;
      y.push(g);
    }
  for (C = y.length; C--; )
    v = y[C], g = v._pt || v, g.s = (c || c === 0) && !f ? c : g.s + (c || 0) + d * g.c, g.c = u - g.s, v.e && (v.e = vt(u) + Xt(v.e)), v.b && (v.b = g.s + Xt(v.b));
}, U9 = function(a, l) {
  var u = a[0] ? ol(a[0]).harness : 0, c = u && u.aliases, f, d, m, p;
  if (!c)
    return l;
  f = br({}, l);
  for (d in c)
    if (d in f)
      for (p = c[d].split(","), m = p.length; m--; )
        f[p[m]] = f[d];
  return f;
}, F9 = function(a, l, u, c) {
  var f = l.ease || c || "power1.inOut", d, m;
  if (Zt(l))
    m = u[a] || (u[a] = []), l.forEach(function(p, y) {
      return m.push({
        t: y / (l.length - 1) * 100,
        v: p,
        e: f
      });
    });
  else
    for (d in l)
      m = u[d] || (u[d] = []), d === "ease" || m.push({
        t: parseFloat(a),
        v: l[d],
        e: f
      });
}, Du = function(a, l, u, c, f) {
  return ht(a) ? a.call(l, u, c, f) : Rt(a) && ~a.indexOf("random(") ? Yu(a) : a;
}, Qc = zf + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", qh = {};
mn(Qc + ",id,stagger,delay,duration,paused,scrollTrigger", function(r) {
  return qh[r] = 1;
});
Qc = Qc.split(",");
var St = /* @__PURE__ */ (function(r) {
  ph(a, r);
  function a(u, c, f, d) {
    var m;
    typeof c == "number" && (f.duration = c, c = f, f = null), m = r.call(this, d ? c : Lu(c)) || this;
    var p = m.vars, y = p.duration, g = p.delay, v = p.immediateRender, b = p.stagger, C = p.overwrite, T = p.keyframes, S = p.defaults, E = p.scrollTrigger, L = c.parent || ot, U = (Zt(u) || yh(u) ? qa(u[0]) : "length" in c) ? [u] : Jn(u), F, V, B, Q, k, j, q, K;
    if (m._targets = U.length ? Af(U) : Fu("GSAP target " + u + " not found. https://gsap.com", !On.nullTargetWarn) || [], m._ptLookup = [], m._overwrite = C, T || b || Ac(y) || Ac(g)) {
      c = m.vars;
      var ne = c.easeReverse || c.yoyoEase;
      if (F = m.timeline = new fn({
        data: "nested",
        defaults: S || {},
        targets: L && L.data === "nested" ? L.vars.targets : U
      }), F.kill(), F.parent = F._dp = Xa(m), F._start = 0, b || Ac(y) || Ac(g)) {
        if (Q = U.length, q = b && Dh(b), wa(b))
          for (k in b)
            ~Qc.indexOf(k) && (K || (K = {}), K[k] = b[k]);
        for (V = 0; V < Q; V++)
          B = Gc(c, qh), B.stagger = 0, ne && (B.easeReverse = ne), K && br(B, K), j = U[V], B.duration = +Du(y, Xa(m), V, j, U), B.delay = (+Du(g, Xa(m), V, j, U) || 0) - m._delay, !b && Q === 1 && B.delay && (m._delay = g = B.delay, m._start += g, B.delay = 0), F.to(j, B, q ? q(V, j, U) : 0), F._ease = De.none;
        F.duration() ? y = g = 0 : m.timeline = 0;
      } else if (T) {
        Lu(Bn(F.vars.defaults, {
          ease: "none"
        })), F._ease = sl(T.ease || c.ease || "none");
        var te = 0, I, le, ae;
        if (Zt(T))
          T.forEach(function(Y) {
            return F.to(U, Y, ">");
          }), F.duration();
        else {
          B = {};
          for (k in T)
            k === "ease" || k === "easeEach" || F9(k, T[k], B, T.easeEach);
          for (k in B)
            for (I = B[k].sort(function(Y, W) {
              return Y.t - W.t;
            }), te = 0, V = 0; V < I.length; V++)
              le = I[V], ae = {
                ease: le.e,
                duration: (le.t - (V ? I[V - 1].t : 0)) / 100 * y
              }, ae[k] = le.v, F.to(U, ae, te), te += ae.duration;
          F.duration() < y && F.to({}, {
            duration: y - F.duration()
          });
        }
      }
      y || m.duration(y = F.duration());
    } else
      m.timeline = 0;
    return C === !0 && !bf && (Si = Xa(m), ot.killTweensOf(U), Si = 0), xa(L, Xa(m), f), c.reversed && m.reverse(), c.paused && m.paused(!0), (v || !y && !T && m._start === ut(L._time) && dn(v) && g9(Xa(m)) && L.data !== "nested") && (m._tTime = -Qe, m.render(Math.max(0, -g) || 0)), E && Mh(Xa(m), E), m;
  }
  var l = a.prototype;
  return l.render = function(c, f, d) {
    var m = this._time, p = this._tDur, y = this._dur, g = c < 0, v = c > p - Qe && !g ? p : c < Qe ? 0 : c, b, C, T, S, E, L, U, F;
    if (!y)
      v9(this, c, f, d);
    else if (v !== this._tTime || !c || d || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== g || this._lazy) {
      if (b = v, F = this.timeline, this._repeat) {
        if (S = y + this._rDelay, this._repeat < -1 && g)
          return this.totalTime(S * 100 + c, f, d);
        if (b = ut(v % S), v === p ? (T = this._repeat, b = y) : (E = ut(v / S), T = ~~E, T && T === E ? (b = y, T--) : b > y && (b = y)), L = this._yoyo && T & 1, L && (b = y - b), E = xr(this._tTime, S), b === m && !d && this._initted && T === E)
          return this._tTime = v, this;
        T !== E && this.vars.repeatRefresh && !L && !this._lock && b !== S && this._initted && (this._lock = d = 1, this.render(ut(S * T), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (Oh(this, g ? c : b, d, f, v))
          return this._tTime = 0, this;
        if (m !== this._time && !(d && this.vars.repeatRefresh && T !== E))
          return this;
        if (y !== this._dur)
          return this.render(c, f, d);
      }
      if (this._rEase) {
        var V = b < m;
        if (V !== this._inv) {
          var B = V ? m : y - m;
          this._inv = V, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = m, this._invRecip = B ? (V ? -1 : 1) / B : 0, this._invScale = V ? -this.ratio : 1 - this.ratio, this._invEase = V ? this._rEase : this._ease;
        }
        this.ratio = U = this._invRatio + this._invScale * this._invEase((b - this._invTime) * this._invRecip);
      } else
        this.ratio = U = this._ease(b / y);
      if (this._from && (this.ratio = U = 1 - U), this._tTime = v, this._time = b, !this._act && this._ts && (this._act = 1, this._lazy = 0), !m && v && !f && !E && (Rn(this, "onStart"), this._tTime !== v))
        return this;
      for (C = this._pt; C; )
        C.r(U, C.d), C = C._next;
      F && F.render(c < 0 ? c : F._dur * F._ease(b / this._dur), f, d) || this._startAt && (this._zTime = c), this._onUpdate && !f && (g && lf(this, c, f, d), Rn(this, "onUpdate")), this._repeat && T !== E && this.vars.onRepeat && !f && this.parent && Rn(this, "onRepeat"), (v === this._tDur || !v) && this._tTime === v && (g && !this._onUpdate && lf(this, c, !0, !0), (c || !y) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Ei(this, 1), !f && !(g && !m) && (v || m || L) && (Rn(this, v === p ? "onComplete" : "onReverseComplete", !0), this._prom && !(v < p && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, l.targets = function() {
    return this._targets;
  }, l.invalidate = function(c) {
    return (!c || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(c), r.prototype.invalidate.call(this, c);
  }, l.resetTo = function(c, f, d, m, p) {
    Gu || En.wake(), this._ts || this.play();
    var y = Math.min(this._dur, (this._dp._time - this._start) * this._ts), g;
    return this._initted || Mf(this, y), g = this._ease(y / this._dur), H9(this, c, f, d, m, g, y, p) ? this.resetTo(c, f, d, m, 1) : (ts(this, 0), this.parent || Eh(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, l.kill = function(c, f) {
    if (f === void 0 && (f = "all"), !c && (!f || f === "all"))
      return this._lazy = this._pt = 0, this.parent ? Au(this) : this.scrollTrigger && this.scrollTrigger.kill(!!Vt), this;
    if (this.timeline) {
      var d = this.timeline.totalDuration();
      return this.timeline.killTweensOf(c, f, Si && Si.vars.overwrite !== !0)._first || Au(this), this.parent && d !== this.timeline.totalDuration() && Cr(this, this._dur * this.timeline._tDur / d, 0, 1), this;
    }
    var m = this._targets, p = c ? Jn(c) : m, y = this._ptLookup, g = this._pt, v, b, C, T, S, E, L;
    if ((!f || f === "all") && h9(m, p))
      return f === "all" && (this._pt = 0), Au(this);
    for (v = this._op = this._op || [], f !== "all" && (Rt(f) && (S = {}, mn(f, function(U) {
      return S[U] = 1;
    }), f = S), f = U9(m, f)), L = m.length; L--; )
      if (~p.indexOf(m[L])) {
        b = y[L], f === "all" ? (v[L] = f, T = b, C = {}) : (C = v[L] = v[L] || {}, T = f);
        for (S in T)
          E = b && b[S], E && ((!("kill" in E.d) || E.d.kill(S) === !0) && $c(this, E, "_pt"), delete b[S]), C !== "all" && (C[S] = 1);
      }
    return this._initted && !this._pt && g && Au(this), this;
  }, a.to = function(c, f) {
    return new a(c, f, arguments[2]);
  }, a.from = function(c, f) {
    return Bu(1, arguments);
  }, a.delayedCall = function(c, f, d, m) {
    return new a(f, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: c,
      onComplete: f,
      onReverseComplete: f,
      onCompleteParams: d,
      onReverseCompleteParams: d,
      callbackScope: m
    });
  }, a.fromTo = function(c, f, d) {
    return Bu(2, arguments);
  }, a.set = function(c, f) {
    return f.duration = 0, f.repeatDelay || (f.repeat = 0), new a(c, f);
  }, a.killTweensOf = function(c, f, d) {
    return ot.killTweensOf(c, f, d);
  }, a;
})(Xu);
Bn(St.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
mn("staggerTo,staggerFrom,staggerFromTo", function(r) {
  St[r] = function() {
    var a = new fn(), l = rf.call(arguments, 0);
    return l.splice(r === "staggerFromTo" ? 5 : 4, 0, 0), a[r].apply(a, l);
  };
});
var Of = function(a, l, u) {
  return a[l] = u;
}, Kh = function(a, l, u) {
  return a[l](u);
}, V9 = function(a, l, u, c) {
  return a[l](c.fp, u);
}, Y9 = function(a, l, u) {
  return a.setAttribute(l, u);
}, Lf = function(a, l) {
  return ht(a[l]) ? Kh : xf(a[l]) && a.setAttribute ? Y9 : Of;
}, Jh = function(a, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * a) * 1e6) / 1e6, l);
}, G9 = function(a, l) {
  return l.set(l.t, l.p, !!(l.s + l.c * a), l);
}, Ih = function(a, l) {
  var u = l._pt, c = "";
  if (!a && l.b)
    c = l.b;
  else if (a === 1 && l.e)
    c = l.e;
  else {
    for (; u; )
      c = u.p + (u.m ? u.m(u.s + u.c * a) : Math.round((u.s + u.c * a) * 1e4) / 1e4) + c, u = u._next;
    c += l.c;
  }
  l.set(l.t, l.p, c, l);
}, Bf = function(a, l) {
  for (var u = l._pt; u; )
    u.r(a, u.d), u = u._next;
}, X9 = function(a, l, u, c) {
  for (var f = this._pt, d; f; )
    d = f._next, f.p === c && f.modifier(a, l, u), f = d;
}, Z9 = function(a) {
  for (var l = this._pt, u, c; l; )
    c = l._next, l.p === a && !l.op || l.op === a ? $c(this, l, "_pt") : l.dep || (u = 1), l = c;
  return !u;
}, Q9 = function(a, l, u, c) {
  c.mSet(a, l, c.m.call(c.tween, u, c.mt), c);
}, Wh = function(a) {
  for (var l = a._pt, u, c, f, d; l; ) {
    for (u = l._next, c = f; c && c.pr > l.pr; )
      c = c._next;
    (l._prev = c ? c._prev : d) ? l._prev._next = l : f = l, (l._next = c) ? c._prev = l : d = l, l = u;
  }
  a._pt = f;
}, hn = /* @__PURE__ */ (function() {
  function r(l, u, c, f, d, m, p, y, g) {
    this.t = u, this.s = f, this.c = d, this.p = c, this.r = m || Jh, this.d = p || this, this.set = y || Of, this.pr = g || 0, this._next = l, l && (l._prev = this);
  }
  var a = r.prototype;
  return a.modifier = function(u, c, f) {
    this.mSet = this.mSet || this.set, this.set = Q9, this.m = u, this.mt = f, this.tween = c;
  }, r;
})();
mn(zf + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(r) {
  return Tf[r] = 1;
});
Ln.TweenMax = Ln.TweenLite = St;
Ln.TimelineLite = Ln.TimelineMax = fn;
ot = new fn({
  sortChildren: !1,
  defaults: Uu,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
On.stringFilter = Gh;
var fl = [], Hc = {}, q9 = [], Cm = 0, K9 = 0, G1 = function(a) {
  return (Hc[a] || q9).map(function(l) {
    return l();
  });
}, Zu = function() {
  var a = Date.now(), l = [];
  a - Cm > 2 && (G1("matchMediaInit"), fl.forEach(function(u) {
    var c = u.queries, f = u.conditions, d, m, p, y;
    for (m in c)
      d = ba.matchMedia(c[m]).matches, d && (p = 1), d !== f[m] && (f[m] = d, y = 1);
    y && (u.revert(), p && l.push(u));
  }), G1("matchMediaRevert"), l.forEach(function(u) {
    return u.onMatch(u, function(c) {
      return u.add(null, c);
    });
  }), Cm = a, G1("matchMedia"));
}, Ph = /* @__PURE__ */ (function() {
  function r(l, u) {
    this.selector = u && uf(u), this.data = [], this._r = [], this.isReverted = !1, this.id = K9++, l && this.add(l);
  }
  var a = r.prototype;
  return a.add = function(u, c, f) {
    ht(u) && (f = c, c = u, u = ht);
    var d = this, m = function() {
      var y = at, g = d.selector, v;
      return y && y !== d && y.data.push(d), f && (d.selector = uf(f)), at = d, v = c.apply(d, arguments), ht(v) && d._r.push(v), at = y, d.selector = g, d.isReverted = !1, v;
    };
    return d.last = m, u === ht ? m(d, function(p) {
      return d.add(null, p);
    }) : u ? d[u] = m : m;
  }, a.ignore = function(u) {
    var c = at;
    at = null, u(this), at = c;
  }, a.getTweens = function() {
    var u = [];
    return this.data.forEach(function(c) {
      return c instanceof r ? u.push.apply(u, c.getTweens()) : c instanceof St && !(c.parent && c.parent.data === "nested") && u.push(c);
    }), u;
  }, a.clear = function() {
    this._r.length = this.data.length = 0;
  }, a.kill = function(u, c) {
    var f = this;
    if (u ? (function() {
      for (var m = f.getTweens(), p = f.data.length, y; p--; )
        y = f.data[p], y.data === "isFlip" && (y.revert(), y.getChildren(!0, !0, !1).forEach(function(g) {
          return m.splice(m.indexOf(g), 1);
        }));
      for (m.map(function(g) {
        return {
          g: g._dur || g._delay || g._sat && !g._sat.vars.immediateRender ? g.globalTime(0) : -1 / 0,
          t: g
        };
      }).sort(function(g, v) {
        return v.g - g.g || -1 / 0;
      }).forEach(function(g) {
        return g.t.revert(u);
      }), p = f.data.length; p--; )
        y = f.data[p], y instanceof fn ? y.data !== "nested" && (y.scrollTrigger && y.scrollTrigger.revert(), y.kill()) : !(y instanceof St) && y.revert && y.revert(u);
      f._r.forEach(function(g) {
        return g(u, f);
      }), f.isReverted = !0;
    })() : this.data.forEach(function(m) {
      return m.kill && m.kill();
    }), this.clear(), c) {
      for (var d = fl.length; d--; )
        fl[d].id === this.id && fl.splice(d, 1);
      this._mqs && this._mqs.forEach(function(m) {
        return m.removeListener ? m.removeListener(Zu) : m.removeEventListener("change", Zu);
      }), this._mqs = null;
    }
  }, a.revert = function(u) {
    this.kill(u || {});
  }, r;
})(), J9 = /* @__PURE__ */ (function() {
  function r(l) {
    this.contexts = [], this.scope = l, at && at.data.push(this);
  }
  var a = r.prototype;
  return a.add = function(u, c, f) {
    wa(u) || (u = {
      matches: u
    });
    var d = new Ph(0, f || this.scope), m = d.conditions = {}, p, y, g;
    at && !d.selector && (d.selector = at.selector), this.contexts.push(d), c = d.add("onMatch", c), d.queries = u;
    for (y in u)
      y === "all" ? g = 1 : (p = ba.matchMedia(u[y]), p && (fl.indexOf(d) < 0 && fl.push(d), (m[y] = p.matches) && (g = 1), p.addListener ? p.addListener(Zu) : p.addEventListener("change", Zu), (d._mqs || (d._mqs = [])).push(p)));
    return g && c(d, function(v) {
      return d.add(null, v);
    }), this;
  }, a.revert = function(u) {
    this.kill(u || {});
  }, a.kill = function(u) {
    this.contexts.forEach(function(c) {
      return c.kill(u, !0);
    });
  }, r;
})(), qc = {
  registerPlugin: function() {
    for (var a = arguments.length, l = new Array(a), u = 0; u < a; u++)
      l[u] = arguments[u];
    l.forEach(function(c) {
      return Fh(c);
    });
  },
  timeline: function(a) {
    return new fn(a);
  },
  getTweensOf: function(a, l) {
    return ot.getTweensOf(a, l);
  },
  getProperty: function(a, l, u, c) {
    Rt(a) && (a = Jn(a)[0]);
    var f = ol(a || {}).get, d = u ? Ah : zh;
    return u === "native" && (u = ""), a && (l ? d((An[l] && An[l].get || f)(a, l, u, c)) : function(m, p, y) {
      return d((An[m] && An[m].get || f)(a, m, p, y));
    });
  },
  quickSetter: function(a, l, u) {
    if (a = Jn(a), a.length > 1) {
      var c = a.map(function(g) {
        return gn.quickSetter(g, l, u);
      }), f = c.length;
      return function(g) {
        for (var v = f; v--; )
          c[v](g);
      };
    }
    a = a[0] || {};
    var d = An[l], m = ol(a), p = m.harness && (m.harness.aliases || {})[l] || l, y = d ? function(g) {
      var v = new d();
      gr._pt = 0, v.init(a, u ? g + u : g, gr, 0, [a]), v.render(1, v), gr._pt && Bf(1, gr);
    } : m.set(a, p);
    return d ? y : function(g) {
      return y(a, p, u ? g + u : g, m, 1);
    };
  },
  quickTo: function(a, l, u) {
    var c, f = gn.to(a, Bn((c = {}, c[l] = "+=0.1", c.paused = !0, c.stagger = 0, c), u || {})), d = function(p, y, g) {
      return f.resetTo(l, p, y, g);
    };
    return d.tween = f, d;
  },
  isTweening: function(a) {
    return ot.getTweensOf(a, !0).length > 0;
  },
  defaults: function(a) {
    return a && a.ease && (a.ease = sl(a.ease, Uu.ease)), ym(Uu, a || {});
  },
  config: function(a) {
    return ym(On, a || {});
  },
  registerEffect: function(a) {
    var l = a.name, u = a.effect, c = a.plugins, f = a.defaults, d = a.extendTimeline;
    (c || "").split(",").forEach(function(m) {
      return m && !An[m] && !Ln[m] && Fu(l + " effect requires " + m + " plugin.");
    }), U1[l] = function(m, p, y) {
      return u(Jn(m), Bn(p || {}, f), y);
    }, d && (fn.prototype[l] = function(m, p, y) {
      return this.add(U1[l](m, wa(p) ? p : (y = p) && {}, this), y);
    });
  },
  registerEase: function(a, l) {
    De[a] = sl(l);
  },
  parseEase: function(a, l) {
    return arguments.length ? sl(a, l) : De;
  },
  getById: function(a) {
    return ot.getById(a);
  },
  exportRoot: function(a, l) {
    a === void 0 && (a = {});
    var u = new fn(a), c, f;
    for (u.smoothChildTiming = dn(a.smoothChildTiming), ot.remove(u), u._dp = 0, u._time = u._tTime = ot._time, c = ot._first; c; )
      f = c._next, (l || !(!c._dur && c instanceof St && c.vars.onComplete === c._targets[0])) && xa(u, c, c._start - c._delay), c = f;
    return xa(ot, u, 0), u;
  },
  context: function(a, l) {
    return a ? new Ph(a, l) : at;
  },
  matchMedia: function(a) {
    return new J9(a);
  },
  matchMediaRefresh: function() {
    return fl.forEach(function(a) {
      var l = a.conditions, u, c;
      for (c in l)
        l[c] && (l[c] = !1, u = 1);
      u && a.revert();
    }) || Zu();
  },
  addEventListener: function(a, l) {
    var u = Hc[a] || (Hc[a] = []);
    ~u.indexOf(l) || u.push(l);
  },
  removeEventListener: function(a, l) {
    var u = Hc[a], c = u && u.indexOf(l);
    c >= 0 && u.splice(c, 1);
  },
  utils: {
    wrap: z9,
    wrapYoyo: A9,
    distribute: Dh,
    random: Nh,
    snap: jh,
    normalize: T9,
    getUnit: Xt,
    clamp: x9,
    splitColor: Vh,
    toArray: Jn,
    selector: uf,
    mapRange: Hh,
    pipe: S9,
    unitize: w9,
    interpolate: E9,
    shuffle: Bh
  },
  install: xh,
  effects: U1,
  ticker: En,
  updateRoot: fn.updateRoot,
  plugins: An,
  globalTimeline: ot,
  core: {
    PropTween: hn,
    globals: Ch,
    Tween: St,
    Timeline: fn,
    Animation: Xu,
    getCache: ol,
    _removeLinkedListItem: $c,
    reverting: function() {
      return Vt;
    },
    context: function(a) {
      return a && at && (at.data.push(a), a._ctx = at), at;
    },
    suppressOverwrites: function(a) {
      return bf = a;
    }
  }
};
mn("to,from,fromTo,delayedCall,set,killTweensOf", function(r) {
  return qc[r] = St[r];
});
En.add(fn.updateRoot);
gr = qc.to({}, {
  duration: 0
});
var I9 = function(a, l) {
  for (var u = a._pt; u && u.p !== l && u.op !== l && u.fp !== l; )
    u = u._next;
  return u;
}, W9 = function(a, l) {
  var u = a._targets, c, f, d;
  for (c in l)
    for (f = u.length; f--; )
      d = a._ptLookup[f][c], d && (d = d.d) && (d._pt && (d = I9(d, c)), d && d.modifier && d.modifier(l[c], a, u[f], c));
}, X1 = function(a, l) {
  return {
    name: a,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(c, f, d) {
      d._onInit = function(m) {
        var p, y;
        if (Rt(f) && (p = {}, mn(f, function(g) {
          return p[g] = 1;
        }), f = p), l) {
          p = {};
          for (y in f)
            p[y] = l(f[y]);
          f = p;
        }
        W9(m, f);
      };
    }
  };
}, gn = qc.registerPlugin({
  name: "attr",
  init: function(a, l, u, c, f) {
    var d, m, p;
    this.tween = u;
    for (d in l)
      p = a.getAttribute(d) || "", m = this.add(a, "setAttribute", (p || 0) + "", l[d], c, f, 0, 0, d), m.op = d, m.b = p, this._props.push(d);
  },
  render: function(a, l) {
    for (var u = l._pt; u; )
      Vt ? u.set(u.t, u.p, u.b, u) : u.r(a, u.d), u = u._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(a, l) {
    for (var u = l.length; u--; )
      this.add(a, u, a[u] || 0, l[u], 0, 0, 0, 0, 0, 1);
  }
}, X1("roundProps", of), X1("modifiers"), X1("snap", jh)) || qc;
St.version = fn.version = gn.version = "3.15.1";
bh = 1;
Cf() && Sr();
De.Power0;
De.Power1;
De.Power2;
De.Power3;
De.Power4;
De.Linear;
De.Quad;
De.Cubic;
De.Quart;
De.Quint;
De.Strong;
De.Elastic;
De.Back;
De.SteppedEase;
De.Bounce;
De.Sine;
De.Expo;
De.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Sm, wi, vr, Df, ul, wm, jf, P9 = function() {
  return typeof window < "u";
}, Ka = {}, rl = 180 / Math.PI, _r = Math.PI / 180, sr = Math.atan2, Tm = 1e8, Nf = /([A-Z])/g, $9 = /(left|right|width|margin|padding|x)/i, e7 = /[\s,\(]\S/, Ca = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, sf = function(a, l) {
  return l.set(l.t, l.p, Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u, l);
}, t7 = function(a, l) {
  return l.set(l.t, l.p, a === 1 ? l.e : Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u, l);
}, n7 = function(a, l) {
  return l.set(l.t, l.p, a ? Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u : l.b, l);
}, a7 = function(a, l) {
  return l.set(l.t, l.p, a === 1 ? l.e : a ? Math.round((l.s + l.c * a) * 1e4) / 1e4 + l.u : l.b, l);
}, i7 = function(a, l) {
  var u = l.s + l.c * a;
  l.set(l.t, l.p, ~~(u + (u < 0 ? -0.5 : 0.5)) + l.u, l);
}, $h = function(a, l) {
  return l.set(l.t, l.p, a ? l.e : l.b, l);
}, e5 = function(a, l) {
  return l.set(l.t, l.p, a !== 1 ? l.b : l.e, l);
}, l7 = function(a, l, u) {
  return a.style[l] = u;
}, r7 = function(a, l, u) {
  return a.style.setProperty(l, u);
}, u7 = function(a, l, u) {
  return a._gsap[l] = u;
}, o7 = function(a, l, u) {
  return a._gsap.scaleX = a._gsap.scaleY = u;
}, c7 = function(a, l, u, c, f) {
  var d = a._gsap;
  d.scaleX = d.scaleY = u, d.renderTransform(f, d);
}, s7 = function(a, l, u, c, f) {
  var d = a._gsap;
  d[l] = u, d.renderTransform(f, d);
}, ct = "transform", pn = ct + "Origin", f7 = function r(a, l) {
  var u = this, c = this.target, f = c.style, d = c._gsap;
  if (a in Ka && f) {
    if (this.tfm = this.tfm || {}, a !== "transform")
      a = Ca[a] || a, ~a.indexOf(",") ? a.split(",").forEach(function(m) {
        return u.tfm[m] = Za(c, m);
      }) : this.tfm[a] = d.x ? d[a] : Za(c, a), a === pn && (this.tfm.zOrigin = d.zOrigin);
    else
      return Ca.transform.split(",").forEach(function(m) {
        return r.call(u, m, l);
      });
    if (this.props.indexOf(ct) >= 0)
      return;
    d.svg && (this.svgo = c.getAttribute("data-svg-origin"), this.props.push(pn, l, "")), a = ct;
  }
  (f || l) && this.props.push(a, l, f[a]);
}, t5 = function(a) {
  a.translate && (a.removeProperty("translate"), a.removeProperty("scale"), a.removeProperty("rotate"));
}, d7 = function() {
  var a = this.props, l = this.target, u = l.style, c = l._gsap, f, d;
  for (f = 0; f < a.length; f += 3)
    a[f + 1] ? a[f + 1] === 2 ? l[a[f]](a[f + 2]) : l[a[f]] = a[f + 2] : a[f + 2] ? u[a[f]] = a[f + 2] : u.removeProperty(a[f].substr(0, 2) === "--" ? a[f] : a[f].replace(Nf, "-$1").toLowerCase());
  if (this.tfm) {
    for (d in this.tfm)
      c[d] = this.tfm[d];
    c.svg && (c.renderTransform(), l.setAttribute("data-svg-origin", this.svgo || "")), f = jf(), (!f || !f.isStart) && !u[ct] && (t5(u), c.zOrigin && u[pn] && (u[pn] += " " + c.zOrigin + "px", c.zOrigin = 0, c.renderTransform()), c.uncache = 1);
  }
}, n5 = function(a, l) {
  var u = {
    target: a,
    props: [],
    revert: d7,
    save: f7
  };
  return a._gsap || gn.core.getCache(a), l && a.style && a.nodeType && l.split(",").forEach(function(c) {
    return u.save(c);
  }), u;
}, a5, ff = function(a, l) {
  var u = wi.createElementNS ? wi.createElementNS((l || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), a) : wi.createElement(a);
  return u && u.style ? u : wi.createElement(a);
}, Mn = function r(a, l, u) {
  var c = getComputedStyle(a);
  return c[l] || c.getPropertyValue(l.replace(Nf, "-$1").toLowerCase()) || c.getPropertyValue(l) || !u && r(a, wr(l) || l, 1) || "";
}, zm = "O,Moz,ms,Ms,Webkit".split(","), wr = function(a, l, u) {
  var c = l || ul, f = c.style, d = 5;
  if (a in f && !u)
    return a;
  for (a = a.charAt(0).toUpperCase() + a.substr(1); d-- && !(zm[d] + a in f); )
    ;
  return d < 0 ? null : (d === 3 ? "ms" : d >= 0 ? zm[d] : "") + a;
}, df = function() {
  P9() && window.document && (Sm = window, wi = Sm.document, vr = wi.documentElement, ul = ff("div") || {
    style: {}
  }, ff("div"), ct = wr(ct), pn = ct + "Origin", ul.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", a5 = !!wr("perspective"), jf = gn.core.reverting, Df = 1);
}, Am = function(a) {
  var l = a.ownerSVGElement, u = ff("svg", l && l.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), c = a.cloneNode(!0), f;
  c.style.display = "block", u.appendChild(c), vr.appendChild(u);
  try {
    f = c.getBBox();
  } catch {
  }
  return u.removeChild(c), vr.removeChild(u), f;
}, Em = function(a, l) {
  for (var u = l.length; u--; )
    if (a.hasAttribute(l[u]))
      return a.getAttribute(l[u]);
}, i5 = function(a) {
  var l, u;
  try {
    l = a.getBBox();
  } catch {
    l = Am(a), u = 1;
  }
  return l && (l.width || l.height) || u || (l = Am(a)), l && !l.width && !l.x && !l.y ? {
    x: +Em(a, ["x", "cx", "x1"]) || 0,
    y: +Em(a, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : l;
}, l5 = function(a) {
  return !!(a.getCTM && (!a.parentNode || a.ownerSVGElement) && i5(a));
}, Ri = function(a, l) {
  if (l) {
    var u = a.style, c;
    l in Ka && l !== pn && (l = ct), u.removeProperty ? (c = l.substr(0, 2), (c === "ms" || l.substr(0, 6) === "webkit") && (l = "-" + l), u.removeProperty(c === "--" ? l : l.replace(Nf, "-$1").toLowerCase())) : u.removeAttribute(l);
  }
}, Ti = function(a, l, u, c, f, d) {
  var m = new hn(a._pt, l, u, 0, 1, d ? e5 : $h);
  return a._pt = m, m.b = c, m.e = f, a._props.push(u), m;
}, Rm = {
  deg: 1,
  rad: 1,
  turn: 1
}, m7 = {
  grid: 1,
  flex: 1
}, Mi = function r(a, l, u, c) {
  var f = parseFloat(u) || 0, d = (u + "").trim().substr((f + "").length) || "px", m = ul.style, p = $9.test(l), y = a.tagName.toLowerCase() === "svg", g = (y ? "client" : "offset") + (p ? "Width" : "Height"), v = 100, b = c === "px", C = c === "%", T, S, E, L;
  if (c === d || !f || Rm[c] || Rm[d])
    return f;
  if (d !== "px" && !b && (f = r(a, l, u, "px")), L = a.getCTM && l5(a), (C || d === "%") && (Ka[l] || ~l.indexOf("adius")))
    return T = L ? a.getBBox()[p ? "width" : "height"] : a[g], vt(C ? f / T * v : f / 100 * T);
  if (m[p ? "width" : "height"] = v + (b ? d : c), S = c !== "rem" && ~l.indexOf("adius") || c === "em" && a.appendChild && !y ? a : a.parentNode, L && (S = (a.ownerSVGElement || {}).parentNode), (!S || S === wi || !S.appendChild) && (S = wi.body), E = S._gsap, E && C && E.width && p && E.time === En.time && !E.uncache)
    return vt(f / E.width * v);
  if (C && (l === "height" || l === "width")) {
    var U = a.style[l];
    a.style[l] = v + c, T = a[g], U ? a.style[l] = U : Ri(a, l);
  } else
    (C || d === "%") && !m7[Mn(S, "display")] && (m.position = Mn(a, "position")), S === a && (m.position = "static"), S.appendChild(ul), T = ul[g], S.removeChild(ul), m.position = "absolute";
  return p && C && (E = ol(S), E.time = En.time, E.width = S[g]), vt(b ? T * f / v : T && f ? v / T * f : 0);
}, Za = function(a, l, u, c) {
  var f;
  return Df || df(), l in Ca && l !== "transform" && (l = Ca[l], ~l.indexOf(",") && (l = l.split(",")[0])), Ka[l] && l !== "transform" ? (f = qu(a, c), f = l !== "transformOrigin" ? f[l] : f.svg ? f.origin : Jc(Mn(a, pn)) + " " + f.zOrigin + "px") : (f = a.style[l], (!f || f === "auto" || c || ~(f + "").indexOf("calc(")) && (f = Kc[l] && Kc[l](a, l, u) || Mn(a, l) || wh(a, l) || (l === "opacity" ? 1 : 0))), u && !~(f + "").trim().indexOf(" ") ? Mi(a, l, f, u) + u : f;
}, h7 = function(a, l, u, c) {
  if (!u || u === "none") {
    var f = wr(l, a, 1), d = f && Mn(a, f, 1);
    d && d !== u ? (l = f, u = d) : l === "borderColor" && (u = Mn(a, "borderTopColor"));
  }
  var m = new hn(this._pt, a.style, l, 0, 1, Ih), p = 0, y = 0, g, v, b, C, T, S, E, L, U, F, V, B;
  if (m.b = u, m.e = c, u += "", c += "", c.substring(0, 6) === "var(--" && (c = Mn(a, c.substring(4, c.indexOf(")")))), c === "auto" && (S = a.style[l], a.style[l] = c, c = Mn(a, l) || c, S ? a.style[l] = S : Ri(a, l)), g = [u, c], Gh(g), u = g[0], c = g[1], b = u.match(pr) || [], B = c.match(pr) || [], B.length) {
    for (; v = pr.exec(c); )
      E = v[0], U = c.substring(p, v.index), T ? T = (T + 1) % 5 : (U.substr(-5) === "rgba(" || U.substr(-5) === "hsla(") && (T = 1), E !== (S = b[y++] || "") && (C = parseFloat(S) || 0, V = S.substr((C + "").length), E.charAt(1) === "=" && (E = yr(C, E) + V), L = parseFloat(E), F = E.substr((L + "").length), p = pr.lastIndex - F.length, F || (F = F || On.units[l] || V, p === c.length && (c += F, m.e += F)), V !== F && (C = Mi(a, l, S, F) || 0), m._pt = {
        _next: m._pt,
        p: U || y === 1 ? U : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: C,
        c: L - C,
        m: T && T < 4 || l === "zIndex" ? Math.round : 0
      });
    m.c = p < c.length ? c.substring(p, c.length) : "";
  } else
    m.r = l === "display" && c === "none" ? e5 : $h;
  return _h.test(c) && (m.e = 0), this._pt = m, m;
}, Mm = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, p7 = function(a) {
  var l = a.split(" "), u = l[0], c = l[1] || "50%";
  return (u === "top" || u === "bottom" || c === "left" || c === "right") && (a = u, u = c, c = a), l[0] = Mm[u] || u, l[1] = Mm[c] || c, l.join(" ");
}, g7 = function(a, l) {
  if (l.tween && l.tween._time === l.tween._dur) {
    var u = l.t, c = u.style, f = l.u, d = u._gsap, m, p, y;
    if (f === "all" || f === !0)
      c.cssText = "", p = 1;
    else
      for (f = f.split(","), y = f.length; --y > -1; )
        m = f[y], Ka[m] && (p = 1, m = m === "transformOrigin" ? pn : ct), Ri(u, m);
    p && (Ri(u, ct), d && (d.svg && u.removeAttribute("transform"), c.scale = c.rotate = c.translate = "none", qu(u, 1), d.uncache = 1, t5(c)));
  }
}, Kc = {
  clearProps: function(a, l, u, c, f) {
    if (f.data !== "isFromStart") {
      var d = a._pt = new hn(a._pt, l, u, 0, 0, g7);
      return d.u = c, d.pr = -10, d.tween = f, a._props.push(u), 1;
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
}, Qu = [1, 0, 0, 1, 0, 0], r5 = {}, u5 = function(a) {
  return a === "matrix(1, 0, 0, 1, 0, 0)" || a === "none" || !a;
}, Om = function(a) {
  var l = Mn(a, ct);
  return u5(l) ? Qu : l.substr(7).match(vh).map(vt);
}, kf = function(a, l) {
  var u = a._gsap || ol(a), c = a.style, f = Om(a), d, m, p, y;
  return u.svg && a.getAttribute("transform") ? (p = a.transform.baseVal.consolidate().matrix, f = [p.a, p.b, p.c, p.d, p.e, p.f], f.join(",") === "1,0,0,1,0,0" ? Qu : f) : (f === Qu && !a.offsetParent && a !== vr && !u.svg && (p = c.display, c.display = "block", d = a.parentNode, (!d || !a.offsetParent && !a.getBoundingClientRect().width) && (y = 1, m = a.nextElementSibling, vr.appendChild(a)), f = Om(a), p ? c.display = p : Ri(a, "display"), y && (m ? d.insertBefore(a, m) : d ? d.appendChild(a) : vr.removeChild(a))), l && f.length > 6 ? [f[0], f[1], f[4], f[5], f[12], f[13]] : f);
}, mf = function(a, l, u, c, f, d) {
  var m = a._gsap, p = f || kf(a, !0), y = m.xOrigin || 0, g = m.yOrigin || 0, v = m.xOffset || 0, b = m.yOffset || 0, C = p[0], T = p[1], S = p[2], E = p[3], L = p[4], U = p[5], F = l.split(" "), V = parseFloat(F[0]) || 0, B = parseFloat(F[1]) || 0, Q, k, j, q;
  u ? p !== Qu && (k = C * E - T * S) && (j = V * (E / k) + B * (-S / k) + (S * U - E * L) / k, q = V * (-T / k) + B * (C / k) - (C * U - T * L) / k, V = j, B = q) : (Q = i5(a), V = Q.x + (~F[0].indexOf("%") ? V / 100 * Q.width : V), B = Q.y + (~(F[1] || F[0]).indexOf("%") ? B / 100 * Q.height : B)), c || c !== !1 && m.smooth ? (L = V - y, U = B - g, m.xOffset = v + (L * C + U * S) - L, m.yOffset = b + (L * T + U * E) - U) : m.xOffset = m.yOffset = 0, m.xOrigin = V, m.yOrigin = B, m.smooth = !!c, m.origin = l, m.originIsAbsolute = !!u, a.style[pn] = "0px 0px", d && (Ti(d, m, "xOrigin", y, V), Ti(d, m, "yOrigin", g, B), Ti(d, m, "xOffset", v, m.xOffset), Ti(d, m, "yOffset", b, m.yOffset)), a.setAttribute("data-svg-origin", V + " " + B);
}, qu = function(a, l) {
  var u = a._gsap || new Zh(a);
  if ("x" in u && !l && !u.uncache)
    return u;
  var c = a.style, f = u.scaleX < 0, d = "px", m = "deg", p = getComputedStyle(a), y = Mn(a, pn) || "0", g, v, b, C, T, S, E, L, U, F, V, B, Q, k, j, q, K, ne, te, I, le, ae, Y, W, ie, ue, ve, We, Be, Ot, z, J;
  return g = v = b = S = E = L = U = F = V = 0, C = T = 1, u.svg = !!(a.getCTM && l5(a)), p.translate && ((p.translate !== "none" || p.scale !== "none" || p.rotate !== "none") && (c[ct] = (p.translate !== "none" ? "translate3d(" + (p.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (p.rotate !== "none" ? "rotate(" + p.rotate + ") " : "") + (p.scale !== "none" ? "scale(" + p.scale.split(" ").join(",") + ") " : "") + (p[ct] !== "none" ? p[ct] : "")), c.scale = c.rotate = c.translate = "none"), k = kf(a, u.svg), u.svg && (u.uncache ? (ie = a.getBBox(), y = u.xOrigin - ie.x + "px " + (u.yOrigin - ie.y) + "px", W = "") : W = !l && a.getAttribute("data-svg-origin"), mf(a, W || y, !!W || u.originIsAbsolute, u.smooth !== !1, k)), B = u.xOrigin || 0, Q = u.yOrigin || 0, k !== Qu && (ne = k[0], te = k[1], I = k[2], le = k[3], g = ae = k[4], v = Y = k[5], k.length === 6 ? (C = Math.sqrt(ne * ne + te * te), T = Math.sqrt(le * le + I * I), S = ne || te ? sr(te, ne) * rl : 0, U = I || le ? sr(I, le) * rl + S : 0, U && (T *= Math.abs(Math.cos(U * _r))), u.svg && (g -= B - (B * ne + Q * I), v -= Q - (B * te + Q * le))) : (J = k[6], Ot = k[7], ve = k[8], We = k[9], Be = k[10], z = k[11], g = k[12], v = k[13], b = k[14], j = sr(J, Be), E = j * rl, j && (q = Math.cos(-j), K = Math.sin(-j), W = ae * q + ve * K, ie = Y * q + We * K, ue = J * q + Be * K, ve = ae * -K + ve * q, We = Y * -K + We * q, Be = J * -K + Be * q, z = Ot * -K + z * q, ae = W, Y = ie, J = ue), j = sr(-I, Be), L = j * rl, j && (q = Math.cos(-j), K = Math.sin(-j), W = ne * q - ve * K, ie = te * q - We * K, ue = I * q - Be * K, z = le * K + z * q, ne = W, te = ie, I = ue), j = sr(te, ne), S = j * rl, j && (q = Math.cos(j), K = Math.sin(j), W = ne * q + te * K, ie = ae * q + Y * K, te = te * q - ne * K, Y = Y * q - ae * K, ne = W, ae = ie), E && Math.abs(E) + Math.abs(S) > 359.9 && (E = S = 0, L = 180 - L), C = vt(Math.sqrt(ne * ne + te * te + I * I)), T = vt(Math.sqrt(Y * Y + J * J)), j = sr(ae, Y), U = Math.abs(j) > 2e-4 ? j * rl : 0, V = z ? 1 / (z < 0 ? -z : z) : 0), u.svg && (W = a.getAttribute("transform"), u.forceCSS = a.setAttribute("transform", "") || !u5(Mn(a, ct)), W && a.setAttribute("transform", W))), Math.abs(U) > 90 && Math.abs(U) < 270 && (f ? (C *= -1, U += S <= 0 ? 180 : -180, S += S <= 0 ? 180 : -180) : (T *= -1, U += U <= 0 ? 180 : -180)), l = l || u.uncache, u.x = g - ((u.xPercent = g && (!l && u.xPercent || (Math.round(a.offsetWidth / 2) === Math.round(-g) ? -50 : 0))) ? a.offsetWidth * u.xPercent / 100 : 0) + d, u.y = v - ((u.yPercent = v && (!l && u.yPercent || (Math.round(a.offsetHeight / 2) === Math.round(-v) ? -50 : 0))) ? a.offsetHeight * u.yPercent / 100 : 0) + d, u.z = b + d, u.scaleX = vt(C), u.scaleY = vt(T), u.rotation = vt(S) + m, u.rotationX = vt(E) + m, u.rotationY = vt(L) + m, u.skewX = U + m, u.skewY = F + m, u.transformPerspective = V + d, (u.zOrigin = parseFloat(y.split(" ")[2]) || !l && u.zOrigin || 0) && (c[pn] = Jc(y)), u.xOffset = u.yOffset = 0, u.force3D = On.force3D, u.renderTransform = u.svg ? v7 : a5 ? o5 : y7, u.uncache = 0, u;
}, Jc = function(a) {
  return (a = a.split(" "))[0] + " " + a[1];
}, Z1 = function(a, l, u) {
  var c = Xt(l);
  return vt(parseFloat(l) + parseFloat(Mi(a, "x", u + "px", c))) + c;
}, y7 = function(a, l) {
  l.z = "0px", l.rotationY = l.rotationX = "0deg", l.force3D = 0, o5(a, l);
}, nl = "0deg", Su = "0px", al = ") ", o5 = function(a, l) {
  var u = l || this, c = u.xPercent, f = u.yPercent, d = u.x, m = u.y, p = u.z, y = u.rotation, g = u.rotationY, v = u.rotationX, b = u.skewX, C = u.skewY, T = u.scaleX, S = u.scaleY, E = u.transformPerspective, L = u.force3D, U = u.target, F = u.zOrigin, V = "", B = L === "auto" && a && a !== 1 || L === !0;
  if (F && (v !== nl || g !== nl)) {
    var Q = parseFloat(g) * _r, k = Math.sin(Q), j = Math.cos(Q), q;
    Q = parseFloat(v) * _r, q = Math.cos(Q), d = Z1(U, d, k * q * -F), m = Z1(U, m, -Math.sin(Q) * -F), p = Z1(U, p, j * q * -F + F);
  }
  E !== Su && (V += "perspective(" + E + al), (c || f) && (V += "translate(" + c + "%, " + f + "%) "), (B || d !== Su || m !== Su || p !== Su) && (V += p !== Su || B ? "translate3d(" + d + ", " + m + ", " + p + ") " : "translate(" + d + ", " + m + al), y !== nl && (V += "rotate(" + y + al), g !== nl && (V += "rotateY(" + g + al), v !== nl && (V += "rotateX(" + v + al), (b !== nl || C !== nl) && (V += "skew(" + b + ", " + C + al), (T !== 1 || S !== 1) && (V += "scale(" + T + ", " + S + al), U.style[ct] = V || "translate(0, 0)";
}, v7 = function(a, l) {
  var u = l || this, c = u.xPercent, f = u.yPercent, d = u.x, m = u.y, p = u.rotation, y = u.skewX, g = u.skewY, v = u.scaleX, b = u.scaleY, C = u.target, T = u.xOrigin, S = u.yOrigin, E = u.xOffset, L = u.yOffset, U = u.forceCSS, F = parseFloat(d), V = parseFloat(m), B, Q, k, j, q;
  p = parseFloat(p), y = parseFloat(y), g = parseFloat(g), g && (g = parseFloat(g), y += g, p += g), p || y ? (p *= _r, y *= _r, B = Math.cos(p) * v, Q = Math.sin(p) * v, k = Math.sin(p - y) * -b, j = Math.cos(p - y) * b, y && (g *= _r, q = Math.tan(y - g), q = Math.sqrt(1 + q * q), k *= q, j *= q, g && (q = Math.tan(g), q = Math.sqrt(1 + q * q), B *= q, Q *= q)), B = vt(B), Q = vt(Q), k = vt(k), j = vt(j)) : (B = v, j = b, Q = k = 0), (F && !~(d + "").indexOf("px") || V && !~(m + "").indexOf("px")) && (F = Mi(C, "x", d, "px"), V = Mi(C, "y", m, "px")), (T || S || E || L) && (F = vt(F + T - (T * B + S * k) + E), V = vt(V + S - (T * Q + S * j) + L)), (c || f) && (q = C.getBBox(), F = vt(F + c / 100 * q.width), V = vt(V + f / 100 * q.height)), q = "matrix(" + B + "," + Q + "," + k + "," + j + "," + F + "," + V + ")", C.setAttribute("transform", q), U && (C.style[ct] = q);
}, _7 = function(a, l, u, c, f) {
  var d = 360, m = Rt(f), p = parseFloat(f) * (m && ~f.indexOf("rad") ? rl : 1), y = p - c, g = c + y + "deg", v, b;
  return m && (v = f.split("_")[1], v === "short" && (y %= d, y !== y % (d / 2) && (y += y < 0 ? d : -d)), v === "cw" && y < 0 ? y = (y + d * Tm) % d - ~~(y / d) * d : v === "ccw" && y > 0 && (y = (y - d * Tm) % d - ~~(y / d) * d)), a._pt = b = new hn(a._pt, l, u, c, y, t7), b.e = g, b.u = "deg", a._props.push(u), b;
}, Lm = function(a, l) {
  for (var u in l)
    a[u] = l[u];
  return a;
}, b7 = function(a, l, u) {
  var c = Lm({}, u._gsap), f = "perspective,force3D,transformOrigin,svgOrigin", d = u.style, m, p, y, g, v, b, C, T;
  c.svg ? (y = u.getAttribute("transform"), u.setAttribute("transform", ""), d[ct] = l, m = qu(u, 1), Ri(u, ct), u.setAttribute("transform", y)) : (y = getComputedStyle(u)[ct], d[ct] = l, m = qu(u, 1), d[ct] = y);
  for (p in Ka)
    y = c[p], g = m[p], y !== g && f.indexOf(p) < 0 && (C = Xt(y), T = Xt(g), v = C !== T ? Mi(u, p, y, T) : parseFloat(y), b = parseFloat(g), a._pt = new hn(a._pt, m, p, v, b - v, sf), a._pt.u = T || 0, a._props.push(p));
  Lm(m, c);
};
mn("padding,margin,Width,Radius", function(r, a) {
  var l = "Top", u = "Right", c = "Bottom", f = "Left", d = (a < 3 ? [l, u, c, f] : [l + f, l + u, c + u, c + f]).map(function(m) {
    return a < 2 ? r + m : "border" + m + r;
  });
  Kc[a > 1 ? "border" + r : r] = function(m, p, y, g, v) {
    var b, C;
    if (arguments.length < 4)
      return b = d.map(function(T) {
        return Za(m, T, y);
      }), C = b.join(" "), C.split(b[0]).length === 5 ? b[0] : C;
    b = (g + "").split(" "), C = {}, d.forEach(function(T, S) {
      return C[T] = b[S] = b[S] || b[(S - 1) / 2 | 0];
    }), m.init(p, C, v);
  };
});
var c5 = {
  name: "css",
  register: df,
  targetTest: function(a) {
    return a.style && a.nodeType;
  },
  init: function(a, l, u, c, f) {
    var d = this._props, m = a.style, p = u.vars.startAt, y, g, v, b, C, T, S, E, L, U, F, V, B, Q, k, j, q;
    Df || df(), this.styles = this.styles || n5(a), j = this.styles.props, this.tween = u;
    for (S in l)
      if (S !== "autoRound" && (g = l[S], !(An[S] && Qh(S, l, u, c, a, f)))) {
        if (C = typeof g, T = Kc[S], C === "function" && (g = g.call(u, c, a, f), C = typeof g), C === "string" && ~g.indexOf("random(") && (g = Yu(g)), T)
          T(this, a, S, g, u) && (k = 1);
        else if (S.substr(0, 2) === "--")
          y = (getComputedStyle(a).getPropertyValue(S) + "").trim(), g += "", Ai.lastIndex = 0, Ai.test(y) || (E = Xt(y), L = Xt(g), L ? E !== L && (y = Mi(a, S, y, L) + L) : E && (g += E)), this.add(m, "setProperty", y, g, c, f, 0, 0, S), d.push(S), j.push(S, 0, m[S]);
        else if (C !== "undefined") {
          if (p && S in p ? (y = typeof p[S] == "function" ? p[S].call(u, c, a, f) : p[S], Rt(y) && ~y.indexOf("random(") && (y = Yu(y)), Xt(y + "") || y === "auto" || (y += On.units[S] || Xt(Za(a, S)) || ""), (y + "").charAt(1) === "=" && (y = Za(a, S))) : y = Za(a, S), b = parseFloat(y), U = C === "string" && g.charAt(1) === "=" && g.substr(0, 2), U && (g = g.substr(2)), v = parseFloat(g), S in Ca && (S === "autoAlpha" && (b === 1 && Za(a, "visibility") === "hidden" && v && (b = 0), j.push("visibility", 0, m.visibility), Ti(this, m, "visibility", b ? "inherit" : "hidden", v ? "inherit" : "hidden", !v)), S !== "scale" && S !== "transform" && (S = Ca[S], ~S.indexOf(",") && (S = S.split(",")[0]))), F = S in Ka, F) {
            if (this.styles.save(S), q = g, C === "string" && g.substring(0, 6) === "var(--") {
              if (g = Mn(a, g.substring(4, g.indexOf(")"))), g.substring(0, 5) === "calc(") {
                var K = a.style.perspective;
                a.style.perspective = g, g = Mn(a, "perspective"), K ? a.style.perspective = K : Ri(a, "perspective");
              }
              v = parseFloat(g);
            }
            if (V || (B = a._gsap, B.renderTransform && !l.parseTransform || qu(a, l.parseTransform), Q = l.smoothOrigin !== !1 && B.smooth, V = this._pt = new hn(this._pt, m, ct, 0, 1, B.renderTransform, B, 0, -1), V.dep = 1), S === "scale")
              this._pt = new hn(this._pt, B, "scaleY", B.scaleY, (U ? yr(B.scaleY, U + v) : v) - B.scaleY || 0, sf), this._pt.u = 0, d.push("scaleY", S), S += "X";
            else if (S === "transformOrigin") {
              j.push(pn, 0, m[pn]), g = p7(g), B.svg ? mf(a, g, 0, Q, 0, this) : (L = parseFloat(g.split(" ")[2]) || 0, L !== B.zOrigin && Ti(this, B, "zOrigin", B.zOrigin, L), Ti(this, m, S, Jc(y), Jc(g)));
              continue;
            } else if (S === "svgOrigin") {
              mf(a, g, 1, Q, 0, this);
              continue;
            } else if (S in r5) {
              _7(this, B, S, b, U ? yr(b, U + g) : g);
              continue;
            } else if (S === "smoothOrigin") {
              Ti(this, B, "smooth", B.smooth, g);
              continue;
            } else if (S === "force3D") {
              B[S] = g;
              continue;
            } else if (S === "transform") {
              b7(this, g, a);
              continue;
            }
          } else S in m || (S = wr(S) || S);
          if (F || (v || v === 0) && (b || b === 0) && !e7.test(g) && S in m)
            E = (y + "").substr((b + "").length), v || (v = 0), L = Xt(g) || (S in On.units ? On.units[S] : E), E !== L && (b = Mi(a, S, y, L)), this._pt = new hn(this._pt, F ? B : m, S, b, (U ? yr(b, U + v) : v) - b, !F && (L === "px" || S === "zIndex") && l.autoRound !== !1 ? i7 : sf), this._pt.u = L || 0, F && q !== g ? (this._pt.b = y, this._pt.e = q, this._pt.r = a7) : E !== L && L !== "%" && (this._pt.b = y, this._pt.r = n7);
          else if (S in m)
            h7.call(this, a, S, y, U ? U + g : g);
          else if (S in a)
            this.add(a, S, y || a[S], U ? U + g : g, c, f);
          else if (S !== "parseTransform") {
            wf(S, g);
            continue;
          }
          F || (S in m ? j.push(S, 0, m[S]) : typeof a[S] == "function" ? j.push(S, 2, a[S]()) : j.push(S, 1, y || a[S])), d.push(S);
        }
      }
    k && Wh(this);
  },
  render: function(a, l) {
    if (l.tween._time || !jf())
      for (var u = l._pt; u; )
        u.r(a, u.d), u = u._next;
    else
      l.styles.revert();
  },
  get: Za,
  aliases: Ca,
  getSetter: function(a, l, u) {
    var c = Ca[l];
    return c && c.indexOf(",") < 0 && (l = c), l in Ka && l !== pn && (a._gsap.x || Za(a, "x")) ? u && wm === u ? l === "scale" ? o7 : u7 : (wm = u || {}) && (l === "scale" ? c7 : s7) : a.style && !xf(a.style[l]) ? l7 : ~l.indexOf("-") ? r7 : Lf(a, l);
  },
  core: {
    _removeProperty: Ri,
    _getMatrix: kf
  }
};
gn.utils.checkPrefix = wr;
gn.core.getStyleSaver = n5;
(function(r, a, l, u) {
  var c = mn(r + "," + a + "," + l, function(f) {
    Ka[f] = 1;
  });
  mn(a, function(f) {
    On.units[f] = "deg", r5[f] = 1;
  }), Ca[c[13]] = r + "," + a, mn(u, function(f) {
    var d = f.split(":");
    Ca[d[1]] = c[d[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
mn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(r) {
  On.units[r] = "px";
});
gn.registerPlugin(c5);
var Fe = gn.registerPlugin(c5) || gn;
Fe.core.Tween;
var s5 = "5.3.0";
function x7(r, a) {
  for (let l = 0, u = r.length; l < u; ++l)
    if (r[l] === a)
      return !0;
  return !1;
}
function C7(r, a) {
  return !x7(r, a);
}
function Hf(r) {
  return parseInt(r);
}
function ia(r) {
  return parseFloat(r);
}
function Qa(r, a) {
  return typeof r == "number" && isNaN(r) ? a : r;
}
function Mt(r) {
  return r.reduce((a, l) => a + (l ? 1 : 0), 0);
}
function f5(r, a = 1) {
  if (Math.abs(a) >= 1)
    return Math.round(r / a) * a;
  {
    const l = 1 / a;
    return Math.round(r * l) / l;
  }
}
function S7(r) {
  var a, l;
  const u = `Unexpected syntax '${r}'`, c = /^\s*([a-z-]*)(.*)$/i.exec(r), f = c[1] || void 0, d = {}, m = /([.:#][\w-]+|\[.+?\])/gi, p = (y, g) => {
    d[y] = d[y] || [], d[y].push(g);
  };
  for (; ; ) {
    const y = m.exec(c[2]);
    if (!y)
      break;
    const g = y[0];
    switch (g[0]) {
      case ".":
        p("class", g.slice(1));
        break;
      case "#":
        p("id", g.slice(1));
        break;
      case "[": {
        const v = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(g);
        if (v)
          p(v[1], (l = (a = v[4]) !== null && a !== void 0 ? a : v[5]) !== null && l !== void 0 ? l : "");
        else
          throw new Error(u);
        break;
      }
      default:
        throw new Error(u);
    }
  }
  return [f, d];
}
function w7(r) {
  const a = new Uint8Array(r.length);
  for (let l = 0; l < r.length; l++) {
    const u = r.charCodeAt(l);
    if (u > 127)
      return new TextEncoder().encode(r);
    a[l] = u;
  }
  return a;
}
function T7(r) {
  var a;
  return {
    name: r.name,
    message: r.message,
    stack: (a = r.stack) === null || a === void 0 ? void 0 : a.split(`
`),
    // The fields are not enumerable, so TS is wrong saying that they will be overridden
    ...r
  };
}
function z7(r) {
  return /^function\s.*?\{\s*\[native code]\s*}$/.test(String(r));
}
function d5() {
  const r = window, a = navigator;
  return Mt([
    "MSCSSMatrix" in r,
    "msSetImmediate" in r,
    "msIndexedDB" in r,
    "msMaxTouchPoints" in a,
    "msPointerEnabled" in a
  ]) >= 4;
}
function A7() {
  const r = window, a = navigator;
  return Mt(["msWriteProfilerMark" in r, "MSStream" in r, "msLaunchUri" in a, "msSaveBlob" in a]) >= 3 && !d5();
}
function Tr() {
  const r = window, a = navigator;
  return Mt([
    "webkitPersistentStorage" in a,
    "webkitTemporaryStorage" in a,
    (a.vendor || "").indexOf("Google") === 0,
    "webkitResolveLocalFileSystemURL" in r,
    "BatteryManager" in r,
    "webkitMediaStream" in r,
    "webkitSpeechGrammar" in r
  ]) >= 5;
}
function la() {
  const r = window, a = navigator;
  return Mt([
    "ApplePayError" in r,
    "CSSPrimitiveValue" in r,
    "Counter" in r,
    a.vendor.indexOf("Apple") === 0,
    "RGBColor" in r,
    "WebKitMediaKeys" in r
  ]) >= 4;
}
function Uf() {
  const r = window, { HTMLElement: a, Document: l } = r;
  return Mt([
    "safari" in r,
    !("ongestureend" in r),
    !("TouchEvent" in r),
    !("orientation" in r),
    a && !("autocapitalize" in a.prototype),
    l && "pointerLockElement" in l.prototype
  ]) >= 4;
}
function Iu() {
  const r = window;
  return (
    // Filters-out Chrome, Yandex, DuckDuckGo (macOS and iOS), Edge
    z7(r.print) && // Doesn't work in Safari < 15.4
    String(r.browser) === "[object WebPageNamespace]"
  );
}
function Wu() {
  var r, a;
  const l = window;
  return Mt([
    "buildID" in navigator,
    "MozAppearance" in ((a = (r = document.documentElement) === null || r === void 0 ? void 0 : r.style) !== null && a !== void 0 ? a : {}),
    "onmozfullscreenchange" in l,
    "mozInnerScreenX" in l,
    "CSSMozDocumentRule" in l,
    "CanvasCaptureMediaStream" in l
  ]) >= 4;
}
function E7() {
  const r = window, a = navigator, { CSS: l } = r;
  return Mt([
    // User Activation API - added in Firefox 120
    "userActivation" in a,
    // CSS light-dark() function - added in Firefox 120
    l.supports("color", "light-dark(#000, #fff)"),
    // CSS lh unit - added in Firefox 120
    l.supports("height", "1lh"),
    // Global Privacy Control - added in Firefox 120 (desktop) / Firefox 122 (mobile)
    "globalPrivacyControl" in a
  ]) >= 3;
}
function m5() {
  const { CSS: r } = window;
  return Mt([
    // CSS ::details-content pseudo-element - added in Firefox 143
    r.supports("selector(::details-content)"),
    // CSS ::before::marker nested pseudo-element - added in Firefox 143
    r.supports("selector(::before::marker)"),
    // CSS ::after::marker nested pseudo-element - added in Firefox 143
    r.supports("selector(::after::marker)"),
    // CompositionEvent.locale property - removed in Firefox 143 (Bug 1700969)
    !("locale" in CompositionEvent.prototype)
  ]) >= 3;
}
function R7() {
  const r = window;
  return Mt([
    !("MediaSettingsRange" in r),
    "RTCEncodedAudioFrame" in r,
    `${r.Intl}` == "[object Intl]",
    `${r.Reflect}` == "[object Reflect]"
  ]) >= 3;
}
function M7() {
  const r = window, { URLPattern: a } = r;
  return Mt([
    "union" in Set.prototype,
    "Iterator" in r,
    a && "hasRegExpGroups" in a.prototype,
    "RGB8" in WebGLRenderingContext.prototype
  ]) >= 3;
}
function O7() {
  const r = window, a = document, { CSS: l, Promise: u, AudioContext: c } = r;
  return Mt([
    u && "try" in u,
    "caretPositionFromPoint" in a,
    c && "onerror" in c.prototype,
    l.supports("ruby-align", "space-around")
  ]) >= 3;
}
function L7() {
  const r = window;
  return Mt([
    "DOMRectList" in r,
    "RTCPeerConnectionIceEvent" in r,
    "SVGGeometryElement" in r,
    "ontransitioncancel" in r
  ]) >= 3;
}
function Pu() {
  const r = window, a = navigator, { CSS: l, HTMLButtonElement: u } = r;
  return Mt([
    !("getStorageUpdates" in a),
    u && "popover" in u.prototype,
    "CSSCounterStyleRule" in r,
    l.supports("font-size-adjust: ex-height 0.5"),
    l.supports("text-transform: full-width")
  ]) >= 4;
}
function B7() {
  if (navigator.platform === "iPad")
    return !0;
  const r = screen, a = r.width / r.height;
  return Mt([
    // Since iOS 13. Doesn't work in Chrome on iPadOS <15, but works in desktop mode.
    "MediaSource" in window,
    // Since iOS 12. Doesn't work in Chrome on iPadOS.
    !!Element.prototype.webkitRequestFullscreen,
    // iPhone 4S that runs iOS 9 matches this, but it is not supported
    // Doesn't work in incognito mode of Safari ≥17 with split screen because of tracking prevention
    a > 0.65 && a < 1.53
  ]) >= 2;
}
function D7() {
  const r = document;
  return r.fullscreenElement || r.msFullscreenElement || r.mozFullScreenElement || r.webkitFullscreenElement || null;
}
function j7() {
  const r = document;
  return (r.exitFullscreen || r.msExitFullscreen || r.mozCancelFullScreen || r.webkitExitFullscreen).call(r);
}
function ns() {
  var r, a;
  const l = Tr(), u = Wu(), c = window, f = navigator;
  return l ? Mt([
    k7(),
    "HTMLInputElement" in c && "capture" in HTMLInputElement.prototype,
    // `typechange` is deprecated, but it's still present on Android (tested on Chrome Mobile 117)
    // Removal proposal https://bugs.chromium.org/p/chromium/issues/detail?id=699892
    // Note: this expression returns true on ChromeOS, so additional detectors are required to avoid false-positives
    "NetworkInformation" in c && "ontypechange" in ((a = (r = c.NetworkInformation) === null || r === void 0 ? void 0 : r.prototype) !== null && a !== void 0 ? a : {}),
    !("sinkId" in new Audio())
  ]) >= 2 : u ? Mt(["onorientationchange" in c, "orientation" in c, /android/i.test(f.appVersion)]) >= 2 : !1;
}
function N7() {
  const r = navigator, a = window, l = Audio.prototype, { visualViewport: u } = a;
  return Mt([
    "srLatency" in l,
    "srChannelCount" in l,
    "devicePosture" in r,
    u && "segments" in u,
    "getTextInformation" in Image.prototype
    // Not available in Samsung Internet 21
  ]) >= 3;
}
function k7() {
  var r, a;
  try {
    return !!(!((a = (r = window.Intl) === null || r === void 0 ? void 0 : r.supportedValuesOf) === null || a === void 0) && a.call(r, "collation").includes("dict"));
  } catch {
    return !1;
  }
}
const H7 = "$ if upgrade to Pro: https://fingerprint.com/github/?utm_source=oss&utm_medium=referral&utm_campaign=confidence_score";
function U7(r) {
  const a = F7(r), l = V7(a);
  return { score: a, comment: H7.replace(/\$/g, `${l}`) };
}
function F7(r) {
  if (ns())
    return 0.4;
  if (la())
    return Uf() && !(Pu() && Iu()) ? 0.5 : 0.3;
  const a = "value" in r.platform ? r.platform.value : "";
  return /^Win/.test(a) ? 0.6 : /^Mac/.test(a) ? 0.5 : 0.7;
}
function V7(r) {
  return f5(0.99 + 0.01 * r, 1e-4);
}
function Ic(r, a) {
  return new Promise((l) => setTimeout(l, r, a));
}
function Y7() {
  return new Promise((r) => {
    const a = new MessageChannel();
    a.port1.onmessage = () => r(), a.port2.postMessage(null);
  });
}
function G7(r, a = 1 / 0) {
  const { requestIdleCallback: l } = window;
  return l ? new Promise((u) => l.call(window, () => u(), { timeout: a })) : Ic(Math.min(r, a));
}
function h5(r) {
  return !!r && typeof r.then == "function";
}
function Bm(r, a) {
  try {
    const l = r();
    h5(l) ? l.then((u) => a(!0, u), (u) => a(!1, u)) : a(!0, l);
  } catch (l) {
    a(!1, l);
  }
}
async function Dm(r, a, l = 16) {
  const u = Array(r.length);
  let c = Date.now();
  for (let f = 0; f < r.length; ++f) {
    u[f] = a(r[f], f);
    const d = Date.now();
    d >= c + l && (c = d, await Y7());
  }
  return u;
}
function Ku(r) {
  return r.then(void 0, () => {
  }), r;
}
function X7(r) {
  return typeof r != "function";
}
function Z7(r, a) {
  const l = Ku(new Promise((u) => {
    const c = Date.now();
    Bm(r.bind(null, a), (...f) => {
      const d = Date.now() - c;
      if (!f[0])
        return u(() => ({ error: f[1], duration: d }));
      const m = f[1];
      if (X7(m))
        return u(() => ({ value: m, duration: d }));
      u(() => new Promise((p) => {
        const y = Date.now();
        Bm(m, (...g) => {
          const v = d + Date.now() - y;
          if (!g[0])
            return p({ error: g[1], duration: v });
          p({ value: g[1], duration: v });
        });
      }));
    });
  }));
  return function() {
    return l.then((c) => c());
  };
}
function Q7(r, a, l, u) {
  const c = Object.keys(r).filter((d) => C7(l, d)), f = Ku(Dm(c, (d) => Z7(r[d], a), u));
  return async function() {
    const m = await f, p = await Dm(m, (v) => Ku(v()), u), y = await Promise.all(p), g = {};
    for (let v = 0; v < c.length; ++v)
      g[c[v]] = y[v];
    return g;
  };
}
async function p5(r, a, l = 50) {
  var u, c, f;
  const d = document;
  for (; !d.body; )
    await Ic(l);
  const m = d.createElement("iframe");
  try {
    for (await new Promise((p, y) => {
      let g = !1;
      const v = () => {
        g = !0, p();
      }, b = (S) => {
        g = !0, y(S);
      };
      m.onload = v, m.onerror = b;
      const { style: C } = m;
      C.setProperty("display", "block", "important"), C.position = "absolute", C.top = "0", C.left = "0", C.visibility = "hidden", a && "srcdoc" in m ? m.srcdoc = a : m.src = "about:blank", d.body.appendChild(m);
      const T = () => {
        var S, E;
        g || (((E = (S = m.contentWindow) === null || S === void 0 ? void 0 : S.document) === null || E === void 0 ? void 0 : E.readyState) === "complete" ? v() : setTimeout(T, 10));
      };
      T();
    }); !(!((c = (u = m.contentWindow) === null || u === void 0 ? void 0 : u.document) === null || c === void 0) && c.body); )
      await Ic(l);
    return await r(m, m.contentWindow);
  } finally {
    (f = m.parentNode) === null || f === void 0 || f.removeChild(m);
  }
}
function q7(r) {
  const [a, l] = S7(r), u = document.createElement(a ?? "div");
  for (const c of Object.keys(l)) {
    const f = l[c].join(" ");
    c === "style" ? K7(u.style, f) : u.setAttribute(c, f);
  }
  return u;
}
function K7(r, a) {
  for (const l of a.split(";")) {
    const u = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(l);
    if (u) {
      const [, c, f, , d] = u;
      r.setProperty(c, f, d || "");
    }
  }
}
function J7() {
  let r = window;
  for (; ; ) {
    const a = r.parent;
    if (!a || a === r)
      return !1;
    try {
      if (a.location.origin !== r.location.origin)
        return !0;
    } catch (l) {
      if (l instanceof Error && l.name === "SecurityError")
        return !0;
      throw l;
    }
    r = a;
  }
}
function I7() {
  const { ApplePaySession: r } = window;
  if (typeof (r == null ? void 0 : r.canMakePayments) != "function")
    return -1;
  if (W7())
    return -3;
  try {
    return r.canMakePayments() ? 1 : 0;
  } catch (a) {
    return P7(a);
  }
}
const W7 = J7;
function P7(r) {
  if (r instanceof Error && r.name === "InvalidAccessError" && /\bfrom\b.*\binsecure\b/i.test(r.message))
    return -2;
  throw r;
}
function $7() {
  const r = new Float32Array(1), a = new Uint8Array(r.buffer);
  return r[0] = 1 / 0, r[0] = r[0] - r[0], a[3];
}
function eg() {
  return ag() ? -4 : tg();
}
function tg() {
  const r = window, a = r.OfflineAudioContext || r.webkitOfflineAudioContext;
  if (!a)
    return -2;
  if (ng())
    return -1;
  const l = 4500, u = 5e3, c = new a(1, u, 44100), f = c.createOscillator();
  f.type = "triangle", f.frequency.value = 1e4;
  const d = c.createDynamicsCompressor();
  d.threshold.value = -50, d.knee.value = 40, d.ratio.value = 12, d.attack.value = 0, d.release.value = 0.25, f.connect(d), d.connect(c.destination), f.start(0);
  const [m, p] = ig(c), y = Ku(m.then((g) => lg(g.getChannelData(0).subarray(l)), (g) => {
    if (g.name === "timeout" || g.name === "suspended")
      return -3;
    throw g;
  }));
  return () => (p(), y);
}
function ng() {
  return la() && !Uf() && !L7();
}
function ag() {
  return (
    // Safari ≥17
    la() && Pu() && Iu() || // Samsung Internet ≥26
    Tr() && N7() && M7()
  );
}
function ig(r) {
  let f = () => {
  };
  return [new Promise((m, p) => {
    let y = !1, g = 0, v = 0;
    r.oncomplete = (T) => m(T.renderedBuffer);
    const b = () => {
      setTimeout(() => p(jm(
        "timeout"
        /* InnerErrorName.Timeout */
      )), Math.min(500, v + 5e3 - Date.now()));
    }, C = () => {
      try {
        const T = r.startRendering();
        switch (h5(T) && Ku(T), r.state) {
          case "running":
            v = Date.now(), y && b();
            break;
          // Sometimes the audio context doesn't start after calling `startRendering` (in addition to the cases where
          // audio context doesn't start at all). A known case is starting an audio context when the browser tab is in
          // background on iPhone. Retries usually help in this case.
          case "suspended":
            document.hidden || g++, y && g >= 3 ? p(jm(
              "suspended"
              /* InnerErrorName.Suspended */
            )) : setTimeout(C, 500);
            break;
        }
      } catch (T) {
        p(T);
      }
    };
    C(), f = () => {
      y || (y = !0, v > 0 && b());
    };
  }), f];
}
function lg(r) {
  let a = 0;
  for (let l = 0; l < r.length; ++l)
    a += Math.abs(r[l]);
  return a;
}
function jm(r) {
  const a = new Error(r);
  return a.name = r, a;
}
function rg() {
  if (!(ns() || la()))
    return -2;
  if (!window.AudioContext)
    return -1;
  const a = new AudioContext().baseLatency;
  return a == null ? -1 : isFinite(a) ? a : -3;
}
function ug() {
  return og(pg());
}
function og(r) {
  let a = !1, l, u;
  const [c, f] = cg();
  return sg(c, f) ? (a = fg(f), r ? l = u = "skipped" : [l, u] = dg(c, f)) : l = u = "unsupported", { winding: a, geometry: l, text: u };
}
function cg() {
  const r = document.createElement("canvas");
  return r.width = 1, r.height = 1, [r, r.getContext("2d")];
}
function sg(r, a) {
  return !!(a && r.toDataURL);
}
function fg(r) {
  return r.rect(0, 0, 10, 10), r.rect(2, 2, 6, 6), !r.isPointInPath(5, 5, "evenodd");
}
function dg(r, a) {
  mg(r, a);
  const l = Q1(r), u = Q1(r);
  return l !== u ? [
    "unstable",
    "unstable"
    /* ImageStatus.Unstable */
  ] : (hg(r, a), [Q1(r), l]);
}
function mg(r, a) {
  r.width = 240, r.height = 60, a.textBaseline = "alphabetic", a.fillStyle = "#f60", a.fillRect(100, 1, 62, 20), a.fillStyle = "#069", a.font = '11pt "Times New Roman"';
  const l = "Cwm fjordbank gly 😃";
  a.fillText(l, 2, 15), a.fillStyle = "rgba(102, 204, 0, 0.2)", a.font = "18pt Arial", a.fillText(l, 4, 45);
}
function hg(r, a) {
  r.width = 122, r.height = 110, a.globalCompositeOperation = "multiply";
  for (const [l, u, c] of [
    ["#f2f", 40, 40],
    ["#2ff", 80, 40],
    ["#ff2", 60, 80]
  ])
    a.fillStyle = l, a.beginPath(), a.arc(u, c, 40, 0, Math.PI * 2, !0), a.closePath(), a.fill();
  a.fillStyle = "#f9c", a.arc(60, 60, 60, 0, Math.PI * 2, !0), a.arc(60, 60, 20, 0, Math.PI * 2, !0), a.fill("evenodd");
}
function Q1(r) {
  return r.toDataURL();
}
function pg() {
  const r = la() && Pu() && Iu(), a = Wu() && E7();
  return r || a;
}
function gg() {
  return window.screen.colorDepth;
}
function yg() {
  for (const r of ["rec2020", "p3", "srgb"])
    if (matchMedia(`(color-gamut: ${r})`).matches)
      return r;
}
function vg() {
  if (fr("no-preference"))
    return 0;
  if (fr("high") || fr("more"))
    return 1;
  if (fr("low") || fr("less"))
    return -1;
  if (fr("forced"))
    return 10;
}
function fr(r) {
  return matchMedia(`(prefers-contrast: ${r})`).matches;
}
function _g() {
  const r = document;
  try {
    r.cookie = "cookietest=1; SameSite=Strict;";
    const a = r.cookie.indexOf("cookietest=") !== -1;
    return r.cookie = "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT", a;
  } catch {
    return !1;
  }
}
function bg() {
  return navigator.cpuClass;
}
function xg() {
  if (!window.Intl)
    return -1;
  const r = window.Intl.DateTimeFormat;
  if (!r)
    return -2;
  const a = r().resolvedOptions().locale;
  return !a && a !== "" ? -3 : a;
}
function Cg() {
  return Qa(ia(navigator.deviceMemory), void 0);
}
function Sg() {
  const r = atob;
  return {
    abpIndo: [
      "#Iklan-Melayang",
      "#Kolom-Iklan-728",
      "#SidebarIklan-wrapper",
      '[title="ALIENBOLA" i]',
      r("I0JveC1CYW5uZXItYWRz")
    ],
    abpvn: [".quangcao", "#mobileCatfish", r("LmNsb3NlLWFkcw=="), '[id^="bn_bottom_fixed_"]', "#pmadv"],
    adBlockFinland: [
      ".mainostila",
      r("LnNwb25zb3JpdA=="),
      ".ylamainos",
      r("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")
    ],
    adBlockPersian: [
      "#navbar_notice_50",
      ".kadr",
      'TABLE[width="140px"]',
      "#divAgahi",
      r("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd")
    ],
    adBlockWarningRemoval: [
      "#adblock-honeypot",
      ".adblocker-root",
      ".wp_adblock_detect",
      r("LmhlYWRlci1ibG9ja2VkLWFk"),
      r("I2FkX2Jsb2NrZXI=")
    ],
    adGuardAnnoyances: [
      ".hs-sosyal",
      "#cookieconsentdiv",
      'div[class^="app_gdpr"]',
      ".as-oil",
      '[data-cypress="soft-push-notification-modal"]'
    ],
    adGuardBase: [
      ".BetterJsPopOverlay",
      r("I2FkXzMwMFgyNTA="),
      r("I2Jhbm5lcmZsb2F0MjI="),
      r("I2NhbXBhaWduLWJhbm5lcg=="),
      r("I0FkLUNvbnRlbnQ=")
    ],
    adGuardChinese: [
      r("LlppX2FkX2FfSA=="),
      r("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
      "#widget-quan",
      r("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
      r("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=")
    ],
    adGuardFrench: [
      "#pavePub",
      r("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
      ".mobile_adhesion",
      ".widgetadv",
      r("LmFkc19iYW4=")
    ],
    adGuardGerman: ['aside[data-portal-id="leaderboard"]'],
    adGuardJapanese: [
      "#kauli_yad_1",
      r("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
      r("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
      r("LmFkZ29vZ2xl"),
      r("Ll9faXNib29zdFJldHVybkFk")
    ],
    adGuardMobile: [
      r("YW1wLWF1dG8tYWRz"),
      r("LmFtcF9hZA=="),
      'amp-embed[type="24smi"]',
      "#mgid_iframe1",
      r("I2FkX2ludmlld19hcmVh")
    ],
    adGuardRussian: [
      r("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
      r("LnJlY2xhbWE="),
      'div[id^="smi2adblock"]',
      r("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
      "#psyduckpockeball"
    ],
    adGuardSocial: [
      r("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),
      r("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
      ".etsy-tweet",
      "#inlineShare",
      ".popup-social"
    ],
    adGuardSpanishPortuguese: ["#barraPublicidade", "#Publicidade", "#publiEspecial", "#queTooltip", ".cnt-publi"],
    adGuardTrackingProtection: [
      "#qoo-counter",
      r("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
      r("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),
      r("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
      "#top100counter"
    ],
    adGuardTurkish: [
      "#backkapat",
      r("I3Jla2xhbWk="),
      r("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
      r("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
      r("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")
    ],
    bulgarian: [r("dGQjZnJlZW5ldF90YWJsZV9hZHM="), "#ea_intext_div", ".lapni-pop-over", "#xenium_hot_offers"],
    easyList: [
      ".yb-floorad",
      r("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
      r("LnRyYWZmaWNqdW5reS1hZA=="),
      ".textad_headline",
      r("LnNwb25zb3JlZC10ZXh0LWxpbmtz")
    ],
    easyListChina: [
      r("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
      r("LmZyb250cGFnZUFkdk0="),
      "#taotaole",
      "#aafoot.top_box",
      ".cfa_popup"
    ],
    easyListCookie: [
      ".ezmob-footer",
      ".cc-CookieWarning",
      "[data-cookie-number]",
      r("LmF3LWNvb2tpZS1iYW5uZXI="),
      ".sygnal24-gdpr-modal-wrap"
    ],
    easyListCzechSlovak: [
      "#onlajny-stickers",
      r("I3Jla2xhbW5pLWJveA=="),
      r("LnJla2xhbWEtbWVnYWJvYXJk"),
      ".sklik",
      r("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")
    ],
    easyListDutch: [
      r("I2FkdmVydGVudGll"),
      r("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
      ".adstekst",
      r("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
      "#semilo-lrectangle"
    ],
    easyListGermany: [
      "#SSpotIMPopSlider",
      r("LnNwb25zb3JsaW5rZ3J1ZW4="),
      r("I3dlcmJ1bmdza3k="),
      r("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
      r("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=")
    ],
    easyListItaly: [
      r("LmJveF9hZHZfYW5udW5jaQ=="),
      ".sb-box-pubbliredazionale",
      r("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")
    ],
    easyListLithuania: [
      r("LnJla2xhbW9zX3RhcnBhcw=="),
      r("LnJla2xhbW9zX251b3JvZG9z"),
      r("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
      r("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
      r("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")
    ],
    estonian: [r("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],
    fanboyAnnoyances: ["#ac-lre-player", ".navigate-to-top", "#subscribe_popup", ".newsletter_holder", "#back-top"],
    fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
    fanboyEnhancedTrackers: [
      ".open.pushModal",
      "#issuem-leaky-paywall-articles-zero-remaining-nag",
      "#sovrn_container",
      'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',
      ".BlockNag__Card"
    ],
    fanboySocial: ["#FollowUs", "#meteored_share", "#social_follow", ".article-sharer", ".community__social-desc"],
    frellwitSwedish: [
      r("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),
      r("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
      "article.category-samarbete",
      r("ZGl2LmhvbGlkQWRz"),
      "ul.adsmodern"
    ],
    greekAdBlock: [
      r("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
      r("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),
      r("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),
      "DIV.agores300",
      "TABLE.advright"
    ],
    hungarian: [
      "#cemp_doboz",
      ".optimonk-iframe-container",
      r("LmFkX19tYWlu"),
      r("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
      "#hirdetesek_box"
    ],
    iDontCareAboutCookies: [
      '.alert-info[data-block-track*="CookieNotice"]',
      ".ModuleTemplateCookieIndicator",
      ".o--cookies--container",
      "#cookies-policy-sticky",
      "#stickyCookieBar"
    ],
    icelandicAbp: [r("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],
    latvian: [
      r("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="),
      r("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")
    ],
    listKr: [
      r("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
      r("I2xpdmVyZUFkV3JhcHBlcg=="),
      r("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
      r("aW5zLmZhc3R2aWV3LWFk"),
      ".revenue_unit_item.dable"
    ],
    listeAr: [
      r("LmdlbWluaUxCMUFk"),
      ".right-and-left-sponsers",
      r("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
      r("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
      r("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")
    ],
    listeFr: [
      r("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
      r("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
      r("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
      ".site-pub-interstitiel",
      'div[id^="crt-"][data-criteo-id]'
    ],
    officialPolish: [
      "#ceneo-placeholder-ceneo-12",
      r("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
      r("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),
      r("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),
      r("ZGl2I3NrYXBpZWNfYWQ=")
    ],
    ro: [
      r("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),
      r("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),
      r("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
      'a[href^="/url/"]'
    ],
    ruAd: [
      r("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
      r("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
      r("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
      "#pgeldiz",
      ".yandex-rtb-block"
    ],
    thaiAds: [
      "a[href*=macau-uta-popup]",
      r("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
      r("LmFkczMwMHM="),
      ".bumq",
      ".img-kosana"
    ],
    webAnnoyancesUltralist: [
      "#mod-social-share-2",
      "#social-tools",
      r("LmN0cGwtZnVsbGJhbm5lcg=="),
      ".zergnet-recommend",
      ".yt.btn-link.btn-md.btn"
    ]
  };
}
async function wg({ debug: r } = {}) {
  if (!Tg())
    return;
  const a = Sg(), l = Object.keys(a), u = [].concat(...l.map((d) => a[d])), c = await zg(u);
  r && Ag(a, c);
  const f = l.filter((d) => {
    const m = a[d];
    return Mt(m.map((y) => c[y])) > m.length * 0.6;
  });
  return f.sort(), f;
}
function Tg() {
  return la() || ns();
}
async function zg(r) {
  var a;
  const l = document, u = l.createElement("div"), c = new Array(r.length), f = {};
  Nm(u);
  for (let d = 0; d < r.length; ++d) {
    const m = q7(r[d]);
    m.tagName === "DIALOG" && m.show();
    const p = l.createElement("div");
    Nm(p), p.appendChild(m), u.appendChild(p), c[d] = m;
  }
  for (; !l.body; )
    await Ic(50);
  l.body.appendChild(u);
  try {
    for (let d = 0; d < r.length; ++d)
      c[d].offsetParent || (f[r[d]] = !0);
  } finally {
    (a = u.parentNode) === null || a === void 0 || a.removeChild(u);
  }
  return f;
}
function Nm(r) {
  r.style.setProperty("visibility", "hidden", "important"), r.style.setProperty("display", "block", "important");
}
function Ag(r, a) {
  let l = "DOM blockers debug:\n```";
  for (const u of Object.keys(r)) {
    l += `
${u}:`;
    for (const c of r[u])
      l += `
  ${a[c] ? "🚫" : "➡️"} ${c}`;
  }
  console.log(`${l}
\`\`\``);
}
const Eg = "mmMwWLliI0fiflO&1", q1 = {
  /**
   * The default font. User can change it in desktop Chrome, desktop Firefox, IE 11,
   * Android Chrome (but only when the size is ≥ than the default) and Android Firefox.
   */
  default: [],
  /** OS font on macOS. User can change its size and weight. Applies after Safari restart. */
  apple: [{ font: "-apple-system-body" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  serif: [{ fontFamily: "serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  sans: [{ fontFamily: "sans-serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  mono: [{ fontFamily: "monospace" }],
  /**
   * Check the smallest allowed font size. User can change it in desktop Chrome, desktop Firefox and desktop Safari.
   * The height can be 0 in Chrome on a retina display.
   */
  min: [{ fontSize: "1px" }],
  /** Tells one OS from another in desktop Chrome. */
  system: [{ fontFamily: "system-ui" }]
};
function Rg() {
  return Og((r, a, l) => {
    const u = {}, c = {};
    for (const d of Object.keys(q1)) {
      const [m = {}, p = Eg] = q1[d], y = r.createElement("span");
      y.textContent = p, y.style.whiteSpace = "nowrap";
      for (const g of Object.keys(m)) {
        const v = m[g];
        v !== void 0 && (y.style[g] = v);
      }
      u[d] = y, a.append(r.createElement("br"), y);
    }
    const f = Tr() && O7();
    for (const d of Object.keys(q1)) {
      const m = u[d].getBoundingClientRect().width;
      c[d] = f ? Mg(m * l.devicePixelRatio) : m;
    }
    return c;
  });
}
function Mg(r) {
  const a = ns() ? 0 : 3, l = Math.pow(10, a);
  return Math.floor(r * l) / l;
}
function Og(r, a = 4e3) {
  return p5((l, u) => {
    const c = u.document, f = c.body, d = f.style;
    d.width = `${a}px`, d.webkitTextSizeAdjust = d.textSizeAdjust = "none", Tr() ? f.style.zoom = `${1 / u.devicePixelRatio}` : la() && (f.style.zoom = "reset");
    const m = c.createElement("div");
    return m.textContent = [...Array(a / 20 << 0)].map(() => "word").join(" "), f.appendChild(m), r(c, f, u);
  }, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">');
}
const Lg = "mmMwWLliI0O&1", Bg = "48px", dr = ["monospace", "sans-serif", "serif"], km = [
  // This is android-specific font from "Roboto" family
  "sans-serif-thin",
  "ARNO PRO",
  "Agency FB",
  "Arabic Typesetting",
  "Arial Unicode MS",
  "AvantGarde Bk BT",
  "BankGothic Md BT",
  "Batang",
  "Bitstream Vera Sans Mono",
  "Calibri",
  "Century",
  "Century Gothic",
  "Clarendon",
  "EUROSTILE",
  "Franklin Gothic",
  "Futura Bk BT",
  "Futura Md BT",
  "GOTHAM",
  "Gill Sans",
  "HELV",
  "Haettenschweiler",
  "Helvetica Neue",
  "Humanst521 BT",
  "Leelawadee",
  "Letter Gothic",
  "Levenim MT",
  "Lucida Bright",
  "Lucida Sans",
  "Menlo",
  "MS Mincho",
  "MS Outlook",
  "MS Reference Specialty",
  "MS UI Gothic",
  "MT Extra",
  "MYRIAD PRO",
  "Marlett",
  "Meiryo UI",
  "Microsoft Uighur",
  "Minion Pro",
  "Monotype Corsiva",
  "PMingLiU",
  "Pristina",
  "SCRIPTINA",
  "Segoe UI Light",
  "Serifa",
  "SimHei",
  "Small Fonts",
  "Staccato222 BT",
  "TRAJAN PRO",
  "Univers CE 55 Medium",
  "Vrinda",
  "ZWAdobeF"
];
function Dg() {
  return p5((r, { document: a }) => {
    const l = a.body;
    l.style.fontSize = Bg;
    const u = a.createElement("div");
    u.style.setProperty("visibility", "hidden", "important");
    const c = {}, f = {}, d = (C) => {
      const T = a.createElement("span"), { style: S } = T;
      return S.position = "absolute", S.top = "0", S.left = "0", S.fontFamily = C, T.textContent = Lg, u.appendChild(T), T;
    }, m = (C, T) => d(`'${C}',${T}`), p = () => dr.map(d), y = () => {
      const C = {};
      for (const T of km)
        C[T] = dr.map((S) => m(T, S));
      return C;
    }, g = (C) => dr.some((T, S) => C[S].offsetWidth !== c[T] || C[S].offsetHeight !== f[T]), v = p(), b = y();
    l.appendChild(u);
    for (let C = 0; C < dr.length; C++)
      c[dr[C]] = v[C].offsetWidth, f[dr[C]] = v[C].offsetHeight;
    return km.filter((C) => g(b[C]));
  });
}
function jg() {
  if (Hm("active"))
    return !0;
  if (Hm("none"))
    return !1;
}
function Hm(r) {
  return matchMedia(`(forced-colors: ${r})`).matches;
}
function Ng() {
  const r = kg();
  return r !== void 0 && Wu() && m5() ? r >= 8 ? 8 : 4 : r;
}
function kg() {
  return Qa(Hf(navigator.hardwareConcurrency), void 0);
}
function Hg() {
  if (Um("high"))
    return !0;
  if (Um("standard"))
    return !1;
}
function Um(r) {
  return matchMedia(`(dynamic-range: ${r})`).matches;
}
function Ug() {
  if (!(d5() || A7()))
    try {
      return !!window.indexedDB;
    } catch {
      return !0;
    }
}
function Fg() {
  if (Fm("inverted"))
    return !0;
  if (Fm("none"))
    return !1;
}
function Fm(r) {
  return matchMedia(`(inverted-colors: ${r})`).matches;
}
function Vg() {
  const r = navigator, a = [], l = r.language || r.userLanguage || r.browserLanguage || r.systemLanguage;
  if (l !== void 0 && a.push([l]), Array.isArray(r.languages))
    Tr() && R7() || a.push(r.languages);
  else if (typeof r.languages == "string") {
    const u = r.languages;
    u && a.push(u.split(","));
  }
  return a;
}
function Yg() {
  try {
    return !!window.localStorage;
  } catch {
    return !0;
  }
}
const Ue = Math, $t = () => 0;
function Gg() {
  const r = Ue.acos || $t, a = Ue.acosh || $t, l = Ue.asin || $t, u = Ue.asinh || $t, c = Ue.atanh || $t, f = Ue.atan || $t, d = Ue.sin || $t, m = Ue.sinh || $t, p = Ue.cos || $t, y = Ue.cosh || $t, g = Ue.tan || $t, v = Ue.tanh || $t, b = Ue.exp || $t, C = Ue.expm1 || $t, T = Ue.log1p || $t, S = (j) => Ue.pow(Ue.PI, j), E = (j) => Ue.log(j + Ue.sqrt(j * j - 1)), L = (j) => Ue.log(j + Ue.sqrt(j * j + 1)), U = (j) => Ue.log((1 + j) / (1 - j)) / 2, F = (j) => Ue.exp(j) - 1 / Ue.exp(j) / 2, V = (j) => (Ue.exp(j) + 1 / Ue.exp(j)) / 2, B = (j) => Ue.exp(j) - 1, Q = (j) => (Ue.exp(2 * j) - 1) / (Ue.exp(2 * j) + 1), k = (j) => Ue.log(1 + j);
  return {
    acos: r(0.12312423423423424),
    acosh: a(1e308),
    acoshPf: E(1e154),
    asin: l(0.12312423423423424),
    asinh: u(1),
    asinhPf: L(1),
    atanh: c(0.5),
    atanhPf: U(0.5),
    atan: f(0.5),
    sin: d(-1e300),
    sinh: m(1),
    sinhPf: F(1),
    cos: p(10.000000000123),
    cosh: y(1),
    coshPf: V(1),
    tan: g(-1e300),
    tanh: v(1),
    tanhPf: Q(1),
    exp: b(1),
    expm1: C(1),
    expm1Pf: B(1),
    log1p: T(10),
    log1pPf: k(10),
    powPI: S(-100)
  };
}
const Xg = 100;
function Zg() {
  if (matchMedia("(min-monochrome: 0)").matches) {
    for (let r = 0; r <= Xg; ++r)
      if (matchMedia(`(max-monochrome: ${r})`).matches)
        return r;
    throw new Error("Too high value");
  }
}
function Qg() {
  return !!window.openDatabase;
}
function qg() {
  return navigator.oscpu;
}
function Kg() {
  return navigator.pdfViewerEnabled;
}
function Jg() {
  const { platform: r } = navigator;
  return r === "MacIntel" && la() && !Uf() ? B7() ? "iPad" : "iPhone" : r;
}
function Ig() {
  const r = navigator.plugins;
  if (!r)
    return;
  const a = [];
  for (let l = 0; l < r.length; ++l) {
    const u = r[l];
    if (!u)
      continue;
    const c = [];
    for (let f = 0; f < u.length; ++f) {
      const d = u[f];
      c.push({
        type: d.type,
        suffixes: d.suffixes
      });
    }
    a.push({
      name: u.name,
      description: u.description,
      mimeTypes: c
    });
  }
  return a;
}
function Wg() {
  var r;
  const a = document.createElement("a"), l = (r = a.attributionSourceId) !== null && r !== void 0 ? r : a.attributionsourceid;
  return l === void 0 ? void 0 : String(l);
}
function Pg() {
  if (Vm("reduce"))
    return !0;
  if (Vm("no-preference"))
    return !1;
}
function Vm(r) {
  return matchMedia(`(prefers-reduced-motion: ${r})`).matches;
}
function $g() {
  if (Ym("reduce"))
    return !0;
  if (Ym("no-preference"))
    return !1;
}
function Ym(r) {
  return matchMedia(`(prefers-reduced-transparency: ${r})`).matches;
}
const ey = 2500, ty = 10;
let Uc, K1;
function ny() {
  if (K1 !== void 0)
    return;
  const r = () => {
    const a = hf();
    pf(a) ? K1 = setTimeout(r, ey) : (Uc = a, K1 = void 0);
  };
  r();
}
function ay() {
  return ny(), async () => {
    let r = hf();
    if (pf(r)) {
      if (Uc)
        return [...Uc];
      D7() && (await j7(), r = hf());
    }
    return pf(r) || (Uc = r), r;
  };
}
function iy() {
  const r = la() && Pu() && Iu(), a = Wu() && m5();
  if (r || a)
    return () => Promise.resolve(void 0);
  const l = ay();
  return async () => {
    const u = await l(), c = (f) => f === null ? null : f5(f, ty);
    return [c(u[0]), c(u[1]), c(u[2]), c(u[3])];
  };
}
function hf() {
  const r = screen;
  return [
    Qa(ia(r.availTop), null),
    Qa(ia(r.width) - ia(r.availWidth) - Qa(ia(r.availLeft), 0), null),
    Qa(ia(r.height) - ia(r.availHeight) - Qa(ia(r.availTop), 0), null),
    Qa(ia(r.availLeft), null)
  ];
}
function pf(r) {
  for (let a = 0; a < 4; ++a)
    if (r[a])
      return !1;
  return !0;
}
function ly() {
  if (!(la() && Pu() && Iu()))
    return ry();
}
function ry() {
  const r = screen, a = (u) => Qa(Hf(u), null), l = [a(r.width), a(r.height)];
  return l.sort().reverse(), l;
}
function uy() {
  try {
    return !!window.sessionStorage;
  } catch {
    return !0;
  }
}
function oy() {
  var r;
  const a = (r = window.Intl) === null || r === void 0 ? void 0 : r.DateTimeFormat;
  if (a) {
    const u = new a().resolvedOptions().timeZone;
    if (u)
      return u;
  }
  const l = -cy();
  return `UTC${l >= 0 ? "+" : ""}${l}`;
}
function cy() {
  const r = (/* @__PURE__ */ new Date()).getFullYear();
  return Math.max(
    // `getTimezoneOffset` returns a number as a string in some unidentified cases
    ia(new Date(r, 0, 1).getTimezoneOffset()),
    ia(new Date(r, 6, 1).getTimezoneOffset())
  );
}
function sy() {
  const r = navigator;
  let a = 0, l;
  r.maxTouchPoints !== void 0 ? a = Hf(r.maxTouchPoints) : r.msMaxTouchPoints !== void 0 && (a = r.msMaxTouchPoints);
  try {
    document.createEvent("TouchEvent"), l = !0;
  } catch {
    l = !1;
  }
  const u = "ontouchstart" in window;
  return {
    maxTouchPoints: a,
    touchEvent: l,
    touchStart: u
  };
}
function fy(r) {
  return /not/i.test(r);
}
async function dy() {
  const r = navigator.userAgentData;
  if (!r)
    return;
  const a = r.brands.filter(({ brand: c }) => !fy(c)).map(({ brand: c }) => c), u = {
    brands: a.length > 1 ? a.filter((c) => c !== "Chromium") : a,
    mobile: r.mobile,
    platform: r.platform
  };
  if (r.getHighEntropyValues)
    try {
      const c = await r.getHighEntropyValues(["architecture", "bitness", "model", "platformVersion"]);
      u.architecture = c.architecture, u.bitness = c.bitness, u.model = c.model, u.platformVersion = c.platformVersion;
    } catch (c) {
      if (c instanceof DOMException && c.name === "NotAllowedError")
        u.highEntropyStatus = "not_allowed";
      else
        throw c;
    }
  return u;
}
function my() {
  return navigator.vendor || "";
}
function hy() {
  const r = [];
  for (const a of [
    // Blink and some browsers on iOS
    "chrome",
    // Safari on macOS
    "safari",
    // Chrome on iOS (checked in 85 on 13 and 87 on 14)
    "__crWeb",
    "__gCrWeb",
    // Yandex Browser on iOS, macOS and Android (checked in 21.2 on iOS 14, macOS and Android)
    "yandex",
    // Yandex Browser on iOS (checked in 21.2 on 14)
    "__yb",
    "__ybro",
    // Firefox on iOS (checked in 32 on 14)
    "__firefox__",
    // Edge on iOS (checked in 46 on 14)
    "__edgeTrackingPreventionStatistics",
    "webkit",
    // Opera Touch on iOS (checked in 2.6 on 14)
    "oprt",
    // Samsung Internet on Android (checked in 11.1)
    "samsungAr",
    // UC Browser on Android (checked in 12.10 and 13.0)
    "ucweb",
    "UCShellJava",
    // Puffin on Android (checked in 9.0)
    "puffinDevice"
    // UC on iOS and Opera on Android have no specific global variables
    // Edge for Android isn't checked
  ]) {
    const l = window[a];
    l && typeof l == "object" && r.push(a);
  }
  return r.sort();
}
const g5 = -1, y5 = -2, py = /* @__PURE__ */ new Set([
  10752,
  2849,
  2884,
  2885,
  2886,
  2928,
  2929,
  2930,
  2931,
  2932,
  2960,
  2961,
  2962,
  2963,
  2964,
  2965,
  2966,
  2967,
  2968,
  2978,
  3024,
  3042,
  3088,
  3089,
  3106,
  3107,
  32773,
  32777,
  32777,
  32823,
  32824,
  32936,
  32937,
  32938,
  32939,
  32968,
  32969,
  32970,
  32971,
  3317,
  33170,
  3333,
  3379,
  3386,
  33901,
  33902,
  34016,
  34024,
  34076,
  3408,
  3410,
  3411,
  3412,
  3413,
  3414,
  3415,
  34467,
  34816,
  34817,
  34818,
  34819,
  34877,
  34921,
  34930,
  35660,
  35661,
  35724,
  35738,
  35739,
  36003,
  36004,
  36005,
  36347,
  36348,
  36349,
  37440,
  37441,
  37443,
  7936,
  7937,
  7938
  // SAMPLE_ALPHA_TO_COVERAGE (32926) and SAMPLE_COVERAGE (32928) are excluded because they trigger a console warning
  // in IE, Chrome ≤ 59 and Safari ≤ 13 and give no entropy.
]), gy = /* @__PURE__ */ new Set([
  34047,
  35723,
  36063,
  34852,
  34853,
  34854,
  34229,
  36392,
  36795,
  38449
  // MAX_VIEWS_OVR
]), yy = ["FRAGMENT_SHADER", "VERTEX_SHADER"], vy = ["LOW_FLOAT", "MEDIUM_FLOAT", "HIGH_FLOAT", "LOW_INT", "MEDIUM_INT", "HIGH_INT"], v5 = "WEBGL_debug_renderer_info", _y = "WEBGL_polygon_mode";
function by({ cache: r }) {
  var a, l, u, c, f, d;
  const m = _5(r);
  if (!m)
    return g5;
  if (!x5(m))
    return y5;
  const p = b5() ? null : m.getExtension(v5);
  return {
    version: ((a = m.getParameter(m.VERSION)) === null || a === void 0 ? void 0 : a.toString()) || "",
    vendor: ((l = m.getParameter(m.VENDOR)) === null || l === void 0 ? void 0 : l.toString()) || "",
    vendorUnmasked: p ? (u = m.getParameter(p.UNMASKED_VENDOR_WEBGL)) === null || u === void 0 ? void 0 : u.toString() : "",
    renderer: ((c = m.getParameter(m.RENDERER)) === null || c === void 0 ? void 0 : c.toString()) || "",
    rendererUnmasked: p ? (f = m.getParameter(p.UNMASKED_RENDERER_WEBGL)) === null || f === void 0 ? void 0 : f.toString() : "",
    shadingLanguageVersion: ((d = m.getParameter(m.SHADING_LANGUAGE_VERSION)) === null || d === void 0 ? void 0 : d.toString()) || ""
  };
}
function xy({ cache: r }) {
  const a = _5(r);
  if (!a)
    return g5;
  if (!x5(a))
    return y5;
  const l = a.getSupportedExtensions(), u = a.getContextAttributes(), c = [], f = [], d = [], m = [], p = [];
  if (u)
    for (const g of Object.keys(u))
      f.push(`${g}=${u[g]}`);
  const y = Gm(a);
  for (const g of y) {
    const v = a[g];
    d.push(`${g}=${v}${py.has(v) ? `=${a.getParameter(v)}` : ""}`);
  }
  if (l)
    for (const g of l) {
      if (g === v5 && b5() || g === _y && wy())
        continue;
      const v = a.getExtension(g);
      if (!v) {
        c.push(g);
        continue;
      }
      for (const b of Gm(v)) {
        const C = v[b];
        m.push(`${b}=${C}${gy.has(C) ? `=${a.getParameter(C)}` : ""}`);
      }
    }
  for (const g of yy)
    for (const v of vy) {
      const b = Cy(a, g, v);
      p.push(`${g}.${v}=${b.join(",")}`);
    }
  return m.sort(), d.sort(), {
    contextAttributes: f,
    parameters: d,
    shaderPrecisions: p,
    extensions: l,
    extensionParameters: m,
    unsupportedExtensions: c
  };
}
function _5(r) {
  if (r.webgl)
    return r.webgl.context;
  const a = document.createElement("canvas");
  let l;
  a.addEventListener("webglCreateContextError", () => l = void 0);
  for (const u of ["webgl", "experimental-webgl"]) {
    try {
      l = a.getContext(u);
    } catch {
    }
    if (l)
      break;
  }
  return r.webgl = { context: l }, l;
}
function Cy(r, a, l) {
  const u = r.getShaderPrecisionFormat(r[a], r[l]);
  return u ? [u.rangeMin, u.rangeMax, u.precision] : [];
}
function Gm(r) {
  return Object.keys(r.__proto__).filter(Sy);
}
function Sy(r) {
  return typeof r == "string" && !r.match(/[^A-Z0-9_x]/);
}
function b5() {
  return Wu();
}
function wy() {
  return Tr() || la();
}
function x5(r) {
  return typeof r.getParameter == "function";
}
const Ty = {
  // READ FIRST:
  // See https://github.com/fingerprintjs/fingerprintjs/blob/master/contributing.md#how-to-add-an-entropy-source
  // to learn how entropy source works and how to make your own.
  // The sources run in this exact order.
  // The asynchronous sources are at the start to run in parallel with other sources.
  userAgentData: dy,
  fonts: Dg,
  domBlockers: wg,
  fontPreferences: Rg,
  audio: eg,
  screenFrame: iy,
  canvas: ug,
  osCpu: qg,
  languages: Vg,
  colorDepth: gg,
  deviceMemory: Cg,
  screenResolution: ly,
  hardwareConcurrency: Ng,
  timezone: oy,
  sessionStorage: uy,
  localStorage: Yg,
  indexedDB: Ug,
  openDatabase: Qg,
  cpuClass: bg,
  platform: Jg,
  plugins: Ig,
  touchSupport: sy,
  vendor: my,
  vendorFlavors: hy,
  cookiesEnabled: _g,
  colorGamut: yg,
  invertedColors: Fg,
  forcedColors: jg,
  monochrome: Zg,
  contrast: vg,
  reducedMotion: Pg,
  reducedTransparency: $g,
  hdr: Hg,
  math: Gg,
  pdfViewerEnabled: Kg,
  architecture: $7,
  applePay: I7,
  privateClickMeasurement: Wg,
  audioBaseLatency: rg,
  dateTimeLocale: xg,
  // Some sources can affect other sources (e.g. WebGL can affect canvas), so it's important to run these sources
  // after other sources.
  webGlBasics: by,
  webGlExtensions: xy
};
function zy(r) {
  return Q7(Ty, r, []);
}
function Ci(r, a) {
  const l = r[0] >>> 16, u = r[0] & 65535, c = r[1] >>> 16, f = r[1] & 65535, d = a[0] >>> 16, m = a[0] & 65535, p = a[1] >>> 16, y = a[1] & 65535;
  let g = 0, v = 0, b = 0, C = 0;
  C += f + y, b += C >>> 16, C &= 65535, b += c + p, v += b >>> 16, b &= 65535, v += u + m, g += v >>> 16, v &= 65535, g += l + d, g &= 65535, r[0] = g << 16 | v, r[1] = b << 16 | C;
}
function qn(r, a) {
  const l = r[0] >>> 16, u = r[0] & 65535, c = r[1] >>> 16, f = r[1] & 65535, d = a[0] >>> 16, m = a[0] & 65535, p = a[1] >>> 16, y = a[1] & 65535;
  let g = 0, v = 0, b = 0, C = 0;
  C += f * y, b += C >>> 16, C &= 65535, b += c * y, v += b >>> 16, b &= 65535, b += f * p, v += b >>> 16, b &= 65535, v += u * y, g += v >>> 16, v &= 65535, v += c * p, g += v >>> 16, v &= 65535, v += f * m, g += v >>> 16, v &= 65535, g += l * y + u * p + c * m + f * d, g &= 65535, r[0] = g << 16 | v, r[1] = b << 16 | C;
}
function mr(r, a) {
  const l = r[0];
  a %= 64, a === 32 ? (r[0] = r[1], r[1] = l) : a < 32 ? (r[0] = l << a | r[1] >>> 32 - a, r[1] = r[1] << a | l >>> 32 - a) : (a -= 32, r[0] = r[1] << a | l >>> 32 - a, r[1] = l << a | r[1] >>> 32 - a);
}
function Tn(r, a) {
  a %= 64, a !== 0 && (a < 32 ? (r[0] = r[1] >>> 32 - a, r[1] = r[1] << a) : (r[0] = r[1] << a - 32, r[1] = 0));
}
function nt(r, a) {
  r[0] ^= a[0], r[1] ^= a[1];
}
const Ay = [4283543511, 3981806797], Ey = [3301882366, 444984403];
function Xm(r) {
  const a = [0, r[0] >>> 1];
  nt(r, a), qn(r, Ay), a[1] = r[0] >>> 1, nt(r, a), qn(r, Ey), a[1] = r[0] >>> 1, nt(r, a);
}
const Ec = [2277735313, 289559509], Rc = [1291169091, 658871167], Zm = [0, 5], Ry = [0, 1390208809], My = [0, 944331445];
function Oy(r, a) {
  const l = w7(r);
  a = a || 0;
  const u = [0, l.length], c = u[1] % 16, f = u[1] - c, d = [0, a], m = [0, a], p = [0, 0], y = [0, 0];
  let g;
  for (g = 0; g < f; g = g + 16)
    p[0] = l[g + 4] | l[g + 5] << 8 | l[g + 6] << 16 | l[g + 7] << 24, p[1] = l[g] | l[g + 1] << 8 | l[g + 2] << 16 | l[g + 3] << 24, y[0] = l[g + 12] | l[g + 13] << 8 | l[g + 14] << 16 | l[g + 15] << 24, y[1] = l[g + 8] | l[g + 9] << 8 | l[g + 10] << 16 | l[g + 11] << 24, qn(p, Ec), mr(p, 31), qn(p, Rc), nt(d, p), mr(d, 27), Ci(d, m), qn(d, Zm), Ci(d, Ry), qn(y, Rc), mr(y, 33), qn(y, Ec), nt(m, y), mr(m, 31), Ci(m, d), qn(m, Zm), Ci(m, My);
  p[0] = 0, p[1] = 0, y[0] = 0, y[1] = 0;
  const v = [0, 0];
  switch (c) {
    case 15:
      v[1] = l[g + 14], Tn(v, 48), nt(y, v);
    // fallthrough
    case 14:
      v[1] = l[g + 13], Tn(v, 40), nt(y, v);
    // fallthrough
    case 13:
      v[1] = l[g + 12], Tn(v, 32), nt(y, v);
    // fallthrough
    case 12:
      v[1] = l[g + 11], Tn(v, 24), nt(y, v);
    // fallthrough
    case 11:
      v[1] = l[g + 10], Tn(v, 16), nt(y, v);
    // fallthrough
    case 10:
      v[1] = l[g + 9], Tn(v, 8), nt(y, v);
    // fallthrough
    case 9:
      v[1] = l[g + 8], nt(y, v), qn(y, Rc), mr(y, 33), qn(y, Ec), nt(m, y);
    // fallthrough
    case 8:
      v[1] = l[g + 7], Tn(v, 56), nt(p, v);
    // fallthrough
    case 7:
      v[1] = l[g + 6], Tn(v, 48), nt(p, v);
    // fallthrough
    case 6:
      v[1] = l[g + 5], Tn(v, 40), nt(p, v);
    // fallthrough
    case 5:
      v[1] = l[g + 4], Tn(v, 32), nt(p, v);
    // fallthrough
    case 4:
      v[1] = l[g + 3], Tn(v, 24), nt(p, v);
    // fallthrough
    case 3:
      v[1] = l[g + 2], Tn(v, 16), nt(p, v);
    // fallthrough
    case 2:
      v[1] = l[g + 1], Tn(v, 8), nt(p, v);
    // fallthrough
    case 1:
      v[1] = l[g], nt(p, v), qn(p, Ec), mr(p, 31), qn(p, Rc), nt(d, p);
  }
  return nt(d, u), nt(m, u), Ci(d, m), Ci(m, d), Xm(d), Xm(m), Ci(d, m), Ci(m, d), `00000000${(d[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(d[1] >>> 0).toString(16)}`.slice(-8) + `00000000${(m[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(m[1] >>> 0).toString(16)}`.slice(-8);
}
function Ly(r) {
  let a = "";
  for (const l of Object.keys(r).sort()) {
    const u = r[l], c = "error" in u ? "error" : JSON.stringify(u.value);
    a += `${a ? "|" : ""}${l.replace(/([:|\\])/g, "\\$1")}:${c}`;
  }
  return a;
}
function C5(r) {
  return JSON.stringify(r, (a, l) => l instanceof Error ? T7(l) : l, 2);
}
function S5(r) {
  return Oy(Ly(r));
}
function By(r) {
  let a;
  const l = U7(r);
  return {
    get visitorId() {
      return a === void 0 && (a = S5(this.components)), a;
    },
    set visitorId(u) {
      a = u;
    },
    confidence: l,
    components: r,
    version: s5
  };
}
function Dy(r = 50) {
  return G7(r, r * 2);
}
function jy(r, a) {
  const l = Date.now();
  return {
    async get(u) {
      const c = Date.now(), f = await r(), d = By(f);
      return (a || u != null && u.debug) && console.log(`Copy the text below to get the debug data:

\`\`\`
version: ${d.version}
userAgent: ${navigator.userAgent}
timeBetweenLoadAndGet: ${c - l}
visitorId: ${d.visitorId}
components: ${C5(f)}
\`\`\``), d;
    }
  };
}
function Ny() {
  if (!(window.__fpjs_d_m || Math.random() >= 1e-3))
    try {
      const r = new XMLHttpRequest();
      r.open("get", `https://m1.openfpcdn.io/fingerprintjs/v${s5}/npm-monitoring`, !0), r.send();
    } catch (r) {
      console.error(r);
    }
}
async function ky(r = {}) {
  const { delayFallback: a, debug: l, monitoring: u = !0 } = r;
  u && Ny(), await Dy(a);
  const c = zy({ cache: {}, debug: l });
  return jy(c, l);
}
var Hy = { load: ky, hashComponents: S5, componentsToDebugString: C5 };
const Ru = {
  palette: {
    primary: "#3858E9",
    primaryHover: "#4f6cf0",
    primaryGlow: "rgba(56, 88, 233, 0.45)",
    secondary: "#FFFFFF",
    secondaryHover: "#f5f5f7",
    surfaceFrosted: "rgba(255, 255, 255, 0.08)",
    textPrimary: "#000000",
    border: "rgba(0, 0, 0, 0.16)",
    borderLight: "rgba(0, 0, 0, 0.12)",
    focusRing: "rgba(56, 88, 233, 0.55)"
  },
  typography: {
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif'
  },
  radii: {
    pill: "9999px"
  },
  shadows: {
    subtle: "0 2px 8px rgba(0, 0, 0, 0.24)",
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    glow: "0 4px 20px rgba(255, 255, 255, 0.55)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, as = {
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
function Sa() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ju(r) {
  if (!r) return null;
  if (Fe.killTweensOf(r), Sa())
    return Fe.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: a } = as, l = Fe.timeline();
  return l.to(r, {
    scaleX: a.squashScaleX,
    scaleY: a.squashScaleY,
    y: a.squashY,
    duration: a.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(r, {
    scaleX: a.targetScaleX,
    scaleY: a.targetScaleY,
    y: a.targetY,
    duration: a.reboundDuration,
    ease: a.ease,
    transformOrigin: "center center"
  }), l;
}
function Nu(r) {
  if (!r) return null;
  if (Fe.killTweensOf(r), Sa())
    return Fe.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: a } = as;
  return Fe.to(r, {
    scaleX: a.scaleX,
    scaleY: a.scaleY,
    y: a.y,
    duration: a.duration,
    ease: a.ease,
    transformOrigin: "center center"
  });
}
function Fc(r, a = !1) {
  if (!r) return null;
  if (Fe.killTweensOf(r), Sa())
    return Fe.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: l, hover: u } = as, c = a ? u.targetScaleX : 1, f = a ? u.targetScaleY : 1, d = a ? u.targetY : 0, m = Fe.timeline();
  return m.to(r, {
    scaleX: l.squashScaleX,
    scaleY: l.squashScaleY,
    y: l.squashY,
    duration: l.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(r, {
    scaleX: c,
    scaleY: f,
    y: d,
    duration: l.reboundDuration,
    ease: l.ease,
    transformOrigin: "center center"
  }), m;
}
function ku(r) {
  if (!r) return null;
  if (Fe.killTweensOf(r), Sa())
    return Fe.set(r, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: a } = as;
  return Fe.to(r, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: a.duration,
    ease: a.ease,
    transformOrigin: "center center"
  });
}
const Mc = G.forwardRef(function({
  variant: a = "primary",
  size: l = "fat",
  label: u,
  children: c,
  onClick: f,
  className: d,
  style: m,
  disabled: p = !1,
  ariaLabel: y,
  leadingIcon: g,
  trailingIcon: v,
  selected: b = !1,
  onMouseEnter: C,
  onMouseLeave: T
}, S) {
  const [E, L] = G.useState(!1), [U, F] = G.useState(!1), [V, B] = G.useState(!1), Q = G.useRef(null), k = G.useRef(b), j = G.useCallback(
    (ue) => {
      Q.current = ue, typeof S == "function" ? S(ue) : S && (S.current = ue);
    },
    [S]
  );
  G.useEffect(() => {
    const ue = k.current;
    k.current = b, !(p || !Q.current) && (b && !ue ? ju(Q.current) : !b && ue && !E && ku(Q.current));
  }, [b, p, E]), G.useEffect(() => () => {
    Q.current && Fe.killTweensOf(Q.current);
  }, []);
  const q = {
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
  }, K = q[l] ?? q.fat, { palette: ne, shadows: te } = Ru, I = b || E || U;
  let le = ne.primary, ae = ne.secondary, Y = "1px solid rgba(255, 255, 255, 0.16)", W = `0 3px 12px ${ne.primaryGlow}, ${te.insetBevel}`;
  a === "primary" ? p ? (le = "rgba(56, 88, 233, 0.3)", ae = "rgba(255, 255, 255, 0.5)", Y = "1px solid rgba(255, 255, 255, 0.08)", W = "none") : I ? (le = ne.secondary, ae = ne.textPrimary, W = `${te.glow}, ${te.insetBevel}`) : le = `linear-gradient(180deg, ${ne.primaryHover} 0%, ${ne.primary} 100%)` : a === "secondary" ? (ae = ne.textPrimary, le = I ? ne.secondaryHover : ne.secondary, Y = `1px solid ${ne.borderLight}`, W = I ? te.glow : te.subtle) : a === "frosted" ? (le = I ? "rgba(255, 255, 255, 0.24)" : ne.surfaceFrosted, Y = `1px solid ${ne.border}`, W = te.elevated) : a === "outline" && (le = I ? ne.secondary : "transparent", ae = I ? ne.textPrimary : ne.secondary, Y = `2px solid ${ne.primary}`, W = "none"), V && !p && (W = `${W ? `${W}, ` : ""}0 0 0 4px ${Ru.palette.focusRing}`);
  const ie = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: K.minHeight,
    padding: K.padding,
    borderRadius: Ru.radii.pill,
    fontFamily: Ru.typography.headlineFontFamily,
    fontSize: K.fontSize,
    fontWeight: K.fontWeight,
    letterSpacing: K.letterSpacing,
    lineHeight: 1.2,
    color: p && a !== "primary" ? "rgba(0, 0, 0, 0.35)" : ae,
    background: le,
    border: Y,
    boxShadow: W,
    transformOrigin: "center center",
    willChange: "transform",
    gap: K.gap,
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
    ...m
  };
  return /* @__PURE__ */ x.jsxs(
    "button",
    {
      ref: j,
      type: "button",
      className: `modern-flash-theme-apple-button ${d ?? ""}`.trim(),
      style: ie,
      onClick: () => {
        p || (Fc(Q.current, E || b), f == null || f());
      },
      onMouseEnter: (ue) => {
        p || (L(!0), ju(Q.current)), C == null || C(ue);
      },
      onMouseLeave: (ue) => {
        L(!1), F(!1), !p && !b && ku(Q.current), T == null || T(ue);
      },
      onMouseDown: () => {
        p || (F(!0), Nu(Q.current));
      },
      onMouseUp: () => {
        p || F(!1);
      },
      onKeyDown: (ue) => {
        !p && (ue.key === "Enter" || ue.key === " ") && (F(!0), Nu(Q.current));
      },
      onKeyUp: (ue) => {
        !p && (ue.key === "Enter" || ue.key === " ") && F(!1);
      },
      onFocus: (ue) => B(!0),
      onBlur: () => B(!1),
      disabled: p,
      role: b !== void 0 ? "menuitem" : void 0,
      "aria-selected": b,
      "aria-label": y ?? (typeof u == "string" ? u : void 0),
      children: [
        g && /* @__PURE__ */ x.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: g }),
        /* @__PURE__ */ x.jsx(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: u ?? c
          }
        ),
        v && /* @__PURE__ */ x.jsx("span", { style: { display: "inline-flex", alignItems: "center" }, children: v })
      ]
    }
  );
}), w5 = {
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
}, wu = Object.fromEntries(
  w5.sounds.map((r) => [r.id, r])
);
let Ft = null, Hu = null, Mu = !0;
function Uy() {
  if (typeof window > "u") return null;
  if (!Ft) {
    const r = window.AudioContext || window.webkitAudioContext;
    if (r) {
      Ft = new r();
      const a = Ft.createDynamicsCompressor();
      a.threshold.setValueAtTime(-10, Ft.currentTime), a.knee.setValueAtTime(8, Ft.currentTime), a.ratio.setValueAtTime(4, Ft.currentTime), a.attack.setValueAtTime(3e-3, Ft.currentTime), a.release.setValueAtTime(0.2, Ft.currentTime), a.connect(Ft.destination), Hu = Ft.createGain(), Hu.gain.setValueAtTime(Mu ? 0 : 0.8, Ft.currentTime), Hu.connect(a);
    }
  }
  return Ft && Ft.state === "suspended" && Ft.resume().catch(() => {
  }), Ft;
}
function Qm(r) {
  return Mu = r, Hu && Ft && Hu.gain.setValueAtTime(Mu ? 0 : 0.8, Ft.currentTime), Mu || Uy(), Mu;
}
const qm = "modern_flash_sound_muted";
class Fy {
  constructor() {
    Zn(this, "audioCtx", null);
    Zn(this, "masterGain", null);
    Zn(this, "compressor", null);
    Zn(this, "bufferCache", /* @__PURE__ */ new Map());
    Zn(this, "pendingFetches", /* @__PURE__ */ new Map());
    Zn(this, "activeInstances", /* @__PURE__ */ new Set());
    Zn(this, "categoryGains", /* @__PURE__ */ new Map());
    Zn(this, "masterVolume", 0.8);
    Zn(this, "basePath", "");
    Zn(this, "muted", !1);
    Zn(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(qm) === "true" && (this.muted = !0, Qm(!0));
      } catch {
      }
      const a = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", a), window.removeEventListener("keydown", a);
      };
      window.addEventListener("pointerdown", a, { once: !0 }), window.addEventListener("keydown", a, { once: !0 }), window.addEventListener("modern-flash:mute-change", (l) => {
        const u = l.detail;
        typeof (u == null ? void 0 : u.muted) == "boolean" && u.muted !== this.muted && this.setMuted(u.muted);
      });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(a) {
    this.basePath = a.endsWith("/") ? a.slice(0, -1) : a;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const a = window.AudioContext || window.webkitAudioContext;
      if (a) {
        this.audioCtx = new a(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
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
  getCategoryGain(a) {
    const l = this.getAudioContext();
    if (!l || !this.masterGain) return null;
    if (!this.categoryGains.has(a)) {
      const u = l.createGain();
      u.gain.setValueAtTime(1, l.currentTime), u.connect(this.masterGain), this.categoryGains.set(a, u);
    }
    return this.categoryGains.get(a) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(a) {
    const l = wu[a];
    if (!l)
      return console.warn(`[Modern Flash Sound] Sound id "${a}" not found in catalog.`), null;
    if (this.bufferCache.has(l.path))
      return this.bufferCache.get(l.path);
    if (this.pendingFetches.has(l.path))
      return this.pendingFetches.get(l.path);
    const u = (async () => {
      try {
        const c = this.getAudioContext();
        if (!c) return null;
        const f = this.basePath ? `${this.basePath}${l.path}` : l.path, d = await fetch(f);
        if (!d.ok)
          throw new Error(`HTTP ${d.status} loading ${f}`);
        const m = await d.arrayBuffer(), p = await c.decodeAudioData(m);
        return this.bufferCache.set(l.path, p), p;
      } catch (c) {
        return console.warn(`[Modern Flash Sound] Failed to load "${l.path}":`, c), null;
      } finally {
        this.pendingFetches.delete(l.path);
      }
    })();
    return this.pendingFetches.set(l.path, u), u;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(a) {
    const l = Object.keys(wu).filter(
      (u) => wu[u].category === a
    );
    await Promise.all(l.map((u) => this.loadSound(u)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(a, l = {}) {
    const u = this.getAudioContext();
    if (!u || this.isMuted()) return null;
    const c = await this.loadSound(a);
    if (!c) return null;
    const f = wu[a], d = this.getCategoryGain(f.category);
    if (!d) return null;
    const m = u.currentTime, p = u.createBufferSource();
    p.buffer = c, p.loop = l.loop ?? !1, l.playbackRate !== void 0 && p.playbackRate.setValueAtTime(l.playbackRate, m);
    const y = u.createGain(), g = Math.max(0, Math.min(1, l.volume ?? 1));
    y.gain.setValueAtTime(g, m);
    let v;
    l.pan !== void 0 && typeof u.createStereoPanner == "function" ? (v = u.createStereoPanner(), v.pan.setValueAtTime(Math.max(-1, Math.min(1, l.pan)), m), p.connect(y), y.connect(v), v.connect(d)) : (p.connect(y), y.connect(d));
    const b = {
      source: p,
      gainNode: y,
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
      var C;
      this.activeInstances.delete(b), (C = l.onEnded) == null || C.call(l);
    }, this.activeInstances.add(b), p.start(m, Math.max(0, l.offset ?? 0)), b;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const a of Array.from(this.activeInstances))
      a.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(a) {
    this.masterVolume = Math.max(0, Math.min(1, a)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(a) {
    if (this.muted = a, Qm(a), typeof window < "u")
      try {
        window.localStorage.setItem(qm, String(a));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(a ? 0 : this.masterVolume, this.audioCtx.currentTime), a || this.getAudioContext(), this.muteListeners.forEach((l) => l(a)), a;
  }
  subscribeMuteChange(a) {
    return this.muteListeners.add(a), () => {
      this.muteListeners.delete(a);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const a = !this.isMuted();
    return this.setMuted(a);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(a, l) {
    const u = this.getCategoryGain(a);
    u && this.audioCtx && u.gain.setValueAtTime(Math.max(0, Math.min(1, l)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return w5;
  }
  getCatalog() {
    return wu;
  }
}
const Vy = new Fy();
function Km(r, a) {
  return Vy.play(r, a);
}
var Yy = hh(), J1 = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var Jm;
function Gy() {
  return Jm || (Jm = 1, (function(r) {
    (function() {
      var a = {}.hasOwnProperty;
      function l() {
        for (var f = "", d = 0; d < arguments.length; d++) {
          var m = arguments[d];
          m && (f = c(f, u(m)));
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
        for (var m in f)
          a.call(f, m) && f[m] && (d = c(d, m));
        return d;
      }
      function c(f, d) {
        return d ? f ? f + " " + d : f + d : f;
      }
      r.exports ? (l.default = l, r.exports = l) : window.classNames = l;
    })();
  })(J1)), J1.exports;
}
var Xy = Gy();
const T5 = /* @__PURE__ */ vf(Xy);
var Oc = { exports: {} }, Lc = { exports: {} }, I1, Im;
function Zy() {
  if (Im) return I1;
  Im = 1;
  var r = 1e3, a = r * 60, l = a * 60, u = l * 24, c = u * 365.25;
  I1 = function(y, g) {
    g = g || {};
    var v = typeof y;
    if (v === "string" && y.length > 0)
      return f(y);
    if (v === "number" && isNaN(y) === !1)
      return g.long ? m(y) : d(y);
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
        var v = parseFloat(g[1]), b = (g[2] || "ms").toLowerCase();
        switch (b) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return v * c;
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
            return v * a;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return v * r;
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
  function d(y) {
    return y >= u ? Math.round(y / u) + "d" : y >= l ? Math.round(y / l) + "h" : y >= a ? Math.round(y / a) + "m" : y >= r ? Math.round(y / r) + "s" : y + "ms";
  }
  function m(y) {
    return p(y, u, "day") || p(y, l, "hour") || p(y, a, "minute") || p(y, r, "second") || y + " ms";
  }
  function p(y, g, v) {
    if (!(y < g))
      return y < g * 1.5 ? Math.floor(y / g) + " " + v : Math.ceil(y / g) + " " + v + "s";
  }
  return I1;
}
var Wm;
function Qy() {
  return Wm || (Wm = 1, (function(r, a) {
    a = r.exports = c.debug = c.default = c, a.coerce = p, a.disable = d, a.enable = f, a.enabled = m, a.humanize = Zy(), a.names = [], a.skips = [], a.formatters = {};
    var l;
    function u(y) {
      var g = 0, v;
      for (v in y)
        g = (g << 5) - g + y.charCodeAt(v), g |= 0;
      return a.colors[Math.abs(g) % a.colors.length];
    }
    function c(y) {
      function g() {
        if (g.enabled) {
          var v = g, b = +/* @__PURE__ */ new Date(), C = b - (l || b);
          v.diff = C, v.prev = l, v.curr = b, l = b;
          for (var T = new Array(arguments.length), S = 0; S < T.length; S++)
            T[S] = arguments[S];
          T[0] = a.coerce(T[0]), typeof T[0] != "string" && T.unshift("%O");
          var E = 0;
          T[0] = T[0].replace(/%([a-zA-Z%])/g, function(U, F) {
            if (U === "%%") return U;
            E++;
            var V = a.formatters[F];
            if (typeof V == "function") {
              var B = T[E];
              U = V.call(v, B), T.splice(E, 1), E--;
            }
            return U;
          }), a.formatArgs.call(v, T);
          var L = g.log || a.log || console.log.bind(console);
          L.apply(v, T);
        }
      }
      return g.namespace = y, g.enabled = a.enabled(y), g.useColors = a.useColors(), g.color = u(y), typeof a.init == "function" && a.init(g), g;
    }
    function f(y) {
      a.save(y), a.names = [], a.skips = [];
      for (var g = (typeof y == "string" ? y : "").split(/[\s,]+/), v = g.length, b = 0; b < v; b++)
        g[b] && (y = g[b].replace(/\*/g, ".*?"), y[0] === "-" ? a.skips.push(new RegExp("^" + y.substr(1) + "$")) : a.names.push(new RegExp("^" + y + "$")));
    }
    function d() {
      a.enable("");
    }
    function m(y) {
      var g, v;
      for (g = 0, v = a.skips.length; g < v; g++)
        if (a.skips[g].test(y))
          return !1;
      for (g = 0, v = a.names.length; g < v; g++)
        if (a.names[g].test(y))
          return !0;
      return !1;
    }
    function p(y) {
      return y instanceof Error ? y.stack || y.message : y;
    }
  })(Lc, Lc.exports)), Lc.exports;
}
var Pm;
function qy() {
  return Pm || (Pm = 1, (function(r, a) {
    a = r.exports = Qy(), a.log = c, a.formatArgs = u, a.save = f, a.load = d, a.useColors = l, a.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : m(), a.colors = [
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
    a.formatters.j = function(p) {
      try {
        return JSON.stringify(p);
      } catch (y) {
        return "[UnexpectedJSONParseError]: " + y.message;
      }
    };
    function u(p) {
      var y = this.useColors;
      if (p[0] = (y ? "%c" : "") + this.namespace + (y ? " %c" : " ") + p[0] + (y ? "%c " : " ") + "+" + a.humanize(this.diff), !!y) {
        var g = "color: " + this.color;
        p.splice(1, 0, g, "color: inherit");
        var v = 0, b = 0;
        p[0].replace(/%[a-zA-Z%]/g, function(C) {
          C !== "%%" && (v++, C === "%c" && (b = v));
        }), p.splice(b, 0, g);
      }
    }
    function c() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function f(p) {
      try {
        p == null ? a.storage.removeItem("debug") : a.storage.debug = p;
      } catch {
      }
    }
    function d() {
      var p;
      try {
        p = a.storage.debug;
      } catch {
      }
      return !p && typeof process < "u" && "env" in process && (p = process.env.DEBUG), p;
    }
    a.enable(d());
    function m() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Oc, Oc.exports)), Oc.exports;
}
var W1, $m;
function Ky() {
  if ($m) return W1;
  $m = 1;
  var r = qy()("jsonp");
  W1 = u;
  var a = 0;
  function l() {
  }
  function u(c, f, d) {
    typeof f == "function" && (d = f, f = {}), f || (f = {});
    var m = f.prefix || "__jp", p = f.name || m + a++, y = f.param || "callback", g = f.timeout != null ? f.timeout : 6e4, v = encodeURIComponent, b = document.getElementsByTagName("script")[0] || document.head, C, T;
    g && (T = setTimeout(function() {
      S(), d && d(new Error("Timeout"));
    }, g));
    function S() {
      C.parentNode && C.parentNode.removeChild(C), window[p] = l, T && clearTimeout(T);
    }
    function E() {
      window[p] && S();
    }
    return window[p] = function(L) {
      r("jsonp got", L), S(), d && d(null, L);
    }, c += (~c.indexOf("?") ? "&" : "?") + y + "=" + v(p), c = c.replace("?&", "?"), r('jsonp req "%s"', c), C = document.createElement("script"), C.src = c, b.parentNode.insertBefore(C, b), E;
  }
  return W1;
}
var Jy = Ky();
const ml = /* @__PURE__ */ vf(Jy);
var Iy = Object.defineProperty, Wy = Object.defineProperties, Py = Object.getOwnPropertyDescriptors, Wc = Object.getOwnPropertySymbols, z5 = Object.prototype.hasOwnProperty, A5 = Object.prototype.propertyIsEnumerable, eh = (r, a, l) => a in r ? Iy(r, a, { enumerable: !0, configurable: !0, writable: !0, value: l }) : r[a] = l, he = (r, a) => {
  for (var l in a || (a = {}))
    z5.call(a, l) && eh(r, l, a[l]);
  if (Wc)
    for (var l of Wc(a))
      A5.call(a, l) && eh(r, l, a[l]);
  return r;
}, ye = (r, a) => Wy(r, Py(a)), qe = (r, a) => {
  var l = {};
  for (var u in r)
    z5.call(r, u) && a.indexOf(u) < 0 && (l[u] = r[u]);
  if (r != null && Wc)
    for (var u of Wc(r))
      a.indexOf(u) < 0 && A5.call(r, u) && (l[u] = r[u]);
  return l;
};
function $y(r, a) {
  return G.Children.map(r, (l) => !G.isValidElement(l) || l.props.fill !== void 0 ? l : G.cloneElement(l, { fill: a }));
}
function pt(r) {
  var a = r, {
    bgStyle: l = {},
    borderRadius: u = 0,
    children: c,
    color: f,
    iconFillColor: d = "white",
    round: m = !1,
    size: p = 64
  } = a, y = qe(a, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const g = $y(c, d);
  return /* @__PURE__ */ x.jsxs("svg", ye(he({ viewBox: "0 0 64 64", width: p, height: p }, y), { children: [
    m ? /* @__PURE__ */ x.jsx("circle", { cx: "32", cy: "32", r: "32", fill: f, style: l }) : /* @__PURE__ */ x.jsx(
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
    g
  ] }));
}
function ev(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#1185FE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class tv extends Error {
  constructor(a) {
    super(a), this.name = "AssertionError";
  }
}
function et(r, a) {
  if (!r)
    throw new tv(a);
}
function Ke(r) {
  const a = Object.entries(r).filter(([, l]) => l != null).map(([l, u]) => `${encodeURIComponent(l)}=${encodeURIComponent(String(u))}`);
  return a.length > 0 ? `?${a.join("&")}` : "";
}
const nv = {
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
}, av = (r) => !!r && (typeof r == "object" || typeof r == "function") && "then" in r && typeof r.then == "function", iv = (r, a) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - r / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - a / 2
}), lv = (r, a) => ({
  top: (window.screen.height - a) / 2,
  left: (window.screen.width - r) / 2
});
function rv(r) {
  var a;
  const l = G.Children.toArray(r);
  if (l.length !== 1)
    return;
  const [u] = l;
  if (G.isValidElement(u))
    return u.props.round ? "50%" : (a = u.props.borderRadius) != null ? a : 0;
}
function E5(r) {
  return G.Children.toArray(r).some((a) => typeof a == "string" ? a.trim().length > 0 : typeof a == "number" ? !0 : G.isValidElement(a) ? E5(a.props.children) : !1);
}
function uv(r, a, l) {
  var u = a, { height: c, width: f } = u, d = qe(u, ["height", "width"]);
  const m = he({
    height: c,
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
    r,
    "",
    Object.keys(m).map((y) => `${y}=${m[y]}`).join(", ")
  );
  if (l) {
    const y = window.setInterval(() => {
      try {
        (p === null || p.closed) && (window.clearInterval(y), l(p));
      } catch (g) {
        console.error(g);
      }
    }, 1e3);
  }
  return p;
}
function it(r) {
  var a = r, {
    "aria-label": l,
    "aria-labelledby": u,
    beforeOnClick: c,
    children: f,
    className: d,
    disabled: m,
    disabledStyle: p = { opacity: 0.6 },
    forwardedRef: y,
    htmlTitle: g,
    networkLink: v,
    networkName: b,
    onClick: C,
    onShareWindowClose: T,
    openShareDialogOnClick: S = !0,
    opts: E,
    resetButtonStyle: L = !0,
    style: U,
    title: F,
    type: V = "button",
    url: B,
    windowHeight: Q = 400,
    windowPosition: k = "windowCenter",
    windowWidth: j = 550
  } = a, q = qe(a, [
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
  const K = rv(f), ne = !l && !u && !E5(f) ? nv[b] : void 0, te = async (ae) => {
    if (m)
      return;
    const Y = v(B, E);
    if (ae.preventDefault(), c) {
      const W = c();
      av(W) && await W;
    }
    if (S) {
      const W = he({
        height: Q,
        width: j
      }, k === "windowCenter" ? iv(j, Q) : lv(j, Q));
      uv(Y, W, T);
    }
    C && C(ae, Y);
  }, I = T5(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!m,
      disabled: !!m
    },
    d
  ), le = he(he(L ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: K,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, U), m && p);
  return /* @__PURE__ */ x.jsx(
    "button",
    ye(he({}, q), {
      "aria-label": l || ne,
      "aria-labelledby": u,
      className: I,
      disabled: m,
      onClick: te,
      ref: y,
      style: le,
      title: g,
      type: V,
      children: f
    })
  );
}
function ov(r, { title: a, separator: l }) {
  return et(r, "bluesky.url"), "https://bsky.app/intent/compose" + Ke({
    text: a ? a + l + r : r
  });
}
const R5 = G.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = qe(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "bluesky",
        networkLink: ov,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
R5.displayName = "BlueskyShareButton";
function cv(r, { subject: a, body: l, separator: u }) {
  return "mailto:" + Ke({ subject: a, body: l ? l + u + r : r });
}
const sv = G.forwardRef(
  (r, a) => {
    var l = r, { body: u, separator: c, subject: f } = l, d = qe(l, ["body", "separator", "subject"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, d), {
        forwardedRef: a,
        networkName: "email",
        networkLink: cv,
        onClick: (m, p) => {
          window.location.href = p;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: f,
          body: u,
          separator: c || " "
        }
      })
    );
  }
);
sv.displayName = "EmailShareButton";
function fv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#0866FF" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function dv(r, { appId: a, redirectUri: l, to: u }) {
  return "https://www.facebook.com/dialog/send" + Ke({
    link: r,
    redirect_uri: l || r,
    app_id: a,
    to: u
  });
}
const mv = G.forwardRef((r, a) => {
  var l = r, { appId: u, redirectUri: c, to: f } = l, d = qe(l, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ x.jsx(
    it,
    ye(he({}, d), {
      forwardedRef: a,
      networkName: "facebookmessenger",
      networkLink: dv,
      opts: {
        appId: u,
        redirectUri: c,
        to: f
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
mv.displayName = "FacebookMessengerShareButton";
function hv(r, { hashtag: a }) {
  return et(r, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + Ke({ u: r, hashtag: a });
}
const M5 = G.forwardRef(
  (r, a) => {
    var l = r, { hashtag: u } = l, c = qe(l, ["hashtag"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "facebook",
        networkLink: hv,
        opts: { hashtag: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
M5.displayName = "FacebookShareButton";
function pv() {
  const r = G.useRef(!1);
  return G.useEffect(() => (r.current = !0, () => {
    r.current = !1;
  }), []), G.useCallback(() => r.current, []);
}
function gv(r) {
  var a = r, {
    children: l = (b) => b,
    className: u,
    getCount: c,
    url: f
  } = a, d = qe(a, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const m = pv(), [p, y] = G.useState(void 0), [g, v] = G.useState(!1);
  return G.useEffect(() => {
    v(!0), c(f, (b) => {
      m() && (y(b), v(!1));
    });
  }, [f]), /* @__PURE__ */ x.jsx("span", ye(he({ className: T5("react-share__ShareCount", u) }, d), { children: !g && p !== void 0 && l(p) }));
}
function hl(r) {
  const a = (l) => /* @__PURE__ */ x.jsx(gv, he({ getCount: r }, l));
  return a.displayName = `ShareCount(${r.name})`, a;
}
function yv(r, a) {
  const l = `https://graph.facebook.com/?id=${r}&fields=og_object{engagement}`;
  ml(l, (u, c) => {
    a(
      !u && c && c.og_object && c.og_object.engagement ? c.og_object.engagement.count : void 0
    );
  });
}
hl(yv);
function vv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#00A4DE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function _v(r, { title: a }) {
  return et(r, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${r}&title=${a}`;
}
const O5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "hatena",
        networkLink: _v,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
O5.displayName = "HatenaShareButton";
function bv(r, a) {
  ml(
    "https://bookmark.hatenaapis.com/count/entry" + Ke({
      url: r
    }),
    (u, c) => {
      a(c ?? void 0);
    }
  );
}
hl(bv);
function xv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#1F1F1F" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function Cv(r, { title: a, description: l }) {
  return et(r, "instapaper.url"), "http://www.instapaper.com/hello2" + Ke({
    url: r,
    title: a,
    description: l
  });
}
const L5 = G.forwardRef(
  (r, a) => {
    var l = r, { description: u, title: c } = l, f = qe(l, ["description", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "instapaper",
        networkLink: Cv,
        opts: {
          title: c,
          description: u
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
L5.displayName = "InstapaperShareButton";
function Sv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#06C755" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function wv(r, { title: a }) {
  return et(r, "line.url"), "https://social-plugins.line.me/lineit/share" + Ke({
    url: r,
    text: a
  });
}
const B5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "line",
        networkLink: wv,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
B5.displayName = "LineShareButton";
function Tv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#0077B5" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function zv(r, { title: a, summary: l, source: u }) {
  return et(r, "linkedin.url"), "https://linkedin.com/shareArticle" + Ke({ url: r, mini: "true", title: a, summary: l, source: u });
}
const D5 = G.forwardRef(
  (r, a) => {
    var l = r, { source: u, summary: c, title: f } = l, d = qe(l, ["source", "summary", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, d), {
        forwardedRef: a,
        networkName: "linkedin",
        networkLink: zv,
        opts: { title: f, summary: c, source: u },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
D5.displayName = "LinkedinShareButton";
function Av(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#00B0EA" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function Ev(r, { title: a, description: l }) {
  return et(r, "livejournal.url"), "https://www.livejournal.com/update.bml" + Ke({
    subject: a,
    event: l
  });
}
const j5 = G.forwardRef(
  (r, a) => {
    var l = r, { description: u, title: c } = l, f = qe(l, ["description", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "livejournal",
        networkLink: Ev,
        opts: {
          title: c,
          description: u
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
j5.displayName = "LivejournalShareButton";
function Rv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#005FF9" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function Mv(r, { title: a, description: l, imageUrl: u }) {
  return et(r, "mailru.url"), "https://connect.mail.ru/share" + Ke({
    url: r,
    title: a,
    description: l,
    image_url: u
  });
}
const N5 = G.forwardRef(
  (r, a) => {
    var l = r, { description: u, imageUrl: c, title: f } = l, d = qe(l, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, d), {
        forwardedRef: a,
        networkName: "mailru",
        networkLink: Mv,
        opts: {
          title: f,
          description: u,
          imageUrl: c
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
N5.displayName = "MailruShareButton";
function Ov(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#FF7700" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function Lv(r, { title: a, description: l, image: u }) {
  return et(r, "ok.url"), "https://connect.ok.ru/offer" + Ke({
    url: r,
    title: a,
    description: l,
    imageUrl: u
  });
}
const k5 = G.forwardRef(
  (r, a) => {
    var l = r, { description: u, image: c, title: f } = l, d = qe(l, ["description", "image", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, d), {
        forwardedRef: a,
        networkName: "ok",
        networkLink: Lv,
        opts: {
          title: f,
          description: u,
          image: c
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
k5.displayName = "OKShareButton";
function Bv(r, a) {
  window.OK || (window.OK = {
    Share: {
      count: function(f, d) {
        var m, p;
        (p = (m = window.OK.callbacks)[f]) == null || p.call(m, d);
      }
    },
    callbacks: []
  });
  const l = "https://connect.ok.ru/dk", u = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(c, f) {
      var d, m;
      const p = c === "" ? 0 : parseInt(c.replace("react-share-", ""), 10);
      (m = (d = window.OK.callbacks)[p]) == null || m.call(d, f === "" ? void 0 : parseInt(f, 10));
    }
  }, window.OK.callbacks.push(a), ml(
    l + Ke({
      "st.cmd": "extLike",
      uid: `react-share-${u}`,
      ref: r
    })
  );
}
hl(Bv);
function Dv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#E60023" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function jv(r, { media: a, description: l, pinId: u }) {
  return u ? `https://pinterest.com/pin/${u}/repin/x/` : (et(r, "pinterest.url"), et(a, "pinterest.media"), "https://pinterest.com/pin/create/button/" + Ke({
    url: r,
    media: a,
    description: l
  }));
}
const H5 = G.forwardRef(
  (r, a) => {
    var l = r, { description: u, media: c, pinId: f } = l, d = qe(l, ["description", "media", "pinId"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, d), {
        forwardedRef: a,
        networkName: "pinterest",
        networkLink: jv,
        opts: {
          media: c,
          description: u,
          pinId: f
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
H5.displayName = "PinterestShareButton";
function Nv(r, a) {
  ml(
    "https://api.pinterest.com/v1/urls/count.json" + Ke({
      url: r
    }),
    (u, c) => {
      a(c ? c.count : void 0);
    }
  );
}
hl(Nv);
function kv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#EF3F56" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Hv(r, { title: a }) {
  return et(r, "pocket.url"), "https://getpocket.com/save" + Ke({
    url: r,
    title: a
  });
}
const U5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "pocket",
        networkLink: Hv,
        opts: { title: u },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
U5.displayName = "PocketShareButton";
function Uv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#FF4500" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function Fv(r, { title: a }) {
  return et(r, "reddit.url"), "https://www.reddit.com/submit" + Ke({
    url: r,
    title: a
  });
}
const F5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "reddit",
        networkLink: Fv,
        opts: { title: u },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
F5.displayName = "RedditShareButton";
function Vv(r, { title: a }) {
  return et(r, "gab.url"), "https://gab.com/compose" + Ke({
    url: r,
    text: a
  });
}
const V5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "gab",
        networkLink: Vv,
        opts: { title: u },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
V5.displayName = "GabShareButton";
function Yv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#00d178" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Gv(r, a) {
  const l = `https://www.reddit.com/api/info.json?limit=1&url=${r}`;
  ml(l, { param: "jsonp" }, (u, c) => {
    a(
      !u && c && c.data && c.data.children.length > 0 && c.data.children[0].data.score ? c.data.children[0].data.score : void 0
    );
  });
}
hl(Gv);
function Xv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#26A5E4" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function Zv(r, { title: a }) {
  return et(r, "telegram.url"), "https://telegram.me/share/url" + Ke({
    url: r,
    text: a
  });
}
const Y5 = G.forwardRef(
  (r, a) => {
    var l = r, { title: u } = l, c = qe(l, ["title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, c), {
        forwardedRef: a,
        networkName: "telegram",
        networkLink: Zv,
        opts: { title: u },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Y5.displayName = "TelegramShareButton";
function Qv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#000000" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function qv(r, { title: a }) {
  return et(r, "threads.url"), "https://threads.net/intent/post" + Ke({
    url: r,
    text: a
  });
}
const G5 = G.forwardRef(
  (r, a) => {
    var l = r, { hashtags: u, related: c, title: f, via: d } = l, m = qe(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, m), {
        forwardedRef: a,
        networkName: "threads",
        networkLink: qv,
        opts: { title: f },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
G5.displayName = "ThreadsShareButton";
function Kv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#36465D" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function Jv(r, {
  title: a,
  caption: l,
  tags: u,
  posttype: c
}) {
  return et(r, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + Ke({
    canonicalUrl: r,
    title: a,
    caption: l,
    tags: u,
    posttype: c
  });
}
const X5 = G.forwardRef(
  (r, a) => {
    var l = r, { caption: u, posttype: c, tags: f, title: d } = l, m = qe(l, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, m), {
        forwardedRef: a,
        networkName: "tumblr",
        networkLink: Jv,
        opts: {
          title: d,
          tags: (f || []).join(","),
          caption: u,
          posttype: c || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
X5.displayName = "TumblrShareButton";
function Iv(r, a) {
  return ml(
    "https://api.tumblr.com/v2/share/stats" + Ke({
      url: r
    }),
    (u, c) => {
      a(!u && c && c.response ? c.response.note_count : void 0);
    }
  );
}
hl(Iv);
function Wv(r, {
  title: a,
  via: l,
  hashtags: u = [],
  related: c = []
}) {
  return et(r, "x.url"), et(Array.isArray(u), "x.hashtags is not an array"), et(Array.isArray(c), "x.related is not an array"), "https://twitter.com/intent/tweet" + Ke({
    url: r,
    text: a,
    via: l,
    hashtags: u.length > 0 ? u.join(",") : void 0,
    related: c.length > 0 ? c.join(",") : void 0
  });
}
const Z5 = G.forwardRef(
  (r, a) => {
    var l = r, { hashtags: u, related: c, title: f, via: d } = l, m = qe(l, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, m), {
        forwardedRef: a,
        networkName: "twitter",
        networkLink: Wv,
        opts: {
          hashtags: u,
          title: f,
          via: d,
          related: c
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Z5.displayName = "XShareButton";
const Q5 = G.forwardRef((r, a) => /* @__PURE__ */ x.jsx(Z5, ye(he({}, r), { ref: a })));
Q5.displayName = "TwitterShareButton";
function Pv(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#7360F2" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function $v(r, { title: a, separator: l }) {
  return et(r, "viber.url"), "viber://forward" + Ke({
    text: a ? a + l + r : r
  });
}
const q5 = G.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = qe(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "viber",
        networkLink: $v,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
q5.displayName = "ViberShareButton";
function e_(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#0077FF" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function t_(r, { title: a, image: l, noParse: u, noVkLinks: c }) {
  return et(r, "vk.url"), "https://vk.com/share.php" + Ke({
    url: r,
    title: a,
    image: l,
    noparse: u ? 1 : 0,
    no_vk_links: c ? 1 : 0
  });
}
const K5 = G.forwardRef(
  (r, a) => {
    var l = r, { image: u, noParse: c, noVkLinks: f, title: d } = l, m = qe(l, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, m), {
        forwardedRef: a,
        networkName: "vk",
        networkLink: t_,
        opts: {
          title: d,
          image: u,
          noParse: c,
          noVkLinks: f
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
K5.displayName = "VKShareButton";
function n_(r, a) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (c, f) => {
      var d, m;
      return (m = (d = window.VK.callbacks) == null ? void 0 : d[c]) == null ? void 0 : m.call(d, f);
    }
  }, window.VK.callbacks = [];
  const l = "https://vk.com/share.php", u = window.VK.callbacks.length;
  return window.VK.callbacks.push(a), ml(
    l + Ke({
      act: "count",
      index: u,
      url: r
    })
  );
}
hl(n_);
function a_(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#E6162D" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function i_(r, { title: a, image: l }) {
  return et(r, "weibo.url"), "http://service.weibo.com/share/share.php" + Ke({
    url: r,
    title: a,
    pic: l
  });
}
const J5 = G.forwardRef(
  (r, a) => {
    var l = r, { image: u, title: c } = l, f = qe(l, ["image", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "weibo",
        networkLink: i_,
        opts: {
          title: c,
          image: u
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
J5.displayName = "WeiboShareButton";
function l_(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#25D366" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function r_(r, { title: a, separator: l }) {
  return et(r, "whatsapp.url"), "https://api.whatsapp.com/send" + Ke({
    text: a ? a + l + r : r
  });
}
const I5 = G.forwardRef(
  (r, a) => {
    var l = r, { separator: u, title: c } = l, f = qe(l, ["separator", "title"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "whatsapp",
        networkLink: r_,
        opts: {
          title: c,
          separator: u || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
I5.displayName = "WhatsappShareButton";
function u_(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#4526CE" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function o_(r, { quote: a, hashtag: l }) {
  return et(r, "workplace.url"), "https://work.facebook.com/sharer.php" + Ke({
    u: r,
    quote: a,
    hashtag: l
  });
}
const W5 = G.forwardRef(
  (r, a) => {
    var l = r, { hashtag: u, quote: c } = l, f = qe(l, ["hashtag", "quote"]);
    return /* @__PURE__ */ x.jsx(
      it,
      ye(he({}, f), {
        forwardedRef: a,
        networkName: "workplace",
        networkLink: o_,
        opts: {
          quote: c,
          hashtag: u
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
W5.displayName = "WorkplaceShareButton";
function c_(r) {
  return /* @__PURE__ */ x.jsx(pt, ye(he({ color: "#000000" }, r), { children: /* @__PURE__ */ x.jsx("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const s_ = "Modern Flash", f_ = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", d_ = "/modern-flash-og.png", Ff = "https://modern-flash.pro", m_ = (r) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", r), () => window.removeEventListener("popstate", r)), h_ = () => typeof window < "u" ? window.location.href : Ff, p_ = () => Ff, P5 = [
  {
    name: "WhatsApp",
    Button: I5,
    Icon: l_,
    getProps: (r, a) => ({ url: r, title: a, separator: " - " })
  },
  {
    name: "Facebook",
    Button: M5,
    Icon: fv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Twitter",
    Button: Q5,
    Icon: c_,
    getProps: (r, a, l) => ({ url: r, title: `${a} - ${l}` })
  },
  {
    name: "LinkedIn",
    Button: D5,
    Icon: Tv,
    getProps: (r, a, l) => ({ url: r, title: a, summary: l })
  },
  {
    name: "Reddit",
    Button: F5,
    Icon: Uv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Telegram",
    Button: Y5,
    Icon: Xv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Bluesky",
    Button: R5,
    Icon: ev,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Threads",
    Button: G5,
    Icon: Qv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Pinterest",
    Button: H5,
    Icon: Dv,
    getProps: (r, a, l, u) => ({ url: r, media: u, description: a })
  },
  {
    name: "Pocket",
    Button: U5,
    Icon: kv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Tumblr",
    Button: X5,
    Icon: Kv,
    getProps: (r, a, l) => ({ url: r, title: a, caption: l })
  },
  {
    name: "Line",
    Button: B5,
    Icon: Sv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Viber",
    Button: q5,
    Icon: Pv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "VK",
    Button: K5,
    Icon: e_,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, image: u })
  },
  {
    name: "Weibo",
    Button: J5,
    Icon: a_,
    getProps: (r, a, l, u) => ({ url: r, title: a, image: u })
  },
  {
    name: "Workplace",
    Button: W5,
    Icon: u_,
    getProps: (r, a) => ({ url: r, quote: a })
  },
  {
    name: "Hatena",
    Button: O5,
    Icon: vv,
    getProps: (r, a) => ({ url: r, title: a })
  },
  {
    name: "Instapaper",
    Button: L5,
    Icon: xv,
    getProps: (r, a, l) => ({ url: r, title: a, description: l })
  },
  {
    name: "LiveJournal",
    Button: j5,
    Icon: Av,
    getProps: (r, a, l) => ({ url: r, title: a, description: l })
  },
  {
    name: "Mail.ru",
    Button: N5,
    Icon: Rv,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, imageUrl: u })
  },
  {
    name: "OK",
    Button: k5,
    Icon: Ov,
    getProps: (r, a, l, u) => ({ url: r, title: a, description: l, image: u })
  },
  {
    name: "Gab",
    Button: V5,
    Icon: Yv,
    getProps: (r, a) => ({ url: r, title: a })
  }
], g_ = P5.slice(0, 4), y_ = P5.slice(4);
function v_(r, a) {
  if (/^https?:\/\//i.test(r)) return r;
  try {
    const l = new URL(a);
    return new URL(r, l.origin).toString();
  } catch {
    return r;
  }
}
function __(r) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(r) : new Promise((a, l) => {
    try {
      const u = document.createElement("textarea");
      u.value = r, u.style.position = "fixed", u.style.opacity = "0", document.body.appendChild(u), u.select(), document.execCommand("copy"), document.body.removeChild(u), a();
    } catch (u) {
      l(u);
    }
  });
}
function b_({
  isOpen: r,
  onClose: a,
  url: l,
  title: u = s_,
  description: c = f_,
  image: f
}) {
  var F;
  const [d, m] = G.useState(!1), [p, y] = G.useState(!1), g = G.useRef(null), v = G.useSyncExternalStore(m_, h_, p_), b = l || v || Ff, C = typeof document < "u" && ((F = document.querySelector('meta[property="og:image"]')) == null ? void 0 : F.getAttribute("content")) || void 0, T = f || C || d_, S = v_(T, b), E = (() => {
    try {
      return new URL(b).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (G.useEffect(() => {
    if (!r) return;
    const V = (B) => {
      B.key === "Escape" && (B.stopPropagation(), a());
    };
    return window.addEventListener("keydown", V, !0), () => {
      window.removeEventListener("keydown", V, !0);
    };
  }, [r, a]), G.useEffect(() => () => {
    g.current !== null && window.clearTimeout(g.current);
  }, []), !r || typeof document > "u")
    return null;
  const L = async () => {
    try {
      await __(b), m(!0), g.current !== null && window.clearTimeout(g.current), g.current = window.setTimeout(() => {
        m(!1);
      }, 2e3);
    } catch {
    }
  }, U = ({ name: V, Button: B, Icon: Q, getProps: k }) => {
    const j = k(b, u, c, S);
    return /* @__PURE__ */ x.jsx(
      B,
      {
        ...j,
        className: "pd-share-network-btn",
        onClick: () => a(),
        children: /* @__PURE__ */ x.jsxs(
          "div",
          {
            title: `Share to ${V}`,
            "aria-label": `Share to ${V}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ x.jsx(Q, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ x.jsx("span", { style: { fontSize: "13px", fontWeight: 700 }, children: V })
            ]
          }
        )
      },
      V
    );
  };
  return Yy.createPortal(
    /* @__PURE__ */ x.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (V) => {
          V.target === V.currentTarget && a();
        },
        children: [
          /* @__PURE__ */ x.jsx("style", { children: `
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
          background: #213fd4;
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
          /* @__PURE__ */ x.jsxs("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ x.jsxs(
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
                  /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ x.jsx(
                      "div",
                      {
                        style: {
                          color: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ x.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ x.jsx("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ x.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ x.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ x.jsx("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: "#ffffff" }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: a,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ x.jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ x.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ x.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ x.jsxs("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ x.jsxs(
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
                      /* @__PURE__ */ x.jsxs(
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
                            /* @__PURE__ */ x.jsx(
                              "img",
                              {
                                src: T,
                                alt: u,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ x.jsxs(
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
                                  /* @__PURE__ */ x.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ x.jsx("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ x.jsx("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ x.jsx("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                            background: "rgba(15, 23, 42, 0.9)"
                          },
                          children: [
                            /* @__PURE__ */ x.jsx(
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
                            /* @__PURE__ */ x.jsx("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: u }),
                            c && /* @__PURE__ */ x.jsx("p", { style: { margin: "4px 0 0", fontSize: "11px", color: "#cbd5e1", lineHeight: 1.4 }, children: c })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: L,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ x.jsx(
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
                          children: d ? /* @__PURE__ */ x.jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ x.jsx("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ x.jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ x.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ x.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ x.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ x.jsx("span", { style: { fontSize: "13px", fontWeight: 700, color: "#ffffff" }, children: d ? "Link Copied!" : "Copy Link" }),
                          d && /* @__PURE__ */ x.jsx(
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
                        /* @__PURE__ */ x.jsx(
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
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                g_.map(U),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => y((V) => !V),
                    "aria-expanded": p,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ x.jsx("span", { children: p ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ x.jsx(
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
                          children: /* @__PURE__ */ x.jsx("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                p && /* @__PURE__ */ x.jsx("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: y_.map(U) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function x_({ size: r = 20 }) {
  return /* @__PURE__ */ x.jsxs(
    "svg",
    {
      width: r,
      height: r,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ x.jsx("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ x.jsx("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ x.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ x.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const th = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, C_ = G.forwardRef(function({
  size: a = "md",
  onClick: l,
  ariaLabel: u = "Share",
  disabled: c = !1,
  className: f,
  style: d,
  soundEnabled: m = !0,
  url: p,
  title: y,
  description: g,
  image: v,
  tone: b = "light"
}, C) {
  const [T, S] = G.useState(!1), [E, L] = G.useState(!1), [U, F] = G.useState(!1), [V, B] = G.useState(!1), Q = th[a] ?? th.md, k = T || E, j = b === "dark" ? "#0F172A" : "#FFFFFF", q = b === "dark" ? "#0F172A" : "#FFFFFF", K = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: Q.dimension,
    height: Q.dimension,
    minWidth: Q.dimension,
    minHeight: Q.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: k ? "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: k ? "#000000" : "transparent",
    color: k ? "#FFFFFF" : j,
    boxShadow: k ? "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: E ? "scale(0.97)" : k ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: c ? "not-allowed" : "pointer",
    opacity: c ? 0.4 : 1,
    outline: U ? `2px solid ${q}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, ne = () => {
    if (!c && (S(!0), m))
      try {
        Km("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, te = (I) => {
    if (!c) {
      if (m)
        try {
          Km("ui/click-01", { volume: 0.35 });
        } catch {
        }
      l ? l(I) : B(!0);
    }
  };
  return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsx(
      "button",
      {
        ref: C,
        type: "button",
        "aria-label": u,
        title: u,
        disabled: c,
        className: `flash-share-btn ${f ?? ""}`.trim(),
        style: K,
        onClick: c ? void 0 : te,
        onMouseEnter: ne,
        onMouseLeave: () => {
          S(!1), L(!1);
        },
        onMouseDown: () => !c && L(!0),
        onMouseUp: () => !c && L(!1),
        onFocus: () => F(!0),
        onBlur: () => {
          F(!1), L(!1);
        },
        children: /* @__PURE__ */ x.jsx(x_, { size: Q.iconSize })
      }
    ),
    !l && /* @__PURE__ */ x.jsx(
      b_,
      {
        isOpen: V,
        onClose: () => B(!1),
        url: p,
        title: y,
        description: g,
        image: v
      }
    )
  ] });
}), S_ = "InfoDice", w_ = [{ id: "face-1", face: 1, chipLabel: "ChipLabel1", title: "Title1", subtitle: "Subtitle1: Short summary for face 1.", body: "Body1: Replace this copy with the main details for face 1." }, { id: "face-2", face: 2, chipLabel: "ChipLabel2", title: "Title2", subtitle: "Subtitle2: Short summary for face 2.", body: "Body2: Replace this copy with the main details for face 2." }, { id: "face-3", face: 3, chipLabel: "ChipLabel3", title: "Title3", subtitle: "Subtitle3: Short summary for face 3.", body: "Body3: Replace this copy with the main details for face 3." }, { id: "face-4", face: 4, chipLabel: "ChipLabel4", title: "Title4", subtitle: "Subtitle4: Short summary for face 4.", body: "Body4: Replace this copy with the main details for face 4." }, { id: "face-5", face: 5, chipLabel: "ChipLabel5", title: "Title5", subtitle: "Subtitle5: Short summary for face 5.", body: "Body5: Replace this copy with the main details for face 5." }, { id: "face-6", face: 6, chipLabel: "ChipLabel6", title: "Title6", subtitle: "Subtitle6: Short summary for face 6.", body: "Body6: Replace this copy with the main details for face 6." }], nh = {
  appName: S_,
  faces: w_
}, $5 = {
  appName: nh.appName,
  faces: nh.faces
};
function e6(r) {
  return r.faces.map((a) => ({
    id: a.id,
    title: a.title,
    wLabel: a.chipLabel,
    question: a.title,
    product: r.appName,
    subheader: a.subtitle,
    body: a.body,
    image: a.icon,
    bgHex: r.backgroundColor ?? "#3858E9"
  }));
}
const hr = e6(
  $5
), P1 = Math.PI / 180, t6 = [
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
], T_ = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, z_ = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, A_ = E_({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function il(r, a) {
  return { x: r.x + a.x, y: r.y + a.y, z: r.z + a.z };
}
function Tu(r, a) {
  return { x: r.x - a.x, y: r.y - a.y, z: r.z - a.z };
}
function $1(r, a) {
  return { x: r.x * a, y: r.y * a, z: r.z * a };
}
function ah(r, a) {
  return r.x * a.x + r.y * a.y + r.z * a.z;
}
function E_(r) {
  const a = Math.hypot(r.x, r.y, r.z);
  return a === 0 ? { x: 0, y: 0, z: -1 } : { x: r.x / a, y: r.y / a, z: r.z / a };
}
function Ou(r, a) {
  const l = a.rx * P1, u = a.ry * P1, c = a.rz * P1, f = Math.cos(l), d = Math.sin(l), m = Math.cos(u), p = Math.sin(u), y = Math.cos(c), g = Math.sin(c), v = r.y * f - r.z * d, b = r.y * d + r.z * f, C = r.x, T = C * m + b * p, S = -C * p + b * m, E = v, L = T * y - E * g, U = T * g + E * y;
  return { x: L, y: U, z: S };
}
function ll(r, a) {
  const l = Math.max(1, a.distance + r.z), u = a.focalLength / l;
  return {
    x: a.cx + r.x * u,
    y: a.cy + r.y * u
  };
}
function Pc(r, a, l) {
  return {
    x: r.x + (a.x - r.x) * l,
    y: r.y + (a.y - r.y) * l
  };
}
function R_(r, a = 0.14) {
  const l = Math.max(0, Math.min(0.35, a));
  if (l === 0) {
    const [f, d, m, p] = r;
    return `M${f.x.toFixed(2)},${f.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${m.x.toFixed(2)},${m.y.toFixed(2)} L${p.x.toFixed(2)},${p.y.toFixed(2)} Z`;
  }
  const u = r.map((f, d) => {
    const m = r[(d + 3) % 4], p = r[(d + 1) % 4];
    return {
      curr: f,
      inPt: Pc(f, m, l),
      outPt: Pc(f, p, l)
    };
  }), c = [
    `M${u[0].outPt.x.toFixed(2)},${u[0].outPt.y.toFixed(2)}`
  ];
  for (let f = 1; f <= 4; f++) {
    const d = u[f % 4];
    c.push(`L${d.inPt.x.toFixed(2)},${d.inPt.y.toFixed(2)}`), c.push(
      `Q${d.curr.x.toFixed(2)},${d.curr.y.toFixed(2)} ${d.outPt.x.toFixed(2)},${d.outPt.y.toFixed(2)}`
    );
  }
  return c.push("Z"), c.join(" ");
}
function ih(r, a) {
  const l = r.x - a.x, u = r.y - a.y;
  return l * l + u * u;
}
function M_(r, a = 0.14) {
  const l = Math.max(0, Math.min(0.35, a));
  if (l === 0 || r.length < 2)
    return [];
  const u = /* @__PURE__ */ new Map();
  for (const f of r)
    for (let d = 0; d < 4; d++) {
      const m = f.corners[d], p = f.corners[(d + 3) % 4], y = f.corners[(d + 1) % 4], g = `${Math.round(m.x * 10)},${Math.round(m.y * 10)}`, v = {
        face: f,
        curr: m,
        inPt: Pc(m, p, l),
        outPt: Pc(m, y, l)
      }, b = u.get(g);
      b ? b.push(v) : u.set(g, [v]);
    }
  const c = [];
  for (const [f, d] of u.entries())
    if (d.length === 2) {
      const [m, p] = d, y = [m.inPt, m.outPt], g = [p.inPt, p.outPt];
      let v = 0, b = 0, C = 1 / 0;
      for (let U = 0; U < 2; U++)
        for (let F = 0; F < 2; F++) {
          const V = ih(y[U], g[F]);
          V < C && (C = V, v = U, b = F);
        }
      const T = y[v], S = y[1 - v], E = g[1 - b], L = m.curr;
      c.push({
        key: `bevel-2-${f}`,
        path: `M${S.x.toFixed(2)},${S.y.toFixed(2)} Q${L.x.toFixed(2)},${L.y.toFixed(2)} ${E.x.toFixed(2)},${E.y.toFixed(2)} L${T.x.toFixed(2)},${T.y.toFixed(2)} Z`,
        lightIntensity: (m.face.lightIntensity + p.face.lightIntensity) / 2,
        primaryFaceId: p.face.id
      });
    } else if (d.length >= 3) {
      const m = [];
      for (const p of d)
        for (const y of [p.inPt, p.outPt])
          m.some((g) => ih(g, y) < 1) || m.push(y);
      if (m.length >= 3) {
        const [p, y, g] = m, v = d.reduce((b, C) => b + C.face.lightIntensity, 0) / d.length;
        c.push({
          key: `bevel-3-${f}`,
          path: `M${p.x.toFixed(2)},${p.y.toFixed(2)} L${y.x.toFixed(2)},${y.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} Z`,
          lightIntensity: v,
          primaryFaceId: d[d.length - 1].face.id
        });
      }
    }
  return c;
}
function O_({
  halfSize: r,
  rotation: a,
  camera: l = z_,
  lightDir: u = A_,
  offset: c = { x: 0, y: 0, z: 0 },
  cornerRatio: f = 0.14
}) {
  const d = { x: 0, y: 0, z: -l.distance }, m = [];
  for (const p of t6) {
    const y = Ou(p.normal, a), g = Ou(p.u, a), v = Ou(p.v, a), b = il(
      $1(Ou(p.center, a), r),
      c
    ), C = Tu(d, b);
    if (!(ah(y, C) > 0))
      continue;
    const S = $1(g, r), E = $1(v, r), L = Tu(Tu(b, S), E), U = Tu(il(b, S), E), F = il(il(b, S), E), V = il(Tu(b, S), E), B = ll(L, l), Q = ll(U, l), k = ll(F, l), j = ll(V, l), q = ll(b, l), K = ll(il(b, S), l), ne = ll(il(b, E), l), te = (K.x - q.x) / 50, I = (K.y - q.y) / 50, le = (ne.x - q.x) / 50, ae = (ne.y - q.y) / 50, Y = q.x - 50 * te - 50 * le, W = q.y - 50 * I - 50 * ae, ie = `matrix(${te.toFixed(4)}, ${I.toFixed(4)}, ${le.toFixed(4)}, ${ae.toFixed(4)}, ${Y.toFixed(2)}, ${W.toFixed(2)})`, ue = `${B.x.toFixed(2)},${B.y.toFixed(2)} ${Q.x.toFixed(2)},${Q.y.toFixed(2)} ${k.x.toFixed(2)},${k.y.toFixed(2)} ${j.x.toFixed(2)},${j.y.toFixed(2)}`, ve = [B, Q, k, j], We = R_(ve, f), Be = ah(y, u), Ot = Math.max(0.84, Math.min(1, 0.9 + Be * 0.14));
    m.push({
      id: p.id,
      corners: ve,
      pointsString: ue,
      roundedPath: We,
      center: q,
      depth: b.z,
      normal: y,
      lightIntensity: Ot,
      svgMatrix: ie,
      visible: !0
    });
  }
  return m.sort((p, y) => y.depth - p.depth), m;
}
function lh(r) {
  let a = "front", l = 1 / 0;
  for (const u of t6) {
    const c = Ou(u.normal, r);
    c.z < l && (l = c.z, a = u.id);
  }
  return a;
}
function rh(r, a) {
  const l = r.replace("#", "").trim(), u = l.length === 3 ? l.split("").map((p) => p + p).join("") : l;
  if (!/^[0-9a-fA-F]{6}$/.test(u))
    return r;
  const c = (p) => Math.max(0, Math.min(255, Math.round(p))), f = c(parseInt(u.slice(0, 2), 16) * a), d = c(parseInt(u.slice(2, 4), 16) * a), m = c(parseInt(u.slice(4, 6), 16) * a);
  return `rgb(${f}, ${d}, ${m})`;
}
const zn = ({ card: r, ...a }, l) => /* @__PURE__ */ x.jsx("svg", { ...a, viewBox: "0 0 15 25", children: l });
function uh(r) {
  let a = "#000000", l = "A";
  const { card: u } = r;
  switch (u && (u.color && (a = u.color), u.rank && (l = u.rank)), l) {
    case "A":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return zn(
        r,
        /* @__PURE__ */ x.jsxs("g", { fill: a, children: [
          /* @__PURE__ */ x.jsx("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ x.jsx("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return zn(
        r,
        /* @__PURE__ */ x.jsxs("g", { fill: a, children: [
          /* @__PURE__ */ x.jsx("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ x.jsx("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ x.jsx("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return zn(
        r,
        /* @__PURE__ */ x.jsx("g", { fill: a, children: /* @__PURE__ */ x.jsx("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const Bc = ({ card: r, ...a }, l) => /* @__PURE__ */ x.jsx("svg", { ...a, viewBox: "0 0 512 512", children: l });
function L_(r) {
  let a = "#000000", l = "S";
  const { card: u } = r;
  switch (u && (u.color && (a = u.color), u.suit && (l = u.suit)), l) {
    case "S":
      return Bc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return Bc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return Bc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return Bc(
        r,
        /* @__PURE__ */ x.jsx(
          "path",
          {
            fill: a,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const B_ = {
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
}, D_ = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, j_ = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, N_ = {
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
function Dc({
  suit: r,
  color: a,
  x: l,
  y: u,
  size: c,
  invert: f = !1
}) {
  const d = r === "S" !== f, m = l + c / 2, p = u + c / 2;
  return /* @__PURE__ */ x.jsx("g", { transform: d ? `rotate(180 ${m} ${p})` : void 0, children: /* @__PURE__ */ x.jsx(
    L_,
    {
      card: { rank: "A", suit: r, color: a },
      x: l,
      y: u,
      width: c,
      height: c
    }
  ) });
}
function gf({
  faceId: r,
  value: a,
  lightIntensity: l,
  pipColor: u
}) {
  if (typeof a == "object" && a !== null) {
    if (a.render)
      return /* @__PURE__ */ x.jsx(x.Fragment, { children: a.render({ faceId: r, lightIntensity: l, pipColor: a.pipColor ?? u }) });
    const m = a.color ?? u ?? "#0F172A";
    return /* @__PURE__ */ x.jsxs("g", { children: [
      /* @__PURE__ */ x.jsx(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: m,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      a.label && /* @__PURE__ */ x.jsx(
        "text",
        {
          x: "50",
          y: a.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: m,
          fontSize: a.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: a.label
        }
      ),
      a.sublabel && /* @__PURE__ */ x.jsx(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: m,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: a.sublabel
        }
      )
    ] });
  }
  if (typeof a == "number") {
    const m = B_[a], p = a === 1, y = u ?? (p ? "#DC2626" : "#0F172A"), g = p ? 13.5 : 8.5;
    return /* @__PURE__ */ x.jsx("g", { children: m.map(([v, b], C) => /* @__PURE__ */ x.jsxs("g", { children: [
      /* @__PURE__ */ x.jsx("circle", { cx: v, cy: b, r: g, fill: y }),
      /* @__PURE__ */ x.jsx(
        "circle",
        {
          cx: v - g * 0.25,
          cy: b - g * 0.25,
          r: g * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, C)) });
  }
  const c = j_[a], f = u ?? c.accent, d = { rank: a, suit: c.suit, color: f };
  return /* @__PURE__ */ x.jsxs("g", { children: [
    /* @__PURE__ */ x.jsx(uh, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ x.jsx(Dc, { suit: c.suit, color: f, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ x.jsxs("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ x.jsx(uh, { card: d, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ x.jsx(Dc, { suit: c.suit, color: f, x: 10.75, y: 28.5, size: 10 })
    ] }),
    a === "A" && /* @__PURE__ */ x.jsx(Dc, { suit: c.suit, color: f, x: 24, y: 24, size: 52 }),
    (a === "K" || a === "Q" || a === "J") && /* @__PURE__ */ x.jsx("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ x.jsx(
      "path",
      {
        d: D_[a],
        fill: f,
        fillRule: "nonzero"
      }
    ) }),
    (a === "9" || a === "10") && /* @__PURE__ */ x.jsx("g", { children: N_[a].map((m, p) => /* @__PURE__ */ x.jsx(
      Dc,
      {
        suit: c.suit,
        color: f,
        x: m.x,
        y: m.y,
        size: 12,
        invert: m.invert
      },
      p
    )) })
  ] });
}
const jc = 320, k_ = 74, oh = 0.14, ch = [
  "front",
  "right",
  "back",
  "left",
  "top",
  "bottom"
], H_ = {
  front: hr[0],
  right: hr[1],
  top: hr[2],
  bottom: hr[3],
  left: hr[4],
  back: hr[5]
}, sh = {
  front: 1,
  right: 2,
  top: 3,
  bottom: 4,
  left: 5,
  back: 6
}, n6 = G.forwardRef(
  ({
    mode: r,
    autoSpin: a,
    isRolling: l,
    speed: u = 1,
    size: c = "min(340px, 72vw, 56dvh)",
    interactive: f = !0,
    decorative: d = !1,
    cards: m,
    onDieClick: p,
    onRollComplete: y
  }, g) => {
    const v = G.useId(), b = G.useMemo(
      () => m && m.length >= 6 ? {
        front: m[0],
        right: m[1],
        top: m[2],
        bottom: m[3],
        left: m[4],
        back: m[5]
      } : H_,
      [m]
    ), C = G.useRef({
      rx: -22,
      ry: 32,
      rz: 0,
      scale: 0.96,
      liftY: 0
    }), [T, S] = G.useState({
      ...C.current
    }), E = G.useRef(null), L = G.useRef({
      active: !1,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: !1
    }), U = G.useRef({
      vx: 0.28,
      vy: 0.42,
      vz: 0.14,
      phase: Math.random() * Math.PI * 2
    }), F = G.useCallback(() => {
      S({ ...C.current });
    }, []);
    G.useEffect(() => {
      if (!a || l || Sa())
        return;
      const I = (le, ae) => {
        if (L.current.active) return;
        const Y = Math.min(ae, 50) / 16.667, W = U.current;
        W.phase += 8e-3 * Y * u;
        const ie = W.vx + Math.sin(W.phase * 1.1) * 0.14, ue = W.vy + Math.cos(W.phase * 0.7) * 0.18, ve = W.vz + Math.sin(W.phase * 0.5) * 0.08;
        C.current.rx += ie * Y * u, C.current.ry += ue * Y * u, C.current.rz += ve * Y * u, F();
      };
      return Fe.ticker.add(I), () => {
        Fe.ticker.remove(I);
      };
    }, [a, l, u, F]);
    const V = G.useCallback(() => {
      var ce;
      (ce = E.current) == null || ce.kill();
      const I = ch[Math.floor(Math.random() * ch.length)], le = T_[I], ae = b[I];
      if (Sa()) {
        C.current.rx = le.rx, C.current.ry = le.ry, C.current.rz = le.rz, C.current.liftY = 0, C.current.scale = 1, F(), y == null || y(ae, I);
        return;
      }
      const Y = C.current, W = (Math.floor(Math.random() * 2) + 3) * 360, ie = (Math.floor(Math.random() * 2) + 3) * 360, ue = Math.random() > 0.5 ? 1 : -1, ve = Math.random() > 0.5 ? 1 : -1, We = (Se, Ee, Re, fe) => {
        const pe = (Se % 360 + 360) % 360, gt = (Ee % 360 + 360) % 360 - pe;
        return Se + gt + Re * fe;
      }, Be = We(Y.rx, le.rx, W, ue), Ot = We(Y.ry, le.ry, ie, ve), z = We(Y.rz, le.rz, 360, ue), J = 1.85 / Math.max(0.25, u), de = Fe.timeline({
        onUpdate: F,
        onComplete: () => {
          Y.rx = le.rx, Y.ry = le.ry, Y.rz = le.rz, Y.liftY = 0, Y.scale = 1, F(), y == null || y(ae, I);
        }
      });
      de.to(
        Y,
        {
          liftY: -28,
          scale: 1.08,
          duration: J * 0.35,
          ease: "power2.out"
        },
        0
      ).to(
        Y,
        {
          liftY: 0,
          scale: 1,
          duration: J * 0.65,
          ease: "bounce.out"
        },
        J * 0.35
      ).to(
        Y,
        {
          rx: Be,
          ry: Ot,
          rz: z,
          duration: J,
          ease: "power3.out"
        },
        0
      ), E.current = de;
    }, [b, y, u, F]);
    G.useImperativeHandle(
      g,
      () => ({
        roll: V,
        getFrontCard: () => b[lh(C.current)]
      }),
      [V, b]
    ), G.useEffect(() => () => {
      var I;
      (I = E.current) == null || I.kill();
    }, []);
    const B = (I) => {
      L.current = {
        active: !0,
        pointerId: I.pointerId,
        startX: I.clientX,
        startY: I.clientY,
        lastX: I.clientX,
        lastY: I.clientY,
        moved: !1
      }, I.currentTarget.setPointerCapture(I.pointerId);
    }, Q = (I) => {
      if (!L.current.active || L.current.pointerId !== I.pointerId)
        return;
      const le = I.clientX - L.current.lastX, ae = I.clientY - L.current.lastY;
      Math.hypot(
        I.clientX - L.current.startX,
        I.clientY - L.current.startY
      ) > 6 && (L.current.moved = !0), L.current.lastX = I.clientX, L.current.lastY = I.clientY, L.current.moved && (C.current.ry -= le * 0.65, C.current.rx += ae * 0.65, F());
    }, k = (I) => {
      if (!L.current.active || L.current.pointerId !== I.pointerId)
        return;
      const le = !L.current.moved;
      L.current.active = !1, I.currentTarget.hasPointerCapture(I.pointerId) && I.currentTarget.releasePointerCapture(I.pointerId), le && (p == null || p());
    }, j = G.useMemo(
      () => O_({
        halfSize: k_ * T.scale,
        rotation: T,
        camera: {
          focalLength: 540,
          distance: 420,
          cx: jc / 2,
          cy: jc / 2 - 10
        },
        offset: { x: 0, y: T.liftY, z: 0 },
        cornerRatio: oh
      }),
      [T]
    ), q = G.useMemo(
      () => M_(j, oh),
      [j]
    ), K = G.useMemo(() => lh(T), [T]), ne = b[K], te = G.useMemo(
      () => Object.values(b).some((I) => !!I.image),
      [b]
    );
    return /* @__PURE__ */ x.jsxs(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${jc} ${jc}`,
        role: d ? void 0 : "img",
        "aria-hidden": d || void 0,
        "aria-label": d ? void 0 : `3D Die showing ${sh[K]} (${ne.title}). Click to open info panel.`,
        onPointerDown: f ? B : void 0,
        onPointerMove: f ? Q : void 0,
        onPointerUp: f ? k : void 0,
        onPointerCancel: f ? k : void 0,
        style: {
          width: c,
          height: c,
          touchAction: f ? "none" : "auto",
          cursor: f ? p ? "pointer" : "grab" : "inherit",
          pointerEvents: f ? "auto" : "none",
          overflow: "visible",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTapHighlightColor: "transparent",
          WebkitTouchCallout: "none",
          outline: "none"
        },
        children: [
          !te && q.length > 0 && /* @__PURE__ */ x.jsx("g", { children: q.map((I) => {
            const le = rh(
              "#FFFFFF",
              0.82 + I.lightIntensity * 0.18
            );
            return /* @__PURE__ */ x.jsx(
              "path",
              {
                d: I.path,
                fill: le,
                stroke: le,
                strokeWidth: 0.75,
                strokeLinejoin: "round"
              },
              I.key
            );
          }) }),
          /* @__PURE__ */ x.jsx("g", { children: j.map((I) => {
            const le = b[I.id], ae = rh(
              "#FFFFFF",
              0.85 + I.lightIntensity * 0.15
            ), Y = `${v}-face-${I.id}`;
            return /* @__PURE__ */ x.jsx("g", { children: le.image ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
              /* @__PURE__ */ x.jsx("defs", { children: /* @__PURE__ */ x.jsx("clipPath", { id: Y, children: /* @__PURE__ */ x.jsx("path", { d: I.roundedPath }) }) }),
              /* @__PURE__ */ x.jsx("g", { clipPath: `url(#${Y})`, children: /* @__PURE__ */ x.jsx("g", { transform: I.svgMatrix, children: /* @__PURE__ */ x.jsx(
                "image",
                {
                  href: le.image,
                  x: 0,
                  y: 0,
                  width: 100,
                  height: 100,
                  preserveAspectRatio: "xMidYMid slice"
                }
              ) }) }),
              /* @__PURE__ */ x.jsx(
                "path",
                {
                  d: I.roundedPath,
                  fill: "none",
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              )
            ] }) : /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
              /* @__PURE__ */ x.jsx(
                "path",
                {
                  d: I.roundedPath,
                  fill: ae,
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ x.jsx("g", { transform: I.svgMatrix, children: /* @__PURE__ */ x.jsx(
                gf,
                {
                  faceId: I.id,
                  value: sh[I.id],
                  lightIntensity: I.lightIntensity
                }
              ) })
            ] }) }, I.id);
          }) })
        ]
      }
    );
  }
);
n6.displayName = "DieStage";
const a6 = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "M12 20h9" }),
      /* @__PURE__ */ x.jsx("path", { d: "M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" })
    ]
  }
), zu = ({
  value: r,
  label: a,
  isEditing: l,
  onStartEdit: u,
  onCancel: c,
  onSave: f,
  multiline: d = !1,
  maxLength: m = 200,
  allowEmpty: p = !0,
  containerStyle: y,
  renderDisplay: g
}) => {
  const [v, b] = G.useState(r), [C, T] = G.useState(!1);
  G.useEffect(() => {
    l && (b(r), T(!1));
  }, [l, r]);
  const S = v !== r && (p || v.trim().length > 0), E = async () => {
    if (!(!S || C)) {
      T(!0);
      try {
        await f(v.trim()) && c();
      } finally {
        T(!1);
      }
    }
  };
  return l ? /* @__PURE__ */ x.jsxs(
    "div",
    {
      onClick: (L) => L.stopPropagation(),
      style: {
        display: "flex",
        flexDirection: d ? "column" : "row",
        alignItems: d ? "stretch" : "center",
        justifyContent: "center",
        gap: "6px",
        width: "100%",
        maxWidth: "100%",
        ...y
      },
      children: [
        d ? /* @__PURE__ */ x.jsx(
          "textarea",
          {
            "aria-label": a,
            value: v,
            maxLength: m,
            rows: 3,
            autoFocus: !0,
            disabled: C,
            onChange: (L) => b(L.target.value),
            onKeyDown: (L) => {
              L.key === "Escape" && (L.preventDefault(), L.stopPropagation(), c());
            },
            style: {
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              lineHeight: 1.4,
              fontFamily: "inherit",
              resize: "vertical",
              boxSizing: "border-box"
            }
          }
        ) : /* @__PURE__ */ x.jsx(
          "input",
          {
            type: "text",
            "aria-label": a,
            value: v,
            maxLength: m,
            autoFocus: !0,
            disabled: C,
            onChange: (L) => b(L.target.value),
            onKeyDown: (L) => {
              L.key === "Escape" ? (L.preventDefault(), L.stopPropagation(), c()) : L.key === "Enter" && (L.preventDefault(), L.stopPropagation(), E());
            },
            style: {
              flex: 1,
              minWidth: "80px",
              padding: "4px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              fontFamily: "inherit",
              boxSizing: "border-box"
            }
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "div",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: d ? "flex-end" : "center",
              gap: "4px",
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ x.jsx(
                "button",
                {
                  type: "button",
                  disabled: !S || C,
                  onClick: () => void E(),
                  style: {
                    padding: "4px 10px",
                    borderRadius: "7px",
                    border: "none",
                    backgroundColor: S && !C ? "#15868F" : "#CBD5E1",
                    color: S && !C ? "#FFFFFF" : "#64748B",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: S && !C ? "pointer" : "not-allowed"
                  },
                  children: C ? "Saving..." : "Save"
                }
              ),
              /* @__PURE__ */ x.jsx(
                "button",
                {
                  type: "button",
                  disabled: C,
                  "aria-label": `Cancel editing ${a}`,
                  onClick: c,
                  style: {
                    padding: "4px 8px",
                    borderRadius: "7px",
                    border: "1px solid rgba(15, 23, 42, 0.16)",
                    backgroundColor: "#F8FAFC",
                    color: "#475569",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: C ? "not-allowed" : "pointer"
                  },
                  children: "Cancel"
                }
              )
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ x.jsxs(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        maxWidth: "100%",
        ...y
      },
      children: [
        /* @__PURE__ */ x.jsx(
          "button",
          {
            type: "button",
            "aria-label": `Edit ${a}`,
            title: `Edit ${a}`,
            onClick: (L) => {
              L.stopPropagation(), u();
            },
            style: {
              width: "22px",
              height: "22px",
              padding: 0,
              flexShrink: 0,
              borderRadius: "6px",
              border: "1px solid rgba(15, 23, 42, 0.16)",
              backgroundColor: "#F8FAFC",
              color: "#475569",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            },
            children: /* @__PURE__ */ x.jsx(a6, {})
          }
        ),
        g(r)
      ]
    }
  );
}, en = 512, U_ = /* @__PURE__ */ new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "link",
  "meta"
]);
function F_(r) {
  var d;
  if (typeof DOMParser > "u" || typeof XMLSerializer > "u")
    return null;
  const l = new DOMParser().parseFromString(r, "image/svg+xml"), u = l.querySelector("parsererror"), c = l.documentElement;
  if (u || !c || c.tagName.toLowerCase() !== "svg")
    return null;
  const f = (m) => {
    const p = Array.from(m.children);
    for (const y of p) {
      if (U_.has(y.tagName.toLowerCase())) {
        y.remove();
        continue;
      }
      f(y);
    }
    for (const y of Array.from(m.attributes)) {
      const g = y.name.toLowerCase(), v = y.value.trim().toLowerCase();
      if (g.startsWith("on")) {
        m.removeAttribute(y.name);
        continue;
      }
      (g === "href" || g === "xlink:href" || g === "src") && (v.startsWith("javascript:") || v.startsWith("data:text/html")) && m.removeAttribute(y.name);
    }
  };
  if (f(c), c.getAttribute("xmlns") || c.setAttribute("xmlns", "http://www.w3.org/2000/svg"), !c.getAttribute("width") || !c.getAttribute("height")) {
    const m = (d = c.getAttribute("viewBox")) == null ? void 0 : d.trim().split(/[\s,]+/), p = m && m.length === 4 ? Number(m[2]) : NaN, y = m && m.length === 4 ? Number(m[3]) : NaN;
    c.getAttribute("width") || c.setAttribute("width", Number.isFinite(p) && p > 0 ? String(p) : String(en)), c.getAttribute("height") || c.setAttribute("height", Number.isFinite(y) && y > 0 ? String(y) : String(en));
  }
  return new XMLSerializer().serializeToString(c);
}
function V_(r) {
  return r.type === "image/svg+xml" || r.name.toLowerCase().endsWith(".svg");
}
const Y_ = ({
  file: r,
  faceNumber: a,
  isUploading: l = !1,
  onCancel: u,
  onConfirm: c
}) => {
  const f = G.useRef(null), d = G.useRef(null), m = G.useRef(null), [p, y] = G.useState(null), [g, v] = G.useState(!1), [b, C] = G.useState(1), [T, S] = G.useState({ x: 0, y: 0 });
  G.useEffect(() => {
    let B = !1, Q = null;
    v(!1), y(null), C(1), S({ x: 0, y: 0 }), d.current = null;
    async function k() {
      try {
        if (V_(r)) {
          const q = await r.text(), K = F_(q);
          if (!K)
            throw new Error("Invalid or unsafe SVG file.");
          Q = URL.createObjectURL(
            new Blob([K], { type: "image/svg+xml;charset=utf-8" })
          );
        } else
          Q = URL.createObjectURL(r);
        if (B) return;
        const j = new Image();
        j.onload = () => {
          B || (d.current = j, v(!0));
        }, j.onerror = () => {
          B || y("Could not decode this image file.");
        }, j.src = Q;
      } catch (j) {
        B || y(j.message || "Failed to load image.");
      }
    }
    return k(), () => {
      B = !0, Q && URL.revokeObjectURL(Q);
    };
  }, [r]);
  const E = G.useCallback(() => {
    const B = f.current, Q = d.current;
    if (!B || !Q) return;
    const k = B.getContext("2d");
    if (!k) return;
    const j = Q.naturalWidth || en, q = Q.naturalHeight || en, ne = Math.max(en / j, en / q) * b, te = j * ne, I = q * ne, le = Math.max(0, (te - en) / 2), ae = Math.max(0, (I - en) / 2), Y = Math.max(-le, Math.min(le, T.x)), W = Math.max(-ae, Math.min(ae, T.y));
    k.clearRect(0, 0, en, en), k.imageSmoothingEnabled = !0, k.imageSmoothingQuality = "high", k.drawImage(
      Q,
      (en - te) / 2 + Y,
      (en - I) / 2 + W,
      te,
      I
    );
  }, [T.x, T.y, b]);
  G.useEffect(() => {
    g && E();
  }, [g, E]);
  const L = (B) => {
    !g || l || (B.currentTarget.setPointerCapture(B.pointerId), m.current = {
      startX: B.clientX,
      startY: B.clientY,
      origX: T.x,
      origY: T.y
    });
  }, U = (B) => {
    if (!m.current || !f.current) return;
    const Q = f.current.getBoundingClientRect(), k = Q.width > 0 ? en / Q.width : 1, j = (B.clientX - m.current.startX) * k, q = (B.clientY - m.current.startY) * k;
    S({
      x: m.current.origX + j,
      y: m.current.origY + q
    });
  }, F = () => {
    m.current = null;
  }, V = async () => {
    const B = f.current;
    if (!B || !g || l) return;
    E();
    let Q = "image/webp", k = "webp", j = await new Promise(
      (K) => B.toBlob((ne) => K(ne), "image/webp", 0.85)
    );
    if (j || (Q = "image/png", k = "png", j = await new Promise(
      (K) => B.toBlob((ne) => K(ne), "image/png")
    )), !j) {
      y("Failed to render 512px image.");
      return;
    }
    const q = new File([j], `face-${a}.${k}`, {
      type: Q
    });
    await c(q);
  };
  return /* @__PURE__ */ x.jsxs(
    "div",
    {
      role: "dialog",
      "aria-label": `Create square face ${a} image`,
      onClick: (B) => B.stopPropagation(),
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 25,
        borderRadius: "14px",
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        padding: "clamp(14px, 2.6vw, 24px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        boxSizing: "border-box"
      },
      children: [
        /* @__PURE__ */ x.jsxs("div", { style: { textAlign: "center" }, children: [
          /* @__PURE__ */ x.jsxs("div", { style: { fontSize: "14px", fontWeight: 700, color: "#0F172A" }, children: [
            "Dice Face ",
            a,
            " Preview (512 × 512)"
          ] }),
          /* @__PURE__ */ x.jsx("div", { style: { fontSize: "11.5px", color: "#64748B", marginTop: "2px" }, children: "Drag to frame and zoom into a square" })
        ] }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            style: {
              width: "clamp(164px, 34vh, 210px)",
              height: "clamp(164px, 34vh, 210px)",
              padding: 0,
              overflow: "hidden",
              borderRadius: "16px",
              backgroundColor: "transparent",
              border: "2px solid rgba(15, 23, 42, 0.16)",
              boxShadow: "0 8px 20px rgba(15, 23, 42, 0.12)",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            },
            children: p ? /* @__PURE__ */ x.jsx(
              "div",
              {
                style: {
                  fontSize: "12px",
                  color: "#DC2626",
                  textAlign: "center",
                  padding: "8px"
                },
                children: p
              }
            ) : /* @__PURE__ */ x.jsx(
              "canvas",
              {
                ref: f,
                width: en,
                height: en,
                onPointerDown: L,
                onPointerMove: U,
                onPointerUp: F,
                onPointerCancel: F,
                style: {
                  width: "100%",
                  height: "100%",
                  cursor: g ? "grab" : "wait",
                  touchAction: "none",
                  backgroundColor: "transparent"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "label",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              width: "100%",
              maxWidth: "220px",
              fontSize: "12px",
              color: "#475569",
              fontWeight: 600
            },
            children: [
              /* @__PURE__ */ x.jsx("span", { children: "Zoom" }),
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  type: "range",
                  min: 1,
                  max: 3,
                  step: 0.05,
                  value: b,
                  disabled: !g || l,
                  onChange: (B) => C(Number(B.target.value)),
                  style: { flex: 1, accentColor: "#15868F" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              disabled: !g || !!p || l,
              onClick: () => void V(),
              style: {
                padding: "7px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: g && !p && !l ? "#15868F" : "#CBD5E1",
                color: g && !p && !l ? "#FFFFFF" : "#64748B",
                fontSize: "13px",
                fontWeight: 600,
                cursor: g && !p && !l ? "pointer" : "not-allowed"
              },
              children: l ? "Saving..." : "Save 512px Face"
            }
          ),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              disabled: l,
              onClick: u,
              style: {
                padding: "7px 12px",
                borderRadius: "8px",
                border: "1px solid rgba(15, 23, 42, 0.16)",
                backgroundColor: "#F8FAFC",
                color: "#475569",
                fontSize: "13px",
                fontWeight: 600,
                cursor: l ? "not-allowed" : "pointer"
              },
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
};
function fh() {
  var l;
  if (typeof window > "u" || typeof document > "u")
    return "dark";
  const r = document.documentElement, a = r.getAttribute("data-theme");
  return a === "light" || a === "dark" ? a : r.classList.contains("dark") ? "dark" : (l = window.matchMedia) != null && l.call(window, "(prefers-color-scheme: light)").matches ? "light" : "dark";
}
const dh = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "4" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "8.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "15.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "12", cy: "12", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "8.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ x.jsx("circle", { cx: "15.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" })
    ]
  }
), ef = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
      /* @__PURE__ */ x.jsx("path", { d: "M12 9v4" }),
      /* @__PURE__ */ x.jsx("path", { d: "M12 17h.01" })
    ]
  }
), G_ = () => /* @__PURE__ */ x.jsxs(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ x.jsx("path", { d: "M18 6 6 18" }),
      /* @__PURE__ */ x.jsx("path", { d: "m6 6 12 12" })
    ]
  }
), X_ = ({
  width: r = "100%",
  height: a = "100%",
  mode: l,
  theme: u,
  initialState: c = "unrolled",
  speed: f = 1,
  config: d,
  isLoading: m = !1,
  onConfigSave: p,
  onFaceIconUpload: y,
  onRestart: g,
  fingerprint: v,
  onStateChange: b,
  onCardSelect: C,
  onComplete: T,
  shareRightOffset: S,
  className: E = "",
  style: L
}) => {
  const [U, F] = G.useState(null), V = d ?? U ?? $5, B = G.useMemo(() => e6(V), [V]), [Q, k] = G.useState(fh), j = l ?? u ?? Q, q = j === "dark", [K, ne] = G.useState(c), [te, I] = G.useState(null), [le, ae] = G.useState(null);
  G.useEffect(() => {
    ae(null), ce(null);
  }, [te]);
  const [Y, W] = G.useState(0), [ie, ue] = G.useState(!1), [ve, We] = G.useState(!1), [Be, Ot] = G.useState(!1), [z, J] = G.useState(!1), [de, ce] = G.useState(null), Se = G.useRef(null), [Ee, Re] = G.useState(
    v === void 0 ? "resolving..." : null
  ), [fe, pe] = G.useState(
    v !== void 0
  );
  G.useEffect(() => {
    if (v !== void 0) {
      pe(!0);
      return;
    }
    let P = !1;
    pe(!1);
    async function re() {
      try {
        const Te = await (await Hy.load()).get();
        if (P) return;
        const be = Te.visitorId;
        if (Re(be), d === void 0)
          try {
            const lt = await fetch(`/api/infodice?id=${encodeURIComponent(be)}`);
            if (lt.ok && !P) {
              const an = await lt.json();
              !P && an.config && F(an.config);
            }
          } catch {
          }
      } catch {
        P || Re("unavailable");
      } finally {
        P || pe(!0);
      }
    }
    return re(), () => {
      P = !0;
    };
  }, [v, d]);
  const Dn = fe && !m, gt = v !== void 0 ? v : Ee, Ta = G.useRef(null), tn = G.useRef(null), st = G.useRef([]), Ve = G.useRef(null), Qt = G.useRef(null), In = G.useRef(null), nn = G.useRef(null), ra = G.useRef(!1), pl = G.useRef(null), jn = G.useRef(null), za = G.useRef(null), ua = G.useRef(!1);
  G.useEffect(() => {
    var Te, be;
    if (l || u || typeof window > "u") return;
    const P = () => k(fh()), re = new MutationObserver(P);
    re.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"]
    });
    const $ = (Te = window.matchMedia) == null ? void 0 : Te.call(window, "(prefers-color-scheme: light)");
    return (be = $ == null ? void 0 : $.addEventListener) == null || be.call($, "change", P), () => {
      var lt;
      re.disconnect(), (lt = $ == null ? void 0 : $.removeEventListener) == null || lt.call($, "change", P);
    };
  }, [l, u]), G.useEffect(() => {
    b == null || b(K);
  }, [K, b]), G.useEffect(() => () => {
    var P, re;
    (P = za.current) == null || P.kill(), (re = nn.current) == null || re.kill();
  }, []), G.useEffect(() => {
    var re;
    if (te === null || !In.current) return;
    const P = In.current;
    if ((re = nn.current) == null || re.kill(), ra.current = !1, Fe.killTweensOf(P), Sa()) {
      Fe.set(P, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    Fe.fromTo(
      P,
      { opacity: 0, scale: 0.94, y: 8 },
      { opacity: 1, scale: 1, y: 0, duration: 0.28 / Math.max(0.25, f), ease: "back.out(1.3)" }
    );
  }, [te, f]), G.useEffect(() => {
    if (K !== "unrolled") return;
    const P = tn.current, re = st.current.filter(($) => $ !== null);
    if (re.length !== 0) {
      if (Fe.killTweensOf(re), Fe.set(re, {
        opacity: 1,
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        borderRadius: "14px"
      }), Sa()) {
        P && Fe.set(P, { opacity: 1 });
        return;
      }
      P && Fe.fromTo(
        P,
        { opacity: 0 },
        { opacity: 1, duration: 0.25 / Math.max(0.25, f), ease: "power2.out" }
      ), Fe.fromTo(
        re,
        { scale: 0.88, y: 14 },
        {
          scale: 1,
          y: 0,
          duration: 0.36 / Math.max(0.25, f),
          ease: "back.out(1.25)",
          stagger: 0.035,
          clearProps: "transform"
        }
      );
    }
  }, [K, f]);
  const Li = G.useCallback(
    (P, re) => {
      W(re), I(re), C == null || C(P.id);
    },
    [C]
  ), Aa = G.useCallback(() => {
    var re;
    if (ra.current) return;
    const P = In.current;
    if (!P || Sa()) {
      (re = nn.current) == null || re.kill(), ra.current = !1, I(null);
      return;
    }
    ra.current = !0, Fe.killTweensOf(P), nn.current = Fe.to(P, {
      opacity: 0,
      scale: 0.92,
      y: 10,
      duration: 0.2 / Math.max(0.25, f),
      ease: "power2.in",
      onComplete: () => {
        ra.current = !1, nn.current = null, I(null);
      }
    });
  }, [f]);
  G.useEffect(() => {
    if (K !== "unrolled" || te === null || typeof document > "u")
      return;
    const P = (re) => {
      const $ = In.current;
      $ && ($.contains(re.target) || Aa());
    };
    return document.addEventListener("pointerdown", P), () => {
      document.removeEventListener("pointerdown", P);
    };
  }, [K, te, Aa]);
  const oa = G.useCallback(() => {
    var to;
    if (K === "wrapping" || K === "die" || K === "rolling")
      return;
    I(null), ue(!1);
    const P = tn.current, re = st.current.filter((yl) => yl !== null);
    if (!P || re.length === 0 || Sa()) {
      ua.current = !0, ue(!0), ne("rolling");
      return;
    }
    ne("wrapping"), (to = za.current) == null || to.kill();
    const Te = (P.parentElement ?? P).getBoundingClientRect(), be = 0.62 / Math.max(0.25, f), lt = typeof window < "u" ? Math.min(340, window.innerWidth * 0.72, window.innerHeight * 0.56) : 280, an = lt * 0.62, Ja = Te.left + Te.width / 2, ft = Te.top + Te.height / 2 - 32 - 10 / 320 * lt, Me = an * 0.48, Yt = [
      { ox: -Me * 0.42, oy: Me * 0.22, rx: -18, ry: 28, rz: 0, z: Me, opacity: 1 },
      { ox: Me * 0.82, oy: Me * 0.14, rx: -18, ry: 72, rz: 0, z: Me * 0.25, opacity: 0.88 },
      { ox: Me * 0.42, oy: -Me * 0.22, rx: 18, ry: -48, rz: 0, z: -Me * 0.6, opacity: 0.42 },
      { ox: -Me * 0.82, oy: -Me * 0.14, rx: -18, ry: -58, rz: 0, z: Me * 0.25, opacity: 0.88 },
      { ox: 0, oy: -Me * 0.85, rx: 58, ry: 0, rz: 24, z: Me * 0.3, opacity: 0.9 },
      { ox: 0, oy: Me * 0.85, rx: -58, ry: 0, rz: -24, z: -Me * 0.3, opacity: 0.55 }
    ], Lt = Fe.timeline({
      onComplete: () => {
        ua.current = !0, ue(!0), ne("rolling");
      }
    });
    re.forEach((yl, no) => {
      const Wn = yl.getBoundingClientRect(), vl = Wn.left + Wn.width / 2, _l = Wn.top + Wn.height / 2, Kt = Yt[no % Yt.length], bl = Ja + Kt.ox - vl, Bi = ft + Kt.oy - _l, ao = Wn.width > 0 ? Math.max(0.95, Math.min(1.35, an / Wn.width)) : 1.05;
      Lt.to(
        yl,
        {
          transformPerspective: 900,
          x: bl,
          y: Bi,
          z: Kt.z,
          scale: ao,
          rotationX: Kt.rx,
          rotationY: Kt.ry,
          rotationZ: Kt.rz,
          borderRadius: "18px",
          opacity: Kt.opacity,
          duration: be,
          ease: "power3.in"
        },
        no * 0.025
      );
    }), Lt.to(
      re,
      {
        opacity: 0,
        duration: be * 0.32,
        ease: "power2.in"
      },
      be * 0.88
    ), za.current = Lt;
  }, [K, f, T]);
  G.useEffect(() => {
    if (K !== "rolling" || !ua.current) return;
    const P = requestAnimationFrame(() => {
      ua.current && jn.current && (ua.current = !1, jn.current.roll());
    });
    return () => cancelAnimationFrame(P);
  }, [K]), G.useEffect(() => {
    K !== "die" && K !== "rolling" || !Qt.current || (Fe.killTweensOf(Qt.current), Fe.set(Qt.current, { opacity: 1, scale: 1, y: 0, clearProps: "transform,opacity" }));
  }, [K, ie]);
  const zr = G.useCallback(() => {
    var Te, be;
    if (ie) return;
    const P = ((Te = jn.current) == null ? void 0 : Te.getFrontCard()) ?? B[0], re = B.findIndex((lt) => lt.id === P.id), $ = re >= 0 ? re : 0;
    (be = za.current) == null || be.kill(), ue(!1), W($), ne("unrolled"), I($), C == null || C(P.id);
  }, [B, ie, C]), gl = G.useCallback(() => {
    var P;
    (P = za.current) == null || P.kill(), ue(!1), I(null), W(0), ne("unrolled");
  }, []), Ar = G.useCallback(() => {
    var P;
    K !== "die" && K !== "rolling" || (ne("rolling"), ue(!0), (P = jn.current) == null || P.roll());
  }, [K]), $u = G.useCallback(() => {
    ue(!1);
  }, []), Ea = G.useCallback(
    async (P, re) => {
      if (te === null) return !1;
      const $ = P === "appName" ? { ...V, appName: re } : {
        ...V,
        faces: V.faces.map(
          (Te, be) => be === te ? { ...Te, [P]: re } : Te
        )
      };
      if (p) {
        const Te = await p($);
        return Te && d === void 0 && F($), Te;
      }
      if (!gt || gt === "resolving..." || gt === "unavailable")
        return F($), !0;
      try {
        const Te = await fetch("/api/infodice", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: gt, config: $ })
        });
        if (!Te.ok) return !1;
        const be = await Te.json();
        return F(be.config ?? $), !0;
      } catch {
        return !1;
      }
    },
    [V, d, p, te, gt]
  ), Er = G.useCallback(
    (P) => {
      var $;
      const re = ($ = P.target.files) == null ? void 0 : $[0];
      P.target.value = "", !(!re || te === null) && ce(re);
    },
    [te]
  ), Rr = G.useCallback(
    async (P) => {
      if (te === null) return;
      const re = te + 1;
      We(!0);
      try {
        if (y) {
          const lt = await y(re, P);
          lt && d === void 0 && F({
            ...V,
            faces: V.faces.map(
              (an, Ja) => Ja === te ? { ...an, icon: lt } : an
            )
          }), ce(null);
          return;
        }
        if (!gt || gt === "resolving..." || gt === "unavailable")
          return;
        const $ = new FormData();
        $.append("id", gt), $.append("face", String(re)), $.append("file", P);
        const Te = await fetch("/api/infodice/upload", {
          method: "POST",
          body: $
        });
        if (!Te.ok) return;
        const be = await Te.json();
        be.config ? F(be.config) : be.iconUrl && F({
          ...V,
          faces: V.faces.map(
            (lt, an) => an === te ? { ...lt, icon: be.iconUrl } : lt
          )
        }), ce(null);
      } finally {
        We(!1);
      }
    },
    [V, d, y, te, gt]
  ), is = G.useCallback(async () => {
    if (!Be) {
      Ot(!0);
      try {
        g ? await g() : gt && gt !== "resolving..." && gt !== "unavailable" && await fetch(
          `/api/infodice?id=${encodeURIComponent(gt)}`,
          { method: "DELETE" }
        ).catch(() => {
        }), F(null), I(null), ae(null), ce(null), J(!1), T == null || T();
      } finally {
        Ot(!1);
      }
    }
  }, [Be, T, g, gt]);
  G.useEffect(() => {
    const P = (re) => {
      var Ja;
      if (re.defaultPrevented) return;
      const $ = re.target;
      if ($ instanceof HTMLElement && ($.tagName === "INPUT" || $.tagName === "TEXTAREA" || $.isContentEditable))
        return;
      const Te = typeof window < "u" && window.innerWidth >= 640 ? 3 : 2, be = B.length, lt = be + 1, an = (ft) => {
        var Me, Yt;
        W(ft), ft < be ? (Me = st.current[ft]) == null || Me.focus() : (Yt = Ve.current) == null || Yt.focus();
      };
      if (re.key === "Escape") {
        z ? (re.preventDefault(), Be || J(!1)) : K === "unrolled" && te !== null ? (re.preventDefault(), Aa()) : K === "rolling" ? (re.preventDefault(), ue(!1), ne("die")) : K === "die" && (re.preventDefault(), gl());
        return;
      }
      if (re.key === "Enter") {
        if (((Ja = document.activeElement) == null ? void 0 : Ja.closest('[data-role="stage-controls"]')) !== null) return;
        if (K === "die" || K === "rolling") {
          re.preventDefault(), Ar();
          return;
        }
        if (K === "unrolled")
          if (re.preventDefault(), te !== null)
            Aa();
          else {
            const Me = Y < be ? Y : 0, Yt = B[Me] ?? B[0];
            Li(Yt, Me);
          }
        return;
      }
      if (K === "unrolled" && te === null) {
        let ft = null;
        re.key === "ArrowRight" ? ft = (Y + 1) % lt : re.key === "ArrowLeft" ? ft = (Y - 1 + lt) % lt : re.key === "ArrowDown" ? Y < be ? ft = Y + Te < be ? Y + Te : be : ft = 0 : re.key === "ArrowUp" && (Y >= be ? ft = be - 1 : Y - Te >= 0 ? ft = Y - Te : ft = be), ft !== null && (re.preventDefault(), an(ft));
      }
    };
    return window.addEventListener("keydown", P), () => window.removeEventListener("keydown", P);
  }, [
    B,
    Y,
    Aa,
    Li,
    Be,
    te,
    z,
    K,
    gl,
    Ar
  ]);
  const eo = V.backgroundColor ?? Ru.palette.primary, qt = "#F8FAFC";
  return Dn ? /* @__PURE__ */ x.jsxs(
    "div",
    {
      ref: Ta,
      className: `flash-info-dice ${E}`.trim(),
      role: "region",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        width: r,
        height: a,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(14px, 2.5vh, 24px)",
        backgroundColor: eo,
        color: qt,
        overflow: "hidden",
        padding: "clamp(12px, 2.5vh, 24px) 16px",
        boxSizing: "border-box",
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTapHighlightColor: "transparent",
        WebkitTouchCallout: "none",
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
        ...L
      },
      children: [
        /* @__PURE__ */ x.jsx("style", { children: `
        .flash-info-dice,
        .flash-info-dice * {
          -webkit-tap-highlight-color: transparent;
          -webkit-touch-callout: none;
        }
        .flash-info-dice-grid-wrap {
          position: relative;
          width: 100%;
          max-width: min(460px, 86vw);
        }
        .flash-info-dice-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (min-width: 640px) {
          .flash-info-dice-grid-wrap {
            max-width: min(600px, 68dvh);
          }
          .flash-info-dice-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }
        }
        .flash-info-dice-card:focus-visible {
          outline: 3px solid #15868F;
          outline-offset: 3px;
        }
      ` }),
        /* @__PURE__ */ x.jsx(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "clamp(12px, 2vh, 20px)",
              right: S ?? "clamp(12px, 2vw, 24px)",
              zIndex: 36,
              display: "flex",
              justifyContent: "flex-end"
            },
            children: /* @__PURE__ */ x.jsx(
              C_,
              {
                size: "fat",
                tone: "light",
                title: "InfoDice",
                description: "Interactive 3D InfoDice and unrolled card grid on Modern Flash.",
                image: "/info-dice-og.png"
              }
            )
          }
        ),
        /* @__PURE__ */ x.jsxs(
          "main",
          {
            style: {
              flex: 1,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              minHeight: 0
            },
            children: [
              (K === "unrolled" || K === "wrapping") && /* @__PURE__ */ x.jsx(
                "div",
                {
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ x.jsxs("div", { className: "flash-info-dice-grid-wrap", children: [
                    /* @__PURE__ */ x.jsx(
                      "nav",
                      {
                        ref: tn,
                        "aria-label": "Six Dice Faces",
                        className: "flash-info-dice-grid",
                        children: B.map((P, re) => {
                          const $ = Y === re;
                          return /* @__PURE__ */ x.jsx(
                            "button",
                            {
                              ref: (be) => {
                                st.current[re] = be;
                              },
                              type: "button",
                              className: "flash-info-dice-card",
                              "aria-label": `${P.question} (${P.title}): ${P.subheader}`,
                              onMouseEnter: (be) => {
                                W(re), ju(be.currentTarget);
                              },
                              onMouseLeave: (be) => ku(be.currentTarget),
                              onPointerDown: (be) => Nu(be.currentTarget),
                              onFocus: () => W(re),
                              onClick: (be) => {
                                Fc(be.currentTarget), Li(P, re);
                              },
                              style: {
                                position: "relative",
                                width: "100%",
                                aspectRatio: "1 / 1",
                                minHeight: "44px",
                                padding: P.image ? 0 : "10%",
                                borderRadius: "14px",
                                overflow: P.image ? "hidden" : void 0,
                                border: P.image ? $ ? "2px solid #15868F" : "none" : K === "wrapping" ? "2px solid #FFFFFF" : $ ? "2px solid #15868F" : `2px solid ${q ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.16)"}`,
                                backgroundColor: P.image ? "transparent" : "#FFFFFF",
                                boxShadow: $ ? "0 0 0 2px rgba(21, 134, 143, 0.35)" : "0 8px 20px rgba(0, 0, 0, 0.22)",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxSizing: "border-box",
                                willChange: "transform"
                              },
                              children: P.image ? /* @__PURE__ */ x.jsx(
                                "img",
                                {
                                  src: P.image,
                                  alt: P.title,
                                  draggable: !1,
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    pointerEvents: "none"
                                  }
                                }
                              ) : /* @__PURE__ */ x.jsx(
                                "svg",
                                {
                                  viewBox: "0 0 100 100",
                                  "aria-hidden": "true",
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    pointerEvents: "none"
                                  },
                                  children: /* @__PURE__ */ x.jsx(
                                    gf,
                                    {
                                      faceId: "front",
                                      value: re + 1,
                                      lightIntensity: 1
                                    }
                                  )
                                }
                              )
                            },
                            P.id
                          );
                        })
                      }
                    ),
                    K === "unrolled" && te !== null && (() => {
                      const P = B[te] ?? B[0], re = te + 1;
                      return /* @__PURE__ */ x.jsxs(
                        "article",
                        {
                          ref: In,
                          "aria-label": P.question,
                          style: {
                            position: "absolute",
                            inset: 0,
                            zIndex: 15,
                            borderRadius: "14px",
                            backgroundColor: "#FFFFFF",
                            color: "#0F172A",
                            border: "2px solid rgba(15, 23, 42, 0.14)",
                            boxShadow: "0 14px 34px rgba(0, 0, 0, 0.28)",
                            padding: "clamp(16px, 3vw, 28px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            gap: "12px",
                            boxSizing: "border-box",
                            overflow: "hidden"
                          },
                          children: [
                            /* @__PURE__ */ x.jsx(
                              "input",
                              {
                                ref: Se,
                                type: "file",
                                accept: "image/*,.svg",
                                "aria-label": `Upload image file for face ${re}`,
                                onChange: Er,
                                style: { display: "none" }
                              }
                            ),
                            /* @__PURE__ */ x.jsxs(
                              "button",
                              {
                                type: "button",
                                disabled: ve,
                                "aria-label": `Upload image for face ${re}`,
                                title: ve ? "Uploading..." : "Upload face image",
                                onMouseEnter: ($) => ju($.currentTarget),
                                onMouseLeave: ($) => ku($.currentTarget),
                                onPointerDown: ($) => Nu($.currentTarget),
                                onClick: ($) => {
                                  var Te;
                                  $.stopPropagation(), Fc($.currentTarget), (Te = Se.current) == null || Te.click();
                                },
                                style: {
                                  position: "relative",
                                  width: "92px",
                                  height: "92px",
                                  padding: P.image ? 0 : "8px",
                                  borderRadius: "16px",
                                  backgroundColor: P.image ? "transparent" : "#F8FAFC",
                                  border: "1.5px solid rgba(15, 23, 42, 0.16)",
                                  boxShadow: "0 4px 10px rgba(15, 23, 42, 0.1)",
                                  boxSizing: "border-box",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  marginTop: "clamp(-20px, -2.5vh, -10px)",
                                  marginBottom: "clamp(6px, 1.5vh, 12px)",
                                  cursor: ve ? "wait" : "pointer",
                                  opacity: ve ? 0.65 : 1,
                                  willChange: "transform"
                                },
                                children: [
                                  P.image ? /* @__PURE__ */ x.jsx(
                                    "img",
                                    {
                                      src: P.image,
                                      alt: P.title,
                                      draggable: !1,
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "14px",
                                        pointerEvents: "none"
                                      }
                                    }
                                  ) : /* @__PURE__ */ x.jsx(
                                    "svg",
                                    {
                                      viewBox: "0 0 100 100",
                                      "aria-hidden": "true",
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ x.jsx(
                                        gf,
                                        {
                                          faceId: "front",
                                          value: re,
                                          lightIntensity: 1
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ x.jsx(
                                    "span",
                                    {
                                      "aria-hidden": "true",
                                      style: {
                                        position: "absolute",
                                        bottom: "-6px",
                                        right: "-6px",
                                        width: "26px",
                                        height: "26px",
                                        borderRadius: "9999px",
                                        backgroundColor: "#FFFFFF",
                                        color: "#0F172A",
                                        border: "1.5px solid rgba(15, 23, 42, 0.18)",
                                        boxShadow: "0 2px 6px rgba(15, 23, 42, 0.18)",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ x.jsx(a6, {})
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ x.jsx(
                              "div",
                              {
                                "data-role": "stage-controls",
                                style: {
                                  position: "absolute",
                                  top: "14px",
                                  right: "14px"
                                },
                                children: /* @__PURE__ */ x.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: "flash-info-dice-card",
                                    "aria-label": "Close card",
                                    onMouseEnter: ($) => ju($.currentTarget),
                                    onMouseLeave: ($) => ku($.currentTarget),
                                    onPointerDown: ($) => Nu($.currentTarget),
                                    onClick: ($) => {
                                      Fc($.currentTarget), Aa();
                                    },
                                    style: {
                                      width: "44px",
                                      height: "44px",
                                      padding: 0,
                                      border: "none",
                                      background: "transparent",
                                      color: "#475569",
                                      borderRadius: "9999px",
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      cursor: "pointer",
                                      willChange: "transform"
                                    },
                                    children: /* @__PURE__ */ x.jsx(G_, {})
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ x.jsxs("div", { style: { maxWidth: "460px", width: "100%" }, children: [
                              /* @__PURE__ */ x.jsx(
                                zu,
                                {
                                  value: P.question,
                                  label: "title",
                                  isEditing: le === "title",
                                  onStartEdit: () => ae("title"),
                                  onCancel: () => ae(null),
                                  onSave: ($) => Ea("title", $),
                                  maxLength: 120,
                                  containerStyle: { width: "100%" },
                                  renderDisplay: ($) => /* @__PURE__ */ x.jsx(
                                    "h2",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(18px, 2.6vw, 22px)",
                                        fontWeight: 700,
                                        letterSpacing: "-0.02em",
                                        color: "#0F172A"
                                      },
                                      children: $
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ x.jsx(
                                zu,
                                {
                                  value: P.subheader,
                                  label: "subtitle",
                                  isEditing: le === "subtitle",
                                  onStartEdit: () => ae("subtitle"),
                                  onCancel: () => ae(null),
                                  onSave: ($) => Ea("subtitle", $),
                                  maxLength: 200,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: ($) => /* @__PURE__ */ x.jsx(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(13px, 1.8vw, 14.5px)",
                                        fontWeight: 600,
                                        lineHeight: 1.4,
                                        color: "#1E293B"
                                      },
                                      children: $
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ x.jsx(
                                zu,
                                {
                                  value: P.body,
                                  label: "body",
                                  isEditing: le === "body",
                                  onStartEdit: () => ae("body"),
                                  onCancel: () => ae(null),
                                  onSave: ($) => Ea("body", $),
                                  multiline: !0,
                                  maxLength: 2e3,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: ($) => /* @__PURE__ */ x.jsx(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(12px, 1.6vw, 13.5px)",
                                        lineHeight: 1.5,
                                        color: "#475569"
                                      },
                                      children: $
                                    }
                                  )
                                }
                              )
                            ] }),
                            /* @__PURE__ */ x.jsxs(
                              "div",
                              {
                                style: {
                                  display: "inline-flex",
                                  flexWrap: "wrap",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "6px",
                                  padding: "4px 10px",
                                  borderRadius: "999px",
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  backgroundColor: "#F1F5F9",
                                  color: "#475569",
                                  maxWidth: "100%"
                                },
                                children: [
                                  /* @__PURE__ */ x.jsx(
                                    zu,
                                    {
                                      value: P.wLabel,
                                      label: "chip label",
                                      isEditing: le === "chipLabel",
                                      onStartEdit: () => ae("chipLabel"),
                                      onCancel: () => ae(null),
                                      onSave: ($) => Ea("chipLabel", $),
                                      maxLength: 40,
                                      renderDisplay: ($) => /* @__PURE__ */ x.jsx("span", { children: $ })
                                    }
                                  ),
                                  /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true", children: "·" }),
                                  /* @__PURE__ */ x.jsx(
                                    zu,
                                    {
                                      value: P.product,
                                      label: "app name",
                                      isEditing: le === "appName",
                                      onStartEdit: () => ae("appName"),
                                      onCancel: () => ae(null),
                                      onSave: ($) => Ea("appName", $),
                                      maxLength: 64,
                                      allowEmpty: !1,
                                      renderDisplay: ($) => /* @__PURE__ */ x.jsx("span", { children: $ })
                                    }
                                  )
                                ]
                              }
                            ),
                            de && /* @__PURE__ */ x.jsx(
                              Y_,
                              {
                                file: de,
                                faceNumber: re,
                                isUploading: ve,
                                onCancel: () => ce(null),
                                onConfirm: Rr
                              }
                            )
                          ]
                        }
                      );
                    })()
                  ] })
                }
              ),
              (K === "die" || K === "rolling") && /* @__PURE__ */ x.jsx(
                "div",
                {
                  ref: pl,
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ x.jsx(
                    n6,
                    {
                      ref: jn,
                      mode: j,
                      autoSpin: K === "die",
                      isRolling: ie,
                      speed: f,
                      cards: B,
                      onDieClick: zr,
                      onRollComplete: $u
                    }
                  )
                }
              ),
              /* @__PURE__ */ x.jsxs(
                "div",
                {
                  "data-role": "stage-controls",
                  style: {
                    height: "52px",
                    marginTop: "clamp(12px, 2vh, 20px)",
                    marginBottom: "clamp(12px, 2vh, 20px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    flexShrink: 0
                  },
                  children: [
                    K === "unrolled" && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                      /* @__PURE__ */ x.jsx(
                        Mc,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ x.jsx(ef, {}),
                          disabled: Be,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => J(!0)
                        }
                      ),
                      /* @__PURE__ */ x.jsx(
                        Mc,
                        {
                          ref: Ve,
                          variant: "primary",
                          size: "md",
                          label: "Roll",
                          ariaLabel: "Wrap into 3D Die and roll",
                          leadingIcon: /* @__PURE__ */ x.jsx(dh, {}),
                          onClick: oa
                        }
                      )
                    ] }),
                    (K === "die" || K === "rolling") && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                      /* @__PURE__ */ x.jsx(
                        Mc,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ x.jsx(ef, {}),
                          disabled: Be,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => J(!0)
                        }
                      ),
                      /* @__PURE__ */ x.jsx(
                        Mc,
                        {
                          ref: Qt,
                          variant: "primary",
                          size: "md",
                          label: "Roll again",
                          ariaLabel: "Roll the die again",
                          leadingIcon: /* @__PURE__ */ x.jsx(dh, {}),
                          disabled: ie,
                          onClick: Ar
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        z && /* @__PURE__ */ x.jsx(
          "div",
          {
            role: "alertdialog",
            "aria-modal": "true",
            "aria-labelledby": "infodice-restart-title",
            "aria-describedby": "infodice-restart-desc",
            onClick: () => {
              Be || J(!1);
            },
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 50,
              backgroundColor: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            children: /* @__PURE__ */ x.jsxs(
              "div",
              {
                onClick: (P) => P.stopPropagation(),
                style: {
                  width: "100%",
                  maxWidth: "340px",
                  borderRadius: "16px",
                  backgroundColor: "#FFFFFF",
                  color: "#0F172A",
                  border: "1.5px solid rgba(15, 23, 42, 0.14)",
                  boxShadow: "0 20px 44px rgba(0, 0, 0, 0.32)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  textAlign: "center"
                },
                children: [
                  /* @__PURE__ */ x.jsx(
                    "div",
                    {
                      style: {
                        width: "40px",
                        height: "40px",
                        margin: "0 auto",
                        borderRadius: "9999px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      children: /* @__PURE__ */ x.jsx(ef, {})
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "h3",
                    {
                      id: "infodice-restart-title",
                      style: {
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#0F172A"
                      },
                      children: "Delete customisation?"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "p",
                    {
                      id: "infodice-restart-desc",
                      style: {
                        margin: 0,
                        fontSize: "13px",
                        lineHeight: 1.45,
                        color: "#475569"
                      },
                      children: "This will delete your saved text and custom dice face images and return to the game menu."
                    }
                  ),
                  /* @__PURE__ */ x.jsxs(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        marginTop: "4px"
                      },
                      children: [
                        /* @__PURE__ */ x.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: Be,
                            onClick: () => J(!1),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "1px solid rgba(15, 23, 42, 0.16)",
                              backgroundColor: "#F8FAFC",
                              color: "#334155",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: Be ? "not-allowed" : "pointer"
                            },
                            children: "No"
                          }
                        ),
                        /* @__PURE__ */ x.jsx(
                          "button",
                          {
                            type: "button",
                            disabled: Be,
                            onClick: () => void is(),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "none",
                              backgroundColor: Be ? "#FCA5A5" : "#DC2626",
                              color: "#FFFFFF",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: Be ? "wait" : "pointer"
                            },
                            children: Be ? "Deleting..." : "Yes"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  ) : /* @__PURE__ */ x.jsx(
    "div",
    {
      ref: Ta,
      className: E,
      "aria-busy": "true",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        position: "relative",
        width: r,
        height: a,
        overflow: "hidden",
        backgroundColor: eo,
        ...L
      }
    }
  );
}, yf = {
  id: "infodice",
  name: "InfoDice Flash Movie",
  version: "1.0.0",
  description: "Interactive 3D InfoDice and unrolled card grid on the Modern Flash stage.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%"
  }
};
function Z_(r) {
  const a = r.container, l = $8.createRoot(a);
  let u = {
    ...yf.defaultProps,
    ...r.props,
    onComplete: () => {
      var f;
      (f = r.onComplete) == null || f.call(r), r.dispatchEvent("flash:complete", { id: yf.id });
    }
  };
  const c = (f) => {
    l.render(q8.createElement(X_, f));
  };
  return c(u), {
    play() {
      c(u);
    },
    pause() {
      c(u);
    },
    stop() {
      c(u);
    },
    destroy() {
      try {
        l.unmount();
      } catch (f) {
        console.warn("[InfoDiceMovie] Error during root unmount:", f);
      }
    },
    setProps(f) {
      u = {
        ...u,
        ...f
      }, c(u);
    }
  };
}
const Q_ = {
  manifest: yf,
  mount: Z_
};
var mh;
typeof window < "u" && ((mh = window.FlashPlayer) == null || mh.registerMovie(Q_));
export {
  Q_ as default,
  Q_ as definition,
  yf as manifest,
  Z_ as mount
};

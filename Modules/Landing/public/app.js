var Kd = Object.defineProperty;
var Yd = (e, t, n) => t in e ? Kd(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ke = (e, t, n) => (Yd(e, typeof t != "symbol" ? t + "" : t, n), n);
function Il(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var iu = { exports: {} }, $l = {}, su = { exports: {} }, O = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xr = Symbol.for("react.element"), Gd = Symbol.for("react.portal"), bd = Symbol.for("react.fragment"), qd = Symbol.for("react.strict_mode"), Xd = Symbol.for("react.profiler"), Zd = Symbol.for("react.provider"), Jd = Symbol.for("react.context"), ef = Symbol.for("react.forward_ref"), tf = Symbol.for("react.suspense"), nf = Symbol.for("react.memo"), rf = Symbol.for("react.lazy"), Fs = Symbol.iterator;
function lf(e) {
  return e === null || typeof e != "object" ? null : (e = Fs && e[Fs] || e["@@iterator"], typeof e == "function" ? e : null);
}
var au = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, uu = Object.assign, cu = {};
function Cn(e, t, n) {
  this.props = e, this.context = t, this.refs = cu, this.updater = n || au;
}
Cn.prototype.isReactComponent = {};
Cn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Cn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function du() {
}
du.prototype = Cn.prototype;
function Ii(e, t, n) {
  this.props = e, this.context = t, this.refs = cu, this.updater = n || au;
}
var $i = Ii.prototype = new du();
$i.constructor = Ii;
uu($i, Cn.prototype);
$i.isPureReactComponent = !0;
var As = Array.isArray, fu = Object.prototype.hasOwnProperty, Fi = { current: null }, pu = { key: !0, ref: !0, __self: !0, __source: !0 };
function mu(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null)
    for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t)
      fu.call(t, r) && !pu.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1)
    l.children = n;
  else if (1 < s) {
    for (var a = Array(s), u = 0; u < s; u++)
      a[u] = arguments[u + 2];
    l.children = a;
  }
  if (e && e.defaultProps)
    for (r in s = e.defaultProps, s)
      l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: xr, type: e, key: o, ref: i, props: l, _owner: Fi.current };
}
function of(e, t) {
  return { $$typeof: xr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Ai(e) {
  return typeof e == "object" && e !== null && e.$$typeof === xr;
}
function sf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Us = /\/+/g;
function lo(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? sf("" + e.key) : t.toString(36);
}
function br(e, t, n, r, l) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null)
    i = !0;
  else
    switch (o) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case xr:
          case Gd:
            i = !0;
        }
    }
  if (i)
    return i = e, l = l(i), e = r === "" ? "." + lo(i, 0) : r, As(l) ? (n = "", e != null && (n = e.replace(Us, "$&/") + "/"), br(l, t, n, "", function(u) {
      return u;
    })) : l != null && (Ai(l) && (l = of(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Us, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", As(e))
    for (var s = 0; s < e.length; s++) {
      o = e[s];
      var a = r + lo(o, s);
      i += br(o, t, n, a, l);
    }
  else if (a = lf(e), typeof a == "function")
    for (e = a.call(e), s = 0; !(o = e.next()).done; )
      o = o.value, a = r + lo(o, s++), i += br(o, t, n, a, l);
  else if (o === "object")
    throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Rr(e, t, n) {
  if (e == null)
    return e;
  var r = [], l = 0;
  return br(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function af(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1)
    return e._result.default;
  throw e._result;
}
var de = { current: null }, qr = { transition: null }, uf = { ReactCurrentDispatcher: de, ReactCurrentBatchConfig: qr, ReactCurrentOwner: Fi };
function hu() {
  throw Error("act(...) is not supported in production builds of React.");
}
O.Children = { map: Rr, forEach: function(e, t, n) {
  Rr(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Rr(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Rr(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Ai(e))
    throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
O.Component = Cn;
O.Fragment = bd;
O.Profiler = Xd;
O.PureComponent = Ii;
O.StrictMode = qd;
O.Suspense = tf;
O.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uf;
O.act = hu;
O.cloneElement = function(e, t, n) {
  if (e == null)
    throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = uu({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Fi.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps)
      var s = e.type.defaultProps;
    for (a in t)
      fu.call(t, a) && !pu.hasOwnProperty(a) && (r[a] = t[a] === void 0 && s !== void 0 ? s[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1)
    r.children = n;
  else if (1 < a) {
    s = Array(a);
    for (var u = 0; u < a; u++)
      s[u] = arguments[u + 2];
    r.children = s;
  }
  return { $$typeof: xr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
O.createContext = function(e) {
  return e = { $$typeof: Jd, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Zd, _context: e }, e.Consumer = e;
};
O.createElement = mu;
O.createFactory = function(e) {
  var t = mu.bind(null, e);
  return t.type = e, t;
};
O.createRef = function() {
  return { current: null };
};
O.forwardRef = function(e) {
  return { $$typeof: ef, render: e };
};
O.isValidElement = Ai;
O.lazy = function(e) {
  return { $$typeof: rf, _payload: { _status: -1, _result: e }, _init: af };
};
O.memo = function(e, t) {
  return { $$typeof: nf, type: e, compare: t === void 0 ? null : t };
};
O.startTransition = function(e) {
  var t = qr.transition;
  qr.transition = {};
  try {
    e();
  } finally {
    qr.transition = t;
  }
};
O.unstable_act = hu;
O.useCallback = function(e, t) {
  return de.current.useCallback(e, t);
};
O.useContext = function(e) {
  return de.current.useContext(e);
};
O.useDebugValue = function() {
};
O.useDeferredValue = function(e) {
  return de.current.useDeferredValue(e);
};
O.useEffect = function(e, t) {
  return de.current.useEffect(e, t);
};
O.useId = function() {
  return de.current.useId();
};
O.useImperativeHandle = function(e, t, n) {
  return de.current.useImperativeHandle(e, t, n);
};
O.useInsertionEffect = function(e, t) {
  return de.current.useInsertionEffect(e, t);
};
O.useLayoutEffect = function(e, t) {
  return de.current.useLayoutEffect(e, t);
};
O.useMemo = function(e, t) {
  return de.current.useMemo(e, t);
};
O.useReducer = function(e, t, n) {
  return de.current.useReducer(e, t, n);
};
O.useRef = function(e) {
  return de.current.useRef(e);
};
O.useState = function(e) {
  return de.current.useState(e);
};
O.useSyncExternalStore = function(e, t, n) {
  return de.current.useSyncExternalStore(e, t, n);
};
O.useTransition = function() {
  return de.current.useTransition();
};
O.version = "18.3.1";
su.exports = O;
var v = su.exports;
const be = /* @__PURE__ */ Il(v);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cf = v, df = Symbol.for("react.element"), ff = Symbol.for("react.fragment"), pf = Object.prototype.hasOwnProperty, mf = cf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, hf = { key: !0, ref: !0, __self: !0, __source: !0 };
function gu(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t)
    pf.call(t, r) && !hf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
    for (r in t = e.defaultProps, t)
      l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: df, type: e, key: o, ref: i, props: l, _owner: mf.current };
}
$l.Fragment = ff;
$l.jsx = gu;
$l.jsxs = gu;
iu.exports = $l;
var c = iu.exports, $o = {}, yu = { exports: {} }, Se = {}, vu = { exports: {} }, xu = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(j, L) {
    var M = j.length;
    j.push(L);
    e:
      for (; 0 < M; ) {
        var Y = M - 1 >>> 1, Z = j[Y];
        if (0 < l(Z, L))
          j[Y] = L, j[M] = Z, M = Y;
        else
          break e;
      }
  }
  function n(j) {
    return j.length === 0 ? null : j[0];
  }
  function r(j) {
    if (j.length === 0)
      return null;
    var L = j[0], M = j.pop();
    if (M !== L) {
      j[0] = M;
      e:
        for (var Y = 0, Z = j.length, jr = Z >>> 1; Y < jr; ) {
          var _t = 2 * (Y + 1) - 1, ro = j[_t], Rt = _t + 1, _r = j[Rt];
          if (0 > l(ro, M))
            Rt < Z && 0 > l(_r, ro) ? (j[Y] = _r, j[Rt] = M, Y = Rt) : (j[Y] = ro, j[_t] = M, Y = _t);
          else if (Rt < Z && 0 > l(_r, M))
            j[Y] = _r, j[Rt] = M, Y = Rt;
          else
            break e;
        }
    }
    return L;
  }
  function l(j, L) {
    var M = j.sortIndex - L.sortIndex;
    return M !== 0 ? M : j.id - L.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, s = i.now();
    e.unstable_now = function() {
      return i.now() - s;
    };
  }
  var a = [], u = [], p = 1, d = null, g = 3, y = !1, x = !1, k = !1, E = typeof setTimeout == "function" ? setTimeout : null, m = typeof clearTimeout == "function" ? clearTimeout : null, f = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(j) {
    for (var L = n(u); L !== null; ) {
      if (L.callback === null)
        r(u);
      else if (L.startTime <= j)
        r(u), L.sortIndex = L.expirationTime, t(a, L);
      else
        break;
      L = n(u);
    }
  }
  function w(j) {
    if (k = !1, h(j), !x)
      if (n(a) !== null)
        x = !0, to(C);
      else {
        var L = n(u);
        L !== null && no(w, L.startTime - j);
      }
  }
  function C(j, L) {
    x = !1, k && (k = !1, m(_), _ = -1), y = !0;
    var M = g;
    try {
      for (h(L), d = n(a); d !== null && (!(d.expirationTime > L) || j && !le()); ) {
        var Y = d.callback;
        if (typeof Y == "function") {
          d.callback = null, g = d.priorityLevel;
          var Z = Y(d.expirationTime <= L);
          L = e.unstable_now(), typeof Z == "function" ? d.callback = Z : d === n(a) && r(a), h(L);
        } else
          r(a);
        d = n(a);
      }
      if (d !== null)
        var jr = !0;
      else {
        var _t = n(u);
        _t !== null && no(w, _t.startTime - L), jr = !1;
      }
      return jr;
    } finally {
      d = null, g = M, y = !1;
    }
  }
  var P = !1, N = null, _ = -1, I = 5, R = -1;
  function le() {
    return !(e.unstable_now() - R < I);
  }
  function st() {
    if (N !== null) {
      var j = e.unstable_now();
      R = j;
      var L = !0;
      try {
        L = N(!0, j);
      } finally {
        L ? Rn() : (P = !1, N = null);
      }
    } else
      P = !1;
  }
  var Rn;
  if (typeof f == "function")
    Rn = function() {
      f(st);
    };
  else if (typeof MessageChannel < "u") {
    var $s = new MessageChannel(), Qd = $s.port2;
    $s.port1.onmessage = st, Rn = function() {
      Qd.postMessage(null);
    };
  } else
    Rn = function() {
      E(st, 0);
    };
  function to(j) {
    N = j, P || (P = !0, Rn());
  }
  function no(j, L) {
    _ = E(function() {
      j(e.unstable_now());
    }, L);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(j) {
    j.callback = null;
  }, e.unstable_continueExecution = function() {
    x || y || (x = !0, to(C));
  }, e.unstable_forceFrameRate = function(j) {
    0 > j || 125 < j ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : I = 0 < j ? Math.floor(1e3 / j) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return g;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(j) {
    switch (g) {
      case 1:
      case 2:
      case 3:
        var L = 3;
        break;
      default:
        L = g;
    }
    var M = g;
    g = L;
    try {
      return j();
    } finally {
      g = M;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(j, L) {
    switch (j) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        j = 3;
    }
    var M = g;
    g = j;
    try {
      return L();
    } finally {
      g = M;
    }
  }, e.unstable_scheduleCallback = function(j, L, M) {
    var Y = e.unstable_now();
    switch (typeof M == "object" && M !== null ? (M = M.delay, M = typeof M == "number" && 0 < M ? Y + M : Y) : M = Y, j) {
      case 1:
        var Z = -1;
        break;
      case 2:
        Z = 250;
        break;
      case 5:
        Z = 1073741823;
        break;
      case 4:
        Z = 1e4;
        break;
      default:
        Z = 5e3;
    }
    return Z = M + Z, j = { id: p++, callback: L, priorityLevel: j, startTime: M, expirationTime: Z, sortIndex: -1 }, M > Y ? (j.sortIndex = M, t(u, j), n(a) === null && j === n(u) && (k ? (m(_), _ = -1) : k = !0, no(w, M - Y))) : (j.sortIndex = Z, t(a, j), x || y || (x = !0, to(C))), j;
  }, e.unstable_shouldYield = le, e.unstable_wrapCallback = function(j) {
    var L = g;
    return function() {
      var M = g;
      g = L;
      try {
        return j.apply(this, arguments);
      } finally {
        g = M;
      }
    };
  };
})(xu);
vu.exports = xu;
var gf = vu.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yf = v, ke = gf;
function S(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var wu = /* @__PURE__ */ new Set(), tr = {};
function Wt(e, t) {
  yn(e, t), yn(e + "Capture", t);
}
function yn(e, t) {
  for (tr[e] = t, e = 0; e < t.length; e++)
    wu.add(t[e]);
}
var et = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Fo = Object.prototype.hasOwnProperty, vf = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Hs = {}, Bs = {};
function xf(e) {
  return Fo.call(Bs, e) ? !0 : Fo.call(Hs, e) ? !1 : vf.test(e) ? Bs[e] = !0 : (Hs[e] = !0, !1);
}
function wf(e, t, n, r) {
  if (n !== null && n.type === 0)
    return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function kf(e, t, n, r) {
  if (t === null || typeof t > "u" || wf(e, t, n, r))
    return !0;
  if (r)
    return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function fe(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var re = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  re[e] = new fe(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  re[t] = new fe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  re[e] = new fe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  re[e] = new fe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  re[e] = new fe(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  re[e] = new fe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  re[e] = new fe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  re[e] = new fe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  re[e] = new fe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ui = /[\-:]([a-z])/g;
function Hi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Ui,
    Hi
  );
  re[t] = new fe(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Ui, Hi);
  re[t] = new fe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Ui, Hi);
  re[t] = new fe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  re[e] = new fe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
re.xlinkHref = new fe("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  re[e] = new fe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Bi(e, t, n, r) {
  var l = re.hasOwnProperty(t) ? re[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (kf(t, n, l, r) && (n = null), r || l === null ? xf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var ot = yf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Lr = Symbol.for("react.element"), bt = Symbol.for("react.portal"), qt = Symbol.for("react.fragment"), Vi = Symbol.for("react.strict_mode"), Ao = Symbol.for("react.profiler"), ku = Symbol.for("react.provider"), Su = Symbol.for("react.context"), Wi = Symbol.for("react.forward_ref"), Uo = Symbol.for("react.suspense"), Ho = Symbol.for("react.suspense_list"), Qi = Symbol.for("react.memo"), ut = Symbol.for("react.lazy"), Eu = Symbol.for("react.offscreen"), Vs = Symbol.iterator;
function Ln(e) {
  return e === null || typeof e != "object" ? null : (e = Vs && e[Vs] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Q = Object.assign, oo;
function Bn(e) {
  if (oo === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      oo = t && t[1] || "";
    }
  return `
` + oo + e;
}
var io = !1;
function so(e, t) {
  if (!e || io)
    return "";
  io = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var l = u.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, s = o.length - 1; 1 <= i && 0 <= s && l[i] !== o[s]; )
        s--;
      for (; 1 <= i && 0 <= s; i--, s--)
        if (l[i] !== o[s]) {
          if (i !== 1 || s !== 1)
            do
              if (i--, s--, 0 > s || l[i] !== o[s]) {
                var a = `
` + l[i].replace(" at new ", " at ");
                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
              }
            while (1 <= i && 0 <= s);
          break;
        }
    }
  } finally {
    io = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? Bn(e) : "";
}
function Sf(e) {
  switch (e.tag) {
    case 5:
      return Bn(e.type);
    case 16:
      return Bn("Lazy");
    case 13:
      return Bn("Suspense");
    case 19:
      return Bn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = so(e.type, !1), e;
    case 11:
      return e = so(e.type.render, !1), e;
    case 1:
      return e = so(e.type, !0), e;
    default:
      return "";
  }
}
function Bo(e) {
  if (e == null)
    return null;
  if (typeof e == "function")
    return e.displayName || e.name || null;
  if (typeof e == "string")
    return e;
  switch (e) {
    case qt:
      return "Fragment";
    case bt:
      return "Portal";
    case Ao:
      return "Profiler";
    case Vi:
      return "StrictMode";
    case Uo:
      return "Suspense";
    case Ho:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Su:
        return (e.displayName || "Context") + ".Consumer";
      case ku:
        return (e._context.displayName || "Context") + ".Provider";
      case Wi:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case Qi:
        return t = e.displayName || null, t !== null ? t : Bo(e.type) || "Memo";
      case ut:
        t = e._payload, e = e._init;
        try {
          return Bo(e(t));
        } catch {
        }
    }
  return null;
}
function Ef(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Bo(t);
    case 8:
      return t === Vi ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function")
        return t.displayName || t.name || null;
      if (typeof t == "string")
        return t;
  }
  return null;
}
function Et(e) {
  switch (typeof e) {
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
function Cu(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Cf(e) {
  var t = Cu(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(i) {
      r = "" + i, o.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Mr(e) {
  e._valueTracker || (e._valueTracker = Cf(e));
}
function Nu(e) {
  if (!e)
    return !1;
  var t = e._valueTracker;
  if (!t)
    return !0;
  var n = t.getValue(), r = "";
  return e && (r = Cu(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function dl(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u")
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Vo(e, t) {
  var n = t.checked;
  return Q({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ws(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Et(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function Tu(e, t) {
  t = t.checked, t != null && Bi(e, "checked", t, !1);
}
function Wo(e, t) {
  Tu(e, t);
  var n = Et(t.value), r = t.type;
  if (n != null)
    r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Qo(e, t.type, n) : t.hasOwnProperty("defaultValue") && Qo(e, t.type, Et(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Qs(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
      return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Qo(e, t, n) {
  (t !== "number" || dl(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Vn = Array.isArray;
function an(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++)
      t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Et(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ko(e, t) {
  if (t.dangerouslySetInnerHTML != null)
    throw Error(S(91));
  return Q({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ks(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null)
        throw Error(S(92));
      if (Vn(n)) {
        if (1 < n.length)
          throw Error(S(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Et(n) };
}
function Pu(e, t) {
  var n = Et(t.value), r = Et(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Ys(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ju(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Yo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? ju(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Or, _u = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
    e.innerHTML = t;
  else {
    for (Or = Or || document.createElement("div"), Or.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Or.firstChild; e.firstChild; )
      e.removeChild(e.firstChild);
    for (; t.firstChild; )
      e.appendChild(t.firstChild);
  }
});
function nr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Kn = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Nf = ["Webkit", "ms", "Moz", "O"];
Object.keys(Kn).forEach(function(e) {
  Nf.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Kn[t] = Kn[e];
  });
});
function Ru(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Kn.hasOwnProperty(e) && Kn[e] ? ("" + t).trim() : t + "px";
}
function Lu(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Ru(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
}
var Tf = Q({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Go(e, t) {
  if (t) {
    if (Tf[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(S(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null)
        throw Error(S(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
        throw Error(S(61));
    }
    if (t.style != null && typeof t.style != "object")
      throw Error(S(62));
  }
}
function bo(e, t) {
  if (e.indexOf("-") === -1)
    return typeof t.is == "string";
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
var qo = null;
function Ki(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Xo = null, un = null, cn = null;
function Gs(e) {
  if (e = Sr(e)) {
    if (typeof Xo != "function")
      throw Error(S(280));
    var t = e.stateNode;
    t && (t = Bl(t), Xo(e.stateNode, e.type, t));
  }
}
function Mu(e) {
  un ? cn ? cn.push(e) : cn = [e] : un = e;
}
function Ou() {
  if (un) {
    var e = un, t = cn;
    if (cn = un = null, Gs(e), t)
      for (e = 0; e < t.length; e++)
        Gs(t[e]);
  }
}
function Du(e, t) {
  return e(t);
}
function zu() {
}
var ao = !1;
function Iu(e, t, n) {
  if (ao)
    return e(t, n);
  ao = !0;
  try {
    return Du(e, t, n);
  } finally {
    ao = !1, (un !== null || cn !== null) && (zu(), Ou());
  }
}
function rr(e, t) {
  var n = e.stateNode;
  if (n === null)
    return null;
  var r = Bl(n);
  if (r === null)
    return null;
  n = r[t];
  e:
    switch (t) {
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
  if (e)
    return null;
  if (n && typeof n != "function")
    throw Error(S(231, t, typeof n));
  return n;
}
var Zo = !1;
if (et)
  try {
    var Mn = {};
    Object.defineProperty(Mn, "passive", { get: function() {
      Zo = !0;
    } }), window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
  } catch {
    Zo = !1;
  }
function Pf(e, t, n, r, l, o, i, s, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var Yn = !1, fl = null, pl = !1, Jo = null, jf = { onError: function(e) {
  Yn = !0, fl = e;
} };
function _f(e, t, n, r, l, o, i, s, a) {
  Yn = !1, fl = null, Pf.apply(jf, arguments);
}
function Rf(e, t, n, r, l, o, i, s, a) {
  if (_f.apply(this, arguments), Yn) {
    if (Yn) {
      var u = fl;
      Yn = !1, fl = null;
    } else
      throw Error(S(198));
    pl || (pl = !0, Jo = u);
  }
}
function Qt(e) {
  var t = e, n = e;
  if (e.alternate)
    for (; t.return; )
      t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function $u(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null)
      return t.dehydrated;
  }
  return null;
}
function bs(e) {
  if (Qt(e) !== e)
    throw Error(S(188));
}
function Lf(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Qt(e), t === null)
      throw Error(S(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null)
      break;
    var o = l.alternate;
    if (o === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === o.child) {
      for (o = l.child; o; ) {
        if (o === n)
          return bs(l), e;
        if (o === r)
          return bs(l), t;
        o = o.sibling;
      }
      throw Error(S(188));
    }
    if (n.return !== r.return)
      n = l, r = o;
    else {
      for (var i = !1, s = l.child; s; ) {
        if (s === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (s === r) {
          i = !0, r = l, n = o;
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = o.child; s; ) {
          if (s === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (s === r) {
            i = !0, r = o, n = l;
            break;
          }
          s = s.sibling;
        }
        if (!i)
          throw Error(S(189));
      }
    }
    if (n.alternate !== r)
      throw Error(S(190));
  }
  if (n.tag !== 3)
    throw Error(S(188));
  return n.stateNode.current === n ? e : t;
}
function Fu(e) {
  return e = Lf(e), e !== null ? Au(e) : null;
}
function Au(e) {
  if (e.tag === 5 || e.tag === 6)
    return e;
  for (e = e.child; e !== null; ) {
    var t = Au(e);
    if (t !== null)
      return t;
    e = e.sibling;
  }
  return null;
}
var Uu = ke.unstable_scheduleCallback, qs = ke.unstable_cancelCallback, Mf = ke.unstable_shouldYield, Of = ke.unstable_requestPaint, G = ke.unstable_now, Df = ke.unstable_getCurrentPriorityLevel, Yi = ke.unstable_ImmediatePriority, Hu = ke.unstable_UserBlockingPriority, ml = ke.unstable_NormalPriority, zf = ke.unstable_LowPriority, Bu = ke.unstable_IdlePriority, Fl = null, We = null;
function If(e) {
  if (We && typeof We.onCommitFiberRoot == "function")
    try {
      We.onCommitFiberRoot(Fl, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
}
var Ie = Math.clz32 ? Math.clz32 : Af, $f = Math.log, Ff = Math.LN2;
function Af(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - ($f(e) / Ff | 0) | 0;
}
var Dr = 64, zr = 4194304;
function Wn(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function hl(e, t) {
  var n = e.pendingLanes;
  if (n === 0)
    return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = Wn(s) : (o &= i, o !== 0 && (r = Wn(o)));
  } else
    i = n & ~l, i !== 0 ? r = Wn(i) : o !== 0 && (r = Wn(o));
  if (r === 0)
    return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0))
    return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0)
    for (e = e.entanglements, t &= r; 0 < t; )
      n = 31 - Ie(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function Uf(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Hf(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - Ie(o), s = 1 << i, a = l[i];
    a === -1 ? (!(s & n) || s & r) && (l[i] = Uf(s, t)) : a <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function ei(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Vu() {
  var e = Dr;
  return Dr <<= 1, !(Dr & 4194240) && (Dr = 64), e;
}
function uo(e) {
  for (var t = [], n = 0; 31 > n; n++)
    t.push(e);
  return t;
}
function wr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ie(t), e[t] = n;
}
function Bf(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Ie(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Gi(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Ie(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var z = 0;
function Wu(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Qu, bi, Ku, Yu, Gu, ti = !1, Ir = [], ht = null, gt = null, yt = null, lr = /* @__PURE__ */ new Map(), or = /* @__PURE__ */ new Map(), dt = [], Vf = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Xs(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      ht = null;
      break;
    case "dragenter":
    case "dragleave":
      gt = null;
      break;
    case "mouseover":
    case "mouseout":
      yt = null;
      break;
    case "pointerover":
    case "pointerout":
      lr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      or.delete(t.pointerId);
  }
}
function On(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Sr(t), t !== null && bi(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function Wf(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ht = On(ht, e, t, n, r, l), !0;
    case "dragenter":
      return gt = On(gt, e, t, n, r, l), !0;
    case "mouseover":
      return yt = On(yt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return lr.set(o, On(lr.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, or.set(o, On(or.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function bu(e) {
  var t = Ot(e.target);
  if (t !== null) {
    var n = Qt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = $u(n), t !== null) {
          e.blockedOn = t, Gu(e.priority, function() {
            Ku(n);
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
function Xr(e) {
  if (e.blockedOn !== null)
    return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ni(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      qo = r, n.target.dispatchEvent(r), qo = null;
    } else
      return t = Sr(n), t !== null && bi(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Zs(e, t, n) {
  Xr(e) && n.delete(t);
}
function Qf() {
  ti = !1, ht !== null && Xr(ht) && (ht = null), gt !== null && Xr(gt) && (gt = null), yt !== null && Xr(yt) && (yt = null), lr.forEach(Zs), or.forEach(Zs);
}
function Dn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ti || (ti = !0, ke.unstable_scheduleCallback(ke.unstable_NormalPriority, Qf)));
}
function ir(e) {
  function t(l) {
    return Dn(l, e);
  }
  if (0 < Ir.length) {
    Dn(Ir[0], e);
    for (var n = 1; n < Ir.length; n++) {
      var r = Ir[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (ht !== null && Dn(ht, e), gt !== null && Dn(gt, e), yt !== null && Dn(yt, e), lr.forEach(t), or.forEach(t), n = 0; n < dt.length; n++)
    r = dt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < dt.length && (n = dt[0], n.blockedOn === null); )
    bu(n), n.blockedOn === null && dt.shift();
}
var dn = ot.ReactCurrentBatchConfig, gl = !0;
function Kf(e, t, n, r) {
  var l = z, o = dn.transition;
  dn.transition = null;
  try {
    z = 1, qi(e, t, n, r);
  } finally {
    z = l, dn.transition = o;
  }
}
function Yf(e, t, n, r) {
  var l = z, o = dn.transition;
  dn.transition = null;
  try {
    z = 4, qi(e, t, n, r);
  } finally {
    z = l, dn.transition = o;
  }
}
function qi(e, t, n, r) {
  if (gl) {
    var l = ni(e, t, n, r);
    if (l === null)
      wo(e, t, r, yl, n), Xs(e, r);
    else if (Wf(l, e, t, n, r))
      r.stopPropagation();
    else if (Xs(e, r), t & 4 && -1 < Vf.indexOf(e)) {
      for (; l !== null; ) {
        var o = Sr(l);
        if (o !== null && Qu(o), o = ni(e, t, n, r), o === null && wo(e, t, r, yl, n), o === l)
          break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else
      wo(e, t, r, null, n);
  }
}
var yl = null;
function ni(e, t, n, r) {
  if (yl = null, e = Ki(r), e = Ot(e), e !== null)
    if (t = Qt(e), t === null)
      e = null;
    else if (n = t.tag, n === 13) {
      if (e = $u(t), e !== null)
        return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else
      t !== e && (e = null);
  return yl = e, null;
}
function qu(e) {
  switch (e) {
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
    case "resize":
    case "seeked":
    case "submit":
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
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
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
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Df()) {
        case Yi:
          return 1;
        case Hu:
          return 4;
        case ml:
        case zf:
          return 16;
        case Bu:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var pt = null, Xi = null, Zr = null;
function Xu() {
  if (Zr)
    return Zr;
  var e, t = Xi, n = t.length, r, l = "value" in pt ? pt.value : pt.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++)
    ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++)
    ;
  return Zr = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Jr(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function $r() {
  return !0;
}
function Js() {
  return !1;
}
function Ee(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e)
      e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? $r : Js, this.isPropagationStopped = Js, this;
  }
  return Q(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = $r);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = $r);
  }, persist: function() {
  }, isPersistent: $r }), t;
}
var Nn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Zi = Ee(Nn), kr = Q({}, Nn, { view: 0, detail: 0 }), Gf = Ee(kr), co, fo, zn, Al = Q({}, kr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ji, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== zn && (zn && e.type === "mousemove" ? (co = e.screenX - zn.screenX, fo = e.screenY - zn.screenY) : fo = co = 0, zn = e), co);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : fo;
} }), ea = Ee(Al), bf = Q({}, Al, { dataTransfer: 0 }), qf = Ee(bf), Xf = Q({}, kr, { relatedTarget: 0 }), po = Ee(Xf), Zf = Q({}, Nn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Jf = Ee(Zf), ep = Q({}, Nn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), tp = Ee(ep), np = Q({}, Nn, { data: 0 }), ta = Ee(np), rp = {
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
}, lp = {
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
}, op = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function ip(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = op[e]) ? !!t[e] : !1;
}
function Ji() {
  return ip;
}
var sp = Q({}, kr, { key: function(e) {
  if (e.key) {
    var t = rp[e.key] || e.key;
    if (t !== "Unidentified")
      return t;
  }
  return e.type === "keypress" ? (e = Jr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lp[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ji, charCode: function(e) {
  return e.type === "keypress" ? Jr(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Jr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), ap = Ee(sp), up = Q({}, Al, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), na = Ee(up), cp = Q({}, kr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ji }), dp = Ee(cp), fp = Q({}, Nn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), pp = Ee(fp), mp = Q({}, Al, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), hp = Ee(mp), gp = [9, 13, 27, 32], es = et && "CompositionEvent" in window, Gn = null;
et && "documentMode" in document && (Gn = document.documentMode);
var yp = et && "TextEvent" in window && !Gn, Zu = et && (!es || Gn && 8 < Gn && 11 >= Gn), ra = String.fromCharCode(32), la = !1;
function Ju(e, t) {
  switch (e) {
    case "keyup":
      return gp.indexOf(t.keyCode) !== -1;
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
function ec(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Xt = !1;
function vp(e, t) {
  switch (e) {
    case "compositionend":
      return ec(t);
    case "keypress":
      return t.which !== 32 ? null : (la = !0, ra);
    case "textInput":
      return e = t.data, e === ra && la ? null : e;
    default:
      return null;
  }
}
function xp(e, t) {
  if (Xt)
    return e === "compositionend" || !es && Ju(e, t) ? (e = Xu(), Zr = Xi = pt = null, Xt = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length)
          return t.char;
        if (t.which)
          return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Zu && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var wp = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function oa(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!wp[e.type] : t === "textarea";
}
function tc(e, t, n, r) {
  Mu(r), t = vl(t, "onChange"), 0 < t.length && (n = new Zi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var bn = null, sr = null;
function kp(e) {
  fc(e, 0);
}
function Ul(e) {
  var t = en(e);
  if (Nu(t))
    return e;
}
function Sp(e, t) {
  if (e === "change")
    return t;
}
var nc = !1;
if (et) {
  var mo;
  if (et) {
    var ho = "oninput" in document;
    if (!ho) {
      var ia = document.createElement("div");
      ia.setAttribute("oninput", "return;"), ho = typeof ia.oninput == "function";
    }
    mo = ho;
  } else
    mo = !1;
  nc = mo && (!document.documentMode || 9 < document.documentMode);
}
function sa() {
  bn && (bn.detachEvent("onpropertychange", rc), sr = bn = null);
}
function rc(e) {
  if (e.propertyName === "value" && Ul(sr)) {
    var t = [];
    tc(t, sr, e, Ki(e)), Iu(kp, t);
  }
}
function Ep(e, t, n) {
  e === "focusin" ? (sa(), bn = t, sr = n, bn.attachEvent("onpropertychange", rc)) : e === "focusout" && sa();
}
function Cp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Ul(sr);
}
function Np(e, t) {
  if (e === "click")
    return Ul(t);
}
function Tp(e, t) {
  if (e === "input" || e === "change")
    return Ul(t);
}
function Pp(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Fe = typeof Object.is == "function" ? Object.is : Pp;
function ar(e, t) {
  if (Fe(e, t))
    return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length)
    return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Fo.call(t, l) || !Fe(e[l], t[l]))
      return !1;
  }
  return !0;
}
function aa(e) {
  for (; e && e.firstChild; )
    e = e.firstChild;
  return e;
}
function ua(e, t) {
  var n = aa(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t)
        return { node: n, offset: t - e };
      e = r;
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
    n = aa(n);
  }
}
function lc(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? lc(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function oc() {
  for (var e = window, t = dl(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n)
      e = t.contentWindow;
    else
      break;
    t = dl(e.document);
  }
  return t;
}
function ts(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function jp(e) {
  var t = oc(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && lc(n.ownerDocument.documentElement, n)) {
    if (r !== null && ts(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n)
        n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = ua(n, o);
        var i = ua(
          n,
          r
        );
        l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; )
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var _p = et && "documentMode" in document && 11 >= document.documentMode, Zt = null, ri = null, qn = null, li = !1;
function ca(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  li || Zt == null || Zt !== dl(r) || (r = Zt, "selectionStart" in r && ts(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), qn && ar(qn, r) || (qn = r, r = vl(ri, "onSelect"), 0 < r.length && (t = new Zi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Zt)));
}
function Fr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Jt = { animationend: Fr("Animation", "AnimationEnd"), animationiteration: Fr("Animation", "AnimationIteration"), animationstart: Fr("Animation", "AnimationStart"), transitionend: Fr("Transition", "TransitionEnd") }, go = {}, ic = {};
et && (ic = document.createElement("div").style, "AnimationEvent" in window || (delete Jt.animationend.animation, delete Jt.animationiteration.animation, delete Jt.animationstart.animation), "TransitionEvent" in window || delete Jt.transitionend.transition);
function Hl(e) {
  if (go[e])
    return go[e];
  if (!Jt[e])
    return e;
  var t = Jt[e], n;
  for (n in t)
    if (t.hasOwnProperty(n) && n in ic)
      return go[e] = t[n];
  return e;
}
var sc = Hl("animationend"), ac = Hl("animationiteration"), uc = Hl("animationstart"), cc = Hl("transitionend"), dc = /* @__PURE__ */ new Map(), da = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Nt(e, t) {
  dc.set(e, t), Wt(t, [e]);
}
for (var yo = 0; yo < da.length; yo++) {
  var vo = da[yo], Rp = vo.toLowerCase(), Lp = vo[0].toUpperCase() + vo.slice(1);
  Nt(Rp, "on" + Lp);
}
Nt(sc, "onAnimationEnd");
Nt(ac, "onAnimationIteration");
Nt(uc, "onAnimationStart");
Nt("dblclick", "onDoubleClick");
Nt("focusin", "onFocus");
Nt("focusout", "onBlur");
Nt(cc, "onTransitionEnd");
yn("onMouseEnter", ["mouseout", "mouseover"]);
yn("onMouseLeave", ["mouseout", "mouseover"]);
yn("onPointerEnter", ["pointerout", "pointerover"]);
yn("onPointerLeave", ["pointerout", "pointerover"]);
Wt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Wt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Wt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Wt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Wt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Wt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Qn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Mp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Qn));
function fa(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Rf(r, t, void 0, e), e.currentTarget = null;
}
function fc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t)
        for (var i = r.length - 1; 0 <= i; i--) {
          var s = r[i], a = s.instance, u = s.currentTarget;
          if (s = s.listener, a !== o && l.isPropagationStopped())
            break e;
          fa(l, s, u), o = a;
        }
      else
        for (i = 0; i < r.length; i++) {
          if (s = r[i], a = s.instance, u = s.currentTarget, s = s.listener, a !== o && l.isPropagationStopped())
            break e;
          fa(l, s, u), o = a;
        }
    }
  }
  if (pl)
    throw e = Jo, pl = !1, Jo = null, e;
}
function A(e, t) {
  var n = t[ui];
  n === void 0 && (n = t[ui] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (pc(t, e, 2, !1), n.add(r));
}
function xo(e, t, n) {
  var r = 0;
  t && (r |= 4), pc(n, e, r, t);
}
var Ar = "_reactListening" + Math.random().toString(36).slice(2);
function ur(e) {
  if (!e[Ar]) {
    e[Ar] = !0, wu.forEach(function(n) {
      n !== "selectionchange" && (Mp.has(n) || xo(n, !1, e), xo(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ar] || (t[Ar] = !0, xo("selectionchange", !1, t));
  }
}
function pc(e, t, n, r) {
  switch (qu(t)) {
    case 1:
      var l = Kf;
      break;
    case 4:
      l = Yf;
      break;
    default:
      l = qi;
  }
  n = l.bind(null, t, n, e), l = void 0, !Zo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function wo(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e:
      for (; ; ) {
        if (r === null)
          return;
        var i = r.tag;
        if (i === 3 || i === 4) {
          var s = r.stateNode.containerInfo;
          if (s === l || s.nodeType === 8 && s.parentNode === l)
            break;
          if (i === 4)
            for (i = r.return; i !== null; ) {
              var a = i.tag;
              if ((a === 3 || a === 4) && (a = i.stateNode.containerInfo, a === l || a.nodeType === 8 && a.parentNode === l))
                return;
              i = i.return;
            }
          for (; s !== null; ) {
            if (i = Ot(s), i === null)
              return;
            if (a = i.tag, a === 5 || a === 6) {
              r = o = i;
              continue e;
            }
            s = s.parentNode;
          }
        }
        r = r.return;
      }
  Iu(function() {
    var u = o, p = Ki(n), d = [];
    e: {
      var g = dc.get(e);
      if (g !== void 0) {
        var y = Zi, x = e;
        switch (e) {
          case "keypress":
            if (Jr(n) === 0)
              break e;
          case "keydown":
          case "keyup":
            y = ap;
            break;
          case "focusin":
            x = "focus", y = po;
            break;
          case "focusout":
            x = "blur", y = po;
            break;
          case "beforeblur":
          case "afterblur":
            y = po;
            break;
          case "click":
            if (n.button === 2)
              break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = ea;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = qf;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = dp;
            break;
          case sc:
          case ac:
          case uc:
            y = Jf;
            break;
          case cc:
            y = pp;
            break;
          case "scroll":
            y = Gf;
            break;
          case "wheel":
            y = hp;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = tp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = na;
        }
        var k = (t & 4) !== 0, E = !k && e === "scroll", m = k ? g !== null ? g + "Capture" : null : g;
        k = [];
        for (var f = u, h; f !== null; ) {
          h = f;
          var w = h.stateNode;
          if (h.tag === 5 && w !== null && (h = w, m !== null && (w = rr(f, m), w != null && k.push(cr(f, w, h)))), E)
            break;
          f = f.return;
        }
        0 < k.length && (g = new y(g, x, null, n, p), d.push({ event: g, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (g = e === "mouseover" || e === "pointerover", y = e === "mouseout" || e === "pointerout", g && n !== qo && (x = n.relatedTarget || n.fromElement) && (Ot(x) || x[tt]))
          break e;
        if ((y || g) && (g = p.window === p ? p : (g = p.ownerDocument) ? g.defaultView || g.parentWindow : window, y ? (x = n.relatedTarget || n.toElement, y = u, x = x ? Ot(x) : null, x !== null && (E = Qt(x), x !== E || x.tag !== 5 && x.tag !== 6) && (x = null)) : (y = null, x = u), y !== x)) {
          if (k = ea, w = "onMouseLeave", m = "onMouseEnter", f = "mouse", (e === "pointerout" || e === "pointerover") && (k = na, w = "onPointerLeave", m = "onPointerEnter", f = "pointer"), E = y == null ? g : en(y), h = x == null ? g : en(x), g = new k(w, f + "leave", y, n, p), g.target = E, g.relatedTarget = h, w = null, Ot(p) === u && (k = new k(m, f + "enter", x, n, p), k.target = h, k.relatedTarget = E, w = k), E = w, y && x)
            t: {
              for (k = y, m = x, f = 0, h = k; h; h = Kt(h))
                f++;
              for (h = 0, w = m; w; w = Kt(w))
                h++;
              for (; 0 < f - h; )
                k = Kt(k), f--;
              for (; 0 < h - f; )
                m = Kt(m), h--;
              for (; f--; ) {
                if (k === m || m !== null && k === m.alternate)
                  break t;
                k = Kt(k), m = Kt(m);
              }
              k = null;
            }
          else
            k = null;
          y !== null && pa(d, g, y, k, !1), x !== null && E !== null && pa(d, E, x, k, !0);
        }
      }
      e: {
        if (g = u ? en(u) : window, y = g.nodeName && g.nodeName.toLowerCase(), y === "select" || y === "input" && g.type === "file")
          var C = Sp;
        else if (oa(g))
          if (nc)
            C = Tp;
          else {
            C = Cp;
            var P = Ep;
          }
        else
          (y = g.nodeName) && y.toLowerCase() === "input" && (g.type === "checkbox" || g.type === "radio") && (C = Np);
        if (C && (C = C(e, u))) {
          tc(d, C, n, p);
          break e;
        }
        P && P(e, g, u), e === "focusout" && (P = g._wrapperState) && P.controlled && g.type === "number" && Qo(g, "number", g.value);
      }
      switch (P = u ? en(u) : window, e) {
        case "focusin":
          (oa(P) || P.contentEditable === "true") && (Zt = P, ri = u, qn = null);
          break;
        case "focusout":
          qn = ri = Zt = null;
          break;
        case "mousedown":
          li = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          li = !1, ca(d, n, p);
          break;
        case "selectionchange":
          if (_p)
            break;
        case "keydown":
        case "keyup":
          ca(d, n, p);
      }
      var N;
      if (es)
        e: {
          switch (e) {
            case "compositionstart":
              var _ = "onCompositionStart";
              break e;
            case "compositionend":
              _ = "onCompositionEnd";
              break e;
            case "compositionupdate":
              _ = "onCompositionUpdate";
              break e;
          }
          _ = void 0;
        }
      else
        Xt ? Ju(e, n) && (_ = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (_ = "onCompositionStart");
      _ && (Zu && n.locale !== "ko" && (Xt || _ !== "onCompositionStart" ? _ === "onCompositionEnd" && Xt && (N = Xu()) : (pt = p, Xi = "value" in pt ? pt.value : pt.textContent, Xt = !0)), P = vl(u, _), 0 < P.length && (_ = new ta(_, e, null, n, p), d.push({ event: _, listeners: P }), N ? _.data = N : (N = ec(n), N !== null && (_.data = N)))), (N = yp ? vp(e, n) : xp(e, n)) && (u = vl(u, "onBeforeInput"), 0 < u.length && (p = new ta("onBeforeInput", "beforeinput", null, n, p), d.push({ event: p, listeners: u }), p.data = N));
    }
    fc(d, t);
  });
}
function cr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function vl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = rr(e, n), o != null && r.unshift(cr(e, o, l)), o = rr(e, t), o != null && r.push(cr(e, o, l))), e = e.return;
  }
  return r;
}
function Kt(e) {
  if (e === null)
    return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function pa(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, a = s.alternate, u = s.stateNode;
    if (a !== null && a === r)
      break;
    s.tag === 5 && u !== null && (s = u, l ? (a = rr(n, o), a != null && i.unshift(cr(n, a, s))) : l || (a = rr(n, o), a != null && i.push(cr(n, a, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var Op = /\r\n?/g, Dp = /\u0000|\uFFFD/g;
function ma(e) {
  return (typeof e == "string" ? e : "" + e).replace(Op, `
`).replace(Dp, "");
}
function Ur(e, t, n) {
  if (t = ma(t), ma(e) !== t && n)
    throw Error(S(425));
}
function xl() {
}
var oi = null, ii = null;
function si(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var ai = typeof setTimeout == "function" ? setTimeout : void 0, zp = typeof clearTimeout == "function" ? clearTimeout : void 0, ha = typeof Promise == "function" ? Promise : void 0, Ip = typeof queueMicrotask == "function" ? queueMicrotask : typeof ha < "u" ? function(e) {
  return ha.resolve(null).then(e).catch($p);
} : ai;
function $p(e) {
  setTimeout(function() {
    throw e;
  });
}
function ko(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8)
      if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), ir(t);
          return;
        }
        r--;
      } else
        n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  ir(t);
}
function vt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3)
      break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?")
        break;
      if (t === "/$")
        return null;
    }
  }
  return e;
}
function ga(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0)
          return e;
        t--;
      } else
        n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Tn = Math.random().toString(36).slice(2), Ve = "__reactFiber$" + Tn, dr = "__reactProps$" + Tn, tt = "__reactContainer$" + Tn, ui = "__reactEvents$" + Tn, Fp = "__reactListeners$" + Tn, Ap = "__reactHandles$" + Tn;
function Ot(e) {
  var t = e[Ve];
  if (t)
    return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[tt] || n[Ve]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
        for (e = ga(e); e !== null; ) {
          if (n = e[Ve])
            return n;
          e = ga(e);
        }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Sr(e) {
  return e = e[Ve] || e[tt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function en(e) {
  if (e.tag === 5 || e.tag === 6)
    return e.stateNode;
  throw Error(S(33));
}
function Bl(e) {
  return e[dr] || null;
}
var ci = [], tn = -1;
function Tt(e) {
  return { current: e };
}
function U(e) {
  0 > tn || (e.current = ci[tn], ci[tn] = null, tn--);
}
function $(e, t) {
  tn++, ci[tn] = e.current, e.current = t;
}
var Ct = {}, ae = Tt(Ct), he = Tt(!1), At = Ct;
function vn(e, t) {
  var n = e.type.contextTypes;
  if (!n)
    return Ct;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n)
    l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function ge(e) {
  return e = e.childContextTypes, e != null;
}
function wl() {
  U(he), U(ae);
}
function ya(e, t, n) {
  if (ae.current !== Ct)
    throw Error(S(168));
  $(ae, t), $(he, n);
}
function mc(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function")
    return n;
  r = r.getChildContext();
  for (var l in r)
    if (!(l in t))
      throw Error(S(108, Ef(e) || "Unknown", l));
  return Q({}, n, r);
}
function kl(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ct, At = ae.current, $(ae, e), $(he, he.current), !0;
}
function va(e, t, n) {
  var r = e.stateNode;
  if (!r)
    throw Error(S(169));
  n ? (e = mc(e, t, At), r.__reactInternalMemoizedMergedChildContext = e, U(he), U(ae), $(ae, e)) : U(he), $(he, n);
}
var Ge = null, Vl = !1, So = !1;
function hc(e) {
  Ge === null ? Ge = [e] : Ge.push(e);
}
function Up(e) {
  Vl = !0, hc(e);
}
function Pt() {
  if (!So && Ge !== null) {
    So = !0;
    var e = 0, t = z;
    try {
      var n = Ge;
      for (z = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      Ge = null, Vl = !1;
    } catch (l) {
      throw Ge !== null && (Ge = Ge.slice(e + 1)), Uu(Yi, Pt), l;
    } finally {
      z = t, So = !1;
    }
  }
  return null;
}
var nn = [], rn = 0, Sl = null, El = 0, Ne = [], Te = 0, Ut = null, qe = 1, Xe = "";
function Lt(e, t) {
  nn[rn++] = El, nn[rn++] = Sl, Sl = e, El = t;
}
function gc(e, t, n) {
  Ne[Te++] = qe, Ne[Te++] = Xe, Ne[Te++] = Ut, Ut = e;
  var r = qe;
  e = Xe;
  var l = 32 - Ie(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - Ie(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, qe = 1 << 32 - Ie(t) + l | n << l | r, Xe = o + e;
  } else
    qe = 1 << o | n << l | r, Xe = e;
}
function ns(e) {
  e.return !== null && (Lt(e, 1), gc(e, 1, 0));
}
function rs(e) {
  for (; e === Sl; )
    Sl = nn[--rn], nn[rn] = null, El = nn[--rn], nn[rn] = null;
  for (; e === Ut; )
    Ut = Ne[--Te], Ne[Te] = null, Xe = Ne[--Te], Ne[Te] = null, qe = Ne[--Te], Ne[Te] = null;
}
var we = null, xe = null, H = !1, De = null;
function yc(e, t) {
  var n = Pe(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function xa(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, we = e, xe = vt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, we = e, xe = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Ut !== null ? { id: qe, overflow: Xe } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Pe(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, we = e, xe = null, !0) : !1;
    default:
      return !1;
  }
}
function di(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function fi(e) {
  if (H) {
    var t = xe;
    if (t) {
      var n = t;
      if (!xa(e, t)) {
        if (di(e))
          throw Error(S(418));
        t = vt(n.nextSibling);
        var r = we;
        t && xa(e, t) ? yc(r, n) : (e.flags = e.flags & -4097 | 2, H = !1, we = e);
      }
    } else {
      if (di(e))
        throw Error(S(418));
      e.flags = e.flags & -4097 | 2, H = !1, we = e;
    }
  }
}
function wa(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  we = e;
}
function Hr(e) {
  if (e !== we)
    return !1;
  if (!H)
    return wa(e), H = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !si(e.type, e.memoizedProps)), t && (t = xe)) {
    if (di(e))
      throw vc(), Error(S(418));
    for (; t; )
      yc(e, t), t = vt(t.nextSibling);
  }
  if (wa(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e)
      throw Error(S(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              xe = vt(e.nextSibling);
              break e;
            }
            t--;
          } else
            n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      xe = null;
    }
  } else
    xe = we ? vt(e.stateNode.nextSibling) : null;
  return !0;
}
function vc() {
  for (var e = xe; e; )
    e = vt(e.nextSibling);
}
function xn() {
  xe = we = null, H = !1;
}
function ls(e) {
  De === null ? De = [e] : De.push(e);
}
var Hp = ot.ReactCurrentBatchConfig;
function In(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1)
          throw Error(S(309));
        var r = n.stateNode;
      }
      if (!r)
        throw Error(S(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var s = l.refs;
        i === null ? delete s[o] : s[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string")
      throw Error(S(284));
    if (!n._owner)
      throw Error(S(290, e));
  }
  return e;
}
function Br(e, t) {
  throw e = Object.prototype.toString.call(t), Error(S(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function ka(e) {
  var t = e._init;
  return t(e._payload);
}
function xc(e) {
  function t(m, f) {
    if (e) {
      var h = m.deletions;
      h === null ? (m.deletions = [f], m.flags |= 16) : h.push(f);
    }
  }
  function n(m, f) {
    if (!e)
      return null;
    for (; f !== null; )
      t(m, f), f = f.sibling;
    return null;
  }
  function r(m, f) {
    for (m = /* @__PURE__ */ new Map(); f !== null; )
      f.key !== null ? m.set(f.key, f) : m.set(f.index, f), f = f.sibling;
    return m;
  }
  function l(m, f) {
    return m = St(m, f), m.index = 0, m.sibling = null, m;
  }
  function o(m, f, h) {
    return m.index = h, e ? (h = m.alternate, h !== null ? (h = h.index, h < f ? (m.flags |= 2, f) : h) : (m.flags |= 2, f)) : (m.flags |= 1048576, f);
  }
  function i(m) {
    return e && m.alternate === null && (m.flags |= 2), m;
  }
  function s(m, f, h, w) {
    return f === null || f.tag !== 6 ? (f = _o(h, m.mode, w), f.return = m, f) : (f = l(f, h), f.return = m, f);
  }
  function a(m, f, h, w) {
    var C = h.type;
    return C === qt ? p(m, f, h.props.children, w, h.key) : f !== null && (f.elementType === C || typeof C == "object" && C !== null && C.$$typeof === ut && ka(C) === f.type) ? (w = l(f, h.props), w.ref = In(m, f, h), w.return = m, w) : (w = il(h.type, h.key, h.props, null, m.mode, w), w.ref = In(m, f, h), w.return = m, w);
  }
  function u(m, f, h, w) {
    return f === null || f.tag !== 4 || f.stateNode.containerInfo !== h.containerInfo || f.stateNode.implementation !== h.implementation ? (f = Ro(h, m.mode, w), f.return = m, f) : (f = l(f, h.children || []), f.return = m, f);
  }
  function p(m, f, h, w, C) {
    return f === null || f.tag !== 7 ? (f = $t(h, m.mode, w, C), f.return = m, f) : (f = l(f, h), f.return = m, f);
  }
  function d(m, f, h) {
    if (typeof f == "string" && f !== "" || typeof f == "number")
      return f = _o("" + f, m.mode, h), f.return = m, f;
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Lr:
          return h = il(f.type, f.key, f.props, null, m.mode, h), h.ref = In(m, null, f), h.return = m, h;
        case bt:
          return f = Ro(f, m.mode, h), f.return = m, f;
        case ut:
          var w = f._init;
          return d(m, w(f._payload), h);
      }
      if (Vn(f) || Ln(f))
        return f = $t(f, m.mode, h, null), f.return = m, f;
      Br(m, f);
    }
    return null;
  }
  function g(m, f, h, w) {
    var C = f !== null ? f.key : null;
    if (typeof h == "string" && h !== "" || typeof h == "number")
      return C !== null ? null : s(m, f, "" + h, w);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Lr:
          return h.key === C ? a(m, f, h, w) : null;
        case bt:
          return h.key === C ? u(m, f, h, w) : null;
        case ut:
          return C = h._init, g(
            m,
            f,
            C(h._payload),
            w
          );
      }
      if (Vn(h) || Ln(h))
        return C !== null ? null : p(m, f, h, w, null);
      Br(m, h);
    }
    return null;
  }
  function y(m, f, h, w, C) {
    if (typeof w == "string" && w !== "" || typeof w == "number")
      return m = m.get(h) || null, s(f, m, "" + w, C);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case Lr:
          return m = m.get(w.key === null ? h : w.key) || null, a(f, m, w, C);
        case bt:
          return m = m.get(w.key === null ? h : w.key) || null, u(f, m, w, C);
        case ut:
          var P = w._init;
          return y(m, f, h, P(w._payload), C);
      }
      if (Vn(w) || Ln(w))
        return m = m.get(h) || null, p(f, m, w, C, null);
      Br(f, w);
    }
    return null;
  }
  function x(m, f, h, w) {
    for (var C = null, P = null, N = f, _ = f = 0, I = null; N !== null && _ < h.length; _++) {
      N.index > _ ? (I = N, N = null) : I = N.sibling;
      var R = g(m, N, h[_], w);
      if (R === null) {
        N === null && (N = I);
        break;
      }
      e && N && R.alternate === null && t(m, N), f = o(R, f, _), P === null ? C = R : P.sibling = R, P = R, N = I;
    }
    if (_ === h.length)
      return n(m, N), H && Lt(m, _), C;
    if (N === null) {
      for (; _ < h.length; _++)
        N = d(m, h[_], w), N !== null && (f = o(N, f, _), P === null ? C = N : P.sibling = N, P = N);
      return H && Lt(m, _), C;
    }
    for (N = r(m, N); _ < h.length; _++)
      I = y(N, m, _, h[_], w), I !== null && (e && I.alternate !== null && N.delete(I.key === null ? _ : I.key), f = o(I, f, _), P === null ? C = I : P.sibling = I, P = I);
    return e && N.forEach(function(le) {
      return t(m, le);
    }), H && Lt(m, _), C;
  }
  function k(m, f, h, w) {
    var C = Ln(h);
    if (typeof C != "function")
      throw Error(S(150));
    if (h = C.call(h), h == null)
      throw Error(S(151));
    for (var P = C = null, N = f, _ = f = 0, I = null, R = h.next(); N !== null && !R.done; _++, R = h.next()) {
      N.index > _ ? (I = N, N = null) : I = N.sibling;
      var le = g(m, N, R.value, w);
      if (le === null) {
        N === null && (N = I);
        break;
      }
      e && N && le.alternate === null && t(m, N), f = o(le, f, _), P === null ? C = le : P.sibling = le, P = le, N = I;
    }
    if (R.done)
      return n(
        m,
        N
      ), H && Lt(m, _), C;
    if (N === null) {
      for (; !R.done; _++, R = h.next())
        R = d(m, R.value, w), R !== null && (f = o(R, f, _), P === null ? C = R : P.sibling = R, P = R);
      return H && Lt(m, _), C;
    }
    for (N = r(m, N); !R.done; _++, R = h.next())
      R = y(N, m, _, R.value, w), R !== null && (e && R.alternate !== null && N.delete(R.key === null ? _ : R.key), f = o(R, f, _), P === null ? C = R : P.sibling = R, P = R);
    return e && N.forEach(function(st) {
      return t(m, st);
    }), H && Lt(m, _), C;
  }
  function E(m, f, h, w) {
    if (typeof h == "object" && h !== null && h.type === qt && h.key === null && (h = h.props.children), typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Lr:
          e: {
            for (var C = h.key, P = f; P !== null; ) {
              if (P.key === C) {
                if (C = h.type, C === qt) {
                  if (P.tag === 7) {
                    n(m, P.sibling), f = l(P, h.props.children), f.return = m, m = f;
                    break e;
                  }
                } else if (P.elementType === C || typeof C == "object" && C !== null && C.$$typeof === ut && ka(C) === P.type) {
                  n(m, P.sibling), f = l(P, h.props), f.ref = In(m, P, h), f.return = m, m = f;
                  break e;
                }
                n(m, P);
                break;
              } else
                t(m, P);
              P = P.sibling;
            }
            h.type === qt ? (f = $t(h.props.children, m.mode, w, h.key), f.return = m, m = f) : (w = il(h.type, h.key, h.props, null, m.mode, w), w.ref = In(m, f, h), w.return = m, m = w);
          }
          return i(m);
        case bt:
          e: {
            for (P = h.key; f !== null; ) {
              if (f.key === P)
                if (f.tag === 4 && f.stateNode.containerInfo === h.containerInfo && f.stateNode.implementation === h.implementation) {
                  n(m, f.sibling), f = l(f, h.children || []), f.return = m, m = f;
                  break e;
                } else {
                  n(m, f);
                  break;
                }
              else
                t(m, f);
              f = f.sibling;
            }
            f = Ro(h, m.mode, w), f.return = m, m = f;
          }
          return i(m);
        case ut:
          return P = h._init, E(m, f, P(h._payload), w);
      }
      if (Vn(h))
        return x(m, f, h, w);
      if (Ln(h))
        return k(m, f, h, w);
      Br(m, h);
    }
    return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h, f !== null && f.tag === 6 ? (n(m, f.sibling), f = l(f, h), f.return = m, m = f) : (n(m, f), f = _o(h, m.mode, w), f.return = m, m = f), i(m)) : n(m, f);
  }
  return E;
}
var wn = xc(!0), wc = xc(!1), Cl = Tt(null), Nl = null, ln = null, os = null;
function is() {
  os = ln = Nl = null;
}
function ss(e) {
  var t = Cl.current;
  U(Cl), e._currentValue = t;
}
function pi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n)
      break;
    e = e.return;
  }
}
function fn(e, t) {
  Nl = e, os = ln = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (me = !0), e.firstContext = null);
}
function _e(e) {
  var t = e._currentValue;
  if (os !== e)
    if (e = { context: e, memoizedValue: t, next: null }, ln === null) {
      if (Nl === null)
        throw Error(S(308));
      ln = e, Nl.dependencies = { lanes: 0, firstContext: e };
    } else
      ln = ln.next = e;
  return t;
}
var Dt = null;
function as(e) {
  Dt === null ? Dt = [e] : Dt.push(e);
}
function kc(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, as(t)) : (n.next = l.next, l.next = n), t.interleaved = n, nt(e, r);
}
function nt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var ct = !1;
function us(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Sc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ze(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function xt(e, t, n) {
  var r = e.updateQueue;
  if (r === null)
    return null;
  if (r = r.shared, D & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, nt(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, as(r)) : (t.next = l.next, l.next = t), r.interleaved = t, nt(e, n);
}
function el(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Gi(e, n);
  }
}
function Sa(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? l = o = i : o = o.next = i, n = n.next;
      } while (n !== null);
      o === null ? l = o = t : o = o.next = t;
    } else
      l = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Tl(e, t, n, r) {
  var l = e.updateQueue;
  ct = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var a = s, u = a.next;
    a.next = null, i === null ? o = u : i.next = u, i = a;
    var p = e.alternate;
    p !== null && (p = p.updateQueue, s = p.lastBaseUpdate, s !== i && (s === null ? p.firstBaseUpdate = u : s.next = u, p.lastBaseUpdate = a));
  }
  if (o !== null) {
    var d = l.baseState;
    i = 0, p = u = a = null, s = o;
    do {
      var g = s.lane, y = s.eventTime;
      if ((r & g) === g) {
        p !== null && (p = p.next = {
          eventTime: y,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var x = e, k = s;
          switch (g = t, y = n, k.tag) {
            case 1:
              if (x = k.payload, typeof x == "function") {
                d = x.call(y, d, g);
                break e;
              }
              d = x;
              break e;
            case 3:
              x.flags = x.flags & -65537 | 128;
            case 0:
              if (x = k.payload, g = typeof x == "function" ? x.call(y, d, g) : x, g == null)
                break e;
              d = Q({}, d, g);
              break e;
            case 2:
              ct = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, g = l.effects, g === null ? l.effects = [s] : g.push(s));
      } else
        y = { eventTime: y, lane: g, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, p === null ? (u = p = y, a = d) : p = p.next = y, i |= g;
      if (s = s.next, s === null) {
        if (s = l.shared.pending, s === null)
          break;
        g = s, s = g.next, g.next = null, l.lastBaseUpdate = g, l.shared.pending = null;
      }
    } while (1);
    if (p === null && (a = d), l.baseState = a, l.firstBaseUpdate = u, l.lastBaseUpdate = p, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else
      o === null && (l.shared.lanes = 0);
    Bt |= i, e.lanes = i, e.memoizedState = d;
  }
}
function Ea(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null)
    for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function")
          throw Error(S(191, l));
        l.call(r);
      }
    }
}
var Er = {}, Qe = Tt(Er), fr = Tt(Er), pr = Tt(Er);
function zt(e) {
  if (e === Er)
    throw Error(S(174));
  return e;
}
function cs(e, t) {
  switch ($(pr, t), $(fr, e), $(Qe, Er), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Yo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Yo(t, e);
  }
  U(Qe), $(Qe, t);
}
function kn() {
  U(Qe), U(fr), U(pr);
}
function Ec(e) {
  zt(pr.current);
  var t = zt(Qe.current), n = Yo(t, e.type);
  t !== n && ($(fr, e), $(Qe, n));
}
function ds(e) {
  fr.current === e && (U(Qe), U(fr));
}
var B = Tt(0);
function Pl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!"))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128)
        return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e)
      break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e)
        return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Eo = [];
function fs() {
  for (var e = 0; e < Eo.length; e++)
    Eo[e]._workInProgressVersionPrimary = null;
  Eo.length = 0;
}
var tl = ot.ReactCurrentDispatcher, Co = ot.ReactCurrentBatchConfig, Ht = 0, V = null, q = null, J = null, jl = !1, Xn = !1, mr = 0, Bp = 0;
function oe() {
  throw Error(S(321));
}
function ps(e, t) {
  if (t === null)
    return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Fe(e[n], t[n]))
      return !1;
  return !0;
}
function ms(e, t, n, r, l, o) {
  if (Ht = o, V = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, tl.current = e === null || e.memoizedState === null ? Kp : Yp, e = n(r, l), Xn) {
    o = 0;
    do {
      if (Xn = !1, mr = 0, 25 <= o)
        throw Error(S(301));
      o += 1, J = q = null, t.updateQueue = null, tl.current = Gp, e = n(r, l);
    } while (Xn);
  }
  if (tl.current = _l, t = q !== null && q.next !== null, Ht = 0, J = q = V = null, jl = !1, t)
    throw Error(S(300));
  return e;
}
function hs() {
  var e = mr !== 0;
  return mr = 0, e;
}
function Be() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return J === null ? V.memoizedState = J = e : J = J.next = e, J;
}
function Re() {
  if (q === null) {
    var e = V.alternate;
    e = e !== null ? e.memoizedState : null;
  } else
    e = q.next;
  var t = J === null ? V.memoizedState : J.next;
  if (t !== null)
    J = t, q = e;
  else {
    if (e === null)
      throw Error(S(310));
    q = e, e = { memoizedState: q.memoizedState, baseState: q.baseState, baseQueue: q.baseQueue, queue: q.queue, next: null }, J === null ? V.memoizedState = J = e : J = J.next = e;
  }
  return J;
}
function hr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function No(e) {
  var t = Re(), n = t.queue;
  if (n === null)
    throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = q, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var s = i = null, a = null, u = o;
    do {
      var p = u.lane;
      if ((Ht & p) === p)
        a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var d = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null
        };
        a === null ? (s = a = d, i = r) : a = a.next = d, V.lanes |= p, Bt |= p;
      }
      u = u.next;
    } while (u !== null && u !== o);
    a === null ? i = r : a.next = s, Fe(r, t.memoizedState) || (me = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, V.lanes |= o, Bt |= o, l = l.next;
    while (l !== e);
  } else
    l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function To(e) {
  var t = Re(), n = t.queue;
  if (n === null)
    throw Error(S(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    Fe(o, t.memoizedState) || (me = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function Cc() {
}
function Nc(e, t) {
  var n = V, r = Re(), l = t(), o = !Fe(r.memoizedState, l);
  if (o && (r.memoizedState = l, me = !0), r = r.queue, gs(jc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || J !== null && J.memoizedState.tag & 1) {
    if (n.flags |= 2048, gr(9, Pc.bind(null, n, r, l, t), void 0, null), ee === null)
      throw Error(S(349));
    Ht & 30 || Tc(n, t, l);
  }
  return l;
}
function Tc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = V.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, V.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function Pc(e, t, n, r) {
  t.value = n, t.getSnapshot = r, _c(t) && Rc(e);
}
function jc(e, t, n) {
  return n(function() {
    _c(t) && Rc(e);
  });
}
function _c(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Fe(e, n);
  } catch {
    return !0;
  }
}
function Rc(e) {
  var t = nt(e, 1);
  t !== null && $e(t, e, 1, -1);
}
function Ca(e) {
  var t = Be();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: hr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Qp.bind(null, V, e), [t.memoizedState, e];
}
function gr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = V.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, V.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Lc() {
  return Re().memoizedState;
}
function nl(e, t, n, r) {
  var l = Be();
  V.flags |= e, l.memoizedState = gr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Wl(e, t, n, r) {
  var l = Re();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (q !== null) {
    var i = q.memoizedState;
    if (o = i.destroy, r !== null && ps(r, i.deps)) {
      l.memoizedState = gr(t, n, o, r);
      return;
    }
  }
  V.flags |= e, l.memoizedState = gr(1 | t, n, o, r);
}
function Na(e, t) {
  return nl(8390656, 8, e, t);
}
function gs(e, t) {
  return Wl(2048, 8, e, t);
}
function Mc(e, t) {
  return Wl(4, 2, e, t);
}
function Oc(e, t) {
  return Wl(4, 4, e, t);
}
function Dc(e, t) {
  if (typeof t == "function")
    return e = e(), t(e), function() {
      t(null);
    };
  if (t != null)
    return e = e(), t.current = e, function() {
      t.current = null;
    };
}
function zc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Wl(4, 4, Dc.bind(null, t, e), n);
}
function ys() {
}
function Ic(e, t) {
  var n = Re();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ps(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function $c(e, t) {
  var n = Re();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && ps(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Fc(e, t, n) {
  return Ht & 21 ? (Fe(n, t) || (n = Vu(), V.lanes |= n, Bt |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, me = !0), e.memoizedState = n);
}
function Vp(e, t) {
  var n = z;
  z = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = Co.transition;
  Co.transition = {};
  try {
    e(!1), t();
  } finally {
    z = n, Co.transition = r;
  }
}
function Ac() {
  return Re().memoizedState;
}
function Wp(e, t, n) {
  var r = kt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Uc(e))
    Hc(t, n);
  else if (n = kc(e, t, n, r), n !== null) {
    var l = ce();
    $e(n, e, r, l), Bc(n, t, r);
  }
}
function Qp(e, t, n) {
  var r = kt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Uc(e))
    Hc(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
      try {
        var i = t.lastRenderedState, s = o(i, n);
        if (l.hasEagerState = !0, l.eagerState = s, Fe(s, i)) {
          var a = t.interleaved;
          a === null ? (l.next = l, as(t)) : (l.next = a.next, a.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
    n = kc(e, t, l, r), n !== null && (l = ce(), $e(n, e, r, l), Bc(n, t, r));
  }
}
function Uc(e) {
  var t = e.alternate;
  return e === V || t !== null && t === V;
}
function Hc(e, t) {
  Xn = jl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Bc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Gi(e, n);
  }
}
var _l = { readContext: _e, useCallback: oe, useContext: oe, useEffect: oe, useImperativeHandle: oe, useInsertionEffect: oe, useLayoutEffect: oe, useMemo: oe, useReducer: oe, useRef: oe, useState: oe, useDebugValue: oe, useDeferredValue: oe, useTransition: oe, useMutableSource: oe, useSyncExternalStore: oe, useId: oe, unstable_isNewReconciler: !1 }, Kp = { readContext: _e, useCallback: function(e, t) {
  return Be().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: _e, useEffect: Na, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, nl(
    4194308,
    4,
    Dc.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return nl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return nl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Be();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Be();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Wp.bind(null, V, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Be();
  return e = { current: e }, t.memoizedState = e;
}, useState: Ca, useDebugValue: ys, useDeferredValue: function(e) {
  return Be().memoizedState = e;
}, useTransition: function() {
  var e = Ca(!1), t = e[0];
  return e = Vp.bind(null, e[1]), Be().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = V, l = Be();
  if (H) {
    if (n === void 0)
      throw Error(S(407));
    n = n();
  } else {
    if (n = t(), ee === null)
      throw Error(S(349));
    Ht & 30 || Tc(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, Na(jc.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, gr(9, Pc.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = Be(), t = ee.identifierPrefix;
  if (H) {
    var n = Xe, r = qe;
    n = (r & ~(1 << 32 - Ie(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = mr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else
    n = Bp++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, Yp = {
  readContext: _e,
  useCallback: Ic,
  useContext: _e,
  useEffect: gs,
  useImperativeHandle: zc,
  useInsertionEffect: Mc,
  useLayoutEffect: Oc,
  useMemo: $c,
  useReducer: No,
  useRef: Lc,
  useState: function() {
    return No(hr);
  },
  useDebugValue: ys,
  useDeferredValue: function(e) {
    var t = Re();
    return Fc(t, q.memoizedState, e);
  },
  useTransition: function() {
    var e = No(hr)[0], t = Re().memoizedState;
    return [e, t];
  },
  useMutableSource: Cc,
  useSyncExternalStore: Nc,
  useId: Ac,
  unstable_isNewReconciler: !1
}, Gp = { readContext: _e, useCallback: Ic, useContext: _e, useEffect: gs, useImperativeHandle: zc, useInsertionEffect: Mc, useLayoutEffect: Oc, useMemo: $c, useReducer: To, useRef: Lc, useState: function() {
  return To(hr);
}, useDebugValue: ys, useDeferredValue: function(e) {
  var t = Re();
  return q === null ? t.memoizedState = e : Fc(t, q.memoizedState, e);
}, useTransition: function() {
  var e = To(hr)[0], t = Re().memoizedState;
  return [e, t];
}, useMutableSource: Cc, useSyncExternalStore: Nc, useId: Ac, unstable_isNewReconciler: !1 };
function Me(e, t) {
  if (e && e.defaultProps) {
    t = Q({}, t), e = e.defaultProps;
    for (var n in e)
      t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function mi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : Q({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Ql = { isMounted: function(e) {
  return (e = e._reactInternals) ? Qt(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = ce(), l = kt(e), o = Ze(r, l);
  o.payload = t, n != null && (o.callback = n), t = xt(e, o, l), t !== null && ($e(t, e, l, r), el(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = ce(), l = kt(e), o = Ze(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = xt(e, o, l), t !== null && ($e(t, e, l, r), el(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = ce(), r = kt(e), l = Ze(n, r);
  l.tag = 2, t != null && (l.callback = t), t = xt(e, l, r), t !== null && ($e(t, e, r, n), el(t, e, r));
} };
function Ta(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !ar(n, r) || !ar(l, o) : !0;
}
function Vc(e, t, n) {
  var r = !1, l = Ct, o = t.contextType;
  return typeof o == "object" && o !== null ? o = _e(o) : (l = ge(t) ? At : ae.current, r = t.contextTypes, o = (r = r != null) ? vn(e, l) : Ct), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Ql, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Pa(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ql.enqueueReplaceState(t, t.state, null);
}
function hi(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, us(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = _e(o) : (o = ge(t) ? At : ae.current, l.context = vn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (mi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Ql.enqueueReplaceState(l, l.state, null), Tl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Sn(e, t) {
  try {
    var n = "", r = t;
    do
      n += Sf(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Po(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function gi(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var bp = typeof WeakMap == "function" ? WeakMap : Map;
function Wc(e, t, n) {
  n = Ze(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ll || (Ll = !0, Ti = r), gi(e, t);
  }, n;
}
function Qc(e, t, n) {
  n = Ze(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      gi(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    gi(e, t), typeof r != "function" && (wt === null ? wt = /* @__PURE__ */ new Set([this]) : wt.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function ja(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new bp();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else
    l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = um.bind(null, e, t, n), t.then(e, e));
}
function _a(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t)
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ra(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ze(-1, 1), t.tag = 2, xt(n, t, 1))), n.lanes |= 1), e);
}
var qp = ot.ReactCurrentOwner, me = !1;
function ue(e, t, n, r) {
  t.child = e === null ? wc(t, null, n, r) : wn(t, e.child, n, r);
}
function La(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return fn(t, l), r = ms(e, t, n, r, o, l), n = hs(), e !== null && !me ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (H && n && ns(t), t.flags |= 1, ue(e, t, r, l), t.child);
}
function Ma(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Ns(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Kc(e, t, o, r, l)) : (e = il(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : ar, n(i, r) && e.ref === t.ref)
      return rt(e, t, l);
  }
  return t.flags |= 1, e = St(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Kc(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (ar(o, r) && e.ref === t.ref)
      if (me = !1, t.pendingProps = r = o, (e.lanes & l) !== 0)
        e.flags & 131072 && (me = !0);
      else
        return t.lanes = e.lanes, rt(e, t, l);
  }
  return yi(e, t, n, r, l);
}
function Yc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, $(sn, ve), ve |= n;
    else {
      if (!(n & 1073741824))
        return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, $(sn, ve), ve |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, $(sn, ve), ve |= r;
    }
  else
    o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, $(sn, ve), ve |= r;
  return ue(e, t, l, n), t.child;
}
function Gc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function yi(e, t, n, r, l) {
  var o = ge(n) ? At : ae.current;
  return o = vn(t, o), fn(t, l), n = ms(e, t, n, r, o, l), r = hs(), e !== null && !me ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, rt(e, t, l)) : (H && r && ns(t), t.flags |= 1, ue(e, t, n, l), t.child);
}
function Oa(e, t, n, r, l) {
  if (ge(n)) {
    var o = !0;
    kl(t);
  } else
    o = !1;
  if (fn(t, l), t.stateNode === null)
    rl(e, t), Vc(t, n, r), hi(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var a = i.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = _e(u) : (u = ge(n) ? At : ae.current, u = vn(t, u));
    var p = n.getDerivedStateFromProps, d = typeof p == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    d || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || a !== u) && Pa(t, i, r, u), ct = !1;
    var g = t.memoizedState;
    i.state = g, Tl(t, r, i, l), a = t.memoizedState, s !== r || g !== a || he.current || ct ? (typeof p == "function" && (mi(t, n, p, r), a = t.memoizedState), (s = ct || Ta(t, n, s, r, g, a, u)) ? (d || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), i.props = r, i.state = a, i.context = u, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, Sc(e, t), s = t.memoizedProps, u = t.type === t.elementType ? s : Me(t.type, s), i.props = u, d = t.pendingProps, g = i.context, a = n.contextType, typeof a == "object" && a !== null ? a = _e(a) : (a = ge(n) ? At : ae.current, a = vn(t, a));
    var y = n.getDerivedStateFromProps;
    (p = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== d || g !== a) && Pa(t, i, r, a), ct = !1, g = t.memoizedState, i.state = g, Tl(t, r, i, l);
    var x = t.memoizedState;
    s !== d || g !== x || he.current || ct ? (typeof y == "function" && (mi(t, n, y, r), x = t.memoizedState), (u = ct || Ta(t, n, u, r, g, x, a) || !1) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, x, a), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, x, a)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = x), i.props = r, i.state = x, i.context = a, r = u) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && g === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return vi(e, t, n, r, o, l);
}
function vi(e, t, n, r, l, o) {
  Gc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i)
    return l && va(t, n, !1), rt(e, t, o);
  r = t.stateNode, qp.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = wn(t, e.child, null, o), t.child = wn(t, null, s, o)) : ue(e, t, s, o), t.memoizedState = r.state, l && va(t, n, !0), t.child;
}
function bc(e) {
  var t = e.stateNode;
  t.pendingContext ? ya(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ya(e, t.context, !1), cs(e, t.containerInfo);
}
function Da(e, t, n, r, l) {
  return xn(), ls(l), t.flags |= 256, ue(e, t, n, r), t.child;
}
var xi = { dehydrated: null, treeContext: null, retryLane: 0 };
function wi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function qc(e, t, n) {
  var r = t.pendingProps, l = B.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), $(B, l & 1), e === null)
    return fi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Gl(i, r, 0, null), e = $t(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = wi(n), t.memoizedState = xi, e) : vs(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null))
    return Xp(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = St(l, a), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = St(s, o) : (o = $t(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? wi(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = xi, r;
  }
  return o = e.child, e = o.sibling, r = St(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function vs(e, t) {
  return t = Gl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function Vr(e, t, n, r) {
  return r !== null && ls(r), wn(t, e.child, null, n), e = vs(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function Xp(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = Po(Error(S(422))), Vr(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Gl({ mode: "visible", children: r.children }, l, 0, null), o = $t(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && wn(t, e.child, null, i), t.child.memoizedState = wi(i), t.memoizedState = xi, o);
  if (!(t.mode & 1))
    return Vr(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r)
      var s = r.dgst;
    return r = s, o = Error(S(419)), r = Po(o, r, void 0), Vr(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, me || s) {
    if (r = ee, r !== null) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, nt(e, l), $e(r, e, l, -1));
    }
    return Cs(), r = Po(Error(S(421))), Vr(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = cm.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, xe = vt(l.nextSibling), we = t, H = !0, De = null, e !== null && (Ne[Te++] = qe, Ne[Te++] = Xe, Ne[Te++] = Ut, qe = e.id, Xe = e.overflow, Ut = t), t = vs(t, r.children), t.flags |= 4096, t);
}
function za(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), pi(e.return, t, n);
}
function jo(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Xc(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if (ue(e, t, r.children, n), r = B.current, r & 2)
    r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128)
      e:
        for (e = t.child; e !== null; ) {
          if (e.tag === 13)
            e.memoizedState !== null && za(e, n, t);
          else if (e.tag === 19)
            za(e, n, t);
          else if (e.child !== null) {
            e.child.return = e, e = e.child;
            continue;
          }
          if (e === t)
            break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t)
              break e;
            e = e.return;
          }
          e.sibling.return = e.return, e = e.sibling;
        }
    r &= 1;
  }
  if ($(B, r), !(t.mode & 1))
    t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          e = n.alternate, e !== null && Pl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), jo(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Pl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        jo(t, !0, n, null, o);
        break;
      case "together":
        jo(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function rl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function rt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Bt |= t.lanes, !(n & t.childLanes))
    return null;
  if (e !== null && t.child !== e.child)
    throw Error(S(153));
  if (t.child !== null) {
    for (e = t.child, n = St(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
      e = e.sibling, n = n.sibling = St(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function Zp(e, t, n) {
  switch (t.tag) {
    case 3:
      bc(t), xn();
      break;
    case 5:
      Ec(t);
      break;
    case 1:
      ge(t.type) && kl(t);
      break;
    case 4:
      cs(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      $(Cl, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? ($(B, B.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? qc(e, t, n) : ($(B, B.current & 1), e = rt(e, t, n), e !== null ? e.sibling : null);
      $(B, B.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r)
          return Xc(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), $(B, B.current), r)
        break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Yc(e, t, n);
  }
  return rt(e, t, n);
}
var Zc, ki, Jc, ed;
Zc = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6)
      e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t)
      break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t)
        return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
ki = function() {
};
Jc = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, zt(Qe.current);
    var o = null;
    switch (n) {
      case "input":
        l = Vo(e, l), r = Vo(e, r), o = [];
        break;
      case "select":
        l = Q({}, l, { value: void 0 }), r = Q({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Ko(e, l), r = Ko(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = xl);
    }
    Go(n, r);
    var i;
    n = null;
    for (u in l)
      if (!r.hasOwnProperty(u) && l.hasOwnProperty(u) && l[u] != null)
        if (u === "style") {
          var s = l[u];
          for (i in s)
            s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
        } else
          u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (tr.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (s = l != null ? l[u] : void 0, r.hasOwnProperty(u) && a !== s && (a != null || s != null))
        if (u === "style")
          if (s) {
            for (i in s)
              !s.hasOwnProperty(i) || a && a.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
            for (i in a)
              a.hasOwnProperty(i) && s[i] !== a[i] && (n || (n = {}), n[i] = a[i]);
          } else
            n || (o || (o = []), o.push(
              u,
              n
            )), n = a;
        else
          u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, s = s ? s.__html : void 0, a != null && s !== a && (o = o || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (o = o || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (tr.hasOwnProperty(u) ? (a != null && u === "onScroll" && A("scroll", e), o || s === a || (o = [])) : (o = o || []).push(u, a));
    }
    n && (o = o || []).push("style", n);
    var u = o;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
ed = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function $n(e, t) {
  if (!H)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
}
function ie(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t)
    for (var l = e.child; l !== null; )
      n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else
    for (l = e.child; l !== null; )
      n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Jp(e, t, n) {
  var r = t.pendingProps;
  switch (rs(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return ie(t), null;
    case 1:
      return ge(t.type) && wl(), ie(t), null;
    case 3:
      return r = t.stateNode, kn(), U(he), U(ae), fs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Hr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, De !== null && (_i(De), De = null))), ki(e, t), ie(t), null;
    case 5:
      ds(t);
      var l = zt(pr.current);
      if (n = t.type, e !== null && t.stateNode != null)
        Jc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null)
            throw Error(S(166));
          return ie(t), null;
        }
        if (e = zt(Qe.current), Hr(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[Ve] = t, r[dr] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              A("cancel", r), A("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              A("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Qn.length; l++)
                A(Qn[l], r);
              break;
            case "source":
              A("error", r);
              break;
            case "img":
            case "image":
            case "link":
              A(
                "error",
                r
              ), A("load", r);
              break;
            case "details":
              A("toggle", r);
              break;
            case "input":
              Ws(r, o), A("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, A("invalid", r);
              break;
            case "textarea":
              Ks(r, o), A("invalid", r);
          }
          Go(n, o), l = null;
          for (var i in o)
            if (o.hasOwnProperty(i)) {
              var s = o[i];
              i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Ur(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Ur(
                r.textContent,
                s,
                e
              ), l = ["children", "" + s]) : tr.hasOwnProperty(i) && s != null && i === "onScroll" && A("scroll", r);
            }
          switch (n) {
            case "input":
              Mr(r), Qs(r, o, !0);
              break;
            case "textarea":
              Mr(r), Ys(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = xl);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ju(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[Ve] = t, e[dr] = r, Zc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = bo(n, r), n) {
              case "dialog":
                A("cancel", e), A("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                A("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < Qn.length; l++)
                  A(Qn[l], e);
                l = r;
                break;
              case "source":
                A("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                A(
                  "error",
                  e
                ), A("load", e), l = r;
                break;
              case "details":
                A("toggle", e), l = r;
                break;
              case "input":
                Ws(e, r), l = Vo(e, r), A("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = Q({}, r, { value: void 0 }), A("invalid", e);
                break;
              case "textarea":
                Ks(e, r), l = Ko(e, r), A("invalid", e);
                break;
              default:
                l = r;
            }
            Go(n, l), s = l;
            for (o in s)
              if (s.hasOwnProperty(o)) {
                var a = s[o];
                o === "style" ? Lu(e, a) : o === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && _u(e, a)) : o === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && nr(e, a) : typeof a == "number" && nr(e, "" + a) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (tr.hasOwnProperty(o) ? a != null && o === "onScroll" && A("scroll", e) : a != null && Bi(e, o, a, i));
              }
            switch (n) {
              case "input":
                Mr(e), Qs(e, r, !1);
                break;
              case "textarea":
                Mr(e), Ys(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Et(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? an(e, !!r.multiple, o, !1) : r.defaultValue != null && an(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = xl);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return ie(t), null;
    case 6:
      if (e && t.stateNode != null)
        ed(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null)
          throw Error(S(166));
        if (n = zt(pr.current), zt(Qe.current), Hr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Ve] = t, (o = r.nodeValue !== n) && (e = we, e !== null))
            switch (e.tag) {
              case 3:
                Ur(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Ur(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          o && (t.flags |= 4);
        } else
          r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ve] = t, t.stateNode = r;
      }
      return ie(t), null;
    case 13:
      if (U(B), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (H && xe !== null && t.mode & 1 && !(t.flags & 128))
          vc(), xn(), t.flags |= 98560, o = !1;
        else if (o = Hr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o)
              throw Error(S(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o)
              throw Error(S(317));
            o[Ve] = t;
          } else
            xn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          ie(t), o = !1;
        } else
          De !== null && (_i(De), De = null), o = !0;
        if (!o)
          return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || B.current & 1 ? X === 0 && (X = 3) : Cs())), t.updateQueue !== null && (t.flags |= 4), ie(t), null);
    case 4:
      return kn(), ki(e, t), e === null && ur(t.stateNode.containerInfo), ie(t), null;
    case 10:
      return ss(t.type._context), ie(t), null;
    case 17:
      return ge(t.type) && wl(), ie(t), null;
    case 19:
      if (U(B), o = t.memoizedState, o === null)
        return ie(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null)
        if (r)
          $n(o, !1);
        else {
          if (X !== 0 || e !== null && e.flags & 128)
            for (e = t.child; e !== null; ) {
              if (i = Pl(e), i !== null) {
                for (t.flags |= 128, $n(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; )
                  o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
                return $(B, B.current & 1 | 2), t.child;
              }
              e = e.sibling;
            }
          o.tail !== null && G() > En && (t.flags |= 128, r = !0, $n(o, !1), t.lanes = 4194304);
        }
      else {
        if (!r)
          if (e = Pl(i), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), $n(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !H)
              return ie(t), null;
          } else
            2 * G() - o.renderingStartTime > En && n !== 1073741824 && (t.flags |= 128, r = !0, $n(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = G(), t.sibling = null, n = B.current, $(B, r ? n & 1 | 2 : n & 1), t) : (ie(t), null);
    case 22:
    case 23:
      return Es(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? ve & 1073741824 && (ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ie(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(S(156, t.tag));
}
function em(e, t) {
  switch (rs(t), t.tag) {
    case 1:
      return ge(t.type) && wl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return kn(), U(he), U(ae), fs(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ds(t), null;
    case 13:
      if (U(B), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null)
          throw Error(S(340));
        xn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return U(B), null;
    case 4:
      return kn(), null;
    case 10:
      return ss(t.type._context), null;
    case 22:
    case 23:
      return Es(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Wr = !1, se = !1, tm = typeof WeakSet == "function" ? WeakSet : Set, T = null;
function on(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        K(e, t, r);
      }
    else
      n.current = null;
}
function Si(e, t, n) {
  try {
    n();
  } catch (r) {
    K(e, t, r);
  }
}
var Ia = !1;
function nm(e, t) {
  if (oi = gl, e = oc(), ts(e)) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0, s = -1, a = -1, u = 0, p = 0, d = e, g = null;
          t:
            for (; ; ) {
              for (var y; d !== n || l !== 0 && d.nodeType !== 3 || (s = i + l), d !== o || r !== 0 && d.nodeType !== 3 || (a = i + r), d.nodeType === 3 && (i += d.nodeValue.length), (y = d.firstChild) !== null; )
                g = d, d = y;
              for (; ; ) {
                if (d === e)
                  break t;
                if (g === n && ++u === l && (s = i), g === o && ++p === r && (a = i), (y = d.nextSibling) !== null)
                  break;
                d = g, g = d.parentNode;
              }
              d = y;
            }
          n = s === -1 || a === -1 ? null : { start: s, end: a };
        } else
          n = null;
      }
    n = n || { start: 0, end: 0 };
  } else
    n = null;
  for (ii = { focusedElem: e, selectionRange: n }, gl = !1, T = t; T !== null; )
    if (t = T, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null)
      e.return = t, T = e;
    else
      for (; T !== null; ) {
        t = T;
        try {
          var x = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (x !== null) {
                  var k = x.memoizedProps, E = x.memoizedState, m = t.stateNode, f = m.getSnapshotBeforeUpdate(t.elementType === t.type ? k : Me(t.type, k), E);
                  m.__reactInternalSnapshotBeforeUpdate = f;
                }
                break;
              case 3:
                var h = t.stateNode.containerInfo;
                h.nodeType === 1 ? h.textContent = "" : h.nodeType === 9 && h.documentElement && h.removeChild(h.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(S(163));
            }
        } catch (w) {
          K(t, t.return, w);
        }
        if (e = t.sibling, e !== null) {
          e.return = t.return, T = e;
          break;
        }
        T = t.return;
      }
  return x = Ia, Ia = !1, x;
}
function Zn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Si(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Kl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ei(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function td(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, td(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ve], delete t[dr], delete t[ui], delete t[Fp], delete t[Ap])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function nd(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function $a(e) {
  e:
    for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || nd(e.return))
          return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4)
          continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2))
        return e.stateNode;
    }
}
function Ci(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = xl));
  else if (r !== 4 && (e = e.child, e !== null))
    for (Ci(e, t, n), e = e.sibling; e !== null; )
      Ci(e, t, n), e = e.sibling;
}
function Ni(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null))
    for (Ni(e, t, n), e = e.sibling; e !== null; )
      Ni(e, t, n), e = e.sibling;
}
var te = null, Oe = !1;
function at(e, t, n) {
  for (n = n.child; n !== null; )
    rd(e, t, n), n = n.sibling;
}
function rd(e, t, n) {
  if (We && typeof We.onCommitFiberUnmount == "function")
    try {
      We.onCommitFiberUnmount(Fl, n);
    } catch {
    }
  switch (n.tag) {
    case 5:
      se || on(n, t);
    case 6:
      var r = te, l = Oe;
      te = null, at(e, t, n), te = r, Oe = l, te !== null && (Oe ? (e = te, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : te.removeChild(n.stateNode));
      break;
    case 18:
      te !== null && (Oe ? (e = te, n = n.stateNode, e.nodeType === 8 ? ko(e.parentNode, n) : e.nodeType === 1 && ko(e, n), ir(e)) : ko(te, n.stateNode));
      break;
    case 4:
      r = te, l = Oe, te = n.stateNode.containerInfo, Oe = !0, at(e, t, n), te = r, Oe = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!se && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Si(n, t, i), l = l.next;
        } while (l !== r);
      }
      at(e, t, n);
      break;
    case 1:
      if (!se && (on(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function"))
        try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (s) {
          K(n, t, s);
        }
      at(e, t, n);
      break;
    case 21:
      at(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (se = (r = se) || n.memoizedState !== null, at(e, t, n), se = r) : at(e, t, n);
      break;
    default:
      at(e, t, n);
  }
}
function Fa(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new tm()), t.forEach(function(r) {
      var l = dm.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function Le(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, i = t, s = i;
        e:
          for (; s !== null; ) {
            switch (s.tag) {
              case 5:
                te = s.stateNode, Oe = !1;
                break e;
              case 3:
                te = s.stateNode.containerInfo, Oe = !0;
                break e;
              case 4:
                te = s.stateNode.containerInfo, Oe = !0;
                break e;
            }
            s = s.return;
          }
        if (te === null)
          throw Error(S(160));
        rd(o, i, l), te = null, Oe = !1;
        var a = l.alternate;
        a !== null && (a.return = null), l.return = null;
      } catch (u) {
        K(l, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; )
      ld(t, e), t = t.sibling;
}
function ld(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Le(t, e), He(e), r & 4) {
        try {
          Zn(3, e, e.return), Kl(3, e);
        } catch (k) {
          K(e, e.return, k);
        }
        try {
          Zn(5, e, e.return);
        } catch (k) {
          K(e, e.return, k);
        }
      }
      break;
    case 1:
      Le(t, e), He(e), r & 512 && n !== null && on(n, n.return);
      break;
    case 5:
      if (Le(t, e), He(e), r & 512 && n !== null && on(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          nr(l, "");
        } catch (k) {
          K(e, e.return, k);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null)
          try {
            s === "input" && o.type === "radio" && o.name != null && Tu(l, o), bo(s, i);
            var u = bo(s, o);
            for (i = 0; i < a.length; i += 2) {
              var p = a[i], d = a[i + 1];
              p === "style" ? Lu(l, d) : p === "dangerouslySetInnerHTML" ? _u(l, d) : p === "children" ? nr(l, d) : Bi(l, p, d, u);
            }
            switch (s) {
              case "input":
                Wo(l, o);
                break;
              case "textarea":
                Pu(l, o);
                break;
              case "select":
                var g = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var y = o.value;
                y != null ? an(l, !!o.multiple, y, !1) : g !== !!o.multiple && (o.defaultValue != null ? an(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : an(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[dr] = o;
          } catch (k) {
            K(e, e.return, k);
          }
      }
      break;
    case 6:
      if (Le(t, e), He(e), r & 4) {
        if (e.stateNode === null)
          throw Error(S(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (k) {
          K(e, e.return, k);
        }
      }
      break;
    case 3:
      if (Le(t, e), He(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        try {
          ir(t.containerInfo);
        } catch (k) {
          K(e, e.return, k);
        }
      break;
    case 4:
      Le(t, e), He(e);
      break;
    case 13:
      Le(t, e), He(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ks = G())), r & 4 && Fa(e);
      break;
    case 22:
      if (p = n !== null && n.memoizedState !== null, e.mode & 1 ? (se = (u = se) || p, Le(t, e), se = u) : Le(t, e), He(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !p && e.mode & 1)
          for (T = e, p = e.child; p !== null; ) {
            for (d = T = p; T !== null; ) {
              switch (g = T, y = g.child, g.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Zn(4, g, g.return);
                  break;
                case 1:
                  on(g, g.return);
                  var x = g.stateNode;
                  if (typeof x.componentWillUnmount == "function") {
                    r = g, n = g.return;
                    try {
                      t = r, x.props = t.memoizedProps, x.state = t.memoizedState, x.componentWillUnmount();
                    } catch (k) {
                      K(r, n, k);
                    }
                  }
                  break;
                case 5:
                  on(g, g.return);
                  break;
                case 22:
                  if (g.memoizedState !== null) {
                    Ua(d);
                    continue;
                  }
              }
              y !== null ? (y.return = g, T = y) : Ua(d);
            }
            p = p.sibling;
          }
        e:
          for (p = null, d = e; ; ) {
            if (d.tag === 5) {
              if (p === null) {
                p = d;
                try {
                  l = d.stateNode, u ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = d.stateNode, a = d.memoizedProps.style, i = a != null && a.hasOwnProperty("display") ? a.display : null, s.style.display = Ru("display", i));
                } catch (k) {
                  K(e, e.return, k);
                }
              }
            } else if (d.tag === 6) {
              if (p === null)
                try {
                  d.stateNode.nodeValue = u ? "" : d.memoizedProps;
                } catch (k) {
                  K(e, e.return, k);
                }
            } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
              d.child.return = d, d = d.child;
              continue;
            }
            if (d === e)
              break e;
            for (; d.sibling === null; ) {
              if (d.return === null || d.return === e)
                break e;
              p === d && (p = null), d = d.return;
            }
            p === d && (p = null), d.sibling.return = d.return, d = d.sibling;
          }
      }
      break;
    case 19:
      Le(t, e), He(e), r & 4 && Fa(e);
      break;
    case 21:
      break;
    default:
      Le(
        t,
        e
      ), He(e);
  }
}
function He(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (nd(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(S(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (nr(l, ""), r.flags &= -33);
          var o = $a(e);
          Ni(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = $a(e);
          Ci(e, s, i);
          break;
        default:
          throw Error(S(161));
      }
    } catch (a) {
      K(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function rm(e, t, n) {
  T = e, od(e);
}
function od(e, t, n) {
  for (var r = (e.mode & 1) !== 0; T !== null; ) {
    var l = T, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || Wr;
      if (!i) {
        var s = l.alternate, a = s !== null && s.memoizedState !== null || se;
        s = Wr;
        var u = se;
        if (Wr = i, (se = a) && !u)
          for (T = l; T !== null; )
            i = T, a = i.child, i.tag === 22 && i.memoizedState !== null ? Ha(l) : a !== null ? (a.return = i, T = a) : Ha(l);
        for (; o !== null; )
          T = o, od(o), o = o.sibling;
        T = l, Wr = s, se = u;
      }
      Aa(e);
    } else
      l.subtreeFlags & 8772 && o !== null ? (o.return = l, T = o) : Aa(e);
  }
}
function Aa(e) {
  for (; T !== null; ) {
    var t = T;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              se || Kl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !se)
                if (n === null)
                  r.componentDidMount();
                else {
                  var l = t.elementType === t.type ? n.memoizedProps : Me(t.type, n.memoizedProps);
                  r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              var o = t.updateQueue;
              o !== null && Ea(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (n = null, t.child !== null)
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Ea(t, i, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var a = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    a.autoFocus && n.focus();
                    break;
                  case "img":
                    a.src && (n.src = a.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var p = u.memoizedState;
                  if (p !== null) {
                    var d = p.dehydrated;
                    d !== null && ir(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(S(163));
          }
        se || t.flags & 512 && Ei(t);
      } catch (g) {
        K(t, t.return, g);
      }
    }
    if (t === e) {
      T = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function Ua(e) {
  for (; T !== null; ) {
    var t = T;
    if (t === e) {
      T = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, T = n;
      break;
    }
    T = t.return;
  }
}
function Ha(e) {
  for (; T !== null; ) {
    var t = T;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Kl(4, t);
          } catch (a) {
            K(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              K(t, l, a);
            }
          }
          var o = t.return;
          try {
            Ei(t);
          } catch (a) {
            K(t, o, a);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Ei(t);
          } catch (a) {
            K(t, i, a);
          }
      }
    } catch (a) {
      K(t, t.return, a);
    }
    if (t === e) {
      T = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, T = s;
      break;
    }
    T = t.return;
  }
}
var lm = Math.ceil, Rl = ot.ReactCurrentDispatcher, xs = ot.ReactCurrentOwner, je = ot.ReactCurrentBatchConfig, D = 0, ee = null, b = null, ne = 0, ve = 0, sn = Tt(0), X = 0, yr = null, Bt = 0, Yl = 0, ws = 0, Jn = null, pe = null, ks = 0, En = 1 / 0, Ye = null, Ll = !1, Ti = null, wt = null, Qr = !1, mt = null, Ml = 0, er = 0, Pi = null, ll = -1, ol = 0;
function ce() {
  return D & 6 ? G() : ll !== -1 ? ll : ll = G();
}
function kt(e) {
  return e.mode & 1 ? D & 2 && ne !== 0 ? ne & -ne : Hp.transition !== null ? (ol === 0 && (ol = Vu()), ol) : (e = z, e !== 0 || (e = window.event, e = e === void 0 ? 16 : qu(e.type)), e) : 1;
}
function $e(e, t, n, r) {
  if (50 < er)
    throw er = 0, Pi = null, Error(S(185));
  wr(e, n, r), (!(D & 2) || e !== ee) && (e === ee && (!(D & 2) && (Yl |= n), X === 4 && ft(e, ne)), ye(e, r), n === 1 && D === 0 && !(t.mode & 1) && (En = G() + 500, Vl && Pt()));
}
function ye(e, t) {
  var n = e.callbackNode;
  Hf(e, t);
  var r = hl(e, e === ee ? ne : 0);
  if (r === 0)
    n !== null && qs(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && qs(n), t === 1)
      e.tag === 0 ? Up(Ba.bind(null, e)) : hc(Ba.bind(null, e)), Ip(function() {
        !(D & 6) && Pt();
      }), n = null;
    else {
      switch (Wu(r)) {
        case 1:
          n = Yi;
          break;
        case 4:
          n = Hu;
          break;
        case 16:
          n = ml;
          break;
        case 536870912:
          n = Bu;
          break;
        default:
          n = ml;
      }
      n = pd(n, id.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function id(e, t) {
  if (ll = -1, ol = 0, D & 6)
    throw Error(S(327));
  var n = e.callbackNode;
  if (pn() && e.callbackNode !== n)
    return null;
  var r = hl(e, e === ee ? ne : 0);
  if (r === 0)
    return null;
  if (r & 30 || r & e.expiredLanes || t)
    t = Ol(e, r);
  else {
    t = r;
    var l = D;
    D |= 2;
    var o = ad();
    (ee !== e || ne !== t) && (Ye = null, En = G() + 500, It(e, t));
    do
      try {
        sm();
        break;
      } catch (s) {
        sd(e, s);
      }
    while (1);
    is(), Rl.current = o, D = l, b !== null ? t = 0 : (ee = null, ne = 0, t = X);
  }
  if (t !== 0) {
    if (t === 2 && (l = ei(e), l !== 0 && (r = l, t = ji(e, l))), t === 1)
      throw n = yr, It(e, 0), ft(e, r), ye(e, G()), n;
    if (t === 6)
      ft(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !om(l) && (t = Ol(e, r), t === 2 && (o = ei(e), o !== 0 && (r = o, t = ji(e, o))), t === 1))
        throw n = yr, It(e, 0), ft(e, r), ye(e, G()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(S(345));
        case 2:
          Mt(e, pe, Ye);
          break;
        case 3:
          if (ft(e, r), (r & 130023424) === r && (t = ks + 500 - G(), 10 < t)) {
            if (hl(e, 0) !== 0)
              break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              ce(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = ai(Mt.bind(null, e, pe, Ye), t);
            break;
          }
          Mt(e, pe, Ye);
          break;
        case 4:
          if (ft(e, r), (r & 4194240) === r)
            break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - Ie(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = G() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * lm(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = ai(Mt.bind(null, e, pe, Ye), r);
            break;
          }
          Mt(e, pe, Ye);
          break;
        case 5:
          Mt(e, pe, Ye);
          break;
        default:
          throw Error(S(329));
      }
    }
  }
  return ye(e, G()), e.callbackNode === n ? id.bind(null, e) : null;
}
function ji(e, t) {
  var n = Jn;
  return e.current.memoizedState.isDehydrated && (It(e, t).flags |= 256), e = Ol(e, t), e !== 2 && (t = pe, pe = n, t !== null && _i(t)), e;
}
function _i(e) {
  pe === null ? pe = e : pe.push.apply(pe, e);
}
function om(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!Fe(o(), l))
              return !1;
          } catch {
            return !1;
          }
        }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null)
      n.return = t, t = n;
    else {
      if (t === e)
        break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e)
          return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function ft(e, t) {
  for (t &= ~ws, t &= ~Yl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Ie(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Ba(e) {
  if (D & 6)
    throw Error(S(327));
  pn();
  var t = hl(e, 0);
  if (!(t & 1))
    return ye(e, G()), null;
  var n = Ol(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = ei(e);
    r !== 0 && (t = r, n = ji(e, r));
  }
  if (n === 1)
    throw n = yr, It(e, 0), ft(e, t), ye(e, G()), n;
  if (n === 6)
    throw Error(S(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, Mt(e, pe, Ye), ye(e, G()), null;
}
function Ss(e, t) {
  var n = D;
  D |= 1;
  try {
    return e(t);
  } finally {
    D = n, D === 0 && (En = G() + 500, Vl && Pt());
  }
}
function Vt(e) {
  mt !== null && mt.tag === 0 && !(D & 6) && pn();
  var t = D;
  D |= 1;
  var n = je.transition, r = z;
  try {
    if (je.transition = null, z = 1, e)
      return e();
  } finally {
    z = r, je.transition = n, D = t, !(D & 6) && Pt();
  }
}
function Es() {
  ve = sn.current, U(sn);
}
function It(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, zp(n)), b !== null)
    for (n = b.return; n !== null; ) {
      var r = n;
      switch (rs(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && wl();
          break;
        case 3:
          kn(), U(he), U(ae), fs();
          break;
        case 5:
          ds(r);
          break;
        case 4:
          kn();
          break;
        case 13:
          U(B);
          break;
        case 19:
          U(B);
          break;
        case 10:
          ss(r.type._context);
          break;
        case 22:
        case 23:
          Es();
      }
      n = n.return;
    }
  if (ee = e, b = e = St(e.current, null), ne = ve = t, X = 0, yr = null, ws = Yl = Bt = 0, pe = Jn = null, Dt !== null) {
    for (t = 0; t < Dt.length; t++)
      if (n = Dt[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var i = o.next;
          o.next = l, r.next = i;
        }
        n.pending = r;
      }
    Dt = null;
  }
  return e;
}
function sd(e, t) {
  do {
    var n = b;
    try {
      if (is(), tl.current = _l, jl) {
        for (var r = V.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        jl = !1;
      }
      if (Ht = 0, J = q = V = null, Xn = !1, mr = 0, xs.current = null, n === null || n.return === null) {
        X = 1, yr = t, b = null;
        break;
      }
      e: {
        var o = e, i = n.return, s = n, a = t;
        if (t = ne, s.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, p = s, d = p.tag;
          if (!(p.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var g = p.alternate;
            g ? (p.updateQueue = g.updateQueue, p.memoizedState = g.memoizedState, p.lanes = g.lanes) : (p.updateQueue = null, p.memoizedState = null);
          }
          var y = _a(i);
          if (y !== null) {
            y.flags &= -257, Ra(y, i, s, o, t), y.mode & 1 && ja(o, u, t), t = y, a = u;
            var x = t.updateQueue;
            if (x === null) {
              var k = /* @__PURE__ */ new Set();
              k.add(a), t.updateQueue = k;
            } else
              x.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              ja(o, u, t), Cs();
              break e;
            }
            a = Error(S(426));
          }
        } else if (H && s.mode & 1) {
          var E = _a(i);
          if (E !== null) {
            !(E.flags & 65536) && (E.flags |= 256), Ra(E, i, s, o, t), ls(Sn(a, s));
            break e;
          }
        }
        o = a = Sn(a, s), X !== 4 && (X = 2), Jn === null ? Jn = [o] : Jn.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var m = Wc(o, a, t);
              Sa(o, m);
              break e;
            case 1:
              s = a;
              var f = o.type, h = o.stateNode;
              if (!(o.flags & 128) && (typeof f.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (wt === null || !wt.has(h)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var w = Qc(o, s, t);
                Sa(o, w);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      cd(n);
    } catch (C) {
      t = C, b === n && n !== null && (b = n = n.return);
      continue;
    }
    break;
  } while (1);
}
function ad() {
  var e = Rl.current;
  return Rl.current = _l, e === null ? _l : e;
}
function Cs() {
  (X === 0 || X === 3 || X === 2) && (X = 4), ee === null || !(Bt & 268435455) && !(Yl & 268435455) || ft(ee, ne);
}
function Ol(e, t) {
  var n = D;
  D |= 2;
  var r = ad();
  (ee !== e || ne !== t) && (Ye = null, It(e, t));
  do
    try {
      im();
      break;
    } catch (l) {
      sd(e, l);
    }
  while (1);
  if (is(), D = n, Rl.current = r, b !== null)
    throw Error(S(261));
  return ee = null, ne = 0, X;
}
function im() {
  for (; b !== null; )
    ud(b);
}
function sm() {
  for (; b !== null && !Mf(); )
    ud(b);
}
function ud(e) {
  var t = fd(e.alternate, e, ve);
  e.memoizedProps = e.pendingProps, t === null ? cd(e) : b = t, xs.current = null;
}
function cd(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = em(n, t), n !== null) {
        n.flags &= 32767, b = n;
        return;
      }
      if (e !== null)
        e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        X = 6, b = null;
        return;
      }
    } else if (n = Jp(n, t, ve), n !== null) {
      b = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      b = t;
      return;
    }
    b = t = e;
  } while (t !== null);
  X === 0 && (X = 5);
}
function Mt(e, t, n) {
  var r = z, l = je.transition;
  try {
    je.transition = null, z = 1, am(e, t, n, r);
  } finally {
    je.transition = l, z = r;
  }
  return null;
}
function am(e, t, n, r) {
  do
    pn();
  while (mt !== null);
  if (D & 6)
    throw Error(S(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null)
    return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current)
    throw Error(S(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (Bf(e, o), e === ee && (b = ee = null, ne = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Qr || (Qr = !0, pd(ml, function() {
    return pn(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = je.transition, je.transition = null;
    var i = z;
    z = 1;
    var s = D;
    D |= 4, xs.current = null, nm(e, n), ld(n, e), jp(ii), gl = !!oi, ii = oi = null, e.current = n, rm(n), Of(), D = s, z = i, je.transition = o;
  } else
    e.current = n;
  if (Qr && (Qr = !1, mt = e, Ml = l), o = e.pendingLanes, o === 0 && (wt = null), If(n.stateNode), ye(e, G()), t !== null)
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Ll)
    throw Ll = !1, e = Ti, Ti = null, e;
  return Ml & 1 && e.tag !== 0 && pn(), o = e.pendingLanes, o & 1 ? e === Pi ? er++ : (er = 0, Pi = e) : er = 0, Pt(), null;
}
function pn() {
  if (mt !== null) {
    var e = Wu(Ml), t = je.transition, n = z;
    try {
      if (je.transition = null, z = 16 > e ? 16 : e, mt === null)
        var r = !1;
      else {
        if (e = mt, mt = null, Ml = 0, D & 6)
          throw Error(S(331));
        var l = D;
        for (D |= 4, T = e.current; T !== null; ) {
          var o = T, i = o.child;
          if (T.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var a = 0; a < s.length; a++) {
                var u = s[a];
                for (T = u; T !== null; ) {
                  var p = T;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Zn(8, p, o);
                  }
                  var d = p.child;
                  if (d !== null)
                    d.return = p, T = d;
                  else
                    for (; T !== null; ) {
                      p = T;
                      var g = p.sibling, y = p.return;
                      if (td(p), p === u) {
                        T = null;
                        break;
                      }
                      if (g !== null) {
                        g.return = y, T = g;
                        break;
                      }
                      T = y;
                    }
                }
              }
              var x = o.alternate;
              if (x !== null) {
                var k = x.child;
                if (k !== null) {
                  x.child = null;
                  do {
                    var E = k.sibling;
                    k.sibling = null, k = E;
                  } while (k !== null);
                }
              }
              T = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null)
            i.return = o, T = i;
          else
            e:
              for (; T !== null; ) {
                if (o = T, o.flags & 2048)
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Zn(9, o, o.return);
                  }
                var m = o.sibling;
                if (m !== null) {
                  m.return = o.return, T = m;
                  break e;
                }
                T = o.return;
              }
        }
        var f = e.current;
        for (T = f; T !== null; ) {
          i = T;
          var h = i.child;
          if (i.subtreeFlags & 2064 && h !== null)
            h.return = i, T = h;
          else
            e:
              for (i = f; T !== null; ) {
                if (s = T, s.flags & 2048)
                  try {
                    switch (s.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Kl(9, s);
                    }
                  } catch (C) {
                    K(s, s.return, C);
                  }
                if (s === i) {
                  T = null;
                  break e;
                }
                var w = s.sibling;
                if (w !== null) {
                  w.return = s.return, T = w;
                  break e;
                }
                T = s.return;
              }
        }
        if (D = l, Pt(), We && typeof We.onPostCommitFiberRoot == "function")
          try {
            We.onPostCommitFiberRoot(Fl, e);
          } catch {
          }
        r = !0;
      }
      return r;
    } finally {
      z = n, je.transition = t;
    }
  }
  return !1;
}
function Va(e, t, n) {
  t = Sn(n, t), t = Wc(e, t, 1), e = xt(e, t, 1), t = ce(), e !== null && (wr(e, 1, t), ye(e, t));
}
function K(e, t, n) {
  if (e.tag === 3)
    Va(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Va(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (wt === null || !wt.has(r))) {
          e = Sn(n, e), e = Qc(t, e, 1), t = xt(t, e, 1), e = ce(), t !== null && (wr(t, 1, e), ye(t, e));
          break;
        }
      }
      t = t.return;
    }
}
function um(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = ce(), e.pingedLanes |= e.suspendedLanes & n, ee === e && (ne & n) === n && (X === 4 || X === 3 && (ne & 130023424) === ne && 500 > G() - ks ? It(e, 0) : ws |= n), ye(e, t);
}
function dd(e, t) {
  t === 0 && (e.mode & 1 ? (t = zr, zr <<= 1, !(zr & 130023424) && (zr = 4194304)) : t = 1);
  var n = ce();
  e = nt(e, t), e !== null && (wr(e, t, n), ye(e, n));
}
function cm(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), dd(e, n);
}
function dm(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(S(314));
  }
  r !== null && r.delete(t), dd(e, n);
}
var fd;
fd = function(e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || he.current)
      me = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128))
        return me = !1, Zp(e, t, n);
      me = !!(e.flags & 131072);
    }
  else
    me = !1, H && t.flags & 1048576 && gc(t, El, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      rl(e, t), e = t.pendingProps;
      var l = vn(t, ae.current);
      fn(t, n), l = ms(null, t, r, e, l, n);
      var o = hs();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ge(r) ? (o = !0, kl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, us(t), l.updater = Ql, t.stateNode = l, l._reactInternals = t, hi(t, r, e, n), t = vi(null, t, r, !0, o, n)) : (t.tag = 0, H && o && ns(t), ue(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (rl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = pm(r), e = Me(r, e), l) {
          case 0:
            t = yi(null, t, r, e, n);
            break e;
          case 1:
            t = Oa(null, t, r, e, n);
            break e;
          case 11:
            t = La(null, t, r, e, n);
            break e;
          case 14:
            t = Ma(null, t, r, Me(r.type, e), n);
            break e;
        }
        throw Error(S(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Me(r, l), yi(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Me(r, l), Oa(e, t, r, l, n);
    case 3:
      e: {
        if (bc(t), e === null)
          throw Error(S(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, Sc(e, t), Tl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated)
          if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = Sn(Error(S(423)), t), t = Da(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = Sn(Error(S(424)), t), t = Da(e, t, r, n, l);
            break e;
          } else
            for (xe = vt(t.stateNode.containerInfo.firstChild), we = t, H = !0, De = null, n = wc(t, null, r, n), t.child = n; n; )
              n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (xn(), r === l) {
            t = rt(e, t, n);
            break e;
          }
          ue(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return Ec(t), e === null && fi(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, si(r, l) ? i = null : o !== null && si(r, o) && (t.flags |= 32), Gc(e, t), ue(e, t, i, n), t.child;
    case 6:
      return e === null && fi(t), null;
    case 13:
      return qc(e, t, n);
    case 4:
      return cs(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = wn(t, null, r, n) : ue(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Me(r, l), La(e, t, r, l, n);
    case 7:
      return ue(e, t, t.pendingProps, n), t.child;
    case 8:
      return ue(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ue(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, $(Cl, r._currentValue), r._currentValue = i, o !== null)
          if (Fe(o.value, i)) {
            if (o.children === l.children && !he.current) {
              t = rt(e, t, n);
              break e;
            }
          } else
            for (o = t.child, o !== null && (o.return = t); o !== null; ) {
              var s = o.dependencies;
              if (s !== null) {
                i = o.child;
                for (var a = s.firstContext; a !== null; ) {
                  if (a.context === r) {
                    if (o.tag === 1) {
                      a = Ze(-1, n & -n), a.tag = 2;
                      var u = o.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var p = u.pending;
                        p === null ? a.next = a : (a.next = p.next, p.next = a), u.pending = a;
                      }
                    }
                    o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), pi(
                      o.return,
                      n,
                      t
                    ), s.lanes |= n;
                    break;
                  }
                  a = a.next;
                }
              } else if (o.tag === 10)
                i = o.type === t.type ? null : o.child;
              else if (o.tag === 18) {
                if (i = o.return, i === null)
                  throw Error(S(341));
                i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), pi(i, n, t), i = o.sibling;
              } else
                i = o.child;
              if (i !== null)
                i.return = o;
              else
                for (i = o; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (o = i.sibling, o !== null) {
                    o.return = i.return, i = o;
                    break;
                  }
                  i = i.return;
                }
              o = i;
            }
        ue(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, fn(t, n), l = _e(l), r = r(l), t.flags |= 1, ue(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Me(r, t.pendingProps), l = Me(r.type, l), Ma(e, t, r, l, n);
    case 15:
      return Kc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Me(r, l), rl(e, t), t.tag = 1, ge(r) ? (e = !0, kl(t)) : e = !1, fn(t, n), Vc(t, r, l), hi(t, r, l, n), vi(null, t, r, !0, e, n);
    case 19:
      return Xc(e, t, n);
    case 22:
      return Yc(e, t, n);
  }
  throw Error(S(156, t.tag));
};
function pd(e, t) {
  return Uu(e, t);
}
function fm(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Pe(e, t, n, r) {
  return new fm(e, t, n, r);
}
function Ns(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function pm(e) {
  if (typeof e == "function")
    return Ns(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Wi)
      return 11;
    if (e === Qi)
      return 14;
  }
  return 2;
}
function St(e, t) {
  var n = e.alternate;
  return n === null ? (n = Pe(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function il(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function")
    Ns(e) && (i = 1);
  else if (typeof e == "string")
    i = 5;
  else
    e:
      switch (e) {
        case qt:
          return $t(n.children, l, o, t);
        case Vi:
          i = 8, l |= 8;
          break;
        case Ao:
          return e = Pe(12, n, t, l | 2), e.elementType = Ao, e.lanes = o, e;
        case Uo:
          return e = Pe(13, n, t, l), e.elementType = Uo, e.lanes = o, e;
        case Ho:
          return e = Pe(19, n, t, l), e.elementType = Ho, e.lanes = o, e;
        case Eu:
          return Gl(n, l, o, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case ku:
                i = 10;
                break e;
              case Su:
                i = 9;
                break e;
              case Wi:
                i = 11;
                break e;
              case Qi:
                i = 14;
                break e;
              case ut:
                i = 16, r = null;
                break e;
            }
          throw Error(S(130, e == null ? e : typeof e, ""));
      }
  return t = Pe(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function $t(e, t, n, r) {
  return e = Pe(7, e, r, t), e.lanes = n, e;
}
function Gl(e, t, n, r) {
  return e = Pe(22, e, r, t), e.elementType = Eu, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function _o(e, t, n) {
  return e = Pe(6, e, null, t), e.lanes = n, e;
}
function Ro(e, t, n) {
  return t = Pe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function mm(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = uo(0), this.expirationTimes = uo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = uo(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Ts(e, t, n, r, l, o, i, s, a) {
  return e = new mm(e, t, n, s, a), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Pe(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, us(o), e;
}
function hm(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: bt, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function md(e) {
  if (!e)
    return Ct;
  e = e._reactInternals;
  e: {
    if (Qt(e) !== e || e.tag !== 1)
      throw Error(S(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ge(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(S(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ge(n))
      return mc(e, n, t);
  }
  return t;
}
function hd(e, t, n, r, l, o, i, s, a) {
  return e = Ts(n, r, !0, e, l, o, i, s, a), e.context = md(null), n = e.current, r = ce(), l = kt(n), o = Ze(r, l), o.callback = t ?? null, xt(n, o, l), e.current.lanes = l, wr(e, l, r), ye(e, r), e;
}
function bl(e, t, n, r) {
  var l = t.current, o = ce(), i = kt(l);
  return n = md(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ze(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = xt(l, t, i), e !== null && ($e(e, l, i, o), el(e, l, i)), i;
}
function Dl(e) {
  if (e = e.current, !e.child)
    return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wa(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ps(e, t) {
  Wa(e, t), (e = e.alternate) && Wa(e, t);
}
function gm() {
  return null;
}
var gd = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function js(e) {
  this._internalRoot = e;
}
ql.prototype.render = js.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null)
    throw Error(S(409));
  bl(e, t, null, null);
};
ql.prototype.unmount = js.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Vt(function() {
      bl(null, e, null, null);
    }), t[tt] = null;
  }
};
function ql(e) {
  this._internalRoot = e;
}
ql.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Yu();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < dt.length && t !== 0 && t < dt[n].priority; n++)
      ;
    dt.splice(n, 0, e), n === 0 && bu(e);
  }
};
function _s(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Xl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Qa() {
}
function ym(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var u = Dl(i);
        o.call(u);
      };
    }
    var i = hd(t, r, e, 0, null, !1, !1, "", Qa);
    return e._reactRootContainer = i, e[tt] = i.current, ur(e.nodeType === 8 ? e.parentNode : e), Vt(), i;
  }
  for (; l = e.lastChild; )
    e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var u = Dl(a);
      s.call(u);
    };
  }
  var a = Ts(e, 0, !1, null, null, !1, !1, "", Qa);
  return e._reactRootContainer = a, e[tt] = a.current, ur(e.nodeType === 8 ? e.parentNode : e), Vt(function() {
    bl(t, a, n, r);
  }), a;
}
function Zl(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var a = Dl(i);
        s.call(a);
      };
    }
    bl(t, i, e, l);
  } else
    i = ym(n, t, e, l, r);
  return Dl(i);
}
Qu = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Wn(t.pendingLanes);
        n !== 0 && (Gi(t, n | 1), ye(t, G()), !(D & 6) && (En = G() + 500, Pt()));
      }
      break;
    case 13:
      Vt(function() {
        var r = nt(e, 1);
        if (r !== null) {
          var l = ce();
          $e(r, e, 1, l);
        }
      }), Ps(e, 1);
  }
};
bi = function(e) {
  if (e.tag === 13) {
    var t = nt(e, 134217728);
    if (t !== null) {
      var n = ce();
      $e(t, e, 134217728, n);
    }
    Ps(e, 134217728);
  }
};
Ku = function(e) {
  if (e.tag === 13) {
    var t = kt(e), n = nt(e, t);
    if (n !== null) {
      var r = ce();
      $e(n, e, t, r);
    }
    Ps(e, t);
  }
};
Yu = function() {
  return z;
};
Gu = function(e, t) {
  var n = z;
  try {
    return z = e, t();
  } finally {
    z = n;
  }
};
Xo = function(e, t, n) {
  switch (t) {
    case "input":
      if (Wo(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; )
          n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Bl(r);
            if (!l)
              throw Error(S(90));
            Nu(r), Wo(r, l);
          }
        }
      }
      break;
    case "textarea":
      Pu(e, n);
      break;
    case "select":
      t = n.value, t != null && an(e, !!n.multiple, t, !1);
  }
};
Du = Ss;
zu = Vt;
var vm = { usingClientEntryPoint: !1, Events: [Sr, en, Bl, Mu, Ou, Ss] }, Fn = { findFiberByHostInstance: Ot, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, xm = { bundleType: Fn.bundleType, version: Fn.version, rendererPackageName: Fn.rendererPackageName, rendererConfig: Fn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ot.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Fu(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Fn.findFiberByHostInstance || gm, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Kr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Kr.isDisabled && Kr.supportsFiber)
    try {
      Fl = Kr.inject(xm), We = Kr;
    } catch {
    }
}
Se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = vm;
Se.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!_s(t))
    throw Error(S(200));
  return hm(e, t, null, n);
};
Se.createRoot = function(e, t) {
  if (!_s(e))
    throw Error(S(299));
  var n = !1, r = "", l = gd;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ts(e, 1, !1, null, null, n, !1, r, l), e[tt] = t.current, ur(e.nodeType === 8 ? e.parentNode : e), new js(t);
};
Se.findDOMNode = function(e) {
  if (e == null)
    return null;
  if (e.nodeType === 1)
    return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(S(188)) : (e = Object.keys(e).join(","), Error(S(268, e)));
  return e = Fu(t), e = e === null ? null : e.stateNode, e;
};
Se.flushSync = function(e) {
  return Vt(e);
};
Se.hydrate = function(e, t, n) {
  if (!Xl(t))
    throw Error(S(200));
  return Zl(null, e, t, !0, n);
};
Se.hydrateRoot = function(e, t, n) {
  if (!_s(e))
    throw Error(S(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = gd;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = hd(t, null, e, 1, n ?? null, l, !1, o, i), e[tt] = t.current, ur(e), r)
    for (e = 0; e < r.length; e++)
      n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
        n,
        l
      );
  return new ql(t);
};
Se.render = function(e, t, n) {
  if (!Xl(t))
    throw Error(S(200));
  return Zl(null, e, t, !1, n);
};
Se.unmountComponentAtNode = function(e) {
  if (!Xl(e))
    throw Error(S(40));
  return e._reactRootContainer ? (Vt(function() {
    Zl(null, null, e, !1, function() {
      e._reactRootContainer = null, e[tt] = null;
    });
  }), !0) : !1;
};
Se.unstable_batchedUpdates = Ss;
Se.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Xl(n))
    throw Error(S(200));
  if (e == null || e._reactInternals === void 0)
    throw Error(S(38));
  return Zl(e, t, n, !1, r);
};
Se.version = "18.3.1-next-f1338f8080-20240426";
function yd() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yd);
    } catch (e) {
      console.error(e);
    }
}
yd(), yu.exports = Se;
var wm = yu.exports, Ka = wm;
$o.createRoot = Ka.createRoot, $o.hydrateRoot = Ka.hydrateRoot;
/**
 * react-router v7.10.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Ya = "popstate";
function km(e = {}) {
  function t(r, l) {
    let { pathname: o, search: i, hash: s } = r.location;
    return Ri(
      "",
      { pathname: o, search: i, hash: s },
      // state defaults to `null` because `window.history.state` does
      l.state && l.state.usr || null,
      l.state && l.state.key || "default"
    );
  }
  function n(r, l) {
    return typeof l == "string" ? l : vr(l);
  }
  return Em(
    t,
    n,
    null,
    e
  );
}
function W(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function Ae(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {
    }
  }
}
function Sm() {
  return Math.random().toString(36).substring(2, 10);
}
function Ga(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t
  };
}
function Ri(e, t, n = null, r) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...typeof t == "string" ? Pn(t) : t,
    state: n,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: t && t.key || r || Sm()
  };
}
function vr({
  pathname: e = "/",
  search: t = "",
  hash: n = ""
}) {
  return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e;
}
function Pn(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
    let r = e.indexOf("?");
    r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e);
  }
  return t;
}
function Em(e, t, n, r = {}) {
  let { window: l = document.defaultView, v5Compat: o = !1 } = r, i = l.history, s = "POP", a = null, u = p();
  u == null && (u = 0, i.replaceState({ ...i.state, idx: u }, ""));
  function p() {
    return (i.state || { idx: null }).idx;
  }
  function d() {
    s = "POP";
    let E = p(), m = E == null ? null : E - u;
    u = E, a && a({ action: s, location: k.location, delta: m });
  }
  function g(E, m) {
    s = "PUSH";
    let f = Ri(k.location, E, m);
    n && n(f, E), u = p() + 1;
    let h = Ga(f, u), w = k.createHref(f);
    try {
      i.pushState(h, "", w);
    } catch (C) {
      if (C instanceof DOMException && C.name === "DataCloneError")
        throw C;
      l.location.assign(w);
    }
    o && a && a({ action: s, location: k.location, delta: 1 });
  }
  function y(E, m) {
    s = "REPLACE";
    let f = Ri(k.location, E, m);
    n && n(f, E), u = p();
    let h = Ga(f, u), w = k.createHref(f);
    i.replaceState(h, "", w), o && a && a({ action: s, location: k.location, delta: 0 });
  }
  function x(E) {
    return Cm(E);
  }
  let k = {
    get action() {
      return s;
    },
    get location() {
      return e(l, i);
    },
    listen(E) {
      if (a)
        throw new Error("A history only accepts one active listener");
      return l.addEventListener(Ya, d), a = E, () => {
        l.removeEventListener(Ya, d), a = null;
      };
    },
    createHref(E) {
      return t(l, E);
    },
    createURL: x,
    encodeLocation(E) {
      let m = x(E);
      return {
        pathname: m.pathname,
        search: m.search,
        hash: m.hash
      };
    },
    push: g,
    replace: y,
    go(E) {
      return i.go(E);
    }
  };
  return k;
}
function Cm(e, t = !1) {
  let n = "http://localhost";
  typeof window < "u" && (n = window.location.origin !== "null" ? window.location.origin : window.location.href), W(n, "No window.location.(origin|href) available to create URL");
  let r = typeof e == "string" ? e : vr(e);
  return r = r.replace(/ $/, "%20"), !t && r.startsWith("//") && (r = n + r), new URL(r, n);
}
function vd(e, t, n = "/") {
  return Nm(e, t, n, !1);
}
function Nm(e, t, n, r) {
  let l = typeof t == "string" ? Pn(t) : t, o = lt(l.pathname || "/", n);
  if (o == null)
    return null;
  let i = xd(e);
  Tm(i);
  let s = null;
  for (let a = 0; s == null && a < i.length; ++a) {
    let u = $m(o);
    s = zm(
      i[a],
      u,
      r
    );
  }
  return s;
}
function xd(e, t = [], n = [], r = "", l = !1) {
  let o = (i, s, a = l, u) => {
    let p = {
      relativePath: u === void 0 ? i.path || "" : u,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: s,
      route: i
    };
    if (p.relativePath.startsWith("/")) {
      if (!p.relativePath.startsWith(r) && a)
        return;
      W(
        p.relativePath.startsWith(r),
        `Absolute route path "${p.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), p.relativePath = p.relativePath.slice(r.length);
    }
    let d = Je([r, p.relativePath]), g = n.concat(p);
    i.children && i.children.length > 0 && (W(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      i.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${d}".`
    ), xd(
      i.children,
      t,
      g,
      d,
      a
    )), !(i.path == null && !i.index) && t.push({
      path: d,
      score: Om(d, i.index),
      routesMeta: g
    });
  };
  return e.forEach((i, s) => {
    var a;
    if (i.path === "" || !((a = i.path) != null && a.includes("?")))
      o(i, s);
    else
      for (let u of wd(i.path))
        o(i, s, !0, u);
  }), t;
}
function wd(e) {
  let t = e.split("/");
  if (t.length === 0)
    return [];
  let [n, ...r] = t, l = n.endsWith("?"), o = n.replace(/\?$/, "");
  if (r.length === 0)
    return l ? [o, ""] : [o];
  let i = wd(r.join("/")), s = [];
  return s.push(
    ...i.map(
      (a) => a === "" ? o : [o, a].join("/")
    )
  ), l && s.push(...i), s.map(
    (a) => e.startsWith("/") && a === "" ? "/" : a
  );
}
function Tm(e) {
  e.sort(
    (t, n) => t.score !== n.score ? n.score - t.score : Dm(
      t.routesMeta.map((r) => r.childrenIndex),
      n.routesMeta.map((r) => r.childrenIndex)
    )
  );
}
var Pm = /^:[\w-]+$/, jm = 3, _m = 2, Rm = 1, Lm = 10, Mm = -2, ba = (e) => e === "*";
function Om(e, t) {
  let n = e.split("/"), r = n.length;
  return n.some(ba) && (r += Mm), t && (r += _m), n.filter((l) => !ba(l)).reduce(
    (l, o) => l + (Pm.test(o) ? jm : o === "" ? Rm : Lm),
    r
  );
}
function Dm(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    e[e.length - 1] - t[t.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function zm(e, t, n = !1) {
  let { routesMeta: r } = e, l = {}, o = "/", i = [];
  for (let s = 0; s < r.length; ++s) {
    let a = r[s], u = s === r.length - 1, p = o === "/" ? t : t.slice(o.length) || "/", d = zl(
      { path: a.relativePath, caseSensitive: a.caseSensitive, end: u },
      p
    ), g = a.route;
    if (!d && u && n && !r[r.length - 1].route.index && (d = zl(
      {
        path: a.relativePath,
        caseSensitive: a.caseSensitive,
        end: !1
      },
      p
    )), !d)
      return null;
    Object.assign(l, d.params), i.push({
      // TODO: Can this as be avoided?
      params: l,
      pathname: Je([o, d.pathname]),
      pathnameBase: Bm(
        Je([o, d.pathnameBase])
      ),
      route: g
    }), d.pathnameBase !== "/" && (o = Je([o, d.pathnameBase]));
  }
  return i;
}
function zl(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = Im(
    e.path,
    e.caseSensitive,
    e.end
  ), l = t.match(n);
  if (!l)
    return null;
  let o = l[0], i = o.replace(/(.)\/+$/, "$1"), s = l.slice(1);
  return {
    params: r.reduce(
      (u, { paramName: p, isOptional: d }, g) => {
        if (p === "*") {
          let x = s[g] || "";
          i = o.slice(0, o.length - x.length).replace(/(.)\/+$/, "$1");
        }
        const y = s[g];
        return d && !y ? u[p] = void 0 : u[p] = (y || "").replace(/%2F/g, "/"), u;
      },
      {}
    ),
    pathname: o,
    pathnameBase: i,
    pattern: e
  };
}
function Im(e, t = !1, n = !0) {
  Ae(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`
  );
  let r = [], l = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (i, s, a) => (r.push({ paramName: s, isOptional: a != null }), a ? "/?([^\\/]+)?" : "/([^\\/]+)")
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return e.endsWith("*") ? (r.push({ paramName: "*" }), l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? l += "\\/*$" : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"), [new RegExp(l, t ? void 0 : "i"), r];
}
function $m(e) {
  try {
    return e.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
  } catch (t) {
    return Ae(
      !1,
      `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`
    ), e;
  }
}
function lt(e, t) {
  if (t === "/")
    return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
var Fm = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Am = (e) => Fm.test(e);
function Um(e, t = "/") {
  let {
    pathname: n,
    search: r = "",
    hash: l = ""
  } = typeof e == "string" ? Pn(e) : e, o;
  if (n)
    if (Am(n))
      o = n;
    else {
      if (n.includes("//")) {
        let i = n;
        n = n.replace(/\/\/+/g, "/"), Ae(
          !1,
          `Pathnames cannot have embedded double slashes - normalizing ${i} -> ${n}`
        );
      }
      n.startsWith("/") ? o = qa(n.substring(1), "/") : o = qa(n, t);
    }
  else
    o = t;
  return {
    pathname: o,
    search: Vm(r),
    hash: Wm(l)
  };
}
function qa(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return e.split("/").forEach((l) => {
    l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l);
  }), n.length > 1 ? n.join("/") : "/";
}
function Lo(e, t, n, r) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(
    r
  )}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Hm(e) {
  return e.filter(
    (t, n) => n === 0 || t.route.path && t.route.path.length > 0
  );
}
function kd(e) {
  let t = Hm(e);
  return t.map(
    (n, r) => r === t.length - 1 ? n.pathname : n.pathnameBase
  );
}
function Sd(e, t, n, r = !1) {
  let l;
  typeof e == "string" ? l = Pn(e) : (l = { ...e }, W(
    !l.pathname || !l.pathname.includes("?"),
    Lo("?", "pathname", "search", l)
  ), W(
    !l.pathname || !l.pathname.includes("#"),
    Lo("#", "pathname", "hash", l)
  ), W(
    !l.search || !l.search.includes("#"),
    Lo("#", "search", "hash", l)
  ));
  let o = e === "" || l.pathname === "", i = o ? "/" : l.pathname, s;
  if (i == null)
    s = n;
  else {
    let d = t.length - 1;
    if (!r && i.startsWith("..")) {
      let g = i.split("/");
      for (; g[0] === ".."; )
        g.shift(), d -= 1;
      l.pathname = g.join("/");
    }
    s = d >= 0 ? t[d] : "/";
  }
  let a = Um(l, s), u = i && i !== "/" && i.endsWith("/"), p = (o || i === ".") && n.endsWith("/");
  return !a.pathname.endsWith("/") && (u || p) && (a.pathname += "/"), a;
}
var Je = (e) => e.join("/").replace(/\/\/+/g, "/"), Bm = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"), Vm = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, Wm = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e;
function Qm(e) {
  return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
function Km(e) {
  return e.map((t) => t.route.path).filter(Boolean).join("/").replace(/\/\/*/g, "/") || "/";
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Ed = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  Ed
);
var Ym = [
  "GET",
  ...Ed
];
new Set(Ym);
var jn = v.createContext(null);
jn.displayName = "DataRouter";
var Jl = v.createContext(null);
Jl.displayName = "DataRouterState";
v.createContext(!1);
var Cd = v.createContext({
  isTransitioning: !1
});
Cd.displayName = "ViewTransition";
var Gm = v.createContext(
  /* @__PURE__ */ new Map()
);
Gm.displayName = "Fetchers";
var bm = v.createContext(null);
bm.displayName = "Await";
var Ue = v.createContext(
  null
);
Ue.displayName = "Navigation";
var Cr = v.createContext(
  null
);
Cr.displayName = "Location";
var it = v.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
it.displayName = "Route";
var Rs = v.createContext(null);
Rs.displayName = "RouteError";
function qm(e, { relative: t } = {}) {
  W(
    Nr(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: n, navigator: r } = v.useContext(Ue), { hash: l, pathname: o, search: i } = Tr(e, { relative: t }), s = o;
  return n !== "/" && (s = o === "/" ? n : Je([n, o])), r.createHref({ pathname: s, search: i, hash: l });
}
function Nr() {
  return v.useContext(Cr) != null;
}
function jt() {
  return W(
    Nr(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), v.useContext(Cr).location;
}
var Nd = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Td(e) {
  v.useContext(Ue).static || v.useLayoutEffect(e);
}
function Xm() {
  let { isDataRoute: e } = v.useContext(it);
  return e ? ch() : Zm();
}
function Zm() {
  W(
    Nr(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let e = v.useContext(jn), { basename: t, navigator: n } = v.useContext(Ue), { matches: r } = v.useContext(it), { pathname: l } = jt(), o = JSON.stringify(kd(r)), i = v.useRef(!1);
  return Td(() => {
    i.current = !0;
  }), v.useCallback(
    (a, u = {}) => {
      if (Ae(i.current, Nd), !i.current)
        return;
      if (typeof a == "number") {
        n.go(a);
        return;
      }
      let p = Sd(
        a,
        JSON.parse(o),
        l,
        u.relative === "path"
      );
      e == null && t !== "/" && (p.pathname = p.pathname === "/" ? t : Je([t, p.pathname])), (u.replace ? n.replace : n.push)(
        p,
        u.state,
        u
      );
    },
    [
      t,
      n,
      o,
      l,
      e
    ]
  );
}
v.createContext(null);
function Tr(e, { relative: t } = {}) {
  let { matches: n } = v.useContext(it), { pathname: r } = jt(), l = JSON.stringify(kd(n));
  return v.useMemo(
    () => Sd(
      e,
      JSON.parse(l),
      r,
      t === "path"
    ),
    [e, l, r, t]
  );
}
function Jm(e, t) {
  return Pd(e, t);
}
function Pd(e, t, n, r, l) {
  var f;
  W(
    Nr(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: o } = v.useContext(Ue), { matches: i } = v.useContext(it), s = i[i.length - 1], a = s ? s.params : {}, u = s ? s.pathname : "/", p = s ? s.pathnameBase : "/", d = s && s.route;
  {
    let h = d && d.path || "";
    jd(
      u,
      !d || h.endsWith("*") || h.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${u}" (under <Route path="${h}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${h}"> to <Route path="${h === "/" ? "*" : `${h}/*`}">.`
    );
  }
  let g = jt(), y;
  if (t) {
    let h = typeof t == "string" ? Pn(t) : t;
    W(
      p === "/" || ((f = h.pathname) == null ? void 0 : f.startsWith(p)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${p}" but pathname "${h.pathname}" was given in the \`location\` prop.`
    ), y = h;
  } else
    y = g;
  let x = y.pathname || "/", k = x;
  if (p !== "/") {
    let h = p.replace(/^\//, "").split("/");
    k = "/" + x.replace(/^\//, "").split("/").slice(h.length).join("/");
  }
  let E = vd(e, { pathname: k });
  Ae(
    d || E != null,
    `No routes matched location "${y.pathname}${y.search}${y.hash}" `
  ), Ae(
    E == null || E[E.length - 1].route.element !== void 0 || E[E.length - 1].route.Component !== void 0 || E[E.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${y.pathname}${y.search}${y.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let m = lh(
    E && E.map(
      (h) => Object.assign({}, h, {
        params: Object.assign({}, a, h.params),
        pathname: Je([
          p,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            h.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : h.pathname
        ]),
        pathnameBase: h.pathnameBase === "/" ? p : Je([
          p,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          o.encodeLocation ? o.encodeLocation(
            h.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : h.pathnameBase
        ])
      })
    ),
    i,
    n,
    r,
    l
  );
  return t && m ? /* @__PURE__ */ v.createElement(
    Cr.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          ...y
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    m
  ) : m;
}
function eh() {
  let e = uh(), t = Qm(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e), n = e instanceof Error ? e.stack : null, r = "rgba(200,200,200, 0.5)", l = { padding: "0.5rem", backgroundColor: r }, o = { padding: "2px 4px", backgroundColor: r }, i = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    e
  ), i = /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ v.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ v.createElement("code", { style: o }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ v.createElement("code", { style: o }, "errorElement"), " prop on your route.")), /* @__PURE__ */ v.createElement(v.Fragment, null, /* @__PURE__ */ v.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ v.createElement("h3", { style: { fontStyle: "italic" } }, t), n ? /* @__PURE__ */ v.createElement("pre", { style: l }, n) : null, i);
}
var th = /* @__PURE__ */ v.createElement(eh, null), nh = class extends v.Component {
  constructor(e) {
    super(e), this.state = {
      location: e.location,
      revalidation: e.revalidation,
      error: e.error
    };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  static getDerivedStateFromProps(e, t) {
    return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
      error: e.error,
      location: e.location,
      revalidation: e.revalidation
    } : {
      error: e.error !== void 0 ? e.error : t.error,
      location: t.location,
      revalidation: e.revalidation || t.revalidation
    };
  }
  componentDidCatch(e, t) {
    this.props.onError ? this.props.onError(e, t) : console.error(
      "React Router caught the following error during render",
      e
    );
  }
  render() {
    return this.state.error !== void 0 ? /* @__PURE__ */ v.createElement(it.Provider, { value: this.props.routeContext }, /* @__PURE__ */ v.createElement(
      Rs.Provider,
      {
        value: this.state.error,
        children: this.props.component
      }
    )) : this.props.children;
  }
};
function rh({ routeContext: e, match: t, children: n }) {
  let r = v.useContext(jn);
  return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id), /* @__PURE__ */ v.createElement(it.Provider, { value: e }, n);
}
function lh(e, t = [], n = null, r = null, l = null) {
  if (e == null) {
    if (!n)
      return null;
    if (n.errors)
      e = n.matches;
    else if (t.length === 0 && !n.initialized && n.matches.length > 0)
      e = n.matches;
    else
      return null;
  }
  let o = e, i = n == null ? void 0 : n.errors;
  if (i != null) {
    let p = o.findIndex(
      (d) => d.route.id && (i == null ? void 0 : i[d.route.id]) !== void 0
    );
    W(
      p >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        i
      ).join(",")}`
    ), o = o.slice(
      0,
      Math.min(o.length, p + 1)
    );
  }
  let s = !1, a = -1;
  if (n)
    for (let p = 0; p < o.length; p++) {
      let d = o[p];
      if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (a = p), d.route.id) {
        let { loaderData: g, errors: y } = n, x = d.route.loader && !g.hasOwnProperty(d.route.id) && (!y || y[d.route.id] === void 0);
        if (d.route.lazy || x) {
          s = !0, a >= 0 ? o = o.slice(0, a + 1) : o = [o[0]];
          break;
        }
      }
    }
  let u = n && r ? (p, d) => {
    var g, y;
    r(p, {
      location: n.location,
      params: ((y = (g = n.matches) == null ? void 0 : g[0]) == null ? void 0 : y.params) ?? {},
      unstable_pattern: Km(n.matches),
      errorInfo: d
    });
  } : void 0;
  return o.reduceRight(
    (p, d, g) => {
      let y, x = !1, k = null, E = null;
      n && (y = i && d.route.id ? i[d.route.id] : void 0, k = d.route.errorElement || th, s && (a < 0 && g === 0 ? (jd(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), x = !0, E = null) : a === g && (x = !0, E = d.route.hydrateFallbackElement || null)));
      let m = t.concat(o.slice(0, g + 1)), f = () => {
        let h;
        return y ? h = k : x ? h = E : d.route.Component ? h = /* @__PURE__ */ v.createElement(d.route.Component, null) : d.route.element ? h = d.route.element : h = p, /* @__PURE__ */ v.createElement(
          rh,
          {
            match: d,
            routeContext: {
              outlet: p,
              matches: m,
              isDataRoute: n != null
            },
            children: h
          }
        );
      };
      return n && (d.route.ErrorBoundary || d.route.errorElement || g === 0) ? /* @__PURE__ */ v.createElement(
        nh,
        {
          location: n.location,
          revalidation: n.revalidation,
          component: k,
          error: y,
          children: f(),
          routeContext: { outlet: null, matches: m, isDataRoute: !0 },
          onError: u
        }
      ) : f();
    },
    null
  );
}
function Ls(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function oh(e) {
  let t = v.useContext(jn);
  return W(t, Ls(e)), t;
}
function ih(e) {
  let t = v.useContext(Jl);
  return W(t, Ls(e)), t;
}
function sh(e) {
  let t = v.useContext(it);
  return W(t, Ls(e)), t;
}
function Ms(e) {
  let t = sh(e), n = t.matches[t.matches.length - 1];
  return W(
    n.route.id,
    `${e} can only be used on routes that contain a unique "id"`
  ), n.route.id;
}
function ah() {
  return Ms(
    "useRouteId"
    /* UseRouteId */
  );
}
function uh() {
  var r;
  let e = v.useContext(Rs), t = ih(
    "useRouteError"
    /* UseRouteError */
  ), n = Ms(
    "useRouteError"
    /* UseRouteError */
  );
  return e !== void 0 ? e : (r = t.errors) == null ? void 0 : r[n];
}
function ch() {
  let { router: e } = oh(
    "useNavigate"
    /* UseNavigateStable */
  ), t = Ms(
    "useNavigate"
    /* UseNavigateStable */
  ), n = v.useRef(!1);
  return Td(() => {
    n.current = !0;
  }), v.useCallback(
    async (l, o = {}) => {
      Ae(n.current, Nd), n.current && (typeof l == "number" ? await e.navigate(l) : await e.navigate(l, { fromRouteId: t, ...o }));
    },
    [e, t]
  );
}
var Xa = {};
function jd(e, t, n) {
  !t && !Xa[e] && (Xa[e] = !0, Ae(!1, n));
}
v.memo(dh);
function dh({
  routes: e,
  future: t,
  state: n,
  unstable_onError: r
}) {
  return Pd(e, void 0, n, r, t);
}
function Gt(e) {
  W(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function fh({
  basename: e = "/",
  children: t = null,
  location: n,
  navigationType: r = "POP",
  navigator: l,
  static: o = !1,
  unstable_useTransitions: i
}) {
  W(
    !Nr(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let s = e.replace(/^\/*/, "/"), a = v.useMemo(
    () => ({
      basename: s,
      navigator: l,
      static: o,
      unstable_useTransitions: i,
      future: {}
    }),
    [s, l, o, i]
  );
  typeof n == "string" && (n = Pn(n));
  let {
    pathname: u = "/",
    search: p = "",
    hash: d = "",
    state: g = null,
    key: y = "default"
  } = n, x = v.useMemo(() => {
    let k = lt(u, s);
    return k == null ? null : {
      location: {
        pathname: k,
        search: p,
        hash: d,
        state: g,
        key: y
      },
      navigationType: r
    };
  }, [s, u, p, d, g, y, r]);
  return Ae(
    x != null,
    `<Router basename="${s}"> is not able to match the URL "${u}${p}${d}" because it does not start with the basename, so the <Router> won't render anything.`
  ), x == null ? null : /* @__PURE__ */ v.createElement(Ue.Provider, { value: a }, /* @__PURE__ */ v.createElement(Cr.Provider, { children: t, value: x }));
}
function ph({
  children: e,
  location: t
}) {
  return Jm(Li(e), t);
}
function Li(e, t = []) {
  let n = [];
  return v.Children.forEach(e, (r, l) => {
    if (!v.isValidElement(r))
      return;
    let o = [...t, l];
    if (r.type === v.Fragment) {
      n.push.apply(
        n,
        Li(r.props.children, o)
      );
      return;
    }
    W(
      r.type === Gt,
      `[${typeof r.type == "string" ? r.type : r.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), W(
      !r.props.index || !r.props.children,
      "An index route cannot have child routes."
    );
    let i = {
      id: r.props.id || o.join("-"),
      caseSensitive: r.props.caseSensitive,
      element: r.props.element,
      Component: r.props.Component,
      index: r.props.index,
      path: r.props.path,
      middleware: r.props.middleware,
      loader: r.props.loader,
      action: r.props.action,
      hydrateFallbackElement: r.props.hydrateFallbackElement,
      HydrateFallback: r.props.HydrateFallback,
      errorElement: r.props.errorElement,
      ErrorBoundary: r.props.ErrorBoundary,
      hasErrorBoundary: r.props.hasErrorBoundary === !0 || r.props.ErrorBoundary != null || r.props.errorElement != null,
      shouldRevalidate: r.props.shouldRevalidate,
      handle: r.props.handle,
      lazy: r.props.lazy
    };
    r.props.children && (i.children = Li(
      r.props.children,
      o
    )), n.push(i);
  }), n;
}
var sl = "get", al = "application/x-www-form-urlencoded";
function eo(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function mh(e) {
  return eo(e) && e.tagName.toLowerCase() === "button";
}
function hh(e) {
  return eo(e) && e.tagName.toLowerCase() === "form";
}
function gh(e) {
  return eo(e) && e.tagName.toLowerCase() === "input";
}
function yh(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function vh(e, t) {
  return e.button === 0 && // Ignore everything but left clicks
  (!t || t === "_self") && // Let browser handle "target=_blank" etc.
  !yh(e);
}
var Yr = null;
function xh() {
  if (Yr === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Yr = !1;
    } catch {
      Yr = !0;
    }
  return Yr;
}
var wh = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function Mo(e) {
  return e != null && !wh.has(e) ? (Ae(
    !1,
    `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${al}"`
  ), null) : e;
}
function kh(e, t) {
  let n, r, l, o, i;
  if (hh(e)) {
    let s = e.getAttribute("action");
    r = s ? lt(s, t) : null, n = e.getAttribute("method") || sl, l = Mo(e.getAttribute("enctype")) || al, o = new FormData(e);
  } else if (mh(e) || gh(e) && (e.type === "submit" || e.type === "image")) {
    let s = e.form;
    if (s == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let a = e.getAttribute("formaction") || s.getAttribute("action");
    if (r = a ? lt(a, t) : null, n = e.getAttribute("formmethod") || s.getAttribute("method") || sl, l = Mo(e.getAttribute("formenctype")) || Mo(s.getAttribute("enctype")) || al, o = new FormData(s, e), !xh()) {
      let { name: u, type: p, value: d } = e;
      if (p === "image") {
        let g = u ? `${u}.` : "";
        o.append(`${g}x`, "0"), o.append(`${g}y`, "0");
      } else
        u && o.append(u, d);
    }
  } else {
    if (eo(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    n = sl, r = null, l = al, i = e;
  }
  return o && l === "text/plain" && (i = o, o = void 0), { action: r, method: n.toLowerCase(), encType: l, formData: o, body: i };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Os(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function Sh(e, t, n) {
  let r = typeof e == "string" ? new URL(
    e,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : e;
  return r.pathname === "/" ? r.pathname = `_root.${n}` : t && lt(r.pathname, t) === "/" ? r.pathname = `${t.replace(/\/$/, "")}/_root.${n}` : r.pathname = `${r.pathname.replace(/\/$/, "")}.${n}`, r;
}
async function Eh(e, t) {
  if (e.id in t)
    return t[e.id];
  try {
    let n = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      e.module
    );
    return t[e.id] = n, n;
  } catch (n) {
    return console.error(
      `Error loading route module \`${e.module}\`, reloading page...`
    ), console.error(n), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function Ch(e) {
  return e != null && typeof e.page == "string";
}
function Nh(e) {
  return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function Th(e, t, n) {
  let r = await Promise.all(
    e.map(async (l) => {
      let o = t.routes[l.route.id];
      if (o) {
        let i = await Eh(o, n);
        return i.links ? i.links() : [];
      }
      return [];
    })
  );
  return Rh(
    r.flat(1).filter(Nh).filter((l) => l.rel === "stylesheet" || l.rel === "preload").map(
      (l) => l.rel === "stylesheet" ? { ...l, rel: "prefetch", as: "style" } : { ...l, rel: "prefetch" }
    )
  );
}
function Za(e, t, n, r, l, o) {
  let i = (a, u) => n[u] ? a.route.id !== n[u].route.id : !0, s = (a, u) => {
    var p;
    return (
      // param change, /users/123 -> /users/456
      n[u].pathname !== a.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((p = n[u].route.path) == null ? void 0 : p.endsWith("*")) && n[u].params["*"] !== a.params["*"]
    );
  };
  return o === "assets" ? t.filter(
    (a, u) => i(a, u) || s(a, u)
  ) : o === "data" ? t.filter((a, u) => {
    var d;
    let p = r.routes[a.route.id];
    if (!p || !p.hasLoader)
      return !1;
    if (i(a, u) || s(a, u))
      return !0;
    if (a.route.shouldRevalidate) {
      let g = a.route.shouldRevalidate({
        currentUrl: new URL(
          l.pathname + l.search + l.hash,
          window.origin
        ),
        currentParams: ((d = n[0]) == null ? void 0 : d.params) || {},
        nextUrl: new URL(e, window.origin),
        nextParams: a.params,
        defaultShouldRevalidate: !0
      });
      if (typeof g == "boolean")
        return g;
    }
    return !0;
  }) : [];
}
function Ph(e, t, { includeHydrateFallback: n } = {}) {
  return jh(
    e.map((r) => {
      let l = t.routes[r.route.id];
      if (!l)
        return [];
      let o = [l.module];
      return l.clientActionModule && (o = o.concat(l.clientActionModule)), l.clientLoaderModule && (o = o.concat(l.clientLoaderModule)), n && l.hydrateFallbackModule && (o = o.concat(l.hydrateFallbackModule)), l.imports && (o = o.concat(l.imports)), o;
    }).flat(1)
  );
}
function jh(e) {
  return [...new Set(e)];
}
function _h(e) {
  let t = {}, n = Object.keys(e).sort();
  for (let r of n)
    t[r] = e[r];
  return t;
}
function Rh(e, t) {
  let n = /* @__PURE__ */ new Set(), r = new Set(t);
  return e.reduce((l, o) => {
    if (t && !Ch(o) && o.as === "script" && o.href && r.has(o.href))
      return l;
    let s = JSON.stringify(_h(o));
    return n.has(s) || (n.add(s), l.push({ key: s, link: o })), l;
  }, []);
}
function _d() {
  let e = v.useContext(jn);
  return Os(
    e,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), e;
}
function Lh() {
  let e = v.useContext(Jl);
  return Os(
    e,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), e;
}
var Ds = v.createContext(void 0);
Ds.displayName = "FrameworkContext";
function Rd() {
  let e = v.useContext(Ds);
  return Os(
    e,
    "You must render this element inside a <HydratedRouter> element"
  ), e;
}
function Mh(e, t) {
  let n = v.useContext(Ds), [r, l] = v.useState(!1), [o, i] = v.useState(!1), { onFocus: s, onBlur: a, onMouseEnter: u, onMouseLeave: p, onTouchStart: d } = t, g = v.useRef(null);
  v.useEffect(() => {
    if (e === "render" && i(!0), e === "viewport") {
      let k = (m) => {
        m.forEach((f) => {
          i(f.isIntersecting);
        });
      }, E = new IntersectionObserver(k, { threshold: 0.5 });
      return g.current && E.observe(g.current), () => {
        E.disconnect();
      };
    }
  }, [e]), v.useEffect(() => {
    if (r) {
      let k = setTimeout(() => {
        i(!0);
      }, 100);
      return () => {
        clearTimeout(k);
      };
    }
  }, [r]);
  let y = () => {
    l(!0);
  }, x = () => {
    l(!1), i(!1);
  };
  return n ? e !== "intent" ? [o, g, {}] : [
    o,
    g,
    {
      onFocus: An(s, y),
      onBlur: An(a, x),
      onMouseEnter: An(u, y),
      onMouseLeave: An(p, x),
      onTouchStart: An(d, y)
    }
  ] : [!1, g, {}];
}
function An(e, t) {
  return (n) => {
    e && e(n), n.defaultPrevented || t(n);
  };
}
function Oh({ page: e, ...t }) {
  let { router: n } = _d(), r = v.useMemo(
    () => vd(n.routes, e, n.basename),
    [n.routes, e, n.basename]
  );
  return r ? /* @__PURE__ */ v.createElement(zh, { page: e, matches: r, ...t }) : null;
}
function Dh(e) {
  let { manifest: t, routeModules: n } = Rd(), [r, l] = v.useState([]);
  return v.useEffect(() => {
    let o = !1;
    return Th(e, t, n).then(
      (i) => {
        o || l(i);
      }
    ), () => {
      o = !0;
    };
  }, [e, t, n]), r;
}
function zh({
  page: e,
  matches: t,
  ...n
}) {
  let r = jt(), { manifest: l, routeModules: o } = Rd(), { basename: i } = _d(), { loaderData: s, matches: a } = Lh(), u = v.useMemo(
    () => Za(
      e,
      t,
      a,
      l,
      r,
      "data"
    ),
    [e, t, a, l, r]
  ), p = v.useMemo(
    () => Za(
      e,
      t,
      a,
      l,
      r,
      "assets"
    ),
    [e, t, a, l, r]
  ), d = v.useMemo(() => {
    if (e === r.pathname + r.search + r.hash)
      return [];
    let x = /* @__PURE__ */ new Set(), k = !1;
    if (t.forEach((m) => {
      var h;
      let f = l.routes[m.route.id];
      !f || !f.hasLoader || (!u.some((w) => w.route.id === m.route.id) && m.route.id in s && ((h = o[m.route.id]) != null && h.shouldRevalidate) || f.hasClientLoader ? k = !0 : x.add(m.route.id));
    }), x.size === 0)
      return [];
    let E = Sh(e, i, "data");
    return k && x.size > 0 && E.searchParams.set(
      "_routes",
      t.filter((m) => x.has(m.route.id)).map((m) => m.route.id).join(",")
    ), [E.pathname + E.search];
  }, [
    i,
    s,
    r,
    l,
    u,
    t,
    e,
    o
  ]), g = v.useMemo(
    () => Ph(p, l),
    [p, l]
  ), y = Dh(p);
  return /* @__PURE__ */ v.createElement(v.Fragment, null, d.map((x) => /* @__PURE__ */ v.createElement("link", { key: x, rel: "prefetch", as: "fetch", href: x, ...n })), g.map((x) => /* @__PURE__ */ v.createElement("link", { key: x, rel: "modulepreload", href: x, ...n })), y.map(({ key: x, link: k }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ v.createElement("link", { key: x, nonce: n.nonce, ...k })
  )));
}
function Ih(...e) {
  return (t) => {
    e.forEach((n) => {
      typeof n == "function" ? n(t) : n != null && (n.current = t);
    });
  };
}
var Ld = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  Ld && (window.__reactRouterVersion = // @ts-expect-error
  "7.10.1");
} catch {
}
function $h({
  basename: e,
  children: t,
  unstable_useTransitions: n,
  window: r
}) {
  let l = v.useRef();
  l.current == null && (l.current = km({ window: r, v5Compat: !0 }));
  let o = l.current, [i, s] = v.useState({
    action: o.action,
    location: o.location
  }), a = v.useCallback(
    (u) => {
      n === !1 ? s(u) : v.startTransition(() => s(u));
    },
    [n]
  );
  return v.useLayoutEffect(() => o.listen(a), [o, a]), /* @__PURE__ */ v.createElement(
    fh,
    {
      basename: e,
      children: t,
      location: i.location,
      navigationType: i.action,
      navigator: o,
      unstable_useTransitions: n === !0
    }
  );
}
var Md = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, Ft = v.forwardRef(
  function({
    onClick: t,
    discover: n = "render",
    prefetch: r = "none",
    relative: l,
    reloadDocument: o,
    replace: i,
    state: s,
    target: a,
    to: u,
    preventScrollReset: p,
    viewTransition: d,
    ...g
  }, y) {
    let { basename: x, unstable_useTransitions: k } = v.useContext(Ue), E = typeof u == "string" && Md.test(u), m, f = !1;
    if (typeof u == "string" && E && (m = u, Ld))
      try {
        let R = new URL(window.location.href), le = u.startsWith("//") ? new URL(R.protocol + u) : new URL(u), st = lt(le.pathname, x);
        le.origin === R.origin && st != null ? u = st + le.search + le.hash : f = !0;
      } catch {
        Ae(
          !1,
          `<Link to="${u}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    let h = qm(u, { relative: l }), [w, C, P] = Mh(
      r,
      g
    ), N = Hh(u, {
      replace: i,
      state: s,
      target: a,
      preventScrollReset: p,
      relative: l,
      viewTransition: d,
      unstable_useTransitions: k
    });
    function _(R) {
      t && t(R), R.defaultPrevented || N(R);
    }
    let I = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ v.createElement(
        "a",
        {
          ...g,
          ...P,
          href: m || h,
          onClick: f || o ? t : _,
          ref: Ih(y, C),
          target: a,
          "data-discover": !E && n === "render" ? "true" : void 0
        }
      )
    );
    return w && !E ? /* @__PURE__ */ v.createElement(v.Fragment, null, I, /* @__PURE__ */ v.createElement(Oh, { page: h })) : I;
  }
);
Ft.displayName = "Link";
var Fh = v.forwardRef(
  function({
    "aria-current": t = "page",
    caseSensitive: n = !1,
    className: r = "",
    end: l = !1,
    style: o,
    to: i,
    viewTransition: s,
    children: a,
    ...u
  }, p) {
    let d = Tr(i, { relative: u.relative }), g = jt(), y = v.useContext(Jl), { navigator: x, basename: k } = v.useContext(Ue), E = y != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    Kh(d) && s === !0, m = x.encodeLocation ? x.encodeLocation(d).pathname : d.pathname, f = g.pathname, h = y && y.navigation && y.navigation.location ? y.navigation.location.pathname : null;
    n || (f = f.toLowerCase(), h = h ? h.toLowerCase() : null, m = m.toLowerCase()), h && k && (h = lt(h, k) || h);
    const w = m !== "/" && m.endsWith("/") ? m.length - 1 : m.length;
    let C = f === m || !l && f.startsWith(m) && f.charAt(w) === "/", P = h != null && (h === m || !l && h.startsWith(m) && h.charAt(m.length) === "/"), N = {
      isActive: C,
      isPending: P,
      isTransitioning: E
    }, _ = C ? t : void 0, I;
    typeof r == "function" ? I = r(N) : I = [
      r,
      C ? "active" : null,
      P ? "pending" : null,
      E ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let R = typeof o == "function" ? o(N) : o;
    return /* @__PURE__ */ v.createElement(
      Ft,
      {
        ...u,
        "aria-current": _,
        className: I,
        ref: p,
        style: R,
        to: i,
        viewTransition: s
      },
      typeof a == "function" ? a(N) : a
    );
  }
);
Fh.displayName = "NavLink";
var Ah = v.forwardRef(
  ({
    discover: e = "render",
    fetcherKey: t,
    navigate: n,
    reloadDocument: r,
    replace: l,
    state: o,
    method: i = sl,
    action: s,
    onSubmit: a,
    relative: u,
    preventScrollReset: p,
    viewTransition: d,
    ...g
  }, y) => {
    let { unstable_useTransitions: x } = v.useContext(Ue), k = Wh(), E = Qh(s, { relative: u }), m = i.toLowerCase() === "get" ? "get" : "post", f = typeof s == "string" && Md.test(s), h = (w) => {
      if (a && a(w), w.defaultPrevented)
        return;
      w.preventDefault();
      let C = w.nativeEvent.submitter, P = (C == null ? void 0 : C.getAttribute("formmethod")) || i, N = () => k(C || w.currentTarget, {
        fetcherKey: t,
        method: P,
        navigate: n,
        replace: l,
        state: o,
        relative: u,
        preventScrollReset: p,
        viewTransition: d
      });
      x && n !== !1 ? v.startTransition(() => N()) : N();
    };
    return /* @__PURE__ */ v.createElement(
      "form",
      {
        ref: y,
        method: m,
        action: E,
        onSubmit: r ? a : h,
        ...g,
        "data-discover": !f && e === "render" ? "true" : void 0
      }
    );
  }
);
Ah.displayName = "Form";
function Uh(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Od(e) {
  let t = v.useContext(jn);
  return W(t, Uh(e)), t;
}
function Hh(e, {
  target: t,
  replace: n,
  state: r,
  preventScrollReset: l,
  relative: o,
  viewTransition: i,
  unstable_useTransitions: s
} = {}) {
  let a = Xm(), u = jt(), p = Tr(e, { relative: o });
  return v.useCallback(
    (d) => {
      if (vh(d, t)) {
        d.preventDefault();
        let g = n !== void 0 ? n : vr(u) === vr(p), y = () => a(e, {
          replace: g,
          state: r,
          preventScrollReset: l,
          relative: o,
          viewTransition: i
        });
        s ? v.startTransition(() => y()) : y();
      }
    },
    [
      u,
      a,
      p,
      n,
      r,
      t,
      e,
      l,
      o,
      i,
      s
    ]
  );
}
var Bh = 0, Vh = () => `__${String(++Bh)}__`;
function Wh() {
  let { router: e } = Od(
    "useSubmit"
    /* UseSubmit */
  ), { basename: t } = v.useContext(Ue), n = ah(), r = e.fetch, l = e.navigate;
  return v.useCallback(
    async (o, i = {}) => {
      let { action: s, method: a, encType: u, formData: p, body: d } = kh(
        o,
        t
      );
      if (i.navigate === !1) {
        let g = i.fetcherKey || Vh();
        await r(g, n, i.action || s, {
          preventScrollReset: i.preventScrollReset,
          formData: p,
          body: d,
          formMethod: i.method || a,
          formEncType: i.encType || u,
          flushSync: i.flushSync
        });
      } else
        await l(i.action || s, {
          preventScrollReset: i.preventScrollReset,
          formData: p,
          body: d,
          formMethod: i.method || a,
          formEncType: i.encType || u,
          replace: i.replace,
          state: i.state,
          fromRouteId: n,
          flushSync: i.flushSync,
          viewTransition: i.viewTransition
        });
    },
    [r, l, t, n]
  );
}
function Qh(e, { relative: t } = {}) {
  let { basename: n } = v.useContext(Ue), r = v.useContext(it);
  W(r, "useFormAction must be used inside a RouteContext");
  let [l] = r.matches.slice(-1), o = { ...Tr(e || ".", { relative: t }) }, i = jt();
  if (e == null) {
    o.search = i.search;
    let s = new URLSearchParams(o.search), a = s.getAll("index");
    if (a.some((p) => p === "")) {
      s.delete("index"), a.filter((d) => d).forEach((d) => s.append("index", d));
      let p = s.toString();
      o.search = p ? `?${p}` : "";
    }
  }
  return (!e || e === ".") && l.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"), n !== "/" && (o.pathname = o.pathname === "/" ? n : Je([n, o.pathname])), vr(o);
}
function Kh(e, { relative: t } = {}) {
  let n = v.useContext(Cd);
  W(
    n != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: r } = Od(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), l = Tr(e, { relative: t });
  if (!n.isTransitioning)
    return !1;
  let o = lt(n.currentLocation.pathname, r) || n.currentLocation.pathname, i = lt(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return zl(l.pathname, i) != null || zl(l.pathname, o) != null;
}
const Ja = {
  en: {
    // Navbar
    home: "Home",
    about: "About",
    modules: "Modules",
    assistance: "Request Assistance",
    learning: "Learning",
    // Home Page
    homeTitle: "Welcome to OneERP",
    homeSubtitle: "Your Complete Enterprise Resource Planning Solution",
    homeDescription: "OneERP is a comprehensive business management solution that helps you streamline operations, increase productivity, and drive growth. Manage all aspects of your business from a single, integrated platform.",
    signIn: "Sign In",
    signUp: "Sign Up",
    email: "Email",
    password: "Password",
    getStarted: "Get Started",
    learnMore: "Learn More",
    // About Page
    aboutTitle: "About OneERP",
    aboutDescription: "OneERP is a leading provider of enterprise resource planning solutions, dedicated to helping businesses of all sizes optimize their operations and achieve sustainable growth.",
    ourMission: "Our Mission",
    missionText: "To empower businesses with innovative, user-friendly ERP solutions that drive efficiency, transparency, and growth across all operations.",
    ourVision: "Our Vision",
    visionText: "To become the most trusted ERP platform globally, known for innovation, reliability, and customer success.",
    portfolio: "Our Portfolio",
    portfolioItem1Title: "Global Reach",
    portfolioItem1Text: "500+ companies across 30 countries trust OneERP",
    portfolioItem2Title: "Industry Expertise",
    portfolioItem2Text: "15+ years of experience in enterprise solutions",
    portfolioItem3Title: "Customer Success",
    portfolioItem3Text: "98% customer satisfaction rate",
    // Modules Page
    modulesTitle: "Our Modules",
    modulesDescription: "Comprehensive solutions for every aspect of your business",
    salesModule: "Sales",
    salesDesc: "Manage your sales pipeline, customer relationships, and revenue tracking efficiently.",
    purchaseModule: "Purchase",
    purchaseDesc: "Streamline procurement processes, supplier management, and purchase orders.",
    budgetModule: "Budget",
    budgetDesc: "Plan, track, and control your budgets with real-time insights and forecasting.",
    manufacturingModule: "Manufacturing",
    manufacturingDesc: "Optimize production planning, inventory, and quality control processes.",
    financeModule: "Finance",
    financeDesc: "Complete financial management with real-time reporting and analytics.",
    accountingModule: "Accounting",
    accountingDesc: "Automated accounting processes, ledger management, and compliance tracking.",
    // Assistance Page
    assistanceTitle: "Request Assistance",
    assistanceDescription: "Our support team is here to help you. Fill out the form below and we'll get back to you as soon as possible.",
    fullName: "Full Name",
    company: "Company",
    phone: "Phone Number",
    message: "Message",
    requestType: "Request Type",
    technical: "Technical Support",
    sales: "Sales Inquiry",
    general: "General Question",
    submit: "Submit Request",
    // Learning Page
    learningTitle: "Learning Center",
    learningDescription: "Expand your knowledge and master OneERP with our comprehensive learning resources",
    documentation: "Documentation",
    documentationDesc: "Complete guides and technical documentation for all modules",
    videoTutorials: "Video Tutorials",
    videoTutorialsDesc: "Step-by-step video guides to help you get the most out of OneERP",
    webinars: "Webinars",
    webinarsDesc: "Join live sessions with experts and learn best practices",
    certification: "Certification",
    certificationDesc: "Become a certified OneERP professional",
    explore: "Explore"
  },
  fr: {
    // Navbar
    home: "Accueil",
    about: "À Propos",
    modules: "Modules",
    assistance: "Demande d'Assistance",
    learning: "Apprentissage",
    // Home Page
    homeTitle: "Bienvenue sur OneERP",
    homeSubtitle: "Votre Solution Complète de Planification des Ressources d'Entreprise",
    homeDescription: "OneERP est une solution de gestion d'entreprise complète qui vous aide à rationaliser les opérations, augmenter la productivité et stimuler la croissance. Gérez tous les aspects de votre entreprise depuis une plateforme unique et intégrée.",
    signIn: "Se Connecter",
    signUp: "S'inscrire",
    email: "E-mail",
    password: "Mot de Passe",
    getStarted: "Commencer",
    learnMore: "En Savoir Plus",
    // About Page
    aboutTitle: "À Propos de OneERP",
    aboutDescription: "OneERP est un fournisseur leader de solutions de planification des ressources d'entreprise, dédiées à aider les entreprises de toutes tailles à optimiser leurs opérations et à réaliser une croissance durable.",
    ourMission: "Notre Mission",
    missionText: "Donner aux entreprises les moyens d'agir grâce à des solutions ERP innovantes et conviviales qui favorisent l'efficacité, la transparence et la croissance dans toutes les opérations.",
    ourVision: "Notre Vision",
    visionText: "Devenir la plateforme ERP la plus fiable au monde, reconnue pour son innovation, sa fiabilité et la réussite de ses clients.",
    portfolio: "Notre Portfolio",
    portfolioItem1Title: "Portée Mondiale",
    portfolioItem1Text: "Plus de 500 entreprises dans 30 pays font confiance à OneERP",
    portfolioItem2Title: "Expertise Sectorielle",
    portfolioItem2Text: "Plus de 15 ans d'expérience dans les solutions d'entreprise",
    portfolioItem3Title: "Réussite Client",
    portfolioItem3Text: "98% de taux de satisfaction client",
    // Modules Page
    modulesTitle: "Nos Modules",
    modulesDescription: "Des solutions complètes pour chaque aspect de votre entreprise",
    salesModule: "Ventes",
    salesDesc: "Gérez efficacement votre pipeline de ventes, vos relations clients et le suivi des revenus.",
    purchaseModule: "Achats",
    purchaseDesc: "Rationalisez les processus d'approvisionnement, la gestion des fournisseurs et les bons de commande.",
    budgetModule: "Budget",
    budgetDesc: "Planifiez, suivez et contrôlez vos budgets avec des informations en temps réel et des prévisions.",
    manufacturingModule: "Fabrication",
    manufacturingDesc: "Optimisez la planification de la production, les stocks et les processus de contrôle qualité.",
    financeModule: "Finance",
    financeDesc: "Gestion financière complète avec rapports et analyses en temps réel.",
    accountingModule: "Comptabilité",
    accountingDesc: "Processus comptables automatisés, gestion des livres et suivi de la conformité.",
    // Assistance Page
    assistanceTitle: "Demande d'Assistance",
    assistanceDescription: "Notre équipe d'assistance est là pour vous aider. Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.",
    fullName: "Nom Complet",
    company: "Entreprise",
    phone: "Numéro de Téléphone",
    message: "Message",
    requestType: "Type de Demande",
    technical: "Support Technique",
    sales: "Demande Commerciale",
    general: "Question Générale",
    submit: "Envoyer la Demande",
    // Learning Page
    learningTitle: "Centre d'Apprentissage",
    learningDescription: "Élargissez vos connaissances et maîtrisez OneERP avec nos ressources d'apprentissage complètes",
    documentation: "Documentation",
    documentationDesc: "Guides complets et documentation technique pour tous les modules",
    videoTutorials: "Tutoriels Vidéo",
    videoTutorialsDesc: "Guides vidéo étape par étape pour tirer le meilleur parti de OneERP",
    webinars: "Webinaires",
    webinarsDesc: "Rejoignez des sessions en direct avec des experts et apprenez les meilleures pratiques",
    certification: "Certification",
    certificationDesc: "Devenez un professionnel certifié OneERP",
    explore: "Explorer"
  },
  ar: {
    // Navbar
    home: "الرئيسية",
    about: "من نحن",
    modules: "الوحدات",
    assistance: "طلب المساعدة",
    learning: "التعلم",
    // Home Page
    homeTitle: "مرحباً بك في OneERP",
    homeSubtitle: "حل تخطيط موارد المؤسسات الشامل",
    homeDescription: "OneERP هو حل شامل لإدارة الأعمال يساعدك على تبسيط العمليات وزيادة الإنتاجية ودفع النمو. قم بإدارة جميع جوانب عملك من منصة واحدة متكاملة.",
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    getStarted: "ابدأ الآن",
    learnMore: "اعرف المزيد",
    // About Page
    aboutTitle: "عن OneERP",
    aboutDescription: "OneERP هي شركة رائدة في تقديم حلول تخطيط موارد المؤسسات، مكرسة لمساعدة الشركات من جميع الأحجام على تحسين عملياتها وتحقيق النمو المستدام.",
    ourMission: "مهمتنا",
    missionText: "تمكين الشركات بحلول ERP مبتكرة وسهلة الاستخدام تدفع الكفاءة والشفافية والنمو عبر جميع العمليات.",
    ourVision: "رؤيتنا",
    visionText: "أن نصبح منصة ERP الأكثر ثقة عالمياً، معروفة بالابتكار والموثوقية ونجاح العملاء.",
    portfolio: "أعمالنا",
    portfolioItem1Title: "انتشار عالمي",
    portfolioItem1Text: "أكثر من 500 شركة في 30 دولة تثق في OneERP",
    portfolioItem2Title: "خبرة صناعية",
    portfolioItem2Text: "أكثر من 15 عاماً من الخبرة في حلول المؤسسات",
    portfolioItem3Title: "نجاح العملاء",
    portfolioItem3Text: "98% معدل رضا العملاء",
    // Modules Page
    modulesTitle: "وحداتنا",
    modulesDescription: "حلول شاملة لكل جانب من جوانب عملك",
    salesModule: "المبيعات",
    salesDesc: "إدارة مسار المبيعات وعلاقات العملاء وتتبع الإيرادات بكفاءة.",
    purchaseModule: "المشتريات",
    purchaseDesc: "تبسيط عمليات الشراء وإدارة الموردين وأوامر الشراء.",
    budgetModule: "الميزانية",
    budgetDesc: "تخطيط وتتبع ومراقبة ميزانياتك مع رؤى فورية وتوقعات.",
    manufacturingModule: "التصنيع",
    manufacturingDesc: "تحسين تخطيط الإنتاج والمخزون وعمليات مراقبة الجودة.",
    financeModule: "المالية",
    financeDesc: "إدارة مالية كاملة مع تقارير وتحليلات فورية.",
    accountingModule: "المحاسبة",
    accountingDesc: "عمليات محاسبية آلية وإدارة دفاتر الحسابات وتتبع الامتثال.",
    // Assistance Page
    assistanceTitle: "طلب المساعدة",
    assistanceDescription: "فريق الدعم لدينا هنا لمساعدتك. املأ النموذج أدناه وسنعود إليك في أقرب وقت ممكن.",
    fullName: "الاسم الكامل",
    company: "الشركة",
    phone: "رقم الهاتف",
    message: "الرسالة",
    requestType: "نوع الطلب",
    technical: "دعم فني",
    sales: "استفسار مبيعات",
    general: "سؤال عام",
    submit: "إرسال الطلب",
    // Learning Page
    learningTitle: "مركز التعلم",
    learningDescription: "قم بتوسيع معرفتك وإتقان OneERP من خلال موارد التعلم الشاملة لدينا",
    documentation: "التوثيق",
    documentationDesc: "أدلة كاملة وتوثيق فني لجميع الوحدات",
    videoTutorials: "دروس فيديو",
    videoTutorialsDesc: "أدلة فيديو خطوة بخطوة لمساعدتك على الاستفادة القصوى من OneERP",
    webinars: "ندوات عبر الإنترنت",
    webinarsDesc: "انضم إلى جلسات مباشرة مع الخبراء وتعلم أفضل الممارسات",
    certification: "الشهادات",
    certificationDesc: "كن محترفاً معتمداً في OneERP",
    explore: "استكشف"
  }
}, Dd = v.createContext(void 0);
function Yh({ children: e }) {
  const [t, n] = v.useState("en");
  v.useEffect(() => {
    t === "ar" ? (document.documentElement.dir = "rtl", document.documentElement.lang = "ar") : (document.documentElement.dir = "ltr", document.documentElement.lang = t);
  }, [t]);
  const r = (l) => Ja[t][l] || Ja.en[l] || l;
  return /* @__PURE__ */ c.jsx(Dd.Provider, { value: { language: t, setLanguage: n, t: r }, children: e });
}
function _n() {
  const e = v.useContext(Dd);
  if (!e)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return e;
}
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gh = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), bh = (e) => e.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, n, r) => r ? r.toUpperCase() : n.toLowerCase()
), eu = (e) => {
  const t = bh(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, zd = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var qh = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xh = v.forwardRef(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: n = 2,
    absoluteStrokeWidth: r,
    className: l = "",
    children: o,
    iconNode: i,
    ...s
  }, a) => v.createElement(
    "svg",
    {
      ref: a,
      ...qh,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: r ? Number(n) * 24 / Number(t) : n,
      className: zd("lucide", l),
      ...s
    },
    [
      ...i.map(([u, p]) => v.createElement(u, p)),
      ...Array.isArray(o) ? o : [o]
    ]
  )
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F = (e, t) => {
  const n = v.forwardRef(
    ({ className: r, ...l }, o) => v.createElement(Xh, {
      ref: o,
      iconNode: t,
      className: zd(
        `lucide-${Gh(eu(e))}`,
        `lucide-${e}`,
        r
      ),
      ...l
    })
  );
  return n.displayName = eu(e), n;
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zh = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
], zs = F("arrow-right", Zh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jh = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
], Id = F("award", Jh);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e0 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
], t0 = F("book-open", e0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n0 = [
  ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" }],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }]
], r0 = F("calculator", n0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l0 = [
  [
    "path",
    {
      d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
      key: "pzmjnu"
    }
  ],
  ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
], o0 = F("chart-pie", l0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i0 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], s0 = F("circle-check-big", i0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const a0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], u0 = F("clock", a0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c0 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
], d0 = F("dollar-sign", c0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f0 = [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
], p0 = F("download", f0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m0 = [
  ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
  [
    "path",
    {
      d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
      key: "1tzkfa"
    }
  ],
  ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05", key: "14pb5j" }],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
], h0 = F("earth", m0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g0 = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], y0 = F("eye", g0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v0 = [
  [
    "path",
    {
      d: "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
      key: "159hny"
    }
  ],
  ["path", { d: "M17 18h1", key: "uldtlt" }],
  ["path", { d: "M12 18h1", key: "s9uhes" }],
  ["path", { d: "M7 18h1", key: "1neino" }]
], x0 = F("factory", v0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
], k0 = F("globe", w0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S0 = [
  ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }]
], E0 = F("mail", S0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C0 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
], N0 = F("map-pin", C0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T0 = [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }]
], P0 = F("menu", T0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j0 = [
  [
    "path",
    {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
      key: "foiqr5"
    }
  ]
], _0 = F("phone", j0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R0 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]], L0 = F("play", R0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M0 = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], O0 = F("send", M0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D0 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
], z0 = F("shopping-bag", D0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I0 = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
], $0 = F("shopping-cart", I0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F0 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
], A0 = F("target", F0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U0 = [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
], H0 = F("trending-up", U0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B0 = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
], $d = F("users", B0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V0 = [
  [
    "path",
    {
      d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
      key: "ftymec"
    }
  ],
  ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
], W0 = F("video", V0);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q0 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], K0 = F("x", Q0);
function Y0() {
  const [e, t] = v.useState(!1), [n, r] = v.useState(!1), l = jt(), { language: o, setLanguage: i, t: s } = _n(), a = [
    { path: "/", label: s("home") },
    { path: "/about", label: s("about") },
    { path: "/modules", label: s("modules") },
    { path: "/assistance", label: s("assistance") },
    { path: "/learning", label: s("learning") }
  ], u = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "ar", name: "العربية" }
  ], p = (d) => l.pathname === d;
  return /* @__PURE__ */ c.jsxs("nav", { className: "bg-white shadow-md sticky top-0 z-50", children: [
    /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ c.jsxs("div", { className: "flex justify-between h-16", children: [
      /* @__PURE__ */ c.jsx("div", { className: "flex items-center", children: /* @__PURE__ */ c.jsxs(Ft, { to: "/", className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ c.jsx("div", { className: "w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg" }),
        /* @__PURE__ */ c.jsx("span", { className: "text-xl text-gray-900", children: "OneERP" })
      ] }) }),
      /* @__PURE__ */ c.jsxs("div", { className: "hidden md:flex items-center space-x-8", children: [
        a.map((d) => /* @__PURE__ */ c.jsx(
          Ft,
          {
            to: d.path,
            className: `transition-colors ${p(d.path) ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}`,
            children: d.label
          },
          d.path
        )),
        /* @__PURE__ */ c.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => r(!n),
              className: "flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors",
              children: [
                /* @__PURE__ */ c.jsx(k0, { className: "w-5 h-5" }),
                /* @__PURE__ */ c.jsx("span", { className: "text-sm", children: o.toUpperCase() })
              ]
            }
          ),
          n && /* @__PURE__ */ c.jsx("div", { className: "absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg py-2 border border-gray-100", children: u.map((d) => /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: () => {
                i(d.code), r(!1);
              },
              className: `w-full text-left px-4 py-2 hover:bg-gray-50 ${o === d.code ? "text-blue-600" : "text-gray-700"}`,
              children: d.name
            },
            d.code
          )) })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "md:hidden flex items-center", children: /* @__PURE__ */ c.jsx(
        "button",
        {
          onClick: () => t(!e),
          className: "text-gray-600 hover:text-gray-900",
          children: e ? /* @__PURE__ */ c.jsx(K0, { className: "w-6 h-6" }) : /* @__PURE__ */ c.jsx(P0, { className: "w-6 h-6" })
        }
      ) })
    ] }) }),
    e && /* @__PURE__ */ c.jsx("div", { className: "md:hidden bg-white border-t border-gray-100", children: /* @__PURE__ */ c.jsxs("div", { className: "px-4 pt-2 pb-4 space-y-2", children: [
      a.map((d) => /* @__PURE__ */ c.jsx(
        Ft,
        {
          to: d.path,
          onClick: () => t(!1),
          className: `block px-3 py-2 rounded-lg ${p(d.path) ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"}`,
          children: d.label
        },
        d.path
      )),
      /* @__PURE__ */ c.jsxs("div", { className: "pt-2 border-t border-gray-100", children: [
        /* @__PURE__ */ c.jsx("div", { className: "px-3 py-2 text-sm text-gray-500", children: "Language" }),
        u.map((d) => /* @__PURE__ */ c.jsx(
          "button",
          {
            onClick: () => {
              i(d.code), t(!1);
            },
            className: `block w-full text-left px-3 py-2 rounded-lg ${o === d.code ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50"}`,
            children: d.name
          },
          d.code
        ))
      ] })
    ] }) })
  ] });
}
var G0 = typeof Element < "u", b0 = typeof Map == "function", q0 = typeof Set == "function", X0 = typeof ArrayBuffer == "function" && !!ArrayBuffer.isView;
function ul(e, t) {
  if (e === t)
    return !0;
  if (e && t && typeof e == "object" && typeof t == "object") {
    if (e.constructor !== t.constructor)
      return !1;
    var n, r, l;
    if (Array.isArray(e)) {
      if (n = e.length, n != t.length)
        return !1;
      for (r = n; r-- !== 0; )
        if (!ul(e[r], t[r]))
          return !1;
      return !0;
    }
    var o;
    if (b0 && e instanceof Map && t instanceof Map) {
      if (e.size !== t.size)
        return !1;
      for (o = e.entries(); !(r = o.next()).done; )
        if (!t.has(r.value[0]))
          return !1;
      for (o = e.entries(); !(r = o.next()).done; )
        if (!ul(r.value[1], t.get(r.value[0])))
          return !1;
      return !0;
    }
    if (q0 && e instanceof Set && t instanceof Set) {
      if (e.size !== t.size)
        return !1;
      for (o = e.entries(); !(r = o.next()).done; )
        if (!t.has(r.value[0]))
          return !1;
      return !0;
    }
    if (X0 && ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
      if (n = e.length, n != t.length)
        return !1;
      for (r = n; r-- !== 0; )
        if (e[r] !== t[r])
          return !1;
      return !0;
    }
    if (e.constructor === RegExp)
      return e.source === t.source && e.flags === t.flags;
    if (e.valueOf !== Object.prototype.valueOf && typeof e.valueOf == "function" && typeof t.valueOf == "function")
      return e.valueOf() === t.valueOf();
    if (e.toString !== Object.prototype.toString && typeof e.toString == "function" && typeof t.toString == "function")
      return e.toString() === t.toString();
    if (l = Object.keys(e), n = l.length, n !== Object.keys(t).length)
      return !1;
    for (r = n; r-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(t, l[r]))
        return !1;
    if (G0 && e instanceof Element)
      return !1;
    for (r = n; r-- !== 0; )
      if (!((l[r] === "_owner" || l[r] === "__v" || l[r] === "__o") && e.$$typeof) && !ul(e[l[r]], t[l[r]]))
        return !1;
    return !0;
  }
  return e !== e && t !== t;
}
var Z0 = function(t, n) {
  try {
    return ul(t, n);
  } catch (r) {
    if ((r.message || "").match(/stack|recursion/i))
      return console.warn("react-fast-compare cannot handle circular refs"), !1;
    throw r;
  }
};
const J0 = /* @__PURE__ */ Il(Z0);
var eg = function(e, t, n, r, l, o, i, s) {
  if (!e) {
    var a;
    if (t === void 0)
      a = new Error(
        "Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings."
      );
    else {
      var u = [n, r, l, o, i, s], p = 0;
      a = new Error(
        t.replace(/%s/g, function() {
          return u[p++];
        })
      ), a.name = "Invariant Violation";
    }
    throw a.framesToPop = 1, a;
  }
}, tg = eg;
const tu = /* @__PURE__ */ Il(tg);
var ng = function(t, n, r, l) {
  var o = r ? r.call(l, t, n) : void 0;
  if (o !== void 0)
    return !!o;
  if (t === n)
    return !0;
  if (typeof t != "object" || !t || typeof n != "object" || !n)
    return !1;
  var i = Object.keys(t), s = Object.keys(n);
  if (i.length !== s.length)
    return !1;
  for (var a = Object.prototype.hasOwnProperty.bind(n), u = 0; u < i.length; u++) {
    var p = i[u];
    if (!a(p))
      return !1;
    var d = t[p], g = n[p];
    if (o = r ? r.call(l, d, g, p) : void 0, o === !1 || o === void 0 && d !== g)
      return !1;
  }
  return !0;
};
const rg = /* @__PURE__ */ Il(ng);
var Fd = /* @__PURE__ */ ((e) => (e.BASE = "base", e.BODY = "body", e.HEAD = "head", e.HTML = "html", e.LINK = "link", e.META = "meta", e.NOSCRIPT = "noscript", e.SCRIPT = "script", e.STYLE = "style", e.TITLE = "title", e.FRAGMENT = "Symbol(react.fragment)", e))(Fd || {}), Oo = {
  link: { rel: ["amphtml", "canonical", "alternate"] },
  script: { type: ["application/ld+json"] },
  meta: {
    charset: "",
    name: ["generator", "robots", "description"],
    property: [
      "og:type",
      "og:title",
      "og:url",
      "og:image",
      "og:image:alt",
      "og:description",
      "twitter:url",
      "twitter:title",
      "twitter:description",
      "twitter:image",
      "twitter:image:alt",
      "twitter:card",
      "twitter:site"
    ]
  }
}, nu = Object.values(Fd), Is = {
  accesskey: "accessKey",
  charset: "charSet",
  class: "className",
  contenteditable: "contentEditable",
  contextmenu: "contextMenu",
  "http-equiv": "httpEquiv",
  itemprop: "itemProp",
  tabindex: "tabIndex"
}, lg = Object.entries(Is).reduce(
  (e, [t, n]) => (e[n] = t, e),
  {}
), ze = "data-rh", mn = {
  DEFAULT_TITLE: "defaultTitle",
  DEFER: "defer",
  ENCODE_SPECIAL_CHARACTERS: "encodeSpecialCharacters",
  ON_CHANGE_CLIENT_STATE: "onChangeClientState",
  TITLE_TEMPLATE: "titleTemplate",
  PRIORITIZE_SEO_TAGS: "prioritizeSeoTags"
}, hn = (e, t) => {
  for (let n = e.length - 1; n >= 0; n -= 1) {
    const r = e[n];
    if (Object.prototype.hasOwnProperty.call(r, t))
      return r[t];
  }
  return null;
}, og = (e) => {
  let t = hn(
    e,
    "title"
    /* TITLE */
  );
  const n = hn(e, mn.TITLE_TEMPLATE);
  if (Array.isArray(t) && (t = t.join("")), n && t)
    return n.replace(/%s/g, () => t);
  const r = hn(e, mn.DEFAULT_TITLE);
  return t || r || void 0;
}, ig = (e) => hn(e, mn.ON_CHANGE_CLIENT_STATE) || (() => {
}), Do = (e, t) => t.filter((n) => typeof n[e] < "u").map((n) => n[e]).reduce((n, r) => ({ ...n, ...r }), {}), sg = (e, t) => t.filter((n) => typeof n.base < "u").map((n) => n.base).reverse().reduce((n, r) => {
  if (!n.length) {
    const l = Object.keys(r);
    for (let o = 0; o < l.length; o += 1) {
      const s = l[o].toLowerCase();
      if (e.indexOf(s) !== -1 && r[s])
        return n.concat(r);
    }
  }
  return n;
}, []), ag = (e) => console && typeof console.warn == "function" && console.warn(e), Un = (e, t, n) => {
  const r = {};
  return n.filter((l) => Array.isArray(l[e]) ? !0 : (typeof l[e] < "u" && ag(
    `Helmet: ${e} should be of type "Array". Instead found type "${typeof l[e]}"`
  ), !1)).map((l) => l[e]).reverse().reduce((l, o) => {
    const i = {};
    o.filter((a) => {
      let u;
      const p = Object.keys(a);
      for (let g = 0; g < p.length; g += 1) {
        const y = p[g], x = y.toLowerCase();
        t.indexOf(x) !== -1 && !(u === "rel" && a[u].toLowerCase() === "canonical") && !(x === "rel" && a[x].toLowerCase() === "stylesheet") && (u = x), t.indexOf(y) !== -1 && (y === "innerHTML" || y === "cssText" || y === "itemprop") && (u = y);
      }
      if (!u || !a[u])
        return !1;
      const d = a[u].toLowerCase();
      return r[u] || (r[u] = {}), i[u] || (i[u] = {}), r[u][d] ? !1 : (i[u][d] = !0, !0);
    }).reverse().forEach((a) => l.push(a));
    const s = Object.keys(i);
    for (let a = 0; a < s.length; a += 1) {
      const u = s[a], p = {
        ...r[u],
        ...i[u]
      };
      r[u] = p;
    }
    return l;
  }, []).reverse();
}, ug = (e, t) => {
  if (Array.isArray(e) && e.length) {
    for (let n = 0; n < e.length; n += 1)
      if (e[n][t])
        return !0;
  }
  return !1;
}, cg = (e) => ({
  baseTag: sg([
    "href"
    /* HREF */
  ], e),
  bodyAttributes: Do("bodyAttributes", e),
  defer: hn(e, mn.DEFER),
  encode: hn(e, mn.ENCODE_SPECIAL_CHARACTERS),
  htmlAttributes: Do("htmlAttributes", e),
  linkTags: Un(
    "link",
    [
      "rel",
      "href"
      /* HREF */
    ],
    e
  ),
  metaTags: Un(
    "meta",
    [
      "name",
      "charset",
      "http-equiv",
      "property",
      "itemprop"
      /* ITEM_PROP */
    ],
    e
  ),
  noscriptTags: Un("noscript", [
    "innerHTML"
    /* INNER_HTML */
  ], e),
  onChangeClientState: ig(e),
  scriptTags: Un(
    "script",
    [
      "src",
      "innerHTML"
      /* INNER_HTML */
    ],
    e
  ),
  styleTags: Un("style", [
    "cssText"
    /* CSS_TEXT */
  ], e),
  title: og(e),
  titleAttributes: Do("titleAttributes", e),
  prioritizeSeoTags: ug(e, mn.PRIORITIZE_SEO_TAGS)
}), Ad = (e) => Array.isArray(e) ? e.join("") : e, dg = (e, t) => {
  const n = Object.keys(e);
  for (let r = 0; r < n.length; r += 1)
    if (t[n[r]] && t[n[r]].includes(e[n[r]]))
      return !0;
  return !1;
}, zo = (e, t) => Array.isArray(e) ? e.reduce(
  (n, r) => (dg(r, t) ? n.priority.push(r) : n.default.push(r), n),
  { priority: [], default: [] }
) : { default: e, priority: [] }, ru = (e, t) => ({
  ...e,
  [t]: void 0
}), fg = [
  "noscript",
  "script",
  "style"
  /* STYLE */
], Mi = (e, t = !0) => t === !1 ? String(e) : String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;"), Ud = (e) => Object.keys(e).reduce((t, n) => {
  const r = typeof e[n] < "u" ? `${n}="${e[n]}"` : `${n}`;
  return t ? `${t} ${r}` : r;
}, ""), pg = (e, t, n, r) => {
  const l = Ud(n), o = Ad(t);
  return l ? `<${e} ${ze}="true" ${l}>${Mi(
    o,
    r
  )}</${e}>` : `<${e} ${ze}="true">${Mi(
    o,
    r
  )}</${e}>`;
}, mg = (e, t, n = !0) => t.reduce((r, l) => {
  const o = l, i = Object.keys(o).filter(
    (u) => !(u === "innerHTML" || u === "cssText")
  ).reduce((u, p) => {
    const d = typeof o[p] > "u" ? p : `${p}="${Mi(o[p], n)}"`;
    return u ? `${u} ${d}` : d;
  }, ""), s = o.innerHTML || o.cssText || "", a = fg.indexOf(e) === -1;
  return `${r}<${e} ${ze}="true" ${i}${a ? "/>" : `>${s}</${e}>`}`;
}, ""), Hd = (e, t = {}) => Object.keys(e).reduce((n, r) => {
  const l = Is[r];
  return n[l || r] = e[r], n;
}, t), hg = (e, t, n) => {
  const r = {
    key: t,
    [ze]: !0
  }, l = Hd(n, r);
  return [be.createElement("title", l, t)];
}, cl = (e, t) => t.map((n, r) => {
  const l = {
    key: r,
    [ze]: !0
  };
  return Object.keys(n).forEach((o) => {
    const s = Is[o] || o;
    if (s === "innerHTML" || s === "cssText") {
      const a = n.innerHTML || n.cssText;
      l.dangerouslySetInnerHTML = { __html: a };
    } else
      l[s] = n[o];
  }), be.createElement(e, l);
}), Ce = (e, t, n = !0) => {
  switch (e) {
    case "title":
      return {
        toComponent: () => hg(e, t.title, t.titleAttributes),
        toString: () => pg(e, t.title, t.titleAttributes, n)
      };
    case "bodyAttributes":
    case "htmlAttributes":
      return {
        toComponent: () => Hd(t),
        toString: () => Ud(t)
      };
    default:
      return {
        toComponent: () => cl(e, t),
        toString: () => mg(e, t, n)
      };
  }
}, gg = ({ metaTags: e, linkTags: t, scriptTags: n, encode: r }) => {
  const l = zo(e, Oo.meta), o = zo(t, Oo.link), i = zo(n, Oo.script);
  return {
    priorityMethods: {
      toComponent: () => [
        ...cl("meta", l.priority),
        ...cl("link", o.priority),
        ...cl("script", i.priority)
      ],
      toString: () => (
        // generate all the tags as strings and concatenate them
        `${Ce("meta", l.priority, r)} ${Ce(
          "link",
          o.priority,
          r
        )} ${Ce("script", i.priority, r)}`
      )
    },
    metaTags: l.default,
    linkTags: o.default,
    scriptTags: i.default
  };
}, yg = (e) => {
  const {
    baseTag: t,
    bodyAttributes: n,
    encode: r = !0,
    htmlAttributes: l,
    noscriptTags: o,
    styleTags: i,
    title: s = "",
    titleAttributes: a,
    prioritizeSeoTags: u
  } = e;
  let { linkTags: p, metaTags: d, scriptTags: g } = e, y = {
    toComponent: () => {
    },
    toString: () => ""
  };
  return u && ({ priorityMethods: y, linkTags: p, metaTags: d, scriptTags: g } = gg(e)), {
    priority: y,
    base: Ce("base", t, r),
    bodyAttributes: Ce("bodyAttributes", n, r),
    htmlAttributes: Ce("htmlAttributes", l, r),
    link: Ce("link", p, r),
    meta: Ce("meta", d, r),
    noscript: Ce("noscript", o, r),
    script: Ce("script", g, r),
    style: Ce("style", i, r),
    title: Ce("title", { title: s, titleAttributes: a }, r)
  };
}, Oi = yg, Gr = [], Bd = !!(typeof window < "u" && window.document && window.document.createElement), Di = class {
  constructor(e, t) {
    Ke(this, "instances", []);
    Ke(this, "canUseDOM", Bd);
    Ke(this, "context");
    Ke(this, "value", {
      setHelmet: (e) => {
        this.context.helmet = e;
      },
      helmetInstances: {
        get: () => this.canUseDOM ? Gr : this.instances,
        add: (e) => {
          (this.canUseDOM ? Gr : this.instances).push(e);
        },
        remove: (e) => {
          const t = (this.canUseDOM ? Gr : this.instances).indexOf(e);
          (this.canUseDOM ? Gr : this.instances).splice(t, 1);
        }
      }
    });
    this.context = e, this.canUseDOM = t || !1, t || (e.helmet = Oi({
      baseTag: [],
      bodyAttributes: {},
      encodeSpecialCharacters: !0,
      htmlAttributes: {},
      linkTags: [],
      metaTags: [],
      noscriptTags: [],
      scriptTags: [],
      styleTags: [],
      title: "",
      titleAttributes: {}
    }));
  }
}, vg = {}, Vd = be.createContext(vg), gn, Wd = (gn = class extends v.Component {
  constructor(n) {
    super(n);
    Ke(this, "helmetData");
    this.helmetData = new Di(this.props.context || {}, gn.canUseDOM);
  }
  render() {
    return /* @__PURE__ */ be.createElement(Vd.Provider, { value: this.helmetData.value }, this.props.children);
  }
}, Ke(gn, "canUseDOM", Bd), gn), Yt = (e, t) => {
  const n = document.head || document.querySelector(
    "head"
    /* HEAD */
  ), r = n.querySelectorAll(`${e}[${ze}]`), l = [].slice.call(r), o = [];
  let i;
  return t && t.length && t.forEach((s) => {
    const a = document.createElement(e);
    for (const u in s)
      if (Object.prototype.hasOwnProperty.call(s, u))
        if (u === "innerHTML")
          a.innerHTML = s.innerHTML;
        else if (u === "cssText")
          a.styleSheet ? a.styleSheet.cssText = s.cssText : a.appendChild(document.createTextNode(s.cssText));
        else {
          const p = u, d = typeof s[p] > "u" ? "" : s[p];
          a.setAttribute(u, d);
        }
    a.setAttribute(ze, "true"), l.some((u, p) => (i = p, a.isEqualNode(u))) ? l.splice(i, 1) : o.push(a);
  }), l.forEach((s) => {
    var a;
    return (a = s.parentNode) == null ? void 0 : a.removeChild(s);
  }), o.forEach((s) => n.appendChild(s)), {
    oldTags: l,
    newTags: o
  };
}, zi = (e, t) => {
  const n = document.getElementsByTagName(e)[0];
  if (!n)
    return;
  const r = n.getAttribute(ze), l = r ? r.split(",") : [], o = [...l], i = Object.keys(t);
  for (const s of i) {
    const a = t[s] || "";
    n.getAttribute(s) !== a && n.setAttribute(s, a), l.indexOf(s) === -1 && l.push(s);
    const u = o.indexOf(s);
    u !== -1 && o.splice(u, 1);
  }
  for (let s = o.length - 1; s >= 0; s -= 1)
    n.removeAttribute(o[s]);
  l.length === o.length ? n.removeAttribute(ze) : n.getAttribute(ze) !== i.join(",") && n.setAttribute(ze, i.join(","));
}, xg = (e, t) => {
  typeof e < "u" && document.title !== e && (document.title = Ad(e)), zi("title", t);
}, lu = (e, t) => {
  const {
    baseTag: n,
    bodyAttributes: r,
    htmlAttributes: l,
    linkTags: o,
    metaTags: i,
    noscriptTags: s,
    onChangeClientState: a,
    scriptTags: u,
    styleTags: p,
    title: d,
    titleAttributes: g
  } = e;
  zi("body", r), zi("html", l), xg(d, g);
  const y = {
    baseTag: Yt("base", n),
    linkTags: Yt("link", o),
    metaTags: Yt("meta", i),
    noscriptTags: Yt("noscript", s),
    scriptTags: Yt("script", u),
    styleTags: Yt("style", p)
  }, x = {}, k = {};
  Object.keys(y).forEach((E) => {
    const { newTags: m, oldTags: f } = y[E];
    m.length && (x[E] = m), f.length && (k[E] = y[E].oldTags);
  }), t && t(), a(e, x, k);
}, Hn = null, wg = (e) => {
  Hn && cancelAnimationFrame(Hn), e.defer ? Hn = requestAnimationFrame(() => {
    lu(e, () => {
      Hn = null;
    });
  }) : (lu(e), Hn = null);
}, kg = wg, ou = class extends v.Component {
  constructor() {
    super(...arguments);
    Ke(this, "rendered", !1);
  }
  shouldComponentUpdate(t) {
    return !rg(t, this.props);
  }
  componentDidUpdate() {
    this.emitChange();
  }
  componentWillUnmount() {
    const { helmetInstances: t } = this.props.context;
    t.remove(this), this.emitChange();
  }
  emitChange() {
    const { helmetInstances: t, setHelmet: n } = this.props.context;
    let r = null;
    const l = cg(
      t.get().map((o) => {
        const i = { ...o.props };
        return delete i.context, i;
      })
    );
    Wd.canUseDOM ? kg(l) : Oi && (r = Oi(l)), n(r);
  }
  // componentWillMount will be deprecated
  // for SSR, initialize on first render
  // constructor is also unsafe in StrictMode
  init() {
    if (this.rendered)
      return;
    this.rendered = !0;
    const { helmetInstances: t } = this.props.context;
    t.add(this), this.emitChange();
  }
  render() {
    return this.init(), null;
  }
}, Io, Pr = (Io = class extends v.Component {
  shouldComponentUpdate(e) {
    return !J0(ru(this.props, "helmetData"), ru(e, "helmetData"));
  }
  mapNestedChildrenToProps(e, t) {
    if (!t)
      return null;
    switch (e.type) {
      case "script":
      case "noscript":
        return {
          innerHTML: t
        };
      case "style":
        return {
          cssText: t
        };
      default:
        throw new Error(
          `<${e.type} /> elements are self-closing and can not contain children. Refer to our API for more information.`
        );
    }
  }
  flattenArrayTypeChildren(e, t, n, r) {
    return {
      ...t,
      [e.type]: [
        ...t[e.type] || [],
        {
          ...n,
          ...this.mapNestedChildrenToProps(e, r)
        }
      ]
    };
  }
  mapObjectTypeChildren(e, t, n, r) {
    switch (e.type) {
      case "title":
        return {
          ...t,
          [e.type]: r,
          titleAttributes: { ...n }
        };
      case "body":
        return {
          ...t,
          bodyAttributes: { ...n }
        };
      case "html":
        return {
          ...t,
          htmlAttributes: { ...n }
        };
      default:
        return {
          ...t,
          [e.type]: { ...n }
        };
    }
  }
  mapArrayTypeChildrenToProps(e, t) {
    let n = { ...t };
    return Object.keys(e).forEach((r) => {
      n = {
        ...n,
        [r]: e[r]
      };
    }), n;
  }
  warnOnInvalidChildren(e, t) {
    return tu(
      nu.some((n) => e.type === n),
      typeof e.type == "function" ? "You may be attempting to nest <Helmet> components within each other, which is not allowed. Refer to our API for more information." : `Only elements types ${nu.join(
        ", "
      )} are allowed. Helmet does not support rendering <${e.type}> elements. Refer to our API for more information.`
    ), tu(
      !t || typeof t == "string" || Array.isArray(t) && !t.some((n) => typeof n != "string"),
      `Helmet expects a string as a child of <${e.type}>. Did you forget to wrap your children in braces? ( <${e.type}>{\`\`}</${e.type}> ) Refer to our API for more information.`
    ), !0;
  }
  mapChildrenToProps(e, t) {
    let n = {};
    return be.Children.forEach(e, (r) => {
      if (!r || !r.props)
        return;
      const { children: l, ...o } = r.props, i = Object.keys(o).reduce((a, u) => (a[lg[u] || u] = o[u], a), {});
      let { type: s } = r;
      switch (typeof s == "symbol" ? s = s.toString() : this.warnOnInvalidChildren(r, l), s) {
        case "Symbol(react.fragment)":
          t = this.mapChildrenToProps(l, t);
          break;
        case "link":
        case "meta":
        case "noscript":
        case "script":
        case "style":
          n = this.flattenArrayTypeChildren(
            r,
            n,
            i,
            l
          );
          break;
        default:
          t = this.mapObjectTypeChildren(r, t, i, l);
          break;
      }
    }), this.mapArrayTypeChildrenToProps(n, t);
  }
  render() {
    const { children: e, ...t } = this.props;
    let n = { ...t }, { helmetData: r } = t;
    if (e && (n = this.mapChildrenToProps(e, n)), r && !(r instanceof Di)) {
      const l = r;
      r = new Di(l.context, !0), delete n.helmetData;
    }
    return r ? /* @__PURE__ */ be.createElement(ou, { ...n, context: r.value }) : /* @__PURE__ */ be.createElement(Vd.Consumer, null, (l) => /* @__PURE__ */ be.createElement(ou, { ...n, context: l }));
  }
}, Ke(Io, "defaultProps", {
  defer: !0,
  encodeSpecialCharacters: !0,
  prioritizeSeoTags: !1
}), Io);
function Sg() {
  const { t: e } = _n(), [t, n] = v.useState(!0), [r, l] = v.useState(""), [o, i] = v.useState(""), s = (u) => {
    u.preventDefault(), console.log("Auth attempt:", { email: r, password: o, type: t ? "signin" : "signup" }), alert(t ? "Sign in successful!" : "Sign up successful!");
  }, a = [
    "Integrated business management",
    "Real-time analytics and reporting",
    "Scalable and customizable",
    "Cloud-based accessibility"
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Pr, { children: [
      /* @__PURE__ */ c.jsxs("title", { children: [
        e("homeTitle"),
        " "
      ] }),
      /* @__PURE__ */ c.jsx("meta", { name: "description", content: "OneERP Landing Page" })
    ] }),
    /* @__PURE__ */ c.jsx("div", { className: "min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50", children: /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20", children: /* @__PURE__ */ c.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ c.jsx("h1", { className: "text-gray-900", children: e("homeTitle") }),
        /* @__PURE__ */ c.jsx("h2", { className: "text-gray-700", children: e("homeSubtitle") }),
        /* @__PURE__ */ c.jsx("p", { className: "text-gray-600", children: e("homeDescription") }),
        /* @__PURE__ */ c.jsx("div", { className: "space-y-3", children: a.map((u, p) => /* @__PURE__ */ c.jsxs("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ c.jsx(s0, { className: "w-5 h-5 text-green-500 flex-shrink-0" }),
          /* @__PURE__ */ c.jsx("span", { className: "text-gray-700", children: u })
        ] }, p)) }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap gap-4 pt-4", children: [
          /* @__PURE__ */ c.jsxs(
            Ft,
            {
              to: "/modules",
              className: "inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors",
              children: [
                e("getStarted"),
                /* @__PURE__ */ c.jsx(zs, { className: "w-4 h-4 ml-2" })
              ]
            }
          ),
          /* @__PURE__ */ c.jsx(
            Ft,
            {
              to: "/about",
              className: "inline-flex items-center px-6 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors",
              children: e("learnMore")
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "bg-white rounded-2xl shadow-xl p-8", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex space-x-2 mb-6 bg-gray-100 rounded-lg p-1", children: [
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: () => n(!0),
              className: `flex-1 py-2 px-4 rounded-md transition-colors ${t ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"}`,
              children: e("signIn")
            }
          ),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: () => n(!1),
              className: `flex-1 py-2 px-4 rounded-md transition-colors ${t ? "text-gray-600 hover:text-gray-900" : "bg-white text-blue-600 shadow-sm"}`,
              children: e("signUp")
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("form", { onSubmit: s, className: "space-y-4", children: [
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsx("label", { htmlFor: "email", className: "block text-sm text-gray-700 mb-2", children: e("email") }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "email",
                id: "email",
                value: r,
                onChange: (u) => l(u.target.value),
                className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                placeholder: "your@email.com",
                required: !0
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsx("label", { htmlFor: "password", className: "block text-sm text-gray-700 mb-2", children: e("password") }),
            /* @__PURE__ */ c.jsx(
              "input",
              {
                type: "password",
                id: "password",
                value: o,
                onChange: (u) => i(u.target.value),
                className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                placeholder: "••••••••",
                required: !0
              }
            )
          ] }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              type: "submit",
              className: "w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg",
              children: e(t ? "signIn" : "signUp")
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ c.jsxs("p", { className: "text-sm text-gray-500", children: [
          t ? "Don't have an account?" : "Already have an account?",
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: () => n(!t),
              className: "text-blue-600 hover:underline ml-1",
              children: e(t ? "signUp" : "signIn")
            }
          )
        ] }) })
      ] })
    ] }) }) })
  ] });
}
function Eg() {
  const { t: e } = _n(), t = [
    {
      icon: h0,
      title: e("portfolioItem1Title"),
      text: e("portfolioItem1Text"),
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Id,
      title: e("portfolioItem2Title"),
      text: e("portfolioItem2Text"),
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: H0,
      title: e("portfolioItem3Title"),
      text: e("portfolioItem3Text"),
      color: "from-green-500 to-green-600"
    }
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Pr, { children: [
      /* @__PURE__ */ c.jsxs("title", { children: [
        e("aboutTitle"),
        " "
      ] }),
      /* @__PURE__ */ c.jsx("meta", { name: "description", content: "OneERP Landing Page" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ c.jsx("div", { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ c.jsx("h1", { className: "text-white mb-4", children: e("aboutTitle") }),
        /* @__PURE__ */ c.jsx("p", { className: "text-xl text-blue-50 max-w-3xl", children: e("aboutDescription") })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "grid md:grid-cols-2 gap-8", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "bg-white rounded-xl shadow-lg p-8", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center space-x-3 mb-4", children: [
            /* @__PURE__ */ c.jsx("div", { className: "w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ c.jsx(A0, { className: "w-6 h-6 text-blue-600" }) }),
            /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900", children: e("ourMission") })
          ] }),
          /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 leading-relaxed", children: e("missionText") })
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "bg-white rounded-xl shadow-lg p-8", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center space-x-3 mb-4", children: [
            /* @__PURE__ */ c.jsx("div", { className: "w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ c.jsx(y0, { className: "w-6 h-6 text-purple-600" }) }),
            /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900", children: e("ourVision") })
          ] }),
          /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 leading-relaxed", children: e("visionText") })
        ] })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "bg-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ c.jsx("div", { className: "text-center mb-12", children: /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900 mb-4", children: e("portfolio") }) }),
        /* @__PURE__ */ c.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: t.map((n, r) => {
          const l = n.icon;
          return /* @__PURE__ */ c.jsxs(
            "div",
            {
              className: "bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-shadow",
              children: [
                /* @__PURE__ */ c.jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${n.color} rounded-xl flex items-center justify-center mb-4`, children: /* @__PURE__ */ c.jsx(l, { className: "w-8 h-8 text-white" }) }),
                /* @__PURE__ */ c.jsx("h3", { className: "text-gray-900 mb-2", children: n.title }),
                /* @__PURE__ */ c.jsx("p", { className: "text-gray-600", children: n.text })
              ]
            },
            r
          );
        }) })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center", children: [
        /* @__PURE__ */ c.jsx($d, { className: "w-16 h-16 text-blue-600 mx-auto mb-4" }),
        /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900 mb-4", children: "Trusted by Industry Leaders" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 max-w-2xl mx-auto", children: "Join hundreds of successful companies that have transformed their operations with OneERP. Our dedicated team is committed to your success every step of the way." })
      ] }) })
    ] })
  ] });
}
function Cg() {
  const { t: e } = _n(), t = [
    {
      icon: $0,
      title: e("salesModule"),
      description: e("salesDesc"),
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: z0,
      title: e("purchaseModule"),
      description: e("purchaseDesc"),
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      icon: o0,
      title: e("budgetModule"),
      description: e("budgetDesc"),
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: x0,
      title: e("manufacturingModule"),
      description: e("manufacturingDesc"),
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600"
    },
    {
      icon: d0,
      title: e("financeModule"),
      description: e("financeDesc"),
      color: "from-teal-500 to-teal-600",
      bgColor: "bg-teal-50",
      iconColor: "text-teal-600"
    },
    {
      icon: r0,
      title: e("accountingModule"),
      description: e("accountingDesc"),
      color: "from-indigo-500 to-indigo-600",
      bgColor: "bg-indigo-50",
      iconColor: "text-indigo-600"
    }
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Pr, { children: [
      /* @__PURE__ */ c.jsxs("title", { children: [
        e("modulesTitle"),
        " "
      ] }),
      /* @__PURE__ */ c.jsx("meta", { name: "description", content: "OneERP Landing Page" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ c.jsx("div", { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
        /* @__PURE__ */ c.jsx("h1", { className: "text-white mb-4", children: e("modulesTitle") }),
        /* @__PURE__ */ c.jsx("p", { className: "text-xl text-blue-50 max-w-3xl mx-auto", children: e("modulesDescription") })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: t.map((n, r) => {
        const l = n.icon;
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group",
            children: [
              /* @__PURE__ */ c.jsx("div", { className: `h-2 bg-gradient-to-r ${n.color}` }),
              /* @__PURE__ */ c.jsxs("div", { className: "p-8", children: [
                /* @__PURE__ */ c.jsx("div", { className: `w-16 h-16 ${n.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`, children: /* @__PURE__ */ c.jsx(l, { className: `w-8 h-8 ${n.iconColor}` }) }),
                /* @__PURE__ */ c.jsx("h3", { className: "text-gray-900 mb-3", children: n.title }),
                /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 mb-4 leading-relaxed", children: n.description }),
                /* @__PURE__ */ c.jsxs("button", { className: `inline-flex items-center text-sm ${n.iconColor} hover:gap-2 gap-1 transition-all`, children: [
                  "Learn More",
                  /* @__PURE__ */ c.jsx(zs, { className: "w-4 h-4" })
                ] })
              ] })
            ]
          },
          r
        );
      }) }) }),
      /* @__PURE__ */ c.jsx("div", { className: "bg-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
        /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900 mb-4", children: "Ready to Transform Your Business?" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 mb-8", children: "Get started with OneERP today and experience the power of integrated business management." }),
        /* @__PURE__ */ c.jsx("button", { className: "px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl", children: "Request a Demo" })
      ] }) })
    ] })
  ] });
}
function Ng() {
  const { t: e } = _n(), [t, n] = v.useState({
    fullName: "",
    email: "",
    company: "",
    phone: "",
    requestType: "technical",
    message: ""
  }), r = (i) => {
    i.preventDefault(), console.log("Form submitted:", t), alert("Your request has been submitted successfully! We will get back to you soon."), n({
      fullName: "",
      email: "",
      company: "",
      phone: "",
      requestType: "technical",
      message: ""
    });
  }, l = (i) => {
    n({
      ...t,
      [i.target.name]: i.target.value
    });
  }, o = [
    {
      icon: _0,
      title: "Phone",
      content: "+1 (555) 123-4567",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: E0,
      title: "Email",
      content: "support@oneerp.com",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      icon: N0,
      title: "Address",
      content: "123 Business St, Suite 100",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: u0,
      title: "Business Hours",
      content: "Mon-Fri: 9AM - 6PM",
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Pr, { children: [
      /* @__PURE__ */ c.jsxs("title", { children: [
        e("assistanceTitle"),
        " "
      ] }),
      /* @__PURE__ */ c.jsx("meta", { name: "description", content: "OneERP Landing Page" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ c.jsx("div", { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
        /* @__PURE__ */ c.jsx("h1", { className: "text-white mb-4", children: e("assistanceTitle") }),
        /* @__PURE__ */ c.jsx("p", { className: "text-xl text-blue-50 max-w-3xl mx-auto", children: e("assistanceDescription") })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ c.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ c.jsx("div", { className: "bg-white rounded-xl shadow-lg p-8", children: /* @__PURE__ */ c.jsxs("form", { onSubmit: r, className: "space-y-6", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsxs("label", { htmlFor: "fullName", className: "block text-sm text-gray-700 mb-2", children: [
                e("fullName"),
                " *"
              ] }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "text",
                  id: "fullName",
                  name: "fullName",
                  value: t.fullName,
                  onChange: l,
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  required: !0
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsxs("label", { htmlFor: "email", className: "block text-sm text-gray-700 mb-2", children: [
                e("email"),
                " *"
              ] }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "email",
                  id: "email",
                  name: "email",
                  value: t.email,
                  onChange: l,
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                  required: !0
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsx("label", { htmlFor: "company", className: "block text-sm text-gray-700 mb-2", children: e("company") }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "text",
                  id: "company",
                  name: "company",
                  value: t.company,
                  onChange: l,
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsx("label", { htmlFor: "phone", className: "block text-sm text-gray-700 mb-2", children: e("phone") }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "tel",
                  id: "phone",
                  name: "phone",
                  value: t.phone,
                  onChange: l,
                  className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsxs("label", { htmlFor: "requestType", className: "block text-sm text-gray-700 mb-2", children: [
              e("requestType"),
              " *"
            ] }),
            /* @__PURE__ */ c.jsxs(
              "select",
              {
                id: "requestType",
                name: "requestType",
                value: t.requestType,
                onChange: l,
                className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                required: !0,
                children: [
                  /* @__PURE__ */ c.jsx("option", { value: "technical", children: e("technical") }),
                  /* @__PURE__ */ c.jsx("option", { value: "sales", children: e("sales") }),
                  /* @__PURE__ */ c.jsx("option", { value: "general", children: e("general") })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsxs("label", { htmlFor: "message", className: "block text-sm text-gray-700 mb-2", children: [
              e("message"),
              " *"
            ] }),
            /* @__PURE__ */ c.jsx(
              "textarea",
              {
                id: "message",
                name: "message",
                value: t.message,
                onChange: l,
                rows: 6,
                className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none",
                required: !0
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              type: "submit",
              className: "w-full md:w-auto px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2",
              children: [
                /* @__PURE__ */ c.jsx("span", { children: e("submit") }),
                /* @__PURE__ */ c.jsx(O0, { className: "w-4 h-4" })
              ]
            }
          )
        ] }) }) }),
        /* @__PURE__ */ c.jsx("div", { className: "space-y-6", children: o.map((i, s) => {
          const a = i.icon;
          return /* @__PURE__ */ c.jsxs(
            "div",
            {
              className: "bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow",
              children: [
                /* @__PURE__ */ c.jsx("div", { className: `w-12 h-12 ${i.bgColor} rounded-lg flex items-center justify-center mb-4`, children: /* @__PURE__ */ c.jsx(a, { className: `w-6 h-6 ${i.color}` }) }),
                /* @__PURE__ */ c.jsx("h3", { className: "text-gray-900 mb-2", children: i.title }),
                /* @__PURE__ */ c.jsx("p", { className: "text-gray-600", children: i.content })
              ]
            },
            s
          );
        }) })
      ] }) })
    ] })
  ] });
}
function Tg() {
  const { t: e } = _n(), t = [
    {
      icon: t0,
      title: e("documentation"),
      description: e("documentationDesc"),
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      items: ["User Guides", "API Reference", "Best Practices", "FAQs"]
    },
    {
      icon: W0,
      title: e("videoTutorials"),
      description: e("videoTutorialsDesc"),
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      items: ["Getting Started", "Module Tutorials", "Advanced Features", "Tips & Tricks"]
    },
    {
      icon: $d,
      title: e("webinars"),
      description: e("webinarsDesc"),
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
      items: ["Live Sessions", "Q&A Forums", "Expert Talks", "Case Studies"]
    },
    {
      icon: Id,
      title: e("certification"),
      description: e("certificationDesc"),
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      items: ["Certification Program", "Exam Prep", "Practice Tests", "Badges"]
    }
  ], n = [
    {
      title: "OneERP Fundamentals",
      duration: "4 hours",
      level: "Beginner",
      modules: 12
    },
    {
      title: "Advanced Sales Management",
      duration: "6 hours",
      level: "Advanced",
      modules: 18
    },
    {
      title: "Financial Reporting Masterclass",
      duration: "5 hours",
      level: "Intermediate",
      modules: 15
    }
  ];
  return /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsxs(Pr, { children: [
      /* @__PURE__ */ c.jsxs("title", { children: [
        e("learningTitle"),
        " "
      ] }),
      /* @__PURE__ */ c.jsx("meta", { name: "description", content: "OneERP Landing Page" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "min-h-screen bg-gray-50", children: [
      /* @__PURE__ */ c.jsx("div", { className: "bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center", children: [
        /* @__PURE__ */ c.jsx("h1", { className: "text-white mb-4", children: e("learningTitle") }),
        /* @__PURE__ */ c.jsx("p", { className: "text-xl text-blue-50 max-w-3xl mx-auto", children: e("learningDescription") })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsx("div", { className: "grid md:grid-cols-2 gap-8", children: t.map((r, l) => {
        const o = r.icon;
        return /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden",
            children: [
              /* @__PURE__ */ c.jsx("div", { className: `h-2 bg-gradient-to-r ${r.color}` }),
              /* @__PURE__ */ c.jsxs("div", { className: "p-8", children: [
                /* @__PURE__ */ c.jsx("div", { className: `w-16 h-16 ${r.bgColor} rounded-xl flex items-center justify-center mb-4`, children: /* @__PURE__ */ c.jsx(o, { className: `w-8 h-8 ${r.iconColor}` }) }),
                /* @__PURE__ */ c.jsx("h3", { className: "text-gray-900 mb-3", children: r.title }),
                /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 mb-6", children: r.description }),
                /* @__PURE__ */ c.jsx("ul", { className: "space-y-2 mb-6", children: r.items.map((i, s) => /* @__PURE__ */ c.jsxs("li", { className: "flex items-center text-gray-700", children: [
                  /* @__PURE__ */ c.jsx("div", { className: `w-1.5 h-1.5 rounded-full ${r.iconColor.replace("text-", "bg-")} mr-3` }),
                  i
                ] }, s)) }),
                /* @__PURE__ */ c.jsxs("button", { className: `inline-flex items-center ${r.iconColor} hover:gap-2 gap-1 transition-all`, children: [
                  e("explore"),
                  /* @__PURE__ */ c.jsx(zs, { className: "w-4 h-4" })
                ] })
              ] })
            ]
          },
          l
        );
      }) }) }),
      /* @__PURE__ */ c.jsx("div", { className: "bg-white py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "text-center mb-12", children: [
          /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900 mb-4", children: "Featured Courses" }),
          /* @__PURE__ */ c.jsx("p", { className: "text-gray-600", children: "Start your learning journey with our most popular courses" })
        ] }),
        /* @__PURE__ */ c.jsx("div", { className: "grid md:grid-cols-3 gap-8", children: n.map((r, l) => /* @__PURE__ */ c.jsxs(
          "div",
          {
            className: "bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-shadow",
            children: [
              /* @__PURE__ */ c.jsx("div", { className: "h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center", children: /* @__PURE__ */ c.jsx(L0, { className: "w-16 h-16 text-white opacity-80" }) }),
              /* @__PURE__ */ c.jsxs("div", { className: "p-6", children: [
                /* @__PURE__ */ c.jsx("div", { className: "flex items-center space-x-2 mb-3", children: /* @__PURE__ */ c.jsx("span", { className: `px-3 py-1 rounded-full text-xs ${r.level === "Beginner" ? "bg-green-100 text-green-700" : r.level === "Intermediate" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`, children: r.level }) }),
                /* @__PURE__ */ c.jsx("h3", { className: "text-gray-900 mb-3", children: r.title }),
                /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between text-sm text-gray-600 mb-4", children: [
                  /* @__PURE__ */ c.jsx("span", { children: r.duration }),
                  /* @__PURE__ */ c.jsxs("span", { children: [
                    r.modules,
                    " modules"
                  ] })
                ] }),
                /* @__PURE__ */ c.jsx("button", { className: "w-full py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors", children: "Start Learning" })
              ] })
            ]
          },
          l
        )) })
      ] }) }),
      /* @__PURE__ */ c.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16", children: /* @__PURE__ */ c.jsxs("div", { className: "bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center", children: [
        /* @__PURE__ */ c.jsx(p0, { className: "w-16 h-16 text-blue-600 mx-auto mb-4" }),
        /* @__PURE__ */ c.jsx("h2", { className: "text-gray-900 mb-4", children: "Download Resources" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-gray-600 max-w-2xl mx-auto mb-8", children: "Access our comprehensive library of downloadable guides, templates, and resources to accelerate your learning." }),
        /* @__PURE__ */ c.jsx("button", { className: "px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg", children: "Browse Resources" })
      ] }) })
    ] })
  ] });
}
function Pg() {
  return /* @__PURE__ */ c.jsx(Yh, { children: /* @__PURE__ */ c.jsx($h, { children: /* @__PURE__ */ c.jsxs("div", { className: "min-h-screen bg-white", children: [
    /* @__PURE__ */ c.jsx(Y0, {}),
    /* @__PURE__ */ c.jsxs(ph, { children: [
      /* @__PURE__ */ c.jsx(Gt, { path: "/", element: /* @__PURE__ */ c.jsx(Sg, {}) }),
      /* @__PURE__ */ c.jsx(Gt, { path: "/about", element: /* @__PURE__ */ c.jsx(Eg, {}) }),
      /* @__PURE__ */ c.jsx(Gt, { path: "/modules", element: /* @__PURE__ */ c.jsx(Cg, {}) }),
      /* @__PURE__ */ c.jsx(Gt, { path: "/assistance", element: /* @__PURE__ */ c.jsx(Ng, {}) }),
      /* @__PURE__ */ c.jsx(Gt, { path: "/learning", element: /* @__PURE__ */ c.jsx(Tg, {}) })
    ] })
  ] }) }) });
}
$o.createRoot(
  document.getElementById("root-landing")
).render(
  /* @__PURE__ */ c.jsx(be.StrictMode, { children: /* @__PURE__ */ c.jsx(Wd, { children: /* @__PURE__ */ c.jsx(Pg, {}) }) })
);
